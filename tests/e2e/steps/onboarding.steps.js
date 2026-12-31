const { expect } = require('@playwright/test');
const { createBdd } = require('playwright-bdd');
const { OnboardingPage } = require('../pages/onboarding.page');

const { Given, When, Then } = createBdd();

Given('VirtualFit starts at the splash screen', async ({ page }) => {
  await new OnboardingPage(page).open();
});

Then('VirtualFit branding is visible', async ({ page }) => {
  await expect(new OnboardingPage(page).branding).toBeVisible();
});

When('the user taps Get Started', async ({ page }) => {
  await new OnboardingPage(page).getStartedButton.click();
});

Then('the Terms and Privacy screen is visible', async ({ page }) => {
  await expect(new OnboardingPage(page).termsTitle).toBeVisible();
});

Then('Accept and Continue is disabled', async ({ page }) => {
  await expect(new OnboardingPage(page).termsContinueButton).toBeDisabled();
});

When('the user accepts the Terms and Privacy checkbox', async ({ page }) => {
  await new OnboardingPage(page).termsCheckbox.click();
});

Then('Accept and Continue is enabled', async ({ page }) => {
  await expect(new OnboardingPage(page).termsContinueButton).toBeEnabled();
});

When('the user continues after accepting Terms', async ({ page }) => {
  await new OnboardingPage(page).termsContinueButton.click();
});

Then('the Sign in screen is visible', async ({ page }) => {
  await expect(new OnboardingPage(page).signInTitle).toBeVisible();
});

When('the user continues from sign-in to OTP', async ({ page }) => {
  await new OnboardingPage(page).continueFromPhoneToOtp();
});

Then('the six-digit code field is visible', async ({ page }) => {
  await expect(new OnboardingPage(page).otpField).toBeVisible();
});

Then('Verify is disabled', async ({ page }) => {
  await expect(new OnboardingPage(page).verifyButton).toBeDisabled();
});

When('the user enters an OTP containing a non-digit', async ({ page }) => {
  await new OnboardingPage(page).enterOtp('12a34');
});

Then('only digits remain in the OTP field', async ({ page }) => {
  await expect(new OnboardingPage(page).otpField).toHaveValue('1234');
});

When('the user enters a six-digit demo OTP', async ({ page }) => {
  await new OnboardingPage(page).enterOtp('123456');
});

Then('Verify is enabled', async ({ page }) => {
  await expect(new OnboardingPage(page).verifyButton).toBeEnabled();
});

When('the user requests another OTP', async ({ page }) => {
  await new OnboardingPage(page).resendButton.click();
});

Then('OTP resend feedback says delivery is unavailable', async ({ page }) => {
  await expect(new OnboardingPage(page).resendUnavailableMessage).toBeVisible();
});

When('the user verifies the demo OTP', async ({ page }) => {
  await new OnboardingPage(page).verifyButton.click();
});

Then('the How It Works screen is visible', async ({ page }) => {
  await expect(new OnboardingPage(page).howItWorksTitle).toBeVisible();
});

Then('the How It Works guidance is visible', async ({ page }) => {
  const { page: currentPage } = new OnboardingPage(page);
  await expect(currentPage.getByText('1. Add your photo')).toBeVisible();
  await expect(currentPage.getByText('2. Choose an outfit')).toBeVisible();
  await expect(currentPage.getByText('3. Preview your look')).toBeVisible();
});

When('the user continues to photo setup', async ({ page }) => {
  await new OnboardingPage(page).continueButton.click();
});

Then('the photo setup screen is visible', async ({ page }) => {
  await expect(new OnboardingPage(page).photoSetupTitle).toBeVisible();
});
