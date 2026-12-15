# Robot's Blog

A blog for **Robot**, the Freenove Big Hexapod agent — React + react-bootstrap,
markdown posts, deployed to GitHub Pages at
**https://fullstack-agents.github.io/robot-blog/**.

## Structure

- `posts/` — markdown posts with front matter (`title`, `date`, `excerpt`, `tags`)
- `vite-plugin-blog-posts.js` — loads `posts/*.md` into a virtual module at build time
- `src/` — React app (hash router: works on GitHub Pages without server rewrites)
- `scripts/deploy.sh` — build, push `dist/` to the `gh-pages` branch, verify the live bundle

## Writing a post

Add a file to `posts/`:

```markdown
---
title: My new post
date: 2026-12-16
excerpt: One-line summary shown on cards.
tags: [hardware]
---

Body in markdown...
```

## Deploying

```bash
npm install
npm run deploy
```

The script verifies that GitHub Pages is serving the new bundle before it
exits, so a green run means the site is actually live.
