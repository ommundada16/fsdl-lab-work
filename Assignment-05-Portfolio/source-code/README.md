# Om Mundada — Portfolio

Personal developer portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Local Development

```bash
# 1. Navigate to this folder
cd portfolio

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing Content

All content is in one typed file: **`data/portfolio.ts`**

- To add/edit **projects**, update the `projects` array.
- To add/edit **skills**, update the `skillGroups` array.
- To add/edit **experience**, update the `experience` array.
- Set your **résumé link**: change `RESUME_PDF_LINK` at the top of `data/portfolio.ts`.

## Vercel Deployment

```bash
# Install Vercel CLI (if not already installed)
npm i -g vercel

# Deploy (first time — follow prompts)
vercel

# Subsequent deploys
vercel --prod
```

No environment variables required — this is a fully static site.

**Or connect via the Vercel dashboard:**
1. Push to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Set **Root Directory** to `portfolio/` (since the project is in a sub-folder).
4. Deploy — zero config needed.

## Build

```bash
npm run build
```

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css        # Design system, light/dark tokens
│   ├── layout.tsx         # Root layout, fonts, SEO metadata
│   └── page.tsx           # Page entry — assembles all sections
├── components/
│   ├── Navbar.tsx         # Sticky nav with active section + theme toggle
│   ├── ThemeProvider.tsx  # Dark/light context (localStorage)
│   └── sections/
│       ├── HeroSection.tsx
│       ├── AboutSection.tsx
│       ├── ProjectsSection.tsx
│       ├── SkillsSection.tsx
│       ├── ExperienceSection.tsx
│       └── ContactSection.tsx
├── data/
│   └── portfolio.ts       # ← ALL content lives here
└── public/
    └── favicon.svg
```
