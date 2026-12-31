const { expect } = require('@playwright/test');
const { createBdd } = require('playwright-bdd');
const { WardrobePage } = require('../pages/wardrobe.page');

const { When, Then } = createBdd();

When('the user opens Home from wardrobe loading', async ({ page }) => {
  await new WardrobePage(page).continueToHomeButton.click();
});

Then('the Home screen is visible', async ({ page }) => {
  await expect(new WardrobePage(page).homeTitle).toBeVisible();
});

When('the user selects the Party category', async ({ page }) => {
  await new WardrobePage(page).categoryButton('Party').click();
});

Then('the empty-category message is visible', async ({ page }) => {
  await expect(new WardrobePage(page).emptyCategoryMessage).toBeVisible();
});

When('the user selects Dresses', async ({ page }) => {
  await new WardrobePage(page).categoryButton('Dresses').click();
});

Then('the Plum Wrap Dress is available', async ({ page }) => {
  await expect(new WardrobePage(page).productButton).toBeVisible();
});

When('the user opens Plum Wrap Dress', async ({ page }) => {
  await new WardrobePage(page).productButton.click();
});

Then('the outfit detail screen is visible', async ({ page }) => {
  const wardrobe = new WardrobePage(page);
  await expect(wardrobe.productTitle).toBeVisible();
  await expect(wardrobe.tryThisOutfitButton).toBeVisible();
});
