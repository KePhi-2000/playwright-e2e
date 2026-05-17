// Generated from: tests\gherkin\unicornland.feature
import { test } from "../../../../fixtures/fixturesList.ts";

test.describe('Unicornland', () => {

  test('visitor sees the Unicornland messages', async ({ Given, When, Then, And, unicornland }) => { 
    await Given('I am on the Unicornland page', null, { unicornland }); 
    await Then('the unicorn message should contain "We are a group of unicorns."', null, { unicornland }); 
    await And('the rainbow message should contain "We are here to help you. Automated testing is awesome"', null, { unicornland }); 
    await When('I click the rainbow message', null, { unicornland }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\gherkin\\unicornland.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":6,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given I am on the Unicornland page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then the unicorn message should contain \"We are a group of unicorns.\"","stepMatchArguments":[{"group":{"start":35,"value":"\"We are a group of unicorns.\"","children":[{"start":36,"value":"We are a group of unicorns.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"And the rainbow message should contain \"We are here to help you. Automated testing is awesome\"","stepMatchArguments":[{"group":{"start":35,"value":"\"We are here to help you. Automated testing is awesome\"","children":[{"start":36,"value":"We are here to help you. Automated testing is awesome","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When I click the rainbow message","stepMatchArguments":[]}]},
]; // bdd-data-end