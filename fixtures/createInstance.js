import {test as base, expect} from '@playwright/test'
import {LoginPage} from '../pages/loginPage.js'
import {ProductsPage} from '../pages/productsPage.js'
import {CartsPage} from '../pages/cartsPage.js'
import {ProductPage} from '../pages/productPage.js'
import {configData} from '../helper/readConfig.js'

export const test = base.extend({
    loginPage: async({page},use)=>{
        const loginPage = new LoginPage(page);
        await page.goto(configData.eCommerceApp_BaseURL);
        await use(loginPage);
    },
    productsPage: async({page},use)=>{
        const productsPage = new ProductsPage(page);
        await use(productsPage);
    },
    productPage: async({page},use)=>{
        const productPage = new ProductPage(page);
        await use(productPage);
    },
    cartPage: async({page},use)=>{
        const cartPage = new CartsPage(page);
        await use(cartPage);
    }
 })

 export {expect}
