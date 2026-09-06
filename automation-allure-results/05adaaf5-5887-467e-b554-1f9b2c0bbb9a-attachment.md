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
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://practice.expandtesting.com/notes/app", waiting until "load"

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
      - iframe [ref=e31]:
        
    - paragraph [ref=e33]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e34] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e35]:
      - insertion [ref=e37]:
        - iframe [ref=e39]:
          
      - generic [ref=e42]:
        - navigation "breadcrumb mb-2" [ref=e43]:
          - list [ref=e44]:
            - listitem [ref=e45]:
              - link "Practice" [ref=e46] [cursor=pointer]:
                - /url: /
            - listitem [ref=e47]:
              - text: /
              - link "Home - My Notes - The App for Automation Testing Practice" [ref=e48] [cursor=pointer]:
                - /url: /notes/app/
        - generic [ref=e53]:
          - generic [ref=e54]:
            - heading "Welcome to Notes App" [level=1] [ref=e55]
            - heading "A Better Way To Track Your Tasks" [level=3] [ref=e56]
            - paragraph [ref=e57]:
              - text: Stay productive and organized with our notes app.
              - text: Create an account to get started and then easily create, edit, categorize, filter, search, and toggle your notes. Plus, update your profile and reset your password anytime.
              - text: Simplify your life with our notes app today!
            - generic [ref=e58]:
              - link "Login" [ref=e59] [cursor=pointer]:
                - /url: /notes/app/login
              - link "Create an account" [ref=e60] [cursor=pointer]:
                - /url: /notes/app/register
            - generic [ref=e61]:
              - paragraph [ref=e62]:
                - text: Connect with your
                - link "Google account" [ref=e63] [cursor=pointer]:
                  - /url: https://practice.expandtesting.com/notes/app/auth/google
                - text: quickly.
              - paragraph [ref=e64]:
                - link "Forgot your password?" [ref=e65] [cursor=pointer]:
                  - /url: /notes/app/forgot-password
          - img "Practice" [ref=e67]
      - insertion [ref=e69]:
        - iframe [ref=e71]:
          
  - contentinfo [ref=e72]:
    - generic [ref=e77]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e78]
      - paragraph [ref=e79]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e80] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e82] [cursor=pointer]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from '../../otherTests/manageAdd';
  3  | 
  4  | test('add note', async ({page})=>{
  5  | 
> 6  |     await page.goto('https://practice.expandtesting.com/notes/app')
     |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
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
  24 |     await expect(logoutBtn).toBeVisible();
  25 | 
  26 |     page.getByRole('button',{name:'+ Add Note'}).click();
  27 | 
  28 |     const ddCategory = page.locator('select#category');
  29 |     ddCategory.selectOption({label:'Work'});
  30 | 
  31 |     page.locator('input#title').fill('My new note');
  32 |     const dummyNoteText = `This is just a dummy note text. There is no purpose
  33 |     of this text`;
  34 |     page.locator('textarea#description').fill(dummyNoteText);
  35 |   
  36 |     
  37 | })
```