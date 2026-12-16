# Supabase & Portfolio Setup Guide (`SETUP.md`)

This portfolio runs out of the box with no environment variables. When you are ready to enable the **contact form database** and **`/admin` inbox**, follow these steps.

---

## 1. Create a Supabase Project

1. Sign in at [supabase.com](https://supabase.com) and create a new project.
2. Open **Project Settings → API** and copy:
   - **Project URL**
   - **anon / public key** (safe for `NEXT_PUBLIC_`, protected by Row-Level Security)

---

## 2. Create Your Environment File

Copy `.env.example` to `.env.local` (never commit `.env*` files):

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
```

- Leave `NEXT_PUBLIC_SITE_URL` unset locally or set it to your deployed domain in production.
- Add the same `NEXT_PUBLIC_*` variables in your hosting provider's dashboard (e.g., Vercel → **Settings → Environment Variables**) before deploying.

---

## 3. Run the Database Migration

1. Open `supabase/migrations/0001_init.sql`.
2. At the bottom (Section 6), uncomment and set your own admin email and a strong password:

   ```sql
   select public.create_admin_user('deshiksai55@gmail.com', 'your-strong-unique-password');
   ```

3. Paste the entire contents of `supabase/migrations/0001_init.sql` into **Supabase → SQL Editor** and run it.
   - This creates `public.contact_submissions` (`id`, `name`, `email`, `message`, `source`, `user_agent`, `ip_address`, `created_at`, `email_sent`, `email_error`), `public.admin_users`, and the RLS policies.
4. Disable public signups so strangers cannot register accounts:
   - **Supabase → Authentication → Providers → Email** → turn **Enable sign-ups** off.

---

## 4. Optional: Email Notifications (`notify-contact` Edge Function)

If you want email alerts when someone submits the contact form:

```bash
supabase functions deploy notify-contact

supabase secrets set \
  SMTP_HOST=smtp.gmail.com \
  SMTP_PORT=465 \
  SMTP_USER=deshiksai55@gmail.com \
  SMTP_PASS='your-gmail-app-password' \
  CONTACT_RECIPIENT_EMAIL=deshiksai55@gmail.com \
  OWNER_NAME="Deshik Sai" \
  SITE_URL=https://your-domain.com \
  NOTIFY_WEBHOOK_SECRET="replace-with-random-hex-secret"
```

Then in **Supabase → Database → Webhooks → Create a new hook**:
- **Table:** `contact_submissions`
- **Events:** `Insert`
- **Type:** Supabase Edge Functions → `notify-contact`
- **HTTP Headers:** `x-webhook-secret: <your-secret>`

---

## 5. Verify

1. Start the app (`npm run dev`) and submit a test message in the **Contact** section (`#contact`).
2. Visit `/admin` — you will be redirected to `/admin/login`.
3. Sign in with the admin credentials you created in step 3 to view and manage submissions.
