/**
 * Parse Google Maps URL to extract route parameters
 */
export interface RouteParams {
  origin: string
  destination: string
  waypoints?: string[]
  travelMode: string
}

/**
 * Parse a Google Maps URL and extract routing parameters
 * Supports formats like:
 * - https://www.google.com/maps/dir/?api=1&origin=Paris&destination=Lyon&travelmode=bicycling
 * - https://www.google.com/maps/dir/Paris/Lyon/data=...
 * - https://www.google.com/maps/dir/Address1/Address2/@lat,lng,zoom/data=...
 */
export function parseGoogleMapsUrl(url: string): RouteParams | null {
  try {
    const urlObj = new URL(url)

    // Check if it's a Google Maps URL
    if (!urlObj.hostname.includes('google.com') && !urlObj.hostname.includes('maps.app.goo.gl')) {
      throw new Error('Not a valid Google Maps URL')
    }

    // Get travel mode from URL params or extract from data parameter
    let travelmode = urlObj.searchParams.get('travelmode')

    // Try to extract travel mode from the data parameter
    // In Google Maps URLs: !3e0=driving, !3e1=bicycling, !3e2=walking, !3e3=transit
    if (!travelmode) {
      const dataParam = urlObj.pathname + urlObj.search
      if (dataParam.includes('!3e1')) {
        travelmode = 'bicycling'
      } else if (dataParam.includes('!3e0')) {
        travelmode = 'driving'
      } else if (dataParam.includes('!3e2')) {
        travelmode = 'walking'
      } else if (dataParam.includes('!3e3')) {
        travelmode = 'transit'
      } else {
        // Default to bicycling if not specified
        travelmode = 'bicycling'
      }
    }

    // Handle the api=1 format
    const origin = urlObj.searchParams.get('origin')
    const destination = urlObj.searchParams.get('destination')
    const waypointsParam = urlObj.searchParams.get('waypoints')

    if (origin && destination) {
      return {
        origin,
        destination,
        waypoints: waypointsParam ? waypointsParam.split('|') : undefined,
        travelMode: travelmode,
      }
    }

    // Handle the /dir/Location1/Location2 format
    const pathParts = urlObj.pathname.split('/').filter(Boolean)
    console.log('URL pathname:', urlObj.pathname)
    console.log('Path parts:', pathParts)

    // Find the 'dir' part (could be at index 0 or 1)
    const dirIndex = pathParts.findIndex(part => part === 'dir')

    if (dirIndex !== -1 && pathParts.length >= dirIndex + 3) {
      // Get all parts after 'dir' and before any @ or data segment
      const locations: string[] = []

      for (let i = dirIndex + 1; i < pathParts.length; i++) {
        const part = pathParts[i]

        // Stop at coordinate markers (@) or data segments
        if (part.startsWith('@') || part.startsWith('data=')) {
          break
        }

        // Decode and clean the location string
        const decoded = decodeURIComponent(part)

        // Skip empty strings
        if (decoded.trim()) {
          locations.push(decoded)
        }
      }

      console.log('Parsed locations:', locations)

      if (locations.length >= 2) {
        return {
          origin: locations[0],
          destination: locations[locations.length - 1],
          waypoints: locations.length > 2 ? locations.slice(1, -1) : undefined,
          travelMode: travelmode,
        }
      }
    }

    throw new Error('Unable to parse route parameters from URL. Make sure the URL contains origin and destination.')
  } catch (error) {
    console.error('Error parsing Google Maps URL:', error)
    return null
  }
}

/**
 * Validate that the URL contains a valid bicycling route
 */
export function validateBicyclingRoute(params: RouteParams): boolean {
  return params.travelMode.toLowerCase() === 'bicycling'
}
