import {test, expect} from '@playwright/test'
import path from 'path'
import fs from 'fs'

test('test file download', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/download" and text()="Try it out"]').click();


    const close_add = page.frameLocator('iframe#aswift_11').getByText('Close');

    if(await close_add.isVisible()){
        await close_add.click();
    }

    await expect(page.getByText('File Downloader page for Automation Testing Practice')).toBeVisible();

    const downloadFileName = 'xpath-css.png';
    const downloadLink = page.getByRole('link', {name:downloadFileName});


    const promiseDownload = page.waitForEvent('download');
    await downloadLink.click();

    const download = await promiseDownload;

    const filePath = 'C:\\Users\\Arnabh\\OneDrive\\Documents\\';
    const fileName = download.suggestedFilename();

    await download.saveAs(filePath+fileName);

    await expect(fs.existsSync(filePath+fileName)).toBeTruthy();



    




    



})