## ADDED Requirements

### Requirement: CSS Styling

The system SHALL support vanilla CSS with CSS variables for theming and system fonts for performance.

#### Scenario: CSS loading

- **WHEN** a template includes a CSS stylesheet
- **THEN** stylesheet is linked in the HTML head
- **AND** CSS is loaded and applied to the page
- **AND** CSS variables are available for theming

#### Scenario: System fonts

- **WHEN** CSS font-family uses system font stack
- **THEN** fonts are rendered using user's system fonts
- **AND** no external font files are loaded
- **AND** page load performance is optimized

### Requirement: Image Management

The system SHALL support storing and referencing images in the assets directory.

#### Scenario: Image reference in Markdown

- **WHEN** a Markdown file references an image in `assets/img/`
- **THEN** image is copied to the build output
- **AND** image path is correctly resolved in generated HTML
- **AND** image is accessible in the deployed site

#### Scenario: Image optimization

- **WHEN** images are stored in the assets directory
- **THEN** images can be optimized at build time (optional)
- **AND** modern formats like WebP can be used (optional)
- **AND** fallback formats are supported for compatibility

### Requirement: Asset Organization

The system SHALL organize assets in separate directories for CSS, images, and fonts.

#### Scenario: Asset directory structure

- **WHEN** assets are organized in `assets/css/`, `assets/img/`, and `assets/fonts/`
- **THEN** each directory contains the appropriate file types
- **AND** directory structure is reflected in build output
- **AND** assets are easily maintainable and discoverable

#### Scenario: Asset path resolution

- **WHEN** a template references an asset with a relative path
- **THEN** path is correctly resolved from the assets directory
- **AND** asset is included in the build output
- **AND** asset is accessible at the correct URL in the deployed site

### Requirement: CSS Variables

The system SHALL support CSS variables for consistent theming across the site.

#### Scenario: Theme variables

- **WHEN** CSS variables are defined for colors, spacing, and typography
- **THEN** variables are used throughout the stylesheet
- **AND** theme changes can be made by updating variable values
- **AND** consistent design is maintained across all pages

### Requirement: Asset Fingerprinting

The system SHALL support optional asset fingerprinting for cache busting when enabled.

#### Scenario: Asset versioning

- **WHEN** asset fingerprinting is enabled
- **THEN** asset filenames include a hash or version number
- **AND** cache busting is automatic when assets change
- **AND** templates reference the fingerprinted asset paths
