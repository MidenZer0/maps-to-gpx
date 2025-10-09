'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertCircle, Download, Loader2, MapPin } from 'lucide-react'
import { createGPXBlob, generateFilename } from '@/lib/gpx-generator'
import { incrementUsage, getUsageData, hasExceededLimit, getUsagePercentage, formatNumber, getFreeTierLimit, getRemainingRequests } from '@/lib/usage-tracker'

interface ConversionResult {
  gpx: string
  metadata: {
    origin: string
    destination: string
    distance: string
    duration: string
    pointsCount: number
  }
}

export function ConverterForm() {
  const [url, setUrl] = useState('')
  const [apiKey, setApiKey] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<ConversionResult | null>(null)
  const [usageWarning, setUsageWarning] = useState<boolean>(false)
  const [usageCount, setUsageCount] = useState(0)
  const [usagePercentage, setUsagePercentage] = useState(0)
  const [remainingRequests, setRemainingRequests] = useState(0)
  const [mounted, setMounted] = useState(false)

  // Update usage data on mount and after conversions
  const updateUsageData = () => {
    const usage = getUsageData()
    setUsageCount(usage.count)
    setUsagePercentage(getUsagePercentage())
    setRemainingRequests(getRemainingRequests())
  }

  useEffect(() => {
    // Only run on client
    setMounted(true)
    updateUsageData()

    // Load saved API key
    const savedKey = localStorage.getItem('google-maps-api-key')
    if (savedKey) {
      setApiKey(savedKey)
    }
  }, [])

  const handleConvert = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setResult(null)

    // Save API key to localStorage
    if (apiKey) {
      localStorage.setItem('google-maps-api-key', apiKey)
    }

    try {
      const response = await fetch('/api/convert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url, apiKey }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Conversion failed')
      }

      setResult(data)

      // Track usage
      incrementUsage(true)
      updateUsageData()

      // Check if approaching limit
      if (hasExceededLimit()) {
        setUsageWarning(true)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred')
      incrementUsage(false)
      updateUsageData()
    } finally {
      setIsLoading(false)
    }
  }

  const handleDownload = () => {
    if (!result) return

    const blob = createGPXBlob(result.gpx)
    const downloadUrl = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = downloadUrl
    link.download = generateFilename(result.metadata.origin, result.metadata.destination)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(downloadUrl)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-6 w-6" />
            Convert Google Maps Route to GPX
          </CardTitle>
          <CardDescription>
            Paste any Google Maps route URL to convert it to a downloadable GPX file
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleConvert} className="space-y-6">
            <div className="space-y-2.5">
              <label htmlFor="api-key" className="text-sm font-medium text-[var(--color-foreground)]">
                Google Maps API Key
              </label>
              <Input
                id="api-key"
                type="password"
                placeholder="Enter your Google Maps API Key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                disabled={isLoading}
                required
                className="w-full"
              />
              <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed">
                Get your free API key at{' '}
                <a
                  href="https://console.cloud.google.com/google/maps-apis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-brand)] underline hover:text-[var(--color-brand)]/80 transition-colors"
                >
                  Google Cloud Console
                </a>
                {' '}(10,000 free requests/month)
              </p>
            </div>

            <div className="space-y-2.5">
              <label htmlFor="maps-url" className="text-sm font-medium text-[var(--color-foreground)]">
                Google Maps URL
              </label>
              <Input
                id="maps-url"
                type="url"
                placeholder="https://www.google.com/maps/dir/?api=1&origin=Paris&destination=Lyon"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                disabled={isLoading}
                required
                className="w-full"
              />
              <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed">
                Just copy and paste the URL from Google Maps - any travel mode works!
              </p>
            </div>

            <Button type="submit" disabled={isLoading || !url || !apiKey} className="w-full" size="lg">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Converting...
                </>
              ) : (
                'Convert to GPX'
              )}
            </Button>
          </form>

          {error && (
            <Alert variant="destructive" className="mt-4">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {result && (
            <div className="mt-6 space-y-4">
              <Alert variant="success">
                <Download className="h-4 w-4" />
                <AlertTitle>Conversion Successful!</AlertTitle>
                <AlertDescription>
                  <div className="space-y-1 mt-2">
                    <p className="font-medium text-[var(--color-success)]">
                      {result.metadata.origin} → {result.metadata.destination}
                    </p>
                    <p className="text-sm">
                      Distance: {result.metadata.distance} • Duration: {result.metadata.duration}
                    </p>
                    <p className="text-sm">
                      {result.metadata.pointsCount} GPS points
                    </p>
                  </div>
                </AlertDescription>
              </Alert>

              <Button onClick={handleDownload} className="w-full" size="lg">
                <Download className="mr-2 h-5 h-5" />
                Download GPX File
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Usage Tracker */}
      {mounted && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[var(--color-muted-foreground)]">API Usage</span>
                <span className="font-medium">{usageCount} requests</span>
              </div>
              <div className="h-2 w-full bg-[var(--color-secondary)] rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    usagePercentage >= 80 ? 'bg-[var(--color-destructive)]' : 'bg-[var(--color-primary)]'
                  }`}
                  style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                />
              </div>
              <p className="text-xs text-[var(--color-muted-foreground)]">
                {formatNumber(remainingRequests)} requests remaining of {formatNumber(getFreeTierLimit())} free monthly limit
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {usageWarning && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Free Tier Limit Approaching</AlertTitle>
          <AlertDescription>
            You've used {usageCount} of your 10,000 free monthly requests. After the free tier, Google may charge ~$5 per 1,000 requests if you upgrade to a paid account.
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}
