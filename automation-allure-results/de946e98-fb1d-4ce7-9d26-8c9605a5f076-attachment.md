# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\calculatorApp.spec.js >> BMI calculator app
- Location: tests\practiceApps\calculatorApp.spec.js:4:5

# Error details

```
TypeError: expect(Your BMI is 17.5 kg/m2 (Mild Thinness)).toContain(19.4) // indexOf

Matcher error: expected value must be a string if received value is a string

Expected has type:  number
Expected has value: 19.4
Received has type:  string
Received has value: "Your BMI is 17.5 kg/m2 (Mild Thinness)"
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
    - paragraph [ref=e34]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e35] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e36]:
      - insertion [ref=e38]:
        - generic [ref=e41]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e43]: Discover more
          - link "Get Study Guides" [ref=e44] [cursor=pointer]:
            - generic "Get Study Guides" [ref=e45]
            - img [ref=e47]
          - link "Download Productivity Apps" [ref=e49] [cursor=pointer]:
            - generic "Download Productivity Apps" [ref=e50]
            - img [ref=e52]
          - link "Try Prep Courses" [ref=e54] [cursor=pointer]:
            - generic "Try Prep Courses" [ref=e55]
            - img [ref=e57]
          - link "Compare Developer Tools" [ref=e59] [cursor=pointer]:
            - generic "Compare Developer Tools" [ref=e60]
            - img [ref=e62]
          - link "Learn Coding Online" [ref=e64] [cursor=pointer]:
            - generic "Learn Coding Online" [ref=e65]
            - img [ref=e67]
          - link "Calculators" [ref=e69] [cursor=pointer]:
            - generic "Calculators" [ref=e70]
            - img [ref=e72]
          - link "Calculator" [ref=e74] [cursor=pointer]:
            - generic "Calculator" [ref=e75]
            - img [ref=e77]
          - link "Try Project Software" [ref=e79] [cursor=pointer]:
            - generic "Try Project Software" [ref=e80]
            - img [ref=e82]
      - generic [ref=e86]:
        - navigation "breadcrumb mb-2" [ref=e87]:
          - list [ref=e88]:
            - listitem [ref=e89]:
              - link "Home" [ref=e90] [cursor=pointer]:
                - /url: /
            - listitem [ref=e91]: / BMI Calculator
        - heading "BMI Calculator App for Automation Testing Practice" [level=1] [ref=e92]
        - generic [ref=e93]:
          - generic [ref=e94]:
            - paragraph [ref=e95]:
              - text: Demo Body Mass index (BMI) Application for automated testing practice
              - link "Get Study Guides" [ref=e96] [cursor=pointer]:
                - img [ref=e98]
                - text: Get Study Guides
            - generic [ref=e100]:
              - generic [ref=e101]: Gender
              - combobox "Gender" [ref=e102]:
                - option "Female"
                - option "Male" [selected]
            - generic [ref=e103]:
              - generic [ref=e104]: "Age (ages: 2 - 120)"
              - 'spinbutton "Age (ages: 2 - 120)" [ref=e105]': "45"
            - generic [ref=e106]:
              - generic [ref=e107]: Height (cm)
              - spinbutton "Height (cm)" [ref=e108]: "200"
            - generic [ref=e109]:
              - generic [ref=e110]: Weight (kg)
              - spinbutton "Weight (kg)" [ref=e111]: "70"
            - insertion [ref=e113]:
              - generic [ref=e116]:
                - heading "These are topics related to the article that might interest you" [level=2] [ref=e118]: Discover more
                - link "Automation Testing resources" [ref=e119] [cursor=pointer]:
                  - generic "Automation Testing resources" [ref=e120]
                  - img [ref=e122]
                - link "Certification Mock Exams" [ref=e124] [cursor=pointer]:
                  - generic "Certification Mock Exams" [ref=e125]
                  - img [ref=e127]
                - link "Automation practice website" [ref=e129] [cursor=pointer]:
                  - generic "Automation practice website" [ref=e130]
                  - img [ref=e132]
                - link "WebdriverIO Training" [ref=e134] [cursor=pointer]:
                  - generic "WebdriverIO Training" [ref=e135]
                  - img [ref=e137]
                - link "API Testing tutorials" [ref=e139] [cursor=pointer]:
                  - generic "API Testing tutorials" [ref=e140]
                  - img [ref=e142]
                - link "Download Secure Browsers" [ref=e144] [cursor=pointer]:
                  - generic "Download Secure Browsers" [ref=e145]
                  - img [ref=e147]
                - link "API Testing Services" [ref=e149] [cursor=pointer]:
                  - generic "API Testing Services" [ref=e150]
                  - img [ref=e152]
                - link "Get Quality Software" [ref=e154] [cursor=pointer]:
                  - generic "Get Quality Software" [ref=e155]
                  - img [ref=e157]
            - generic [ref=e159]:
              - button "Calculate" [active] [ref=e160] [cursor=pointer]
              - button "Clear" [ref=e161] [cursor=pointer]
          - generic [ref=e162]:
            - generic [ref=e163]:
              - heading "Report" [level=2] [ref=e164]
              - paragraph [ref=e165]:
                - text: "Profile:"
                - generic [ref=e166]: Male, 45 (yr), 200 (cm), 70 (kg)
              - paragraph
              - text: Your BMI is 17.5 kg/m2 (Mild Thinness)
              - paragraph [ref=e167]: Your Body Fat is 0.0
            - img [ref=e169]:
              - generic [ref=e170]:
                - generic [ref=e181]:
                  - generic [ref=e182]: "16"
                  - generic [ref=e183]: "17"
                  - generic [ref=e184]: "18.5"
                  - generic [ref=e185]: "25"
                  - generic [ref=e186]: "30"
                  - generic [ref=e187]: "35"
                  - generic [ref=e188]: "40"
                - generic [ref=e189]:
                  - generic [ref=e190]: Underweight
                  - generic [ref=e191]: Normal
                  - generic [ref=e192]: Overweight
                  - generic [ref=e193]: Obesity
                - generic [ref=e195]: BMI = 17.5
      - insertion [ref=e197]:
        - generic [ref=e200]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e202]: Discover more
          - link "Upgrade Industrial Robotics" [ref=e203] [cursor=pointer]:
            - generic "Upgrade Industrial Robotics" [ref=e204]
            - img [ref=e206]
          - link "Compare Local Schools" [ref=e208] [cursor=pointer]:
            - generic "Compare Local Schools" [ref=e209]
            - img [ref=e211]
          - link "Get Reference Apps" [ref=e213] [cursor=pointer]:
            - generic "Get Reference Apps" [ref=e214]
            - img [ref=e216]
          - link "Try Organic Skincare" [ref=e218] [cursor=pointer]:
            - generic "Try Organic Skincare" [ref=e219]
            - img [ref=e221]
          - link "Earn Professional Certifications" [ref=e223] [cursor=pointer]:
            - generic "Earn Professional Certifications" [ref=e224]
            - img [ref=e226]
          - link "API Development Services" [ref=e228] [cursor=pointer]:
            - generic "API Development Services" [ref=e229]
            - img [ref=e231]
          - link "QA Training materials" [ref=e233] [cursor=pointer]:
            - generic "QA Training materials" [ref=e234]
            - img [ref=e236]
          - link "REST API Examples" [ref=e238] [cursor=pointer]:
            - generic "REST API Examples" [ref=e239]
            - img [ref=e241]
  - contentinfo [ref=e243]:
    - generic [ref=e248]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e249]
      - paragraph [ref=e250]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e251] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e253] [cursor=pointer]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from '../otherTests/manageAdd';
  3  | 
  4  | test('BMI calculator app', async ({page})=>{
  5  | 
  6  |     await page.goto('https://practice.expandtesting.com/bmi')
  7  |     console.log(await page.title());
  8  | 
  9  | 
  10 |     await removeAd(page);
  11 | 
  12 |     await expect(page.getByText('BMI Calculator App for Automation Testing Practice')).toBeVisible();
  13 | 
  14 |     const ddGender = page.locator('#gender');
  15 |     await ddGender.selectOption({label:'Male'});
  16 | 
  17 |     await page.locator('#age').fill('45');
  18 |     await page.locator('#height').fill('200');
  19 |     await page.getByText('Weight (kg)').fill('70');
  20 | 
  21 |     await page.getByRole('button',{name:'Calculate'}).click();
  22 | 
  23 |     const expectedBMI = 19.4;
  24 |     const message=await page.locator('#BMI').innerText();
  25 |     console.log("Message: "+message)
> 26 |     expect(message).toContain(expectedBMI);
     |                     ^ TypeError: expect(Your BMI is 17.5 kg/m2 (Mild Thinness)).toContain(19.4) // indexOf
  27 | 
  28 | 
  29 |   
  30 | })
```