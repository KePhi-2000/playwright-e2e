import { test as base } from '../fixtures/fixturesList';
import { createBdd } from 'playwright-bdd';

export const { Given, When, Then } = createBdd(base);
