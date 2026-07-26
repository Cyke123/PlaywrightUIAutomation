import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('scrollbar', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/infinite-scroll" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByText('Infinite Scroll page for Automation Testing Practice')).toBeVisible();

    await page.waitForTimeout(5000);
    console.log('Num of records before scrolling: '+await page.locator('//b[contains(text(),"Timestamp :")]').count());

    for(let i=0;i<3;i++){
        await Promise.all([page.waitForLoadState('networkidle'), page.mouse.wheel(0,2000)]);
    }


    console.log('Num of records afters scrolling: '+await page.locator('//b[contains(text(),"Timestamp :")]').count());

  
})