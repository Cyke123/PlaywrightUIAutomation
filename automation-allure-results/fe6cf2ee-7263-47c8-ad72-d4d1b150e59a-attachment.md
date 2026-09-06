# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\addNote.spec.js >> add note
- Location: tests\practiceApps\notesApp\addNote.spec.js:4:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('//a[@type="View" and text()="View"]')
    - waiting for" https://practice.expandtesting.com/notes/app" navigation to finish...
    - navigated to "https://practice.expandtesting.com/notes/app"
    - waiting for" https://practice.expandtesting.com/notes/app/notes/6a9c26abc02427029458674d" navigation to finish...
    - navigated to "https://practice.expandtesting.com/notes/app/notes/6a9c26abc02427029458674d"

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
  32 |     await page.locator('input#title').fill();
  33 | 
  34 |     const dummyNoteText = `This is just a dummy note text. There is no purpose
  35 |     of this text`;
  36 |     await page.locator('textarea#description').fill(dummyNoteText);
  37 | 
  38 |     await page.getByRole('button',{name:'Create'}).click();
  39 | 
> 40 |     const viewBtn = page.locator('//a[@type="View" and text()="View"]');
     |                   ^ Error: locator.click: Target page, context or browser has been closed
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