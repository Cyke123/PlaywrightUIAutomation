import {test, expect} from '@playwright/test'
import { removeAd } from '../otherTests/manageAdd';

test('Calorie Tracker app', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/tracalorie/')
    console.log(await page.title());


    await removeAd(page);

    await expect(page.getByText('Add Meal / Food Item')).toBeVisible();

    const mealItems = ['Fries','Burger']
    const calories = ['10','30']

    const addMealTxtBox = page.getByPlaceholder('Add Item');
    const addCaloriesTxtBox = page.getByPlaceholder('Add Calories');
    const addMealButton = page.getByRole('button',{name:'Add Meal'});

    for(let i=0; i<mealItems.length; i++){
        await addMealTxtBox.fill(mealItems[i]);
        await addCaloriesTxtBox.fill(calories[i]);
        await addMealButton.click();
    }

    const totalCalories = page.locator('.total-calories');
    console.log('Total calories: '+ await totalCalories.innerText());

    let expectedTotalCalories=0;
    for(let calorie of calories){
        expectedTotalCalories+=parseInt(calorie);
    }

    expect(await totalCalories.innerText()).toBe(expectedTotalCalories.toString());

    
    
})