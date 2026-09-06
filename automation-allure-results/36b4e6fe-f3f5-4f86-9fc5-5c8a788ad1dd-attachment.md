# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\addNote.spec.js >> add note
- Location: tests\practiceApps\notesApp\addNote.spec.js:5:5

# Error details

```
Error: locator.click: Error: strict mode violation: locator('//a[@type="button" and text()="View"]') resolved to 3 elements:
    1) <a type="button" data-testid="note-view" class="btn btn-outline-primary me-1" href="/notes/app/notes/6a9c42c5c024270294586b90">View</a> aka locator('[data-testid="note-view"]').first()
    2) <a type="button" data-testid="note-view" class="btn btn-outline-primary me-1" href="/notes/app/notes/6a9c3402c024270294586af3">View</a> aka locator('[data-testid="note-view"]').nth(1)
    3) <a type="button" data-testid="note-view" class="btn btn-outline-primary me-1" href="/notes/app/notes/6a9c33e6c024270294586aae">View</a> aka locator('[data-testid="note-view"]').nth(2)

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
    - link "Earn Professional Certifications" [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: Earn Professional Certifications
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
        - link "Automation testing guide" [ref=e39] [cursor=pointer]:
          - generic "Automation testing guide" [ref=e40]
          - img [ref=e42]
        - link "Earn Professional Certifications" [ref=e44] [cursor=pointer]:
          - generic "Earn Professional Certifications" [ref=e45]
          - img [ref=e47]
        - link "OAuth authentication service" [ref=e49] [cursor=pointer]:
          - generic "OAuth authentication service" [ref=e50]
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
          - dialog [ref=e109]:
            - generic [ref=e110]:
              - generic [ref=e111]:
                - generic [ref=e112]: Add new note
                - button "Close" [ref=e113] [cursor=pointer]
              - generic [ref=e114]:
                - generic [ref=e115]:
                  - generic [ref=e116]:
                    - generic [ref=e117]: "Category:"
                    - combobox "Category:" [ref=e118]:
                      - option "Home"
                      - option "Work" [selected]
                      - option "Personal"
                  - generic [ref=e120]:
                    - checkbox "Completed" [ref=e121]
                    - generic [ref=e122]: Completed
                  - generic [ref=e123]:
                    - generic [ref=e124]: "Title:"
                    - textbox "Title:" [ref=e125]: My new note
                  - generic [ref=e126]:
                    - generic [ref=e127]: "Description:"
                    - textbox "Description:" [ref=e128]: This is just a dummy note text. There is no purpose of this text
                - generic [ref=e129]:
                  - status [ref=e130]:
                    - generic [ref=e131]: Loading...
                  - button "Cancel" [ref=e132] [cursor=pointer]
          - generic [ref=e135]: You have 0/3 notes completed in the all categories
          - generic [ref=e136]:
            - generic [ref=e138]:
              - generic [ref=e139]: My new note
              - generic [ref=e140]:
                - paragraph [ref=e141]:
                  - text: This is just a dummy note text. There is no purpose
                  - text: of this text
                - paragraph [ref=e142]: September 5, 2026 at 16:26:45
              - generic [ref=e143]:
                - checkbox [ref=e144]
                - generic [ref=e145]:
                  - link "View" [ref=e146] [cursor=pointer]:
                    - /url: /notes/app/notes/6a9c42c5c024270294586b90
                  - button "Edit" [ref=e147] [cursor=pointer]
                  - button "Delete" [ref=e148] [cursor=pointer]
            - generic [ref=e150]:
              - generic [ref=e151]: w3e3e3e3
              - generic [ref=e152]:
                - paragraph [ref=e153]: sssssssssssss34343434343s
                - paragraph [ref=e154]: September 5, 2026 at 15:23:46
              - generic [ref=e155]:
                - checkbox [ref=e156]
                - generic [ref=e157]:
                  - link "View" [ref=e158] [cursor=pointer]:
                    - /url: /notes/app/notes/6a9c3402c024270294586af3
                  - button "Edit" [ref=e159] [cursor=pointer]
                  - button "Delete" [ref=e160] [cursor=pointer]
            - generic [ref=e162]:
              - generic [ref=e163]: sss4444
              - generic [ref=e164]:
                - paragraph [ref=e165]: ewew
                - paragraph [ref=e166]: September 5, 2026 at 15:23:18
              - generic [ref=e167]:
                - checkbox [ref=e168]
                - generic [ref=e169]:
                  - link "View" [ref=e170] [cursor=pointer]:
                    - /url: /notes/app/notes/6a9c33e6c024270294586aae
                  - button "Edit" [ref=e171] [cursor=pointer]
                  - button "Delete" [ref=e172] [cursor=pointer]
  - contentinfo [ref=e173]:
    - generic [ref=e178]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e179]
      - paragraph [ref=e180]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e181] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e183] [cursor=pointer]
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
     |                   ^ Error: locator.click: Error: strict mode violation: locator('//a[@type="button" and text()="View"]') resolved to 3 elements:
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