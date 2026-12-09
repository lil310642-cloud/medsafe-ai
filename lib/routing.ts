import { pathKm } from './engine'
import type { LatLng } from './types'

export interface RouteResult {
  path: LatLng[]
  km: number
  source: 'osrm' | 'direct'
}

/** Road-network route from the public OSRM server, falling back to a straight line if it is slow or down. */
export async function fetchRoute(points: LatLng[]): Promise<RouteResult> {
  const coords = points.map((p) => `${p.lng.toFixed(5)},${p.lat.toFixed(5)}`).join(';')
  try {
    const res = await fetch(
      `https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson`,
      { signal: AbortSignal.timeout(5000) },
    )
    const data = await res.json()
    if (data.code === 'Ok' && data.routes?.[0]) {
      const path: LatLng[] = data.routes[0].geometry.coordinates.map(([lng, lat]: [number, number]) => ({ lat, lng }))
      return { path, km: data.routes[0].distance / 1000, source: 'osrm' }
    }
  } catch {
    // fall through to the direct line
  }
  return { path: points, km: pathKm(points) * 1.3, source: 'direct' }
}
