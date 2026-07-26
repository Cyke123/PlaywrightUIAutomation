
export class LoginPage{

    constructor(page){
        this.page = page;
        this.txtBoxUserName = page.getByTestId('username');
        this.txtBoxPassword = page.getByPlaceholder('Password');
        this.btnLogin = page.getByTestId('login-button');
        this.errorMsg = page.getByTestId('error');
    }

    async enterUsername(username){
        await this.txtBoxUserName.fill(username); 
    }


    async enterPassword(password){
        await this.txtBoxPassword.fill(password);
    }

    async loginBtnClick(){
        await this.btnLogin.click();
    }

    async returnLoginErrorMsg(){
        return this.errorMsg.innerText();
    }

    async getPageTitle(){
        return this.page.title();
    }

    getUserName(){
        return this.txtBoxUserName; 
    }


}