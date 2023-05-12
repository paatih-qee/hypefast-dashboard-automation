const { expect } = require("@playwright/test");

class MelakaMarketPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_MELAKA_MARKET_URL'];
    // register form
    this.login_button = '#my_button'
}

async goToMelakaMarketPage() {

    const pageUrl = this.url + '/account/login';
    await this.page.goto(pageUrl);
}

async openLoginPageFromMelakaMarketAccount(){
    await this.page.click(this.login_button);
    await this.page.waitForTimeout(3000);
    await expect(this.page).toHaveURL(/.*\/url/);
}

async checkoutProductOnMelakaMarket(){

}

async openLoginPageFromMelakaMarketCheckout(){

}

}
module.exports = {MelakaMarketPage};