# Project Context

## Purpose

This project is a **minimal static blog system** built on top of **Eleventy (11ty)** using the **Eleventy Base Blog** template.

The goal is to publish:

- static pages
- blog posts written in Markdown

with **no dynamic features** and **no user interaction**.

The project explicitly excludes:

- comments
- reactions
- forms
- authentication
- databases
- APIs
- serverless functions
- client-side state or logic

The site must remain fully static at all times and be suitable for hosting on GitHub Pages.

## Tech Stack

### Core Static Site Generator

- **Eleventy (11ty)** v3.x
- **Eleventy Base Blog** (latest stable)

### Template Engines

- **WebC** - Primary component-based template system
- **Liquid** - Template language for layouts and includes
- **Markdown** - Content authoring with frontmatter

### Markdown Parser and Linter

- **markdown-it** - Markdown parser
- **markdown-it-footnote** - Footnote support
- **markdown-it-attrs** - Attribute support for elements
- **markdown-it-anchor** - Automatic heading anchors
- **markdown-it-deflist** - Definition lists
- **markdown-it-container** - Custom container blocks
- **markdown-it-emoji** - Emoji support
- **markdown-lint** - Markdown linting for consistency

### Eleventy Plugins

- **@11ty/eleventy-plugin-bundle** - Bundle CSS/JS with components
- **@11ty/eleventy-img** - Image processing and optimization
- **@11ty/eleventy-navigation** - Navigation and breadcrumbs
- **@11ty/eleventy-plugin-rss** - RSS feed generation
- **@11ty/eleventy-plugin-syntaxhighlight** - Code syntax highlighting (Prism.js)
- **@11ty/eleventy-plugin-cross-reference** - Cross-reference links
- **eleventy-plugin-id-attribute** - Automatic ID attributes
- **eleventy-plugin-inputpathtourl** - Input path to URL conversion
- **eleventy-plugin-render** - Render templates from content

### Content Features

- **YouTube Embeds** - Custom shortcode for embedding YouTube videos
- **Footnotes** - Markdown footnote syntax support
- **Code Blocks** - Syntax highlighted code blocks with language support
- **Definition Lists** - Structured definition lists
- **Custom Containers** - Callout boxes, alerts, and custom content blocks

### Build Tools

- **Node.js** v18.x LTS or v20.x LTS (build-time only)
- **npm** - Package management and scripts

### CSS and Styling

- Vanilla CSS (no frameworks)
- CSS Variables for theming
- System fonts for performance

### Brand Colors

- **Primary**: #51372E
- **Secondary**: #5A330A
- **Accent 1**: #9C765B
- **Accent 2**: #C9AEAF
- **Accent 3**: #BFB0B1
- **Accent 4**: #B27157
- **Accent 5**: #F7F1EE
- **Accent 6**: #1B110E

**Usage**:
- Define as CSS custom properties in `assets/css/main.css`
- Use throughout site for consistent branding
- Example: `--color-primary: #51372E;`

### Deployment

- **GitHub Actions** - CI/CD pipeline
- **GitHub Pages** - Static site hosting

### Analytics

- **GoatCounter** - Privacy-focused web analytics
  - Open-source and self-hostable
  - Free tier up to 100k pageviews/month
  - No cookies by default
  - GDPR compliant
  - Simple JavaScript implementation

### Development Tools

- **Git** - Version control
- **VS Code** - Recommended editor

### Excluded Technologies

- Frontend frameworks (React, Vue, Angular, Svelte)
- CSS frameworks (Bootstrap, Tailwind, Bulma)
- Build tools (Webpack, Vite, Parcel)
- JavaScript bundlers
- Client-side state management
- Server-side rendering
- Databases (SQL, NoSQL)
- APIs (REST, GraphQL)
- Authentication systems
- Comment systems (Disqus, utterances)
- Privacy-invasive analytics (Google Analytics, Plausible)
- Third-party tracking scripts with cookies
- CMS platforms (WordPress, Ghost)
- Serverless functions

## Project Conventions

### Code Style

- Prefer clarity over cleverness
- Keep configuration minimal
- Follow Eleventy Base Blog defaults unless there is a clear reason not to
- Avoid custom JavaScript unless strictly necessary
- Use explicit, descriptive names for files and data
- Markdown content should be readable as plain text

### Architecture Patterns

- File-based content architecture
- Markdown files as the single source of truth
- Frontmatter for metadata only (title, date, tags, description, draft)
- Build-time rendering only
- No runtime logic

### Testing Strategy

- No automated tests required
- Validation is manual:
  - local Eleventy build must succeed
  - generated site must render correctly on GitHub Pages
  - links, feeds, and assets must resolve correctly

### Git Workflow

- `main` branch represents the live site
- Content changes are made via commits or pull requests
- Merging into `main` triggers a GitHub Actions build and deploy
- Commit messages should be clear and descriptive

## Domain Context

- This is a personal or small-scale blog
- Content is written directly by the site owner
- No user-generated content
- Longevity, readability, and low maintenance are higher priorities than features

## Important Constraints

- The site must work on GitHub Pages
- The site must function without JavaScript enabled
- No server-side logic is allowed
- No third-party embeds that introduce tracking or dynamic behavior
- The architecture must remain compatible with adding a custom domain later without structural changes

## External Dependencies

- GitHub (repository, Actions, Pages)
- npm (for build dependencies only)
- GoatCounter (optional analytics)

Privacy-focused analytics (GoatCounter) may be used for simple visit tracking. No third-party comment systems, invasive analytics platforms, or external APIs are used.

## Project Structure

### Directory Layout

```
personlijke-blog/
├── .eleventy.js/              # Eleventy Base Blog template files (optional)
├── _data/                     # Global data files (site metadata, navigation)
│   └── site.json              # Site-wide configuration (title, author, URL)
├── _includes/                 # Reusable template components
│   ├── layouts/               # Base HTML templates
│   │   ├── base.liquid        # Main layout wrapper
│   │   ├── post.liquid        # Blog post layout
│   │   └── page.liquid        # Static page layout
│   └── components/            # WebC components and partials
│       ├── header.webc        # Header component
│       ├── footer.webc        # Footer component
│       └── youtube.webc       # YouTube embed component
├── _site/                     # Build output (generated, not committed)
├── assets/                    # Static assets (CSS, images, fonts)
│   ├── css/                   # Stylesheets
│   │   └── main.css           # Main stylesheet
│   └── img/                   # Images
├── blog/                      # Blog posts directory
│   └── YYYY-MM-DD-post-slug.md  # Individual blog posts
├── pages/                     # Static pages (About, Contact, etc.)
│   ├── about.md
│   └── contact.md
├── .eleventy.js               # Eleventy configuration
├── .eleventyignore            # Files to exclude from build
├── .gitignore                 # Git ignore rules
├── .markdownlint.json         # Markdown linting rules
├── package.json               # Node.js dependencies and scripts
├── README.md                  # Project documentation
└── index.md                   # Homepage
```

### Content Organization

#### Blog Posts

##### File Naming Convention
- **Format**: `YYYY-MM-DD-post-slug.md`
- **Example**: `2025-01-15-getting-started-with-eleventy.md`
- **Date Format**: ISO 8601 (YYYY-MM-DD) for consistency and sorting
- **Slug Guidelines**:
  - Use lowercase letters
  - Replace spaces with hyphens
  - Use descriptive, URL-friendly names
  - Keep it reasonably short (3-6 words recommended)
  - Avoid special characters except hyphens
  - Examples:
    - ✅ `2025-01-15-web-performance-tips.md`
    - ✅ `2025-01-20-understanding-css-grid.md`
    - ❌ `2025-01-15_My Blog Post.md`
    - ❌ `2025-01-15-web-performance-tips!!!.md`

##### Frontmatter Structure

**Required Fields**:
```yaml
---
title: Your Post Title Here
date: 2025-01-15
tags: [tag1, tag2, tag3]
description: A brief 1-2 sentence summary for SEO and social sharing
---
```

**Optional Fields**:
```yaml
---
title: Your Post Title Here
date: 2025-01-15
tags: [tag1, tag2, tag3]
description: A brief 1-2 sentence summary for SEO and social sharing
draft: false              # Excludes from build if true (default: false)
category: technology      # Optional category grouping
author: Guest Author     # Override site author if needed
image: assets/img/hero.jpg  # Featured image for social sharing
---
```

**Field Specifications**:
- **title**: Required, plain text, supports HTML entities
- **date**: Required, ISO 8601 format (YYYY-MM-DD), should match filename date
- **tags**: Required, array of strings, lowercase with hyphens recommended
- **description**: Required, 50-160 characters for SEO best practices
- **draft**: Optional, boolean, defaults to `false`
- **category**: Optional, single string for broader grouping (if implemented)
- **author**: Optional, string, overrides site-wide author setting
- **image**: Optional, path to featured image relative to project root

##### Tag System

**Tag Naming Conventions**:
- Use lowercase letters
- Replace spaces with hyphens
- Use singular or plural consistently (prefer singular)
- Keep tags short and descriptive
- Examples:
  - ✅ `web-development`
  - ✅ `css`
  - ✅ `javascript`
  - ✅ `tutorial`
  - ❌ `Web Development`
  - ❌ `web_development`
  - ❌ `WebDev`

**Tag Organization Strategy**:
- **Primary Tags**: Broad categories (e.g., `programming`, `design`, `tools`)
- **Secondary Tags**: Specific topics (e.g., `css`, `javascript`, `eleventy`)
- **Action Tags**: Content type (e.g., `tutorial`, `reference`, `opinion`)
- **Avoid**: Over-tagging (3-5 tags per post is ideal)

**Tag Relationships**:
- Tags are hierarchical only by convention, not by structure
- Consider maintaining a tag taxonomy document in `_data/tags.json`:
  ```json
  {
    "web-development": {
      "description": "Posts about web development topics",
      "parent": null
    },
    "css": {
      "description": "Posts about CSS styling and layouts",
      "parent": "web-development"
    }
  }
  ```

##### Category System (Optional)

**Categories vs Tags**:
- **Categories**: Broad, hierarchical groupings (1-2 per post)
- **Tags**: Specific, cross-cutting topics (3-5 per post)

**Category Structure** (if implemented):
```yaml
---
title: Your Post Title
date: 2025-01-15
category: web-development
tags: [css, tutorial, beginner]
description: A brief summary
---
```

**Recommended Categories** (examples):
- `web-development`
- `design`
- `tools`
- `personal`
- `notes`

##### Draft Management

**Draft Post Workflow**:
1. Create post with `draft: true` in frontmatter
2. Draft posts are excluded from production builds
3. Remove `draft: true` or set to `false` when ready to publish
4. Update date to publication date if needed

**Draft Naming Convention**:
- Use same `YYYY-MM-DD-post-slug.md` format
- Date can be tentative or placeholder
- Consider adding `_drafts/` directory for work-in-progress posts

**Draft Configuration** (in `.eleventy.js`):
```javascript
eleventyConfig.addCollection("posts", function(collection) {
  return collection.getFilteredByGlob("blog/*.md")
    .filter(item => !item.data.draft);
});
```

##### Content Structure Guidelines

**Markdown Best Practices**:
- Use ATX-style headings (`#`, `##`, `###`)
- Include only one `h1` (matches title in frontmatter)
- Use blank lines between paragraphs
- Use proper list formatting (indented sublists)
- Include code fences with language specification
- Keep line length reasonable (~80-100 characters)

**Example Post Structure**:
```markdown
---
title: Getting Started with Eleventy
date: 2025-01-15
tags: [eleventy, tutorial, static-site]
description: Learn how to set up your first Eleventy blog from scratch
---

## Introduction

Eleventy is a simple static site generator...

## Prerequisites

Before you begin, ensure you have:

- Node.js installed
- Basic knowledge of HTML and CSS
- A text editor

## Installation

```bash
npm install @11ty/eleventy --save-dev
```

## Conclusion

Now you're ready to build your first static site!
```

##### Image and Media Handling

**Image Naming**:
- Store in `assets/img/` directory
- Use descriptive names with hyphens
- Include context if needed: `eleventy-setup-screenshot.png`
- Consider size in filename: `hero-image-large.jpg`

**Image References in Markdown**:
```markdown
![Alt text](/assets/img/image-name.jpg)

![Alt text](/assets/img/image-name.jpg "Optional title")
```

**Image Frontmatter** (for featured images):
```yaml
---
image: /assets/img/hero-image.jpg
imageAlt: Description of the image for accessibility
---
```

##### Content Metadata Standards

**Title Guidelines**:
- Keep titles concise (40-60 characters ideal for SEO)
- Use title case or sentence case consistently
- Make titles descriptive and engaging
- Avoid clickbait-style titles

**Description Guidelines**:
- Write 1-2 sentences summarizing the post
- Include relevant keywords naturally
- Keep under 160 characters for SEO
- Make it compelling for social sharing

**Date Guidelines**:
- Use publication date, not creation date
- Format: YYYY-MM-DD in frontmatter
- Update date if significantly updating content
- Consider adding `updated` field for modified posts:
  ```yaml
  ---
  date: 2025-01-15
  updated: 2025-02-20
  ---
  ```

#### Static Pages

##### File Naming Convention
- **Format**: `page-slug.md` (no date prefix)
- **Examples**:
  - `about.md`
  - `contact.md`
  - `projects.md`
  - `colophon.md`
- **URL Result**: `/page-slug/`

##### Frontmatter Structure

**Required Fields**:
```yaml
---
title: Page Title
layout: page
---
```

**Optional Fields**:
```yaml
---
title: Page Title
layout: page
description: Page description for SEO
draft: false
---
```

**Common Static Pages**:
- **About**: `about.md` - Personal or site information
- **Contact**: `contact.md` - Contact information or form placeholder
- **Projects**: `projects.md` - Portfolio or project showcase
- **Colophon**: `colophon.md` - Site credits and technical details
- **404**: `404.md` - Custom error page (if supported)

#### Homepage

##### File and Frontmatter
- **Location**: Root directory as `index.md`
- **Purpose**: Landing page, recent posts list, or custom intro
- **Minimal Frontmatter**:
  ```yaml
  ---
  title: My Personal Blog
  ---
  ```

##### Homepage Content Options
1. **Recent Posts List**: Show latest 5-10 posts
2. **Featured Content**: Highlight specific posts or pages
3. **Custom Introduction**: Personal welcome message
4. **Mixed Approach**: Combination of above

#### Content Organization Patterns

##### Chronological Organization
- Posts sorted by date (newest first)
- Archive pages by year/month (optional)
- RSS feed includes recent posts

##### Topic Organization
- Tag-based filtering
- Category-based grouping (if implemented)
- Related posts suggestions (optional)

##### Series Organization (Optional)
For multi-part content, use consistent naming:
```yaml
---
title: Part 1: Getting Started
date: 2025-01-15
tags: [series, eleventy-tutorial]
series: Eleventy Tutorial
seriesPart: 1
---
```

#### Content Migration

If migrating from another platform:
- Preserve original publication dates
- Convert content to Markdown
- Map categories/tags to new system
- Update image paths
- Maintain URL structure if possible (via redirects)

### Configuration Files

#### `.eleventy.js`

Main Eleventy configuration file that sets up the entire build system:

```javascript
module.exports = function(eleventyConfig) {
  // Add plugins
  eleventyConfig.addPlugin(pluginRss);
  eleventyConfig.addPlugin(pluginSyntaxHighlight);
  eleventyConfig.addPlugin(pluginNavigation);
  eleventyConfig.addPlugin(pluginBundle);
  eleventyConfig.addPlugin(pluginIdAttribute);
  eleventyConfig.addPlugin(pluginInputPathToUrl);
  eleventyConfig.addPlugin(pluginRender);

  // Configure markdown-it
  const markdownIt = require("markdown-it");
  const options = {
    html: true,
    breaks: true,
    linkify: true
  };
  const markdownLib = markdownIt(options)
    .use(require("markdown-it-footnote"))
    .use(require("markdown-it-attrs"))
    .use(require("markdown-it-anchor"))
    .use(require("markdown-it-deflist"))
    .use(require("markdown-it-container"))
    .use(require("markdown-it-emoji"));

  eleventyConfig.setLibrary("md", markdownLib);

  // Add collections
  eleventyConfig.addCollection("posts", function(collection) {
    return collection.getFilteredByGlob("blog/*.md")
      .filter(item => !item.data.draft);
  });

  // Add YouTube shortcode
  eleventyConfig.addShortcode("youtube", (videoId) => {
    return `<iframe src="https://www.youtube.com/embed/${videoId}"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen></iframe>`;
  });

  // Configure WebC
  eleventyConfig.addPlugin(EleventyWebCPlugin, {
    components: "_includes/components/**/*.webc"
  });

  return {
    dir: {
      input: ".",
      output: "_site"
    }
  };
};
```

**Configuration Summary**:
- Defines input/output directories
- Configures template engines (WebC, Liquid, Markdown)
- Sets up collections (posts, pages)
- Configures markdown-it plugins for enhanced Markdown features
- Registers WebC components
- Adds custom shortcodes (YouTube)
- Configures Eleventy plugins

#### `package.json`

**Dependencies**:
```json
{
  "@11ty/eleventy": "^3.0.0",
  "@11ty/eleventy-img": "^5.0.0",
  "@11ty/eleventy-navigation": "^0.3.5",
  "@11ty/eleventy-plugin-bundle": "^1.0.0",
  "@11ty/eleventy-plugin-rss": "^1.2.0",
  "@11ty/eleventy-plugin-syntaxhighlight": "^5.0.0",
  "@11ty/eleventy-plugin-cross-reference": "^1.0.0",
  "eleventy-plugin-id-attribute": "^1.0.0",
  "eleventy-plugin-inputpathtourl": "^1.0.0",
  "eleventy-plugin-render": "^1.0.0",
  "markdown-it": "^14.0.0",
  "markdown-it-anchor": "^9.0.0",
  "markdown-it-attrs": "^4.2.0",
  "markdown-it-container": "^4.0.0",
  "markdown-it-deflist": "^3.0.0",
  "markdown-it-emoji": "^3.0.0",
  "markdown-it-footnote": "^4.0.0",
  "markdown-lint": "^0.32.0"
}
```

**Scripts**:
```json
{
  "scripts": {
    "start": "eleventy --serve",
    "build": "eleventy",
    "lint": "markdownlint '**/*.md'",
    "lint:fix": "markdownlint '**/*.md' --fix"
  }
}
```

#### `_data/site.json`
- Site-wide metadata accessible in all templates
- Example structure:
  ```json
  {
    "title": "My Personal Blog",
    "url": "https://username.github.io/personlijke-blog",
    "author": {
      "name": "Your Name",
      "email": "your@email.com"
    },
    "description": "A minimal static blog",
    "lang": "en"
  }
  ```

### Build Output

#### `_site/` Directory
- Generated static site output
- **Never commit** this directory (in `.gitignore`)
- Contains:
  - `index.html` - Homepage
  - `blog/` - Rendered blog posts
  - `pages/` - Rendered static pages
  - `assets/` - Optimized CSS and images
  - `feed.xml` - RSS feed (if configured)

### Asset Organization

#### CSS
- **Location**: `assets/css/`
- **Approach**: Minimal custom CSS, prefer Eleventy Base Blog defaults
- **Files**:
  - `main.css` - Main stylesheet (imported in base layout)
  - Optional: `syntax.css` - Code syntax highlighting (if needed)

#### Images
- **Location**: `assets/img/`
- **Naming**: Descriptive names with hyphens (e.g., `blog-post-hero.jpg`)
- **Optimization**: Consider image optimization at build time
- **Formats**: Prefer modern formats (WebP) with fallbacks

#### Fonts
- **Location**: `assets/fonts/` (if custom fonts needed)
- **Default**: Use system fonts for performance and simplicity

### Git Repository Structure

#### Branches
- `main` - Production branch, auto-deploys to GitHub Pages
- Feature branches for larger changes (optional)

#### Ignored Files (`.gitignore`)
```
_site/
node_modules/
.DS_Store
*.log
```

#### Committed Files
- All source files (Markdown, templates, configuration)
- `package.json` and `package-lock.json`
- `.eleventy.js` and `.eleventyignore`
- Documentation files (`README.md`, `openspec/`)

### URL Structure

- Homepage: `/`
- Blog post: `/blog/YYYY/MM/DD/post-slug/`
- Static page: `/page-slug/`
- Tag archive: `/tags/tag-name/` (if implemented)
- RSS feed: `/feed.xml` (if implemented)

### Collection Definitions

#### Posts Collection
- **Source**: All files in `blog/` directory
- **Sorted**: Chronologically by date (newest first)
- **Pagination**: Used for index pages and tag archives

#### Pages Collection
- **Source**: All files in `pages/` directory
- **Sorted**: Alphabetically by title
- **Purpose**: Static content pages

### Markdown Linting

#### `.markdownlint.json`
Configuration file for markdown-lint to enforce consistent Markdown formatting:

```json
{
  "default": true,
  "MD013": {
    "line_length": 100,
    "code_blocks": false,
    "tables": false
  },
  "MD033": false,
  "MD041": false
}
```

**Rules**:
- `MD013`: Line length (set to 100 characters, disabled for code blocks and tables)
- `MD033`: Allow inline HTML (needed for custom containers)
- `MD041`: Allow first line to not be a heading (frontmatter comes first)

#### Linting Workflow
- Run `npm run lint` to check Markdown files
- Run `npm run lint:fix` to auto-fix linting issues
- Linting applies to all `.md` files in the project

### Template Hierarchy

1. **Base Layout** (`base.liquid`)
   - HTML structure, head, body
   - Includes header and footer WebC components
   - Loads CSS and other assets

2. **Post Layout** (`post.liquid`)
   - Extends base layout
   - Post title, date, tags, content
   - Post navigation (prev/next)

3. **Page Layout** (`page.liquid`)
   - Extends base layout
   - Page title and content
   - Simpler than post layout

### WebC Components

WebC components are reusable, self-contained template files with `.webc` extension:

- **Header Component** (`header.webc`)
  - Site navigation
  - Logo/title
  - Responsive menu

- **Footer Component** (`footer.webc`)
  - Copyright information
  - Social links
  - Site metadata

- **YouTube Component** (`youtube.webc`)
  - Embed YouTube videos with responsive wrapper
  - Accepts video ID as attribute
  - Lazy loading support

#### Example YouTube WebC Component

```html
<template webc:is="youtube">
  <div class="youtube-container">
    <iframe
      :src="`https://www.youtube.com/embed/${videoId}`"
      frameborder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
      loading="lazy"
      webc:if="videoId">
    </iframe>
  </div>
</template>

<style webc:scoped>
.youtube-container {
  position: relative;
  padding-bottom: 56.25%;
  height: 0;
  overflow: hidden;
}

.youtube-container iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
</style>

<script webc:type="module">
  export default {
    props: {
      videoId: {
        type: String,
        required: true
      }
    }
  };
</script>
```

**Usage in Markdown**:
```markdown
<youtube videoId="dQw4w9WgXcQ"></youtube>
```

### Markdown Features

#### Footnotes
Use standard Markdown footnote syntax:
```markdown
This is a statement with a footnote[^1].

[^1]: This is the footnote text.
```

#### Definition Lists
Use definition list syntax:
```markdown
Term 1
:   Definition 1

Term 2
:   Definition 2a
:   Definition 2b
```

#### Custom Containers
Use custom container blocks for callouts:
```markdown
::: tip
This is a tip callout.
:::

::: warning
This is a warning callout.
:::
```

#### YouTube Embeds
Use custom shortcode for YouTube videos:
```markdown
{% youtube "dQw4w9WgXcQ" %}
```

#### Code Blocks with Syntax Highlighting
Use fenced code blocks with language specification:
```markdown
```javascript
function hello() {
  console.log("Hello, world!");
}
```
```

#### Heading Anchors
All headings automatically get anchor links for easy linking and navigation.

#### Element Attributes
Add attributes to any element using markdown-it-attrs:
```markdown
[Link text](url){: .class-name #id-name}
```

### Deployment Structure

- GitHub Actions workflow in `.github/workflows/`
- Build steps: `npm install` → `npm run build`
- Deployment: Push `_site/` contents to `gh-pages` branch or use GitHub Pages from `main` branch
- Custom domain support: Add `CNAME` file at root when needed
