import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('random number', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/random-number" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByText('Random Number for Automation Testing')).toBeVisible();

    const randomNumber_locator = page.locator('#randomNumber');
    const randomNumber = await randomNumber_locator.innerText();

    console.log(randomNumber)
    console.log(typeof randomNumber)

    if(Number(randomNumber)>0 && Number(randomNumber)<1){
        console.log('random number generated')
    }

  
})