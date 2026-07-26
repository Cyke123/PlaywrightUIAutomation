# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: otherTests\randomNumber.spec.js >> random number
- Location: tests\otherTests\randomNumber.spec.js:4:5

# Error details

```
ReferenceError: Cannot access 'randomNumber' before initialization
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
  - banner [ref=e6]:
    - navigation "Main navigation" [ref=e7]:
      - link "SUT" [ref=e8] [cursor=pointer]:
        - /url: /
        - 'img "Best Website for Practice Automation Testing: Free UI and REST API Examples and Apps. Using Cypress, Playwright, Selenium, WebdriverIO and Postman." [ref=e9]'
        - text: Practice
      - generic [ref=e10]:
        - list [ref=e11]:
          - listitem [ref=e12]:
            - button "Demos" [ref=e13] [cursor=pointer]
          - listitem [ref=e14]:
            - link "Tools" [ref=e15] [cursor=pointer]:
              - /url: /#tools
          - listitem [ref=e16]:
            - link "Tips" [ref=e17] [cursor=pointer]:
              - /url: /tips
          - listitem [ref=e18]:
            - link "Test Cases" [ref=e19] [cursor=pointer]:
              - /url: /test-cases
          - listitem [ref=e20]:
            - link "API Testing" [ref=e21] [cursor=pointer]:
              - /url: /notes/api/api-docs/
          - listitem [ref=e22]:
            - link "About" [ref=e23] [cursor=pointer]:
              - /url: /about
        - list
        - link "Free ISTQB Mock Exams" [ref=e24] [cursor=pointer]:
          - /url: https://istqb.expandtesting.com/
  - main [ref=e25]:
    - insertion [ref=e29]:
      - generic [ref=e32]:
        - heading "These are topics related to the article that might interest you" [level=2] [ref=e34]: Discover more
        - link "Software" [ref=e35] [cursor=pointer]:
          - generic "Software" [ref=e36]
          - img [ref=e38]
        - link "Statistics" [ref=e40] [cursor=pointer]:
          - generic "Statistics" [ref=e41]
          - img [ref=e43]
        - link "Training & Certification" [ref=e45] [cursor=pointer]:
          - generic "Training & Certification" [ref=e46]
          - img [ref=e48]
    - paragraph [ref=e51]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e52] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e53]:
      - generic:
        - insertion:
          - iframe [ref=e55]:
            
      - generic [ref=e58]:
        - navigation "breadcrumb mb-2" [ref=e59]:
          - list [ref=e60]:
            - listitem [ref=e61]:
              - link "Home" [ref=e62] [cursor=pointer]:
                - /url: /
            - listitem [ref=e63]: / Random Number
        - heading "Random Number for Automation Testing" [level=1] [ref=e64]
        - generic [ref=e65]:
          - paragraph [ref=e66]:
            - text: This page generates a random number each time it loads using
            - code [ref=e67]: Math.random()
            - text: ", useful for automation scripts and UI testing scenarios."
          - generic [ref=e68]: "0.7791049849985885"
      - generic:
        - insertion:
          - iframe [ref=e70]:
            
  - contentinfo [ref=e71]:
    - generic [ref=e76]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e77]
      - paragraph [ref=e78]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e79] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e81] [cursor=pointer]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from './manageAdd';
  3  | 
  4  | test('random number', async ({page})=>{
  5  | 
  6  |     await page.goto('https://practice.expandtesting.com/')
  7  |     console.log(await page.title());
  8  | 
  9  |     await page.locator('//a[@href="/random-number" and text()="Try it out"]').click();
  10 | 
  11 |     await removeAd(page);
  12 | 
  13 |     await expect(page.getByText('Random Number for Automation Testing')).toBeVisible();
  14 | 
  15 |     const randomNumber_locator = page.locator('#randomNumber');
> 16 |     const randomNumber = await randomNumber.getByText();
     |                          ^ ReferenceError: Cannot access 'randomNumber' before initialization
  17 | 
  18 |     console.log(randomNumber)
  19 |     console.log(typeof randomNumber)
  20 | 
  21 |   
  22 | })
```