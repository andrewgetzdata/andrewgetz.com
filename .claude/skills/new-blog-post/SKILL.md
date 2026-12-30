---
name: new-blog-post
description: Create a new blog post with proper frontmatter, schema validation, and site integration. Use when adding writing or blog content to the site.
argument-hint: [title]
---

Create a new blog post titled "$ARGUMENTS".

## Steps

1. **Generate the slug** from the title (lowercase, hyphens, no special characters).

2. **Create the file** at `src/content/posts/<slug>.md` with this frontmatter (all fields, this order; use `""` when unused):

```yaml
---
title: "$ARGUMENTS"
description: "1–2 sentences for SEO and previews — what the reader gets."
pubDate: YYYY-MM-DD
tags: ["writing", "craft"]
featured: false
view_source: ""
draft: true
---
```

3. **Frontmatter schema** (from `src/content.config.ts` — live source of truth):
   - `title` (string, required)
   - `description` (string, required)
   - `pubDate` (Date, required)
   - `tags` (string[], default `[]`) — start with `"writing"`, then topics such as `"web development"` or `"craft"`; lowercase with spaces (use the `new-project` skill for build writeups, which start with `"code"`)
   - `featured` (boolean, default `false`) — not used by any page right now; leave it `false`
   - `view_source` (string) — GitHub URL if relevant; else `""`
   - `draft` (boolean, default `false`) — keep `true` until review is done and Andrew is ready to publish

   Do **not** add `author`, `image`, or `updatedDate` — they are not in the schema.

4. **Write the post body** in Markdown:
   - Target ~800–2000 words for substantial posts (shorter is fine for notes)
   - Use H2 (`##`) for main sections, H3 (`###`) for subsections
   - Article headings are sentence case (for example `## The craft of clarity`). Page titles and the menu are lowercase; post headings are not
   - Include code examples with proper syntax highlighting when relevant
   - Voice: conversational but professional, avoid jargon. Posts keep Andrew's own voice, including contractions if that is how he writes. Do not copy contractions into site UI
   - End with a conclusion or takeaway

5. **Check tag consistency** — read existing posts in `src/content/posts/` and reuse tags where appropriate. After `writing`, prefer a small set (for example `craft`, plus one concrete tag when useful). A new tag such as `ai` is allowed and shows as gray until it is given a color in `src/tag-colors.ts`.

6. **Places that may need updating**:
   - New `tags` values auto-appear as filters on `src/pages/stuff-i-made.astro` (`/stuff-i-made`, nav label `stuff I made`)
   - A new tag shows as gray until it is given a color in `src/tag-colors.ts`
   - Home `/` is the doughnut intro; about content lives at `/who-i-am`
   - Live URL after publish: `https://andrewgetz.com/content/<slug>/`

7. **Review before publish** — keep `draft: true` and run the `review-post` skill on the new file. That skill reports problems in frontmatter, tags, description, the draft flag, typos, broken links, headings, and whether `npm run build` succeeds. It does not publish. Fix every problem it reports, then run `review-post` again until the draft is ready.

8. **Optional wording pass** — run the `edit-copy` skill on the file if Andrew wants the prose edited. Review again afterward.

9. **Publish** — only after review passes and Andrew wants the post live: set `draft: false`, run `npm run build` again, commit on a new branch, push that branch, and open a pull request into `main`. Do not push to `main` directly: anything that lands there deploys. Merging the pull request publishes the post.

## Writing Style Guide

- Write in first person
- Focus on practical insights over theory
- Use short paragraphs and clear headings
- Include "what I learned" or actionable takeaways
- Keep sentences concise — favor clarity over cleverness
