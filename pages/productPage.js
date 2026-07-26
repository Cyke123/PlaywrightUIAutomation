
export class ProductPage{

    constructor(page){
        this.page = page;
        this.btnBackToProducts = page.getByTestId('back-to-products');
        this.btnAddToCart = page.getByRole('button',{name:'Add to cart'});
        this.btnRemoveFromCart = page.getByRole('button',{name:'Remove'});
    }


    async addToCart(){
       await this.btnAddToCart.click();
    }

    async removeFromCart(){
       await this.btnRemoveFromCart.click(); 
    }

    async backToProductsBtnClick(){
       await this.btnBackToProducts.click();
    }

}