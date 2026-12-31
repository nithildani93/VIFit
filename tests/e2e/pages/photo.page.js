class PhotoPage {
  constructor(page) {
    this.page = page;
  }

  get choosePhotoButton() {
    return this.page.getByRole('button', { name: 'Choose a Photo', exact: true });
  }

  get choosePhotoTitle() {
    return this.page.getByText('Choose a photo').last();
  }

  get useSamplePhotoButton() {
    return this.page.getByRole('button', { name: 'Use sample photo', exact: true });
  }

  get previewTitle() {
    return this.page.getByText('Looking good?').last();
  }

  get confirmPhotoButton() {
    return this.page.getByRole('button', { name: 'Confirm Photo', exact: true });
  }

  get wardrobeLoadingTitle() {
    return this.page.getByText('Loading your wardrobe…');
  }

  get changePhotoButton() {
    return this.page.getByRole('button', { name: 'Retake / Change Photo', exact: true });
  }

  get changePhotoTitle() {
    return this.page.getByText('Change your photo?').last();
  }

  get keepPhotoButton() {
    return this.page.getByRole('button', { name: 'Keep This Photo', exact: true });
  }

  get chooseDifferentPhotoButton() {
    return this.page.getByRole('button', { name: 'Choose a different photo', exact: true });
  }
}

module.exports = { PhotoPage };
