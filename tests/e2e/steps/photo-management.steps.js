const { expect } = require('@playwright/test');
const { createBdd } = require('playwright-bdd');
const { PhotoPage } = require('../pages/photo.page');

const { When, Then } = createBdd();

When('the user opens Choose a Photo', async ({ page }) => {
  await new PhotoPage(page).choosePhotoButton.click();
});

Then('the Choose a Photo screen is visible', async ({ page }) => {
  await expect(new PhotoPage(page).choosePhotoTitle).toBeVisible();
});

When('the user selects the sample photo', async ({ page }) => {
  await new PhotoPage(page).useSamplePhotoButton.click();
});

Then('the photo preview is visible', async ({ page }) => {
  await expect(new PhotoPage(page).previewTitle).toBeVisible();
});

When('the user confirms the sample photo', async ({ page }) => {
  await new PhotoPage(page).confirmPhotoButton.click();
});

Then('the wardrobe loading screen is visible', async ({ page }) => {
  await expect(new PhotoPage(page).wardrobeLoadingTitle).toBeVisible();
});

When('the user chooses Retake or Change Photo', async ({ page }) => {
  await new PhotoPage(page).changePhotoButton.click();
});

Then('the Change Photo screen is visible', async ({ page }) => {
  await expect(new PhotoPage(page).changePhotoTitle).toBeVisible();
});

When('the user keeps the current photo', async ({ page }) => {
  await new PhotoPage(page).keepPhotoButton.click();
});

When('the user chooses a different photo', async ({ page }) => {
  await new PhotoPage(page).chooseDifferentPhotoButton.click();
});
