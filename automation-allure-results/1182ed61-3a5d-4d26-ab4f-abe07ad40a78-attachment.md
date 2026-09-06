# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\logout.spec.js >> login success
- Location: tests\practiceApps\notesApp\logout.spec.js:4:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Login' })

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
    - paragraph [ref=e34]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e35] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e36]:
      - insertion [ref=e38]:
        - generic [ref=e41]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e43]: Discover more
          - link "Downloading Digital Educational Resources" [ref=e44] [cursor=pointer]:
            - generic "Downloading Digital Educational Resources" [ref=e45]
            - img [ref=e47]
          - link "Earning Professional Skill Certifications" [ref=e49] [cursor=pointer]:
            - generic "Earning Professional Skill Certifications" [ref=e50]
            - img [ref=e52]
          - link "Purchasing Business Productivity Software" [ref=e54] [cursor=pointer]:
            - generic "Purchasing Business Productivity Software" [ref=e55]
            - img [ref=e57]
          - link "Preparing For College Admissions Tests" [ref=e59] [cursor=pointer]:
            - generic "Preparing For College Admissions Tests" [ref=e60]
            - img [ref=e62]
          - link "Choosing Software Development Tools" [ref=e64] [cursor=pointer]:
            - generic "Choosing Software Development Tools" [ref=e65]
            - img [ref=e67]
          - link "Exploring Local Private K-12 Schools" [ref=e69] [cursor=pointer]:
            - generic "Exploring Local Private K-12 Schools" [ref=e70]
            - img [ref=e72]
          - link "Upgrading Industrial Automation Systems" [ref=e74] [cursor=pointer]:
            - generic "Upgrading Industrial Automation Systems" [ref=e75]
            - img [ref=e77]
          - link "Enrolling In Online Coding Courses" [ref=e79] [cursor=pointer]:
            - generic "Enrolling In Online Coding Courses" [ref=e80]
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
        - generic [ref=e96]:
          - navigation [ref=e99]:
            - generic [ref=e100]:
              - link "MyNotes" [ref=e101] [cursor=pointer]:
                - /url: /notes/app/
                - img [ref=e102]
                - text: MyNotes
              - list [ref=e111]:
                - listitem [ref=e112]:
                  - link "Profile" [ref=e113] [cursor=pointer]:
                    - /url: /notes/app/profile
                - listitem [ref=e114]:
                  - button "Logout" [ref=e115] [cursor=pointer]
          - generic [ref=e117]:
            - generic [ref=e123]:
              - textbox "Search notes..." [ref=e124]
              - button "Search" [ref=e125] [cursor=pointer]
            - generic [ref=e126]:
              - generic [ref=e128]:
                - button "All" [ref=e129] [cursor=pointer]
                - button "Home•" [ref=e130] [cursor=pointer]
                - button "Work•" [ref=e131] [cursor=pointer]
                - button "Personal•" [ref=e132] [cursor=pointer]
              - button "+ Add Note" [ref=e134] [cursor=pointer]
            - generic [ref=e138]:
              - heading "You don't have any notes in all categories" [level=4] [ref=e139]
              - img "You don't have any notes in all categories" [ref=e140]
      - insertion [ref=e142]:
        - generic [ref=e145]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e147]: Discover more
          - link "Exploring Automation Scripting Languages" [ref=e148] [cursor=pointer]:
            - generic "Exploring Automation Scripting Languages" [ref=e149]
            - img [ref=e151]
          - link "Testing Privacy Web Browsers" [ref=e153] [cursor=pointer]:
            - generic "Testing Privacy Web Browsers" [ref=e154]
            - img [ref=e156]
          - link "Implementing Quality Assurance Software" [ref=e158] [cursor=pointer]:
            - generic "Implementing Quality Assurance Software" [ref=e159]
            - img [ref=e161]
          - link "Evaluating Project Management Software" [ref=e163] [cursor=pointer]:
            - generic "Evaluating Project Management Software" [ref=e164]
            - img [ref=e166]
          - link "Purchasing Business Productivity Software" [ref=e168] [cursor=pointer]:
            - generic "Purchasing Business Productivity Software" [ref=e169]
            - img [ref=e171]
          - link "Downloading Digital Educational Resources" [ref=e173] [cursor=pointer]:
            - generic "Downloading Digital Educational Resources" [ref=e174]
            - img [ref=e176]
          - link "Preparing For College Admissions Tests" [ref=e178] [cursor=pointer]:
            - generic "Preparing For College Admissions Tests" [ref=e179]
            - img [ref=e181]
          - link "Earning Professional Skill Certifications" [ref=e183] [cursor=pointer]:
            - generic "Earning Professional Skill Certifications" [ref=e184]
            - img [ref=e186]
  - contentinfo [ref=e188]:
    - generic [ref=e193]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e194]
      - paragraph [ref=e195]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e196] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e198] [cursor=pointer]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from '../../otherTests/manageAdd';
  3  | 
  4  | test('login success', async ({page})=>{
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
  19 |     await page.locator('#password').fill('Cyke@123')
  20 |     await page.getByRole('button',{name:'Login'}).click();
  21 | 
  22 |     const logoutBtn = page.getByRole('button',{name:'Login'});
  23 | 
> 24 |     await logoutBtn.click();
     |                     ^ Error: locator.click: Test timeout of 30000ms exceeded.
  25 | 
  26 |     await expect(page.locator('a[href="/notes/app/register"]')).toBeVisible();
  27 | 
  28 |     
  29 | })
```