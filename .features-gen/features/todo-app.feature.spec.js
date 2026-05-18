// Generated from: features\todo-app.feature
import { test } from "../../steps/fixtures.ts";

test.describe('Todo App', () => {

  test.beforeEach('Background', async ({ Given, todoApp }, testInfo) => { if (testInfo.error) return;
    await Given('I navigate to the TodoMVC app', null, { todoApp }); 
  });
  
  test.describe('New Todo', () => {

    test('should allow me to add todo items', async ({ When, Then, And, todoApp }) => { 
      await When('I add a todo item "buy some cheese"', null, { todoApp }); 
      await And('I add a todo item "feed the cat"', null, { todoApp }); 
      await Then('the list should have exactly 2 items', null, { todoApp }); 
      await And('the list should contain "buy some cheese" and "feed the cat"', null, { todoApp }); 
      await And('local storage should have 2 todos', null, { todoApp }); 
    });

    test('should clear text input field when an item is added', async ({ When, Then, And, todoApp }) => { 
      await When('I add a todo item "buy some cheese"', null, { todoApp }); 
      await Then('the text input field should be empty', null, { todoApp }); 
      await And('local storage should have 1 todos', null, { todoApp }); 
    });

    test('should append new items to the bottom of the list', async ({ When, Then, And, page, todoApp }) => { 
      await When('I create the default todos', null, { todoApp }); 
      await Then('the todo count should say "3 items left"', null, { page, todoApp }); 
      await And('the list should contain exactly the default todos', null, { todoApp }); 
      await And('local storage should have 3 todos', null, { todoApp }); 
    });

  });

  test.describe('Mark all as completed', () => {

    test('should allow me to mark all items as completed', async ({ Given, When, Then, And, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await When('I check the "Mark all as complete" checkbox', null, { todoApp }); 
      await Then('all items should have the "completed" class', null, { todoApp }); 
      await And('local storage should have 3 completed todos', null, { todoApp }); 
    });

    test('should allow me to clear the complete state of all items', async ({ Given, When, Then, And, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await When('I check the "Mark all as complete" checkbox', null, { todoApp }); 
      await And('I uncheck the "Mark all as complete" checkbox', null, { todoApp }); 
      await Then('no items should have the "completed" class', null, { todoApp }); 
    });

    test('complete all checkbox should update state when items are completed / cleared', async ({ Given, When, Then, And, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await When('I check the "Mark all as complete" checkbox', null, { todoApp }); 
      await Then('the "Mark all as complete" checkbox should be checked', null, { todoApp }); 
      await And('local storage should have 3 completed todos', null, { todoApp }); 
      await When('I uncheck the first todo item', null, { todoApp }); 
      await Then('the "Mark all as complete" checkbox should not be checked', null, { todoApp }); 
      await When('I check the first todo item', null, { todoApp }); 
      await Then('local storage should have 3 completed todos', null, { todoApp }); 
      await And('the "Mark all as complete" checkbox should be checked', null, { todoApp }); 
    });

  });

  test.describe('Item', () => {

    test('should allow me to mark items as complete', async ({ When, Then, And, todoApp }) => { 
      await When('I add a todo item "buy some cheese"', null, { todoApp }); 
      await And('I add a todo item "feed the cat"', null, { todoApp }); 
      await And('I check the first todo item', null, { todoApp }); 
      await Then('the first todo item should have the "completed" class', null, { todoApp }); 
      await And('the second todo item should not have the "completed" class', null, { todoApp }); 
      await When('I check the second todo item', null, { todoApp }); 
      await Then('the first todo item should have the "completed" class', null, { todoApp }); 
      await And('the second todo item should have the "completed" class', null, { todoApp }); 
    });

    test('should allow me to un-mark items as complete', async ({ When, Then, And, todoApp }) => { 
      await When('I add a todo item "buy some cheese"', null, { todoApp }); 
      await And('I add a todo item "feed the cat"', null, { todoApp }); 
      await And('I check the first todo item', null, { todoApp }); 
      await Then('the first todo item should have the "completed" class', null, { todoApp }); 
      await And('the second todo item should not have the "completed" class', null, { todoApp }); 
      await And('local storage should have 1 completed todos', null, { todoApp }); 
      await When('I uncheck the first todo item', null, { todoApp }); 
      await Then('the first todo item should not have the "completed" class', null, { todoApp }); 
      await And('the second todo item should not have the "completed" class', null, { todoApp }); 
      await And('local storage should have 0 completed todos', null, { todoApp }); 
    });

    test('should allow me to edit an item', async ({ Given, When, Then, And, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await When('I double click the second todo item', null, { todoApp }); 
      await Then('the edit input should have the value "feed the cat"', null, { todoApp }); 
      await When('I edit the second todo item to be "buy some sausages" and press Enter', null, { todoApp }); 
      await Then('the list should contain exactly "buy some cheese", "buy some sausages", "book a doctors appointment"', null, { todoApp }); 
      await And('local storage should contain "buy some sausages"', null, { todoApp }); 
    });

  });

  test.describe('Editing', () => {

    test('should hide other controls when editing', async ({ Given, When, Then, And, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await When('I double click the second todo item', null, { todoApp }); 
      await Then('the checkbox of the second todo item should not be visible', null, { todoApp }); 
      await And('the label of the second todo item should not be visible', null, { todoApp }); 
      await And('local storage should have 3 todos', null, { todoApp }); 
    });

    test('should save edits on blur', async ({ Given, When, Then, And, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await When('I double click the second todo item', null, { todoApp }); 
      await And('I edit the second todo item to be "buy some sausages" and trigger blur', null, { todoApp }); 
      await Then('the list should contain exactly "buy some cheese", "buy some sausages", "book a doctors appointment"', null, { todoApp }); 
      await And('local storage should contain "buy some sausages"', null, { todoApp }); 
    });

    test('should trim entered text', async ({ Given, When, Then, And, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await When('I double click the second todo item', null, { todoApp }); 
      await And('I edit the second todo item to be "    buy some sausages    " and press Enter', null, { todoApp }); 
      await Then('the list should contain exactly "buy some cheese", "buy some sausages", "book a doctors appointment"', null, { todoApp }); 
      await And('local storage should contain "buy some sausages"', null, { todoApp }); 
    });

    test('should remove the item if an empty text string was entered', async ({ Given, When, Then, And, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await When('I double click the second todo item', null, { todoApp }); 
      await And('I edit the second todo item to be "" and press Enter', null, { todoApp }); 
      await Then('the list should contain exactly "buy some cheese", "book a doctors appointment"', null, { todoApp }); 
    });

    test('should cancel edits on escape', async ({ Given, When, Then, And, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await When('I double click the second todo item', null, { todoApp }); 
      await And('I edit the second todo item to be "buy some sausages" and press Escape', null, { todoApp }); 
      await Then('the list should contain exactly the default todos', null, { todoApp }); 
    });

  });

  test.describe('Counter', () => {

    test('should display the current number of todo items', async ({ When, Then, And, todoApp }) => { 
      await When('I add a todo item "buy some cheese"', null, { todoApp }); 
      await Then('the todo count should contain "1"', null, { todoApp }); 
      await When('I add a todo item "feed the cat"', null, { todoApp }); 
      await Then('the todo count should contain "2"', null, { todoApp }); 
      await And('local storage should have 2 todos', null, { todoApp }); 
    });

  });

  test.describe('Clear completed button', () => {

    test('should display the correct text', async ({ Given, When, Then, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await When('I check the toggle for the first item', null, { todoApp }); 
      await Then('the "Clear completed" button should be visible', null, { todoApp }); 
    });

    test('should remove completed items when clicked', async ({ Given, When, Then, And, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await When('I check the second todo item', null, { todoApp }); 
      await And('I click the "Clear completed" button', null, { todoApp }); 
      await Then('the list should have exactly 2 items', null, { todoApp }); 
      await And('the list should contain exactly "buy some cheese", "book a doctors appointment"', null, { todoApp }); 
    });

    test('should be hidden when there are no items that are completed', async ({ Given, When, Then, And, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await When('I check the toggle for the first item', null, { todoApp }); 
      await And('I click the "Clear completed" button', null, { todoApp }); 
      await Then('the "Clear completed" button should be hidden', null, { todoApp }); 
    });

  });

  test.describe('Persistence', () => {

    test('should persist its data', async ({ When, Then, And, page, todoApp }) => { 
      await When('I add a todo item "buy some cheese"', null, { todoApp }); 
      await And('I add a todo item "feed the cat"', null, { todoApp }); 
      await And('I check the first todo item', null, { todoApp }); 
      await Then('the list should contain exactly "buy some cheese", "feed the cat"', null, { todoApp }); 
      await And('the first todo item checkbox should be checked', null, { todoApp }); 
      await And('the first item has "completed" class and second has not', null, { todoApp }); 
      await And('local storage should have 1 completed todos', null, { todoApp }); 
      await When('I reload the page', null, { page }); 
      await Then('the list should contain exactly "buy some cheese", "feed the cat"', null, { todoApp }); 
      await And('the first todo item checkbox should be checked', null, { todoApp }); 
      await And('the first item has "completed" class and second has not', null, { todoApp }); 
    });

  });

  test.describe('Routing', () => {

    test('should allow me to display active items', async ({ Given, When, Then, And, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await And('local storage should contain "buy some cheese"', null, { todoApp }); 
      await When('I check the second todo item', null, { todoApp }); 
      await And('local storage should have 1 completed todos', null, { todoApp }); 
      await And('I click the "Active" link', null, { todoApp }); 
      await Then('the list should have exactly 2 items', null, { todoApp }); 
      await And('the list should contain exactly "buy some cheese", "book a doctors appointment"', null, { todoApp }); 
    });

    test('should respect the back button', async ({ Given, When, Then, And, page, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await And('local storage should contain "buy some cheese"', null, { todoApp }); 
      await When('I check the second todo item', null, { todoApp }); 
      await And('local storage should have 1 completed todos', null, { todoApp }); 
      await And('I click the "All" link', null, { todoApp }); 
      await Then('the list should have exactly 3 items', null, { todoApp }); 
      await When('I click the "Active" link', null, { todoApp }); 
      await And('I click the "Completed" link', null, { todoApp }); 
      await Then('the list should have exactly 1 items', null, { todoApp }); 
      await When('I go back', null, { page }); 
      await Then('the list should have exactly 2 items', null, { todoApp }); 
      await When('I go back', null, { page }); 
      await Then('the list should have exactly 3 items', null, { todoApp }); 
    });

    test('should allow me to display completed items', async ({ Given, When, Then, And, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await And('local storage should contain "buy some cheese"', null, { todoApp }); 
      await When('I check the second todo item', null, { todoApp }); 
      await And('local storage should have 1 completed todos', null, { todoApp }); 
      await And('I click the "Completed" link', null, { todoApp }); 
      await Then('the list should have exactly 1 items', null, { todoApp }); 
    });

    test('should allow me to display all items', async ({ Given, When, Then, And, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await And('local storage should contain "buy some cheese"', null, { todoApp }); 
      await When('I check the second todo item', null, { todoApp }); 
      await And('local storage should have 1 completed todos', null, { todoApp }); 
      await And('I click the "Active" link', null, { todoApp }); 
      await And('I click the "Completed" link', null, { todoApp }); 
      await And('I click the "All" link', null, { todoApp }); 
      await Then('the list should have exactly 3 items', null, { todoApp }); 
    });

    test('should highlight the currently applied filter', async ({ Given, When, Then, And, todoApp }) => { 
      await Given('I create the default todos', null, { todoApp }); 
      await And('local storage should contain "buy some cheese"', null, { todoApp }); 
      await Then('the "All" link should have the "selected" class', null, { todoApp }); 
      await When('I click the "Active" link', null, { todoApp }); 
      await Then('the "Active" link should have the "selected" class', null, { todoApp }); 
      await When('I click the "Completed" link', null, { todoApp }); 
      await Then('the "Completed" link should have the "selected" class', null, { todoApp }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\todo-app.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":12,"pickleLine":6,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"When I add a todo item \"buy some cheese\"","stepMatchArguments":[{"group":{"start":18,"value":"\"buy some cheese\"","children":[{"start":19,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"And I add a todo item \"feed the cat\"","stepMatchArguments":[{"group":{"start":18,"value":"\"feed the cat\"","children":[{"start":19,"value":"feed the cat","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then the list should have exactly 2 items","stepMatchArguments":[{"group":{"start":29,"value":"2","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":16,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"And the list should contain \"buy some cheese\" and \"feed the cat\"","stepMatchArguments":[{"group":{"start":24,"value":"\"buy some cheese\"","children":[{"start":25,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":46,"value":"\"feed the cat\"","children":[{"start":47,"value":"feed the cat","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"And local storage should have 2 todos","stepMatchArguments":[{"group":{"start":26,"value":"2","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":20,"pickleLine":13,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When I add a todo item \"buy some cheese\"","stepMatchArguments":[{"group":{"start":18,"value":"\"buy some cheese\"","children":[{"start":19,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then the text input field should be empty","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"And local storage should have 1 todos","stepMatchArguments":[{"group":{"start":26,"value":"1","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":26,"pickleLine":18,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"When I create the default todos","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then the todo count should say \"3 items left\"","stepMatchArguments":[{"group":{"start":26,"value":"\"3 items left\"","children":[{"start":27,"value":"3 items left","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"And the list should contain exactly the default todos","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"And local storage should have 3 todos","stepMatchArguments":[{"group":{"start":26,"value":"3","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":37,"pickleLine":25,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":26,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"When I check the \"Mark all as complete\" checkbox","stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then all items should have the \"completed\" class","stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"And local storage should have 3 completed todos","stepMatchArguments":[{"group":{"start":26,"value":"3","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":44,"pickleLine":31,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":32,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":33,"keywordType":"Action","textWithKeyword":"When I check the \"Mark all as complete\" checkbox","stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":34,"keywordType":"Action","textWithKeyword":"And I uncheck the \"Mark all as complete\" checkbox","stepMatchArguments":[]},{"pwStepLine":48,"gherkinStepLine":35,"keywordType":"Outcome","textWithKeyword":"Then no items should have the \"completed\" class","stepMatchArguments":[]}]},
  {"pwTestLine":51,"pickleLine":37,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":52,"gherkinStepLine":38,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":39,"keywordType":"Action","textWithKeyword":"When I check the \"Mark all as complete\" checkbox","stepMatchArguments":[]},{"pwStepLine":54,"gherkinStepLine":40,"keywordType":"Outcome","textWithKeyword":"Then the \"Mark all as complete\" checkbox should be checked","stepMatchArguments":[]},{"pwStepLine":55,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"And local storage should have 3 completed todos","stepMatchArguments":[{"group":{"start":26,"value":"3","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":56,"gherkinStepLine":42,"keywordType":"Action","textWithKeyword":"When I uncheck the first todo item","stepMatchArguments":[]},{"pwStepLine":57,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"Then the \"Mark all as complete\" checkbox should not be checked","stepMatchArguments":[]},{"pwStepLine":58,"gherkinStepLine":44,"keywordType":"Action","textWithKeyword":"When I check the first todo item","stepMatchArguments":[]},{"pwStepLine":59,"gherkinStepLine":45,"keywordType":"Outcome","textWithKeyword":"Then local storage should have 3 completed todos","stepMatchArguments":[{"group":{"start":26,"value":"3","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":60,"gherkinStepLine":46,"keywordType":"Outcome","textWithKeyword":"And the \"Mark all as complete\" checkbox should be checked","stepMatchArguments":[]}]},
  {"pwTestLine":67,"pickleLine":49,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":68,"gherkinStepLine":50,"keywordType":"Action","textWithKeyword":"When I add a todo item \"buy some cheese\"","stepMatchArguments":[{"group":{"start":18,"value":"\"buy some cheese\"","children":[{"start":19,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":69,"gherkinStepLine":51,"keywordType":"Action","textWithKeyword":"And I add a todo item \"feed the cat\"","stepMatchArguments":[{"group":{"start":18,"value":"\"feed the cat\"","children":[{"start":19,"value":"feed the cat","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":70,"gherkinStepLine":52,"keywordType":"Action","textWithKeyword":"And I check the first todo item","stepMatchArguments":[]},{"pwStepLine":71,"gherkinStepLine":53,"keywordType":"Outcome","textWithKeyword":"Then the first todo item should have the \"completed\" class","stepMatchArguments":[]},{"pwStepLine":72,"gherkinStepLine":54,"keywordType":"Outcome","textWithKeyword":"And the second todo item should not have the \"completed\" class","stepMatchArguments":[]},{"pwStepLine":73,"gherkinStepLine":55,"keywordType":"Action","textWithKeyword":"When I check the second todo item","stepMatchArguments":[]},{"pwStepLine":74,"gherkinStepLine":56,"keywordType":"Outcome","textWithKeyword":"Then the first todo item should have the \"completed\" class","stepMatchArguments":[]},{"pwStepLine":75,"gherkinStepLine":57,"keywordType":"Outcome","textWithKeyword":"And the second todo item should have the \"completed\" class","stepMatchArguments":[]}]},
  {"pwTestLine":78,"pickleLine":59,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":79,"gherkinStepLine":60,"keywordType":"Action","textWithKeyword":"When I add a todo item \"buy some cheese\"","stepMatchArguments":[{"group":{"start":18,"value":"\"buy some cheese\"","children":[{"start":19,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":80,"gherkinStepLine":61,"keywordType":"Action","textWithKeyword":"And I add a todo item \"feed the cat\"","stepMatchArguments":[{"group":{"start":18,"value":"\"feed the cat\"","children":[{"start":19,"value":"feed the cat","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":81,"gherkinStepLine":62,"keywordType":"Action","textWithKeyword":"And I check the first todo item","stepMatchArguments":[]},{"pwStepLine":82,"gherkinStepLine":63,"keywordType":"Outcome","textWithKeyword":"Then the first todo item should have the \"completed\" class","stepMatchArguments":[]},{"pwStepLine":83,"gherkinStepLine":64,"keywordType":"Outcome","textWithKeyword":"And the second todo item should not have the \"completed\" class","stepMatchArguments":[]},{"pwStepLine":84,"gherkinStepLine":65,"keywordType":"Outcome","textWithKeyword":"And local storage should have 1 completed todos","stepMatchArguments":[{"group":{"start":26,"value":"1","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":85,"gherkinStepLine":66,"keywordType":"Action","textWithKeyword":"When I uncheck the first todo item","stepMatchArguments":[]},{"pwStepLine":86,"gherkinStepLine":67,"keywordType":"Outcome","textWithKeyword":"Then the first todo item should not have the \"completed\" class","stepMatchArguments":[]},{"pwStepLine":87,"gherkinStepLine":68,"keywordType":"Outcome","textWithKeyword":"And the second todo item should not have the \"completed\" class","stepMatchArguments":[]},{"pwStepLine":88,"gherkinStepLine":69,"keywordType":"Outcome","textWithKeyword":"And local storage should have 0 completed todos","stepMatchArguments":[{"group":{"start":26,"value":"0","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":91,"pickleLine":71,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":92,"gherkinStepLine":72,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":93,"gherkinStepLine":73,"keywordType":"Action","textWithKeyword":"When I double click the second todo item","stepMatchArguments":[]},{"pwStepLine":94,"gherkinStepLine":74,"keywordType":"Outcome","textWithKeyword":"Then the edit input should have the value \"feed the cat\"","stepMatchArguments":[{"group":{"start":37,"value":"\"feed the cat\"","children":[{"start":38,"value":"feed the cat","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":95,"gherkinStepLine":75,"keywordType":"Action","textWithKeyword":"When I edit the second todo item to be \"buy some sausages\" and press Enter","stepMatchArguments":[{"group":{"start":34,"value":"\"buy some sausages\"","children":[{"start":35,"value":"buy some sausages","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":96,"gherkinStepLine":76,"keywordType":"Outcome","textWithKeyword":"Then the list should contain exactly \"buy some cheese\", \"buy some sausages\", \"book a doctors appointment\"","stepMatchArguments":[{"group":{"start":32,"value":"\"buy some cheese\"","children":[{"start":33,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":51,"value":"\"buy some sausages\"","children":[{"start":52,"value":"buy some sausages","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":72,"value":"\"book a doctors appointment\"","children":[{"start":73,"value":"book a doctors appointment","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":97,"gherkinStepLine":77,"keywordType":"Outcome","textWithKeyword":"And local storage should contain \"buy some sausages\"","stepMatchArguments":[{"group":{"start":29,"value":"\"buy some sausages\"","children":[{"start":30,"value":"buy some sausages","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":104,"pickleLine":80,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":105,"gherkinStepLine":81,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":106,"gherkinStepLine":82,"keywordType":"Action","textWithKeyword":"When I double click the second todo item","stepMatchArguments":[]},{"pwStepLine":107,"gherkinStepLine":83,"keywordType":"Outcome","textWithKeyword":"Then the checkbox of the second todo item should not be visible","stepMatchArguments":[]},{"pwStepLine":108,"gherkinStepLine":84,"keywordType":"Outcome","textWithKeyword":"And the label of the second todo item should not be visible","stepMatchArguments":[]},{"pwStepLine":109,"gherkinStepLine":85,"keywordType":"Outcome","textWithKeyword":"And local storage should have 3 todos","stepMatchArguments":[{"group":{"start":26,"value":"3","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":112,"pickleLine":87,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":113,"gherkinStepLine":88,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":114,"gherkinStepLine":89,"keywordType":"Action","textWithKeyword":"When I double click the second todo item","stepMatchArguments":[]},{"pwStepLine":115,"gherkinStepLine":90,"keywordType":"Action","textWithKeyword":"And I edit the second todo item to be \"buy some sausages\" and trigger blur","stepMatchArguments":[{"group":{"start":34,"value":"\"buy some sausages\"","children":[{"start":35,"value":"buy some sausages","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":116,"gherkinStepLine":91,"keywordType":"Outcome","textWithKeyword":"Then the list should contain exactly \"buy some cheese\", \"buy some sausages\", \"book a doctors appointment\"","stepMatchArguments":[{"group":{"start":32,"value":"\"buy some cheese\"","children":[{"start":33,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":51,"value":"\"buy some sausages\"","children":[{"start":52,"value":"buy some sausages","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":72,"value":"\"book a doctors appointment\"","children":[{"start":73,"value":"book a doctors appointment","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":117,"gherkinStepLine":92,"keywordType":"Outcome","textWithKeyword":"And local storage should contain \"buy some sausages\"","stepMatchArguments":[{"group":{"start":29,"value":"\"buy some sausages\"","children":[{"start":30,"value":"buy some sausages","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":120,"pickleLine":94,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":121,"gherkinStepLine":95,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":122,"gherkinStepLine":96,"keywordType":"Action","textWithKeyword":"When I double click the second todo item","stepMatchArguments":[]},{"pwStepLine":123,"gherkinStepLine":97,"keywordType":"Action","textWithKeyword":"And I edit the second todo item to be \"    buy some sausages    \" and press Enter","stepMatchArguments":[{"group":{"start":34,"value":"\"    buy some sausages    \"","children":[{"start":35,"value":"    buy some sausages    ","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":124,"gherkinStepLine":98,"keywordType":"Outcome","textWithKeyword":"Then the list should contain exactly \"buy some cheese\", \"buy some sausages\", \"book a doctors appointment\"","stepMatchArguments":[{"group":{"start":32,"value":"\"buy some cheese\"","children":[{"start":33,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":51,"value":"\"buy some sausages\"","children":[{"start":52,"value":"buy some sausages","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":72,"value":"\"book a doctors appointment\"","children":[{"start":73,"value":"book a doctors appointment","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":125,"gherkinStepLine":99,"keywordType":"Outcome","textWithKeyword":"And local storage should contain \"buy some sausages\"","stepMatchArguments":[{"group":{"start":29,"value":"\"buy some sausages\"","children":[{"start":30,"value":"buy some sausages","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":128,"pickleLine":101,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":129,"gherkinStepLine":102,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":130,"gherkinStepLine":103,"keywordType":"Action","textWithKeyword":"When I double click the second todo item","stepMatchArguments":[]},{"pwStepLine":131,"gherkinStepLine":104,"keywordType":"Action","textWithKeyword":"And I edit the second todo item to be \"\" and press Enter","stepMatchArguments":[{"group":{"start":34,"value":"\"\"","children":[{"start":35,"value":"","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":132,"gherkinStepLine":105,"keywordType":"Outcome","textWithKeyword":"Then the list should contain exactly \"buy some cheese\", \"book a doctors appointment\"","stepMatchArguments":[{"group":{"start":32,"value":"\"buy some cheese\"","children":[{"start":33,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":51,"value":"\"book a doctors appointment\"","children":[{"start":52,"value":"book a doctors appointment","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":135,"pickleLine":107,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":136,"gherkinStepLine":108,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":137,"gherkinStepLine":109,"keywordType":"Action","textWithKeyword":"When I double click the second todo item","stepMatchArguments":[]},{"pwStepLine":138,"gherkinStepLine":110,"keywordType":"Action","textWithKeyword":"And I edit the second todo item to be \"buy some sausages\" and press Escape","stepMatchArguments":[{"group":{"start":34,"value":"\"buy some sausages\"","children":[{"start":35,"value":"buy some sausages","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":139,"gherkinStepLine":111,"keywordType":"Outcome","textWithKeyword":"Then the list should contain exactly the default todos","stepMatchArguments":[]}]},
  {"pwTestLine":146,"pickleLine":114,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":147,"gherkinStepLine":115,"keywordType":"Action","textWithKeyword":"When I add a todo item \"buy some cheese\"","stepMatchArguments":[{"group":{"start":18,"value":"\"buy some cheese\"","children":[{"start":19,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":148,"gherkinStepLine":116,"keywordType":"Outcome","textWithKeyword":"Then the todo count should contain \"1\"","stepMatchArguments":[{"group":{"start":30,"value":"\"1\"","children":[{"start":31,"value":"1","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":149,"gherkinStepLine":117,"keywordType":"Action","textWithKeyword":"When I add a todo item \"feed the cat\"","stepMatchArguments":[{"group":{"start":18,"value":"\"feed the cat\"","children":[{"start":19,"value":"feed the cat","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":150,"gherkinStepLine":118,"keywordType":"Outcome","textWithKeyword":"Then the todo count should contain \"2\"","stepMatchArguments":[{"group":{"start":30,"value":"\"2\"","children":[{"start":31,"value":"2","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":151,"gherkinStepLine":119,"keywordType":"Outcome","textWithKeyword":"And local storage should have 2 todos","stepMatchArguments":[{"group":{"start":26,"value":"2","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":158,"pickleLine":122,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":159,"gherkinStepLine":123,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":160,"gherkinStepLine":124,"keywordType":"Action","textWithKeyword":"When I check the toggle for the first item","stepMatchArguments":[]},{"pwStepLine":161,"gherkinStepLine":125,"keywordType":"Outcome","textWithKeyword":"Then the \"Clear completed\" button should be visible","stepMatchArguments":[]}]},
  {"pwTestLine":164,"pickleLine":127,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":165,"gherkinStepLine":128,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":166,"gherkinStepLine":129,"keywordType":"Action","textWithKeyword":"When I check the second todo item","stepMatchArguments":[]},{"pwStepLine":167,"gherkinStepLine":130,"keywordType":"Action","textWithKeyword":"And I click the \"Clear completed\" button","stepMatchArguments":[]},{"pwStepLine":168,"gherkinStepLine":131,"keywordType":"Outcome","textWithKeyword":"Then the list should have exactly 2 items","stepMatchArguments":[{"group":{"start":29,"value":"2","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":169,"gherkinStepLine":132,"keywordType":"Outcome","textWithKeyword":"And the list should contain exactly \"buy some cheese\", \"book a doctors appointment\"","stepMatchArguments":[{"group":{"start":32,"value":"\"buy some cheese\"","children":[{"start":33,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":51,"value":"\"book a doctors appointment\"","children":[{"start":52,"value":"book a doctors appointment","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":172,"pickleLine":134,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":173,"gherkinStepLine":135,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":174,"gherkinStepLine":136,"keywordType":"Action","textWithKeyword":"When I check the toggle for the first item","stepMatchArguments":[]},{"pwStepLine":175,"gherkinStepLine":137,"keywordType":"Action","textWithKeyword":"And I click the \"Clear completed\" button","stepMatchArguments":[]},{"pwStepLine":176,"gherkinStepLine":138,"keywordType":"Outcome","textWithKeyword":"Then the \"Clear completed\" button should be hidden","stepMatchArguments":[]}]},
  {"pwTestLine":183,"pickleLine":141,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":184,"gherkinStepLine":142,"keywordType":"Action","textWithKeyword":"When I add a todo item \"buy some cheese\"","stepMatchArguments":[{"group":{"start":18,"value":"\"buy some cheese\"","children":[{"start":19,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":185,"gherkinStepLine":143,"keywordType":"Action","textWithKeyword":"And I add a todo item \"feed the cat\"","stepMatchArguments":[{"group":{"start":18,"value":"\"feed the cat\"","children":[{"start":19,"value":"feed the cat","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":186,"gherkinStepLine":144,"keywordType":"Action","textWithKeyword":"And I check the first todo item","stepMatchArguments":[]},{"pwStepLine":187,"gherkinStepLine":145,"keywordType":"Outcome","textWithKeyword":"Then the list should contain exactly \"buy some cheese\", \"feed the cat\"","stepMatchArguments":[{"group":{"start":32,"value":"\"buy some cheese\"","children":[{"start":33,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":51,"value":"\"feed the cat\"","children":[{"start":52,"value":"feed the cat","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":188,"gherkinStepLine":146,"keywordType":"Outcome","textWithKeyword":"And the first todo item checkbox should be checked","stepMatchArguments":[]},{"pwStepLine":189,"gherkinStepLine":147,"keywordType":"Outcome","textWithKeyword":"And the first item has \"completed\" class and second has not","stepMatchArguments":[]},{"pwStepLine":190,"gherkinStepLine":148,"keywordType":"Outcome","textWithKeyword":"And local storage should have 1 completed todos","stepMatchArguments":[{"group":{"start":26,"value":"1","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":191,"gherkinStepLine":149,"keywordType":"Action","textWithKeyword":"When I reload the page","stepMatchArguments":[]},{"pwStepLine":192,"gherkinStepLine":150,"keywordType":"Outcome","textWithKeyword":"Then the list should contain exactly \"buy some cheese\", \"feed the cat\"","stepMatchArguments":[{"group":{"start":32,"value":"\"buy some cheese\"","children":[{"start":33,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":51,"value":"\"feed the cat\"","children":[{"start":52,"value":"feed the cat","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":193,"gherkinStepLine":151,"keywordType":"Outcome","textWithKeyword":"And the first todo item checkbox should be checked","stepMatchArguments":[]},{"pwStepLine":194,"gherkinStepLine":152,"keywordType":"Outcome","textWithKeyword":"And the first item has \"completed\" class and second has not","stepMatchArguments":[]}]},
  {"pwTestLine":201,"pickleLine":155,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":202,"gherkinStepLine":156,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":203,"gherkinStepLine":157,"keywordType":"Context","textWithKeyword":"And local storage should contain \"buy some cheese\"","stepMatchArguments":[{"group":{"start":29,"value":"\"buy some cheese\"","children":[{"start":30,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":204,"gherkinStepLine":158,"keywordType":"Action","textWithKeyword":"When I check the second todo item","stepMatchArguments":[]},{"pwStepLine":205,"gherkinStepLine":159,"keywordType":"Action","textWithKeyword":"And local storage should have 1 completed todos","stepMatchArguments":[{"group":{"start":26,"value":"1","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":206,"gherkinStepLine":160,"keywordType":"Action","textWithKeyword":"And I click the \"Active\" link","stepMatchArguments":[]},{"pwStepLine":207,"gherkinStepLine":161,"keywordType":"Outcome","textWithKeyword":"Then the list should have exactly 2 items","stepMatchArguments":[{"group":{"start":29,"value":"2","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":208,"gherkinStepLine":162,"keywordType":"Outcome","textWithKeyword":"And the list should contain exactly \"buy some cheese\", \"book a doctors appointment\"","stepMatchArguments":[{"group":{"start":32,"value":"\"buy some cheese\"","children":[{"start":33,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":51,"value":"\"book a doctors appointment\"","children":[{"start":52,"value":"book a doctors appointment","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":211,"pickleLine":164,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":212,"gherkinStepLine":165,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":213,"gherkinStepLine":166,"keywordType":"Context","textWithKeyword":"And local storage should contain \"buy some cheese\"","stepMatchArguments":[{"group":{"start":29,"value":"\"buy some cheese\"","children":[{"start":30,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":214,"gherkinStepLine":167,"keywordType":"Action","textWithKeyword":"When I check the second todo item","stepMatchArguments":[]},{"pwStepLine":215,"gherkinStepLine":168,"keywordType":"Action","textWithKeyword":"And local storage should have 1 completed todos","stepMatchArguments":[{"group":{"start":26,"value":"1","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":216,"gherkinStepLine":169,"keywordType":"Action","textWithKeyword":"And I click the \"All\" link","stepMatchArguments":[]},{"pwStepLine":217,"gherkinStepLine":170,"keywordType":"Outcome","textWithKeyword":"Then the list should have exactly 3 items","stepMatchArguments":[{"group":{"start":29,"value":"3","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":218,"gherkinStepLine":171,"keywordType":"Action","textWithKeyword":"When I click the \"Active\" link","stepMatchArguments":[]},{"pwStepLine":219,"gherkinStepLine":172,"keywordType":"Action","textWithKeyword":"And I click the \"Completed\" link","stepMatchArguments":[]},{"pwStepLine":220,"gherkinStepLine":173,"keywordType":"Outcome","textWithKeyword":"Then the list should have exactly 1 items","stepMatchArguments":[{"group":{"start":29,"value":"1","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":221,"gherkinStepLine":174,"keywordType":"Action","textWithKeyword":"When I go back","stepMatchArguments":[]},{"pwStepLine":222,"gherkinStepLine":175,"keywordType":"Outcome","textWithKeyword":"Then the list should have exactly 2 items","stepMatchArguments":[{"group":{"start":29,"value":"2","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":223,"gherkinStepLine":176,"keywordType":"Action","textWithKeyword":"When I go back","stepMatchArguments":[]},{"pwStepLine":224,"gherkinStepLine":177,"keywordType":"Outcome","textWithKeyword":"Then the list should have exactly 3 items","stepMatchArguments":[{"group":{"start":29,"value":"3","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":227,"pickleLine":179,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":228,"gherkinStepLine":180,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":229,"gherkinStepLine":181,"keywordType":"Context","textWithKeyword":"And local storage should contain \"buy some cheese\"","stepMatchArguments":[{"group":{"start":29,"value":"\"buy some cheese\"","children":[{"start":30,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":230,"gherkinStepLine":182,"keywordType":"Action","textWithKeyword":"When I check the second todo item","stepMatchArguments":[]},{"pwStepLine":231,"gherkinStepLine":183,"keywordType":"Action","textWithKeyword":"And local storage should have 1 completed todos","stepMatchArguments":[{"group":{"start":26,"value":"1","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":232,"gherkinStepLine":184,"keywordType":"Action","textWithKeyword":"And I click the \"Completed\" link","stepMatchArguments":[]},{"pwStepLine":233,"gherkinStepLine":185,"keywordType":"Outcome","textWithKeyword":"Then the list should have exactly 1 items","stepMatchArguments":[{"group":{"start":29,"value":"1","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":236,"pickleLine":187,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":237,"gherkinStepLine":188,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":238,"gherkinStepLine":189,"keywordType":"Context","textWithKeyword":"And local storage should contain \"buy some cheese\"","stepMatchArguments":[{"group":{"start":29,"value":"\"buy some cheese\"","children":[{"start":30,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":239,"gherkinStepLine":190,"keywordType":"Action","textWithKeyword":"When I check the second todo item","stepMatchArguments":[]},{"pwStepLine":240,"gherkinStepLine":191,"keywordType":"Action","textWithKeyword":"And local storage should have 1 completed todos","stepMatchArguments":[{"group":{"start":26,"value":"1","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":241,"gherkinStepLine":192,"keywordType":"Action","textWithKeyword":"And I click the \"Active\" link","stepMatchArguments":[]},{"pwStepLine":242,"gherkinStepLine":193,"keywordType":"Action","textWithKeyword":"And I click the \"Completed\" link","stepMatchArguments":[]},{"pwStepLine":243,"gherkinStepLine":194,"keywordType":"Action","textWithKeyword":"And I click the \"All\" link","stepMatchArguments":[]},{"pwStepLine":244,"gherkinStepLine":195,"keywordType":"Outcome","textWithKeyword":"Then the list should have exactly 3 items","stepMatchArguments":[{"group":{"start":29,"value":"3","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":247,"pickleLine":197,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to the TodoMVC app","isBg":true,"stepMatchArguments":[]},{"pwStepLine":248,"gherkinStepLine":198,"keywordType":"Context","textWithKeyword":"Given I create the default todos","stepMatchArguments":[]},{"pwStepLine":249,"gherkinStepLine":199,"keywordType":"Context","textWithKeyword":"And local storage should contain \"buy some cheese\"","stepMatchArguments":[{"group":{"start":29,"value":"\"buy some cheese\"","children":[{"start":30,"value":"buy some cheese","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":250,"gherkinStepLine":200,"keywordType":"Outcome","textWithKeyword":"Then the \"All\" link should have the \"selected\" class","stepMatchArguments":[]},{"pwStepLine":251,"gherkinStepLine":201,"keywordType":"Action","textWithKeyword":"When I click the \"Active\" link","stepMatchArguments":[]},{"pwStepLine":252,"gherkinStepLine":202,"keywordType":"Outcome","textWithKeyword":"Then the \"Active\" link should have the \"selected\" class","stepMatchArguments":[]},{"pwStepLine":253,"gherkinStepLine":203,"keywordType":"Action","textWithKeyword":"When I click the \"Completed\" link","stepMatchArguments":[]},{"pwStepLine":254,"gherkinStepLine":204,"keywordType":"Outcome","textWithKeyword":"Then the \"Completed\" link should have the \"selected\" class","stepMatchArguments":[]}]},
]; // bdd-data-end