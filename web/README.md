# Playbook web app

React, Tailwind CSS and Magic UI. Content comes from `../index.html`.

    npm install
    npm run dev

## Sync with Supabase

The project address and publishable key are in `.env.production`. The table and its access rules are in `supabase/schema.sql` (already applied to the live project).

One-time setup in the Supabase dashboard:

1. Authentication > URL Configuration: set **Site URL** to `https://abhixsh.github.io/devops-ai-playbook/` and add `http://localhost:5173/` to Redirect URLs.
2. Open the app, choose **Sign in** with your Supabase account email, and open the emailed link in the same browser.
3. After your first sign-in, turn off new sign-ups under Authentication > Sign In / Providers.

For local development, copy `.env.production` to `.env.local`.
