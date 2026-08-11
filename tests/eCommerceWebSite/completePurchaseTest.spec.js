import {test, expect} from '../../fixtures/createInstance.js'
import userCredentials from '../../testdata/input/userCredentials.json' with {type:'json'}
import items from '../../testdata/input/itemList.json' with {type:'json'}
import complete_purchase from '../../testdata/output/completePurchaseMessage.json' with {type:'json'}
import {captureScreenshot} from '../../helper/captureScreenshot.js'
import {SCREENSHOT_FILE_NAMES} from '../../helper/fileNames.js'


test('test add items to cart and remove them', async ({loginPage, productsPage,productPage,
    checkoutPage,cartPage,page})=>{

    console.log('Login Page: '+await loginPage.getPageTitle());

    await loginPage.enterUsername('standard_user');
    await loginPage.enterPassword('secret_sauce');
    await loginPage.loginBtnClick();

    for(let item of items){
        await productsPage.clickOnProductLink(item.name);
        await productPage.addToCart();
        await productPage.backToProductsBtnClick();
    }


    await productsPage.linkShoppingCartClick();

    await cartPage.clickCheckoutBtn();

    await checkoutPage.fillFirstName('Arnabh');
    await checkoutPage.fillLastName('Patnaik');
    await checkoutPage.fillZipCode('410210');

    await checkoutPage.clickContinueBtn();

    await checkoutPage.clickFinishBtn();

    const successMessage = await checkoutPage.getSuccessMessage();
    expect(successMessage).toBe(complete_purchase.message)

    await captureScreenshot(SCREENSHOT_FILE_NAMES.COMPLETE_PURCHASE,page);


})