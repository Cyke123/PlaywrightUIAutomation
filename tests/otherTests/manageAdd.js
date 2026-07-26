
export async function removeAd(page){
    const allframes = page.locator('iframe');
    for(let i=0; i<allframes.count(); i++){
           const frame = page.frameLocator('iframe:nth-of-type('+i+')');
           let closeButton = frame.locator('#dismiss-button-element');
           if(await frame.locator('#dismiss-button-element').count()>0 && await frame.locator('#dismiss-button-element').first().isVisible()){
              await closeButton.click();
           }  
    }
}