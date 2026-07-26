import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('radio button', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/radio-buttons" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByText('Radio Buttons page for Automation Testing Practice')).toBeVisible();


    const radioBtnFootball = page.getByRole('radio', {name:'Football'});
    const radioBtnsColor = await page.locator('input[type="radio"][name="color"]').all();
    const radioBtnYellow = page.getByLabel('Yellow');

    await radioBtnFootball.check();
    await radioBtnYellow.check();

    await expect(radioBtnFootball).toBeChecked();
    await expect(radioBtnYellow).toBeChecked();

    for(const radioBtncolor of radioBtnsColor){
        console.log('Radio button value: '+ await radioBtncolor.getAttribute('value')
        + ', Is checked: ' + await radioBtncolor.isChecked());
    }

    

    



})