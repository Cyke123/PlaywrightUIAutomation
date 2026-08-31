import {test, expect} from '@playwright/test'
import { removeAd } from '../otherTests/manageAdd';

test('BMI calculator app', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/bmi')
    console.log(await page.title());


    await removeAd(page);

    await expect(page.getByText('BMI Calculator App for Automation Testing Practice')).toBeVisible();

    const ddGender = page.locator('#gender');
    await ddGender.selectOption({label:'Male'});


    const age='45';
    const height='200';
    const weight='70';

    await page.locator('#age').fill(age);
    await page.locator('#height').fill(height);
    await page.getByText('Weight (kg)').fill(weight);

    await page.getByRole('button',{name:'Calculate'}).click();

    const profile = await page.locator('#profile').innerText();
    console.log('profile: '+profile)
    expect(profile).toContain(age);
    expect(profile).toContain(height);
    expect(profile).toContain(weight);

    const expectedBMI = '17.5';
    const message=await page.locator('#BMI').innerText();
    console.log("Message: "+message)
    expect(message).toContain(expectedBMI);


  
})