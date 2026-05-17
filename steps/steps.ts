import { expect } from '@playwright/test';
import { Given, When, Then } from './fixtures';

Given('I navigate to Unicornland', async ({ unicornland }) => {
  await unicornland.goto();
});

Then('I should see the unicorn text {string}', async ({ unicornland }, text: string) => {
  await expect(unicornland.unicorn).toContainText(text);
});

Then('I should see the rainbow text {string}', async ({ unicornland }, text: string) => {
  await expect(unicornland.rainbow).toContainText(text);
});

When('I click the rainbow', async ({ unicornland }) => {
  await unicornland.rainbow.click();
});
