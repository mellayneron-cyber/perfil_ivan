# Yifan Zhao — Personal Portfolio

Personal portfolio website for Yifan Zhao (赵祎凡).
Built with Astro + Tailwind CSS. Trilingual (中文 / English / Español).

## Stack

- **Astro 4** — Static site generator, fast load, SEO-friendly
- **Tailwind CSS 3** — Utility-first CSS
- **@astrojs/sitemap** — Auto-generated sitemap
- **Custom i18n routing** — Path-based locale switching (`/zh/`, `/en/`, `/es/`)

## Project Structure

```
src/
├── components/          # Reusable sections
│   ├── Hero.astro      # Top hero + quick facts
│   ├── Now.astro       # What I'm doing now
│   ├── Ventures.astro  # Career ventures
│   ├── Metrics.astro   # Key numbers
│   ├── Philosophy.astro # Operating principles
│   ├── Systems.astro   # AI / systems stack
│   └── Contact.astro   # Email, WeChat, LinkedIn, TikTok
├── i18n/               # Dictionary files (zh/en/es)
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   ├── index.astro     # Default (zh)
│   ├── zh/index.astro
│   ├── en/index.astro
│   └── es/index.astro
└── styles/
    └── global.css      # Tailwind + custom CSS
```

## Design Direction

- **B40% (作品集感)**: 12-grid layout, generous whitespace, Playfair Display + Inter typography
- **C20% (人格化)**: Direct language, first-person, no resume dumps
- **D40% (技术感)**: Dark/light mode, ASCII corner decorations, mono labels, terminal-style system diagram
- **Color palette**: Ink `#0A0A0A` · Paper `#FAFAF7` · Ember `#FF5C00` · Moss `#1B4D3E`

## Development

```bash
# Install dependencies
npm install

# Dev server (http://localhost:4321)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

Recommended: **Vercel** (free tier, auto-deploy on git push, supports Astro out of box).

Initial URL: `yifan-zhao.vercel.app`
Can later switch to custom domain if Yifan buys one.

## Content Update Workflow

1. Edit dictionary files in `src/i18n/{zh,en,es}.ts`
2. Keep keys consistent across all three languages
3. Astro will hot-reload in dev mode

## Notes

- **Privacy**: This build intentionally does NOT mention Honey Whale opportunity, internal BSTD trust issues, or any decision logic. Only objective achievements.
- **Contact placeholders**: Email `yifan.zhao@example.com` and LinkedIn URL are placeholders — replace before deploy.
- **Future**: Yifan will provide real photos to replace ASCII/placeholder visuals.
