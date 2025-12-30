## ADDED Requirements

### Requirement: Privacy-Focused Analytics

The system SHALL support optional privacy-focused analytics using GoatCounter.

#### Scenario: Analytics integration

- **WHEN** GoatCounter script is added to base layout
- **THEN** page views are tracked
- **AND** no cookies are set by default
- **AND** user privacy is respected
- **AND** analytics data is available in GoatCounter dashboard

#### Scenario: Analytics script loading

- **WHEN** a page loads with GoatCounter script
- **THEN** analytics script is loaded asynchronously
- **AND** page load performance is not significantly impacted
- **AND** script does not block page rendering

### Requirement: GoatCounter Configuration

The system SHALL allow GoatCounter configuration through data attributes and script attributes.

#### Scenario: GoatCounter data attribute

- **WHEN** GoatCounter script includes `data-goatcounter` attribute with site identifier
- **THEN** analytics data is associated with correct site
- **AND** tracking works across all pages

#### Scenario: Async loading

- **WHEN** GoatCounter script has `async` attribute
- **THEN** script is loaded asynchronously
- **AND** page rendering is not blocked
- **AND** analytics tracking begins after page load

### Requirement: Optional Analytics

The system SHALL make analytics optional and easily removable.

#### Scenario: Analytics disabled

- **WHEN** GoatCounter script is removed from base layout
- **THEN** no analytics tracking occurs
- **AND** site functions normally without analytics
- **AND** no errors or broken functionality occur

#### Scenario: Analytics configuration

- **WHEN** GoatCounter is configured in project documentation
- **THEN** setup instructions are clear
- **AND** GoatCounter account creation is documented
- **AND** script placement is specified

### Requirement: GDPR Compliance

The system SHALL use analytics that comply with GDPR and privacy regulations.

#### Scenario: No tracking cookies

- **WHEN** GoatCounter is used with default configuration
- **THEN** no tracking cookies are set
- **AND** user consent is not required
- **AND** privacy policy is simplified

#### Scenario: Data collection

- **WHEN** analytics data is collected
- **THEN** only page views are tracked
- **AND** no personal data is collected
- **AND** no behavioral tracking occurs
