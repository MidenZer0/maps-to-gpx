# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Documentation Resources

**Always use Context7 for library documentation.** When working with any library in this project (Next.js, React, Tailwind CSS, etc.), use the Context7 MCP tools to get up-to-date documentation:
1. Use `mcp__context7__resolve-library-id` to find the library ID
2. Use `mcp__context7__get-library-docs` to retrieve current documentation
3. This ensures you're using correct, current APIs and patterns

## Project Overview

Maps to GPX Converter is a Next.js 15 web application that converts Google Maps routes (any travel mode) to downloadable GPX files. The app is privacy-first: API keys are stored client-side in localStorage and never sent to the server.

**Tech Stack:**
- Next.js 15 with App Router
- React 19
- TypeScript
- Tailwind CSS v4 (CSS-first configuration)
- shadcn/ui components
- PWA support

## Development Commands

```bash
# Install dependencies (uses pnpm)
pnpm install

# Run development server (http://localhost:3000)
pnpm dev

# Build for production
pnpm build

# Run production build locally
pnpm start

# Lint code
pnpm lint
```

## Architecture & Key Concepts

### 1. Client-Side API Key Storage
- User's Google Maps API key is stored in browser localStorage (never on server)
- Key: `google-maps-api-key`
- API calls are made from the client to our Next.js API route, which then calls Google Maps API with the user-provided key
- See: `components/converter-form.tsx` (lines 63-66, 76-77)

### 2. Usage Tracking System
- Tracks API usage in localStorage (key: `maps-to-gpx-usage`)
- Free tier limit: 10,000 requests/month (Google Maps Platform)
- Warning threshold at 80% (8,000 requests)
- History keeps last 100 requests
- See: `lib/usage-tracker.ts`

### 3. Google Maps URL Parsing
The app supports multiple Google Maps URL formats:
- API format: `?api=1&origin=X&destination=Y&travelmode=bicycling`
- Path format: `/dir/Location1/Location2/@lat,lng/data=...`
- Extracts travel mode from URL parameters or encoded data (`!3e0`=driving, `!3e1`=bicycling, `!3e2`=walking, `!3e3`=transit)
- See: `lib/maps-parser.ts`

### 4. Conversion Flow
1. **Client** (`converter-form.tsx`): User submits Google Maps URL + API key
2. **API Route** (`app/api/convert/route.ts`):
   - Parses URL to extract origin/destination/waypoints
   - Calls Google Directions API with user's API key
   - Decodes polyline using `@googlemaps/polyline-codec`
   - Generates GPX file using `lib/gpx-generator.ts`
3. **Client**: Downloads GPX file with filename based on route

### 5. Tailwind CSS v4 Configuration
**Important:** This project uses Tailwind v4's new CSS-first configuration (no `tailwind.config.js`):

- Theme variables defined in `app/globals.css` using `@theme` directive
- Colors must be in RGBA format: `--color-primary: rgba(24, 24, 27, 1);`
- **DO NOT** use arbitrary values like `bg-[var(--color-primary)]`
- **DO** use generated utility classes: `bg-primary`, `text-foreground`, `border-input`
- Tailwind automatically generates classes from `@theme` variables
- Dark mode uses `@media (prefers-color-scheme: dark)`

Example:
```css
/* ✅ Correct - in globals.css */
@theme {
  --color-primary: rgba(24, 24, 27, 1);
  --color-foreground: rgba(9, 9, 11, 1);
}

/* ✅ Correct - in components */
<div className="bg-primary text-foreground" />

/* ❌ Wrong - don't use arbitrary values */
<div className="bg-[var(--color-primary)] text-[var(--color-foreground)]" />
```

### 6. PWA Implementation
- Manifest: `public/manifest.json`
- Service worker: `public/sw.js` (basic offline support)
- Install prompt: `components/pwa-install-prompt.tsx`
- Viewport config separated from metadata (Next.js 15 requirement)
- See: `app/layout.tsx` (viewport export on lines 30-35)

### 7. Hydration Error Prevention
- Usage tracker wrapped with `mounted` state check to avoid SSR/client mismatch
- Only renders after client-side mount
- See: `components/converter-form.tsx` (lines 47, 57-59, 240)

## Important Notes

### Travel Mode Handling
- Currently hardcoded to `bicycling` mode in API route (line 46 of `app/api/convert/route.ts`)
- URL parser detects all travel modes but API only uses bicycling
- To support other modes: modify line 46 to use `routeParams.travelMode`

### Google Maps API
- Requires Directions API to be enabled
- Free tier: 10,000 requests/month
- API key should be restricted to:
  - HTTP referrers (domain restrictions)
  - Directions API only

### Security Considerations
- API keys stored client-side (localStorage)
- No server-side key storage
- Users must set up API key restrictions in Google Cloud Console
- App is designed for personal use (open-source, self-hostable)

## File Structure Highlights

```
app/
├── api/convert/route.ts       # Main conversion API endpoint
├── globals.css                # Tailwind v4 theme (RGBA colors)
├── layout.tsx                 # Root layout + PWA config
└── page.tsx                   # Home page

lib/
├── gpx-generator.ts           # GPX XML generation
├── maps-parser.ts             # Google Maps URL parsing logic
├── usage-tracker.ts           # Client-side usage tracking
└── utils.ts                   # cn() utility (tailwind-merge + clsx)

components/
├── converter-form.tsx         # Main form (API key + URL input)
├── pwa-install-prompt.tsx     # PWA install prompt
└── ui/                        # shadcn/ui components
```

## Deployment

- Designed for Vercel deployment
- No environment variables needed (client-side API keys)
- GitHub repo: https://github.com/MidenZer0/maps-to-gpx
