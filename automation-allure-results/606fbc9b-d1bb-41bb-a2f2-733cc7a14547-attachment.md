# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\addNote.spec.js >> add note
- Location: tests\practiceApps\notesApp\addNote.spec.js:4:5

# Error details

```
Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://practice.expandtesting.com/notes/app
Call log:
  - navigating to "https://practice.expandtesting.com/notes/app", waiting until "load"

```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from '../../otherTests/manageAdd';
  3  | 
  4  | test('add note', async ({page})=>{
  5  | 
> 6  |     await page.goto('https://practice.expandtesting.com/notes/app')
     |                ^ Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://practice.expandtesting.com/notes/app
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
  22 |     const logoutBtn = page.getByRole('button',{name:'Login'});
  23 | 
  24 |     await expect(logoutBtn).toBeVisible();
  25 | 
  26 |     page.getByRole('button',{name:'+ Add Note'}).click();
  27 | 
  28 |     const ddCategory = page.locator('select#category');
  29 |     ddCategory.selectOption({label:'Work'});
  30 | 
  31 |     page.locator('input#title').fill('My new note');
  32 |     const dummyNoteText = `This is just a dummy note text. There is no purpose
  33 |     of this text`;
  34 |     page.locator('textarea#description').fill(dummyNoteText);
  35 |   
  36 |     
  37 | })
```