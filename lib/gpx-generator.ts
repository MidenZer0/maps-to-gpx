/**
 * GPX file generator for route coordinates
 */

export interface Coordinate {
  lat: number
  lng: number
}

/**
 * Generate a GPX file from an array of coordinates
 * @param coordinates Array of {lat, lng} coordinates
 * @param routeName Name of the route
 * @returns GPX file content as string
 */
export function generateGPX(
  coordinates: Coordinate[],
  routeName: string = 'Bicycling Route'
): string {
  const timestamp = new Date().toISOString()

  // GPX header
  let gpx = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Maps to GPX Converter"
  xmlns="http://www.topografix.com/GPX/1/1"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">
  <metadata>
    <name>${escapeXml(routeName)}</name>
    <time>${timestamp}</time>
  </metadata>
  <trk>
    <name>${escapeXml(routeName)}</name>
    <type>bicycling</type>
    <trkseg>
`

  // Add track points
  coordinates.forEach((coord) => {
    gpx += `      <trkpt lat="${coord.lat}" lon="${coord.lng}">
        <time>${timestamp}</time>
      </trkpt>
`
  })

  // GPX footer
  gpx += `    </trkseg>
  </trk>
</gpx>`

  return gpx
}

/**
 * Escape XML special characters
 */
function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/**
 * Create a downloadable blob from GPX content
 */
export function createGPXBlob(gpxContent: string): Blob {
  return new Blob([gpxContent], { type: 'application/gpx+xml' })
}

/**
 * Generate a filename for the GPX file based on route info
 */
export function generateFilename(origin: string, destination: string): string {
  const sanitize = (str: string) =>
    str.replace(/[^a-z0-9]/gi, '_').substring(0, 30)
  const timestamp = new Date().toISOString().split('T')[0]
  return `route_${sanitize(origin)}_to_${sanitize(destination)}_${timestamp}.gpx`
}
