import { generateText, Output } from 'ai'
import { z } from 'zod'
import { ruleTriage } from '@/lib/triage-rules'
import { AMBULANCE_TYPES, SEVERITIES, SPECIALTIES } from '@/lib/types'

export const maxDuration = 30

const triageSchema = z.object({
  category: z.enum(SPECIALTIES).describe('Hospital specialty best suited to this emergency'),
  severity: z.enum(SEVERITIES),
  severityScore: z.number().int().min(1).max(10).describe('1 = minor, 10 = immediately life-threatening'),
  requiredAmbulance: z
    .enum(AMBULANCE_TYPES)
    .describe('BLS basic, ALS advanced life support, MICU mobile ICU for cardiac/critical, NEONATAL for newborns'),
  summary: z.string().describe('One short clinical sentence for the dispatcher'),
  requiredFacilities: z.array(z.string()).max(4),
  firstAid: z.array(z.string()).max(4).describe('Short instructions a bystander can follow before the ambulance arrives'),
})

const requestSchema = z.object({
  description: z.string().trim().min(3).max(1000),
  age: z.string().max(10).optional(),
})

export async function POST(req: Request) {
  const parsed = requestSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return Response.json({ error: 'Describe the emergency in a few words.' }, { status: 400 })

  const { description, age } = parsed.data
  if (!process.env.AI_GATEWAY_API_KEY) return Response.json({ ...ruleTriage(description), source: 'rules' })
  try {
    const { output } = await generateText({
      model: 'google/gemini-3.5-flash',
      output: Output.object({ schema: triageSchema }),
      system:
        'You are an emergency medical dispatch triage assistant. Classify the emergency conservatively: when unsure, choose the higher severity. Keep instructions brief and safe for laypeople.',
      prompt: `Patient age: ${age || 'unknown'}\nCaller description: ${description}`,
    })
    return Response.json({ ...output, source: 'ai' })
  } catch (error) {
    console.error('AI triage failed, using rule-based fallback', error)
    return Response.json({ ...ruleTriage(description), source: 'rules' })
  }
}
