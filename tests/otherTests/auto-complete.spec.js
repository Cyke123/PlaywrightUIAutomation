import {test, expect} from '@playwright/test'
import { removeAd } from './manageAdd';

test('radio button', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/autocomplete" and text()="Try it out"]').click();

    await removeAd(page);

    await expect(page.getByText('Autocomplete page for Automation Testing Practice')).toBeVisible();

    const autoCompletetextBox = page.getByPlaceholder('Country name');

    await autoCompletetextBox.fill('Ind')

    const listOfAutoCoompleteSuggestions = page.locator('#countryautocomplete-list');
    console.log(await listOfAutoCoompleteSuggestions.allTextContents());
    
    await listOfAutoCoompleteSuggestions.locator('input[value="India"]').evaluate(el=>el.click());

    



    



    
    

    



})