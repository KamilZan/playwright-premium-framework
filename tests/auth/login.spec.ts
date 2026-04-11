import { test, expect } from '../../fixtures/app.fixture';
import { users } from '../../utils/test-data';
import { tags } from '../../utils/tags';

test.describe('Login flow', () => {

test(`${tags.smoke} should log in successfully with valid credentials`, async ({
     loginPage, inventoryPage }) => {

await loginPage.goto()
await loginPage.login(users.standard.username, users.standard.password);
await inventoryPage.assertLoaded();

});
test(`${tags.regression} should display error for locked out user`, async ({
loginPage }) => {
await loginPage.goto();
await loginPage.login(users.locked.username, users.locked.password);
await loginPage.assertLoginErrorContains('Sorry, this user has been locked out');
});
test(`${tags.regression} should support keyboard-friendly visible controls`,
async ({ loginPage }) => {
await loginPage.goto();
await loginPage.assertAccessibleControls();
await loginPage.usernameInput.focus();
await expect(loginPage.usernameInput).toBeFocused();
});
});