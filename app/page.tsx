import { ConverterForm } from '@/components/converter-form'
import { PWAInstallPrompt } from '@/components/pwa-install-prompt'
import { Bike } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen p-6 sm:p-8 lg:p-12">
      <div className="max-w-4xl mx-auto space-y-16">
        {/* Hero Section */}
        <header className="text-center space-y-6 pt-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[hsl(var(--color-brand))] to-[hsl(var(--color-secondary))] shadow-lg mb-4">
            <Bike className="w-8 h-8 text-white" strokeWidth={2.5} />
          </div>

          <div className="space-y-3">
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight bg-gradient-to-r from-[hsl(var(--color-brand))] via-[hsl(var(--color-secondary))] to-[hsl(var(--color-accent))] bg-clip-text text-transparent">
              Maps to GPX
            </h1>
            <p className="text-xl sm:text-2xl text-[var(--color-muted-foreground)] font-light">
              Transform your routes into GPS adventures
            </p>
            <p className="text-base text-[var(--color-muted-foreground)] max-w-2xl mx-auto">
              Convert Google Maps routes from any travel mode into downloadable GPX files
              for your GPS device or fitness tracker
            </p>
          </div>
        </header>

        {/* Main Content */}
        <div className="space-y-6">
          <ConverterForm />
        </div>

        {/* Footer */}
        <footer className="pt-12 pb-8 border-t border-[var(--color-border)]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--color-muted-foreground)]">
            <div className="flex items-center gap-2">
              <Bike className="w-4 h-4 text-[var(--color-brand)]" />
              <span>Built for cyclists, runners, and explorers</span>
            </div>
            <div className="text-center sm:text-right">
              <p>Powered by Google Maps Directions API</p>
              <p className="text-xs mt-1 opacity-75">
                Your API key stays in your browser • 100% private
              </p>
            </div>
          </div>
        </footer>
      </div>

      <PWAInstallPrompt />
    </main>
  )
}
