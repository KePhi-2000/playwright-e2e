import { Page, Locator } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly newTodo: Locator;
  readonly todoItems: Locator;
  readonly todoTitle: Locator;
  readonly todoCount: Locator;
  readonly toggleAll: Locator;
  readonly clearCompleted: Locator;
  readonly allLink: Locator;
  readonly activeLink: Locator;
  readonly completedLink: Locator;

  constructor(page: Page) {
    this.page = page;
    // input for creating new todos
    this.newTodo = page.getByPlaceholder('What needs to be done?');
    // reusable testid locators
    this.todoItems = page.getByTestId('todo-item');
    this.todoTitle = page.getByTestId('todo-title');
    this.todoCount = page.getByTestId('todo-count');
    // other controls
    this.toggleAll = page.getByLabel('Mark all as complete');
    this.clearCompleted = page.getByRole('button', { name: 'Clear completed' });
    // filters
    this.allLink = page.getByRole('link', { name: 'All' });
    this.activeLink = page.getByRole('link', { name: 'Active' });
    this.completedLink = page.getByRole('link', { name: 'Completed' });
  }

  async goto() {
    await this.page.goto('https://demo.playwright.dev/todomvc');
  }

  async add(text: string) {
    await this.newTodo.fill(text);
    await this.newTodo.press('Enter');
  }

  async toggleItem(index: number) {
    await this.todoItems.nth(index).getByRole('checkbox').click();
  }

  async editItem(index: number, newText: string) {
    const item = this.todoItems.nth(index);
    await item.dblclick();
    const editor = item.getByRole('textbox', { name: 'Edit' });
    await editor.fill(newText);
    await editor.press('Enter');
  }

  async clearAllCompleted() {
    await this.clearCompleted.click();
  }

  async filterAll() {
    await this.allLink.click();
  }

  async filterActive() {
    await this.activeLink.click();
  }

  async filterCompleted() {
    await this.completedLink.click();
  }
}
