import { test } from '../../fixtures/app.fixture';
import { tags } from '../../utils/tags';
import { expectNoCriticalAccessibilityIssues } from '../../utils/accessibility';
test.describe('Accessibility - Login', () => {
test(`${tags.a11y} should not contain critical WCAG violations on login
page`, async ({ loginPage, page }) => {
await loginPage.goto();
await expectNoCriticalAccessibilityIssues(page);
});
});