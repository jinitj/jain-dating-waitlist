-- jain.dating: let parents apply for their son or daughter. Run in Supabase > SQL Editor after applications.sql. Safe to run again.
-- Until this runs, parent applications are still saved; they just aren't marked as coming from a parent.

alter table public.waitlist add column if not exists applied_by text not null default 'self';
do $$ begin
  alter table public.waitlist add constraint waitlist_applied_by_chk check (applied_by in ('self', 'parent'));
exception when duplicate_object then null; end $$;

-- Same as in applications.sql, plus applied_by.
create or replace function public.submit_application(p jsonb)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_code text;
  v_ref  text;
  v_alphabet constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  i int;
begin
  if exists (select 1 from waitlist where lower(email) = lower(p->>'email') or whatsapp = p->>'whatsapp') then
    return jsonb_build_object('status', 'exists');
  end if;

  select referral_code into v_ref from waitlist where referral_code = upper(nullif(p->>'ref', ''));

  loop
    v_code := '';
    for i in 1..6 loop
      v_code := v_code || substr(v_alphabet, 1 + floor(random() * length(v_alphabet))::int, 1);
    end loop;
    exit when not exists (select 1 from waitlist where referral_code = v_code);
  end loop;

  begin
    insert into waitlist (
      name, first_name, last_name, email, whatsapp, age_bracket, city, instagram,
      gender, date_of_birth, height_cm, community, sect, diet, hometown,
      education_level, university, work, timeline, interests, linkedin, heard_from,
      referral_code, referred_by, consent_at, consent_version, source, status, applied_by)
    values (
      trim(p->>'first_name') || ' ' || trim(p->>'last_name'), p->>'first_name', p->>'last_name',
      lower(p->>'email'), p->>'whatsapp', p->>'age_bracket', p->>'city', nullif(p->>'instagram', ''),
      p->>'gender', (p->>'date_of_birth')::date, (p->>'height_cm')::smallint, p->>'community', p->>'sect',
      p->>'diet', p->>'hometown', p->>'education_level', p->>'university', p->>'work', p->>'timeline',
      nullif(p->>'interests', ''), nullif(p->>'linkedin', ''),
      array(select jsonb_array_elements_text(coalesce(p->'heard_from', '[]'::jsonb))),
      v_code, v_ref, now(), p->>'consent_version', p->>'source', 'pending',
      case when p->>'applied_by' = 'parent' then 'parent' else 'self' end);
  exception when unique_violation then
    return jsonb_build_object('status', 'exists');
  end;

  if v_ref is not null then
    update waitlist set referral_count = referral_count + 1 where referral_code = v_ref;
  end if;

  return jsonb_build_object('status', 'joined', 'code', v_code);
end $$;

revoke execute on function public.submit_application(jsonb) from public, anon, authenticated;
grant execute on function public.submit_application(jsonb) to service_role;
