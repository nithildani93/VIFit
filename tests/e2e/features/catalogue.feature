@smoke
Feature: VirtualFit sample catalogue
  Verify local sample-category filtering and outfit details.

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

  @KAN-34 @story-KAN-25
  Scenario: Sample catalogue filters and opens outfit details
    Then the Home screen is visible
    When the user selects the Party category
    Then the empty-category message is visible
    When the user selects Dresses
    Then the Plum Wrap Dress is available
    When the user opens Plum Wrap Dress
    Then the outfit detail screen is visible
