import { expect, Page } from '@playwright/test';
import { Given, When, Then } from './fixtures';

const TODO_ITEMS = [
  'buy some cheese',
  'feed the cat',
  'book a doctors appointment'
];

async function createDefaultTodos(page: Page) {
  const newTodo = page.getByPlaceholder('What needs to be done?');
  for (const item of TODO_ITEMS) {
    await newTodo.fill(item);
    await newTodo.press('Enter');
  }
}

async function checkNumberOfTodosInLocalStorage(page: Page, expected: number) {
  await page.waitForFunction(e => {
    return JSON.parse(localStorage['react-todos']).length === e;
  }, expected);
}

async function checkNumberOfCompletedTodosInLocalStorage(page: Page, expected: number) {
  await page.waitForFunction(e => {
    return JSON.parse(localStorage['react-todos']).filter((todo: any) => todo.completed).length === e;
  }, expected);
}

async function checkTodosInLocalStorage(page: Page, title: string) {
  await page.waitForFunction(t => {
    return JSON.parse(localStorage['react-todos']).map((todo: any) => todo.title).includes(t);
  }, title);
}

Given('I navigate to the TodoMVC app', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
});

When('I add a todo item {string}', async ({ page }, item: string) => {
  const newTodo = page.getByPlaceholder('What needs to be done?');
  await newTodo.fill(item);
  await newTodo.press('Enter');
});

Then('the list should have exactly {int} items', async ({ page }, count: number) => {
  await expect(page.getByTestId('todo-title')).toHaveCount(count);
});

Then('the list should contain {string} and {string}', async ({ page }, item1: string, item2: string) => {
  await expect(page.getByTestId('todo-title')).toHaveText([item1, item2]);
});

Then('local storage should have {int} todos', async ({ page }, count: number) => {
  await checkNumberOfTodosInLocalStorage(page, count);
});

Then('the text input field should be empty', async ({ page }) => {
  const newTodo = page.getByPlaceholder('What needs to be done?');
  await expect(newTodo).toBeEmpty();
});

When('I create the default todos', async ({ page }) => {
  await createDefaultTodos(page);
});

Then('the todo count should say {string}', async ({ page }, text: string) => {
  const todoCount = page.getByTestId('todo-count');
  await expect(page.getByText(text)).toBeVisible();
  await expect(todoCount).toHaveText(text);
});

Then('the list should contain exactly the default todos', async ({ page }) => {
  await expect(page.getByTestId('todo-title')).toHaveText(TODO_ITEMS);
});

When('I check the "Mark all as complete" checkbox', async ({ page }) => {
  await page.getByLabel('Mark all as complete').check();
});

Then('all items should have the "completed" class', async ({ page }) => {
  await expect(page.getByTestId('todo-item')).toHaveClass(['completed', 'completed', 'completed']);
});

Then('local storage should have {int} completed todos', async ({ page }, count: number) => {
  await checkNumberOfCompletedTodosInLocalStorage(page, count);
});

When('I uncheck the "Mark all as complete" checkbox', async ({ page }) => {
  await page.getByLabel('Mark all as complete').uncheck();
});

Then('no items should have the "completed" class', async ({ page }) => {
  await expect(page.getByTestId('todo-item')).toHaveClass(['', '', '']);
});

Then('the "Mark all as complete" checkbox should be checked', async ({ page }) => {
  await expect(page.getByLabel('Mark all as complete')).toBeChecked();
});

When('I uncheck the first todo item', async ({ page }) => {
  await page.getByTestId('todo-item').nth(0).getByRole('checkbox').uncheck();
});

Then('the "Mark all as complete" checkbox should not be checked', async ({ page }) => {
  await expect(page.getByLabel('Mark all as complete')).not.toBeChecked();
});

When('I check the first todo item', async ({ page }) => {
  await page.getByTestId('todo-item').nth(0).getByRole('checkbox').check();
});

Then('the first todo item should have the "completed" class', async ({ page }) => {
  await expect(page.getByTestId('todo-item').nth(0)).toHaveClass('completed');
});

Then('the second todo item should not have the "completed" class', async ({ page }) => {
  await expect(page.getByTestId('todo-item').nth(1)).not.toHaveClass('completed');
});

When('I check the second todo item', async ({ page }) => {
  await page.getByTestId('todo-item').nth(1).getByRole('checkbox').check();
});

Then('the second todo item should have the "completed" class', async ({ page }) => {
  await expect(page.getByTestId('todo-item').nth(1)).toHaveClass('completed');
});

Then('the first todo item should not have the "completed" class', async ({ page }) => {
  await expect(page.getByTestId('todo-item').nth(0)).not.toHaveClass('completed');
});

When('I double click the second todo item', async ({ page }) => {
  await page.getByTestId('todo-item').nth(1).dblclick();
});

Then('the edit input should have the value {string}', async ({ page }, value: string) => {
  await expect(page.getByTestId('todo-item').nth(1).getByRole('textbox', { name: 'Edit' })).toHaveValue(value);
});

When('I edit the second todo item to be {string} and press Enter', async ({ page }, value: string) => {
  const editInput = page.getByTestId('todo-item').nth(1).getByRole('textbox', { name: 'Edit' });
  await editInput.fill(value);
  await editInput.press('Enter');
});

Then('the list should contain exactly {string}, {string}, {string}', async ({ page }, item1: string, item2: string, item3: string) => {
  await expect(page.getByTestId('todo-item')).toHaveText([item1, item2, item3]);
});

Then('local storage should contain {string}', async ({ page }, title: string) => {
  await checkTodosInLocalStorage(page, title);
});

Then('the checkbox of the second todo item should not be visible', async ({ page }) => {
  await expect(page.getByTestId('todo-item').nth(1).getByRole('checkbox')).not.toBeVisible();
});

Then('the label of the second todo item should not be visible', async ({ page }) => {
  await expect(page.getByTestId('todo-item').nth(1).locator('label', { hasText: TODO_ITEMS[1] })).not.toBeVisible();
});

When('I edit the second todo item to be {string} and trigger blur', async ({ page }, value: string) => {
  const editInput = page.getByTestId('todo-item').nth(1).getByRole('textbox', { name: 'Edit' });
  await editInput.fill(value);
  await editInput.dispatchEvent('blur');
});

Then('the list should contain exactly {string}, {string}', async ({ page }, item1: string, item2: string) => {
  await expect(page.getByTestId('todo-item')).toHaveText([item1, item2]);
});

When('I edit the second todo item to be {string} and press Escape', async ({ page }, value: string) => {
  const editInput = page.getByTestId('todo-item').nth(1).getByRole('textbox', { name: 'Edit' });
  await editInput.fill(value);
  await editInput.press('Escape');
});

Then('the todo count should contain {string}', async ({ page }, text: string) => {
  await expect(page.getByTestId('todo-count')).toContainText(text);
});

When('I check the toggle for the first item', async ({ page }) => {
  await page.locator('.todo-list li .toggle').first().check();
});

Then('the "Clear completed" button should be visible', async ({ page }) => {
  await expect(page.getByRole('button', { name: 'Clear completed' })).toBeVisible();
});

When('I click the "Clear completed" button', async ({ page }) => {
  await page.getByRole('button', { name: 'Clear completed' }).click();
});

Then('the "Clear completed" button should be hidden', async ({ page }) => {
  await expect(page.getByRole('button', { name: 'Clear completed' })).toBeHidden();
});

Then('the first todo item checkbox should be checked', async ({ page }) => {
  await expect(page.getByTestId('todo-item').nth(0).getByRole('checkbox')).toBeChecked();
});

Then('the first item has "completed" class and second has not', async ({ page }) => {
  await expect(page.getByTestId('todo-item')).toHaveClass(['completed', '']);
});

When('I reload the page', async ({ page }) => {
  await page.reload();
});

When('I click the "Active" link', async ({ page }) => {
  await page.getByRole('link', { name: 'Active' }).click();
});

When('I click the "All" link', async ({ page }) => {
  await page.getByRole('link', { name: 'All' }).click();
});

When('I click the "Completed" link', async ({ page }) => {
  await page.getByRole('link', { name: 'Completed' }).click();
});

When('I go back', async ({ page }) => {
  await page.goBack();
});

Then('the "All" link should have the "selected" class', async ({ page }) => {
  await expect(page.getByRole('link', { name: 'All' })).toHaveClass('selected');
});

Then('the "Active" link should have the "selected" class', async ({ page }) => {
  await expect(page.getByRole('link', { name: 'Active' })).toHaveClass('selected');
});

Then('the "Completed" link should have the "selected" class', async ({ page }) => {
  await expect(page.getByRole('link', { name: 'Completed' })).toHaveClass('selected');
});
