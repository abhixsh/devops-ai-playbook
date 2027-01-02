# Playbook web app

React, Tailwind CSS and Magic UI. Content comes from `../index.html`.

    npm install
    npm run dev

## Sync with Supabase (optional, free tier)

1. Create a project at https://supabase.com.
2. SQL Editor: run `supabase/schema.sql`.
3. Authentication > URL Configuration: set **Site URL** to `https://abhixsh.github.io/devops-ai-playbook/` and add `http://localhost:5173/` to Redirect URLs.
4. GitHub repo > Settings > Secrets and variables > Actions > **Variables**: add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (the publishable or anon key, never the secret key).
5. Actions > Deploy site to GitHub Pages > Run workflow.
6. Open the app, choose **Sign in**, and open the emailed link in the same browser.
7. After your first sign-in, turn off new sign-ups under Authentication > Sign In / Providers.

Without these values the app saves to the browser only.
