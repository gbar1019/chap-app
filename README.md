# CHAP! — Japanese Speaking & Pronunciation

A web app for learning to speak Japanese through AI-powered conversation practice and slow audio playback. Built for tourists visiting Japan and absolute beginners.

## Features

- **Word Lookup** — type any English word/phrase, get Japanese pronunciation with romaji and syllable breakdown
- **Tourist Phrases** — curated survival phrases organized by category (restaurants, directions, shopping, etc.)
- **Structured Lessons** — guided learning path from greetings through hotel check-in
- **AI Conversation Practice** — chat with an AI tutor in the context of each lesson
- **Slow TTS Audio** — all audio plays at 0.75x speed so you can follow along

## Tech Stack

- **Frontend:** Next.js 15 (App Router) + Tailwind CSS v4
- **AI:** OpenAI GPT-4o mini (chat) + OpenAI TTS (text-to-speech)
- **Hosting:** Vercel

## Getting Started

1. Clone the repo and install dependencies:

```bash
cd chap-app
npm install
```

2. Create a `.env.local` file with your OpenAI API key:

```
OPENAI_API_KEY=sk-your-key-here
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Deploying to Vercel

1. Push the `chap-app` folder to a GitHub repo
2. Import the repo in [vercel.com](https://vercel.com)
3. Add `OPENAI_API_KEY` as an environment variable
4. Deploy

## Project Structure

```
src/
├── app/             # Next.js App Router pages + API routes
├── components/      # React components by feature
├── data/            # Static phrase and lesson content
├── hooks/           # Custom React hooks
├── lib/             # OpenAI client + prompt templates
└── types/           # TypeScript type definitions
```
