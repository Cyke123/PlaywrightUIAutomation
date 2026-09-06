import {test, expect} from '@playwright/test'
import { removeAd } from '../../otherTests/manageAdd'
import '../../../hooks/loginNotesApp.js'

test('login success', async ({page})=>{

    const logoutBtn = page.getByRole('button',{name:'Logout'});
    await expect(logoutBtn).toBeVisible(); 
    
})