# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\addNote.spec.js >> add note
- Location: tests\practiceApps\notesApp\addNote.spec.js:6:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('This is just a dummy note text. There is no purpose\n    of this text')
Expected: visible
Error: strict mode violation: getByText('This is just a dummy note text. There is no purpose\n    of this text') resolved to 2 elements:
    1) <p class="card-text" data-testid="note-card-description">…</p> aka locator('[data-testid="note-card-description"]').first()
    2) <p class="card-text" data-testid="note-card-description">…</p> aka locator('[data-testid="note-card-description"]').nth(1)

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('This is just a dummy note text. There is no purpose\n    of this text')

```

```
ReferenceError: title is not defined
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
        - link "Playwright testing guide" [ref=e35] [cursor=pointer]:
          - generic "Playwright testing guide" [ref=e36]
          - img [ref=e38]
        - link "Selenium testing tutorial" [ref=e40] [cursor=pointer]:
          - generic "Selenium testing tutorial" [ref=e41]
          - img [ref=e43]
        - link "Software testing tools" [ref=e45] [cursor=pointer]:
          - generic "Software testing tools" [ref=e46]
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
              - link "Practice" [ref=e62] [cursor=pointer]:
                - /url: /
            - listitem [ref=e63]:
              - text: /
              - link "Home - My Notes - The App for Automation Testing Practice" [ref=e64] [cursor=pointer]:
                - /url: /notes/app/
        - generic [ref=e68]:
          - navigation [ref=e71]:
            - generic [ref=e72]:
              - link "MyNotes" [ref=e73] [cursor=pointer]:
                - /url: /notes/app/
                - img [ref=e74]
                - text: MyNotes
              - list [ref=e83]:
                - listitem [ref=e84]:
                  - link "Profile" [ref=e85] [cursor=pointer]:
                    - /url: /notes/app/profile
                - listitem [ref=e86]:
                  - button "Logout" [ref=e87] [cursor=pointer]
          - generic [ref=e89]:
            - generic [ref=e95]:
              - textbox "Search notes..." [ref=e96]
              - button "Search" [ref=e97] [cursor=pointer]
            - generic [ref=e98]:
              - generic [ref=e100]:
                - button "All" [ref=e101] [cursor=pointer]
                - button "Home•" [ref=e102] [cursor=pointer]
                - button "Work•" [ref=e103] [cursor=pointer]
                - button "Personal•" [ref=e104] [cursor=pointer]
              - button "+ Add Note" [ref=e106] [cursor=pointer]
            - generic [ref=e109]: You have 0/4 notes completed in the all categories
            - generic [ref=e110]:
              - generic [ref=e112]:
                - generic [ref=e113]: My new note0.42728477278957133
                - generic [ref=e114]:
                  - paragraph [ref=e115]:
                    - text: This is just a dummy note text. There is no purpose
                    - text: of this text
                  - paragraph [ref=e116]: September 5, 2026 at 18:57:14
                - generic [ref=e117]:
                  - checkbox [ref=e118]
                  - generic [ref=e119]:
                    - link "View" [ref=e120] [cursor=pointer]:
                      - /url: /notes/app/notes/6a9c660ac02427029458749b
                    - button "Edit" [ref=e121] [cursor=pointer]
                    - button "Delete" [ref=e122] [cursor=pointer]
              - generic [ref=e124]:
                - generic [ref=e125]: My new note0.9433030235546175
                - generic [ref=e126]:
                  - paragraph [ref=e127]:
                    - text: This is just a dummy note text. There is no purpose
                    - text: of this text
                  - paragraph [ref=e128]: September 5, 2026 at 18:56:55
                - generic [ref=e129]:
                  - checkbox [ref=e130]
                  - generic [ref=e131]:
                    - link "View" [ref=e132] [cursor=pointer]:
                      - /url: /notes/app/notes/6a9c65f7c02427029458748c
                    - button "Edit" [ref=e133] [cursor=pointer]
                    - button "Delete" [ref=e134] [cursor=pointer]
              - generic [ref=e136]:
                - generic [ref=e137]: w3e3e3e3
                - generic [ref=e138]:
                  - paragraph [ref=e139]: sssssssssssss34343434343s
                  - paragraph [ref=e140]: September 5, 2026 at 15:23:46
                - generic [ref=e141]:
                  - checkbox [ref=e142]
                  - generic [ref=e143]:
                    - link "View" [ref=e144] [cursor=pointer]:
                      - /url: /notes/app/notes/6a9c3402c024270294586af3
                    - button "Edit" [ref=e145] [cursor=pointer]
                    - button "Delete" [ref=e146] [cursor=pointer]
              - generic [ref=e148]:
                - generic [ref=e149]: sss4444
                - generic [ref=e150]:
                  - paragraph [ref=e151]: ewew
                  - paragraph [ref=e152]: September 5, 2026 at 15:23:18
                - generic [ref=e153]:
                  - checkbox [ref=e154]
                  - generic [ref=e155]:
                    - link "View" [ref=e156] [cursor=pointer]:
                      - /url: /notes/app/notes/6a9c33e6c024270294586aae
                    - button "Edit" [ref=e157] [cursor=pointer]
                    - button "Delete" [ref=e158] [cursor=pointer]
      - generic:
        - insertion:
          - iframe [ref=e160]:
            
  - contentinfo [ref=e161]:
    - generic [ref=e166]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e167]
      - paragraph [ref=e168]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e169] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e171] [cursor=pointer]
```

# Test source

```ts
  1  | import {test} from '@playwright/test'
  2  | 
  3  | test.afterEach(async ({page})=>{
  4  | 
  5  |     const notes = page.locator('div[data-testid="note-card"]');
  6  | 
  7  |     
  8  |     if(await notes.count()>0){
  9  |         for (let i=0; i<await notes.count();i++){
  10 |             let text = await notes.nth(i).innerText();
> 11 |             if(text.includes(title)){
     |                              ^ ReferenceError: title is not defined
  12 |                 await notes.nth(i).locator('a[data-testid="note-view"]').click();
  13 |             }
  14 |         }
  15 |     }
  16 | 
  17 |     await page.locator('button[data-testid="note-delete"]').click();
  18 |     await page.locator('button[data-testid="note-delete-confirm"]').click();
  19 |     
  20 | })
```