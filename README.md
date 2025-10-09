# 🗺️ Maps to GPX Converter

Convert Google Maps routes (any travel mode) to downloadable GPX files for your GPS device or fitness tracker.

## ✨ Features

- 🚴 **All Travel Modes**: Bicycling, driving, walking, and transit routes
- 🔒 **Privacy-First**: Your API key stays in your browser (localStorage)
- 📱 **PWA Support**: Install on your phone like a native app
- 📊 **Usage Tracking**: Monitor your Google Maps API usage (10,000 free requests/month)
- ⚡ **Fast & Simple**: Copy URL → Paste → Download GPX
- 🎨 **Modern UI**: Built with Next.js 15, React 19, and Tailwind CSS v4

## 🚀 Quick Start

### For Users (No Installation!)

**Just visit the live app:** [maps-to-gpx.vercel.app](#) *(coming soon)*

1. Get your free Google Maps API key (see below)
2. Enter it once in the app (saved in your browser)
3. Paste any Google Maps route URL
4. Download your GPX file!

### For Developers (Self-hosting)

```bash
# Clone the repository
git clone https://github.com/MidenZer0/maps-to-gpx.git
cd maps-to-gpx

# Install dependencies
pnpm install

# Run the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🔑 Getting a Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/google/maps-apis)
2. Create a new project (or select existing)
3. Enable **Directions API**
4. Create an API key
5. **Important**: Set up API key restrictions (see [Security Best Practices](#security-best-practices))

**Free Tier:** 10,000 requests/month free!

## 🔒 Security Best Practices

### Protect Your API Key

After creating your API key, **always set restrictions** in Google Cloud Console:

#### Application Restrictions
- **HTTP referrers (websites)**
- Add your domain: `your-domain.vercel.app/*` or `localhost:3000/*` for development

#### API Restrictions
- **Restrict key to specific APIs**
- Only enable: **Directions API**

#### Additional Protection
- Set **quota limits** (e.g., 100 requests/day)
- Monitor usage regularly

**Why these restrictions matter:**
- Even if someone gets your key, they can only use it on your approved domains
- They can't use it for other Google services
- Rate limits prevent abuse

## 📦 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **UI**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (CSS-first configuration)
- **Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Deployment**: [Vercel](https://vercel.com)

## 🏗️ Project Structure

```
maps-to-gpx/
├── app/
│   ├── api/convert/          # API route for GPX conversion
│   ├── globals.css           # Tailwind CSS v4 configuration
│   ├── layout.tsx            # Root layout with PWA metadata
│   └── page.tsx              # Home page
├── components/
│   ├── converter-form.tsx    # Main form component
│   ├── pwa-install-prompt.tsx # PWA install prompt
│   └── ui/                   # shadcn/ui components
├── lib/
│   ├── gpx-generator.ts      # GPX file generation
│   ├── maps-parser.ts        # Google Maps URL parser
│   └── usage-tracker.ts      # API usage tracking
├── public/
│   ├── manifest.json         # PWA manifest
│   ├── sw.js                 # Service worker
│   └── icon.svg              # App icon
└── package.json
```

## 🔧 Development

### Install Dependencies

```bash
pnpm install
```

### Run Development Server

```bash
pnpm dev
```

### Build for Production

```bash
pnpm build
```

### Start Production Server

```bash
pnpm start
```

## 📱 Progressive Web App (PWA)

The app can be installed on your device:

**Desktop:**
- Chrome/Edge: Click the install icon in the address bar
- Or use the in-app install prompt

**iPhone/iPad:**
1. Open in Safari
2. Tap the Share button
3. Select "Add to Home Screen"

**Android:**
- Tap the install prompt that appears
- Or use Chrome's "Install app" menu option

## 🌍 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/MidenZer0/maps-to-gpx)

1. Click the button above
2. Connect your GitHub account
3. Deploy!

### Deploy Elsewhere

The app is a standard Next.js application and can be deployed to:
- Netlify
- Railway
- Your own server with Node.js

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Guidelines

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💡 Use Cases

- 🚴 **Cyclists**: Export bike routes to Garmin, Wahoo, or Strava
- 🏃 **Runners**: Plan running routes and export to fitness watches
- 🥾 **Hikers**: Create hiking trails for GPS devices
- 🚗 **Travelers**: Save road trip routes offline
- 📍 **Anyone**: Backup Google Maps routes as GPX files

## ❓ FAQ

### How much does this cost?

**Free!** Google provides 10,000 Directions API requests per month for free. At typical usage, this is plenty for personal use.

### Where is my API key stored?

Your API key is stored in your browser's localStorage. It never leaves your device and is never sent to our servers. We don't collect any data.

### Can I use this for commercial purposes?

Yes, the code is MIT licensed. However, check Google Maps API terms of service for your use case and consider their pricing beyond the free tier.

### What formats are supported?

Currently only GPX format. GPX is widely supported by:
- Garmin devices
- Wahoo devices
- Strava
- Komoot
- Most GPS devices and fitness apps

### Does this work offline?

The app can be installed as a PWA and works offline for the interface, but you need an internet connection to fetch routes from Google Maps API.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Powered by [Google Maps Directions API](https://developers.google.com/maps/documentation/directions)

## 📧 Contact

Have questions or suggestions? Open an issue on GitHub!

---

**Made with ❤️ for cyclists, runners, and outdoor enthusiasts**
