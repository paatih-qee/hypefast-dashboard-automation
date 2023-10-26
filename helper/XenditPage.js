const { expect } = require("@playwright/test");

class XenditPage {

constructor(page) {
    this.page = page;
}

async validateXenditPageLoaded(){
    await Promise.all([
        this.page.waitForNavigation({timeout:30000}),
        this.page.waitForLoadState('domcontentloaded',{timeout:30000})
    ]);
    // Check if the new URL starts with xendit url
    if (this.page.url().startsWith('https://checkout-staging.xendit.co/v2/')) {
        console.log(`Navigated to: ${this.page.url()}`);
    } else {
        console.error(`Unexpected URL: ${this.page.url()}`);
    }
}
async payWithEWallet(wallet){

}

async payWithBankTransfer(wallet){

}

}
module.exports = {XenditPage};
