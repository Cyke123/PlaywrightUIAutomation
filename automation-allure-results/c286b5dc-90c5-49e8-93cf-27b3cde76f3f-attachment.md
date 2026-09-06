# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\addNote.spec.js >> add note
- Location: tests\practiceApps\notesApp\addNote.spec.js:4:5

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for getByTestId('login-email')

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
  10 |     await removeAd(page);
  11 | 
  12 |     await expect(page.getByText('Welcome to Notes App')).toBeVisible();
  13 | 
  14 |     await page.getByRole('link',{name:'Login'}).click();
  15 | 
> 16 |     await page.getByTestId('login-email').fill('patnaik.arnabh43@gmail.com')
     |                                           ^ Error: locator.fill: Target page, context or browser has been closed
  17 |     await page.getByTestId('login-password').fill('patnaik.arnabh43@gmail.com')
  18 |     await page.getByTestId('login-submit').click();
  19 |     
  20 | })
```