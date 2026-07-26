import {test, expect} from '../../fixtures/createInstance.js'
import lockedUser from '../../testdata/input/incorrectUserCredentials.json' with {type:'json'}
import expectedErrorMessage from '../../testdata/output/incorrectUserErrorMessages.json' with {type:'json'}
import {captureScreenshot} from '../../helper/captureScreenshot.js'
import {SCREENSHOT_FILE_NAMES} from '../../helper/fileNames.js'

test('test login failure', async ({loginPage,page})=>{

    console.log('Login Page: '+await loginPage.getPageTitle());

    await loginPage.enterUsername(lockedUser.username);
    await loginPage.enterPassword(lockedUser.password);
    await loginPage.loginBtnClick();

    const errorMessage = await loginPage.returnLoginErrorMsg();
    console.log('Error message: '+errorMessage);
    await expect(errorMessage).toContain(expectedErrorMessage.lockedUserMessage);

    await captureScreenshot(SCREENSHOT_FILE_NAMES.LOGIN_FAILURE,page);
    
})