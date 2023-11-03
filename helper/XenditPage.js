const { expect } = require("@playwright/test");

class XenditPage {

constructor(page) {
    this.page = page;
    this.dana = '#payment-channel-dana div'
    this.shopee_pay = '#payment-channel-shopeepay div'
    this.ovo = '#payment-channel-ovo div'
    this.link_aja = '#payment-channel-linkaja div'
    this.cimb = '#payment-channel-cimb svg'
    this.mandiri = '#payment-channel-mandiri svg'
    this.bri = '#payment-channel-bri svg'
    this.bca = '#payment-channel-bca svg'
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
    await this.page.getByRole('button', { name: 'E-Wallets / QR Payments +2' }).click();
    switch (wallet) {
        case "DANA":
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
            await this.page.locator(this.ovo).click();
            await this.page.getByPlaceholder('08123456789').click();
            await this.page.getByPlaceholder('08123456789').fill('081234567890');
            await this.page.getByRole('button', { name: 'Back' }).click();
            break;
        case "SHOPEEPAY":
            await this.page.locator(this.shopee_pay).click();
            await this.page.locator('#link-ewallet-qr-code').click();
            await this.page.getByRole('button', { name: 'Proceed to Pay' }).click();
            break;
        case "LINKAJA":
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
