Feature: Todo App
  Background:
    Given I navigate to the TodoMVC app

  Rule: New Todo
    Scenario: should allow me to add todo items
      When I add a todo item "buy some cheese"
      And I add a todo item "feed the cat"
      Then the list should have exactly 2 items
      And the list should contain "buy some cheese" and "feed the cat"
      And local storage should have 2 todos

    Scenario: should clear text input field when an item is added
      When I add a todo item "buy some cheese"
      Then the text input field should be empty
      And local storage should have 1 todos

    Scenario: should append new items to the bottom of the list
      When I create the default todos
      Then the todo count should say "3 items left"
      And the list should contain exactly the default todos
      And local storage should have 3 todos

  Rule: Mark all as completed
    Scenario: should allow me to mark all items as completed
      Given I create the default todos
      When I check the "Mark all as complete" checkbox
      Then all items should have the "completed" class
      And local storage should have 3 completed todos

    Scenario: should allow me to clear the complete state of all items
      Given I create the default todos
      When I check the "Mark all as complete" checkbox
      And I uncheck the "Mark all as complete" checkbox
      Then no items should have the "completed" class

    Scenario: complete all checkbox should update state when items are completed / cleared
      Given I create the default todos
      When I check the "Mark all as complete" checkbox
      Then the "Mark all as complete" checkbox should be checked
      And local storage should have 3 completed todos
      When I uncheck the first todo item
      Then the "Mark all as complete" checkbox should not be checked
      When I check the first todo item
      Then local storage should have 3 completed todos
      And the "Mark all as complete" checkbox should be checked

  Rule: Item
    Scenario: should allow me to mark items as complete
      When I add a todo item "buy some cheese"
      And I add a todo item "feed the cat"
      And I check the first todo item
      Then the first todo item should have the "completed" class
      And the second todo item should not have the "completed" class
      When I check the second todo item
      Then the first todo item should have the "completed" class
      And the second todo item should have the "completed" class

    Scenario: should allow me to un-mark items as complete
      When I add a todo item "buy some cheese"
      And I add a todo item "feed the cat"
      And I check the first todo item
      Then the first todo item should have the "completed" class
      And the second todo item should not have the "completed" class
      And local storage should have 1 completed todos
      When I uncheck the first todo item
      Then the first todo item should not have the "completed" class
      And the second todo item should not have the "completed" class
      And local storage should have 0 completed todos

    Scenario: should allow me to edit an item
      Given I create the default todos
      When I double click the second todo item
      Then the edit input should have the value "feed the cat"
      When I edit the second todo item to be "buy some sausages" and press Enter
      Then the list should contain exactly "buy some cheese", "buy some sausages", "book a doctors appointment"
      And local storage should contain "buy some sausages"

  Rule: Editing
    Scenario: should hide other controls when editing
      Given I create the default todos
      When I double click the second todo item
      Then the checkbox of the second todo item should not be visible
      And the label of the second todo item should not be visible
      And local storage should have 3 todos

    Scenario: should save edits on blur
      Given I create the default todos
      When I double click the second todo item
      And I edit the second todo item to be "buy some sausages" and trigger blur
      Then the list should contain exactly "buy some cheese", "buy some sausages", "book a doctors appointment"
      And local storage should contain "buy some sausages"

    Scenario: should trim entered text
      Given I create the default todos
      When I double click the second todo item
      And I edit the second todo item to be "    buy some sausages    " and press Enter
      Then the list should contain exactly "buy some cheese", "buy some sausages", "book a doctors appointment"
      And local storage should contain "buy some sausages"

    Scenario: should remove the item if an empty text string was entered
      Given I create the default todos
      When I double click the second todo item
      And I edit the second todo item to be "" and press Enter
      Then the list should contain exactly "buy some cheese", "book a doctors appointment"

    Scenario: should cancel edits on escape
      Given I create the default todos
      When I double click the second todo item
      And I edit the second todo item to be "buy some sausages" and press Escape
      Then the list should contain exactly the default todos

  Rule: Counter
    Scenario: should display the current number of todo items
      When I add a todo item "buy some cheese"
      Then the todo count should contain "1"
      When I add a todo item "feed the cat"
      Then the todo count should contain "2"
      And local storage should have 2 todos

  Rule: Clear completed button
    Scenario: should display the correct text
      Given I create the default todos
      When I check the toggle for the first item
      Then the "Clear completed" button should be visible

    Scenario: should remove completed items when clicked
      Given I create the default todos
      When I check the second todo item
      And I click the "Clear completed" button
      Then the list should have exactly 2 items
      And the list should contain exactly "buy some cheese", "book a doctors appointment"

    Scenario: should be hidden when there are no items that are completed
      Given I create the default todos
      When I check the toggle for the first item
      And I click the "Clear completed" button
      Then the "Clear completed" button should be hidden

  Rule: Persistence
    Scenario: should persist its data
      When I add a todo item "buy some cheese"
      And I add a todo item "feed the cat"
      And I check the first todo item
      Then the list should contain exactly "buy some cheese", "feed the cat"
      And the first todo item checkbox should be checked
      And the first item has "completed" class and second has not
      And local storage should have 1 completed todos
      When I reload the page
      Then the list should contain exactly "buy some cheese", "feed the cat"
      And the first todo item checkbox should be checked
      And the first item has "completed" class and second has not

  Rule: Routing
    Scenario: should allow me to display active items
      Given I create the default todos
      And local storage should contain "buy some cheese"
      When I check the second todo item
      And local storage should have 1 completed todos
      And I click the "Active" link
      Then the list should have exactly 2 items
      And the list should contain exactly "buy some cheese", "book a doctors appointment"

    Scenario: should respect the back button
      Given I create the default todos
      And local storage should contain "buy some cheese"
      When I check the second todo item
      And local storage should have 1 completed todos
      And I click the "All" link
      Then the list should have exactly 3 items
      When I click the "Active" link
      And I click the "Completed" link
      Then the list should have exactly 1 items
      When I go back
      Then the list should have exactly 2 items
      When I go back
      Then the list should have exactly 3 items

    Scenario: should allow me to display completed items
      Given I create the default todos
      And local storage should contain "buy some cheese"
      When I check the second todo item
      And local storage should have 1 completed todos
      And I click the "Completed" link
      Then the list should have exactly 1 items

    Scenario: should allow me to display all items
      Given I create the default todos
      And local storage should contain "buy some cheese"
      When I check the second todo item
      And local storage should have 1 completed todos
      And I click the "Active" link
      And I click the "Completed" link
      And I click the "All" link
      Then the list should have exactly 3 items

    Scenario: should highlight the currently applied filter
      Given I create the default todos
      And local storage should contain "buy some cheese"
      Then the "All" link should have the "selected" class
      When I click the "Active" link
      Then the "Active" link should have the "selected" class
      When I click the "Completed" link
      Then the "Completed" link should have the "selected" class
