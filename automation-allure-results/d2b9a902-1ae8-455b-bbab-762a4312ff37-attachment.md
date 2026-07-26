# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: otherTests\dynamicLoading.spec.js >> dynamic loading
- Location: tests\otherTests\dynamicLoading.spec.js:4:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Dynamically Loaded Page Elements')
Expected: visible
Error: strict mode violation: getByText('Dynamically Loaded Page Elements') resolved to 2 elements:
    1) <li aria-current="page" class="breadcrumb-item active">Dynamically↵          Loaded Page Elements</li> aka getByLabel('breadcrumb mb-').getByText('Dynamically Loaded Page')
    2) <h1>Dynamically Loaded Page Elements</h1> aka getByRole('heading', { name: 'Dynamically Loaded Page' })

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('Dynamically Loaded Page Elements')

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
    - generic [ref=e28]:
      - insertion:
        - iframe [ref=e30]:
          
    - paragraph [ref=e32]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e33] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e34]:
      - insertion [ref=e36]:
        - generic [ref=e39]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e41]: Discover more
          - link "Programming" [ref=e42] [cursor=pointer]:
            - generic "Programming" [ref=e43]
            - img [ref=e45]
          - link "Web Browsers" [ref=e47] [cursor=pointer]:
            - generic "Web Browsers" [ref=e48]
            - img [ref=e50]
          - link "Training & Certification" [ref=e52] [cursor=pointer]:
            - generic "Training & Certification" [ref=e53]
            - img [ref=e55]
          - link "Primary & Secondary Schooling (K-12)" [ref=e57] [cursor=pointer]:
            - generic "Primary & Secondary Schooling (K-12)" [ref=e58]
            - img [ref=e60]
          - link "Development Tools" [ref=e62] [cursor=pointer]:
            - generic "Development Tools" [ref=e63]
            - img [ref=e65]
          - link "Standardized & Admissions Tests" [ref=e67] [cursor=pointer]:
            - generic "Standardized & Admissions Tests" [ref=e68]
            - img [ref=e70]
          - link "Education" [ref=e72] [cursor=pointer]:
            - generic "Education" [ref=e73]
            - img [ref=e75]
          - link "Scripting Languages" [ref=e77] [cursor=pointer]:
            - generic "Scripting Languages" [ref=e78]
            - img [ref=e80]
      - generic [ref=e84]:
        - navigation "breadcrumb mb-2" [ref=e85]:
          - list [ref=e86]:
            - listitem [ref=e87]:
              - link "Home" [ref=e88] [cursor=pointer]:
                - /url: /
            - listitem [ref=e89]: / Dynamically Loaded Page Elements
        - heading "Dynamically Loaded Page Elements" [level=1] [ref=e90]
        - paragraph [ref=e91]: It's common to see an action get triggered that returns a result dynamically. It does not rely on the page to reload or finish loading. The page automatically gets updated (e.g. hiding elements, showing elements, updating copy, etc) through the use of JavaScript.
        - paragraph [ref=e92]: There are two examples. One in which an element already exists on the page but it is not displayed. And anonther where the element is not on the page and gets added in.
        - list [ref=e94]:
          - listitem [ref=e95]:
            - 'link "Example 1: Element on page that is hidden" [ref=e96] [cursor=pointer]':
              - /url: /dynamic-loading/1
          - listitem [ref=e97]:
            - 'link "Example 2: Element rendered after the fact" [ref=e98] [cursor=pointer]':
              - /url: /dynamic-loading/2
      - insertion [ref=e100]:
        - generic [ref=e103]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e105]: Discover more
          - link "Fun & Trivia" [ref=e106] [cursor=pointer]:
            - generic "Fun & Trivia" [ref=e107]
            - img [ref=e109]
          - link "Internet Software" [ref=e111] [cursor=pointer]:
            - generic "Internet Software" [ref=e112]
            - img [ref=e114]
          - link "Software" [ref=e116] [cursor=pointer]:
            - generic "Software" [ref=e117]
            - img [ref=e119]
          - link "IT & Technical Jobs" [ref=e121] [cursor=pointer]:
            - generic "IT & Technical Jobs" [ref=e122]
            - img [ref=e124]
          - link "Educational Resources" [ref=e126] [cursor=pointer]:
            - generic "Educational Resources" [ref=e127]
            - img [ref=e129]
          - link "Project Management" [ref=e131] [cursor=pointer]:
            - generic "Project Management" [ref=e132]
            - img [ref=e134]
          - link "Factory Automation" [ref=e136] [cursor=pointer]:
            - generic "Factory Automation" [ref=e137]
            - img [ref=e139]
          - link "Web Apps & Online Tools" [ref=e141] [cursor=pointer]:
            - generic "Web Apps & Online Tools" [ref=e142]
            - img [ref=e144]
  - contentinfo [ref=e146]:
    - generic [ref=e151]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e152]
      - paragraph [ref=e153]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e154] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e156] [cursor=pointer]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from './manageAdd';
  3  | 
  4  | test('dynamic loading', async ({page})=>{
  5  | 
  6  |     await page.goto('https://practice.expandtesting.com/')
  7  |     console.log(await page.title());
  8  | 
  9  |     await page.locator('//a[@href="/dynamic-loading" and text()="Try it out"]').click();
  10 | 
  11 |     await removeAd(page);
  12 | 
> 13 |     await expect(page.getByText('Dynamically Loaded Page Elements')).toBeVisible();
     |                                                                      ^ Error: expect(locator).toBeVisible() failed
  14 | 
  15 |     await page.getByRole('link', {name:'Example 2:', exact:false}).click();
  16 | 
  17 |     
  18 | 
  19 | 
  20 |     
  21 | 
  22 | 
  23 |   
  24 | })
```