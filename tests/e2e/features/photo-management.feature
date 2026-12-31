@smoke
Feature: VirtualFit photo management
  Verify sample-photo setup and change-photo navigation in the prototype.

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

  @KAN-33 @story-KAN-22
  Scenario: Sample photo can be previewed and confirmed
    Then the Choose a Photo screen is visible
    When the user selects the sample photo
    Then the photo preview is visible
    When the user confirms the sample photo
    Then the wardrobe loading screen is visible

  @KAN-35 @story-KAN-23
  Scenario: Current photo can be kept or changed in the prototype
    When the user selects the sample photo
    Then the photo preview is visible
    When the user chooses Retake or Change Photo
    Then the Change Photo screen is visible
    When the user keeps the current photo
    Then the photo preview is visible
    When the user chooses Retake or Change Photo
    And the user chooses a different photo
    Then the Choose a Photo screen is visible
