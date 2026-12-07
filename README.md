# jain.dating · invite-only waitlist

The landing page for jain.dating with a hand-vetted application flow: a four-step application form (about two minutes; extra details are optional), a personal referral link that moves people up the list, per-city waitlist counts, a privacy notice, and a password-protected admin page to view and export sign-ups.

Built with Next.js (on Vercel, Mumbai region) and Supabase (Mumbai region). Both run on free plans.

## Pages

| Address | What it is |
| --- | --- |
| `/` | Landing page and application form. `/?ref=CODE` shows "Aarav has invited you" and credits the friend. |
| `/status/CODE` | Someone's application status (in review, waitlisted, approved or not now) and place in line, with their share link. |
| `/privacy` | Short waitlist privacy notice (DPDP Act 2023). |
| `/admin` | Review applications: tabs for To review, Approved, Waitlisted and Not now; each applicant's full answers with Instagram and LinkedIn links; Approve, Waitlist and Not now buttons with a private note; breakdowns, search, and **Download all as CSV**. Password is `ADMIN_PASSWORD`. |

## Channel links

Use these short links so `/admin` can tell channels apart. Each one opens the home page with the source recorded and "How did you hear about us" pre-ticked.

| Link | Use it in |
| --- | --- |
| `jain.dating/ig` | Instagram bio |
| `jain.dating/story` | Instagram story link stickers |
| `jain.dating/wa` | WhatsApp groups and broadcasts |
| `jain.dating/li`, `/yt` | LinkedIn, YouTube |

Any other `?utm_source=NAME` works too. Vercel Web Analytics (Project › Analytics › Enable, free on Hobby) adds page views and referrers.

## How review works

Every application starts as **To review**. In `/admin`, open each applicant's Instagram (and LinkedIn), then press **Approve**, **Waitlist** or **Not now**. The decision shows on their status page straight away; nothing is sent automatically, so message approved members yourself from an @jain.dating address. The To review tab lists people in queue order, so the people at the front of the line are reviewed first.

The application asks for: gender, first and last name, date of birth (must be 18 to 35), current city, Jain community (Marwari, Gujarati, other), sect (Shwetambar, Digambar, not sure), diet, marriage timeline, Instagram (required, for verification), email and WhatsApp. Optional: LinkedIn, height, hometown, education level, university and field, work, interests, and how they heard about us.

## How the queue works

Everyone still in review or waitlisted is ordered by how many friends applied with their link, then by who joined first. Setting `invited_at` on a row (Supabase › Table Editor › waitlist) takes that person out of the queue and shows "Your invitation is ready" on their status page.

City counts appear on the page once the list reaches `PUBLIC_COUNT_MIN` people (25 by default), so the page never shows "Mumbai: 1 waiting".

## Setup

1. Supabase: create a project in **South Asia (Mumbai)**, open SQL Editor, paste all of `supabase/schema.sql` and run it, then do the same with `supabase/applications.sql`. On an existing project, run only `supabase/applications.sql`; it keeps everyone already on the list.
   Then run `supabase/parents.sql` (marks applications made by a parent for their son or daughter) and `supabase/funnel.sql`: it turns on the anonymous visitor funnel on `/admin` (visits, Apply clicks, each form step, submits, shares, by source).
2. Vercel: import this repository and add the environment variables from `.env.example`.
3. Point the domain at Vercel under Project › Settings › Domains.

Run locally with `npm install`, a `.env.local` file (copy `.env.example`), and `npm run dev`.

## Data protection

The `waitlist` table has row-level security on and no public access. Only the server, using the secret key, can read or write it. Never put the secret key in a `NEXT_PUBLIC_` variable.
