import type {
  Ambulance,
  AmbulanceRank,
  AmbulanceType,
  Hospital,
  HospitalRank,
  LatLng,
  Severity,
  Specialty,
  Zone,
} from './types'

const EARTH_RADIUS_KM = 6371
const AMBULANCE_CITY_SPEED_KMH = 38
const ROAD_WINDING_FACTOR = 1.3

export function haversineKm(a: LatLng, b: LatLng): number {
  const toRad = (d: number) => (d * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h))
}

export function pathKm(path: LatLng[]): number {
  let total = 0
  for (let i = 1; i < path.length; i++) total += haversineKm(path[i - 1], path[i])
  return total
}

export function pointAlong(path: LatLng[], fraction: number): LatLng {
  if (path.length === 0) return { lat: 0, lng: 0 }
  if (fraction <= 0) return path[0]
  if (fraction >= 1) return path[path.length - 1]
  const target = pathKm(path) * fraction
  let walked = 0
  for (let i = 1; i < path.length; i++) {
    const seg = haversineKm(path[i - 1], path[i])
    if (walked + seg >= target) {
      const t = seg === 0 ? 0 : (target - walked) / seg
      return {
        lat: path[i - 1].lat + (path[i].lat - path[i - 1].lat) * t,
        lng: path[i - 1].lng + (path[i].lng - path[i - 1].lng) * t,
      }
    }
    walked += seg
  }
  return path[path.length - 1]
}

export function remainingPath(path: LatLng[], fraction: number): LatLng[] {
  const target = pathKm(path) * fraction
  let walked = 0
  for (let i = 1; i < path.length; i++) {
    walked += haversineKm(path[i - 1], path[i])
    if (walked >= target) return [pointAlong(path, fraction), ...path.slice(i)]
  }
  return [path[path.length - 1]]
}

/** Samples a path and returns a slowdown multiplier from congestion and blockage zones it crosses. */
export function trafficFactor(path: LatLng[], zones: Zone[]): number {
  const samples = 24
  let extra = 0
  for (let i = 0; i <= samples; i++) {
    const p = pointAlong(path, i / samples)
    let worst = 1
    for (const z of zones) if (haversineKm(p, z.center) <= z.radiusKm) worst = Math.max(worst, z.factor)
    extra += worst - 1
  }
  return 1 + extra / (samples + 1)
}

export function etaMinutes(km: number, factor: number): number {
  return (km / AMBULANCE_CITY_SPEED_KMH) * 60 * factor
}

export function rankHospitals(hospitals: Hospital[], patient: LatLng, type: Specialty): HospitalRank[] {
  return hospitals
    .map((hospital) => {
      const distanceKm = haversineKm(patient, hospital.location)
      const matches = hospital.specialties.includes(type)
      const breakdown = {
        distance: -(distanceKm * 2),
        icu: hospital.icuBeds * 3,
        blood: hospital.bloodBank ? 10 : 0,
        doctors: hospital.doctors * 2,
        match: matches ? 25 : 0,
      }
      const score = 100 + breakdown.distance + breakdown.icu + breakdown.blood + breakdown.doctors + breakdown.match
      return { hospital, distanceKm, score, matches, breakdown }
    })
    .sort((a, b) => b.score - a.score)
}

const CAPABILITY: Record<AmbulanceType, number> = { BLS: 1, ALS: 2, MICU: 3, NEONATAL: 2 }

function suitability(have: AmbulanceType, need: AmbulanceType, severity: Severity) {
  if (need === 'NEONATAL') {
    if (have === 'NEONATAL') return { suitable: true, penaltyMin: 0 }
    return { suitable: severity !== 'critical', penaltyMin: 8 }
  }
  if (have === 'NEONATAL') return { suitable: false, penaltyMin: 30 }
  const gap = CAPABILITY[need] - CAPABILITY[have]
  if (gap <= 0) return { suitable: true, penaltyMin: 0 }
  return { suitable: !(severity === 'critical' && gap >= 2), penaltyMin: gap * 5 }
}

export function rankAmbulances(
  ambulances: Ambulance[],
  patient: LatLng,
  need: AmbulanceType,
  severity: Severity,
  zones: Zone[],
): AmbulanceRank[] {
  return ambulances
    .filter((a) => a.status === 'available')
    .map((ambulance) => {
      const distanceKm = haversineKm(ambulance.location, patient) * ROAD_WINDING_FACTOR
      const factor = trafficFactor([ambulance.location, patient], zones)
      const etaMin = etaMinutes(distanceKm, factor)
      const { suitable, penaltyMin } = suitability(ambulance.type, need, severity)
      const rankScore = etaMin + penaltyMin + (suitable ? 0 : 1000)
      return { ambulance, distanceKm, etaMin, trafficFactor: factor, suitable, penaltyMin, rankScore }
    })
    .sort((a, b) => a.rankScore - b.rankScore)
}

/** One simulated minute plays back in roughly one real second so dispatches finish while you watch. */
export function playbackSeconds(etaMin: number): number {
  return Math.min(28, Math.max(7, etaMin))
}

export function detourPoint(a: LatLng, b: LatLng, offsetKm: number): LatLng {
  const mid = { lat: (a.lat + b.lat) / 2, lng: (a.lng + b.lng) / 2 }
  const dLat = b.lat - a.lat
  const dLng = b.lng - a.lng
  const len = Math.hypot(dLat, dLng) || 1
  const degPerKm = 1 / 111
  return { lat: mid.lat + (-dLng / len) * offsetKm * degPerKm, lng: mid.lng + (dLat / len) * offsetKm * degPerKm }
}
