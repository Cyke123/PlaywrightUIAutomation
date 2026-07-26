import {test, expect} from '@playwright/test'

test('webtable test', async ({page})=>{

    await page.goto('https://practice.expandtesting.com/')
    console.log(await page.title());

    await page.locator('//a[@href="/dynamic-table" and text()="Try it out"]').click();


    /*const close_add = page.frameLocator('iframe').getByText('Close');

    if(await close_add.isVisible()){
        await close_add.click();
    }*/

    await expect(page.getByText('Dynamic Table page for Automation Testing Practice')).toBeVisible();

    const headers = page.locator('table.table-striped thead tr th');
    const num_of_columns = await headers.count()
    console.log('No. of columns in table: ' + num_of_columns);

    const rows = page.locator('table.table-striped tbody tr');
    const num_of_rows = await rows.count();
    console.log('No. of rows in table: ' + num_of_rows);


    var column_num_for_disk=0
    for (let i=0; i<num_of_columns;i++){
        if(await headers.nth(i).innerText()=='Disk'){
           column_num_for_disk=i;
           break;
        }
    }

    const cell_row1_col2 = rows.nth(0).locator('td').nth(1);
    console.log('Value of 2nd column and 1st row: ' + await cell_row1_col2.innerText());
    const cell_row1_disk = rows.nth(0).locator('td').nth(column_num_for_disk);
    console.log('Value of disk on 1st row: ' + await cell_row1_disk.innerText());

    console.log('Display 3rd row data')
    console.log('====================')
    for (let i=0; i<num_of_columns;i++){         
        console.log(await rows.nth(2).locator('td').nth(i).innerText())
    }

    console.log('Print all table')
    console.log('====================')
    for (let i=0; i<num_of_rows;i++){         
        console.log(await rows.nth(i).locator('td').allInnerTexts())
    }



    var column_num_for_name=0
    for (let i=0; i<num_of_columns;i++){
        if(await headers.nth(i).innerText()=='Name'){
           column_num_for_name=i;
           break;
        }
    }

    console.log('Find row for text: Firefox')
    console.log('====================')
    for (let i=0; i<num_of_rows;i++){
        let browser_name = await rows.nth(i).locator('td').nth(column_num_for_name).innerText();      
        if(browser_name=='Firefox'){
            console.log('Row where browser name is firefox: '+i);
        }
    }


    



})