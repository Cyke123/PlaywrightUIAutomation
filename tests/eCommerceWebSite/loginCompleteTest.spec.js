import {test, expect} from '../../fixtures/createInstance.js'
import userCredentials from '../../testdata/input/userCredentials.json' with {type:'json'}
import {captureScreenshot} from '../../helper/captureScreenshot.js'
import {SCREENSHOT_FILE_NAMES} from '../../helper/fileNames.js'

test('test login Complete', async ({loginPage, productsPage, page})=>{

    console.log('Login Page: '+await loginPage.getPageTitle());

    await loginPage.enterUsername(userCredentials.username);
    await loginPage.enterPassword(userCredentials.password);
    await loginPage.loginBtnClick();

    await expect(productsPage.getLinkShoppingCart()).toBeVisible();

    await captureScreenshot(SCREENSHOT_FILE_NAMES.LOGIN_SUCCESS,page);


})