import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('test hover', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/slow" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByText('Slow Resources page for Automation Testing Practice')).toBeVisible();

    const message = page.getByText('The slow task has finished. Thanks for waiting!');

    //await expect(message).toBeVisible({timeout:15000});

    await message.waitFor({state:'visible', timeout:15000}); 
})