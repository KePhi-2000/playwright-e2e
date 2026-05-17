Feature: Todo list
  In order to keep track of tasks
  As a user of the demo app
  I want to be able to add items and see them in the list

  Scenario: add three todos
    Given I am on the todo page
    When I add the following todos:
      | buy some cheese            |
      | feed the cat               |
      | book a doctors appointment |
    Then there should be 3 items in the list

  Scenario: new todo appears at bottom
    Given I have three todos
    When I add "walk the dog"
    Then "walk the dog" should be the last item in the list
