import { AxeBuilder } from '@axe-core/playwright';
import { Page, expect } from '@playwright/test';
export async function expectNoCriticalAccessibilityIssues(page: Page):
Promise<void> {
const results = await new AxeBuilder({ page })
.withTags(['wcag2a', 'wcag2aa'])
.analyze();
const criticalViolations = results.violations.filter(v => v.impact ===
'critical' || v.impact === 'serious');
expect(
criticalViolations,
`Accessibility violations found: ${criticalViolations.map(v =>
v.id).join(', ')}`
).toEqual([]);
}