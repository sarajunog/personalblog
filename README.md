# Personal Blog

A static blog built with Astro. Posts are written in Markdown or MDX and stored in `src/content/blog/`.

## Posts

Each post requires `title`, `description`, and `pubDate`. `updatedDate`, `heroImage`, and `draft` are optional. Mark a post as a draft with:

```yaml
draft: true
```

Drafts are excluded from the homepage and RSS feed, but remain accessible at their direct URL (`/blog/<id>/`). Published posts are ordered by date and link to the previous and next posts. Each post also has a back-to-top button.

## Commands

Requires Node.js `>=22.23.4`.

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the local server |
| `npm run build` | Build the site to `dist/` |
| `npm run preview` | Preview the production build |
