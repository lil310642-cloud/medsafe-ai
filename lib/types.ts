export type LatLng = { lat: number; lng: number }

export const SPECIALTIES = [
  'cardiac',
  'trauma',
  'neuro',
  'burns',
  'maternity',
  'pediatric',
  'respiratory',
  'general',
] as const
export type Specialty = (typeof SPECIALTIES)[number]

export const SEVERITIES = ['critical', 'high', 'moderate', 'low'] as const
export type Severity = (typeof SEVERITIES)[number]

export const AMBULANCE_TYPES = ['BLS', 'ALS', 'MICU', 'NEONATAL'] as const
export type AmbulanceType = (typeof AMBULANCE_TYPES)[number]

export interface Hospital {
  id: string
  name: string
  area: string
  location: LatLng
  icuBeds: number
  totalIcu: number
  doctors: number
  bloodBank: boolean
  specialties: Specialty[]
}

export type AmbulanceStatus = 'available' | 'dispatched' | 'transporting' | 'maintenance'

export interface Ambulance {
  id: string
  callSign: string
  type: AmbulanceType
  status: AmbulanceStatus
  location: LatLng
}

export interface Zone {
  id: string
  name: string
  center: LatLng
  radiusKm: number
  factor: number
  kind: 'congestion' | 'blockage'
}

export interface Triage {
  category: Specialty
  severity: Severity
  severityScore: number
  requiredAmbulance: AmbulanceType
  summary: string
  requiredFacilities: string[]
  firstAid: string[]
  source: 'ai' | 'rules'
}

export interface HospitalRank {
  hospital: Hospital
  distanceKm: number
  score: number
  matches: boolean
  breakdown: { distance: number; icu: number; blood: number; doctors: number; match: number }
}

export interface AmbulanceRank {
  ambulance: Ambulance
  distanceKm: number
  etaMin: number
  trafficFactor: number
  suitable: boolean
  penaltyMin: number
  rankScore: number
}

export interface Leg {
  kind: 'to-patient' | 'to-hospital'
  path: LatLng[]
  km: number
  etaMin: number
  durationSec: number
  elapsedSec: number
  source: 'osrm' | 'direct'
}

export interface PatientInfo {
  name: string
  age: string
  bloodGroup: string
  description: string
}

export interface Incident {
  id: string
  createdAt: number
  patient: PatientInfo
  location: LatLng
  triage: Triage
  hospitalRanking: HospitalRank[]
  ambulanceRanking: AmbulanceRank[]
  hospitalId: string
  ambulanceId: string
  legs: Leg[]
  legIndex: number
  status: 'en-route' | 'transporting' | 'completed'
  position: LatLng
  reroutes: number
  log: { t: number; msg: string }[]
}
