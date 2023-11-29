const { expect } = require("@playwright/test");

class MelakaCatalogBuyerShippingInfoPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.cash_instructions = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__cash__label"]';
    this.bank_transfer_instructions = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__label"]';
    this.pembayaran_tempo_instructions = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__term_of_payment__label"]';
    this.cash_payment_option = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__cash__list"]';
    this.bank_transfer_payment_option = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__list"]';
    this.pembayaran_tempo_payment_option = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__term_of_payment__list"]';
    this.bank_transfer_info_seller_phone = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__seller-phone"]';
    this.bank_transfer_info_bank_name = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__bank-name"]';
    this.bank_transfer_info_account_number = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__bank-account-no"]';
    this.bank_transfer_info_copy_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__button__copy"]';
    this.bank_transfer_info_bank_holder_name = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__bank-owner-name"]';
    this.bayar_sekarang_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__pay_now"]';
}

async validateDefaultPaymentInfoPageHeader(){
    await this.page.waitForSelector(this.catalog_buyer_delivery_info_header)
    await expect(this.page.locator(this.catalog_buyer_delivery_info_header)).toHaveText('Konfirmasi Pesanan');
    await expect(this.page.locator(this.catalog_buyer_step_delivery_info + ' span').nth(1)).toHaveText('Pembayaran');
    await expect(this.page.locator(this.catalog_buyer_step_delivery_info + ' span').nth(0)).toHaveAttribute('class', /bg-green-700/);
    await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(2)).toHaveText('Pengiriman');
    await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(1)).toHaveText('2');
    await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(0)).toHaveAttribute('class', /bg-blue-B700/);
    await expect(this.page.locator(this.catalog_buyer_shipping_info_pay_now_button)).toBeDisabled();
}

async validatePaymentInfoSection(){
    await expect(this.page.getByRole('heading', { name: 'Pembayaran' })).toHaveText('Pembayaran')
}

async validateShippingMethodSection(){
    await expect(this.page.getByRole('heading', { name: 'Metode Pengiriman' })).toHaveText('Metode Pengiriman')
}

async validateCashInstructions(){
    // validate cash instructions
    const instructions = ''
    await this.page.waitForSelector(this.cash_instructions);
    await expect(this.page.locator(this.cash_instructions)).toBeVisible();
    await expect(this.page.locator(this.cash_instructions)).toHaveText(instructions);
}

async validateBankTransferInstructions(){
    // validate bank transfer instructions
    const instructions = ''
    await this.page.waitForSelector(this.bank_transfer_instructions);
    await expect(this.page.locator(this.bank_transfer_instructions)).toBeVisible();
    await expect(this.page.locator(this.bank_transfer_instructions)).toHaveText(instructions);
}

async validatePembayaranTempoInstructions(){
    // validate pembayaran tempo instructions
    const instructions = ''
    await this.page.waitForSelector(this.pembayaran_tempo_instructions);
    await expect(this.page.locator(this.pembayaran_tempo_instructions)).toBeVisible();
    await expect(this.page.locator(this.pembayaran_tempo_instructions)).toHaveText(instructions);
}

async validatePaymentAvailable(payments){
    // validate payment availability
    for (const payment of payments) {
        switch (payment) {
            case 'Cash':
                await this.page.waitForSelector(this.cash_payment_option);
                await expect(this.page.locator(this.cash_payment_option)).toBeVisible();
                await expect(this.page.locator(this.cash_payment_option)).toHaveText('');
                break;
            case 'Bank Transfer':
                await this.page.waitForSelector(this.bank_transfer_payment_option);
                await expect(this.page.locator(this.bank_transfer_payment_option)).toBeVisible();
                await expect(this.page.locator(this.bank_transfer_payment_option)).toHaveText('');
                break;
            case 'Pembayaran Tempo':
                await this.page.waitForSelector(this.pembayaran_tempo_payment_option);
                await expect(this.page.locator(this.pembayaran_tempo_payment_option)).toBeVisible();
                await expect(this.page.locator(this.pembayaran_tempo_payment_option)).toHaveText('');
                break;
            default:
                break;
        }
    }
}

async validatePaymentNotAvailable(payments){
    // validate payment availability
    for (const payment of payments) {
        switch (payment) {
            case 'Cash':
                await expect(this.page.locator(this.cash_payment_option)).not.toBeVisible();
                await expect(this.page.locator(this.cash_payment_option)).not.toHaveText('');
                break;
            case 'Bank Transfer':
                await expect(this.page.locator(this.bank_transfer_payment_option)).not.toBeVisible();
                await expect(this.page.locator(this.bank_transfer_payment_option)).not.toHaveText('');
                break;
            case 'Pembayaran Tempo':
                await expect(this.page.locator(this.pembayaran_tempo_payment_option)).not.toBeVisible();
                await expect(this.page.locator(this.pembayaran_tempo_payment_option)).not.toHaveText('');
                break;
            default:
                break;
        }
    }
}

async selectPaymentMethod(payment){
    switch (payment) {
        case 'Cash':
            await this.page.waitForSelector(this.cash_payment_option);
            await this.page.locator(this.cash_payment_option).click();
            break;
        case 'Bank Transfer':
            await this.page.waitForSelector(this.bank_transfer_payment_option);
            await this.page.locator(this.bank_transfer_payment_option).click();
            break;
        case 'Pembayaran Tempo':
            await this.page.waitForSelector(this.pembayaran_tempo_payment_option);
            await this.page.locator(this.pembayaran_tempo_payment_option).click();
            break;
        default:
            break;
    }
}

async clickBayarSekarang(){
    await this.page.locator(this.bayar_sekarang_button).click();
}

async clickDisclaimerChecbox(){
    await this.page.getByLabel('Syarat dan Ketentuan').check();
}

}

module.exports = {MelakaCatalogBuyerShippingInfoPage};