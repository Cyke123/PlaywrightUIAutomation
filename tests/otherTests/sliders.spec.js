import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('test sliders', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/horizontal-slider" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByText('Horizontal Slider page for Automation Testing Practice')).toBeVisible();

    const slider = page.locator('input[type="range"]');

    const initialValue=0;
    const valueExpected="3";
    const step=0.5;

    const num_of_steps_needed = valueExpected/step;

    console.log('value before slider movement: '+initialValue)

    await slider.focus();

    for(let i=0;i<num_of_steps_needed;i++){
       await slider.press('ArrowRight'); 
    }

    const value_after_slider=await page.locator('span#range').innerText();
    console.log('value after slider movement: '+value_after_slider);
    expect(value_after_slider).toBe(valueExpected);

  
})