import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('test key presses', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/key-presses" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByText('Key Presses page for Automation Testing Practice')).toBeVisible();

    await page.keyboard.press('Enter');
    await expect(page.locator('p#result')).toHaveText('You entered: ENTER')
    await page.keyboard.press('ArrowUp');
    await expect(page.locator('p#result')).toHaveText('You entered: UP')
    await page.keyboard.press('ArrowDown');
    await expect(page.locator('p#result')).toHaveText('You entered: DOWN')
    await page.keyboard.press('Tab');
    await expect(page.locator('p#result')).toHaveText('You entered: TAB')
    await page.keyboard.press('Escape');
    await expect(page.locator('p#result')).toHaveText('You entered: ESCAPE')

    

    


})