import {test} from '@playwright/test'

test.afterEach(async ({page})=>{
    await page.locator('button[data-testid="note-delete"]').click();
    await page.locator('button[data-testid="note-delete-confirm"]').click();
})