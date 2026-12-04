# jain.dating · invite-only waitlist

The landing page for jain.dating with an invite-only waitlist: a sign-up form, a personal referral link that moves people up the list, per-city waitlist counts, a privacy notice, and a password-protected admin page to view and export sign-ups.

Built with Next.js (on Vercel, Mumbai region) and Supabase (Mumbai region). Both run on free plans.

## Pages

| Address | What it is |
| --- | --- |
| `/` | Landing page and waitlist form. `/?ref=CODE` shows "Aarav has invited you" and credits the friend. |
| `/status/CODE` | Someone's place in line, with their share link. |
| `/privacy` | Short waitlist privacy notice (DPDP Act 2023). |
| `/admin` | Sign-ups table, city/age/source breakdowns, search, and **Download all as CSV**. Password is `ADMIN_PASSWORD`. |

## How the queue works

Everyone is ordered by how many friends joined with their link, then by who joined first. Setting `invited_at` on a row (Supabase › Table Editor › waitlist) takes that person out of the queue and shows "Your invitation is ready" on their status page.

City counts appear on the page once the list reaches `PUBLIC_COUNT_MIN` people (25 by default), so the page never shows "Mumbai: 1 waiting".

## Setup

1. Supabase: create a project in **South Asia (Mumbai)**, open SQL Editor, paste all of `supabase/schema.sql`, and run it.
2. Vercel: import this repository and add the environment variables from `.env.example`.
3. Point the domain at Vercel under Project › Settings › Domains.

Run locally with `npm install`, a `.env.local` file (copy `.env.example`), and `npm run dev`.

## Data protection

The `waitlist` table has row-level security on and no public access. Only the server, using the secret key, can read or write it. Never put the secret key in a `NEXT_PUBLIC_` variable.
