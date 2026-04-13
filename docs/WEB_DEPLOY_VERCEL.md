# Web/PWA Deploy (Vercel, Free URL)

## Current project setup
- Build script: `npm run build:web`
- Build output: `dist-web`
- Vercel config: `vercel.json`

## One-time login
Run in project folder:

```bash
npx vercel login
```

## Set production env vars
Add both values from local `.env`:

```bash
npx vercel env add EXPO_PUBLIC_SUPABASE_URL production
npx vercel env add EXPO_PUBLIC_SUPABASE_ANON_KEY production
```

Optional for previews/staging:

```bash
npx vercel env add EXPO_PUBLIC_SUPABASE_URL preview
npx vercel env add EXPO_PUBLIC_SUPABASE_ANON_KEY preview
```

## Deploy

```bash
npx vercel --prod
```

## Update flow
For each update:
1. `npm run build:web`
2. `npx vercel --prod`

Users keep the same URL and receive the latest version.
