# Suhas C — Developer Portfolio

Personal portfolio website for **Suhas C** (Full Stack Developer, AI/ML Enthusiast, Salesforce Developer, Java Programmer), built with Next.js 16 (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lucide Icons.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure your Gmail App Password (or Resend/webhook) and optional project URLs:
   ```bash
   cp .env.example .env.local
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Production Build

```bash
npm run lint
npm run build
npm start
```

## Deploying to Vercel

1. Push this repository to GitHub (`.env.local` is excluded via `.gitignore`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add the environment variables from `.env.example` (such as `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `CONTACT_TO_EMAIL`, and optional project URLs) in **Project Settings -> Environment Variables**.
4. Deploy.
