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
  - waiting for getByTestId('login-password')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link "Project Management" [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: Project Management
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
    - paragraph [ref=e34]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e35] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e36]:
      - insertion [ref=e38]:
        - generic [ref=e41]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e43]: Discover more
          - link "Project Management" [ref=e44] [cursor=pointer]:
            - generic "Project Management" [ref=e45]
            - img [ref=e47]
          - link "Development Tools" [ref=e49] [cursor=pointer]:
            - generic "Development Tools" [ref=e50]
            - img [ref=e52]
          - link "Educational Resources" [ref=e54] [cursor=pointer]:
            - generic "Educational Resources" [ref=e55]
            - img [ref=e57]
          - link "Primary & Secondary Schooling (K-12)" [ref=e59] [cursor=pointer]:
            - generic "Primary & Secondary Schooling (K-12)" [ref=e60]
            - img [ref=e62]
          - link "Software" [ref=e64] [cursor=pointer]:
            - generic "Software" [ref=e65]
            - img [ref=e67]
          - link "Training & Certification" [ref=e69] [cursor=pointer]:
            - generic "Training & Certification" [ref=e70]
            - img [ref=e72]
          - link "Standardized & Admissions Tests" [ref=e74] [cursor=pointer]:
            - generic "Standardized & Admissions Tests" [ref=e75]
            - img [ref=e77]
          - link "Factory Automation" [ref=e79] [cursor=pointer]:
            - generic "Factory Automation" [ref=e80]
            - img [ref=e82]
      - generic [ref=e86]:
        - navigation "breadcrumb mb-2" [ref=e87]:
          - list [ref=e88]:
            - listitem [ref=e89]:
              - link "Practice" [ref=e90] [cursor=pointer]:
                - /url: /
            - listitem [ref=e91]:
              - text: /
              - link "Home - My Notes - The App for Automation Testing Practice" [ref=e92] [cursor=pointer]:
                - /url: /notes/app/
        - generic [ref=e98]:
          - heading "Login" [level=1] [ref=e99]
          - generic [ref=e100]:
            - generic [ref=e101]:
              - generic [ref=e102]:
                - generic [ref=e103]: Email address
                - textbox "Email address" [active] [ref=e104]: patnaik.arnabh43@gmail.com
              - generic [ref=e105]:
                - generic [ref=e106]: Password
                - link "Forgot password" [ref=e107] [cursor=pointer]:
                  - /url: /notes/app/forgot-password
                - textbox "Password" [ref=e108]
            - button "Login" [ref=e110] [cursor=pointer]
          - generic [ref=e111]:
            - link "Login with Google" [ref=e112] [cursor=pointer]:
              - /url: https://practice.expandtesting.com/notes/app/auth/google
            - link "Login with LinkedIn" [ref=e113] [cursor=pointer]:
              - /url: https://practice.expandtesting.com/notes/app/auth/linkedin
            - link "Standardized & Admissions Tests" [ref=e114] [cursor=pointer]:
              - img [ref=e116]
              - text: Standardized & Admissions Tests
          - insertion [ref=e119]:
            - generic [ref=e122]:
              - heading "These are topics related to the article that might interest you" [level=2] [ref=e124]: Discover more
              - link "Development Tools" [ref=e125] [cursor=pointer]:
                - generic "Development Tools" [ref=e126]
                - img [ref=e128]
              - link "Training & Certification" [ref=e130] [cursor=pointer]:
                - generic "Training & Certification" [ref=e131]
                - img [ref=e133]
              - link "Educational Resources" [ref=e135] [cursor=pointer]:
                - generic "Educational Resources" [ref=e136]
                - img [ref=e138]
          - generic [ref=e140]:
            - text: Don't have an account?
            - link "Create a free account!" [ref=e141] [cursor=pointer]:
              - /url: /notes/app/register
      - insertion [ref=e143]:
        - generic [ref=e146]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e148]: Discover more
          - link "Programming" [ref=e149] [cursor=pointer]:
            - generic "Programming" [ref=e150]
            - img [ref=e152]
          - link "Scripting Languages" [ref=e154] [cursor=pointer]:
            - generic "Scripting Languages" [ref=e155]
            - img [ref=e157]
          - link "Web Browsers" [ref=e159] [cursor=pointer]:
            - generic "Web Browsers" [ref=e160]
            - img [ref=e162]
          - link "Quality Control & Tracking" [ref=e164] [cursor=pointer]:
            - generic "Quality Control & Tracking" [ref=e165]
            - img [ref=e167]
          - link "Standardized & Admissions Tests" [ref=e169] [cursor=pointer]:
            - generic "Standardized & Admissions Tests" [ref=e170]
            - img [ref=e172]
          - link "Factory Automation" [ref=e174] [cursor=pointer]:
            - generic "Factory Automation" [ref=e175]
            - img [ref=e177]
          - link "Primary & Secondary Schooling (K-12)" [ref=e179] [cursor=pointer]:
            - generic "Primary & Secondary Schooling (K-12)" [ref=e180]
            - img [ref=e182]
          - link "Project Management" [ref=e184] [cursor=pointer]:
            - generic "Project Management" [ref=e185]
            - img [ref=e187]
  - contentinfo [ref=e189]:
    - generic [ref=e194]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e195]
      - paragraph [ref=e196]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e197] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e199] [cursor=pointer]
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
  14 |     await page.locator('a[href="/notes/app/login"]').click();
  15 | 
  16 |     await expect(page.getByText('Login with Google')).toBeVisible();
  17 | 
  18 |     await page.locator('#email').fill('patnaik.arnabh43@gmail.com');
> 19 |     await page.getByTestId('login-password').fill('Cyke@123')
     |                                              ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  20 |     await page.getByTestId('login-submit').click();
  21 | 
  22 |     
  23 |     
  24 | })
```