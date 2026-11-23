# Nikhil & Shreya Wedding Site

Next.js 16, React, TypeScript, and Tailwind CSS. Each item in the top tab bar is a separate route; the header and footer are shared by the root layout.

## Pages

- `/` — Our Story
- `/events` — Events Schedule
- `/what-to-wear` — Celebration-by-celebration attire guide
- `/resort` — Grape County and celebration spaces
- `/nashik` — Local recommendations
- `/rsvp` — Guest response form

## RSVP database setup

1. Create a Supabase project.
2. In the Supabase SQL Editor, run [`supabase/migrations/202611230001_create_rsvps.sql`](supabase/migrations/202611230001_create_rsvps.sql).
3. Copy `.env.example` to `.env.local` and set the project URL and publishable key from Supabase **Project Settings → API**.
4. Run `npm install` and `npm run dev`.

The browser uses only the publishable key. The migration grants anonymous users `INSERT` on the `rsvps` table and enables row-level security; it grants no public read, update, or delete access. Each submission stores the contact name, WhatsApp number, attendance choice, and all guest names. Review responses in the Supabase Dashboard until an authenticated admin view is added.

RSVPs store a contact name, WhatsApp number, attendance choice, and guest names. Without `.env.local` and the migration, the site still renders, but RSVP submissions are not stored and the form reports that setup is pending. There is no Supabase project connected to this workspace yet.

## Next steps

- Confirm the event schedule, RSVP deadline, resort guest facilities, and travel details.
- Add a private authenticated admin dashboard before exposing RSVP data to site users.
- Add invitation-code or other guest verification and rate limiting before opening the form widely.
