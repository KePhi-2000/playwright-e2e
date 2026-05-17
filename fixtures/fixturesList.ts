import { test as base, expect } from '@playwright/test';
import { RainbowUnicornPage } from '../testPOM/RainbowUnicornPage';
import { TodoPage } from '../testPOM/TodoPage';

type Fixtures = {
  unicornland: RainbowUnicornPage;
  todo: TodoPage;
};

export const test = base.extend<Fixtures>({
  unicornland: async ({ page }, use) => {
    const rainbowUnicornPage = new RainbowUnicornPage(page);
    await use(rainbowUnicornPage);
  },
  todo: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await use(todoPage);
  },
});

export { expect };