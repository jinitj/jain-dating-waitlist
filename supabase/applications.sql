-- jain.dating hand-vetted applications. Run this AFTER schema.sql, in Supabase > SQL Editor > New query > Run.
-- Safe to run again: it only adds what is missing and replaces the functions.
-- Everyone who joined before this keeps their row; their new fields are simply empty and their status is 'pending'.

-- 1. New fields on the waitlist table. Every row is now an application.
alter table public.waitlist
  add column if not exists first_name      text,
  add column if not exists last_name       text,
  add column if not exists gender          text,
  add column if not exists date_of_birth   date,
  add column if not exists height_cm       smallint,
  add column if not exists community       text,
  add column if not exists sect            text,
  add column if not exists diet            text,
  add column if not exists hometown        text,
  add column if not exists education_level text,
  add column if not exists university      text,
  add column if not exists work            text,
  add column if not exists timeline        text,
  add column if not exists interests       text,
  add column if not exists linkedin        text,
  add column if not exists heard_from      text[],
  add column if not exists status          text not null default 'pending',
  add column if not exists reviewed_at     timestamptz,
  add column if not exists review_note     text;

do $$ begin
  alter table public.waitlist add constraint waitlist_status_chk
    check (status in ('pending', 'approved', 'waitlisted', 'rejected'));
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.waitlist add constraint waitlist_gender_chk check (gender is null or gender in ('man', 'woman'));
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.waitlist add constraint waitlist_community_chk
    check (community is null or community in ('marwari', 'gujarati', 'other'));
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.waitlist add constraint waitlist_sect_chk
    check (sect is null or sect in ('shwetambar', 'digambar', 'not_sure'));
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.waitlist add constraint waitlist_diet_chk
    check (diet is null or diet in ('strict_jain', 'vegetarian', 'vegetarian_eggs', 'flexible'));
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.waitlist add constraint waitlist_education_chk
    check (education_level is null or education_level in ('bachelors', 'masters', 'doctorate', 'diploma', 'other'));
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.waitlist add constraint waitlist_timeline_chk
    check (timeline is null or timeline in ('within_1', '1_2', 'after_2', 'not_fixed'));
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.waitlist add constraint waitlist_height_chk check (height_cm is null or height_cm between 120 and 230);
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.waitlist add constraint waitlist_lengths_chk check (
    coalesce(char_length(first_name), 0) <= 40 and coalesce(char_length(last_name), 0) <= 40 and
    coalesce(char_length(hometown), 0) <= 60 and coalesce(char_length(university), 0) <= 200 and
    coalesce(char_length(work), 0) <= 400 and coalesce(char_length(interests), 0) <= 400 and
    coalesce(char_length(linkedin), 0) <= 200 and coalesce(char_length(review_note), 0) <= 500);
exception when duplicate_object then null; end $$;

create index if not exists waitlist_status_idx on public.waitlist (status, created_at desc);

-- 2. Submit an application. Takes one JSON object; returns {"status":"joined","code":...} or {"status":"exists"}.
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
      referral_code, referred_by, consent_at, consent_version, source, status)
    values (
      trim(p->>'first_name') || ' ' || trim(p->>'last_name'), p->>'first_name', p->>'last_name',
      lower(p->>'email'), p->>'whatsapp', p->>'age_bracket', p->>'city', nullif(p->>'instagram', ''),
      p->>'gender', (p->>'date_of_birth')::date, (p->>'height_cm')::smallint, p->>'community', p->>'sect',
      p->>'diet', p->>'hometown', p->>'education_level', p->>'university', p->>'work', p->>'timeline',
      nullif(p->>'interests', ''), nullif(p->>'linkedin', ''),
      array(select jsonb_array_elements_text(coalesce(p->'heard_from', '[]'::jsonb))),
      v_code, v_ref, now(), p->>'consent_version', p->>'source', 'pending');
  exception when unique_violation then
    return jsonb_build_object('status', 'exists');
  end;

  if v_ref is not null then
    update waitlist set referral_count = referral_count + 1 where referral_code = v_ref;
  end if;

  return jsonb_build_object('status', 'joined', 'code', v_code);
end $$;

-- 3. Someone's place in line, now with their review status.
-- Approved and rejected people leave the queue; the queue order is unchanged (friends referred, then who applied first).
drop function if exists public.waitlist_status(text);
create function public.waitlist_status(p_code text)
returns table (place bigint, total bigint, referrals integer, first_name text, city text, invited boolean, status text)
language sql stable security definer set search_path = public as $$
  with me as (select * from waitlist where referral_code = upper(p_code)),
  q as (select * from waitlist where invited_at is null and status in ('pending', 'waitlisted'))
  select
    case when me.invited_at is not null or me.status in ('approved', 'rejected') then 0 else
      (select count(*) from q
        where q.referral_count > me.referral_count
           or (q.referral_count = me.referral_count and q.created_at < me.created_at)) + 1
    end,
    (select count(*) from q),
    me.referral_count,
    coalesce(me.first_name, split_part(me.name, ' ', 1)),
    me.city,
    me.invited_at is not null,
    me.status
  from me;
$$;

-- 4. Public city counts leave out people who were turned down.
create or replace function public.waitlist_city_counts()
returns table (city text, waiting bigint)
language sql stable security definer set search_path = public as $$
  select city, count(*) from waitlist where status <> 'rejected' group by city order by count(*) desc, city;
$$;

-- 5. Record a review decision from /admin.
create or replace function public.review_application(p_code text, p_status text, p_note text)
returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if p_status not in ('pending', 'approved', 'waitlisted', 'rejected') then
    raise exception 'bad status %', p_status;
  end if;
  update waitlist
     set status = p_status,
         reviewed_at = case when p_status = 'pending' then null else now() end,
         review_note = coalesce(nullif(trim(p_note), ''), review_note)
   where referral_code = upper(p_code);
  return found;
end $$;

revoke execute on function public.submit_application(jsonb) from public, anon, authenticated;
revoke execute on function public.waitlist_status(text) from public, anon, authenticated;
revoke execute on function public.waitlist_city_counts() from public, anon, authenticated;
revoke execute on function public.review_application(text, text, text) from public, anon, authenticated;
grant execute on function public.submit_application(jsonb) to service_role;
grant execute on function public.waitlist_status(text) to service_role;
grant execute on function public.waitlist_city_counts() to service_role;
grant execute on function public.review_application(text, text, text) to service_role;
