import { expect } from '@playwright/test';
import { Given, When, Then } from '../../fixtures/fixturesList';

Given('I am on the Unicornland page', async ({ unicornland }) => {
  await unicornland.goto();
});

Then('the unicorn message should contain {string}', async ({ unicornland }, text: string) => {
  await expect(unicornland.unicorn).toContainText(text);
});

Then('the rainbow message should contain {string}', async ({ unicornland }, text: string) => {
  await expect(unicornland.rainbow).toContainText(text);
});

When('I click the rainbow message', async ({ unicornland }) => {
  await unicornland.rainbow.click();
});
