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

Locator:  getByText('User Profile page for Automation Testing Practice')
Expected: visible
Received: undefined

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