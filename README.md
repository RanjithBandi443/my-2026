# My 2026

GitHub counted 13 days of my 2026. This archive keeps the parts of the year a contribution graph can't show.

Built for the [DEV New Year Challenge](https://dev.to/challenges/new-year-2026-12-30), with help from Claude.

## Run it

```bash
npm install
cp .env.example .env   # add your Gemini API key
npm run dev
```

Without a key, the site still works: questions fall back to a simple word search.

## Edit the year

All content is in `src/archive.ts`. Entries marked `draft: true` appear in `npm run dev` and are not shown on the production site.
Their text is still in the public code, so don't write anything private in a draft.

## How it works

- React, TypeScript and Vite for the site.
- `api/ask.ts` is a serverless function. It sends Gemini the published archive with the visitor's question and tells it to answer only from that.
- The API key stays on the server. The browser sends only the question.

## Deploy on Vercel

1. Import the GitHub repo in Vercel. It detects Vite by itself.
2. Add `GEMINI_API_KEY` under Environment Variables.
3. Deploy. Set a usage limit on the key, because anyone can ask questions.
