# React Native Starter Kit (Lite)

A free, clean starting point for Expo apps with Supabase auth and dark mode.

Expo SDK 58 · React Native 0.88 · TypeScript strict · Expo Router · Supabase · Zustand · TanStack Query

## What's included

- **Supabase auth**: sign in, sign up, sign out, persisted sessions (SecureStore on device)
- **Protected routes** with Expo Router `Stack.Protected`: signed-out users only see auth screens
- **Light, dark and system themes** from one tokens file (`src/theme/tokens.ts`); the choice is saved
- **Forms** with react-hook-form + Zod, field errors and friendly backend error messages
- **Env validation**: a setup screen tells you exactly which Supabase key is missing
- ESLint + Prettier, strict TypeScript, no `any`

## Quick start

```bash
git clone <this repo> my-app
cd my-app
npm install
cp .env.example .env   # add your Supabase URL and anon key
npx expo run:ios       # or: npx expo run:android, npm run web
```

Get the two values from your Supabase project: **Project Settings → API**. Only use the public `anon` key, never the `service_role` key.

**Email confirmation:** Supabase requires it by default, so new users must confirm by email before signing in. For quick local testing you can turn it off in **Authentication → Providers → Email**.

## Project structure

```
src/
  app/                 Expo Router screens
    (auth)/            sign-in, sign-up
    (app)/             tabs: home, settings
    setup.tsx          shown when .env is missing
  components/ui/       Button, TextField, Screen, SegmentedControl…
  features/auth/       Supabase calls, hooks, Zod schemas
  stores/              Zustand: auth session, settings
  theme/               tokens + useTheme
  utils/errors.ts      backend errors → user-safe messages
```

**Rebrand:** change `palette.brand` in `src/theme/tokens.ts`, the app name in `app.json`, and the icons in `assets/`.

## Lite vs. full kit

This repo is the free version. The full kit adds everything you'd otherwise build in the next two weeks:

| | Lite (free) | [Full kit](https://yoyogomaa.gumroad.com/l/uvyfd) |
|---|:---:|:---:|
| Sign in / sign up / sign out | ✅ | ✅ |
| Light / dark / system theme | ✅ | ✅ |
| Password reset by email link (deep link, iOS + Android) | | ✅ |
| English + Arabic with **real RTL layout switching** | | ✅ |
| Onboarding flow | | ✅ |
| Profile screen + database table with row-level security | | ✅ |
| 71 tests (~89% coverage) + GitHub Actions CI | | ✅ |
| Local Supabase config for offline development | | ✅ |
| EAS build, submit and OTA update profiles | | ✅ |
| Step-by-step docs (setup, customize, deploy) | | ✅ |

[![The full React Native Starter Kit](.github/cover.png)](https://yoyogomaa.gumroad.com/l/uvyfd)

👉 **[Get the full kit on Gumroad](https://yoyogomaa.gumroad.com/l/uvyfd)**

Building for Arabic-speaking users? The RTL part is harder than it looks. I wrote up the gotchas here: [How to handle RTL in Expo apps (2026)](https://dev.to/yossif_gomaa_dcd6cd8bf27c/how-to-handle-rtl-in-expo-apps-2026-arabic-layout-without-the-surprises-5c4i).

## License

MIT. Use it for anything, including commercial apps.
