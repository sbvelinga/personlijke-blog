## 1. Project Setup

- [x] 1.1 Initialize Node.js project with `npm init`
- [x] 1.2 Install Eleventy core dependencies
  - [x] @11ty/eleventy
  - [x] @11ty/eleventy-plugin-bundle
  - [x] @11ty/eleventy-img
  - [x] @11ty/eleventy-navigation
  - [x] @11ty/eleventy-plugin-rss
  - [x] @11ty/eleventy-plugin-syntaxhighlight
- [x] 1.3 Install markdown-it and plugins
  - [x] markdown-it
  - [x] markdown-it-footnote
  - [x] markdown-it-attrs
  - [x] markdown-it-anchor
  - [x] markdown-it-deflist
  - [x] markdown-it-container
  - [x] markdown-it-emoji
- [x] 1.4 Install development tools
  - [x] markdown-lint
- [x] 1.5 Create directory structure
  - [x] _data/
  - [x] _includes/layouts/
  - [x] _includes/components/
  - [x] assets/css/
  - [x] assets/img/
  - [x] blog/
  - [x] pages/

## 2. Configuration

- [x] 2.1 Create `.eleventy.js` configuration
  - [x] Configure input/output directories
  - [x] Register all Eleventy plugins
  - [x] Configure markdown-it with all plugins
  - [x] Add WebC plugin configuration
  - [x] Add YouTube shortcode
  - [x] Configure posts collection with draft filtering
- [x] 2.2 Create `package.json` scripts
  - [x] start: `eleventy --serve`
  - [x] build: `eleventy`
  - [x] lint: `markdownlint '**/*.md'`
  - [x] lint:fix: `markdownlint '**/*.md' --fix`
- [x] 2.3 Create `.gitignore`
  - [x] _site/
  - [x] node_modules/
  - [x] .DS_Store
  - [x] *.log
- [x] 2.4 Create `.eleventyignore`
  - [x] node_modules/
  - [x] .git/
- [x] 2.5 Create `.markdownlint.json`
  - [x] Configure MD013 line length (100 chars)
  - [x] Disable MD033 (inline HTML)
  - [x] Disable MD041 (frontmatter)

## 3. Data and Metadata

- [x] 3.1 Create `_data/site.json`
  - [x] Site title
  - [x] Site URL
  - [x] Author information
  - [x] Site description
  - [x] Language setting

## 4. Templates

- [x] 4.1 Create base layout (`_includes/layouts/base.liquid`)
  - [x] HTML5 structure
  - [x] Head section with meta tags
  - [x] Header WebC component include
  - [x] Footer WebC component include
  - [x] CSS asset loading
- [x] 4.2 Create post layout (`_includes/layouts/post.liquid`)
  - [x] Extend base layout
  - [x] Post title display
  - [x] Post date display
  - [x] Post tags display
  - [x] Post content
  - [x] Post navigation (prev/next)
- [x] 4.3 Create page layout (`_includes/layouts/page.liquid`)
  - [x] Extend base layout
  - [x] Page title display
  - [x] Page content

## 5. WebC Components

- [x] 5.1 Create header component (`_includes/components/header.webc`)
  - [x] Site navigation
  - [x] Logo/title
  - [x] Responsive menu
- [x] 5.2 Create footer component (`_includes/components/footer.webc`)
  - [x] Copyright information
  - [x] Social links placeholder
  - [x] Site metadata
- [x] 5.3 Create YouTube component (`_includes/components/youtube.webc`)
  - [x] Video ID prop
  - [x] Responsive iframe wrapper
  - [x] Lazy loading
  - [x] Scoped styles

## 6. Assets

- [x] 6.1 Create main stylesheet (`assets/css/main.css`)
  - [x] CSS variables for theming
  - [x] Base styles
  - [x] Typography (system fonts)
  - [x] Layout utilities
- [x] 6.2 Create placeholder images directory

## 7. Content

- [x] 7.1 Create homepage (`index.md`)
  - [x] Frontmatter with title
  - [x] Welcome content or recent posts list
- [x] 7.2 Create example blog post (`blog/YYYY-MM-DD-example-post.md`)
  - [x] Frontmatter (title, date, tags, description)
  - [x] Markdown content with headings
  - [x] Code block example
  - [x] Footnote example
- [x] 7.3 Create static pages
  - [x] `pages/about.md`
  - [x] `pages/contact.md`

## 8. Deployment

- [x] 8.1 Create GitHub Actions workflow (`.github/workflows/deploy.yml`)
  - [x] Trigger on push to main
  - [x] Checkout repository
  - [x] Setup Node.js
  - [x] Install dependencies
  - [x] Run build
  - [x] Deploy to GitHub Pages
- [x] 8.2 Configure GitHub Pages settings
  - [x] Set source to main branch
  - [x] Disable Jekyll build (.nojekyll file created)

## 9. Documentation

- [x] 9.1 Create `README.md`
  - [x] Project description
  - [x] Installation instructions
  - [x] Development workflow
  - [x] Build and deploy instructions
  - [x] Tech stack overview
- [x] 9.2 Complete `openspec/project.md`
  - [x] Purpose and constraints
  - [x] Tech stack details
  - [x] Project conventions
  - [x] Project structure
  - [x] Content organization
  - [x] Configuration files
  - [x] Markdown features

## 10. Analytics (Optional)

- [ ] 10.1 Set up GoatCounter account
- [ ] 10.2 Add GoatCounter script to base layout
  - [ ] Script tag with data-goatcounter attribute
  - [ ] Async loading
- [ ] 10.3 Update project documentation with analytics info

## 11. Testing and Validation

- [ ] 11.1 Test local development server
  - [ ] Run `npm run start`
  - [ ] Verify site loads
  - [ ] Check all pages render
- [ ] 11.2 Test production build
  - [ ] Run `npm run build`
  - [ ] Verify `_site/` output
  - [ ] Check all assets generated
- [ ] 11.3 Test markdown linting
  - [ ] Run `npm run lint`
  - [ ] Fix any linting issues
- [ ] 11.4 Test deployment
  - [ ] Push to main branch
  - [ ] Verify GitHub Actions workflow
  - [ ] Check deployed site on GitHub Pages
