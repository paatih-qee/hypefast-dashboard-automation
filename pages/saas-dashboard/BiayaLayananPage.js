const { expect } = require("@playwright/test");

class BiayaLayananPage {

    constructor(page) {
        this.page = page;
        this.env = process.env.ENV;

        this.service_fee_title = '[data-testid="service-fee__text__title"]';
        this.service_fee_subtitle = '[data-testid="service-fee__text__service-fee__title"]';
        this.seller_input = '[data-testid="service-fee__input__service-fee__seller"]';
        this.seller_text = '[data-testid="service-fee__text__seller-description"]';
        this.buyer_input = '[data-testid="service-fee__input__service-fee__buyer"]';
        this.buyer_text = '[data-testid="service-fee__text__buyer-description"]';
        this.simulasi_biaya_layanan = '[data-testid="service-fee__text__service-fee-simulation__title"]';
        this.simulasi_biaya_layanan_link = '[data-testid="service-fee__link__service-fee-simulation"]';
        this.save_button = '[data-testid="service-fee__button__save"]';
        this.success_snackbar = '[data-testid="service-fee__snackbar__success-save"]';
    }

    async validateBiayaLayananDefaultPage(){
        await expect(this.page.locator(this.service_fee_title)).toHaveText("Biaya Layanan");
        await expect(this.page.locator(this.service_fee_subtitle)).toHaveText("Beban Biaya Layanan");
        await expect(this.page.locator(this.seller_input)).toBeVisible();
        await expect(this.page.locator(this.buyer_input)).toBeVisible();
        await expect(this.page.locator(this.seller_text)).toHaveText("Biaya layanan akan ditanggung oleh penjual.");
        await expect(this.page.locator(this.buyer_text)).toHaveText("Biaya layanan akan ditanggung oleh pembeli.");
        await expect(this.page.locator(this.simulasi_biaya_layanan)).toHaveText("Simulasi Biaya Layanan");
        await expect(this.page.locator(this.simulasi_biaya_layanan_link)).toBeVisible();
    }

    async clickPenjualRadioButton(){
        await this.page.click(this.seller_input, {timeout: 10000});
    }

    async clickPembeliRadioButton(){
        await this.page.click(this.buyer_input, {timeout: 10000});
    }

    async clickSaveButton(){
        await this.page.click(this.save_button, {timeout: 10000});
    }

    async validateSuccessSnackbar(){
        await this.page.waitForSelector(this.success_snackbar);
        await expect(this.page.locator(this.success_snackbar)).toHaveText("Beban biaya layanan berhasil diubah!");
    }
}
module.exports = {BiayaLayananPage};