import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('test hover', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/hovers" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByText('Hovers page for Automation Testing Practice')).toBeVisible();

    const image1 = page.locator('img[data-testid="img-user-1"]');
    const test_after_hover = page.getByText('name: user1');

    console.log('Text visible before hover: '+await test_after_hover.isVisible())

    await image1.hover();

    console.log('Text visible after hover: '+await test_after_hover.isVisible())

    await page.locator('a[href="/users/1"]').click();

    //await removeAd(page);

    //await expect(page.getByText('User Profile page for Automation Testing Practice')).toBeVisible();
})