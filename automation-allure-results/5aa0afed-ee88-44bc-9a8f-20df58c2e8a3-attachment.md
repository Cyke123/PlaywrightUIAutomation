# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\addNote.spec.js >> add note
- Location: tests\practiceApps\notesApp\addNote.spec.js:4:5

# Error details

```
Error: locator.click: Test ended.
Call log:
  - waiting for getByRole('button', { name: '+ Add Note' })
    - locator resolved to <button data-testid="add-new-note" class="btn btn-primary mt-3 mt-lg-0">+ Add Note</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div role="dialog" tabindex="-1" aria-modal="true" class="modal modal-background fade show bg-black bg-opacity-75">…</div> intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div role="dialog" tabindex="-1" aria-modal="true" class="modal modal-background fade show bg-black bg-opacity-75">…</div> intercepts pointer events
  - retrying click action
    - waiting 100ms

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
> 26 |     page.getByRole('button',{name:'+ Add Note'}).click();
     |                                                  ^ Error: locator.click: Test ended.
  27 | 
  28 |     const ddCategory = page.locator('select#category');
  29 |     ddCategory.selectOption({label:'Work'});
  30 | 
  31 |     await page.locator('input#title').fill('My new note');
  32 | 
  33 |     const dummyNoteText = `This is just a dummy note text. There is no purpose
  34 |     of this text`;
  35 |     await page.locator('textarea#description').fill(dummyNoteText);
  36 |   
  37 |     
  38 | })
```