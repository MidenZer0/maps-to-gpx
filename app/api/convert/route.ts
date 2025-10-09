import { NextRequest, NextResponse } from 'next/server'
import { decode } from '@googlemaps/polyline-codec'
import { parseGoogleMapsUrl } from '@/lib/maps-parser'
import { generateGPX, type Coordinate } from '@/lib/gpx-generator'

/**
 * API Route: Convert Google Maps URL to GPX
 * POST /api/convert
 * Body: { url: string }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { url, apiKey } = body

    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { error: 'Invalid request: URL is required' },
        { status: 400 }
      )
    }

    if (!apiKey || typeof apiKey !== 'string') {
      return NextResponse.json(
        { error: 'Invalid request: Google Maps API key is required' },
        { status: 400 }
      )
    }

    // Parse the Google Maps URL
    const routeParams = parseGoogleMapsUrl(url)
    if (!routeParams) {
      return NextResponse.json(
        { error: 'Invalid Google Maps URL. Please provide a valid Maps URL with origin and destination.' },
        { status: 400 }
      )
    }

    // Log the detected travel mode
    console.log('Detected travel mode:', routeParams.travelMode)

    // Build Google Directions API request
    const directionsUrl = new URL('https://maps.googleapis.com/maps/api/directions/json')
    directionsUrl.searchParams.set('origin', routeParams.origin)
    directionsUrl.searchParams.set('destination', routeParams.destination)
    directionsUrl.searchParams.set('mode', 'bicycling')
    directionsUrl.searchParams.set('key', apiKey)

    if (routeParams.waypoints && routeParams.waypoints.length > 0) {
      directionsUrl.searchParams.set('waypoints', routeParams.waypoints.join('|'))
    }

    // Call Google Directions API
    const directionsResponse = await fetch(directionsUrl.toString())
    const directionsData = await directionsResponse.json()

    console.log('Google API Status:', directionsData.status)
    console.log('Google API Response:', JSON.stringify(directionsData, null, 2))

    if (directionsData.status !== 'OK') {
      const errorMessage = directionsData.error_message || directionsData.status

      if (directionsData.status === 'OVER_QUERY_LIMIT') {
        return NextResponse.json(
          { error: 'API quota exceeded. Please try again later or check your API key limits.' },
          { status: 429 }
        )
      }

      return NextResponse.json(
        { error: `Google Maps API error: ${errorMessage}` },
        { status: 400 }
      )
    }

    // Extract route polyline
    const route = directionsData.routes[0]
    if (!route) {
      return NextResponse.json(
        { error: 'No route found for the given origin and destination' },
        { status: 404 }
      )
    }

    const overviewPolyline = route.overview_polyline?.points || route.overview_polyline?.encoded
    console.log('Overview polyline:', overviewPolyline ? 'Found' : 'Not found')
    console.log('Route structure:', JSON.stringify(Object.keys(route), null, 2))

    if (!overviewPolyline) {
      return NextResponse.json(
        { error: 'Route polyline not available' },
        { status: 500 }
      )
    }

    // Decode polyline to coordinates
    const decodedCoordinates = decode(overviewPolyline, 5)
    const coordinates: Coordinate[] = decodedCoordinates.map(([lat, lng]) => ({
      lat,
      lng,
    }))

    // Generate GPX
    const routeName = `${routeParams.origin} to ${routeParams.destination}`
    const gpxContent = generateGPX(coordinates, routeName)

    // Return GPX content with metadata
    return NextResponse.json({
      success: true,
      gpx: gpxContent,
      metadata: {
        origin: routeParams.origin,
        destination: routeParams.destination,
        distance: route.legs[0]?.distance?.text || 'Unknown',
        duration: route.legs[0]?.duration?.text || 'Unknown',
        pointsCount: coordinates.length,
      },
    })
  } catch (error) {
    console.error('Error converting route:', error)
    return NextResponse.json(
      {
        error: 'An unexpected error occurred while converting the route',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
