## ADDED Requirements

### Requirement: Blog Posts

The system SHALL support creating and managing blog posts as Markdown files with frontmatter.

#### Scenario: Create blog post

- **WHEN** a new Markdown file is created in the `blog/` directory with name format `YYYY-MM-DD-post-slug.md`
- **THEN** the file is included in the posts collection
- **AND** the post is rendered as a separate page
- **AND** the post URL follows the pattern `/blog/YYYY/MM/DD/post-slug/`

#### Scenario: Blog post frontmatter

- **WHEN** a blog post frontmatter contains title, date, tags, and description
- **THEN** the frontmatter data is available in templates
- **AND** the title is used as the page title
- **AND** the date is used for sorting and display
- **AND** the tags are used for categorization
- **AND** the description is used for SEO metadata

#### Scenario: Draft posts

- **WHEN** a blog post frontmatter contains `draft: true`
- **THEN** the post is excluded from the posts collection
- **AND** the post is not rendered in the build output
- **AND** the post is not included in RSS feed

### Requirement: Static Pages

The system SHALL support creating static pages as Markdown files with frontmatter.

#### Scenario: Create static page

- **WHEN** a new Markdown file is created in the `pages/` directory with name format `page-slug.md`
- **THEN** the file is included in the pages collection
- **AND** the page is rendered as a separate page
- **AND** the page URL follows the pattern `/page-slug/`

#### Scenario: Static page frontmatter

- **WHEN** a static page frontmatter contains title and layout
- **THEN** the frontmatter data is available in templates
- **AND** the title is used as the page title
- **AND** the specified layout is used for rendering

### Requirement: Homepage

The system SHALL support a homepage as an index Markdown file.

#### Scenario: Homepage content

- **WHEN** an `index.md` file exists in the root directory
- **THEN** the file is rendered as the homepage
- **AND** the page URL is `/`
- **AND** the homepage can display recent posts or custom content

### Requirement: Tag System

The system SHALL support tagging blog posts for categorization and filtering.

#### Scenario: Tag assignment

- **WHEN** a blog post frontmatter contains a tags array
- **THEN** tags are extracted and associated with the post
- **AND** tags are displayed on the post page
- **AND** tags are used for filtering and navigation

#### Scenario: Tag archive pages

- **WHEN** a user visits a tag archive URL `/tags/tag-name/`
- **THEN** all posts with that tag are displayed
- **AND** posts are sorted by date (newest first)
- **AND** the tag name is shown in the page title

### Requirement: Content Organization Patterns

The system SHALL support chronological and topic-based content organization.

#### Scenario: Chronological sorting

- **WHEN** blog posts are displayed in a list
- **THEN** posts are sorted by date in descending order (newest first)
- **AND** the publication date is displayed for each post

#### Scenario: Series organization

- **WHEN** blog posts share a common series name in frontmatter
- **THEN** posts are associated with the series
- **AND** series navigation is displayed on post pages
- **AND** series parts are ordered correctly

### Requirement: Content Metadata

The system SHALL support rich metadata for blog posts and pages.

#### Scenario: SEO metadata

- **WHEN** a post or page has a description in frontmatter
- **THEN** the description is included in the HTML meta tags
- **AND** the description is used for social sharing previews

#### Scenario: Featured images

- **WHEN** a post has an image path in frontmatter
- **THEN** the image is used as a featured image
- **AND** the image is included in Open Graph and Twitter Card meta tags
