import {test, expect} from '@playwright/test'
import { removeAd } from '../../otherTests/manageAdd';
import '../../../hooks/loginNotesApp.js'
import '../../../hooks/deleteNotesFromApp.js'

test('add note', async ({page})=>{

    const logoutBtn = page.getByRole('button',{name:'Logout'});
    await expect(logoutBtn).toBeVisible();


    const title = 'My new note'+Math.random();
    const dummyNoteText = `This is just a dummy note text. There is no purpose
    of this text`;
    const category = 'Work';


    await page.getByRole('button',{name:'+ Add Note'}).click();

    const ddCategory = page.locator('select#category');
    await ddCategory.selectOption({label:category});

    
    await page.locator('input#title').fill(title);

    
    await page.locator('textarea#description').fill(dummyNoteText);

    await page.getByRole('button',{name:'Create'}).click();

    await expect(page.getByText(title)).toBeVisible();
    await expect(page.getByText(dummyNoteText)).toBeVisible();

    const notes = page.locator('div[data-testid="note-card"]');

    if(await notes.count()>0){
        for (let i=0; i<await notes.count();i++){
            let text = await notes.nth(i).innerText();
            if(text.includes(title)){
                await notes.nth(i).locator('a[data-testid="note-view"]').click();
            }
        }
    }
   
})