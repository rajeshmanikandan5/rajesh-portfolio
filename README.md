# Rajesh P — Personal Portfolio

Premium portfolio website built with **React 18 + TypeScript + Vite**.

## Quick Start

```bash
npm install
npm run dev       # → http://localhost:5173
npm run build     # → dist/
npm run preview   # preview production build locally
```

## Deploy to Vercel

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import repo
3. Vercel auto-detects Vite — click **Deploy**

> `vercel.json` is already configured. No changes needed.

## Add Your Resume

Drop your resume PDF into `/public/` and name it `Rajesh_P_Resume.pdf`.
The download button in the nav and hero will pick it up automatically.

## Customise Content

All portfolio data lives in one file:

```
src/data.ts
```

Edit your name, email, phone, GitHub URL, projects, skills, etc. there.
Everything re-renders automatically.

## Folder Structure

```
rajesh-portfolio/
├── public/
│   └── Rajesh_P_Resume.pdf        ← add your resume here
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx         ← also renders #hackathons
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Nav.tsx
│   │   ├── Primitives.tsx         ← Tag, Mono, Reveal, SectionHeader, SkillBar
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   ├── data.ts                    ← ALL content here
│   ├── hooks.ts                   ← useInView, useScrollSpy, useTypewriter
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── vercel.json
```

## Contact

- **Email:** rajeshmanikandan01@gmail.com
- **Phone:** +91 93454 26012
- **GitHub:** https://github.com/rajeshmanikandan5
