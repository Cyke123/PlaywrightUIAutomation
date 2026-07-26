import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('test JS dialogs', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/js-dialogs" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByText('JavaScript Dialogs page for Automation Testing Practice')).toBeVisible();

    const jsAlert = page.locator('button#js-alert');
    const jsConfirm = page.locator('button#js-confirm');
    const jsPrompt = page.locator('button#js-prompt');


    page.on('dialog', async(dialog)=>{
        console.log(dialog.message())
        switch(dialog.type()){
            case 'alert': await dialog.accept();break;
            case 'confirm': await dialog.dismiss();break;
            case 'prompt': await dialog.accept('I accept');break;
        }
    })


    await jsAlert.click();
    console.log('Dialog Response: '+await page.locator('#dialog-response').innerText());
    await jsConfirm.click();
    console.log('Dialog Response: '+await page.locator('#dialog-response').innerText());
    await jsPrompt.click();
    console.log('Dialog Response: '+await page.locator('#dialog-response').innerText());
  
    

    


})