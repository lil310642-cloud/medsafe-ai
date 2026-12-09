# MedSafe Riyadh
AI emergency dispatch & hospital matching. Works with zero setup (rule-based triage fallback, Arabic + English).

## Run on your computer
npm install
npm run dev     # open http://localhost:3000

## Deploy free (Vercel)
1. Put this folder in a GitHub repo.
2. vercel.com -> Add New Project -> import the repo -> Deploy.
(Optional) add env var AI_GATEWAY_API_KEY to turn on the AI model triage.
