# CLAUDE.md - Andrew Getz Portfolio Site

This document provides comprehensive guidance for Claude instances working on this Astro-based portfolio website.

## Project Overview

**Site**: Andrew Getz's personal portfolio and blog
**Framework**: Astro v7.5.4 with TypeScript
**Deployment**: GitHub Pages (via GitHub Actions)
**Domain**: andrewgetz.com
**Design System**: Vercel Geist design principles with black background aesthetic
**Content Management**: Astro Content Collections with Markdown files

## Quick Start Commands

```bash
# Development (needs Node 22.23.4 or newer)
npm install              # Install dependencies
npm run dev             # Start development server (localhost:4321)
npm run build           # Build for production
npm run preview         # Preview production build

# Content Management
# Add new post: Create .md file in src/content/posts/ with draft: true
# Review the draft with .claude/skills/review-post before publishing
# Update navigation: Edit src/nav.ts
```

## Site Architecture

### File Structure
```
src/
├── components/          # Reusable UI components
│   ├── ThemeToggle.astro    # Dark/light mode toggle
│   ├── SocialLinks.astro    # Social media links
│   ├── Analytics.astro      # Privacy-focused analytics
│   ├── AsciiPlot.astro      # Rotating ASCII doughnut (/) or cube (/how-i-connect)
│   ├── AsciiIntro.astro     # ASCII shape with a short intro below it (/ and /how-i-connect)
│   └── ContentCard.astro    # Post card on /stuff-i-made
├── content/            # Markdown content (managed by Astro collections)
│   └── posts/              # All content (.md files) — writing and work
├── layouts/            # Page layout templates
│   └── BaseLayout.astro     # Main layout with navigation, SEO
├── pages/              # File-based routing
│   ├── index.astro              # Doughnut home at /, headed "what I do"
│   ├── who-i-am.astro           # About content at /who-i-am
│   ├── jobs-i-had.astro         # Resume page (print-friendly)
│   ├── stuff-i-made.astro       # Content listing page with filters
│   ├── how-i-connect.astro      # ASCII cube and contact links
│   ├── content/[...slug].astro  # Dynamic content detail pages
│   ├── [moved].astro            # Forwards old addresses (/about, /work, /resume, /connect)
│   └── sitemap.xml.ts           # SEO sitemap generation
├── nav.ts                   # Page labels and addresses, shared by the menu and posts
├── content.config.ts   # Content collection loader and schema
└── tag-colors.ts       # The color of every tag

public/
├── CNAME               # Custom domain (andrewgetz.com)
├── fonts.css           # Geist @font-face rules (self-hosted)
├── design-system.css   # Complete design system CSS
├── og-default.png      # Default share image
├── robots.txt          # SEO crawler guidance
└── fonts/              # Geist Sans, Mono and Pixel files, plus their licence
```

### Content Collection Schema

All content lives in `src/content/posts/` with a unified schema:

```typescript
{
  title: string           # Post/project title
  description: string     # Meta description
  pubDate: Date          # Publication date
  tags: string[]         # Kind of post first ("writing" or "code"), then topics
  featured: boolean      # Not used by any page right now; leave false
  view_source: string    # Link to source code (optional, blank if none)
  draft: boolean         # Hide if true
}
```

All frontmatter properties should be present in every post in the same order. If a value doesn't apply, leave it as an empty string `""`.

## Design System (Geist Principles)

### Core Principles
- **Simplicity**: Remove unnecessary elements, focus on content
- **Minimalism**: Clean layouts with generous whitespace
- **Speed**: Optimized performance with static generation
- **Precision**: Consistent spacing, typography, and visual hierarchy
- **Clarity**: Clear navigation and content organization
- **High Contrast**: Accessible colors on black background

### Typography
- **Primary Font**: Geist Sans (UI and body text)
- **Monospace Font**: Geist Mono (code and technical content)
- **Display Font**: Geist Pixel (headings and brand)
- **Font Loading**: Self-hosted. The files are committed in `public/fonts/` and nothing is imported from an npm package at build time. Geist Sans is the variable file (all weights); Geist Mono is Regular (400) only, so add a file and `@font-face` rule before using another mono weight
- **Scale**: Systematic type scale from `--text-xs` to `--text-6xl`

### Color System
```css
/* Dark theme (default) */
--bg-primary: #000000        /* Main background */
--bg-secondary: #0a0a0a      /* Card backgrounds */
--bg-tertiary: #161616       /* Input backgrounds */

--text-primary: #ffffff      /* Main text */
--text-secondary: #a1a1a1    /* Secondary text */
--text-tertiary: #737373     /* Muted text */

--accent-primary: #ffffff    /* Primary accent */
--accent-secondary: #0070f3  /* Links and highlights */

/* Light theme (toggle available) */
/* Auto-generated inverse colors via [data-theme="light"] */
```

### Spacing System
- **Base Unit**: `1rem = 16px`
- **Scale**: `--space-1` (0.25rem) to `--space-32` (8rem)
- **Consistent Application**: All margins, padding, gaps use space tokens

## Development Workflows

### Adding Content
1. Create new file: `src/content/posts/post-slug.md` with `draft: true`. The posting skill is `.claude/skills/new-blog-post`. Project writeups use `.claude/skills/new-project`.
2. Add all frontmatter fields in the standard order (see schema above)
3. Write content in Markdown
4. Review the draft with `.claude/skills/review-post`. That skill reports problems in frontmatter, tags, description, the draft flag, typos, broken links, headings, and whether `npm run build` succeeds. It does not publish. Fix what it finds, then review again.
5. Build and preview: `npm run build && npm run preview`
6. When the draft is ready to go live, set `draft: false`, commit on a new branch, and open a PR into `main`; merging deploys the site

### Tags and Their Colors
- Tags are the only labels on a post. Cards, post pages and the `/stuff-i-made` filters show them as written, in lowercase with spaces (`web development`)
- To change a color, edit the list at the top of `src/tag-colors.ts`. A tag that is not listed shows as gray and still gets a filter
- `/stuff-i-made?tag=<tag>` is a shareable link. Older `?type=` and `?category=` links must keep working
- If you rename a tag, add its old name to `renamedTags` in `src/pages/stuff-i-made.astro` so existing links keep working

### Updating Navigation
- Edit page labels, addresses and order in `src/nav.ts`; edit the header markup in `src/layouts/BaseLayout.astro`
- At every width the header shows the name (links to `/`), the current page's label below it, and an icon-only menu button. The label comes from `navLinks`; pages outside the nav show the name alone. The menu holds the page links and the theme switcher
- Current labels, set in `navLinks`, in order: `what I do` (`/`), `who I am` (`/who-i-am`), `stuff I made` (`/stuff-i-made`), `jobs I had` (`/jobs-i-had`), `how I connect` (`/how-i-connect`)
- Ensure accessibility attributes are maintained
- If you rename a page, add its old address to `src/pages/[moved].astro` so existing links keep working. Never remove or reuse the old addresses already listed there

### Modifying Design System
- Edit `public/design-system.css` for global styles
- Use CSS custom properties for consistency
- Test both dark and light themes
- Verify mobile responsiveness

## SEO & Performance

### SEO Features
- **Structured Data**: JSON-LD schema for better search results
- **Meta Tags**: Comprehensive Open Graph and Twitter Card support
- **Sitemap**: Auto-generated XML sitemap at `/sitemap.xml`
- **Canonical URLs**: Proper canonical link handling
- **Robots.txt**: Crawler guidance in `/public/robots.txt`

### Performance Optimizations
- **Static Generation**: All pages pre-built at compile time
- **Font Optimization**: Self-hosted woff2 files, Geist Sans preloaded, `font-display: swap`
- **Minimal JavaScript**: Only essential interactive components
- **CSS Optimization**: Single CSS file, efficient selectors

## Deployment

GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`). Deploys automatically on push to `main`.

### Environment Variables
```env
# Site configuration
SITE_URL=https://andrewgetz.com
```

## Content Guidelines
- **Voice**: Conversational but professional, avoid jargon
- **Length**: 800-2000 words for substantial posts
- **Code Examples**: Use proper syntax highlighting, explain context
- **Empty fields**: If a frontmatter field doesn't apply, leave it as `""`

## Troubleshooting

### Build Issues
- **URL Errors**: Check `Astro.site` configuration in `astro.config.mjs`
- **Content Errors**: Validate frontmatter against schema in `src/content.config.ts`
- **Type Errors**: Run `npm run build` to catch TypeScript issues

### Development Issues
- **Hot Reload**: Restart dev server if changes aren't reflected
- **Style Issues**: Check CSS custom property cascade and theme toggle
- **Content Not Showing**: Verify frontmatter and draft status

### Code Standards
- Use TypeScript for new components when possible
- Follow Astro conventions for component composition
- Maintain consistent naming conventions (kebab-case for files)
