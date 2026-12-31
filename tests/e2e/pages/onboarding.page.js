class OnboardingPage {
  constructor(page) {
    this.page = page;
  }

  get branding() {
    return this.page.getByText('VirtualFit');
  }

  get getStartedButton() {
    return this.page.getByRole('button', { name: 'Get started', exact: true });
  }

  get termsTitle() {
    return this.page.getByText('Terms & Privacy');
  }

  get termsCheckbox() {
    return this.page.getByRole('checkbox', {
      name: 'I accept the Terms and Privacy Policy',
    });
  }

  get termsContinueButton() {
    return this.page.getByRole('button', { name: 'Accept & Continue', exact: true });
  }

  get signInTitle() {
    return this.page.getByText('Sign in').first();
  }

  get continueButton() {
    return this.page.getByRole('button', { name: 'Continue', exact: true });
  }

  get otpField() {
    return this.page.getByLabel('6-digit code');
  }

  get verifyButton() {
    return this.page.getByRole('button', { name: 'Verify', exact: true });
  }

  get resendButton() {
    return this.page.getByRole('button', { name: 'Resend code', exact: true });
  }

  get resendUnavailableMessage() {
    return this.page.getByText('Code delivery is not connected in this prototype.');
  }

  get howItWorksTitle() {
    return this.page.getByText('See it before you decide').last();
  }

  get photoSetupTitle() {
    return this.page.getByText('Let’s create your virtual look');
  }

  async open() {
    await this.page.goto('/');
  }

  async continueFromPhoneToOtp() {
    await this.continueButton.click();
  }

  async enterOtp(code) {
    await this.otpField.fill(code);
  }
}

module.exports = { OnboardingPage };
