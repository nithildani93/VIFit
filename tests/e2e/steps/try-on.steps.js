const { expect } = require('@playwright/test');
const { createBdd } = require('playwright-bdd');
const { WardrobePage } = require('../pages/wardrobe.page');
const { TryOnPage } = require('../pages/try-on.page');

const { When, Then } = createBdd();

When('the user starts a try-on', async ({ page }) => {
  await new WardrobePage(page).tryThisOutfitButton.click();
});

Then('the processing screen is visible', async ({ page }) => {
  await expect(new TryOnPage(page).previewSampleResultButton).toBeVisible();
});

When('the user previews the sample result', async ({ page }) => {
  await new TryOnPage(page).previewSampleResultButton.click();
});

Then('the sample result screen is visible', async ({ page }) => {
  await expect(new TryOnPage(page).resultTitle).toBeVisible();
});

When('the user returns to processing', async ({ page }) => {
  await new TryOnPage(page).returnToProcessing();
});

Then('the generation failure preview is available', async ({ page }) => {
  await expect(new TryOnPage(page).generationFailurePreviewButton).toBeVisible();
});

When('the user opens the generation failure state', async ({ page }) => {
  await new TryOnPage(page).generationFailurePreviewButton.click();
});

Then('the generation failure screen is visible', async ({ page }) => {
  await expect(new TryOnPage(page).generationFailureTitle).toBeVisible();
});

When('the user returns to wardrobe from generation failure', async ({ page }) => {
  await new TryOnPage(page).tryAnotherOutfitButton.click();
});

When('the user opens the timeout state', async ({ page }) => {
  await new TryOnPage(page).timeoutPreviewButton.click();
});

Then('the timeout screen is visible', async ({ page }) => {
  await expect(new TryOnPage(page).timeoutTitle).toBeVisible();
});

When('the user returns to wardrobe after the timeout', async ({ page }) => {
  await new TryOnPage(page).backToWardrobeButton.click();
});

Then('the sample wardrobe is visible again', async ({ page }) => {
  await expect(new WardrobePage(page).homeTitle).toBeVisible();
});
