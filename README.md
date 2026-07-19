# Beauty & Aesthetic Clinic by Beena Kanwal — Website

Next.js 15 (App Router) + Tailwind CSS site for the clinic, with a Groq-powered
Llama 3.1 chatbot widget.

## Run locally

```bash
npm install
cp .env.local.example .env.local   # then paste your Groq API key
npm run dev
```

Open http://localhost:3000

## Chatbot

- Get a free Groq API key: https://console.groq.com/keys
- Put it in `.env.local` as `GROQ_API_KEY=...`
- Model used: `llama-3.1-8b-instant` (edit in `src/app/api/chat/route.ts`)
- Widget UI: `src/components/Chatbot.tsx`
- Clinic facts fed to the bot live in `src/lib/clinic.ts`

## Pages

- `/` Home
- `/about`
- `/services`
- `/gallery`
- `/contact`

## Deploy

Deploy to Vercel (or any Node host). Set `GROQ_API_KEY` as an environment
variable in your hosting dashboard.
