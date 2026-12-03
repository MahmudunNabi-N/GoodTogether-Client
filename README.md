# GoodTogether — Client

A responsive community-service events platform built with Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui and Lucide icons and Better Auth.

## Features

- Browse upcoming neighbourhood events and view public event details.
- Register and log in with email/password or Google.
- Create events, join events, and track joined events.
- Manage, update and delete only the events created by the signed-in user.
- Persistent light/dark theme toggle.
- Profile name and photo update.
- Loading skeletons, responsive layouts, client/server validation and toast feedback.

## Local setup

1. Install Node.js 22 LTS or newer.
2. Copy `.env.example` to `.env.local` and fill in the values.
3. Run `npm install`.
4. Start the API in the `server/` project first.
5. Run `npm run dev` and open `http://localhost:3000`.

PowerShell environment-file command:

```powershell
Copy-Item .env.example .env.local
```

## Environment values

- `NEXT_PUBLIC_APP_URL` — the origin of this Next.js application.
- `NEXT_PUBLIC_API_URL` — Express API base URL, including `/api`.
- `BETTER_AUTH_URL` — the same origin as this Next.js application.
- `BETTER_AUTH_SECRET` — a private random string of at least 32 characters.
- `MONGODB_URL` and `MONGODB_DB_NAME` — MongoDB Atlas connection and database name.
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` — Google OAuth web credentials.

Google callback URL for local development:

`http://localhost:3000/api/auth/callback/google`

## Deployment

Deploy this folder as a Next.js application. Set all environment variables in the deployment provider. For production, `NEXT_PUBLIC_APP_URL` and `BETTER_AUTH_URL` must be your deployed client origin, and `NEXT_PUBLIC_API_URL` must point to your deployed Express API with `/api` at the end.

- Live site: `ADD_YOUR_LIVE_CLIENT_URL`
- GitHub repository: `ADD_YOUR_CLIENT_REPOSITORY_URL`

## Styling

The client uses Tailwind CSS v4 through `@tailwindcss/postcss`, with reusable shadcn/ui components in `src/components/ui`. `globals.css` contains only the Tailwind entry point and shared light/dark design tokens.
