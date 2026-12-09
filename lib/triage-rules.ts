import type { Triage } from './types'

type RuleTriage = Omit<Triage, 'source'>

const RULES: { test: RegExp; result: RuleTriage }[] = [
  {
    test: /newborn|neonat|infant|baby|مولود|رضيع|طفل حديث/i,
    result: { category: 'pediatric', severity: 'critical', severityScore: 9, requiredAmbulance: 'NEONATAL', summary: 'Possible neonatal respiratory distress.', requiredFacilities: ['NICU', 'Pediatrician'], firstAid: ['Keep the baby warm', 'Clear the airway gently', 'Watch breathing continuously'] },
  },
  {
    test: /chest|heart|cardiac|left arm|صدر|قلب|ذبحة/i,
    result: { category: 'cardiac', severity: 'critical', severityScore: 9, requiredAmbulance: 'MICU', summary: 'Suspected acute coronary syndrome.', requiredFacilities: ['Cath lab', 'Cardiac ICU'], firstAid: ['Keep patient seated and calm', 'Loosen tight clothing', 'Give aspirin if not allergic'] },
  },
  {
    test: /stroke|droop|slurr|cannot speak|seizure|unconscious|جلطة|سكتة|تشنج|فاقد الوعي|إغماء/i,
    result: { category: 'neuro', severity: 'critical', severityScore: 9, requiredAmbulance: 'ALS', summary: 'Suspected stroke, time-critical.', requiredFacilities: ['CT scan', 'Neurologist', 'Thrombolysis'], firstAid: ['Note time symptoms started', 'Do not give food or water', 'Lay on side if drowsy'] },
  },
  {
    test: /heat ?stroke|collapsed in the heat|hot dry skin|sunstroke/i,
    result: { category: 'general', severity: 'critical', severityScore: 8, requiredAmbulance: 'ALS', summary: 'Suspected heat stroke, rapid cooling needed.', requiredFacilities: ['Emergency department', 'Cooling therapy', 'ICU'], firstAid: ['Move to shade or AC', 'Remove excess clothing', 'Cool with water and fanning', 'Do not give fluids if confused'] },
  },
  {
    test: /burn|fire|scald|حرق|حريق/i,
    result: { category: 'burns', severity: 'high', severityScore: 7, requiredAmbulance: 'ALS', summary: 'Significant thermal burns.', requiredFacilities: ['Burns unit'], firstAid: ['Cool burns with running water for 20 min', 'Remove jewellery', 'Cover loosely with cling film'] },
  },
  {
    test: /pregnan|labou?r|contraction|water broke|حامل|ولادة|مخاض/i,
    result: { category: 'maternity', severity: 'high', severityScore: 6, requiredAmbulance: 'ALS', summary: 'Active labour.', requiredFacilities: ['Labour ward', 'Obstetrician'], firstAid: ['Keep mother lying on left side', 'Time contractions', 'Prepare clean towels'] },
  },
  {
    test: /crash|accident|bleed|fracture|fall|collision|حادث|نزيف|كسر|سقوط|اصطدام/i,
    result: { category: 'trauma', severity: 'critical', severityScore: 8, requiredAmbulance: 'ALS', summary: 'Trauma with active bleeding.', requiredFacilities: ['Trauma bay', 'Blood bank', 'Surgeon'], firstAid: ['Apply firm pressure to bleeding', 'Do not move neck', 'Keep patient warm'] },
  },
  {
    test: /breath|asthma|choking|wheez|تنفس|اختناق|ربو/i,
    result: { category: 'respiratory', severity: 'high', severityScore: 7, requiredAmbulance: 'ALS', summary: 'Acute breathing difficulty.', requiredFacilities: ['Oxygen', 'Ventilator'], firstAid: ['Sit patient upright', 'Use inhaler if available', 'Loosen clothing'] },
  },
]

export function ruleTriage(description: string): RuleTriage {
  return (
    RULES.find((r) => r.test.test(description))?.result ?? {
      category: 'general',
      severity: 'moderate',
      severityScore: 4,
      requiredAmbulance: 'BLS',
      summary: 'General medical emergency.',
      requiredFacilities: ['Emergency department'],
      firstAid: ['Keep patient comfortable', 'Monitor breathing and consciousness'],
    }
  )
}
