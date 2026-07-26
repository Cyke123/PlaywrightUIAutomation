# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: otherTests\dynamicLoading.spec.js >> dynamic loading
- Location: tests\otherTests\dynamicLoading.spec.js:4:5

# Error details

```
Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://practice.expandtesting.com/
Call log:
  - navigating to "https://practice.expandtesting.com/", waiting until "load"

```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from './manageAdd';
  3  | 
  4  | test('dynamic loading', async ({page})=>{
  5  | 
> 6  |     await page.goto('https://practice.expandtesting.com/')
     |                ^ Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://practice.expandtesting.com/
  7  |     console.log(await page.title());
  8  | 
  9  |     await page.locator('//a[@href="/dynamic-loading" and text()="Try it out"]').click();
  10 | 
  11 |     await removeAd(page);
  12 | 
  13 |     await expect(page.getByRole('heading', {name:'Dynamically Loaded Page Elements'})).toBeVisible();
  14 | 
  15 |     await page.getByRole('link', {name:'Example 2:', exact:false}).click();
  16 | 
  17 | 
  18 |     await expect(page.getByRole('heading',
  19 |          {name:'Example 2: Element rendered after the fact'})).toBeVisible();
  20 | 
  21 | 
  22 |     await page.getByRole('button',{name:'Start'}).click();
  23 | 
  24 |     await expect(page.getByRole('heading', {name:'Hello World!'})).toBeVisible();
  25 |         
  26 | 
  27 | 
  28 | 
  29 | 
  30 |     
  31 | 
  32 | 
  33 |   
  34 | })
```