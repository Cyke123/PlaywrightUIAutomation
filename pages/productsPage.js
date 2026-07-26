
export class ProductsPage{

    constructor(page){
        this.page = page;
        this.dropdownSort = page.locator('select.product_sort_container');
        this.inventoryItems = page.getByTestId('inventory-list')
                                .getByTestId('inventory-item');
        this.menu = page.getByRole('button', {name:'Open Menu'});
        this.btnLogout = page.getByRole('link', {name:'Logout'});
        this.shoppingCartItem = page.locator('span.shopping_cart_badge');
        this.linkShoppingCart = page.getByTestId('shopping-cart-link');
        this.menu = page.getByRole('button', {name:'Open Menu'});
    }

    async menuClick(){
        await this.menu.click();
    }

    async logoutBtnClick(){
        await this.btnLogout.click();
    }

    async linkShoppingCartClick(){
        await this.linkShoppingCart.click();
    }

    async selectProductSortCriteria(criteria){
        await this.dropdownSort.selectOption({label:criteria});
    }

    async returnNthItemAfterSorting(n){

       const nth_item_in_inventory = this.inventoryItems.nth(n).locator('div.inventory_item_description');

       console.log('Below item has the hightest price');
       console.log('=================================');
       console.log('Item name: ' + await nth_item_in_inventory.locator('div.inventory_item_label div.inventory_item_name').innerText());
       console.log('Item price: ' + await nth_item_in_inventory.locator('div.pricebar div.inventory_item_price').innerText());

       return nth_item_in_inventory.innerText();

    }

    async clickOnProductLink(productName){
       await this.page.locator('//a[contains(@id,"_title_link")]/child::div[text()="'+productName+'"]').click();
    }

    async getPageTitle(){
        return this.page.title();
    }

    getLinkShoppingCart(){
        return this.linkShoppingCart;
    }

    getShoppingCartItem(){
        return this.shoppingCartItem;
    }

    async getShoppingCartItemCount(){
        return this.shoppingCartItem.innerText();
    }



}