const { expect } = require("@playwright/test");

class CessaMyAccountPage{

    constructor(page){
        this.page = page;
        
        this.username_field = 'input[name="username"].woocommerce-Input.woocommerce-Input--text.input-text';
        this.password_field = 'input[name="password"].woocommerce-Input.woocommerce-Input--text.input-text';
        this.login_button = '[class="woocommerce-button button woocommerce-form-login__submit"]';
    }

    async userInputUserName(user_data) {
        console.log(`------------------------------------`);
        console.log(`User Input User Name`);
        console.log(`------------------------------------`);

        // Input username
        await this.page.locator(this.username_field).waitFor({ state: 'visible', timeout: 10000 });
        await this.page.locator(this.username_field).fill(user_data.username);
        console.log(`Username inputted`);
    }

    async userInputPassword(user_data) {
        console.log(`------------------------------------`);
        console.log(`User Input Password`);
        console.log(`------------------------------------`);

        // Input password
        await this.page.locator(this.password_field).nth(0).fill(user_data.password);
        console.log(`password_field inputted`);
    }

    async userClickLoginButton() {
        console.log(`------------------------------------`);
        console.log(`User Click Login Button`);
        console.log(`------------------------------------`);

        // Click login button
        await this.page.locator(this.login_button).click();
        //await this.page.waitForLoadState('networkidle'); 
        console.log(`Login button clicked`);
    }
}

module.exports = {CessaMyAccountPage};