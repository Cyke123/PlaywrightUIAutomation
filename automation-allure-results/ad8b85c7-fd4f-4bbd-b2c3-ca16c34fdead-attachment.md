# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\addNote.spec.js >> add note
- Location: tests\practiceApps\notesApp\addNote.spec.js:4:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'Login' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('button', { name: 'Login' })

```

```yaml
- paragraph:
  - link "PMP Practice":
    - /url: https://pmp.expandtesting.com/
  - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
  - link "Try Project Software":
    - img
    - text: Try Project Software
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
    - link "API Testing tools"
    - link "Learn Coding Online"
    - link "OAuth authentication service"
    - link "Playwright automation tips"
    - link "Postman API practice"
    - link "Earn Professional Certifications"
    - link "Try Project Software"
    - link "API Testing services"
  - navigation "breadcrumb mb-2":
    - list:
      - listitem:
        - link "Practice":
          - /url: /
      - listitem:
        - text: /
        - link "Home - My Notes - The App for Automation Testing Practice":
          - /url: /notes/app/
  - navigation:
    - link "MyNotes":
      - /url: /notes/app/
      - img
      - text: MyNotes
    - list:
      - listitem:
        - link "Profile":
          - /url: /notes/app/profile
      - listitem:
        - button "Logout"
  - textbox "Search notes..."
  - button "Search"
  - button "All"
  - button "Home•"
  - button "Work•"
  - button "Personal•"
  - button "+ Add Note"
  - heading "You don't have any notes in all categories" [level=4]
  - img "You don't have any notes in all categories"
  - insertion:
    - heading "These are topics related to the article that might interest you" [level=2]: Discover more
    - link "Download Productivity Apps"
    - link "Compare Local Schools"
    - link "Get Study Guides"
    - link "WebdriverIO framework guide"
    - link "Automation testing guide"
    - link "Compare Developer Tools"
    - link "Try Prep Courses"
    - link "Software Testing courses"
- contentinfo:
  - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4]
  - paragraph:
    - text: "Version: e64cd80e | Copyright"
    - link "Expand Testing":
      - /url: https://expandtesting.com/
    - text: "2026"
- img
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
  19 |     await page.locator('#password').fill('Cyke@123')
  20 |     await page.getByRole('button',{name:'Login'}).click();
  21 | 
  22 |     const logoutBtn = page.getByRole('button',{name:'Login'});
  23 | 
> 24 |     await expect(logoutBtn).toBeVisible();
     |                             ^ Error: expect(locator).toBeVisible() failed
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