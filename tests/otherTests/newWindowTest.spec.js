import {test, expect} from '@playwright/test'
import path from 'path'
import fs from 'fs'

test('test new window', async ({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://practice.expandtesting.com/')
    console.log('Current window: '+await page.title());

    await page.locator('//a[@href="/windows" and text()="Try it out"]').click();


    const close_add = page.frameLocator('iframe#aswift_11').getByText('Close');

    if(await close_add.isVisible()){
        await close_add.click();
    }

    await expect(page.getByText('Opening a new window page for Automation Testing Practice')).toBeVisible();

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('link',{name:'Click Here'}).click()
    ])

    await newPage.waitForLoadState();

    console.log('New window: '+await newPage.title());

    await expect(newPage.getByText('Example of a new window page for Automation Testing Practice')).toBeVisible();

})