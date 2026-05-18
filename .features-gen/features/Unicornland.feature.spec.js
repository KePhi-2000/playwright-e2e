// Generated from: features\Unicornland.feature
import { test } from "../../steps/fixtures.ts";

test.describe('Unicornland', () => {

  test('Verify unicorn and rainbow text', async ({ Given, When, Then, And, unicornland }) => { 
    await Given('I navigate to Unicornland', null, { unicornland }); 
    await Then('I should see the unicorn text "We are a group of unicorns."', null, { unicornland }); 
    await And('I should see the rainbow text "We are here to help you. Automated testing is awesome"', null, { unicornland }); 
    await When('I click the rainbow', null, { unicornland }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\Unicornland.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":2,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to Unicornland","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":4,"keywordType":"Outcome","textWithKeyword":"Then I should see the unicorn text \"We are a group of unicorns.\"","stepMatchArguments":[{"group":{"start":30,"value":"\"We are a group of unicorns.\"","children":[{"start":31,"value":"We are a group of unicorns.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":5,"keywordType":"Outcome","textWithKeyword":"And I should see the rainbow text \"We are here to help you. Automated testing is awesome\"","stepMatchArguments":[{"group":{"start":30,"value":"\"We are here to help you. Automated testing is awesome\"","children":[{"start":31,"value":"We are here to help you. Automated testing is awesome","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When I click the rainbow","stepMatchArguments":[]}]},
]; // bdd-data-end