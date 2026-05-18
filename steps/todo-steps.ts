import { expect } from '@playwright/test';
import { Given, When, Then } from './fixtures';

const TODO_ITEMS = [
  'buy some cheese',
  'feed the cat',
  'book a doctors appointment'
];

Given('I navigate to the TodoMVC app', async ({ todoApp }) => {
  await todoApp.goto();
});

When('I add a todo item {string}', async ({ todoApp }, item: string) => {
  await todoApp.addTodoItem(item);
});

Then('the list should have exactly {int} items', async ({ todoApp }, count: number) => {
  await expect(todoApp.todoTitle).toHaveCount(count);
});

Then('the list should contain {string} and {string}', async ({ todoApp }, item1: string, item2: string) => {
  await expect(todoApp.todoTitle).toHaveText([item1, item2]);
});

Then('local storage should have {int} todos', async ({ todoApp }, count: number) => {
  await todoApp.checkNumberOfTodosInLocalStorage(count);
});

Then('the text input field should be empty', async ({ todoApp }) => {
  await expect(todoApp.newTodoInput).toBeEmpty();
});

When('I create the default todos', async ({ todoApp }) => {
  await todoApp.createDefaultTodos(TODO_ITEMS);
});

Then('the todo count should say {string}', async ({ page, todoApp }, text: string) => {
  await expect(page.getByText(text)).toBeVisible();
  await expect(todoApp.todoCount).toHaveText(text);
});

Then('the list should contain exactly the default todos', async ({ todoApp }) => {
  await expect(todoApp.todoTitle).toHaveText(TODO_ITEMS);
});

When('I check the "Mark all as complete" checkbox', async ({ todoApp }) => {
  await todoApp.markAllCompleteCheckbox.check();
});

Then('all items should have the "completed" class', async ({ todoApp }) => {
  await expect(todoApp.todoItem).toHaveClass(['completed', 'completed', 'completed']);
});

Then('local storage should have {int} completed todos', async ({ todoApp }, count: number) => {
  await todoApp.checkNumberOfCompletedTodosInLocalStorage(count);
});

When('I uncheck the "Mark all as complete" checkbox', async ({ todoApp }) => {
  await todoApp.markAllCompleteCheckbox.uncheck();
});

Then('no items should have the "completed" class', async ({ todoApp }) => {
  await expect(todoApp.todoItem).toHaveClass(['', '', '']);
});

Then('the "Mark all as complete" checkbox should be checked', async ({ todoApp }) => {
  await expect(todoApp.markAllCompleteCheckbox).toBeChecked();
});

When('I uncheck the first todo item', async ({ todoApp }) => {
  await todoApp.todoItem.nth(0).getByRole('checkbox').uncheck();
});

Then('the "Mark all as complete" checkbox should not be checked', async ({ todoApp }) => {
  await expect(todoApp.markAllCompleteCheckbox).not.toBeChecked();
});

When('I check the first todo item', async ({ todoApp }) => {
  await todoApp.todoItem.nth(0).getByRole('checkbox').check();
});

Then('the first todo item should have the "completed" class', async ({ todoApp }) => {
  await expect(todoApp.todoItem.nth(0)).toHaveClass('completed');
});

Then('the second todo item should not have the "completed" class', async ({ todoApp }) => {
  await expect(todoApp.todoItem.nth(1)).not.toHaveClass('completed');
});

When('I check the second todo item', async ({ todoApp }) => {
  await todoApp.todoItem.nth(1).getByRole('checkbox').check();
});

Then('the second todo item should have the "completed" class', async ({ todoApp }) => {
  await expect(todoApp.todoItem.nth(1)).toHaveClass('completed');
});

Then('the first todo item should not have the "completed" class', async ({ todoApp }) => {
  await expect(todoApp.todoItem.nth(0)).not.toHaveClass('completed');
});

When('I double click the second todo item', async ({ todoApp }) => {
  await todoApp.todoItem.nth(1).dblclick();
});

Then('the edit input should have the value {string}', async ({ todoApp }, value: string) => {
  await expect(todoApp.todoItem.nth(1).getByRole('textbox', { name: 'Edit' })).toHaveValue(value);
});

When('I edit the second todo item to be {string} and press Enter', async ({ todoApp }, value: string) => {
  const editInput = todoApp.todoItem.nth(1).getByRole('textbox', { name: 'Edit' });
  await editInput.fill(value);
  await editInput.press('Enter');
});

Then('the list should contain exactly {string}, {string}, {string}', async ({ todoApp }, item1: string, item2: string, item3: string) => {
  await expect(todoApp.todoItem).toHaveText([item1, item2, item3]);
});

Then('local storage should contain {string}', async ({ todoApp }, title: string) => {
  await todoApp.checkTodosInLocalStorage(title);
});

Then('the checkbox of the second todo item should not be visible', async ({ todoApp }) => {
  await expect(todoApp.todoItem.nth(1).getByRole('checkbox')).not.toBeVisible();
});

Then('the label of the second todo item should not be visible', async ({ todoApp }) => {
  await expect(todoApp.todoItem.nth(1).locator('label', { hasText: TODO_ITEMS[1] })).not.toBeVisible();
});

When('I edit the second todo item to be {string} and trigger blur', async ({ todoApp }, value: string) => {
  const editInput = todoApp.todoItem.nth(1).getByRole('textbox', { name: 'Edit' });
  await editInput.fill(value);
  await editInput.dispatchEvent('blur');
});

Then('the list should contain exactly {string}, {string}', async ({ todoApp }, item1: string, item2: string) => {
  await expect(todoApp.todoItem).toHaveText([item1, item2]);
});

When('I edit the second todo item to be {string} and press Escape', async ({ todoApp }, value: string) => {
  const editInput = todoApp.todoItem.nth(1).getByRole('textbox', { name: 'Edit' });
  await editInput.fill(value);
  await editInput.press('Escape');
});

Then('the todo count should contain {string}', async ({ todoApp }, text: string) => {
  await expect(todoApp.todoCount).toContainText(text);
});

When('I check the toggle for the first item', async ({ todoApp }) => {
  await todoApp.toggleList.first().check();
});

Then('the "Clear completed" button should be visible', async ({ todoApp }) => {
  await expect(todoApp.clearCompletedButton).toBeVisible();
});

When('I click the "Clear completed" button', async ({ todoApp }) => {
  await todoApp.clearCompletedButton.click();
});

Then('the "Clear completed" button should be hidden', async ({ todoApp }) => {
  await expect(todoApp.clearCompletedButton).toBeHidden();
});

Then('the first todo item checkbox should be checked', async ({ todoApp }) => {
  await expect(todoApp.todoItem.nth(0).getByRole('checkbox')).toBeChecked();
});

Then('the first item has "completed" class and second has not', async ({ todoApp }) => {
  await expect(todoApp.todoItem).toHaveClass(['completed', '']);
});

When('I reload the page', async ({ page }) => {
  await page.reload();
});

When('I click the "Active" link', async ({ todoApp }) => {
  await todoApp.activeLink.click();
});

When('I click the "All" link', async ({ todoApp }) => {
  await todoApp.allLink.click();
});

When('I click the "Completed" link', async ({ todoApp }) => {
  await todoApp.completedLink.click();
});

When('I go back', async ({ page }) => {
  await page.goBack();
});

Then('the "All" link should have the "selected" class', async ({ todoApp }) => {
  await expect(todoApp.allLink).toHaveClass('selected');
});

Then('the "Active" link should have the "selected" class', async ({ todoApp }) => {
  await expect(todoApp.activeLink).toHaveClass('selected');
});

Then('the "Completed" link should have the "selected" class', async ({ todoApp }) => {
  await expect(todoApp.completedLink).toHaveClass('selected');
});
