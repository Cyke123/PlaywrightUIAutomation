# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\addNote.spec.js >> add note
- Location: tests\practiceApps\notesApp\addNote.spec.js:4:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByTestId('login-email')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link "Evaluating Project Management Software" [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: Evaluating Project Management Software
  - banner [ref=e10]:
    - navigation "Main navigation" [ref=e11]:
      - link "SUT" [ref=e12] [cursor=pointer]:
        - /url: /
        - 'img "Best Website for Practice Automation Testing: Free UI and REST API Examples and Apps. Using Cypress, Playwright, Selenium, WebdriverIO and Postman." [ref=e13]'
        - text: Practice
      - generic [ref=e14]:
        - list [ref=e15]:
          - listitem [ref=e16]:
            - button "Demos" [ref=e17] [cursor=pointer]
          - listitem [ref=e18]:
            - link "Tools" [ref=e19] [cursor=pointer]:
              - /url: /#tools
          - listitem [ref=e20]:
            - link "Tips" [ref=e21] [cursor=pointer]:
              - /url: /tips
          - listitem [ref=e22]:
            - link "Test Cases" [ref=e23] [cursor=pointer]:
              - /url: /test-cases
          - listitem [ref=e24]:
            - link "API Testing" [ref=e25] [cursor=pointer]:
              - /url: /notes/api/api-docs/
          - listitem [ref=e26]:
            - link "About" [ref=e27] [cursor=pointer]:
              - /url: /about
        - list
        - link "Free ISTQB Mock Exams" [ref=e28] [cursor=pointer]:
          - /url: https://istqb.expandtesting.com/
  - main [ref=e29]:
    - insertion [ref=e33]:
      - generic [ref=e36]:
        - heading "These are topics related to the article that might interest you" [level=2] [ref=e38]: Discover more
        - link "ISTQB mock exams" [ref=e39] [cursor=pointer]:
          - generic "ISTQB mock exams" [ref=e40]
          - img [ref=e42]
        - link "Automation testing guide" [ref=e44] [cursor=pointer]:
          - generic "Automation testing guide" [ref=e45]
          - img [ref=e47]
        - link "Test automation tools" [ref=e49] [cursor=pointer]:
          - generic "Test automation tools" [ref=e50]
          - img [ref=e52]
    - paragraph [ref=e55]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e56] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e60]:
      - navigation "breadcrumb mb-2" [ref=e61]:
        - list [ref=e62]:
          - listitem [ref=e63]:
            - link "Practice" [ref=e64] [cursor=pointer]:
              - /url: /
          - listitem [ref=e65]:
            - text: /
            - link "Home - My Notes - The App for Automation Testing Practice" [ref=e66] [cursor=pointer]:
              - /url: /notes/app/
      - generic [ref=e72]:
        - heading "Login" [level=1] [ref=e73]
        - generic [ref=e74]:
          - generic [ref=e75]:
            - generic [ref=e76]:
              - generic [ref=e77]: Email address
              - textbox "Email address" [ref=e78]
            - generic [ref=e79]:
              - generic [ref=e80]: Password
              - link "Forgot password" [ref=e81] [cursor=pointer]:
                - /url: /notes/app/forgot-password
              - textbox "Password" [ref=e82]
          - button "Login" [ref=e84] [cursor=pointer]
        - generic [ref=e85]:
          - link "Login with Google" [ref=e86] [cursor=pointer]:
            - /url: https://practice.expandtesting.com/notes/app/auth/google
          - link "Login with LinkedIn" [ref=e87] [cursor=pointer]:
            - /url: https://practice.expandtesting.com/notes/app/auth/linkedin
          - link "Downloading Digital Educational Resources" [ref=e88] [cursor=pointer]:
            - img [ref=e90]
            - text: Downloading Digital Educational Resources
        - insertion [ref=e93]:
          - generic [ref=e96]:
            - heading "These are topics related to the article that might interest you" [level=2] [ref=e98]: Discover more
            - link "Preparing For College Admissions Tests" [ref=e99] [cursor=pointer]:
              - generic "Preparing For College Admissions Tests" [ref=e100]
              - img [ref=e102]
            - link "Choosing Software Development Tools" [ref=e104] [cursor=pointer]:
              - generic "Choosing Software Development Tools" [ref=e105]
              - img [ref=e107]
            - link "Software Testing courses" [ref=e109] [cursor=pointer]:
              - generic "Software Testing courses" [ref=e110]
              - img [ref=e112]
        - generic [ref=e114]:
          - text: Don't have an account?
          - link "Create a free account!" [ref=e115] [cursor=pointer]:
            - /url: /notes/app/register
  - contentinfo [ref=e116]:
    - generic [ref=e121]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e122]
      - paragraph [ref=e123]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e124] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e126] [cursor=pointer]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from '../../otherTests/manageAdd';
  3  | 
  4  | test('add note', async ({page})=>{
  5  | 
  6  |     await page.goto('https://practice.expandtesting.com/notes/app')
  7  |     console.log(await page.title());
  8  | 
  9  | 
  10 |     //await removeAd(page);
  11 | 
  12 |     await expect(page.getByText('Welcome to Notes App')).toBeVisible();
  13 | 
  14 |     await page.getByRole('link',{name:'Login'}).click();
  15 | 
> 16 |     await page.getByTestId('login-email').fill('patnaik.arnabh43@gmail.com')
     |                                           ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  17 |     await page.getByTestId('login-password').fill('Cyke@123')
  18 |     await page.getByTestId('login-submit').click();
  19 |     
  20 | })
```