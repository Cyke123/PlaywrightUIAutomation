import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('dynamic loading', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/dynamic-loading" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByRole('heading', {name:'Dynamically Loaded Page Elements'})).toBeVisible();

    await page.getByRole('link', {name:'Example 2:', exact:false}).click();


    await expect(page.getByRole('heading',
         {name:'Example 2: Element rendered after the fact'})).toBeVisible();


    await page.getByRole('button',{name:'Start'}).click();

    //await expect(page.getByRole('heading', {name:'Hello World!'})).toBeVisible({timeout:15000});
      await expect(page.getByText('Loading...')).not.toBeVisible({timeout:15000}); 




    


  
})