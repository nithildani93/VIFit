class TryOnPage {
  constructor(page) {
    this.page = page;
  }

  get previewSampleResultButton() {
    return this.page.getByRole('button', { name: 'Preview Sample Result', exact: true });
  }

  get resultTitle() {
    return this.page.getByText('Your virtual look').last();
  }

  get generationFailurePreviewButton() {
    return this.page.getByRole('button', { name: 'Preview generation error', exact: true });
  }

  get generationFailureTitle() {
    return this.page.getByText('Could not create your look').last();
  }

  get tryAnotherOutfitButton() {
    return this.page.getByRole('button', { name: 'Try another outfit', exact: true });
  }

  get timeoutPreviewButton() {
    return this.page.getByRole('button', { name: 'Preview server timeout', exact: true });
  }

  get timeoutTitle() {
    return this.page.getByText('Request timed out').last();
  }

  get backToWardrobeButton() {
    return this.page.getByRole('button', { name: 'Back to wardrobe', exact: true });
  }

  async returnToProcessing() {
    await this.page.goBack();
  }
}

module.exports = { TryOnPage };
