# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: otherTests\infiniteScroll.spec.js >> scrollbar
- Location: tests\otherTests\infiniteScroll.spec.js:4:5

# Error details

```
Error: page.waitForTimeout: Test ended.
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from './manageAdd';
  3  | 
  4  | test('scrollbar', async ({page})=>{
  5  | 
  6  |     await page.goto('https://practice.expandtesting.com/')
  7  |     console.log(await page.title());
  8  | 
  9  |     await page.locator('//a[@href="/infinite-scroll" and text()="Try it out"]').click();
  10 | 
  11 |     await removeAd(page);
  12 | 
  13 |     await expect(page.getByText('Infinite Scroll page for Automation Testing Practice')).toBeVisible();
  14 | 
> 15 |     page.waitForTimeout(10000);
     |          ^ Error: page.waitForTimeout: Test ended.
  16 |     console.log('Num of records before scrolling: '+await page.locator('//b[contains(text(),"Timestamp :")]').count());
  17 | 
  18 |     await page.mouse.wheel(0,2000);
  19 |     page.waitForTimeout(10000);
  20 |     await page.mouse.wheel(0,2000);
  21 |     page.waitForTimeout(10000);
  22 |     await page.mouse.wheel(0,2000);
  23 |     page.waitForTimeout(10000);
  24 | 
  25 |     console.log('Num of records afters scrolling: '+await page.locator('//b[contains(text(),"Timestamp :")]').count());
  26 | 
  27 |   
  28 | })
```