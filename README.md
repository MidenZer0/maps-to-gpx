# Maps to GPX Converter

A local-only web application that converts Google Maps bicycling routes to downloadable GPX files. Built with Next.js 15, React 19, **Tailwind CSS v4** (CSS-only configuration), and shadcn/ui.

## Features

- ✨ Convert Google Maps bicycling routes to GPX format
- 🚴 Specifically optimized for bicycling routes
- 📊 Built-in API usage tracking with visual indicators
- ⚠️ Usage warnings to stay within Google Maps free tier
- 🎨 Clean, minimalist UI with shadcn/ui components
- 🔒 Runs entirely on your local machine
- 📱 Responsive design with dark mode support

## Tech Stack

- **Framework**: Next.js 15.5.4 (App Router)
- **React**: 19.2.0
- **Styling**: Tailwind CSS v4.1.14 (CSS-only configuration with @theme directive)
- **UI Components**: shadcn/ui
- **Language**: TypeScript 5.9
- **Package Manager**: pnpm
- **API**: Google Maps Directions API

## Prerequisites

- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)
- Google Maps API key with Directions API enabled

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Google Maps API Key

1. Get your API key from [Google Cloud Console](https://console.cloud.google.com/google/maps-apis)
2. Enable the **Directions API** for your project
3. Update `.env.local` with your API key:

```env
GOOGLE_MAPS_API_KEY=your_actual_api_key_here
NEXT_PUBLIC_USAGE_WARNING_THRESHOLD=150
```

### 3. Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production (Optional)

```bash
pnpm build
pnpm start
```

## Usage

1. Go to [Google Maps](https://www.google.com/maps) and create a bicycling route
2. Copy the URL (should look like `https://www.google.com/maps/dir/?api=1&origin=Paris&destination=Lyon&travelmode=bicycling`)
3. Paste the URL into the input field in the app
4. Click "Convert to GPX"
5. Download your GPX file

### Supported URL Formats

- `https://www.google.com/maps/dir/?api=1&origin=Paris&destination=Lyon&travelmode=bicycling`
- `https://www.google.com/maps/dir/Paris/Lyon` (with `travelmode=bicycling` parameter)

## API Usage & Costs

- **Google Maps Directions API**: $5 per 1000 requests
- **Free tier**: $200/month credit (≈40,000 requests)
- **Default warning threshold**: $150/month (≈30,000 requests)

The app includes a built-in usage tracker that stores request counts in your browser's localStorage and displays warnings when approaching the threshold.

## Project Structure

```
├── app/
│   ├── api/
│   │   └── convert/
│   │       └── route.ts          # API endpoint for conversion
│   ├── globals.css               # Tailwind v4 with @theme directive
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/
│   ├── ui/                       # shadcn/ui components
│   │   ├── alert.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── input.tsx
│   └── converter-form.tsx        # Main conversion form
├── lib/
│   ├── gpx-generator.ts          # GPX file generation logic
│   ├── maps-parser.ts            # Google Maps URL parser
│   ├── usage-tracker.ts          # API usage tracking
│   └── utils.ts                  # Utility functions
├── .env.local                    # Environment variables (update this!)
├── next.config.js                # Next.js configuration
├── package.json                  # Dependencies
├── postcss.config.mjs            # PostCSS config for Tailwind v4
└── tsconfig.json                 # TypeScript configuration
```

## Tailwind CSS v4 Implementation

This project uses **Tailwind CSS v4** with a **CSS-only configuration** approach:

### Key Features

- ✅ **No `tailwind.config.ts` file** - Everything is configured in CSS
- ✅ **@theme directive** - Theme variables defined directly in `globals.css`
- ✅ **Native CSS variables** - All theme values available as CSS custom properties
- ✅ **@import "tailwindcss"** - Single import instead of multiple @tailwind directives
- ✅ **5x faster builds** - Improved performance over v3
- ✅ **Built-in dark mode** - Using @media (prefers-color-scheme: dark)

### Configuration in `app/globals.css`

```css
@import "tailwindcss";

@theme {
  /* Colors */
  --color-background: 0 0% 100%;
  --color-foreground: 222.2 84% 4.9%;
  --color-primary: 222.2 47.4% 11.2%;
  /* ... more theme variables ... */

  /* Border Radius */
  --radius: 0.5rem;

  /* Dark mode */
  @media (prefers-color-scheme: dark) {
    --color-background: 222.2 84% 4.9%;
    --color-foreground: 210 40% 98%;
    /* ... dark mode overrides ... */
  }
}
```

### Using Theme Variables in Components

Components reference CSS variables directly:

```tsx
className="bg-[var(--color-primary)] text-[var(--color-primary-foreground)]"
```

### Browser Support

Tailwind CSS v4 targets modern browsers:
- Safari 16.4+
- Chrome 111+
- Firefox 128+

## Google Maps Integration

The app:

1. Parses the Google Maps URL to extract origin, destination, and waypoints
2. Calls the Google Directions API with `mode=bicycling`
3. Decodes the polyline using `@googlemaps/polyline-codec`
4. Generates a GPX file with track points
5. Returns the GPX for download

## Usage Tracking

- Stores request counts in browser localStorage
- Estimates cost at $0.005 per request
- Shows visual progress bar
- Warns at 80% of threshold (default $150)

## Troubleshooting

### "API key not found" error

Make sure you've updated `.env.local` with your `GOOGLE_MAPS_API_KEY`.

### "OVER_QUERY_LIMIT" error

You've exceeded your API quota. Check your usage in Google Cloud Console.

### Invalid URL error

Ensure your URL:
- Is from Google Maps
- Contains origin and destination
- Uses `travelmode=bicycling`

### Styles not loading

1. Ensure you're using Tailwind CSS v4 (`pnpm list tailwindcss`)
2. Check that `postcss.config.mjs` uses `@tailwindcss/postcss`
3. Verify `globals.css` uses `@import "tailwindcss"`

## License

This project is for personal use only. Not for public deployment.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Styled with [Tailwind CSS v4](https://tailwindcss.com/)
- Powered by [Google Maps Directions API](https://developers.google.com/maps/documentation/directions)
