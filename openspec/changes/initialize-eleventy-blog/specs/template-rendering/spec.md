## ADDED Requirements

### Requirement: Template Hierarchy

The system SHALL support a three-level template hierarchy with base layout, post layout, and page layout using Liquid templates.

#### Scenario: Base layout inheritance

- **WHEN** a post or page layout extends the base layout
- **THEN** base layout HTML structure is included
- **AND** base layout head, header, and footer are rendered
- **AND** content from child layout is inserted in the content area

#### Scenario: Post layout rendering

- **WHEN** a blog post is rendered with the post layout
- **THEN** post title, date, and tags are displayed
- **AND** post content is rendered from Markdown
- **AND** post navigation (previous/next) is shown

#### Scenario: Page layout rendering

- **WHEN** a static page is rendered with the page layout
- **THEN** page title is displayed
- **AND** page content is rendered from Markdown
- **AND** page has simpler structure than post layout

### Requirement: WebC Components

The system SHALL support reusable WebC components with scoped styles and scripts.

#### Scenario: Component inclusion

- **WHEN** a WebC component is included in a template
- **THEN** component template is rendered
- **AND** component scoped styles are applied
- **AND** component props are passed and available

#### Scenario: Header component

- **WHEN** the header WebC component is rendered
- **THEN** site navigation is displayed
- **AND** logo or site title is shown
- **AND** responsive menu is available on mobile devices

#### Scenario: Footer component

- **WHEN** the footer WebC component is rendered
- **THEN** copyright information is displayed
- **AND** social links are shown (if configured)
- **AND** site metadata is included

### Requirement: YouTube Embed Component

The system SHALL provide a WebC component for embedding YouTube videos with responsive wrapper.

#### Scenario: YouTube video embed

- **WHEN** a YouTube WebC component is used with a video ID
- **THEN** an iframe is embedded with the YouTube video
- **AND** iframe has responsive 16:9 aspect ratio
- **AND** iframe has lazy loading enabled
- **AND** video is playable on all devices

#### Scenario: YouTube component props

- **WHEN** a YouTube component receives a video ID prop
- **THEN** prop is validated as required string
- **AND** iframe src is constructed with the video ID
- **AND** component renders nothing if video ID is missing

### Requirement: Liquid Template Engine

The system SHALL use Liquid as the template language for layouts and includes.

#### Scenario: Liquid variables

- **WHEN** a template uses Liquid variables
- **THEN** variables are replaced with actual values
- **AND** frontmatter data is available as variables
- **AND** site-wide data from `_data/` is accessible

#### Scenario: Liquid filters

- **WHEN** a template uses Liquid filters
- **THEN** filters are applied to transform data
- **AND** date formatting filters work correctly
- **AND** URL filters generate correct paths

### Requirement: Template Data Access

The system SHALL provide access to frontmatter, site data, and Eleventy collections in templates.

#### Scenario: Frontmatter access

- **WHEN** a template accesses page frontmatter
- **THEN** all frontmatter fields are available
- **AND** values can be displayed or used in logic

#### Scenario: Collection access

- **WHEN** a template accesses the posts collection
- **THEN** all published blog posts are available
- **AND** posts are sorted by date (newest first)
- **AND** draft posts are excluded from collection

#### Scenario: Site data access

- **WHEN** a template accesses site data from `_data/site.json`
- **THEN** all site-wide configuration is available
- **AND** site title, URL, and author can be displayed
