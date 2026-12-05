-- jain.dating waitlist: run this once in Supabase > SQL Editor > New query > Run.
-- Safe to run again: it only creates what is missing and replaces the functions.
-- After this, run applications.sql, which turns sign-ups into hand-vetted applications. Once applications.sql has run,
-- do not run this file again (it stops at waitlist_status, which applications.sql has changed); run applications.sql instead.

create table if not exists public.waitlist (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  name            text not null check (char_length(name) between 2 and 80),
  email           text not null check (char_length(email) <= 200),
  whatsapp        text not null check (whatsapp ~ '^\+[0-9]{8,15}$'),
  age_bracket     text not null check (age_bracket in ('18-21', '22-25', '26-29', '30-35')),
  city            text not null check (char_length(city) between 2 and 60),
  instagram       text check (instagram is null or instagram ~ '^[A-Za-z0-9._]{1,30}$'),
  referral_code   text not null unique,
  referred_by     text references public.waitlist (referral_code) on delete set null,
  referral_count  integer not null default 0,
  consent_at      timestamptz not null,
  consent_version text not null,
  source          text,
  invited_at      timestamptz,   -- set this when you send someone their invitation
  notes           text
);

create unique index if not exists waitlist_email_key on public.waitlist (lower(email));
create unique index if not exists waitlist_whatsapp_key on public.waitlist (whatsapp);
create index if not exists waitlist_queue_idx on public.waitlist (referral_count desc, created_at asc);

-- Only the website's server (secret key) may touch this table. No public access at all.
alter table public.waitlist enable row level security;
revoke all on public.waitlist from anon, authenticated;

-- Adds someone to the list. Returns {"status":"joined","code":...} or {"status":"exists"}.
create or replace function public.join_waitlist(
  p_name text, p_email text, p_whatsapp text, p_age_bracket text, p_city text,
  p_instagram text, p_ref text, p_consent_version text, p_source text
) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_code text;
  v_ref  text;
  v_alphabet constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  i int;
begin
  if exists (select 1 from waitlist where lower(email) = lower(p_email) or whatsapp = p_whatsapp) then
    return jsonb_build_object('status', 'exists');
  end if;

  select referral_code into v_ref from waitlist where referral_code = upper(nullif(p_ref, ''));

  loop
    v_code := '';
    for i in 1..6 loop
      v_code := v_code || substr(v_alphabet, 1 + floor(random() * length(v_alphabet))::int, 1);
    end loop;
    exit when not exists (select 1 from waitlist where referral_code = v_code);
  end loop;

  begin
    insert into waitlist (name, email, whatsapp, age_bracket, city, instagram,
                          referral_code, referred_by, consent_at, consent_version, source)
    values (p_name, lower(p_email), p_whatsapp, p_age_bracket, p_city, nullif(p_instagram, ''),
            v_code, v_ref, now(), p_consent_version, p_source);
  exception when unique_violation then
    return jsonb_build_object('status', 'exists');
  end;

  if v_ref is not null then
    update waitlist set referral_count = referral_count + 1 where referral_code = v_ref;
  end if;

  return jsonb_build_object('status', 'joined', 'code', v_code);
end $$;

-- Someone's place in the queue. Each friend who joins with their link moves them up;
-- ties go to whoever joined first. People already invited leave the queue.
create or replace function public.waitlist_status(p_code text)
returns table (place bigint, total bigint, referrals integer, first_name text, city text, invited boolean)
language sql stable security definer set search_path = public as $$
  with me as (select * from waitlist where referral_code = upper(p_code))
  select
    case when me.invited_at is not null then 0 else
      (select count(*) from waitlist w
        where w.invited_at is null
          and (w.referral_count > me.referral_count
               or (w.referral_count = me.referral_count and w.created_at < me.created_at))) + 1
    end,
    (select count(*) from waitlist where invited_at is null),
    me.referral_count,
    split_part(me.name, ' ', 1),
    me.city,
    me.invited_at is not null
  from me;
$$;

-- Public numbers for the page: how many are waiting in each city.
create or replace function public.waitlist_city_counts()
returns table (city text, waiting bigint)
language sql stable security definer set search_path = public as $$
  select city, count(*) from waitlist group by city order by count(*) desc, city;
$$;

revoke execute on function public.join_waitlist(text, text, text, text, text, text, text, text, text) from public, anon, authenticated;
revoke execute on function public.waitlist_status(text) from public, anon, authenticated;
revoke execute on function public.waitlist_city_counts() from public, anon, authenticated;
grant execute on function public.join_waitlist(text, text, text, text, text, text, text, text, text) to service_role;
grant execute on function public.waitlist_status(text) to service_role;
grant execute on function public.waitlist_city_counts() to service_role;
