# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: otherTests\slowResource.spec.js >> test hover
- Location: tests\otherTests\slowResource.spec.js:4:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('The slow task has finished. Thanks for waiting!')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('The slow task has finished. Thanks for waiting!')

```

```yaml
- paragraph:
  - link "PMP Practice":
    - /url: https://pmp.expandtesting.com/
  - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
  - link "Project Management":
    - img
    - text: Project Management
- banner:
  - navigation "Main navigation":
    - link "SUT":
      - /url: /
      - 'img "Best Website for Practice Automation Testing: Free UI and REST API Examples and Apps. Using Cypress, Playwright, Selenium, WebdriverIO and Postman."'
      - text: Practice
    - list:
      - listitem:
        - button "Demos"
      - listitem:
        - link "Tools":
          - /url: /#tools
      - listitem:
        - link "Tips":
          - /url: /tips
      - listitem:
        - link "Test Cases":
          - /url: /test-cases
      - listitem:
        - link "API Testing":
          - /url: /notes/api/api-docs/
      - listitem:
        - link "About":
          - /url: /about
    - list
    - link "Free ISTQB Mock Exams":
      - /url: https://istqb.expandtesting.com/
- main:
  - paragraph:
    - text: Do you enjoy this platform? ❤️
    - link "Buy us a coffee":
      - /url: https://www.buymeacoffee.com/expandtesting
  - insertion:
    - heading "These are topics related to the article that might interest you" [level=2]: Discover more
    - link "Computers & Electronics"
    - link "Programming"
    - link "IT & Technical Jobs"
    - link "Enterprise Resource Planning (ERP)"
    - link "Dictionaries & Encyclopedias"
    - link "Development Tools"
    - link "Scripting Languages"
    - link "Physical Asset Management"
  - navigation "breadcrumb mb-2":
    - list:
      - listitem:
        - link "Home":
          - /url: /
      - listitem: / Slow Resources
  - heading "Slow Resources page for Automation Testing Practice" [level=1]
  - paragraph:
    - text: At times it can take a while for third-party site resources to load (e.g., tracking code javascript, social networking widgets, etc.). This example has a rogue GET request that takes
    - strong: "10"
    - text: seconds to complete.
  - status
  - paragraph:
    - text: The slow task will finish in
    - strong: "5"
    - text: seconds.
  - insertion:
    - heading "These are topics related to the article that might interest you" [level=2]: Discover more
    - link "Computer Science"
    - link "Software"
    - link "Factory Automation"
    - link "Training & Certification"
    - link "Project Management"
    - link "Networking"
    - link "Cypress E-commerce Testing"
    - link "WebdriverIO Example Projects"
- contentinfo:
  - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4]
  - paragraph:
    - text: "Version: e64cd80e | Copyright"
    - link "Expand Testing":
      - /url: https://expandtesting.com/
    - text: "2026"
- img
- insertion:
  - iframe
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from './manageAdd';
  3  | 
  4  | test('test hover', async ({page})=>{
  5  | 
  6  |     await page.goto('https://practice.expandtesting.com/')
  7  |     console.log(await page.title());
  8  | 
  9  |     await page.locator('//a[@href="/slow" and text()="Try it out"]').click();
  10 | 
  11 |     await removeAd(page);
  12 | 
  13 |     await expect(page.getByText('Slow Resources page for Automation Testing Practice')).toBeVisible();
  14 | 
> 15 |     await expect(page.getByText('The slow task has finished. Thanks for waiting!')).toBeVisible();
     |                                                                                     ^ Error: expect(locator).toBeVisible() failed
  16 | })
```