# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\logoutFromNoteApp.spec.js >> login success
- Location: tests\practiceApps\notesApp\logoutFromNoteApp.spec.js:4:5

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
    - link "Earning Professional Skill Certifications" [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: Earning Professional Skill Certifications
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
        - link "Software Testing courses" [ref=e39] [cursor=pointer]:
          - generic "Software Testing courses" [ref=e40]
          - img [ref=e42]
        - link "REST API examples" [ref=e44] [cursor=pointer]:
          - generic "REST API examples" [ref=e45]
          - img [ref=e47]
        - link "Automation practice platform" [ref=e49] [cursor=pointer]:
          - generic "Automation practice platform" [ref=e50]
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
      - generic [ref=e70]:
        - navigation [ref=e73]:
          - generic [ref=e74]:
            - link "MyNotes" [ref=e75] [cursor=pointer]:
              - /url: /notes/app/
              - img [ref=e76]
              - text: MyNotes
            - list [ref=e85]:
              - listitem [ref=e86]:
                - link "Profile" [ref=e87] [cursor=pointer]:
                  - /url: /notes/app/profile
              - listitem [ref=e88]:
                - button "Logout" [ref=e89] [cursor=pointer]
        - generic [ref=e91]:
          - generic [ref=e97]:
            - textbox "Search notes..." [ref=e98]
            - button "Search" [ref=e99] [cursor=pointer]
          - generic [ref=e100]:
            - generic [ref=e102]:
              - button "All" [ref=e103] [cursor=pointer]
              - button "Home•" [ref=e104] [cursor=pointer]
              - button "Work•" [ref=e105] [cursor=pointer]
              - button "Personal•" [ref=e106] [cursor=pointer]
            - button "+ Add Note" [ref=e108] [cursor=pointer]
          - generic [ref=e112]:
            - heading "You don't have any notes in all categories" [level=4] [ref=e113]
            - img "You don't have any notes in all categories" [ref=e114]
  - contentinfo [ref=e115]:
    - generic [ref=e120]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e121]
      - paragraph [ref=e122]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e123] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e125] [cursor=pointer]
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
  22 |     const logoutBtn = page.getByRole('button',{name:'Logout'});
  23 | 
> 24 |     await logoutBtn.click();
     |                     ^ Error: locator.click: Test timeout of 30000ms exceeded.
  25 | 
  26 |     await expect(page.locator('a[href="/notes/app/register"]')).toBeVisible();
  27 | 
  28 |     
  29 | })
```