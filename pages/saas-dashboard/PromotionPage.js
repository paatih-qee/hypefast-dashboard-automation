
const { expect } = require("@playwright/test");

class PromotionPage {

constructor(page) {
    this.page = page;
    this.daftar_promosi_header = '[data-testid="promotion__text__promotion-list-header"]';
    this.toko_online_dropdown = '[data-testid="promotion__dropdown__online-shop"]';
    this.toko_online_shopee_dropdown_list = '[data-testid="promotion__dropdownlist__shopee-online-shop"]';
    this.toko_online_tokopedia_dropdown_list = '[data-testid="promotion__dropdownlist__tokopedia-online-shop"]';
    this.tipe_promosi_dropdown = '[data-testid="promotion__dropdown__promotion-type"]';
    this.tipe_promosi_diskon_dropdownlist = '[data-testid="promotion__dropdownlist__discount-promotion-type"]';
    this.tipe_promosi_voucher_toko_dropdownlist = '[data-testid="promotion__dropdownlist__shop-voucher-promotion-type"]';
    this.tipe_promosi_voucher_produk_dropdownlist = '[data-testid="promotion__dropdownlist__product-voucher-promotion-type"]';
    this.atur_ulang_filter_base_button_text = '[data-testid="promotion__base_button_text__reset-filter"]';
    this.terapkan_button = '[data-testid="promotion__button__apply"]';
    this.semua_status_chips = '[data-testid="promotion__chips__all-status"]';
    this.dijadwalkan_status_chips = '[data-testid="promotion__chips__scheduled-status"]';
    this.dalam_proses_status_chips = '[data-testid="promotion__chips__inprogress-status"]';
    this.sedang_berlangsung_status_chips = '[data-testid="promotion__chips__ongoing-status"]';
    this.selesai_status_chips = '[data-testid="promotion__chips__ended-status"]';
    this.draft_status_chips = '[data-testid="promotion__chips__draft-status"]';
    this.update_terakhir_pada_waktu_text = '[data-testid="promotion__text__last-update"]';
    this.sinkronisasi_data_dari_toko_online_base_button_text = '[data-testid="promotion__base_button_text__sync-data-from-online-store"]';
    this.promotion_list_marketplace_name_text = '[data-testid="promotion__text__promotion-list-mp-name"]';
    this.promotion_list_tipe_promosi_text = '[data-testid="promotion__text__promotion-list-promotion-type"]';
    this.promotion_list_status_promosi_text = '[data-testid="promotion__text__promotion-list-promotion-status"]';
    this.promotion_list_nama_promosi_text = '[data-testid="promotion__text__promotion-list-promotion-name"]';
    this.promotion_list_start_time_promosi_text = '[data-testid="promotion__text__promotion-list-start-time"]';
    this.promotion_list_end_time_promosi_text = '[data-testid="promotion__text__promotion-list-start-time"]';
    this.promotion_list_penjualan_dari_promosi_text = '[data-testid="promotion__text__promotion-list-sales-from-promotion"]';
    this.promotion_list_pengeluaran_promosi_text = '[data-testid="promotion__text__promotion-list-promotion-expenses"]';
    this.promotion_list_lihat_detail_button = '[data-testid="promotion__button__promotion-list-see_detail"]';
    this.promotion_list_dropdownMobileDrawer = '[data-testid="promotion__promotion_list_dropdownMobileDrawer__promotion-list"]';
    this.promotion_list_edit_dropdownItemProps = '[data-testid="promotion__promotion_list_dropdownItemProps__promotion-list-edit"]';
    this.promotion_list_delete_dropdownItemProps = '[data-testid="promotion__promotion_list_dropdownItemProps__promotion-list-delete"]';
    this.promotion_list_duplicate_dropdownItemProps = '[data-testid="promotion__promotion_list_dropdownItemProps__promotion-list-duplicate"]';
    this.promotion_list_ended_dropdownItemProps = '[data-testid="promotion__promotion_list_dropdownItemProps__promotion-list-ended"]';
    this.buat_promosi_baru_btn = '[data-testid="promotion__button__buat_promosi_baru"]';
    this.popup_tipe_promosi_voucher_toko_btn = '[data-testid="promotion__button__voucher-toko"]';
    this.popup_tipe_promosi_voucher_produk_btn = '[data-testid="promotion__button__voucher-produk"]';
    this.popup_tipe_promosi_diskon_btn = '[data-testid="promotion__button__diskon"]';
    this.popup_tipe_pilih_dan_lanjutkan_btn = '[data-testid="promotion__button__pilihan-dan-lanjutkan"]';
    this.previous_page_arrow = '[data-testid="promotion__arrow__previous-page"]';
    this.next_page_arrow = '[data-testid="promotion__arrow__next-page"]';
    this.number_first_page_text = '[data-testid="promotion__text__number-first-page"]';
    this.number_last_page_text = '[data-testid="promotion__text__number-last-page"]';
    this.jumlah_toko_online_text = '[data-testid="promotion__text__total-marketplace"]'
    this.lanjutkan_draft_button = '[data-testid="promotion__button__continue-draft"]'
    // Popup delete promotion confirmation
    this.popup_header_hapus_promosi_text = '[data-testid="promotion-popup__text__delete-promotion-popup"]'
    this.popup_hapus_promosi_button = '[data-testid="promotion-popup__button__delete-promotion"]'
    this.popup_batalkan_button = '[data-testid="promotion-popup__button__cancel"]'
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

async filterPromotionListBasedOnOnlineShop(marketplace_name) {
    await this.page.click(this.toko_online_dropdown);
    await this.page.locator(`"text='${marketplace_name}'"`).click();
}

async verifySinglePromotionData(promotion_data) {
    await expect(this.page.locator(this.promotion_list_marketplace_name_text+">> nth=0")).toHaveText(await promotion_data.marketplace_name);
    await expect(this.page.locator(this.promotion_list_tipe_promosi_text+">> nth=0")).toHaveText(await promotion_data.promotion_type);
    await expect(this.page.locator(this.promotion_list_nama_promosi_text+">> nth=0")).toHaveText(await promotion_data.promotion_name);
    await expect(this.page.locator(this.promotion_list_start_time_promosi_text+">> nth=0")).toHaveText(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.promotion_list_end_time_promosi_text+">> nth=0")).toHaveText(await promotion_data.promotion_end_time);
}

async deleteSinglePromotion(promotion_name) {
    await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
    await this.page.click(this.promotion_list_delete_dropdownItemProps+">> nth=0");
    // Delete popup confirmation
    await this.page.click(this.popup_hapus_promosi_button);
    // Assert snackbar success delete
    // Assert that promotion gone from promotion list
    const get_promotion_name = await this.page.inputValue(this.promotion_list_marketplace_name_text+">> nth=0");
    expect(get_voucher_online_shop).not.toHaveText(promotion_name);
}

async verifyMultiplePromotionData(promotion_data) {
    // Verify total marketplace
    await expect(this.page.locator(this.jumlah_toko_online_text+">> nth=0")).toHaveText('2 toko online');
    // Verify data tokopedia
    await expect(this.page.locator(this.promotion_list_marketplace_name_text+">> nth=0")).toHaveText(await promotion_data.marketplace_name[0]);
    await expect(this.page.locator(this.promotion_list_tipe_promosi_text+">> nth=0")).toHaveText(await promotion_data.promotion_type);
    await expect(this.page.locator(this.promotion_list_nama_promosi_text+">> nth=0")).toHaveText(await promotion_data.promotion_name);
    await expect(this.page.locator(this.promotion_list_start_time_promosi_text+">> nth=0")).toHaveText(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.promotion_list_end_time_promosi_text+">> nth=0")).toHaveText(await promotion_data.promotion_end_time);
    // Verify data shopee
    await expect(this.page.locator(this.promotion_list_marketplace_name_text+">> nth=1")).toHaveText(await promotion_data.marketplace_name[1]);
    await expect(this.page.locator(this.promotion_list_tipe_promosi_text+">> nth=1")).toHaveText(await promotion_data.promotion_type);
    await expect(this.page.locator(this.promotion_list_nama_promosi_text+">> nth=1")).toHaveText(await promotion_data.promotion_name);
    await expect(this.page.locator(this.promotion_list_start_time_promosi_text+">> nth=1")).toHaveText(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.promotion_list_end_time_promosi_text+">> nth=1")).toHaveText(await promotion_data.promotion_end_time);
}

async deleteTokopediaFromMultiMarketplacePromotion(promotion_name) {
    // Delete tokopedia promotion
    await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=0");
    await this.page.click(this.promotion_list_delete_dropdownItemProps+">> nth=0");
    // Delete popup confirmation
    await this.page.click(this.popup_hapus_promosi_button);
    // Assert promotion name
    const get_promotion_name = await this.page(this.promotion_list_nama_promosi_text+">> nth=0");
    expect(get_promotion_name+">> nth=0").toHaveText(promotion_name);
    expect(get_promotion_name+">> nth=1").not.toHaveText(promotion_name);
    // Assert marketplace
    const get_promotion_marketplace = await this.page(this.promotion_list_marketplace_name_text+">> nth=0");
    expect(get_promotion_marketplace+">> nth=0").toHaveText('Shopee');
}

async deleteShopeeFromMultiMarketplacePromotion(promotion_name) {
    // Delete shopee promotion
    await this.page.click(this.promotion_list_dropdownMobileDrawer+">> nth=1");
    await this.page.click(this.promotion_list_delete_dropdownItemProps+">> nth=1");
    // Delete popup confirmation
    await this.page.click(this.popup_hapus_promosi_button);
    // Assert promotion name
    const get_promotion_name = await this.page(this.promotion_list_nama_promosi_text+">> nth=0");
    expect(get_promotion_name+">> nth=0").toHaveText(promotion_name);
    expect(get_promotion_name+">> nth=1").not.toHaveText(promotion_name);
    // Assert marketplace
    const get_promotion_marketplace = await this.page(this.promotion_list_marketplace_name_text+">> nth=0");
    expect(get_promotion_marketplace+">> nth=0").toHaveText('Tokopedia');
}

async filterDraftStatus() {
    await this.page.click(this.draft_status_chips);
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