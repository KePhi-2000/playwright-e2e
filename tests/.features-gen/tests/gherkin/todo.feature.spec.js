// Generated from: tests\gherkin\todo.feature
import { test } from "../../../../fixtures/fixturesList.ts";

test.describe('Todo list', () => {

  test('add three todos', async ({ Given, When, Then, todo }) => { 
    await Given('I am on the todo page', null, { todo }); 
    await When('I add the following todos:', {"dataTable":{"rows":[{"cells":[{"value":"buy some cheese"}]},{"cells":[{"value":"feed the cat"}]},{"cells":[{"value":"book a doctors appointment"}]}]}}, { todo }); 
    await Then('there should be 3 items in the list', null, { todo }); 
  });

  test('new todo appears at bottom', async ({ Given, When, Then, todo }) => { 
    await Given('I have three todos', null, { todo }); 
    await When('I add "walk the dog"', null, { todo }); 
    await Then('"walk the dog" should be the last item in the list', null, { todo }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\gherkin\\todo.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":6,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given I am on the todo page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When I add the following todos:","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then there should be 3 items in the list","stepMatchArguments":[{"group":{"start":16,"value":"3","children":[]},"parameterTypeName":"int"}]}]},
  {"pwTestLine":12,"pickleLine":14,"tags":[],"steps":[{"pwStepLine":13,"gherkinStepLine":15,"keywordType":"Context","textWithKeyword":"Given I have three todos","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"When I add \"walk the dog\"","stepMatchArguments":[{"group":{"start":6,"value":"\"walk the dog\"","children":[{"start":7,"value":"walk the dog","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then \"walk the dog\" should be the last item in the list","stepMatchArguments":[{"group":{"start":0,"value":"\"walk the dog\"","children":[{"start":1,"value":"walk the dog","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end