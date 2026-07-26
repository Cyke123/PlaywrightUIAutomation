import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('test otp', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/otp-login" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByText('OTP Login page for Automation Testing Practice')).toBeVisible();

    const email = 'practice@expandtesting.com';

    await page.locator('input#email').fill(email);
    await page.getByRole('button',{name:'Send OTP'}).click()

    const otp_message = page.locator('#otp-message');

    console.log("OTP Message: "+await otp_message.innerText())


    const expected_otp_message = "We've sent an OTP code to your email: "+email;

    await expect(otp_message).toContainText(expected_otp_message);



    
    

    



})