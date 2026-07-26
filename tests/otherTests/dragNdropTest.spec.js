import {test, expect} from '@playwright/test'

test('drag and drop test', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/drag-and-drop" and text()="Try it out"]').click();


    const close_add = page.frameLocator('iframe#aswift_11').getByText('Close');

    if(await close_add.isVisible()){
        await close_add.click();
    }

    await expect(page.getByText('Drag and Drop page for Automation Testing Practice')).toBeVisible();

    const source = page.locator('#column-a');
    console.log('Source Before' + await source.innerText());
    const destination = page.locator('#column-b');
    console.log('Destination Before' + await destination.innerText());

    await source.dragTo(destination);

    console.log('Source After' +await source.innerText());
    console.log('Destination After' + await destination.innerText());


    



})