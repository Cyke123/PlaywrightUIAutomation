
export class CheckoutPage{

    constructor(page){
        this.page = page;
        this.txtFirstName = page.getByPlaceholder('First Name');
        this.txtLastName = page.getByPlaceholder('Last Name');
        this.txtZipCode = page.getByPlaceholder('Zip/Postal Code');
        this.btnContinue = page.getByTestId('continue');
        this.btnFinish = page.getByTestId('finish');
        this.msgComplete = page.getByTestId('complete-header');

    }

    async clickFinishBtn(){
       await this.btnFinish.click();
    }

    async clickContinueBtn(){
       await this.btnContinue.click();
    }

    async fillFirstName(firstName){
       await this.txtFirstName.fill(firstName);
    }

    async fillLastName(lastName){
       await this.txtLastName.fill(lastName);
    }

    async fillZipCode(zip){
       await this.txtZipCode.fill(zip);
    }

    async getSuccessMessage(){
      return await this.msgComplete.innerText();
    }

}