Feature: Unicornland
  As a visitor of Unicornland
  I want to see the unicorn and rainbow messages
  So that I can verify the page content

  Scenario: visitor sees the Unicornland messages
    Given I am on the Unicornland page
    Then the unicorn message should contain "We are a group of unicorns."
    And the rainbow message should contain "We are here to help you. Automated testing is awesome"
    When I click the rainbow message
