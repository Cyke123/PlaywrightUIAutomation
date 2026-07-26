import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('jquery menu', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/jqueryui/menu" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByText('jQuery UI Menu page for Automation Testing Practice')).toBeVisible();

    const disabled_menu_item = page.locator('a#ui-id-1');  
    const enabled_menu_item = page.locator('a#ui-id-2'); 
    const downloads_menu_item = page.locator('a#ui-id-4'); 

    console.log(await disabled_menu_item.allInnerTexts());
    console.log('Item Disabled: ' + await disabled_menu_item.isDisabled());
    await expect(disabled_menu_item).toBeDisabled();

    console.log(await enabled_menu_item.allInnerTexts());
    console.log('Item Disabled: ' + await enabled_menu_item.isDisabled());
    await expect(enabled_menu_item).toBeEnabled();

    await enabled_menu_item.hover();
    await expect(downloads_menu_item).toBeVisible();
    await downloads_menu_item.hover();

    const fileType_menu_item_value='PDF';
    const fileType_menu_item = page
    .locator('//li[@class = "ui-menu-item"]/child::a[text()="'+fileType_menu_item_value+'"]');
    await expect(fileType_menu_item).toBeVisible();
    await fileType_menu_item.click();


  
})