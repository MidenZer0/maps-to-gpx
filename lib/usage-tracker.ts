/**
 * Simple usage tracker for API requests
 * Stores usage data in localStorage for the local app
 */

interface UsageData {
  count: number
  lastReset: string
  history: Array<{ timestamp: string; success: boolean }>
}

const STORAGE_KEY = 'maps-to-gpx-usage'
const FREE_TIER_LIMIT = 10000 // Google Maps Platform free tier: 10,000 requests/month
const WARNING_THRESHOLD = FREE_TIER_LIMIT * 0.8 // Warn at 80% (8,000 requests)

/**
 * Get current usage data from storage
 */
export function getUsageData(): UsageData {
  if (typeof window === 'undefined') {
    return { count: 0, lastReset: new Date().toISOString(), history: [] }
  }

  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) {
    const initial: UsageData = {
      count: 0,
      lastReset: new Date().toISOString(),
      history: [],
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial))
    return initial
  }

  return JSON.parse(stored)
}

/**
 * Increment usage counter
 */
export function incrementUsage(success: boolean = true): UsageData {
  const usage = getUsageData()
  usage.count += 1
  usage.history.push({
    timestamp: new Date().toISOString(),
    success,
  })

  // Keep only last 100 entries
  if (usage.history.length > 100) {
    usage.history = usage.history.slice(-100)
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(usage))
  return usage
}

/**
 * Reset usage counter (e.g., start of new month)
 */
export function resetUsage(): UsageData {
  const usage: UsageData = {
    count: 0,
    lastReset: new Date().toISOString(),
    history: [],
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(usage))
  return usage
}

/**
 * Get the free tier limit
 */
export function getFreeTierLimit(): number {
  return FREE_TIER_LIMIT
}

/**
 * Get remaining requests in free tier
 */
export function getRemainingRequests(): number {
  const usage = getUsageData()
  return Math.max(0, FREE_TIER_LIMIT - usage.count)
}

/**
 * Check if usage is approaching the warning threshold
 */
export function isApproachingLimit(): boolean {
  const usage = getUsageData()
  return usage.count >= WARNING_THRESHOLD
}

/**
 * Check if usage has exceeded the free tier limit
 */
export function hasExceededLimit(): boolean {
  const usage = getUsageData()
  return usage.count >= FREE_TIER_LIMIT
}

/**
 * Get percentage of free tier used
 */
export function getUsagePercentage(): number {
  const usage = getUsageData()
  return (usage.count / FREE_TIER_LIMIT) * 100
}

/**
 * Format a number with thousands separator
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num)
}
