import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('checkbox', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/checkboxes" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByText('Sample Checkboxes page for practice test automation')).toBeVisible();

    const checkbox1 = page.getByLabel('Checkbox 1');
    const checkbox2 = page.getByLabel('Checkbox 2');

    console.log("checkbox status before");
    console.log("======================");

    console.log("Checkbox1: "+await checkbox1.isChecked());
    console.log("Checkbox2: "+await checkbox2.isChecked());

    await checkbox1.check();
    await checkbox2.uncheck();

    console.log("checkbox status after");
    console.log("======================");

    console.log("Checkbox1: "+await checkbox1.isChecked());
    console.log("Checkbox2: "+await checkbox2.isChecked());


})