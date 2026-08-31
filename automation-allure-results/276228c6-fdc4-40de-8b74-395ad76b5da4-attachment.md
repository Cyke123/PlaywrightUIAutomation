# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\calorieTracker.spec.js >> Calorie Tracker app
- Location: tests\practiceApps\calorieTracker.spec.js:4:5

# Error details

```
TypeError: Assignment to constant variable.
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e3]:
      - generic:
        - link "Practice Test Automation Tracalorie App" [ref=e4] [cursor=pointer]:
          - /url: "#"
        - list [ref=e5]:
          - listitem [ref=e6]:
            - link "Home" [ref=e7] [cursor=pointer]:
              - /url: /
        - list [ref=e8]:
          - listitem [ref=e9]:
            - link "Clear All" [ref=e10] [cursor=pointer]:
              - /url: "#"
  - generic [ref=e11]:
    - generic [ref=e13]:
      - generic [ref=e14]: Add Meal / Food Item
      - generic [ref=e16]:
        - generic [ref=e17]:
          - generic: Meal
          - textbox "Meal" [ref=e18]:
            - /placeholder: Add Item
        - generic [ref=e19]:
          - generic: Calories
          - spinbutton "Calories" [ref=e20]
        - button " Add Meal" [active] [ref=e21] [cursor=pointer]:
          - generic [ref=e22]: 
          - text: Add Meal
        - text:   
    - 'heading "Total Calories: 40" [level=3] [ref=e23]'
    - list [ref=e24]:
      - listitem [ref=e25]:
        - strong [ref=e26]: "Fries:"
        - emphasis [ref=e27]: 10 Calories
        - link "" [ref=e28] [cursor=pointer]:
          - /url: "#"
          - generic [ref=e29]: 
      - listitem [ref=e30]:
        - strong [ref=e31]: "Burger:"
        - emphasis [ref=e32]: 30 Calories
        - link "" [ref=e33] [cursor=pointer]:
          - /url: "#"
          - generic [ref=e34]: 
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from '../otherTests/manageAdd';
  3  | 
  4  | test('Calorie Tracker app', async ({page})=>{
  5  | 
  6  |     await page.goto('https://practice.expandtesting.com/tracalorie/')
  7  |     console.log(await page.title());
  8  | 
  9  | 
  10 |     await removeAd(page);
  11 | 
  12 |     await expect(page.getByText('Add Meal / Food Item')).toBeVisible();
  13 | 
  14 |     const mealItems = ['Fries','Burger']
  15 |     const calories = ['10','30']
  16 | 
  17 |     const addMealTxtBox = page.getByPlaceholder('Add Item');
  18 |     const addCaloriesTxtBox = page.getByPlaceholder('Add Calories');
  19 |     const addMealButton = page.getByRole('button',{name:'Add Meal'});
  20 | 
  21 |     for(let i=0; i<mealItems.length; i++){
  22 |         await addMealTxtBox.fill(mealItems[i]);
  23 |         await addCaloriesTxtBox.fill(calories[i]);
  24 |         await addMealButton.click();
  25 |     }
  26 | 
  27 |     const totalCalories = page.locator('.total-calories');
  28 |     console.log('Total calories'+ await totalCalories.innerText());
  29 | 
  30 |     const expectedTotalCalories=0
  31 |     for(let calorie of calories){
> 32 |         expectedTotalCalories+=parseInt(calorie);
     |                              ^ TypeError: Assignment to constant variable.
  33 |     }
  34 | console.log('Total expected calories'+ expectedTotalCalories);
  35 |     
  36 | })
```