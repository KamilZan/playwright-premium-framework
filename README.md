# Playwright Premium Framework
Senior-level Playwright portfolio project demonstrating:
- Playwright + TypeScript
- semantic selectors
- Page Objects + reusable components
- custom fixtures
- accessibility checks with axe-core
- mock API strategy
- GitHub Actions CI
- smoke / regression / a11y tagging
## Tech Stack
- Playwright
- TypeScript
- axe-core
- GitHub Actions
## Covered Scenarios
- successful login
- locked user validation
- inventory visibility after login
- accessibility audit for login page
- mocked inventory API response validation
## Project Structure
- `pages/` - page objects
- `components/` - reusable UI components
- `fixtures/` - app fixtures and API mocks
- `tests/` - auth, inventory and accessibility scenarios
- `utils/` - env config, tags, accessibility helpers
- `mocks/` - mocked JSON responses
## Installation
```bash
npm install
npx playwright install
```
## Run all tests
```bash
npm test
```
## Run smoke tests
```bash
npm run test:smoke
```
## Run accessibility tests
```bash
npm run test:a11y
```

## Why this project

This project was built as a premium portfolio example to demonstrate more than just basic UI test automation. Its goal is to present a practical, production-minded Playwright framework that reflects real QA engineering standards.

- **Maintainability**  
  The project is structured to keep tests readable, reusable, and easy to extend. Shared utilities, page objects, test data separation, and clear conventions help reduce duplication and simplify long-term maintenance.

- **Accessibility awareness**  
  Accessibility checks are included as part of the testing approach, showing awareness of inclusive quality standards and the importance of catching critical issues early in the development lifecycle.

- **CI readiness**  
  The framework is designed to run reliably in automated pipelines, making it suitable for continuous integration workflows. This reflects a modern QA process where tests should be easy to execute locally and in CI environments.

- **Scalable structure**  
  The folder layout and framework setup are prepared for growth, allowing the project to expand with additional test suites such as UI, API, visual, accessibility, and mocked scenarios without becoming difficult to manage.

## Additional Notes
- The repository includes a mock API fixture using `route.fulfill()` and a dedicated test that validates a mocked inventory response.
- GitHub Actions workflow is placed in `.github/workflows/playwright.yml` so it is picked up correctly by GitHub.
