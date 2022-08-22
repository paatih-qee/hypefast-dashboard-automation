
const { expect } = require("@playwright/test");

class PromotionPage {

constructor(page) {
    this.page = page;
    this.buat_promosi_baru_btn = '[data-testid="promotion__button__buat_promosi_baru"]';
    this.popup_tipe_promosi_voucher_toko_btn = '[data-testid="promotion__button__voucher-toko"]';
    this.popup_tipe_promosi_voucher_produk_btn = '[data-testid="promotion__button__voucher-produk"]';
    this.popup_tipe_promosi_diskon_btn = '[data-testid="promotion__button__diskon"]';
    this.popup_tipe_pilih_dan_lanjutkan_btn = '[data-testid="promotion__button__pilihan-dan-lanjutkan"]';
}

async createNewShopVoucher() {
    await this.page.click(this.buat_promosi_baru_btn);
    await this.page.click(this.popup_tipe_promosi_voucher_toko_btn);
    await this.page.click(this.popup_tipe_pilih_dan_lanjutkan_btn);
}

async createNewProductVoucher() {
    await this.page.click(this.buat_promosi_baru_btn);
    await this.page.click(this.popup_tipe_promosi_voucher_produk_btn);
    await this.page.click(this.popup_tipe_pilih_dan_lanjutkan_btn);
}

async createNewDiscount() {
    await this.page.click(this.buat_promosi_baru_btn);
    await this.page.click(this.popup_tipe_promosi_diskon_btn);
    await this.page.click(this.popup_tipe_pilih_dan_lanjutkan_btn);
}

async loginToMainDashboard(){
    //step step login
}

async goToMyPromotion() {
    //step ke promotion page
    //step ke my promotion
}

async goToCreateDiscount() {
    //klik tambah promosi
    //pilih promotion type (diskon)
    //klik Pilih dan lanjutkan
}

async searchAndDraftDetail () {
    // input keyword
    // search
    // click lihat detail on selected project
}

}

module.exports = {PromotionPage};