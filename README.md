# IT3040 Assignment 1 – Playwright Automation

## Project Description
This repository contains automated test cases implemented using Playwright for testing a language translation web application.

## Technologies Used
- Node.js
- Playwright
- JavaScript

## Installation Steps
1. Clone the repository
2. Run `npm install`
3. Install browsers using `npx playwright install`

## Running Tests
- Run all tests: `npx playwright test`
- Generate HTML report: `npx playwright test --reporter=html`
- View report: `npx playwright show-report`

## Test Structure
- Positive Functional Tests
- Negative Functional Tests
- Positive UI Tests
- Negative UI Tests

## Test Case Mapping (Excel → Playwright)

The Excel test cases are organized into separate Playwright test files based on their test type.
This structure improves readability, maintainability, and traceability.

| Excel Test Type        | Playwright Spec File            | Purpose |
|------------------------|---------------------------------|---------|
| Positive Functional    | positiveFunctional.spec.js      | Validate correct workflows using valid inputs |
| Negative Functional    | negativeFunctional.spec.js      | Validate system behavior for invalid inputs |
| Positive UI            | positiveUI.spec.js              | Verify correct UI appearance and behavior |
| Negative UI            | negativeUI.spec.js              | Identify UI issues such as missing or broken elements |


Due to time and scope limitations, only selected representative test cases from the Excel document were automated.
