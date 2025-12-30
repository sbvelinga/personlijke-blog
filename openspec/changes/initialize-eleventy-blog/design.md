# Design: Eleventy Static Blog Initialization

## Context

This is a new project establishing a minimal static blog system. The blog will be hosted on GitHub Pages and must remain fully static with no server-side logic, databases, or dynamic features. The primary goals are:

- Publish static pages and Markdown blog posts
- Maintain privacy (no tracking cookies, no user data collection)
- Ensure longevity and low maintenance
- Support content authoring with rich Markdown features
- Enable simple visit tracking with privacy-focused analytics

### Constraints

- Must work on GitHub Pages (static hosting only)
- Must function without JavaScript enabled
- No server-side logic allowed
- No third-party embeds that introduce tracking
- Compatible with custom domain addition later
- Minimal dependencies and configuration

### Stakeholders

- Blog owner: Content author and maintainer
- Readers: Consumers of blog content
- GitHub: Hosting and deployment platform

## Goals / Non-Goals

### Goals

- Fast build times and page loads
- Simple content authoring workflow
- Privacy-focused analytics
- Responsive, accessible design
- Easy to maintain and extend
- Clear project conventions and documentation

### Non-Goals

- User accounts or authentication
- Comments or reactions
- Dynamic content or interactivity
- Complex JavaScript functionality
- Multiple authors or CMS integration
- Real-time features
- Database-backed content

## Decisions

### Decision 1: Eleventy as Static Site Generator

**What**: Use Eleventy (11ty) v3.x with Eleventy Base Blog template

**Why**:
- Template-agnostic (supports multiple template languages)
- Zero client-side JavaScript by default
- Fast build times
- Strong community and documentation
- Simple learning curve
- Perfect for content-focused sites

**Alternatives considered**:
- **Hugo**: Faster builds but more complex templating
- **Jekyll**: Native to GitHub Pages but Ruby-based, slower builds
- **Astro**: Modern but heavier, more complex setup
- **Next.js**: Overkill for static blog, requires server-side rendering

### Decision 2: WebC + Liquid for Templates

**What**: Use WebC for components and Liquid for layouts

**Why**:
- WebC provides component-based architecture with scoped styles and scripts
- Liquid is simple, well-documented, and widely used
- Separation of concerns (components vs layouts)
- Better maintainability than monolithic templates

**Alternatives considered**:
- **Nunjucks**: More powerful but more complex
- **Pure Liquid**: No component system
- **Pure WebC**: WebC is newer, less mature for layouts

### Decision 3: markdown-it with Plugins

**What**: Use markdown-it parser with plugins for enhanced Markdown features

**Why**:
- CommonMark compliant
- Extensible plugin ecosystem
- Fast and lightweight
- Supports all required features (footnotes, attributes, anchors, etc.)

**Plugins selected**:
- `markdown-it-footnote`: Footnote support
- `markdown-it-attrs`: Attribute support for elements
- `markdown-it-anchor`: Automatic heading anchors
- `markdown-it-deflist`: Definition lists
- `markdown-it-container`: Custom container blocks (callouts)
- `markdown-it-emoji`: Emoji support

**Alternatives considered**:
- **marked**: Simpler but fewer plugins
- **remark**: Plugin ecosystem but requires more configuration

### Decision 4: GoatCounter for Analytics

**What**: Use GoatCounter for privacy-focused analytics

**Why**:
- Open-source and self-hostable
- Free tier up to 100k pageviews/month
- No cookies by default
- GDPR compliant
- Simple JavaScript implementation
- Respects static nature of site

**Alternatives considered**:
- **Cloudflare Web Analytics**: Good but requires Cloudflare DNS
- **Plausible**: Privacy-focused but paid for self-hosting
- **Google Analytics**: Invasive, requires cookies, privacy concerns
- **GitHub Pages built-in stats**: Very basic, no detailed analytics

### Decision 5: GitHub Actions for Deployment

**What**: Use GitHub Actions CI/CD pipeline for automated deployment

**Why**:
- Native GitHub integration
- Free for public repositories
- Automated builds on push
- Easy to configure and maintain
- No external CI service needed

**Alternatives considered**:
- **Travis CI**: External service, more setup
- **Netlify**: External hosting, adds complexity
- **Vercel**: External hosting, adds complexity

### Decision 6: Vanilla CSS (No Frameworks)

**What**: Use vanilla CSS with CSS variables for theming

**Why**:
- Minimal dependencies
- Better performance
- Easier to understand and maintain
- System fonts for performance
- Eleventy Base Blog provides solid base styles

**Alternatives considered**:
- **Tailwind CSS**: Popular but requires build step, larger bundle
- **Bootstrap**: Heavy, opinionated, not minimal
- **Sass/SCSS**: Adds build complexity, vanilla CSS sufficient

### Decision 7: File-Based Content Architecture

**What**: Use Markdown files with frontmatter as single source of truth

**Why**:
- Simple and version-control friendly
- Easy to edit with any text editor
- No database required
- Portable and backup-friendly
- Git history provides content versioning

**Alternatives considered**:
- **Headless CMS**: Adds complexity, requires API calls
- **Database**: Overkill, not static
- **JSON/YAML files**: Less human-readable for long-form content

## Risks / Trade-offs

### Risk 1: Eleventy Learning Curve

**Risk**: Team unfamiliar with Eleventy configuration and templating

**Mitigation**:
- Use Eleventy Base Blog as starting point
- Comprehensive documentation in project.md
- Follow Eleventy defaults where possible
- Keep configuration minimal

### Risk 2: Plugin Compatibility

**Risk**: markdown-it plugins may have compatibility issues with future updates

**Mitigation**:
- Pin dependency versions in package.json
- Test builds after dependency updates
- Use stable, well-maintained plugins
- Document plugin versions in project.md

### Risk 3: GitHub Pages Deployment Issues

**Risk**: GitHub Actions workflow may fail or deployment may be delayed

**Mitigation**:
- Test workflow locally before pushing
- Monitor GitHub Actions logs
- Have manual deployment fallback
- Document troubleshooting steps

### Risk 4: GoatCounter Limitations

**Risk**: Free tier limit (100k pageviews/month) may be exceeded

**Mitigation**:
- Monitor usage regularly
- Self-host GoatCounter if needed (open-source)
- Alternative: Cloudflare Web Analytics if limits reached

### Trade-off: Minimal vs Feature-Rich

**Trade-off**: Choosing minimal approach reduces features but improves maintainability

**Decision**: Prioritize longevity, readability, and low maintenance over features

**Rationale**: Personal blog doesn't need complex features; simplicity ensures long-term sustainability

## Migration Plan

### Initial Setup

1. Initialize Node.js project
2. Install all dependencies
3. Create directory structure
4. Configure Eleventy
5. Set up templates and components
6. Create initial content
7. Configure deployment
8. Test and validate

### No Migration Needed

This is a new project with no existing content or infrastructure to migrate.

### Future Migration Considerations

- If migrating from another platform: Preserve publication dates, convert to Markdown, map categories/tags
- If adding custom domain: Add CNAME file, update site.json URL
- If changing hosting: Adjust deployment workflow, update DNS

## Open Questions

None at this time. This is a greenfield project with clear requirements.

## Implementation Notes

### Directory Structure

```
personlijke-blog/
├── .eleventy.js/              # Eleventy Base Blog template files (optional)
├── _data/                     # Global data files
├── _includes/                 # Reusable template components
│   ├── layouts/               # Base HTML templates (.liquid)
│   └── components/            # WebC components (.webc)
├── _site/                     # Build output (not committed)
├── assets/                    # Static assets
│   ├── css/                   # Stylesheets
│   └── img/                   # Images
├── blog/                      # Blog posts
├── pages/                     # Static pages
├── .eleventy.js               # Eleventy configuration
├── .eleventyignore            # Files to exclude
├── .gitignore                 # Git ignore rules
├── .markdownlint.json         # Markdown linting rules
├── package.json               # Dependencies and scripts
├── README.md                  # Project documentation
└── index.md                   # Homepage
```

### Key Configuration Points

- Eleventy input directory: `.`
- Eleventy output directory: `_site/`
- WebC components path: `_includes/components/**/*.webc`
- Posts collection: `blog/*.md` filtered by `!draft`
- Markdown library: markdown-it with all plugins configured

### Content Conventions

- Blog posts: `YYYY-MM-DD-post-slug.md`
- Static pages: `page-slug.md`
- Frontmatter: title, date, tags, description (required)
- Tags: lowercase with hyphens, 3-5 per post
- Line length: ~80-100 characters (enforced by markdown-lint)

### Deployment Workflow

1. Push to `main` branch
2. GitHub Actions workflow triggers
3. Install dependencies
4. Run `npm run build`
5. Deploy `_site/` to GitHub Pages
6. Site live at `https://username.github.io/personlijke-blog/`
