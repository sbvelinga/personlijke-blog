## ADDED Requirements

### Requirement: Build System

The system SHALL provide npm scripts for building and serving the site.

#### Scenario: Production build

- **WHEN** `npm run build` is executed
- **THEN** Eleventy builds the site
- **AND** static files are generated in `_site/` directory
- **AND** build completes without errors

#### Scenario: Development server

- **WHEN** `npm run start` is executed
- **THEN** Eleventy starts a development server
- **AND** files are watched for changes
- **AND** site rebuilds automatically
- **AND** hot reload is enabled

### Requirement: GitHub Actions Deployment

The system SHALL use GitHub Actions for automated CI/CD deployment to GitHub Pages.

#### Scenario: Automated deployment

- **WHEN** code is pushed to the `main` branch
- **THEN** GitHub Actions workflow is triggered
- **AND** repository is checked out
- **AND** Node.js environment is set up
- **AND** dependencies are installed
- **AND** site is built
- **AND** `_site/` directory is deployed to GitHub Pages

#### Scenario: Deployment success

- **WHEN** GitHub Actions workflow completes successfully
- **THEN** site is live on GitHub Pages
- **AND** all pages are accessible
- **AND** assets are correctly loaded

### Requirement: GitHub Pages Configuration

The system SHALL be configured for GitHub Pages hosting.

#### Scenario: GitHub Pages settings

- **WHEN** GitHub Pages is configured
- **THEN** source is set to `main` branch
- **AND** Jekyll build is disabled
- **AND** site is accessible at `https://username.github.io/personlijke-blog/`

#### Scenario: Custom domain support

- **WHEN** a `CNAME` file is added to the repository root
- **THEN** GitHub Pages supports custom domain
- **AND** site is accessible at custom domain
- **AND** HTTPS is enabled automatically

### Requirement: Build Output Management

The system SHALL generate static files in `_site/` directory that are excluded from version control.

#### Scenario: Build output structure

- **WHEN** build completes
- **THEN** `_site/` directory contains all generated files
- **AND** directory structure mirrors source structure
- **AND** all assets are included
- **AND** `_site/` directory is in `.gitignore`

#### Scenario: Clean builds

- **WHEN** a new build is executed
- **THEN** previous build output is replaced
- **AND** no stale files remain in `_site/`
- **AND** build is deterministic and reproducible
