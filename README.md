# Gberaflow

AI-powered software migration and integration platform.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Set `RESEND_API_KEY` and a verified `CONTACT_FROM_EMAIL` before contact enquiries can be delivered to `admin@gberaflow.com`. Set `AI_GATEWAY_API_KEY` or `OPENAI_API_KEY` before AI mapping can return suggestions.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run lint` — lint
- `npm run typecheck` — TypeScript check
