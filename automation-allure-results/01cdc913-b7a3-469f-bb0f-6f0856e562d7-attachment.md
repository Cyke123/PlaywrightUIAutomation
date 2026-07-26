# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: otherTests\hover.spec.js >> test hover
- Location: tests\otherTests\hover.spec.js:4:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('User Profile page for Automation Testing Practice')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('User Profile page for Automation Testing Practice')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - paragraph [ref=e3]:
    - link [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
      - text: PMP Practice
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: Training & Certification
  - banner [ref=e10]:
    - navigation [ref=e11]:
      - link [ref=e12] [cursor=pointer]:
        - /url: /
        - img [ref=e13]
        - text: Practice
      - generic [ref=e14]:
        - list [ref=e15]:
          - listitem [ref=e16]:
            - button [ref=e17] [cursor=pointer]: Demos
          - listitem [ref=e18]:
            - link [ref=e19] [cursor=pointer]:
              - /url: /#tools
              - text: Tools
          - listitem [ref=e20]:
            - link [ref=e21] [cursor=pointer]:
              - /url: /tips
              - text: Tips
          - listitem [ref=e22]:
            - link [ref=e23] [cursor=pointer]:
              - /url: /test-cases
              - text: Test Cases
          - listitem [ref=e24]:
            - link [ref=e25] [cursor=pointer]:
              - /url: /notes/api/api-docs/
              - text: API Testing
          - listitem [ref=e26]:
            - link [ref=e27] [cursor=pointer]:
              - /url: /about
              - text: About
        - link [ref=e28] [cursor=pointer]:
          - /url: https://istqb.expandtesting.com/
          - text: Free ISTQB Mock Exams
  - main [ref=e29]:
    - paragraph [ref=e34]:
      - text: Do you enjoy this platform? ❤️
      - link [ref=e35] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
        - text: Buy us a coffee
    - generic [ref=e36]:
      - insertion [ref=e38]:
        - generic [ref=e41]:
          - heading [level=2] [ref=e43]: Discover more
          - link [ref=e44] [cursor=pointer]:
            - generic [ref=e45]: Reference
            - img [ref=e47]
          - link [ref=e49] [cursor=pointer]:
            - generic [ref=e50]: Networking
            - img [ref=e52]
          - link [ref=e54] [cursor=pointer]:
            - generic [ref=e55]: Dictionaries & Encyclopedias
            - img [ref=e57]
          - link [ref=e59] [cursor=pointer]:
            - generic [ref=e60]: Development Tools
            - img [ref=e62]
          - link [ref=e64] [cursor=pointer]:
            - generic [ref=e65]: Training & Certification
            - img [ref=e67]
          - link [ref=e69] [cursor=pointer]:
            - generic [ref=e70]: Project Management
            - img [ref=e72]
          - link [ref=e74] [cursor=pointer]:
            - generic [ref=e75]: Computer Science
            - img [ref=e77]
          - link [ref=e79] [cursor=pointer]:
            - generic [ref=e80]: Internet Software
            - img [ref=e82]
      - generic [ref=e86]:
        - navigation [ref=e87]:
          - list [ref=e88]:
            - listitem [ref=e89]:
              - link [ref=e90] [cursor=pointer]:
                - /url: /
                - text: Home
            - listitem [ref=e91]: / Hovers
        - heading [level=1] [ref=e92]: Hovers page for Automation Testing Practice
        - paragraph [ref=e93]: Hover over the image for additional information
        - img [ref=e95]
        - img [ref=e97]
        - img [ref=e99]
      - insertion [ref=e101]:
        - generic [ref=e104]:
          - heading [level=2] [ref=e106]: Discover more
          - link [ref=e107] [cursor=pointer]:
            - generic [ref=e108]: Computers & Electronics
            - img [ref=e110]
          - link [ref=e112] [cursor=pointer]:
            - generic [ref=e113]: Programming
            - img [ref=e115]
          - link [ref=e117] [cursor=pointer]:
            - generic [ref=e118]: Software
            - img [ref=e120]
          - link [ref=e122] [cursor=pointer]:
            - generic [ref=e123]: IT & Technical Jobs
            - img [ref=e125]
          - link [ref=e127] [cursor=pointer]:
            - generic [ref=e128]: Web Apps & Online Tools
            - img [ref=e130]
          - link [ref=e132] [cursor=pointer]:
            - generic [ref=e133]: Factory Automation
            - img [ref=e135]
          - link [ref=e137] [cursor=pointer]:
            - generic [ref=e138]: Software Testing Courses
            - img [ref=e140]
          - link [ref=e142] [cursor=pointer]:
            - generic [ref=e143]: API Integration Solutions
            - img [ref=e145]
  - contentinfo [ref=e147]:
    - generic [ref=e152]:
      - heading [level=4] [ref=e153]: Practice Test Automation WebSite for Web UI and Rest API
      - paragraph [ref=e154]:
        - text: "Version: e64cd80e | Copyright"
        - link [ref=e155] [cursor=pointer]:
          - /url: https://expandtesting.com/
          - text: Expand Testing
        - text: "2026"
  - img [ref=e157] [cursor=pointer]
  - insertion [ref=e159]:
    - iframe [ref=e162]:
      - generic [ref=f35e2]:
        - link "Advertisement" [ref=f35e4] [cursor=pointer]:
          - /url: https://ad.doubleclick.net/pcs/click?xai=AKAOjsvISsEXzbP_QkbUY2WqPtvv3jit7RmgNUzjMcv4L13rkVq4Cm3I-bohpVV0_08CvYJjXDXqukLztfb9bGB98xaq-cmJyKeWFHHVEMLlBcz0LIZFVOcFTmfpi1bFI_KsxXuqnVa4w6EzTRH50MWXpX5jUoaeKVmHLqiWI_Wls-pmPP-Pos77fVffTrDsxxC5FnDPQV8FSwp8qFTW3sxmN8fVWNLqIrCnD4grK9XTp7h3BzL8XZRXiKLV2dXZ4HHJyi7ZoIRxit8kVwRuOv-TKDNp1-Uo0xSpkIy1Kkp24CrVi4h0E89KxsL6MREoJXUL9ZtfChj8jT14egQFdFZWh-pAlCjRhSk5dalZ5yOO_ArFM-bJQzLC697kF3sk_scWCTo2krl1Wua9spJny_omk2JsbREeKssIgP6G2wch_ufUbTi_Hpb6B594cgOgP6YtJRxiWk-Y5xUmewqMV4vAWyt8hy19nNI3_8Vcv86er2cqBkwDSfZvQb1AcBZ-uULhQELfphSNCsIppmuljqEwrSOKk8WCS8wJ7sSV0mSxm2YK4BnHt6Z6ELIWzraHblR24b38mLS8bLQUi0uiQNRrqlvhhpKE-hrf0oHzKegklLwn5dP87XLbcDBiigaogkOcMUqSDVoCSvIBXIaGQp9W6T3ZazNKy5_cXNQ-VxKunbq-nopXoglRGLlVtbQnSClyAAhr-nrmSmDVMEhPuhrkbyca2X3L1VnUyMOwx09Xg0c0nFSkCe27nd7hAON1hvY91J0wlqTZRsaYKbHx_M2mjVdTjd04a9t0SULTMbbOAp8EZEJKHVjtXOj7XyBk_dwIc6wRhccLjhwU_QNeOoqMMb1b9kVCZlPygVj66uNaQqCn22PdSfhiPwFYCa7wTk_u2B1DnGnfDGdiElI3CW6hmg-uGvLbnwWZ5i-4duzu4vE2tG0Ys7ncCmd2t444isWRvZ6G06v9XjXWrndHIqHcsp6B2WFJclgFi2p5dtySaUoB1LYjA4mqnjzRFHS40P62pICoejUAwbsCFca6i73fuLqzYsdz9skDmBR2qeZxjNfEmLoYzaYKwSFjD3ZwrUbjCaHvIGnCDo2E_13oF3w85KmWYTpYwS2GC5wKaF93rNQC_TBoNEPeeaR28wIY4Bx4IQW7PjDhKo3D0R307gaYeMjXwCYuSBKkDv8NNXvMOMhPAnBLU-ILXYPHnufq5EfAC2mM_8_3wv8kyImzFjbQQqyESZM-C9xmVe_LITFh0oT6uIff1ozwHpOJ2HukRo17DGutVpTJbVGTFIW1IIc9S6STDUqjfzsSa0j-itpeGftj_XRE_P4l98-eZVCdqcSifLWbRuiI_M4nYSUw8ZVDmpyBz1Ia-7SvKCqo5z7-Iunn3kwqvj4RDepYwK7UeaOpcCUqJpGXZD2Co_1_PapiMYkNaT9mJFS5KYmBdP8AXW_xZ7BbejVl_jftjW2mxWhEMfV_ABFGa-A6j0rlmkSZldZLHiLPb2Bd6H9UCD3Q0dwZhmaL5Gf3-T5PgRWG0cmqXb-QR67y1U2y_sZypu7e0r74rEecE-Lp2YRZLVLpoBtkrQ3As74X4YHv4uReyfrHYXO4sUyBVfZ7mOc66dIzxJoyptqMXaZdMFj5x1HUU4TrDer9HX9u-QL3_SzjSPcxYeKRQXbDIf6H2XPOQFeBOsz_fem6JZw7sOb7PVwGDJqi87smsdkDsRSOzwfewzsZVeQC396V6U4bpSQzr3Ns7M5-OhdbOGrc6hgte1IiavXJCP62tmWBH66GcEDN29mpmVsmXNqiZGJ2Ttcx85kH5mbupDiq-SNNGQHjRZU7ReTS6rpUvJDA1ww61dbER5HxH34KDc23gXuVzRNf8iwKQ8BHnPuGwaDWglZx7f6LOf30XlLvzamwTBjXLgrwQEOAhxNC1LpgoMdTEjJeJLwibH2QkP_I&sai=AMfl-YRAAqDff8k08gARAYGD6qzeuhVYZdebeO4qn8BkJPQZrVeAC4Q-6LU_NbpxPpfRWTWNWXASKDdp0L-nwl4RN0mx0mx2fjN8GNkqknXxW2yzqLcs9u5wB8WmF-aBB728d-bbbDjTEb6MvUnQjb9Cpnf_zNRO5ycFC_qNtw8zJlmMZJQUnQoFESMrevN5wuOg1RpPyV9qAU_YD60rzlmRPj-_bv9d7YS7FiVnJy9CmODZrT4TW_pVOooyAKxRozZcJvCHMrfTny_c-OUvxLiUGdx0E7g363I909kIrLBwpPP2Aq26_0J0FzNcqk2H42HSpTflb-zLCN1C1nv4UoSQBpSeiFwNih6ZG6Mr0-nXhHkby-xn_6bHvrxeBUsjrKEDkLNs8Di3x1GDdJ5fNL3xc8qygZ_SmEaSQ3psVMOQWHsEu20BsieLxF96Y3vl_TXeuOWeXi0XXO38ewVrUjAM83wm6EklrOrjctO_u6ndMKaorQ2Mv2MW-AyxKx9jlplTQkEv5o6mfCVu3N_J3tnqrWkR-4lOdvGcutqwCQGHC3vz66gHDtfnWSHi3ebeEET91M6WT9yA5PELMP8fAJK8r_b6E_ETFeUzKOabuirgyMyQ1mrcVXOtCN-bHmtwBHhfQSycBhyZISLc6TLTYIlBe0nBcvgvltxqvtnEstZhaiaIfO_6UxpNi-QLHwOaG1zOsJ6et5FQvctbkf-K27H9AoLijQp6AdusWUZyWivfM6icG4SE42UrmZ8bqnzUy2nx-XGuqhKIP2SvXLcs7q75xoIOnwHmtIbFRjguvB_o6_ctP3oIPt-dfhcoSjtSGIIle_QeZjg5gSx40GjeO4lLN5unw22j2peZVV5OPXtx35g_Q61o1tJJ_GLvDRMHq9mywBKvNM5KV63zrBHe05n1J8EbDU-lW9phhPoTrdjJ999obI_YF2-GTh7hJv2j&sig=Cg0ArKJSzLhfhuKzjKha&fbs_aeid=%5Bgw_fbsaeid%5D&crd=aHR0cHM6Ly9jaXRpLmNvbQ&urlfix=1&adurl=https://jobs.citi.com/employment/pune-maharashtra-india-technology-jobs/287/19627/1269750-1264418-8133375-1259229/4%3Fsource%3DAPPLICANT_SOURCE-3-266%26utm_source%3Drd_programmatic_display%26utm_medium%3Ddisplay%26utm_campaign%3Dglobal_technology%26utm_content%3Dnetwork%26utm_term%3D446023166
          - img "Advertisement" [ref=f35e5]
        - generic [ref=f35e6]:
          - generic:
            - img [ref=f35e10] [cursor=pointer]
            - button [ref=f35e12] [cursor=pointer]:
              - img [ref=f35e13]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from './manageAdd';
  3  | 
  4  | test('test hover', async ({page})=>{
  5  | 
  6  |     await page.goto('https://practice.expandtesting.com/')
  7  |     console.log(await page.title());
  8  | 
  9  |     await page.locator('//a[@href="/hovers" and text()="Try it out"]').click();
  10 | 
  11 |     await removeAd(page);
  12 | 
  13 |     await expect(page.getByText('Hovers page for Automation Testing Practice')).toBeVisible();
  14 | 
  15 |     const image1 = page.locator('img[data-testid="img-user-1"]');
  16 |     const test_after_hover = page.getByText('name: user1');
  17 | 
  18 |     console.log('Text visible before hover: '+await test_after_hover.isVisible())
  19 | 
  20 |     await image1.hover();
  21 | 
  22 |     console.log('Text visible after hover: '+await test_after_hover.isVisible())
  23 | 
  24 |     await page.locator('a[href="/users/1"]').click();
  25 | 
  26 |     await removeAd(page);
  27 | 
> 28 |     await expect(page.getByText('User Profile page for Automation Testing Practice')).toBeVisible();
     |                                                                                       ^ Error: expect(locator).toBeVisible() failed
  29 | })
```