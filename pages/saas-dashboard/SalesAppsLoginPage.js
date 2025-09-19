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

    async openSalesAppsURL () {
        const pageUrl = this.url + '/sales-apps';
        await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
        console.log("=========================================");
        console.log("Open Sales Apps URL: " + pageUrl);
        console.log("=========================================");
    }

    async loginViaSalesAppsLoginPage(account) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP loginViaSalesAppsLoginPage-----");
        console.log("=========================================");

        await this.page.fill(this.email_field, account.email);
        await this.page.fill(this.password_field, account.password);
        await this.page.click(this.login_button);
    }
}

module.exports = {salesAppsLoginPage};