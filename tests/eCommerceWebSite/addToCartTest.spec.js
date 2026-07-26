import {test, expect} from '../../fixtures/createInstance.js'
import userCredentials from '../../testdata/input/userCredentials.json' with {type:'json'}
import items from '../../testdata/input/itemList.json' with {type:'json'}
import {captureScreenshot} from '../../helper/captureScreenshot.js'
import {SCREENSHOT_FILE_NAMES} from '../../helper/fileNames.js'

test('test add items to cart and remove them', async ({loginPage, productsPage,productPage,page})=>{

    console.log('Login Page: '+await loginPage.getPageTitle());

    await loginPage.enterUsername('standard_user');
    await loginPage.enterPassword('secret_sauce');
    await loginPage.loginBtnClick();

    for(let item of items){
        await productsPage.clickOnProductLink(item.name);
        await productPage.addToCart();
        await productPage.backToProductsBtnClick();
    }


    const shopping_cart = productsPage.getShoppingCartItem();
    const num_of_items_in_cart = await productsPage.getShoppingCartItemCount();

    console.log('No. of items selected: '+num_of_items_in_cart);
    expect(num_of_items_in_cart).toBe(String(2));

    await captureScreenshot(SCREENSHOT_FILE_NAMES.ADD_TO_CART,page);

    for(let item of items){
        await productsPage.clickOnProductLink(item.name);
        await productPage.removeFromCart();
        await productPage.backToProductsBtnClick();
    }

    await expect(shopping_cart).not.toBeVisible();



})