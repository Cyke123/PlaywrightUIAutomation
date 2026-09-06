import {test, expect} from '@playwright/test'

test.beforeEach(async ({page})=>{
    await page.goto('https://practice.expandtesting.com/notes/app');
    //await removeAd(page);
    console.log(await page.title());
    await expect(page.getByText('Welcome to Notes App')).toBeVisible();

    await page.locator('a[href="/notes/app/login"]').click();

    await expect(page.getByText('Login with Google')).toBeVisible();

    await page.locator('#email').fill('patnaik.arnabh43@gmail.com');
    await page.locator('#password').fill('Cyke@123')
    await page.getByRole('button',{name:'Login'}).click();
})