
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
async searchAndDraftDetail () {
    // input keyword
    // search
    // click lihat detail on selected project
}

// async validatePromotionCard(promotion,index) {

//     index = searchPromotionIndex(promotion.name)
//     await expect(this.page.locator(this.toko_online_txt.nth(0))).toHaveText('Shopee');
//     await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await shop_voucher_data.shop_voucher_name);
//     await expect(this.page.locator(this.nama_voucher_txt)).toHaveText(await shop_voucher_data.voucher_code);
//     await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await shop_voucher_data.start_time);
//     await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await shop_voucher_data.end_time);
//     await expect(this.page.locator(this.waktu_tampil_voucher_txt)).toHaveText('-');
// }

async searchPromotionIndex(promotion_name) {
    // index
    const elementsCount = await this.promotion_name.count();
    const pagesCount = await this.lastPage.textContent(); // 10
    for (let i = 0; i < pagesCount; i++)  {
        for(let i = 0; i < elementsCount; i++) {
            if ((this.promotion_name.nth(i).textContent() == promo_name)){
                return i
            }
        }
        await this.page.click(this.pagination.nth(i+1));
    }
}

}

module.exports = {PromotionPage};