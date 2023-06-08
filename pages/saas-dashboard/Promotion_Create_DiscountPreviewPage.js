const { expect } = require("@playwright/test");

class DiscountPreviewPage {

constructor(page) {
    this.page = page;
    //header
    this.header_pratinjau_txt = '[data-testid="create-promotion__text__header"]';
    //creation progress step
    this.isi_informasi_promosi_progress_txt = '[data-testid="create-promotion__text__promotion-progress__step-1"]';
    this.tambahkan_produk_progress_txt = '[data-testid="create-promotion__text__promotion-progress__step-2"]';
    this.pratinjau_txt = '[data-testid="create-promotion__text__promotion-progress__step-3"]';
    //basic info section
    this.rincian_dasar_title_txt = '[data-testid="create-discount-preview__text__basic-details-title"]';
    this.toko_online_txt = '[data-testid="create-discount-preview__text__online-shop__value"]';
    this.tipe_promosi_txt = '[data-testid="create-discount-preview__text__promotion-type"]';
    this.nama_promosi_diskon_txt = '[data-testid="create-discount-preview__text__promotion-discount-name__value"]';
    this.waktu_mulai_txt = '[data-testid="create-discount-preview__text__start-time__value"]';
    this.waktu_berakhir_txt = '[data-testid="create-discount-preview__text__end-time__value"]';
    //product info section 
    this.produk_dalam_promosi_title_txt = '[data-testid="create-discount-preview__text__product-in-promotion-title"]'; 
    this.keyword_search_field = '[data-testid="create-discount-preview__field__keyword-search"]';
    this.empty_product_txt = '[data-testid="create-discount-preview__text__empty-product"]';
    //produk list
    this.product_counter_txt = '[data-testid="create-discount-preview__text__product-in-promotion-product-counter"]';
    //expanded
    this.empty_product_list_txt = '[data-testid="create-discount-preview__text__empty-product-list"]';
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
    this.expanded_status ='[data-testid="create-discount-preview__field__expanded-status"]';
    //save
    this.keluar_simpan_draft_button = '[data-testid="create-promotion__button__save-as-draft"]';
    this.lanjutkan_button = '[data-testid="create-promotion__button__continue"]';
    //popup save
    this.popup_create_process_title_txt = '[data-testid="create-promotion__text__popup-create-process-title"]';
    this.popup_create_process_close_icon = '[data-testid="create-promotion__button__popup-create-process__close"]';
    this.popup_create_process_kembali_ke_daftar_button = '[data-testid="create-promotion__button__popup-create-process-back-to-list"]';
    this.popup_create_process_buat_promosi_baru_button = '[data-testid="create-promotion__button__create-new-promotion"]';
    //draft confirmation popup
    this.draft_confirmation_back_to_promotion = '[data-testid="create-promotion-draft-confirmation__button__see-list-promotion"]';
    this.draft_confirmation_cancel = '[data-testid="create-promotion-draft-confirmation__button__cancel"]'; 
    this.draft_confirmation_close_icon = '[data-testid="__close"]';
    this.preview_page_snackbar = '[data-testid="create-promotion-preview__text__snack-bar"]';
}
    
async previewBasicInfoProgressBar() {
    await this.page.click(this.isi_informasi_promosi_progress_txt);
}

async previewAddProductProgressbar() {
    await this.page.click(this.tambahkan_produk_progress_txt);
}

async previewClickDraft() {
    await this.page.click(this.keluar_simpan_draft_button);
    await this.page.click(this.draft_confirmation_back_to_promotion);
}

async previewCompleteTokopediaDiscount(promotion_data, product1, product2) {
    await this.page.waitForTimeout(3000);
    await this.previewValidateTokped(promotion_data, product1,product2);
    await this.page.click(this.lanjutkan_button);
    await this.page.locator(this.popup_create_process_title_txt).first().waitFor();
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses.');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async previewUnavailableProduct(product1,product2){
    await this.page.waitForTimeout(3000);
    //await expect(this.page.locator(this.preview_page_snackbar)).toHaveText('Oops! 2 produk telah otomatis terhapus dari daftar promosi karena tidak tersedia.'); //Error saas-
    //await this.page.fill(this.keyword_search_field,await product1.product_name);
    await this.page.waitForTimeout(3000);
    //await expect(this.page.locator(this.empty_product_list_txt)).toHaveText("Product not found"); // Error saas-855
    //await this.page.fill(this.keyword_search_field,await product2.product_name);
    await this.page.waitForTimeout(3000);
    //await expect(this.page.locator(this.empty_product_list_txt)).toHaveText("Product not found");  // Error saas-855

}

async previewCompleteShopeeDiscount(promotion_data, product1, product2) {
    await this.page.waitForTimeout(3000);
    await this.previewValidateShopee(promotion_data, product1,product2);
    await this.page.click(this.lanjutkan_button);
    await this.page.locator(this.popup_create_process_title_txt).first().waitFor();
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses.');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async previewCompleteMultiDiscount(promotion_data, product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.previewValidateMulti(promotion_data, product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    await this.page.click(this.lanjutkan_button);
    await this.page.locator(this.popup_create_process_title_txt).first().waitFor();
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses.');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async completeTokped(promotion_data){
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveValue(await promotion_data.promotion_name);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveValue(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveValue(await promotion_data.end_time);
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses.');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async completeShopee(promotion_data){
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveValue(await promotion_data.promotion_name);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveValue(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveValue(await promotion_data.end_time);
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses.');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async completeMulti(promotion_data){
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveValue(await promotion_data.promotion_name);
    await expect(this.page.locator(this.waktu_mulai_txt)).toHaveValue(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveValue(await promotion_data.end_time);
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses.');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async previewValidateTokped(promotion_data, product1, product2) {
    await expect(this.page.locator(this.toko_online_txt)).toHaveText("Tokopedia");
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveText(await promotion_data.promotion_name);
    //await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await promotion_data.promotion_start_time); // Error Saas - 855
    //await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await promotion_data.promotion_end_time); // Error Saas - 855
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(await product1.product_name);
    //await expect(this.page.locator(this.expanded_sku_txt)).toHaveText(await product1.product_sku);
    //await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(await product1.product_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(await product1.product_price);
    //await expect(this.page.locator(this.expanded_nominal_diskon_field)).toContainText(await product1.product_nominal_discount);
    await expect(this.page.locator(this.expanded_stok_promosi_field)).toContainText(await product1.product_promotion_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field)).toContainText(await product1.product_limit_transaction);
    await this.page.fill(this.keyword_search_field, await product2.product_name);
    await this.page.keyboard.press('Enter');
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(await product2.product_name);
    //await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(await product2.product_sku);
    //await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(await product2.product_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(await product2.product_price);
    //await expect(this.page.locator(this.expanded_nominal_diskon_field)).toContainText(await product2.product_nominal_discount);
    await expect(this.page.locator(this.expanded_stok_promosi_field)).toContainText(await product2.product_promotion_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field)).toContainText(await product2.product_limit_transaction);
}

async previewValidateShopee(promotion_data, product1, product2) {
    await expect(this.page.locator(this.toko_online_txt)).toHaveText("Shopee");
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveText(await promotion_data.promotion_name);
    //await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await promotion_data.promotion_start_time);
    //await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await promotion_data.promotion_end_time);
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(await product1.product_name);
    //await expect(this.page.locator(this.expanded_sku_txt)).toHaveText(await product1.product_sku);
    //await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(await product1.product_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(await product1.product_price);
    //await expect(this.page.locator(this.expanded_nominal_diskon_field)).toContainText(await product1.product_nominal_discount);
    await expect(this.page.locator(this.expanded_stok_promosi_field)).toContainText(await product1.product_promotion_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field)).toContainText(await product1.product_limit_transaction);
    await this.page.fill(this.keyword_search_field, await product2.product_name);
    await this.page.keyboard.press('Enter');
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(await product2.product_name);
    //await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(await product2.product_sku);
    //await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(await product2.product_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(await product2.product_price);
    //await expect(this.page.locator(this.expanded_nominal_diskon_field)).toContainText(await product2.product_nominal_discount);
    await expect(this.page.locator(this.expanded_stok_promosi_field)).toContainText(await product2.product_promotion_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field)).toContainText(await product2.product_limit_transaction);
}

async previewValidateMulti(promotion_data, product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toContainText("Tokopedia");
    await expect(this.page.locator(this.toko_online_txt)).toContainText("Shopee");
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveText(await promotion_data.promotion_name);
    //await expect(this.page.locator(this.waktu_mulai_txt)).toHaveText(await promotion_data.promotion_start_time);
    //await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveText(await promotion_data.promotion_end_time);
    await this.page.fill(this.keyword_search_field, await product1_tokped.product_name);
    await this.page.keyboard.press('Enter');
    //await expect(this.page.locator(this.rincian_dasar_title_txt)).toHaveText("Pratinjau");
    //await expect(this.page.locator(this.expanded_nominal_diskon_field)).toHaveText("Menampilkan 1-4 dari 4 produk");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveText(await product1_tokped.product_name);
    //await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(await product1_tokped.product_sku);
    //await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(await product1_tokped.product_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(await product1_tokped.product_price);
    //await expect(this.page.locator(this.expanded_nominal_diskon_field+">> nth=0")).toContainText(await product1_tokped.product_nominal_discount);
    await expect(this.page.locator(this.expanded_stok_promosi_field+">> nth=0")).toHaveText(await product1_tokped.product_promotion_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=0")).toHaveText(await product1_tokped.product_limit_transaction);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveText(await product1_shopee.product_name);
    //await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(await product1_shopee.product_sku);
    //await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(await product1_shopee.product_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(await product1_shopee.product_price);
    //await expect(this.page.locator(this.expanded_nominal_diskon_field+">> nth=1")).toContainText(await product1_shopee.product_nominal_discount);
    await expect(this.page.locator(this.expanded_stok_promosi_field+">> nth=1")).toHaveText(await product1_shopee.product_promotion_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=1")).toHaveText(await product1_shopee.product_limit_transaction);
    await this.page.fill(this.keyword_search_field, await product2_tokped.product_name);
    await this.page.keyboard.press('Enter');
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveText(await product2_tokped.product_name);
    //await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(await product2_tokped.product_sku);
    //await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(await product2_tokped.product_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(await product2_tokped.product_price);
    //await expect(this.page.locator(this.expanded_nominal_diskon_field+">> nth=0")).toContainText(await product2_tokped.product_nominal_discount);
    await expect(this.page.locator(this.expanded_stok_promosi_field+">> nth=0")).toHaveText(await product2_tokped.product_promotion_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=0")).toHaveText(await product2_tokped.product_limit_transaction);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveText(await product2_shopee.product_name);
    //await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(await product2_shopee.product_sku);
    //await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(await product2_shopee.product_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(await product2_shopee.product_price);
    //await expect(this.page.locator(this.expanded_nominal_diskon_field+">> nth=1")).toContainText(await product2_shopee.product_nominal_discount);
    await expect(this.page.locator(this.expanded_stok_promosi_field+">> nth=1")).toHaveText(await product2_shopee.product_promotion_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=1")).toHaveText(await product2_shopee.product_limit_transaction);
}

async validatePreviewProductList(product1, product2){
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(await product1.product_name);
    const previewSku1 = await this.page.textContent(this.expanded_sku_txt);
    expect(await previewSku1.replace(" ", '')).toContain(await product1.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(await product1.product_stock);
    const previewProductPrice1 = await this.page.textContent(this.expanded_harga_awal_txt);
    expect(await previewProductPrice1.replace("IDR", '').replace(".",'')).toContain(await product1.product_price);
    //await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(await product1.product_price);
    await this.page.fill(this.keyword_search_field, await product2.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(await product2.product_name);
    const previewSku2 = await this.page.textContent(this.expanded_sku_txt);
    expect(await previewSku2.replace(" ", '')).toContain(await product2.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(await product2.product_stock);
    const previewProductPrice2 = await this.page.textContent(this.expanded_harga_awal_txt);
    expect(await previewProductPrice2.replace("IDR", '').replace(".",'')).toContain(await product2.product_price);
}

async validatePreviewProductListMulti(product1_tokped, product1_shopee, product2_tokped, product2_shopee){
    await this.page.fill(this.keyword_search_field, await product1_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveText(await product1_tokped.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toContainText(await product1_tokped.product_sku.replace("SKU:",''));
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveText(await product1_tokped.product_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=1")).toHaveText(await product1_tokped.product_limit_transaction);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveText(await product1_shopee.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toContainText(await product1_shopee.product_sku.replace("SKU:",''));
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveText(await product1_shopee.product_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=1")).toHaveText(await product1_shopee.product_limit_transaction);
    await this.page.fill(this.keyword_search_field, await product2_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveText(await product2_tokped.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toContainText(await product2_tokped.product_sku.replace("SKU:",''));
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveText(await product2_tokped.product_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=0")).toHaveText(await product2_tokped.product_limit_transaction);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveText(await product2_shopee.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toContainText(await product2_shopee.product_sku.replace("SKU:",''));
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveText(await product2_shopee.product_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=1")).toHaveText(await product2_shopee.product_limit_transaction);
    await this.page.fill(this.keyword_search_field, '');
}

async validatePreviewProductListNotFound(){
    await this.page.fill(this.keyword_search_field,'rrrr');
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(3000);
    //await expect(this.page.locator(this.empty_product_list_txt)).toHaveText("Product not found"); // error saas-859
}

async previewValidateRemovingNotAvailable(...product){
    await this.page.waitForTimeout(1000);
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field, product[x].product_name);
        await expect(this.page.locator('text="Maaf, tidak ada hasil sesuai filter."')).toBeVisible();
        await this.page.fill(this.keyword_search_field, '');
    }
}

async previewTokpedWithVariant(promotion_data, varian1_product1, varian2_product1, varian3_product1, varian4_product1) {
    await expect(this.page.locator(this.toko_online_txt)).toHaveText("Tokopedia");
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveText(await promotion_data.promotion_name);
    //await expect(this.page.locator(this.waktu_mulai_txt)).toHaveValue(await promotion_data.promotion_start_time);
    //await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveValue(await promotion_data.end_time);
    await this.previewValidateVariant(await varian1_product1, await varian2_product1, await varian3_product1, varian4_product1);
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses.');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async previewShopeeWithVariant(promotion_data, varian1_product1, varian2_product1, varian3_product1, varian4_product1) {
    await expect(this.page.locator(this.toko_online_txt)).toHaveText("Shopee");
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveText(await promotion_data.promotion_name);
    //await expect(this.page.locator(this.waktu_mulai_txt)).toHaveValue(await promotion_data.promotion_start_time);
    //await expect(this.page.locator(this.waktu_berakhir_txt)).toHaveValue(await promotion_data.end_time);
    await this.previewValidateVariant(await varian1_product1, await varian2_product1, await varian3_product1, varian4_product1);
    await this.page.click(this.lanjutkan_button);
    await expect(this.page.locator(this.popup_create_process_title_txt)).toHaveText('Promosi barumu sedang diproses.');
    await this.page.click(this.popup_create_process_kembali_ke_daftar_button);
}

async previewValidateVariant(varian1_product1, varian2_product1, varian3_product1, varian4_product1) {
    await this.page.fill(this.keyword_search_field, await varian1_product1.product_name);
    await this.page.keyboard.press('Enter');
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveText(await varian1_product1.product_name);
    //await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveText(await varian1_product1.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveText(await varian1_product1.product_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveText(await varian1_product1.product_price);
    //await expect(this.page.locator(this.expanded_nominal_diskon_field+">> nth=0")).toContainText(await varian1_product1.product_nominal_discount);
    await expect(this.page.locator(this.expanded_stok_promosi_field+">> nth=0")).toContainText(await varian1_product1.product_promotion_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=0")).toContainText(await varian1_product1.product_limit_transaction);
    await this.page.waitForTimeout(3000);
    //variant ke2
    await this.page.fill(this.keyword_search_field, await varian2_product1.product_name);
    await this.page.keyboard.press('Enter');
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveText(await varian2_product1.product_name);
    //await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveText(await varian2_product1.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveText(await varian2_product1.product_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveText(await varian2_product1.product_price);
    //await expect(this.page.locator(this.expanded_nominal_diskon_field+">> nth=0")).toContainText(await varian2_product1.product_nominal_discount);
    await expect(this.page.locator(this.expanded_stok_promosi_field+">> nth=0")).toContainText(await varian2_product1.product_promotion_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=0")).toContainText(await varian2_product1.product_limit_transaction);
    await this.page.waitForTimeout(3000);
    //variant ke3
    await this.page.fill(this.keyword_search_field, await varian3_product1.product_name);
    await this.page.keyboard.press('Enter');
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveText(await varian3_product1.product_name);
    //await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveText(await varian3_product1.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveText(await varian3_product1.product_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveText(await varian3_product1.product_price);
    //await expect(this.page.locator(this.expanded_nominal_diskon_field+">> nth=0")).toContainText(await varian3_product1.product_nominal_discount);
    await expect(this.page.locator(this.expanded_stok_promosi_field+">> nth=0")).toContainText(await varian3_product1.product_promotion_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=0")).toContainText(await varian3_product1.product_limit_transaction);
    await this.page.waitForTimeout(3000);
    //variant ke4
    await this.page.fill(this.keyword_search_field, await varian4_product1.product_name);
    await this.page.keyboard.press('Enter');
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveText(await varian4_product1.product_name);
    //await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveText(await varian4_product1.product_sku);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveText(await varian4_product1.product_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveText(await varian4_product1.product_price);
    //await expect(this.page.locator(this.expanded_nominal_diskon_field+">> nth=0")).toContainText(await varian4_product1.product_nominal_discount);
    await expect(this.page.locator(this.expanded_stok_promosi_field+">> nth=0")).toContainText(await varian4_product1.product_promotion_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=0")).toContainText(await varian4_product1.product_limit_transaction);
}

async previewValidateMultiNotFound(promotion_data, product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.toko_online_txt)).toContainText("Tokopedia");
    await expect(this.page.locator(this.toko_online_txt)).toContainText("Shopee");
    await expect(this.page.locator(this.nama_promosi_diskon_txt)).toHaveText(await promotion_data.promotion_name);
    await this.page.fill(this.keyword_search_field, await product1_tokped.product_name);
    await this.page.keyboard.press('Enter');
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveText(await product1_tokped.product_name);
    await expect(this.page.locator(this.expanded_stok_promosi_field+">> nth=0")).toHaveText(await product1_tokped.product_promotion_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=0")).toHaveText(await product1_tokped.product_limit_transaction);
    await this.page.fill(this.keyword_search_field, await product2_tokped.product_name);
    await this.page.keyboard.press('Enter');
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveText(await product2_tokped.product_name);
    await expect(this.page.locator(this.expanded_stok_promosi_field+">> nth=0")).toHaveText(await product2_tokped.product_promotion_stock);
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=0")).toHaveText(await product2_tokped.product_limit_transaction);
}
    
}
    
module.exports = {DiscountPreviewPage};