# Montage Media Haus Website

Responsive multi-page HTML5, CSS3 and Vanilla JavaScript website for Montage Media Haus.

## Pages
Home, About, Services, individual service pages, Portfolio, Rate Card, Booking, Testimonials, Journal, Contact and a private Super Admin area.

## Local preview
Open `index.html` in a local static server (for example VS Code Live Server). No frontend build step is required.

## Supabase setup
1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. In Supabase Authentication, create the owner's account and disable public sign-ups.
4. Copy that account's UUID from Authentication > Users.
5. Insert the UUID into `public.super_admins` using the SQL comment at the bottom of the schema.
6. Put the Supabase project URL and anon/public key in `assets/js/config.js`.
7. Never put a service-role key in browser code. Row Level Security is required.

The admin area is at `/admin/index.html`. It uses Supabase Auth plus the `is_super_admin()` database function; the single-row constraint prevents adding a second Super Administrator.

## Deployment
This is a static HTML site and can be hosted on Vercel. The current Vercel project can be retained. Configure the project framework as Other/no framework, with no build command and the project root as the output. The repository's `main` branch is the source of truth. Link the existing Vercel project to this GitHub repository in Vercel Project Settings > Git to enable automatic deployments on push.

## Content
Portfolio images are illustrative placeholders from Unsplash and must be replaced with Montage Media Haus-owned/approved work. No fabricated testimonials or unapproved prices are included. Booking forms save to Supabase when configured; otherwise they open a WhatsApp enquiry draft.
