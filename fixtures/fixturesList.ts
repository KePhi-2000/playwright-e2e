import { test as base } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { RainbowUnicornPage } from '../testPOM/RainbowUnicornPage';
import { TodoAppPage } from '../testPOM/TodoAppPage';

type Fixtures = {
  unicornland: RainbowUnicornPage;
  todoApp: TodoAppPage;
};

export const test = base.extend<Fixtures>({
  unicornland: async ({ page }, use) => {
    const rainbowUnicornPage = new RainbowUnicornPage(page);
    await use(rainbowUnicornPage);
  },
  todoApp: async ({ page }, use) => {
    const todoAppPage = new TodoAppPage(page);
    await use(todoAppPage);
  },
});

export { expect };