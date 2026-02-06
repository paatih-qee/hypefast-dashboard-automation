const { expect } = require("@playwright/test");

class salesAppsLoginPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];

        this.email_field = '[data-testid="login__field__email"]';
        this.password_field = '[data-testid="login__field__password"]';
        this.login_button = '[data-testid="login__button__login"]';
    }

    async openSalesAppsURL (sales_apps_url) {
        console.log('Sales Apps url = '+sales_apps_url)
        await this.page.goto(sales_apps_url, {timeout:100000});
        console.log(`Successfully open URL`);

        await this.page.waitForTimeout(3000);
    }

    async loginViaSalesAppsLoginPage(account) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP loginViaSalesAppsLoginPage-----");
        console.log("=========================================");

        await this.page.fill(this.email_field, account.email);
        await this.page.fill(this.password_field, account.password);
        await this.page.click(this.login_button);
    }

    async loginAsApproverInSalesAppsLoginPage(email, password) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP loginAsApproverInSalesAppsLoginPage-----");
        console.log("=========================================");

        await this.page.fill(this.email_field, email);
        await this.page.fill(this.password_field, password);
        await this.page.click(this.login_button);
    }
}

module.exports = {salesAppsLoginPage};