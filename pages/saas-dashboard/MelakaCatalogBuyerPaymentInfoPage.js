const { expect } = require("@playwright/test");

class MelakaCatalogBuyerPaymentInfoPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.catalog_buyer_delivery_info_header = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__header"]';
    this.catalog_buyer_step_delivery_info = '[data-testid="__confirmation-stepper__step-1"]'
    this.catalog_buyer_step_shipping = '[data-testid="__confirmation-stepper__step-2"]'
    this.catalog_buyer_step_payment = '[data-testid="__confirmation-stepper__step-3"]'
    this.catalog_buyer_shipping_info_edit_delivery_info_button = 'svg.cursor-pointer';
    // instruction
    this.cash_radio_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__radio__cash"]';
    this.bank_transfer_radio_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__radio__bank_transfer"]';
    this.pembayaran_tempo_radio_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__radio__term_of_payment"]';
    this.cash_instructions_label = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__cash__label"]';
    this.bank_transfer_instructions_label = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__label"]';
    this.pembayaran_tempo_instructions_label = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__term_of_payment__label"]';
    this.cash_instructions_list = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__cash__list"] li span';
    this.bank_transfer_instructions_list = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__list"] li span';
    this.pembayaran_tempo_instructions_list = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__term_of_payment__list"] li span';
    this.bank_transfer_info_seller_phone = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__seller-phone"]';
    this.bank_transfer_info_bank_name = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__bank-name"]';
    this.bank_transfer_info_account_number = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__bank-account-no"]';
    this.bank_transfer_info_copy_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__button__copy"]';
    this.bank_transfer_info_bank_holder_name = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__bank-owner-name"]';
    this.bayar_sekarang_button = '[data-testid="__button__checkout"]';
}

async validateDefaultPaymentInfoPageHeader(shipping){
    if (shipping === 'Manual Shipment'){
        await expect(this.page.locator(this.catalog_buyer_delivery_info_header)).toHaveText('Konfirmasi Pesanan');
        await expect(this.page.locator(this.catalog_buyer_step_delivery_info + ' span').nth(1)).toHaveText('Informasi Pesanan');
        await expect(this.page.locator(this.catalog_buyer_step_delivery_info + ' span').nth(0)).toHaveAttribute('class', /bg-green-700/);
        await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(1)).toHaveText('Pengiriman');
        await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(0)).toHaveAttribute('class', /bg-green-700/);
        await expect(this.page.locator(this.catalog_buyer_step_payment + ' span').nth(2)).toHaveText('Pembayaran');
        await expect(this.page.locator(this.catalog_buyer_step_payment + ' span').nth(1)).toHaveText('3');
        await expect(this.page.locator(this.catalog_buyer_step_payment + ' span').nth(0)).toHaveAttribute('class', /bg-blue-B700/);
    } else {
        await expect(this.page.locator(this.catalog_buyer_delivery_info_header)).toHaveText('Konfirmasi Pesanan');
        await expect(this.page.locator(this.catalog_buyer_step_delivery_info + ' span').nth(1)).toHaveText('Informasi Pesanan');
        await expect(this.page.locator(this.catalog_buyer_step_delivery_info + ' span').nth(0)).toHaveAttribute('class', /bg-green-700/);
        await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(2)).toHaveText('Pembayaran');
        await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(1)).toHaveText('2');
        await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(0)).toHaveAttribute('class', /bg-blue-B700/);
    }
}

async validateRecipientDeliveryInfoValue(email, address=''){
    await expect(this.page.getByText('Hubungi')).toBeVisible();
    await expect(this.page.getByText(email)).toBeVisible()
    await expect(this.page.locator(this.catalog_buyer_shipping_info_edit_delivery_info_button).nth(0)).toBeVisible();
    if (address===''){
        await expect(this.page.getByText('Pengiriman')).toBeVisible();
        await expect(this.page.getByTitle('Diterima Di Tempat')).toBeVisible();
    } else{
        await expect(this.page.getByText('Dikirim ke')).toBeVisible();
        await expect(this.page.getByText(address)).toBeVisible();
        await expect(this.page.locator(this.catalog_buyer_shipping_info_edit_delivery_info_button).nth(1)).toBeVisible()
        await expect(this.page.getByText('Pengiriman').nth(1)).toBeVisible();
        await expect(this.page.getByText('Dengan Pengiriman')).toBeVisible();
        await expect(this.page.locator(this.catalog_buyer_shipping_info_edit_delivery_info_button).nth(2)).toBeVisible()
    }
}

async validatePaymentInfoSection(){
    await expect(this.page.getByText('Pilih Pembayaran')).toBeVisible()
}

async validateCashInstructions(){
    // validate cash instructions
    const instructions1 = 'Dalam metode pembayaran tunai, uang pembayaran harus segera diserahkan oleh pembeli kepada penjual.'
    const instructions2 = 'Pastikan bahwa penjual menerima uang pembayaran dari pembeli segera setelah transaksi selesai.'
    const instructions3 = 'Pemesanan akan segera diproses begitu transaksi dibuat'
    await this.page.locator(this.cash_radio_button).click();
    await this.page.waitForSelector(this.cash_instructions_label);
    await expect(this.page.locator(this.cash_instructions_label)).toHaveText('Instruksi Pembayaran Tunai');
    await expect(this.page.locator(this.cash_instructions_list).nth(0)).toHaveText(instructions1);
    await expect(this.page.locator(this.cash_instructions_list).nth(1)).toHaveText(instructions2);
    await expect(this.page.locator(this.cash_instructions_list).nth(2)).toHaveText(instructions3);
}

async validateBankTransferInstructions(phone, bank_account){
    // validate bank transfer instructions
    const instructions1 = 'Untuk pembelian dengan pembayaran bank transfer, pembeli perlu menyelesaikan pembayaran dengan cara mengirim uang ke akun bank penjual:'
    const instructions2 = 'Pembeli perlu memberitahu penjual ketika pembayaran sudah dilakukan. Hubungi Penjual via Nomor:'

    await this.page.locator(this.bank_transfer_radio_button).click();
    await this.page.waitForSelector(this.bank_transfer_instructions_label);
    await expect(this.page.locator(this.bank_transfer_instructions_label)).toHaveText('Instruksi Pembayaran Bank Transfer');
    await expect(this.page.locator(this.bank_transfer_instructions_list).nth(0)).toHaveText(instructions1);
    await expect(this.page.locator(this.bank_transfer_instructions_list).nth(1)).toContainText(instructions2);
    await expect(this.page.locator(this.bank_transfer_info_seller_phone)).toHaveText(await phone)
    await expect(this.page.locator(this.bank_transfer_info_bank_name)).toHaveText(await bank_account.bank)
    await expect(this.page.locator(this.bank_transfer_info_account_number)).toHaveText(await bank_account.account_number)
    await expect(this.page.locator(this.bank_transfer_info_copy_button)).toBeVisible();
    await expect(this.page.locator(this.bank_transfer_info_bank_holder_name)).toHaveText(await bank_account.holder_name)
}

async validatePembayaranTempoInstructions(){
    // validate bank transfer instructions
    const instructions1 = 'Untuk pembelian dengan pembayaran tempo, pembeli bisa menyelesaikan pembayaran dalam tempo yang disepakati dengan penjual'
    const instructions2 = 'Pastikan penjual membuat kesepakatan pembayaran tempo dengan pembeli'
    const instructions3 = 'Pemesanan akan segera diproses begitu transaksi dibuat'

    await this.page.locator(this.pembayaran_tempo_radio_button).click();
    await this.page.waitForSelector(this.pembayaran_tempo_instructions_label);
    await expect(this.page.locator(this.pembayaran_tempo_instructions_label)).toHaveText('Instruksi Pembayaran Tempo');
    await expect(this.page.locator(this.pembayaran_tempo_instructions_list).nth(0)).toHaveText(instructions1);
    await expect(this.page.locator(this.pembayaran_tempo_instructions_list).nth(1)).toContainText(instructions2);
    await expect(this.page.locator(this.pembayaran_tempo_instructions_list).nth(2)).toContainText(instructions3);
}

async validatePaymentAvailable(payments){
    // validate payment availability
    for (const payment of payments) {
        switch (payment) {
            case 'Cash':
                await this.page.waitForSelector(this.cash_radio_button);
                await expect(this.page.locator(this.cash_radio_button)).toBeVisible();
                await expect(this.page.locator(this.cash_radio_button+' ~ label')).toHaveText('Tunai');
                break;
            case 'Bank Transfer':
                await this.page.waitForSelector(this.bank_transfer_radio_button);
                await expect(this.page.locator(this.bank_transfer_radio_button)).toBeVisible();
                await expect(this.page.locator(this.bank_transfer_radio_button+' ~ label')).toHaveText('Bank Transfer');
                break;
            case 'Pembayaran Tempo':
                await this.page.waitForSelector(this.pembayaran_tempo_radio_button);
                await expect(this.page.locator(this.pembayaran_tempo_radio_button)).toBeVisible();
                await expect(this.page.locator(this.pembayaran_tempo_radio_button+' ~ label')).toHaveText('Pembayaran Tempo');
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
                await expect(this.page.locator(this.cash_radio_button)).not.toBeVisible();
                break;
            case 'Bank Transfer':
                await expect(this.page.locator(this.bank_transfer_radio_button)).not.toBeVisible();
                break;
            case 'Pembayaran Tempo':
                await expect(this.page.locator(this.pembayaran_tempo_radio_button)).not.toBeVisible();
                break;
            default:
                break;
        }
    }
}

async selectPaymentMethod(payment){
    switch (payment) {
        case 'Cash':
            await this.page.waitForSelector(this.cash_instructions_label);
            await this.page.locator(this.cash_instructions_label).click();
            break;
        case 'Bank Transfer':
            await this.page.waitForSelector(this.bank_transfer_instructions_label);
            await this.page.locator(this.bank_transfer_instructions_label).click();
            break;
        case 'Pembayaran Tempo':
            await this.page.waitForSelector(this.pembayaran_tempo_instructions_label);
            await this.page.locator(this.pembayaran_tempo_instructions_label).click();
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

module.exports = {MelakaCatalogBuyerPaymentInfoPage};