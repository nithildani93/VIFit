@smoke
Feature: VirtualFit onboarding
  Verify the prototype startup, consent-gating, OTP and onboarding guidance.

  Background:
    Given VirtualFit starts at the splash screen

  @KAN-31 @story-KAN-16
  Scenario: Branded splash starts onboarding
    Then VirtualFit branding is visible
    When the user taps Get Started
    Then the Terms and Privacy screen is visible

  @KAN-28 @story-KAN-17
  Scenario: Terms acceptance gates sign-in
    When the user taps Get Started
    Then the Terms and Privacy screen is visible
    And Accept and Continue is disabled
    When the user accepts the Terms and Privacy checkbox
    Then Accept and Continue is enabled
    When the user continues after accepting Terms
    Then the Sign in screen is visible

  @KAN-30 @story-KAN-18
  Scenario: OTP prototype validates input and displays resend feedback
    When the user taps Get Started
    And the user accepts the Terms and Privacy checkbox
    And the user continues after accepting Terms
    And the user continues from sign-in to OTP
    Then the six-digit code field is visible
    And Verify is disabled
    When the user enters an OTP containing a non-digit
    Then only digits remain in the OTP field
    When the user enters a six-digit demo OTP
    Then Verify is enabled
    When the user requests another OTP
    Then OTP resend feedback says delivery is unavailable
    When the user verifies the demo OTP
    Then the How It Works screen is visible

  @KAN-32 @story-KAN-20
  Scenario: How It Works leads to photo setup
    When the user taps Get Started
    And the user accepts the Terms and Privacy checkbox
    And the user continues after accepting Terms
    And the user continues from sign-in to OTP
    And the user enters a six-digit demo OTP
    And the user verifies the demo OTP
    Then the How It Works guidance is visible
    When the user continues to photo setup
    Then the photo setup screen is visible
