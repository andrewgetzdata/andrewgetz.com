---
name: review-post
description: Review a draft post and report problems without publishing. Use before a new article is opened as a pull request, or when asked to check a post for schema, tags, copy, links, headings, or build errors.
argument-hint: [file-path]
---

Review the draft at `$ARGUMENTS` and report every problem you find. Do not edit the file, change `draft`, commit, push, open a pull request, or merge. Publishing is a separate step after this report.

If `$ARGUMENTS` is a slug, look for `src/content/posts/<slug>.md`.

## Do not publish

Leave the file as it is, including `draft: true`. A review that finds no problems still does not publish the post. Only Andrew, or an agent he asked to ship, sets `draft: false` and opens a pull request into `main`.

## Checks

Read the draft, `src/content.config.ts`, `src/tag-colors.ts`, `src/nav.ts`, `src/pages/[moved].astro`, and the other files in `src/content/posts/`. Then check each item below.

### 1. Frontmatter

- The file lives at `src/content/posts/<slug>.md`. The slug is lowercase, hyphenated, and has no special characters.
- Every field is present, in this order: `title`, `description`, `pubDate`, `tags`, `featured`, `view_source`, `draft`. Unused strings are `""`.
- Types match the schema: strings, a date, an array of strings, and booleans.
- `featured` is `false`. No page uses this field.
- `view_source` is a GitHub URL or `""`.
- Extra fields such as `author`, `image`, `updatedDate`, `type`, or `category` are not in the schema. Report them.

### 2. Tags

- The first tag is `writing` for an article, or `code` for a project writeup. Later tags are topics.
- Tags are lowercase with spaces (`web development`), matching how cards and filters show them.
- Reuse tags already on other posts when they fit. Report one-off tags that will not filter usefully on `/stuff-i-made`.
- Read the color list in `src/tag-colors.ts`. A tag that is not listed shows as gray until someone adds a color. That is allowed; name each unlisted tag in the report.

### 3. Description

- `description` is present and is one or two sentences that say what the reader gets.
- It matches the post. It is the text used for search results and share previews.

### 4. Draft flag

- While the post is still being written or reviewed, `draft` should be `true`. Drafts stay off `/stuff-i-made`, `/content/<slug>/`, and the sitemap.
- Report `draft: false` during review: merging a pull request with that flag publishes the post.
- Report a missing `draft` field. The schema default is `false`, so a missing flag would publish.

### 5. Typos

- Read the title, description, and body for spelling, grammar, and punctuation mistakes.
- Quote each problem and the surrounding words. Posts may keep Andrew's own voice, including contractions. Page copy on the rest of the site should not pick up contractions by accident.

### 6. Broken links

Collect every Markdown link and image in the body, plus `view_source` when it is set.

- Internal page links should use the current addresses from `src/nav.ts`: `/`, `/who-i-am`, `/stuff-i-made`, `/jobs-i-had`, `/how-i-connect`. Old addresses (`/about`, `/work`, `/resume`, `/connect`) still forward; report them so they can be updated to the current path.
- A link to `/content/<slug>/` must point at a post that exists and is not a draft. This draft's own future URL is `https://andrewgetz.com/content/<slug>/` and will 404 until `draft` is `false` and the post is published.
- Local files must exist under `public/` or next to the post.
- For `http` and `https` links, request the URL when the network allows it. Report a 404, a failed DNS lookup, or a timeout. If a request cannot be made, say the link was not checked.
- Report empty links, `javascript:` URLs, and leftover placeholders such as `TODO` or `example.com`.

### 7. Headings

- Article headings are sentence case in Geist Sans, for example `## The craft of clarity`. Page titles and the menu use lowercase pixel type. Flag body headings written in all lowercase to match the menu.
- Use `##` for main sections and `###` for subsections. The post title comes from frontmatter, so the body should not start with an `#` heading.
- Headings should form a scannable outline and should not skip a level (`##` then `####`).

### 8. Build

Run `npm run build` from the repository root. Report whether it succeeds. Quote schema or TypeScript errors if it fails. A successful build does not publish the post.

## Report

Return a short report with a pass or a problem list for each check: frontmatter, tags, description, draft flag, typos, broken links, headings, and build. End with whether the draft is ready for Andrew to publish, and the live URL it will use: `https://andrewgetz.com/content/<slug>/`.

Do not apply the fixes in this skill. If Andrew wants wording improved, that is the `edit-copy` skill, run as its own step.
