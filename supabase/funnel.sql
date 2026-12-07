-- jain.dating anonymous funnel counts. Run once in Supabase > SQL Editor > New query > Run. Safe to run again.
-- Each row is one step someone reached on the site: a page view, starting the form, finishing a step, submitting.
-- No names, contact details or answers are stored: only a random per-tab id, the event, the step and the link they came from.

create table if not exists public.funnel_events (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  session    text not null check (char_length(session) <= 40),
  event      text not null check (char_length(event) <= 40),
  step       smallint,
  source     text check (char_length(source) <= 40),
  detail     text check (char_length(detail) <= 60)
);

create index if not exists funnel_events_created_idx on public.funnel_events (created_at desc);

-- Only the server (secret key) can read or write it.
alter table public.funnel_events enable row level security;
revoke all on public.funnel_events from anon, authenticated;
