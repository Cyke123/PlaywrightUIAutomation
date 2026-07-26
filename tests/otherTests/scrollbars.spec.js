import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('scrollbar', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/scrollbars" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByText('Scrollbars page for Automation Testing Practice')).toBeVisible();

    const hiding_button = page.getByRole('button',{name:'Hiding Button'})

    const scrollbar = page.locator('div[style*="height:150px"][style*="width:300px"]');

    await scrollbar.focus();
    await scrollbar.press('ArrowRight');
    await scrollbar.press('ArrowRight');
    await scrollbar.press('ArrowDown');
    await scrollbar.press('ArrowDown');

    await hiding_button.click();

  
})