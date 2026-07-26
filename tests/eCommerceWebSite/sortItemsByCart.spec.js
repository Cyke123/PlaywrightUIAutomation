import {test, expect} from '../../fixtures/createInstance.js'
import sortCriteria from '../../testdata/input/sortCriteria.json' with {type:'json'}
import item from '../../testdata/output/sort_itemDetails.json' with {type:'json'}
import userCredentials from '../../testdata/input/userCredentials.json' with {type:'json'}
import {captureScreenshot} from '../../helper/captureScreenshot.js'
import {SCREENSHOT_FILE_NAMES} from '../../helper/fileNames.js'

test('test sorting of items based on price', async ({loginPage, productsPage, page})=>{

    console.log('Login Page: '+await loginPage.getPageTitle());

    await loginPage.enterUsername(userCredentials.username);
    await loginPage.enterPassword(userCredentials.password);
    await loginPage.loginBtnClick();

    await productsPage.selectProductSortCriteria(sortCriteria.sortCriteriaPrice);
    const inventory_text = await productsPage.returnNthItemAfterSorting(item.itemNumber);

    expect(inventory_text).toContain(item.itemName);
    expect(inventory_text).toContain(item.itemPrice);

    await captureScreenshot(SCREENSHOT_FILE_NAMES.SORT_ITEMS,page);
})