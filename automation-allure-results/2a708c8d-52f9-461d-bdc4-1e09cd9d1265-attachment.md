# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: otherTests\dynamicLoading.spec.js >> dynamic loading
- Location: tests\otherTests\dynamicLoading.spec.js:4:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Hello World!' })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByRole('heading', { name: 'Hello World!' })

```

```yaml
- paragraph:
  - link "PMP Practice":
    - /url: https://pmp.expandtesting.com/
  - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
  - link "Training & Certification":
    - img
    - text: Training & Certification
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
  - insertion:
    - iframe
  - paragraph:
    - text: Do you enjoy this platform? ❤️
    - link "Buy us a coffee":
      - /url: https://www.buymeacoffee.com/expandtesting
  - insertion:
    - heading "These are topics related to the article that might interest you" [level=2]: Discover more
    - link "Programming"
    - link "Software"
    - link "Fun & Trivia"
    - link "IT & Technical Jobs"
    - link "Internet Software"
    - link "Factory Automation"
    - link "General Reference"
    - link "Primary & Secondary Schooling (K-12)"
  - navigation "breadcrumb mb-2":
    - list:
      - listitem:
        - link "Home":
          - /url: /
      - listitem:
        - text: /
        - link "Dynamically Loaded Page Elements":
          - /url: /dynamic-loading
      - listitem: "/ Example 2: Element rendered after the fact"
  - 'heading "Example 2: Element rendered after the fact" [level=1]'
  - button "Start"
  - insertion:
    - heading "These are topics related to the article that might interest you" [level=2]: Discover more
    - link "Computer Science"
    - link "Networking"
    - link "Training & Certification"
    - link "Development Tools"
    - link "Web Browsers"
    - link "Web Apps & Online Tools"
    - link "Project Management"
    - link "Standardized & Admissions Tests"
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
- img
- link "Go to shopping options for Fun & Trivia": Fun & Trivia
- button "Close shopping anchor"
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from './manageAdd';
  3  | 
  4  | test('dynamic loading', async ({page})=>{
  5  | 
  6  |     await page.goto('https://practice.expandtesting.com/')
  7  |     console.log(await page.title());
  8  | 
  9  |     await page.locator('//a[@href="/dynamic-loading" and text()="Try it out"]').click();
  10 | 
  11 |     await removeAd(page);
  12 | 
  13 |     await expect(page.getByRole('heading', {name:'Dynamically Loaded Page Elements'})).toBeVisible();
  14 | 
  15 |     await page.getByRole('link', {name:'Example 2:', exact:false}).click();
  16 | 
  17 | 
  18 |     await expect(page.getByRole('heading',
  19 |          {name:'Example 2: Element rendered after the fact'})).toBeVisible();
  20 | 
  21 | 
  22 |     await page.getByRole('button',{name:'Start'}).click();
  23 | 
> 24 |     await expect(page.getByRole('heading', {name:'Hello World!'})).toBeVisible({timeout:10000});
     |                                                                    ^ Error: expect(locator).toBeVisible() failed
  25 |         
  26 | 
  27 | 
  28 | 
  29 | 
  30 |     
  31 | 
  32 | 
  33 |   
  34 | })
```