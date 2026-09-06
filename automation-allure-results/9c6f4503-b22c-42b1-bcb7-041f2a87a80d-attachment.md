# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\addNote.spec.js >> add note
- Location: tests\practiceApps\notesApp\addNote.spec.js:6:5

# Error details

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
        - link "Automation practice website" [ref=e39] [cursor=pointer]:
          - generic "Automation practice website" [ref=e40]
          - img [ref=e42]
        - link "Playwright testing guide" [ref=e44] [cursor=pointer]:
          - generic "Playwright testing guide" [ref=e45]
          - img [ref=e47]
        - link "Earn Professional Certifications" [ref=e49] [cursor=pointer]:
          - generic "Earn Professional Certifications" [ref=e50]
          - img [ref=e52]
    - paragraph [ref=e55]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e56] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e57]:
      - generic:
        - insertion:
          - iframe [ref=e59]:
            
      - generic [ref=e62]:
        - navigation "breadcrumb mb-2" [ref=e63]:
          - list [ref=e64]:
            - listitem [ref=e65]:
              - link "Practice" [ref=e66] [cursor=pointer]:
                - /url: /
            - listitem [ref=e67]:
              - text: /
              - link "Home - My Notes - The App for Automation Testing Practice" [ref=e68] [cursor=pointer]:
                - /url: /notes/app/
        - generic [ref=e72]:
          - navigation [ref=e75]:
            - generic [ref=e76]:
              - link "MyNotes" [ref=e77] [cursor=pointer]:
                - /url: /notes/app/
                - img [ref=e78]
                - text: MyNotes
              - list [ref=e87]:
                - listitem [ref=e88]:
                  - link "Profile" [ref=e89] [cursor=pointer]:
                    - /url: /notes/app/profile
                - listitem [ref=e90]:
                  - button "Logout" [ref=e91] [cursor=pointer]
          - generic [ref=e93]:
            - generic [ref=e99]:
              - textbox "Search notes..." [ref=e100]
              - button "Search" [ref=e101] [cursor=pointer]
            - generic [ref=e102]:
              - generic [ref=e104]:
                - button "All" [ref=e105] [cursor=pointer]
                - button "Home•" [ref=e106] [cursor=pointer]
                - button "Work•" [ref=e107] [cursor=pointer]
                - button "Personal•" [ref=e108] [cursor=pointer]
              - button "+ Add Note" [ref=e110] [cursor=pointer]
            - generic [ref=e113]:
              - text: You have 0/3 notes completed in the all categories
              - link "Compare Local Schools" [ref=e114] [cursor=pointer]:
                - img [ref=e116]
                - text: Compare Local Schools
            - generic [ref=e118]:
              - generic [ref=e120]:
                - generic [ref=e121]: My new note0.9433030235546175
                - generic [ref=e122]:
                  - paragraph [ref=e123]:
                    - text: This is just a dummy note text. There is no purpose
                    - text: of this text
                  - paragraph [ref=e124]: September 5, 2026 at 18:56:55
                - generic [ref=e125]:
                  - checkbox [ref=e126]
                  - generic [ref=e127]:
                    - link "View" [ref=e128] [cursor=pointer]:
                      - /url: /notes/app/notes/6a9c65f7c02427029458748c
                    - button "Edit" [ref=e129] [cursor=pointer]
                    - button "Delete" [ref=e130] [cursor=pointer]
              - generic [ref=e132]:
                - generic [ref=e133]: w3e3e3e3
                - generic [ref=e134]:
                  - paragraph [ref=e135]: sssssssssssss34343434343s
                  - paragraph [ref=e136]: September 5, 2026 at 15:23:46
                - generic [ref=e137]:
                  - checkbox [ref=e138]
                  - generic [ref=e139]:
                    - link "View" [ref=e140] [cursor=pointer]:
                      - /url: /notes/app/notes/6a9c3402c024270294586af3
                    - button "Edit" [ref=e141] [cursor=pointer]
                    - button "Delete" [ref=e142] [cursor=pointer]
              - generic [ref=e144]:
                - generic [ref=e145]: sss4444
                - generic [ref=e146]:
                  - paragraph [ref=e147]: ewew
                  - paragraph [ref=e148]: September 5, 2026 at 15:23:18
                - generic [ref=e149]:
                  - checkbox [ref=e150]
                  - generic [ref=e151]:
                    - link "View" [ref=e152] [cursor=pointer]:
                      - /url: /notes/app/notes/6a9c33e6c024270294586aae
                    - button "Edit" [ref=e153] [cursor=pointer]
                    - button "Delete" [ref=e154] [cursor=pointer]
      - generic:
        - insertion:
          - iframe [ref=e156]:
            
  - contentinfo [ref=e157]:
    - generic [ref=e162]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e163]
      - paragraph [ref=e164]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e165] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e167] [cursor=pointer]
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