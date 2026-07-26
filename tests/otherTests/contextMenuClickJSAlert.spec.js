import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('test context menu right click and accept JS alert', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/context-menu" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByText('Context Menu page for Automation Testing Practice')).toBeVisible();

    const contextMenu = page.locator('#hot-spot');

    page.on('dialog', async dialog=>{
        console.log(dialog.message());
        dialog.accept();
    })
    
    contextMenu.click({button:'right'});

    


})