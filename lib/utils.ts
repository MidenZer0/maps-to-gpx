import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Utility function to merge Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format a number as USD currency
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

/**
 * Estimate API cost based on number of requests
 * Google Maps Directions API: $5 per 1000 requests
 */
export function estimateApiCost(requestCount: number): number {
  const costPerRequest = 0.005 // $5 per 1000 requests
  return requestCount * costPerRequest
}
