import { Page, Locator } from '@playwright/test';

export class RainbowUnicornPage {
  private readonly page: Page;
  readonly rainbow: Locator;
  readonly unicorn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.rainbow = page.locator('[data-automation-id="Rainbow2"]');
    this.unicorn = page.locator('[data-automation-id="Unicorn2"]');
  }
  async goto() {
    await this.page.goto('http://localhost:4200/');
  }
}