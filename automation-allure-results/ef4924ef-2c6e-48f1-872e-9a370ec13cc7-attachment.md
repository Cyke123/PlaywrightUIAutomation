# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\addNote.spec.js >> add note
- Location: tests\practiceApps\notesApp\addNote.spec.js:5:5

# Error details

```
Error: locator.click: Error: strict mode violation: locator('//a[@type="button" and text()="View"]') resolved to 2 elements:
    1) <a type="button" data-testid="note-view" class="btn btn-outline-primary me-1" href="/notes/app/notes/6a9c3402c024270294586af3">View</a> aka locator('[data-testid="note-view"]').first()
    2) <a type="button" data-testid="note-view" class="btn btn-outline-primary me-1" href="/notes/app/notes/6a9c33e6c024270294586aae">View</a> aka locator('[data-testid="note-view"]').nth(1)

Call log:
  - waiting for locator('//a[@type="button" and text()="View"]')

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
          
      - navigation "breadcrumb mb-2" [ref=e43]:
        - list [ref=e44]:
          - listitem [ref=e45]:
            - link "Practice" [ref=e46] [cursor=pointer]:
              - /url: /
          - listitem [ref=e47]:
            - text: /
            - link "Home - My Notes - The App for Automation Testing Practice" [ref=e48] [cursor=pointer]:
              - /url: /notes/app/
      - insertion [ref=e50]:
        - iframe [ref=e52]:
          
  - contentinfo [ref=e53]:
    - generic [ref=e58]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e59]
      - paragraph [ref=e60]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e61] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from '../../otherTests/manageAdd';
  3  | import '../../../hooks/openNotesApp.js'
  4  | 
  5  | test('add note', async ({page})=>{
  6  | 
  7  |     await page.locator('a[href="/notes/app/login"]').click();
  8  | 
  9  |     await expect(page.getByText('Login with Google')).toBeVisible();
  10 | 
  11 |     await page.locator('#email').fill('patnaik.arnabh43@gmail.com');
  12 |     await page.locator('#password').fill('Cyke@123')
  13 |     await page.getByRole('button',{name:'Login'}).click();
  14 | 
  15 |     const logoutBtn = page.getByRole('button',{name:'Logout'});
  16 | 
  17 |     await expect(logoutBtn).toBeVisible();
  18 | 
  19 |     await page.getByRole('button',{name:'+ Add Note'}).click();
  20 | 
  21 |     const ddCategory = page.locator('select#category');
  22 |     await ddCategory.selectOption({label:'Work'});
  23 | 
  24 |     const title = 'My new note';
  25 |     await page.locator('input#title').fill(title);
  26 | 
  27 |     const dummyNoteText = `This is just a dummy note text. There is no purpose
  28 |     of this text`;
  29 |     await page.locator('textarea#description').fill(dummyNoteText);
  30 | 
  31 |     await page.getByRole('button',{name:'Create'}).click();
  32 | 
  33 |     const viewBtn = page.locator('//a[@type="button" and text()="View"]');
> 34 |     await viewBtn.click();
     |                   ^ Error: locator.click: Error: strict mode violation: locator('//a[@type="button" and text()="View"]') resolved to 2 elements:
  35 | 
  36 |     await expect(page.getByText(dummyNoteText)).toBeVisible();
  37 |     await expect(page.getByText(title)).toBeVisible();
  38 | 
  39 |     await page.locator('button[data-testid="note-delete"]').click();
  40 | 
  41 |     await page.locator('button[data-testid="note-delete-confirm"]').click();
  42 | 
  43 |   
  44 |     
  45 | })
```