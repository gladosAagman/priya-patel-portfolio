# Payal Patel — Portfolio (Next.js 15, App Router)

Complete Next.js port of the portfolio: animated hero (WebThreads/OGL), Framer Motion
(`motion`) animations, ScrollStack skills, ScrollExpand showreel, dark/light theme, Tailwind CSS v4.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

- `src/app/layout.tsx` — metadata, fonts, theme bootstrap, global cursor
- `src/app/page.tsx` — nav, hero, all sections, footer
- `src/app/globals.css` — Tailwind v4 theme tokens (light + dark) and utilities
- `src/components/Sections.tsx` — About, Services, Skills, Process, Experience, Projects, Principles, Education, Contact
- `src/components/ui/prisma-hero.tsx` — hero with floating skill chips
- `src/components/reactbits/*` — WebThreads, ScrollStack, ScrollExpand, LogoLoop, ParticleText
- `public/images/*` — all images; `public/Payal_Patel_Resume.pdf` — résumé download

Deploy to Vercel: import the folder, framework auto-detected as Next.js, no env vars needed.
# priya-patel-portfolio
