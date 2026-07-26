import {test, expect} from '../../fixtures/createInstance.js'
import userCredentials from '../../testdata/input/userCredentials.json' with {type:'json'}
import {captureScreenshot} from '../../helper/captureScreenshot.js'
import {SCREENSHOT_FILE_NAMES} from '../../helper/fileNames.js'

test('test logout', async ({loginPage, productsPage, page})=>{

    console.log('Login Page: '+await loginPage.getPageTitle());

    await loginPage.enterUsername(userCredentials.username);
    await loginPage.enterPassword(userCredentials.password);
    await loginPage.loginBtnClick();

    await productsPage.menuClick();
    await productsPage.logoutBtnClick();

    await expect(loginPage.getUserName()).toBeVisible();

    await page.screenshot({path:'screenshots/logout.png', fullPage:true});

    await captureScreenshot(SCREENSHOT_FILE_NAMES.LOGOUT,page);

})