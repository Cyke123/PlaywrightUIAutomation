# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\logoutFromNoteApp.spec.js >> login success
- Location: tests\practiceApps\notesApp\logoutFromNoteApp.spec.js:4:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('a[href="/notes/app/login"]')

```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from '../../otherTests/manageAdd';
  3  | 
  4  | test('login success', async ({page})=>{
  5  | 
  6  | 
> 7  |     await page.locator('a[href="/notes/app/login"]').click();
     |                                                      ^ Error: locator.click: Test timeout of 30000ms exceeded.
  8  | 
  9  |     await expect(page.getByText('Login with Google')).toBeVisible();
  10 | 
  11 |     await page.locator('#email').fill('patnaik.arnabh43@gmail.com');
  12 |     await page.locator('#password').fill('Cyke@123')
  13 |     await page.getByRole('button',{name:'Login'}).click();
  14 | 
  15 |     const logoutBtn = page.getByRole('button',{name:'Logout'});
  16 | 
  17 |     await logoutBtn.click();
  18 | 
  19 |     await expect(page.locator('a[href="/notes/app/register"]')).toBeVisible();
  20 | 
  21 |     
  22 | })
```