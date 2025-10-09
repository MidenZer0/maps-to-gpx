import { ConverterForm } from '@/components/converter-form'
import { PWAInstallPrompt } from '@/components/pwa-install-prompt'

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Maps to GPX Converter</h1>
          <p className="text-[var(--color-muted-foreground)]">
            Convert Google Maps routes (any mode) to GPX files for your GPS device
          </p>
        </header>

        <ConverterForm />

        <footer className="mt-12 text-center text-sm text-[var(--color-muted-foreground)]">
          <p>Powered by Google Maps Directions API</p>
          <p className="mt-1">
            Your API key is stored locally in your browser and never sent to our servers
          </p>
        </footer>
      </div>

      <PWAInstallPrompt />
    </main>
  )
}
