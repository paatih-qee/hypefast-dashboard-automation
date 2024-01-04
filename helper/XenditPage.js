const { expect } = require("@playwright/test");

class XenditPage {

constructor(page) {
    this.page = page;
    this.bank_transfer = '[data-testid="payment-channel-list-bank-transfer"]'
    this.e_wallet = '[data-testid="payment-channel-list-ewallet"]'
    this.dana = '[data-testid="payment-channel-dana"]'
    this.shopee_pay = '[data-testid="payment-channel-shopeepay"]'
    this.ovo = '[data-testid="payment-channel-ovo"]'
    this.link_aja = '[data-testid="payment-channel-link-aja"]'
    this.cimb = '[data-testid="payment-channel-cimb"]'
    this.mandiri = '[data-testid="payment-channel-mandiri"]'
    this.bri = '[data-testid="payment-channel-bri"]'
    this.bca = '[data-testid="payment-channel-bca"]'
}

async validateXenditPageLoaded(){
    await Promise.all([
        this.page.waitForNavigation({timeout:30000}),
        this.page.waitForLoadState('domcontentloaded',{timeout:30000})
    ]);
    // Check if the new URL starts with xendit url
    if (this.page.url().startsWith('https://checkout-staging.xendit.co/latest/')) {
        console.log(`Navigated to: ${this.page.url()}`);
    } else {
        console.error(`Unexpected URL: ${this.page.url()}`);
    }
}

async waitForNavigationToOrderSummary(){
    try {
        await Promise.all([
            this.page.waitForNavigation({timeout:60000}),
            this.page.waitForLoadState('domcontentloaded',{timeout:30000})
        ]);
        // Check if the new URL starts with xendit url
        if (this.page.url().startsWith('https://c.market.staging.melaka.io/order/')) {
            console.log(`Navigated to: ${this.page.url()}`);
        } else {
            console.error(`Unexpected URL: ${this.page.url()}`);
        }
    } catch (error) {
        // Check if the new URL starts with xendit url
        if (this.page.url().startsWith('https://c.market.staging.melaka.io/order/')) {
            console.log(`Navigated to: ${this.page.url()}`);
        } else {
            console.error(`Unexpected URL: ${this.page.url()}`);
        }
    }
}

async payWithEWallet(wallet){
    await this.page.waitForSelector(this.e_wallet);
    await this.page.locator(this.e_wallet).click();
    switch (wallet) {
        case "DANA":
            await this.page.waitForSelector(this.dana);
            await this.page.locator(this.dana).click();
            await Promise.all([
                this.page.waitForNavigation({timeout:30000}),
                this.page.waitForLoadState('domcontentloaded',{timeout:30000})
            ]);
            // Check if the new URL starts with xendit url
            if (this.page.url().startsWith('https://ewallet-mock-connector.xendit.co/v1/ewallet_connector/checkouts?')) {
                console.log(`Navigated to: ${this.page.url()}`);
                await this.page.getByRole('button', { name: 'Proceed to Pay' }).click();
            } else {
                console.error(`Unexpected URL: ${this.page.url()}`);
            }
            break;
        case "OVO":
            await this.page.waitForSelector(this.ovo);
            await this.page.locator(this.ovo).click();
            await this.page.getByPlaceholder('08123456789').click();
            await this.page.getByPlaceholder('08123456789').fill('081234567890');
            await this.page.getByRole('button', { name: 'Back' }).click();
            break;
        case "SHOPEEPAY":
            await this.page.waitForSelector(this.shopee_pay);
            await this.page.locator(this.shopee_pay).click();
            await this.page.locator('#link-ewallet-qr-code').click();
            await this.page.getByRole('button', { name: 'Proceed to Pay' }).click();
            break;
        case "LINKAJA":
            await this.page.waitForSelector(this.link_aja);
            await this.page.locator(this.link_aja).click();
            await Promise.all([
                this.page.waitForNavigation({timeout:30000}),
                this.page.waitForLoadState('domcontentloaded',{timeout:30000})
            ]);
            // Check if the new URL starts with xendit url
            if (this.page.url().startsWith('https://ewallet-mock-connector.xendit.co/v1/ewallet_connector/checkouts?')) {
                console.log(`Navigated to: ${this.page.url()}`);
                await this.page.getByRole('button', { name: 'Proceed to Pay' }).click();
            } else {
                console.error(`Unexpected URL: ${this.page.url()}`);
            }
            break;
            break;
        default:
            console.error('Put e-wallet');
    }
    await this.page.waitForTimeout(5000);
}

async payWithBankTransfer(bank){
    await this.page.waitForSelector(this.bank_transfer);
    await this.page.locator(this.bank_transfer).click();
    switch (bank) {
        case "CIMB":
            await this.page.waitForSelector(this.cimb);
            await this.page.locator(this.cimb).click();
            await this.page.waitForTimeout(3000);
            await this.page.getByRole('button', { name: 'Click here to simulate your payment with CIMB' }).click();
            break;
        case "BCA":
            await this.page.waitForSelector(this.bca);
            await this.page.locator(this.bca).click();
            await this.page.getByRole('button', { name: 'Click here to simulate your payment with BCA' }).click();
            break;
        case "BRI":
            await this.page.waitForSelector(this.bri);
            await this.page.locator(this.bri).click();
            await this.page.getByRole('button', { name: 'Click here to simulate your payment with BRI' }).click();
            break;
        case "Mandiri":
            await this.page.waitForSelector(this.mandiri);
            await this.page.locator(this.mandiri).click();
            await this.page.getByRole('button', { name: 'Click here to simulate your payment with MANDIRI' }).click();
            break;
        default:
            break;
    }
    await this.page.waitForTimeout(10000);
}

}
module.exports = {XenditPage};
