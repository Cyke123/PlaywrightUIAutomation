import {test, expect} from '../../fixtures/createInstance.js'
import userCredentials from '../../testdata/input/userCredentials.json' with {type:'json'}
import items from '../../testdata/input/itemList.json' with {type:'json'}
import {captureScreenshot} from '../../helper/captureScreenshot.js';
import {SCREENSHOT_FILE_NAMES} from '../../helper/fileNames.js'

test('test viewing cart and remove item from cart', async ({loginPage, productsPage,
     cartPage, productPage,page})=>{

    console.log('Login Page: '+await loginPage.getPageTitle());

    await loginPage.enterUsername(userCredentials.username);
    await loginPage.enterPassword(userCredentials.password);
    await loginPage.loginBtnClick();

    for(let item of items){
        await productsPage.clickOnProductLink(item.name);
        await productPage.addToCart();
        await productPage.backToProductsBtnClick();
    }

    await productsPage.linkShoppingCartClick();

    await expect(cartPage.getCheckoutButton()).toBeVisible();

    await captureScreenshot(SCREENSHOT_FILE_NAMES.VIEW_CART,page);

    await cartPage.removeAllItems();
    await cartPage.clickContinueBtn();
    
})