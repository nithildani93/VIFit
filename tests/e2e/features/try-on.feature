@smoke
Feature: VirtualFit sample try-on
  Verify sample processing, result, and error-state navigation.

  Background:
    Given VirtualFit starts at the splash screen
    When the user taps Get Started
    And the user accepts the Terms and Privacy checkbox
    And the user continues after accepting Terms
    And the user continues from sign-in to OTP
    And the user enters a six-digit demo OTP
    And the user verifies the demo OTP
    And the user continues to photo setup
    And the user opens Choose a Photo
    And the user selects the sample photo
    And the user confirms the sample photo
    And the user opens Home from wardrobe loading

  @KAN-29 @story-KAN-26
  Scenario: Sample try-on result and error states navigate
    Then the Home screen is visible
    When the user opens Plum Wrap Dress
    And the user starts a try-on
    Then the processing screen is visible
    When the user previews the sample result
    Then the sample result screen is visible
    When the user returns to processing
    Then the generation failure preview is available
    When the user opens the generation failure state
    Then the generation failure screen is visible
    When the user returns to wardrobe from generation failure
    And the user opens Plum Wrap Dress
    And the user starts a try-on
    When the user opens the timeout state
    Then the timeout screen is visible
    When the user returns to wardrobe after the timeout
    Then the sample wardrobe is visible again
