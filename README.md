# Andrew Getz - Portfolio & Blog

Personal portfolio and writing site at [andrewgetz.com](https://andrewgetz.com), built with [Astro](https://astro.build) and [Vercel Geist design principles](https://vercel.com/geist/introduction).

## Features

- **Modern stack**: Astro v7, TypeScript, modern CSS
- **Design system**: Clean, minimalist Geist-inspired UI (dark default + light theme)
- **Performance**: Static site generation
- **Content**: Markdown via Astro Content Collections (`src/content/posts/`)
- **SEO**: Meta tags, structured data, sitemap
- **Accessibility**: Semantic HTML and ARIA support
- **Responsive**: Mobile-first layout
- **Themes**: Dark/light toggle with system preference detection

## Tech Stack

- **Framework**: [Astro](https://astro.build) — static site generation
- **Styling**: CSS custom properties, Geist design system
- **Typography**: Geist Sans, Geist Mono, Geist Pixel
- **Content**: Markdown + frontmatter, Astro Content Collections
- **Deployment**: GitHub Pages via GitHub Actions
- **Analytics**: Optional (Vercel, Plausible, or Google); off by default

## Project Structure

```
src/
├── components/      # Reusable UI components
├── content/
│   └── posts/       # All writing and work (Markdown)
├── layouts/         # Page layout templates
├── pages/           # File-based routing
│   ├── index.astro  # Doughnut home at /
│   ├── who-i-am.astro # About content at /who-i-am
│   ├── stuff-i-made.astro # Listing at /stuff-i-made
│   ├── jobs-i-had.astro # Resume at /jobs-i-had
│   ├── how-i-connect.astro # ASCII cube and contact links at /how-i-connect
│   ├── [moved].astro # Forwards old addresses (/about, /work, /resume, /connect)
│   └── content/     # Detail pages at /content/<slug>/
├── nav.ts           # Page labels and addresses
├── content.config.ts # Content collection loader and schema
└── tag-colors.ts     # The color of every tag

public/
├── CNAME              # Custom domain (andrewgetz.com)
├── design-system.css  # Design system
├── fonts.css          # Typography definitions
├── og-default.png     # Default share image
└── robots.txt         # SEO configuration
```

Nav: at every width the header shows the name, which links to `/`, with the current page's label below it, and an icon-only menu button. Posts under `/content` show `stuff I made` as a link to that page, and pages outside the nav show the name alone. Each post ends with links to the previous (older) and next (newer) post by `pubDate`, plus a link to `stuff I made`. The menu holds the theme switcher and five links, in this order: `what I do` (`/`), `who I am` (`/who-i-am`), `stuff I made` (`/stuff-i-made`), `jobs I had` (`/jobs-i-had`), and `how I connect` (`/how-i-connect`).

## Quick Start

```bash
# Install dependencies (needs Node 22.23.4 or newer)
npm install

# Start development server (localhost:4321)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Content Management

All content lives in `src/content/posts/` with a unified schema. Create a new Markdown file:

```markdown
---
title: "Your Post Title"
description: "Brief description for SEO and previews"
pubDate: 2026-01-01
tags: ["writing", "craft"]
featured: false
view_source: ""
draft: false
---

Your content here...
```

| Field | Notes |
|-------|--------|
| `tags` | Start with `"writing"` for articles or `"code"` for project writeups, then add topics such as `"web development"`. Colors are set in `src/tag-colors.ts` |
| `view_source` | GitHub URL if relevant; else `""` |
| `featured` | Not used by any page right now; leave it `false` |
| `draft` | `true` hides the post from the listing, the post page, and the sitemap while drafting |

Start a new post with `draft: true`. Review it with `.claude/skills/review-post` before publishing. That skill reports problems in frontmatter, tags, description, the draft flag, typos, broken links, headings, and whether `npm run build` succeeds. It does not publish. After review, set `draft: false` and open a pull request into `main`.

Live URLs: `https://andrewgetz.com/content/<slug>/`. Listing page: `/stuff-i-made` (`stuff I made`). About content lives at `/who-i-am`.

AI helpers: `.claude/skills/new-blog-post` writes a new article, `.claude/skills/new-project` writes a project entry, and `.claude/skills/review-post` reviews a draft before publish. All content lives in `posts/`.

## Design Philosophy

- **Simplicity**: Remove unnecessary elements
- **Minimalism**: Clean layouts with generous whitespace
- **Speed**: Optimized performance
- **Precision**: Consistent spacing and typography
- **Clarity**: Clear navigation and content hierarchy

## Customization

Design tokens live in `public/design-system.css`:

```css
:root {
  --bg-primary: #000000;
  --text-primary: #ffffff;
  --accent-secondary: #0070f3;
  /* ... more variables */
}
```

## Deployment

Open a PR into `main`. Merging it runs GitHub Actions (`.github/workflows/deploy.yml`), which builds with `npm ci` + `npm run build` and deploys to GitHub Pages. Custom domain: `andrewgetz.com` (`public/CNAME`).

## Documentation

For maintaining and extending this site, see [CLAUDE.md](./CLAUDE.md).

## License

This project is open source and available under the [MIT License](LICENSE).

## Connect

- **Website**: [andrewgetz.com](https://andrewgetz.com)
- **GitHub**: [@andrewgetz](https://github.com/andrewgetz)
- **LinkedIn**: [Andrew Getz](https://linkedin.com/in/andrewgetz)

---

Built with Astro and deployed on GitHub Pages.
