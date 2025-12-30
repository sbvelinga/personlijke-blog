# Change: Initialize Eleventy Static Blog

## Why

Establish a minimal, privacy-focused static blog system for publishing content without dynamic features, user interaction, or server-side logic. The blog should be maintainable, performant, and suitable for hosting on GitHub Pages.

## What Changes

- Initialize Eleventy (11ty) v3.x static site generator with Eleventy Base Blog template
- Set up WebC component-based template system with Liquid for layouts
- Configure markdown-it parser with plugins for footnotes, attributes, anchors, definition lists, containers, and emoji support
- Implement content management for blog posts and static pages with Markdown and frontmatter
- Create template hierarchy (base, post, page layouts) with WebC components (header, footer, YouTube embed)
- Set up asset management for CSS, images, and fonts
- Configure Eleventy plugins: bundle, img, navigation, RSS, syntax highlighting, cross-reference, id-attribute, inputpath-to-url, render
- Implement build and deployment pipeline using GitHub Actions to GitHub Pages
- Add markdown-lint for content consistency
- Configure GoatCounter for privacy-focused analytics (optional)
- Establish project conventions and documentation

## Impact

- Affected specs:
  - `static-site-generation` - Core Eleventy build system
  - `content-management` - Blog posts and static pages
  - `template-rendering` - WebC components and Liquid layouts
  - `asset-management` - CSS, images, fonts
  - `build-deployment` - GitHub Actions and GitHub Pages
  - `analytics` - GoatCounter integration

- Affected code:
  - Root configuration: `.eleventy.js`, `package.json`, `.gitignore`, `.eleventyignore`, `.markdownlint.json`
  - Templates: `_includes/layouts/*.liquid`, `_includes/components/*.webc`
  - Content: `blog/*.md`, `pages/*.md`, `index.md`
  - Assets: `assets/css/`, `assets/img/`, `assets/fonts/`
  - Deployment: `.github/workflows/deploy.yml`
  - Documentation: `README.md`, `openspec/project.md`
