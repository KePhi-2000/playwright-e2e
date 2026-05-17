Feature: Unicornland
  Scenario: Verify unicorn and rainbow text
    Given I navigate to Unicornland
    Then I should see the unicorn text "We are a group of unicorns."
    And I should see the rainbow text "We are here to help you. Automated testing is awesome"
    When I click the rainbow
