# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: eCommerceWebSite\completePurchaseTest.spec.js >> test add items to cart and remove them
- Location: tests\eCommerceWebSite\completePurchaseTest.spec.js:8:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Thank you for your order!"
Received: undefined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e11]: Swag Labs
      - generic [ref=e15]: "Checkout: Complete!"
    - generic [ref=e16]:
      - img "Pony Express" [ref=e17]
      - heading "Thank you for your order!" [level=2] [ref=e18]
      - generic [ref=e19]: Your order has been dispatched, and will arrive just as fast as the pony can get there!
      - generic [ref=e20]:
        - button "Back Home" [ref=e21] [cursor=pointer]
        - button "Generate PDF order" [ref=e22] [cursor=pointer]
  - contentinfo [ref=e23]:
    - list [ref=e24]:
      - listitem [ref=e25]:
        - link "Twitter" [ref=e26] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e27]:
        - link "Facebook" [ref=e28] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e29]:
        - link "LinkedIn" [ref=e30] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e31]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import {test, expect} from '../../fixtures/createInstance.js'
  2  | import userCredentials from '../../testdata/input/userCredentials.json' with {type:'json'}
  3  | import items from '../../testdata/input/itemList.json' with {type:'json'}
  4  | import {captureScreenshot} from '../../helper/captureScreenshot.js'
  5  | import {SCREENSHOT_FILE_NAMES} from '../../helper/fileNames.js'
  6  | import { CartsPage } from '../../pages/cartsPage.js'
  7  | 
  8  | test('test add items to cart and remove them', async ({loginPage, productsPage,productPage,
  9  |     checkoutPage,cartPage,page})=>{
  10 | 
  11 |     console.log('Login Page: '+await loginPage.getPageTitle());
  12 | 
  13 |     await loginPage.enterUsername('standard_user');
  14 |     await loginPage.enterPassword('secret_sauce');
  15 |     await loginPage.loginBtnClick();
  16 | 
  17 |     for(let item of items){
  18 |         await productsPage.clickOnProductLink(item.name);
  19 |         await productPage.addToCart();
  20 |         await productPage.backToProductsBtnClick();
  21 |     }
  22 | 
  23 | 
  24 |     await productsPage.linkShoppingCartClick();
  25 | 
  26 |     await cartPage.clickCheckoutBtn();
  27 | 
  28 |     await checkoutPage.fillFirstName('Arnabh');
  29 |     await checkoutPage.fillLastName('Patnaik');
  30 |     await checkoutPage.fillZipCode('410210');
  31 | 
  32 |     await checkoutPage.clickContinueBtn();
  33 | 
  34 |     await checkoutPage.clickFinishBtn();
  35 | 
  36 |     const successMessage = await checkoutPage.getSuccessMessage();
> 37 |     expect(successMessage).toBe('Thank you for your order!')
     |                            ^ Error: expect(received).toBe(expected) // Object.is equality
  38 | 
  39 |     //await captureScreenshot(SCREENSHOT_FILE_NAMES.ADD_TO_CART,page);
  40 | 
  41 | 
  42 | })
```