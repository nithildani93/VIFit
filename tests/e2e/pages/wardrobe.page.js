class WardrobePage {
  constructor(page) {
    this.page = page;
  }

  get homeTitle() {
    return this.page.getByText('Hello, Priya').last();
  }

  get continueToHomeButton() {
    return this.page.getByRole('button', { name: 'Continue to Home', exact: true });
  }

  get emptyCategoryMessage() {
    return this.page.getByText('More looks coming soon');
  }

  get productButton() {
    return this.page.getByRole('button', { name: 'Plum Wrap Dress, try on', exact: true });
  }

  get productTitle() {
    return this.page.getByText('Plum Wrap Dress').last();
  }

  get tryThisOutfitButton() {
    return this.page.getByRole('button', { name: 'Try This Outfit', exact: true });
  }

  categoryButton(category) {
    return this.page.getByRole('button', { name: category, exact: true });
  }
}

module.exports = { WardrobePage };
