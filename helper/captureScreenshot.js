import {configData} from "./readConfig"

export async function captureScreenshot(fileName,page){
 
    const filePath = configData.screenshotsPath+fileName+'.png'
    const isFullPageReqd = configData.fullPageScreenshotReqd;

    if(isFullPageReqd){
        await page.screenshot({path:filePath, fullPage:true});
    }
    else{
        await page.screenshot({path:filePath});
    }

}