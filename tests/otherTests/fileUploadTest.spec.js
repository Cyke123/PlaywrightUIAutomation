import {test, expect} from '@playwright/test'
import path from 'path'

test('test file upload', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/upload" and text()="Try it out"]').click();


    const close_add = page.frameLocator('iframe#aswift_11').getByText('Close');

    if(await close_add.isVisible()){
        await close_add.click();
    }

    await expect(page.getByText('File Uploader page for Automation Testing Practice')).toBeVisible();

    const fileUpload = page.locator('input#fileInput');

    const filePath = 'C:\\Users\\Arnabh\\OneDrive\\Documents\\'
    const fileName = 'Selenium.txt'

    const file = path.join('C:','Users','Arnabh','OneDrive','Documents', 'Selenium.txt');

    await fileUpload.setInputFiles(file);
    //await fileUpload.setInputFiles(fileName+filePath);

    console.log(await fileUpload.inputValue());




    



})