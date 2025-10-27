# Essex Haulage Tracker (v4)
Branded job tracker for **Essex Haulage VTC** with Discord login, jobs, leaderboards, convoys, rules/apply pages, and a staff-only application dashboard.

## Quick Start
```bash
cp .env.example .env
npm install
npx prisma db push
npm run dev
```
Open http://localhost:3000

## Configure Discord
- Create an app at https://discord.com/developers
- OAuth redirect: `http://localhost:3000/api/auth/callback/discord`
- Add `DISCORD_CLIENT_ID` & `DISCORD_CLIENT_SECRET` to `.env`
- Optional: set `DISCORD_WEBHOOK_URL` for notifications

## Staff Dashboard
- `/admin/applications` (role: ADMIN or MODERATOR) — filter, view, approve/reject
- `/admin/guide` — quick workflow tips

## Notes
- Replace `/public/logo.png` and `/public/og.png` with your assets for full branding.
