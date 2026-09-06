# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\addNote.spec.js >> add note
- Location: tests\practiceApps\notesApp\addNote.spec.js:4:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Delete' }) resolved to 2 elements:
    1) <button data-testid="note-delete" class="btn btn-outline-danger">Delete</button> aka locator('[data-testid="note-delete"]')
    2) <button type="button" class="btn btn-danger" data-testid="note-delete-confirm">Delete</button> aka locator('[data-testid="note-delete-confirm"]')

Call log:
  - waiting for getByRole('button', { name: 'Delete' })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link "Compare Developer Tools" [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: Compare Developer Tools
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
          - link "Upgrade Industrial Robotics" [ref=e44] [cursor=pointer]:
            - generic "Upgrade Industrial Robotics" [ref=e45]
            - img [ref=e47]
          - link "Get Quality Software" [ref=e49] [cursor=pointer]:
            - generic "Get Quality Software" [ref=e50]
            - img [ref=e52]
          - link "Download Secure Browsers" [ref=e54] [cursor=pointer]:
            - generic "Download Secure Browsers" [ref=e55]
            - img [ref=e57]
          - link "Explore Scripting Courses" [ref=e59] [cursor=pointer]:
            - generic "Explore Scripting Courses" [ref=e60]
            - img [ref=e62]
          - link "Learn Coding Online" [ref=e64] [cursor=pointer]:
            - generic "Learn Coding Online" [ref=e65]
            - img [ref=e67]
          - link "Compare Developer Tools" [ref=e69] [cursor=pointer]:
            - generic "Compare Developer Tools" [ref=e70]
            - img [ref=e72]
          - link "Download Productivity Apps" [ref=e74] [cursor=pointer]:
            - generic "Download Productivity Apps" [ref=e75]
            - img [ref=e77]
      - generic [ref=e81]:
        - navigation "breadcrumb mb-2" [ref=e82]:
          - list [ref=e83]:
            - listitem [ref=e84]:
              - link "Practice" [ref=e85] [cursor=pointer]:
                - /url: /
            - listitem [ref=e86]:
              - text: /
              - link "Home - My Notes - The App for Automation Testing Practice" [ref=e87] [cursor=pointer]:
                - /url: /notes/app/
        - generic [ref=e91]:
          - navigation [ref=e94]:
            - generic [ref=e95]:
              - link "MyNotes" [ref=e96] [cursor=pointer]:
                - /url: /notes/app/
                - img [ref=e97]
                - text: MyNotes
              - list [ref=e106]:
                - listitem [ref=e107]:
                  - link "Profile" [ref=e108] [cursor=pointer]:
                    - /url: /notes/app/profile
                - listitem [ref=e109]:
                  - button "Logout" [ref=e110] [cursor=pointer]
          - generic [ref=e113]:
            - generic [ref=e114]: My new note
            - generic [ref=e115]:
              - paragraph [ref=e116]:
                - text: This is just a dummy note text. There is no purpose
                - text: of this text
              - paragraph [ref=e117]: September 5, 2026 at 15:14:12
            - generic [ref=e118]:
              - checkbox [ref=e119]
              - generic [ref=e120]:
                - button "Edit" [ref=e121] [cursor=pointer]
                - button "Delete" [active] [ref=e122] [cursor=pointer]
                - dialog [ref=e123]:
                  - generic [ref=e124]:
                    - generic [ref=e125]:
                      - generic [ref=e126]: Delete note?
                      - button "Close" [ref=e127] [cursor=pointer]
                    - generic [ref=e128]: My new note
                    - generic [ref=e129]:
                      - button "Delete" [ref=e130] [cursor=pointer]
                      - button "Cancel" [ref=e131] [cursor=pointer]
      - insertion [ref=e133]:
        - generic [ref=e136]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e138]: Discover more
          - link "Get Quality Software" [ref=e139] [cursor=pointer]:
            - generic "Get Quality Software" [ref=e140]
            - img [ref=e142]
          - link "Explore Scripting Courses" [ref=e144] [cursor=pointer]:
            - generic "Explore Scripting Courses" [ref=e145]
            - img [ref=e147]
          - link "Compare Developer Tools" [ref=e149] [cursor=pointer]:
            - generic "Compare Developer Tools" [ref=e150]
            - img [ref=e152]
          - link "Download Productivity Apps" [ref=e154] [cursor=pointer]:
            - generic "Download Productivity Apps" [ref=e155]
            - img [ref=e157]
          - link "Learn Coding Online" [ref=e159] [cursor=pointer]:
            - generic "Learn Coding Online" [ref=e160]
            - img [ref=e162]
          - link "Upgrade Industrial Robotics" [ref=e164] [cursor=pointer]:
            - generic "Upgrade Industrial Robotics" [ref=e165]
            - img [ref=e167]
          - link "Download Secure Browsers" [ref=e169] [cursor=pointer]:
            - generic "Download Secure Browsers" [ref=e170]
            - img [ref=e172]
  - contentinfo [ref=e174]:
    - generic [ref=e179]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e180]
      - paragraph [ref=e181]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e182] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e184] [cursor=pointer]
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
  22 |     const logoutBtn = page.getByRole('button',{name:'Logout'});
  23 | 
  24 |     await expect(logoutBtn).toBeVisible();
  25 | 
  26 |     await page.getByRole('button',{name:'+ Add Note'}).click();
  27 | 
  28 |     const ddCategory = page.locator('select#category');
  29 |     await ddCategory.selectOption({label:'Work'});
  30 | 
  31 |     const title = 'My new note';
  32 |     await page.locator('input#title').fill(title);
  33 | 
  34 |     const dummyNoteText = `This is just a dummy note text. There is no purpose
  35 |     of this text`;
  36 |     await page.locator('textarea#description').fill(dummyNoteText);
  37 | 
  38 |     await page.getByRole('button',{name:'Create'}).click();
  39 | 
  40 |     const viewBtn = page.locator('//a[@type="button" and text()="View"]');
  41 |     await viewBtn.click();
  42 | 
  43 |     await expect(page.getByText(dummyNoteText)).toBeVisible();
  44 |     await expect(page.getByText(title)).toBeVisible();
  45 | 
  46 |     await page.getByRole('button',{name:'Delete'}).click();
  47 | 
> 48 |     await page.getByRole('button',{name:'Delete'}).click();
     |                                                    ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Delete' }) resolved to 2 elements:
  49 | 
  50 |   
  51 |     
  52 | })
```