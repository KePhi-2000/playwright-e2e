import { test } from '../fixtures/fixturesList';
import { createBdd } from 'playwright-bdd';

export const { Given, When, Then } = createBdd(test);
export { test };
