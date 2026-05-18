import { Page, Locator } from '@playwright/test';

export class TodoAppPage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly todoTitle: Locator;
  readonly todoItem: Locator;
  readonly todoCount: Locator;
  readonly markAllCompleteCheckbox: Locator;
  readonly clearCompletedButton: Locator;
  readonly allLink: Locator;
  readonly activeLink: Locator;
  readonly completedLink: Locator;
  readonly toggleList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoTitle = page.getByTestId('todo-title');
    this.todoItem = page.getByTestId('todo-item');
    this.todoCount = page.getByTestId('todo-count');
    this.markAllCompleteCheckbox = page.getByLabel('Mark all as complete');
    this.clearCompletedButton = page.getByRole('button', { name: 'Clear completed' });
    this.allLink = page.getByRole('link', { name: 'All' });
    this.activeLink = page.getByRole('link', { name: 'Active' });
    this.completedLink = page.getByRole('link', { name: 'Completed' });
    this.toggleList = page.locator('.todo-list li .toggle');
  }

  async goto() {
    await this.page.goto('https://demo.playwright.dev/todomvc');
  }

  async addTodoItem(item: string) {
    await this.newTodoInput.fill(item);
    await this.newTodoInput.press('Enter');
  }

  async createDefaultTodos(items: string[]) {
    for (const item of items) {
      await this.addTodoItem(item);
    }
  }

  async checkNumberOfTodosInLocalStorage(expected: number) {
    await this.page.waitForFunction(e => {
      return JSON.parse(localStorage['react-todos']).length === e;
    }, expected);
  }

  async checkNumberOfCompletedTodosInLocalStorage(expected: number) {
    await this.page.waitForFunction(e => {
      return JSON.parse(localStorage['react-todos']).filter((todo: any) => todo.completed).length === e;
    }, expected);
  }

  async checkTodosInLocalStorage(title: string) {
    await this.page.waitForFunction(t => {
      return JSON.parse(localStorage['react-todos']).map((todo: any) => todo.title).includes(t);
    }, title);
  }
}
