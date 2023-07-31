const { expect } = require("@playwright/test");

class MelakaMarketPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_MELAKA_MARKET_URL'];
    // register form
    this.login_button = '#my_button'
    this.notif_dialog = '.notification-subscription-dialog--footer--no'
    this.add_to_cart_button = 'button.product-form__submit'
    this.checkout_button = '#cart-notification-form > button'
}

async goToMelakaMarketPage() {
    const pageUrl = this.url + '/account/login';
    await this.page.goto(pageUrl);
    await this.page.waitForTimeout(3000);
}

async openLoginPageFromMelakaMarketAccount(){
    try{
        await this.page.waitForSelector(this.login_button,{timeout:60000});
        await this.page.click(this.login_button);
    } catch (error) {
        await this.page.reload();
        await this.goToMelakaMarketPage();
        await this.page.waitForSelector(this.login_button,{timeout:30000});
        await this.page.click(this.login_button);
    }
    await this.page.waitForTimeout(3000);
    await expect(this.page).toHaveURL(/.*\/login\?login_challenge=[a-zA-Z0-9]+$/);
}

async goToProductUrl(){
    const products = '130723002-baju-kaos'
    const products_url = this.url + '/products/'+products
    await this.page.goto(products_url);
    await this.page.waitForSelector(this.add_to_cart_button);
}

async checkoutProductOnMelakaMarket(){
    this.goToProductUrl();
    await this.clearDialog();
    await this.page.click(this.add_to_cart_button);
    await this.page.click(this.add_to_cart_button);
    await this.page.waitForTimeout(1000);
    try {
        await this.page.waitForSelector(this.checkout_button);
        await this.page.click(this.checkout_button);
        await this.page.waitForTimeout(3000);
    } catch (error) {
        await this.page.click(this.add_to_cart_button);
        await this.page.waitForTimeout(3000);
        await this.page.waitForSelector(this.checkout_button);
        await this.page.click(this.checkout_button);
        await this.page.waitForTimeout(3000);
    }
}

async clearDialog(){
    try {
        await this.page.waitForSelector(this.notif_dialog);
        await this.page.click(this.notif_dialog);
        await this.page.waitForTimeout(1000);
    } catch (error) {
        console.log('no notif dialog')
    }
}

async openLoginPageFromMelakaMarketCheckout(){
    try{
        await this.page.waitForSelector(this.login_button,{timeout:30000});
        await this.page.click(this.login_button);
    } catch (error) {
        await this.goToMelakaMarketPage();
        await this.checkoutProductOnMelakaMarket();
        await this.page.waitForSelector(this.login_button,{timeout:30000});
        await this.page.click(this.login_button);
    }
    await this.page.waitForTimeout(3000);
    await expect(this.page).toHaveURL(/.*\/login\?login_challenge=[a-zA-Z0-9]+$/);
}

}
module.exports = {MelakaMarketPage};