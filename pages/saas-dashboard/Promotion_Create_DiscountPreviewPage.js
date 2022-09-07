const { expect } = require("@playwright/test");

class DiscountPreviewPage {

constructor(page) {
    this.page = page;
    //header
    this.header_pratinjau_txt = '[data-testid="create-discount-preview__text__header"]';
    //creation progress step
    this.isi_informasi_promosi_progress_txt = '[data-testid="create-discount-preview__text__promotion-progress-information"]';
    this.tambahkan_produk_progress_txt = '[data-testid="create-discount-preview__text__add-product-progress"]';
    this.pratinjau_txt = '[data-testid="create-discount-preview__text__preview-progress"]';
    //basic info section
    this.rincian_dasar_title_txt = '[data-testid="create-discount-preview__text__basic-details-title"]';
    this.toko_online_txt = '[data-testid="create-discount-preview__text__online-shop"]';
    this.tipe_promosi_txt = '[data-testid="create-discount-preview__text__promotion-type"]';
    this.nama_promosi_diskon_txt = '[data-testid="create-discount-preview__text__promotion-discount-name"]';
    this.waktu_mulai_txt = '[data-testid="create-discount-preview__text__start-time"]';
    this.waktu_berakhir_txt = '[data-testid="create-discount-preview__text__end-time]';
    //product info section 
    this.produk_dalam_promosi_title_txt = '[data-testid="create-discount-preview__text__product-in-promotion-title"]'; 
    this.keyword_search_field = '[data-testid="create-discount-preview__field__keyword-search"]';
    this.empty_product_txt = '[data-testid="create-discount-preview__text__empty-product"]';
    //produk list
    //expanded
    this.nama_produk_txt = '[data-testid="create-discount-preview__text__product-name"]';
    this.sku_txt = '[data-testid="create-discount-preview__text__sku"]';
    this.harga_awal_txt = '[data-testid="create-preview-add-product__text__starting-price"]';
    this.nominal_diskon_txt = '[data-testid="create-discount-preview__text__discount-amount"]';
    this.varian_txt = '[data-testid="create-discount-preview__text__variant"]';
    this.expand_icon = '[data-testid="create-discount-preview__icon__expand"]';
    //expanded
    this.expanded_nama_produk_txt = '[data-testid="create-discount-preview__text__expanded-product-name"]';
    this.expanded_sku_txt = '[data-testid="create-discount-preview__text__expanded_sku"]';
    this.expanded_harga_awal_txt = '[data-testid="create-discount-preview__text__expanded-starting-price"]';
    this.expanded_stok_txt = '[data-testid="create-discount-preview__text__expanded-stock"]';
    this.expanded_nominal_diskon_field = '[data-testid="create-discount-preview__field__expanded-discount-amount"]';
    this.expanded_stok_promosi_field = '[data-testid="create-discount-preview__field__expanded-promotion-stock"]';
    this.expanded_batas_transaksi_field = '[data-testid="create-discount-preview__field__expanded-transaction-limit"]';
    //save
    this.keluar_simpan_draft_button = '[data-testid="create-discount-preview__button__save-as-draft"]';
    this.lanjutkan_button = '[data-testid="create-discount-preview__button__continue"]';
    //popup save
    this.popup_create_process_title_txt = '[data-testid="create-discount-preview__text__popup-create-process-title"]';
    this.popup_create_process_close_icon = '[data-testid="create-discount-preview__button__popup-create-process-close"]';
    this.popup_create_process_kembali_ke_daftar_button = '[data-testid="create-discount-preview__button__popup-create-process-back-to-list"]';
    this.popup_create_process_buat_promosi_baru_button = '[data-testid="create-discount-preview__button__create-new-promotion"]';
}
    
async previewBasicInfoProgressBar() {
    await this.page.click(this.isi_informasi_promosi_progress_txt);
}

async previewAddProductProgressbar() {
    await this.page.click(this.tambahkan_produk_progress_txt);
}

async previewClickDraft() {
    await this.page.click(this.keluar_simpan_draft_button);
}

async previewCompleteTokopediaDiscount() {
    //validate tokopedia basic info section
    //validate tokopedia add product section
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async previewCompleteShopeeDiscount() {
    //validate shopee basic info section
    //validate shopee add product section
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async previewCompleteMultiDiscount() {
    //validate multi basic info section
    //validate multi add product section
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async completeTokped1(promotion_data){
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveValue(await promotion_data.discount_promotion_name);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveValue(await promotion_data.start_time);
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveValue(await discount_dat.end_time2);
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async completeTokped2(promotion_data2){
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveValue(await promotion_data2.discount_promotion_name2);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveValue(await promotion_data2.start_time2);
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveValue(await promotion_data2.end_time2);
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async completeShopee1(promotion_data){
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveValue(await promotion_data.discount_promotion_name);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveValue(await promotion_data.start_time);
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveValue(await discount_dat.end_time2);
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async completeShopee2(promotion_data2){
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveValue(await promotion_data2.discount_promotion_name2);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveValue(await promotion_data2.start_time2);
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveValue(await promotion_data2.end_time2);
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async completeMulti1(promotion_data){
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveValue(await promotion_data.discount_promotion_name);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveValue(await promotion_data.start_time);
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveValue(await discount_dat.end_time2);
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async completeMulti2(promotion_data2){
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveValue(await promotion_data2.discount_promotion_name2);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveValue(await promotion_data2.start_time2);
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveValue(await promotion_data2.end_time2);
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async previewValidateTokped(promotion_data, product1, product2) {
    await expect(this.page.locator(this.toko_online_txt)).toHaveText("Tokopedia");
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveValue(await promotion_data.discount_promotion_name2);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveValue(await promotion_data.start_time);
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveValue(await promotion_data.end_time);
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(await product1.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(await product1.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(await product1.product_stock);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(await product1.product_price);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field, await product2.product_name2);
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(await product2.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(await product2.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(await product2.product_stock);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(await product2.product_price);
    await this.page.click(this.expand_icon);
}

async previewValidateShopee(promotion_data, product1, product2) {
    await expect(this.page.locator(this.toko_online_txt)).toHaveText("Shopee");
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveValue(await promotion_data.discount_promotion_name2);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveValue(await promotion_data.start_time);
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveValue(await promotion_data.end_time);
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(await product1.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(await product1.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(await product1.product_stock);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(await product1.product_price);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field, await product2.product_name2);
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(await product2.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(await product2.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(await product2.product_stock);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(await product2.product_price);
    await this.page.click(this.expand_icon);
}

async previewValidateMulti(promotion_data, product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await expect(this.page.locator(this.toko_online_txt)).toHaveText("Shopee");
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveValue(await promotion_data.discount_promotion_name2);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveValue(await promotion_data.start_time);
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveValue(await promotion_data.end_time);
    await this.page.fill(this.keyword_search_field, await promotion_data.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(await product1_tokped.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(await product1_tokped.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(await product1_tokped.product_stock);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(await product1_tokped.product_price);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(await product1_shopee.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(await product1_shopee.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(await product1_shopee.product_stock);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(await product1_shopee.product_price);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field, await product2.product_name2);
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(await product2_tokped.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(await product2_tokped.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(await product2_tokped.product_stock);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(await product2_tokped.product_price);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(await product2_shopee.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(await product2_shopee.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(await product2_shopee.product_stock);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(await product2_shopee.product_price);
    await this.page.click(this.expand_icon);
}

async validatePreviewProductList(product1, product2){
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(await product1.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(await product1.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(await product1.product_stock);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(await product1.product_price);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field, await product2.product_name2);
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(await product2.product_name2);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(await product2.product_sku2);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(await product2.product_stock2);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(await product2.product_price2);
    await this.page.click(this.expand_icon);
}

async validatePreviewProductListMulti(product1, product2){
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(await product1.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(await product1.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(await product1.product_stock);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(await product1.product_price);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(await product1.product_namea);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(await product1.product_skua);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(await product1.product_stocka);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(await product1.product_pricea);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field, await product2.product_name2);
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(await product2.product_name2);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(await product2.product_sku2);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(await product2.product_stock2);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(await product2.product_price2);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(await product2.product_namea2);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(await product2.product_skua2);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(await product2.product_stocka2);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(await product2.product_pricea2);
    await this.page.click(this.expand_icon);
}

async validatePreviewProductListNotFound(){
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    //assert list produk show info product not found
}
    
}
    
module.exports = {DiscountPreviewPage};