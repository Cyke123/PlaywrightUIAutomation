# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\addNote.spec.js >> add note
- Location: tests\practiceApps\notesApp\addNote.spec.js:4:5

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link "Training & Certification" [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: Training & Certification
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
          - link "WebdriverIO framework guide" [ref=e44] [cursor=pointer]:
            - generic "WebdriverIO framework guide" [ref=e45]
            - img [ref=e47]
          - link "Standardized & Admissions Tests" [ref=e49] [cursor=pointer]:
            - generic "Standardized & Admissions Tests" [ref=e50]
            - img [ref=e52]
          - link "Factory Automation" [ref=e54] [cursor=pointer]:
            - generic "Factory Automation" [ref=e55]
            - img [ref=e57]
          - link "Training & Certification" [ref=e59] [cursor=pointer]:
            - generic "Training & Certification" [ref=e60]
            - img [ref=e62]
          - link "Automation practice platform" [ref=e64] [cursor=pointer]:
            - generic "Automation practice platform" [ref=e65]
            - img [ref=e67]
          - link "Application software demos" [ref=e69] [cursor=pointer]:
            - generic "Application software demos" [ref=e70]
            - img [ref=e72]
          - link "ISTQB mock exams" [ref=e74] [cursor=pointer]:
            - generic "ISTQB mock exams" [ref=e75]
            - img [ref=e77]
          - link "OAuth authentication service" [ref=e79] [cursor=pointer]:
            - generic "OAuth authentication service" [ref=e80]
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
              - button "+ Add Note" [active] [ref=e134] [cursor=pointer]
            - dialog [ref=e135]:
              - generic [ref=e136]:
                - generic [ref=e137]:
                  - generic [ref=e138]: Add new note
                  - button "Close" [ref=e139] [cursor=pointer]
                - generic [ref=e140]:
                  - generic [ref=e141]:
                    - generic [ref=e142]:
                      - generic [ref=e143]: "Category:"
                      - combobox "Category:" [ref=e144]:
                        - option "Home"
                        - option "Work" [selected]
                        - option "Personal"
                    - generic [ref=e146]:
                      - checkbox "Completed" [ref=e147]
                      - generic [ref=e148]: Completed
                    - generic [ref=e149]:
                      - generic [ref=e150]: "Title:"
                      - textbox "Title:" [ref=e151]
                    - generic [ref=e152]:
                      - generic [ref=e153]: "Description:"
                      - textbox "Description:" [ref=e154]
                  - generic [ref=e155]:
                    - button "Create" [ref=e156] [cursor=pointer]
                    - button "Cancel" [ref=e157] [cursor=pointer]
            - generic [ref=e161]:
              - heading "You don't have any notes in all categories" [level=4] [ref=e162]
              - img "You don't have any notes in all categories" [ref=e163]
      - insertion [ref=e165]:
        - generic [ref=e168]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e170]: Discover more
          - link "Primary & Secondary Schooling (K-12)" [ref=e171] [cursor=pointer]:
            - generic "Primary & Secondary Schooling (K-12)" [ref=e172]
            - img [ref=e174]
          - link "Automated API testing" [ref=e176] [cursor=pointer]:
            - generic "Automated API testing" [ref=e177]
            - img [ref=e179]
          - link "React application examples" [ref=e181] [cursor=pointer]:
            - generic "React application examples" [ref=e182]
            - img [ref=e184]
          - link "REST API examples" [ref=e186] [cursor=pointer]:
            - generic "REST API examples" [ref=e187]
            - img [ref=e189]
          - link "Playwright automation tips" [ref=e191] [cursor=pointer]:
            - generic "Playwright automation tips" [ref=e192]
            - img [ref=e194]
          - link "Programming" [ref=e196] [cursor=pointer]:
            - generic "Programming" [ref=e197]
            - img [ref=e199]
          - link "API Testing services" [ref=e201] [cursor=pointer]:
            - generic "API Testing services" [ref=e202]
            - img [ref=e204]
          - link "Project Management" [ref=e206] [cursor=pointer]:
            - generic "Project Management" [ref=e207]
            - img [ref=e209]
  - contentinfo [ref=e211]:
    - generic [ref=e216]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e217]
      - paragraph [ref=e218]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e219] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e221] [cursor=pointer]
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
> 32 |     await page.locator('input#title').fill();
     |                                       ^ Error: locator.fill: value: expected string, got undefined
  33 | 
  34 |     const dummyNoteText = `This is just a dummy note text. There is no purpose
  35 |     of this text`;
  36 |     await page.locator('textarea#description').fill(dummyNoteText);
  37 | 
  38 |     await page.getByRole('button',{name:'Create'}).click();
  39 | 
  40 |     const viewBtn = page.locator('//a[@type="View" and text()="View"]');
  41 |     await viewBtn.click();
  42 | 
  43 |     await expect(page.getByText(dummyNoteText)).toBeVisible();
  44 |     await expect(page.getByText(title)).toBeVisible();
  45 | 
  46 |     await page.getByRole('button',{name:'Delete'}).click();
  47 | 
  48 |     await page.getByRole('button',{name:'Delete'}).click();
  49 | 
  50 |   
  51 |     
  52 | })
```