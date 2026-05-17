import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { test as base } from '../../fixtures/fixturesList';
// TodoPage type is provided through the fixture, no direct import needed


// use Playwright's test fixture to obtain the todo fixture
let todo: any; // typed by fixture
base.beforeEach(async ({todo: todoPage}, testInfo) => {
  todo = todoPage;
});

Given('I am on the todo page', async () => {
  await todo.goto();
});

When('I add the following todos:', async (table) => {
  for (const row of table.rows()) {
    await todo.add(row[0]);
  }
});

Then('there should be {int} items in the list', async (count: number) => {
  await expect(todo.todoItems).toHaveCount(count);
});

Given('I have three todos', async () => {
  await todo.goto();
  await todo.add('buy some cheese');
  await todo.add('feed the cat');
  await todo.add('book a doctors appointment');
});

When('I add {string}', async (text: string) => {
  await todo.add(text);
});

Then('{string} should be the last item in the list', async (text: string) => {
  const last = todo.todoItems.last();
  await expect(last.locator('label')).toHaveText(text);
});
