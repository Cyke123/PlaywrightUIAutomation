import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('dynamically added element', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/add-remove-elements" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByText('Add/Remove Elements page for Automation Testing Practice')).toBeVisible();

    const dynamicElement = page.getByRole('button', {name:'Delete'})

    await expect(dynamicElement).not.toBeVisible();

    console.log('No. of new elements before click "Add Element" : '+await dynamicElement.count());

    await page.getByRole('button', {name:'Add Element'}).click();

    await expect(dynamicElement).toBeVisible();

    console.log('No. of new elements after click "Add Element" : '+await dynamicElement.count());

    await dynamicElement.click();

    await expect(dynamicElement).not.toBeVisible();

    console.log('No. of new elements after click "Delete" : '+await dynamicElement.count());


})