# Development Setup

## Prerequisites

- Windows, macOS or Linux
- Node.js 18 or newer
- npm
- A Supabase project

## Install

```powershell
cd g:\CODING\Gameshop
npm install
```

## Configure Supabase

Copy `.env.example` to `.env`:

```powershell
Copy-Item .env.example .env
```

Fill in:

```env
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_ANON_KEY=your-supabase-anon-key
```

Restart the development server after changing environment variables.

## Run Locally

```powershell
npm start
```

The app is available at `http://localhost:3000`.

## Build

```powershell
npm run build
```

The deployable output is written to `build/`.

## Test

```powershell
npm test
```

## Common Troubleshooting

### Supabase requests fail

- Confirm both environment variables are present.
- Restart `npm start` after editing `.env`.
- Confirm the Supabase project URL and anon key are correct.
- Check Supabase Row Level Security policies.

### Game or screenshot images do not appear

- Confirm a public or otherwise readable `gamespics` storage bucket exists.
- Confirm cover and screenshot files are inside `public/<game-id>/`.
- Confirm the file extension is supported.

### React Router routes return 404 on deployment

Configure the host to rewrite all routes to `index.html`. The included `public/_redirects` file supports Netlify.
