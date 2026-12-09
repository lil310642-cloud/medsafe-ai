import type { Ambulance, Hospital, LatLng, Zone } from './types'

export const CITY_NAME = 'Riyadh'
export const CITY_CENTER: LatLng = { lat: 24.7136, lng: 46.6753 }
export const EMERGENCY_NUMBER = '997'

export const INITIAL_HOSPITALS: Hospital[] = [
  { id: 'h1', name: 'King Faisal Specialist Hospital', area: 'Al Maather', location: { lat: 24.6705, lng: 46.6773 }, icuBeds: 6, totalIcu: 40, doctors: 12, bloodBank: true, specialties: ['cardiac', 'neuro', 'general'] },
  { id: 'h2', name: 'King Fahad Medical City', area: 'Al Sulimaniyah', location: { lat: 24.6894, lng: 46.7054 }, icuBeds: 10, totalIcu: 50, doctors: 15, bloodBank: true, specialties: ['trauma', 'neuro', 'cardiac', 'pediatric'] },
  { id: 'h3', name: 'King Abdulaziz Medical City (NG)', area: 'Ar Rimal', location: { lat: 24.7472, lng: 46.856 }, icuBeds: 8, totalIcu: 45, doctors: 13, bloodBank: true, specialties: ['trauma', 'burns', 'general'] },
  { id: 'h4', name: 'King Saud Medical City', area: 'Ulaishah', location: { lat: 24.6236, lng: 46.7031 }, icuBeds: 5, totalIcu: 35, doctors: 9, bloodBank: true, specialties: ['trauma', 'burns', 'maternity'] },
  { id: 'h5', name: 'King Khalid University Hospital', area: 'King Saud University', location: { lat: 24.7206, lng: 46.6253 }, icuBeds: 4, totalIcu: 25, doctors: 8, bloodBank: true, specialties: ['general', 'respiratory', 'neuro'] },
  { id: 'h6', name: 'Prince Sultan Cardiac Center', area: 'Al Wizarat', location: { lat: 24.683, lng: 46.693 }, icuBeds: 5, totalIcu: 20, doctors: 7, bloodBank: false, specialties: ['cardiac'] },
  { id: 'h7', name: 'Dr. Sulaiman Al Habib - Olaya', area: 'Olaya', location: { lat: 24.6993, lng: 46.683 }, icuBeds: 3, totalIcu: 18, doctors: 6, bloodBank: true, specialties: ['general', 'maternity', 'cardiac'] },
  { id: 'h8', name: 'Security Forces Hospital', area: 'Al Mursalat', location: { lat: 24.7381, lng: 46.7238 }, icuBeds: 6, totalIcu: 22, doctors: 7, bloodBank: true, specialties: ['trauma', 'general'] },
  { id: 'h9', name: 'King Abdullah Specialist Children\u2019s Hospital', area: 'Ar Rimal', location: { lat: 24.745, lng: 46.852 }, icuBeds: 4, totalIcu: 16, doctors: 6, bloodBank: false, specialties: ['pediatric', 'neuro'] },
  { id: 'h10', name: 'Dallah Hospital', area: 'An Nakheel', location: { lat: 24.7569, lng: 46.6563 }, icuBeds: 3, totalIcu: 14, doctors: 5, bloodBank: true, specialties: ['maternity', 'pediatric', 'respiratory'] },
]

export const INITIAL_AMBULANCES: Ambulance[] = [
  { id: 'a1', callSign: 'SRCA-MICU-01', type: 'MICU', status: 'available', location: { lat: 24.712, lng: 46.674 } },
  { id: 'a2', callSign: 'SRCA-ALS-02', type: 'ALS', status: 'available', location: { lat: 24.775, lng: 46.64 } },
  { id: 'a3', callSign: 'SRCA-BLS-03', type: 'BLS', status: 'available', location: { lat: 24.64, lng: 46.715 } },
  { id: 'a4', callSign: 'SRCA-ALS-04', type: 'ALS', status: 'available', location: { lat: 24.76, lng: 46.78 } },
  { id: 'a5', callSign: 'SRCA-BLS-05', type: 'BLS', status: 'available', location: { lat: 24.69, lng: 46.62 } },
  { id: 'a6', callSign: 'SRCA-MICU-06', type: 'MICU', status: 'available', location: { lat: 24.66, lng: 46.76 } },
  { id: 'a7', callSign: 'SRCA-NEO-07', type: 'NEONATAL', status: 'available', location: { lat: 24.73, lng: 46.7 } },
  { id: 'a8', callSign: 'SRCA-ALS-08', type: 'ALS', status: 'maintenance', location: { lat: 24.8, lng: 46.72 } },
]

export const INITIAL_ZONES: Zone[] = [
  { id: 'z1', name: 'King Fahd Rd / Olaya', center: { lat: 24.705, lng: 46.677 }, radiusKm: 1.8, factor: 2.3, kind: 'congestion' },
  { id: 'z2', name: 'Eastern Ring Rd (Exit 9-11)', center: { lat: 24.745, lng: 46.775 }, radiusKm: 1.6, factor: 1.9, kind: 'congestion' },
  { id: 'z3', name: 'Makkah Rd Interchange', center: { lat: 24.668, lng: 46.718 }, radiusKm: 1.3, factor: 1.8, kind: 'congestion' },
]

export const SAMPLE_SCENARIOS = [
  { label: 'Chest pain', text: '58 year old man in Olaya, crushing chest pain spreading to left arm, sweating heavily and short of breath.' },
  { label: 'Road crash', text: 'Car crash on Northern Ring Road. Driver bleeding heavily from the thigh, conscious but pale.' },
  { label: 'Stroke signs', text: 'Elderly woman suddenly cannot speak properly, face drooping on one side, right arm weak.' },
  { label: 'Labour', text: 'Pregnant woman, 38 weeks, water broke, contractions every 3 minutes.' },
  { label: 'Heat stroke', text: 'Construction worker collapsed in the heat, confused, very hot dry skin, breathing fast.' },
  { label: 'Newborn', text: 'Newborn baby breathing poorly with bluish lips, born 2 hours ago at home.' },
]
