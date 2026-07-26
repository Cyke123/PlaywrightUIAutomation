
export class CartsPage{

    constructor(page){
        this.page = page;
        this.btnContinue = page.locator('#continue-shopping');
        this.btnCheckout = page.getByRole('button',{name:'Checkout'});
        this.btnRemoveFromCart = page.getByText('Remove');
    }

    async clickContinueBtn(){
       await this.btnContinue.click();
    }

    async clickCheckoutBtn(){
       await this.btnCheckout.click();
    }

    getCheckoutButton(){
        return this.btnCheckout;
    }

    async removeAllItems(){
        const num_of_remove_buttons = await this.btnRemoveFromCart.count();

        for(let i=0;i<num_of_remove_buttons;i++){ 
            await this.btnRemoveFromCart.first().click();
        }
    }

}