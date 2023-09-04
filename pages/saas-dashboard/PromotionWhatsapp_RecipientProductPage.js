const { expect } = require("@playwright/test");
const {promotionWhatsapp} = require("../../pages/saas-dashboard/PromotionWhatsappPage");
class PromotionWhatsapp_RecipientProductPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_LANDINGPAGE_URL'];
    // Breadcrumb
    this.breadcrumb_promosi_whatsapp = 'button:has-text("Promosi Whatsapp")';
    this.breadcrumb_tambah_penerima = 'button:has-text("Tambah Penerima")';
    // Tambah Penerima Header
    this.whatsapp_tambah_penerima_title = '[data-testid="whatsapp-add-recipient-header__text__title"]';
    // Impor Daftar Penerima
    this.whatsapp_impor_penerima_title = '[data-testid="whatsapp-import-recipient__text__title"]';
    this.whatsapp_impor_penerima_download_template_button = '[data-testid="whatsapp-import-recipient__button__download-template"]';
    this.whatsapp_impor_penerima_download_template_desc = '[data-testid="whatsapp-import-recipient__text__download-template"]';
    this.whatsapp_impor_penerima_download_template_warning_icon = '[data-testid="whatsapp-import-recipient__icon__download-template-warning"]';
    this.whatsapp_impor_penerima_download_template_warning_desc = '[data-testid="whatsapp-import-recipient__text__download-template-warning"]';
    this.whatsapp_impor_penerima_upload_template_desc = '[data-testid="whatsapp-import-recipient__text__upload-template"]';
    this.whatsapp_impor_penerima_upload_template_button = '[data-testid="whatsapp-import-recipient__button__upload-template"]';
    this.whatsapp_impor_penerima_upload_file_desc = '[data-testid="whatsapp-import-recipient__text__upload-file"]';
    this.whatsapp_impor_penerima_upload_warning_icon = '[data-testid="whatsapp-import-recipient__text__upload-warning__icon"]';
    this.whatsapp_impor_penerima_upload_warning_title = '[data-testid="whatsapp-import-recipient__text__upload-warning__title"]';
    this.whatsapp_impor_penerima_upload_warning_desc = '[data-testid="whatsapp-import-recipient__text__upload-warning__content"]';
    // Isi Data Penerima
    this.whatsapp_isi_data_penerima_title = '[data-testid="whatsapp-input-recipient__text__title"]';
    this.whatsapp_label_penerima_title = '[data-testid="whatsapp-input-recipient__label__label-title"]';
    this.whatsapp_tulis_label_field = '[data-testid="whatsapp-input-recipient__field__input-label"]';
    this.whatsapp_nama_penerima_title = '[data-testid="whatsapp-input-recipient__label__recipient-title"]';
    this.whatsapp_tulis_nama_field = '[data-testid="whatsapp-input-recipient__field__input-name"]';
    this.whatsapp_nomor_telepon_title = '[data-testid="whatsapp-input-recipient__label__phone-title"]';
    this.whatsapp_nomor_telepon_field = '[data-testid="whatsapp-input-recipient__field__input-phone"]';
    this.whatsapp_simpan_tambah_button = '[data-testid="whatsapp-input-recipient__button__add"]';
    this.whatsapp_batal_button = '[data-testid="whatsapp-input-recipient__button__cancel"]';
    this.whatsapp_isi_manual_unable_hint = '[data-testid="whatsapp-input-recipient__icon__unable-add-manual-hint"]';
    this.whatsapp_isi_manual_unable_desc = '[data-testid="whatsapp-input-recipient__text__unable-add-manual-desc"]';
    // Tambahkan Produk Broadcast (SAAS-4264)
    this.whatsapp_tambahkan_produk_title = '[data-testid="whatsapp-add-product--header__text__title"]';
    // Pilih Toko Online (SAAS-4264)
    this.whatsapp_pilih_toko_title = '[data-testid="whatsapp-add-product-store__text__title"]';
    this.whatsapp_pilih_toko_value = '[data-testid="whatsapp-select-product_text__selected-product-title"]';
    this.whatsapp_pilih_toko_tokopedia_value = '[data-testid="whatsapp-add-product-store__dropdown__tokopedia-value"]';
    this.whatsapp_pilih_toko_shopee_value = '[data-testid="whatsapp-add-product-store__dropdown__shopee-value"]';
    this.whatsapp_pilih_toko_tiktok_value = '[data-testid="whatsapp-add-product-store__dropdown__tiktok-value"]';
    // Menampilkan 1-10 dari 100 (SAAS-4264)
    this.whatsapp_pilih_product_product_checkbox = '(//*[@data-testid="whatsapp-select-product__checkbox__product"])';
    this.whatsapp_pilih_product_product_image = '[data-testid="whatsapp-select-product_image__product"]';
    this.whatsapp_pilih_product_store_icon = '[data-testid="whatsapp-select-product__icon__store"]';
    this.whatsapp_pilih_product_store_text = '(//*[@data-testid="whatsapp-select-product-store__text__store"])';
    // this.whatsapp_pilih_product_product_text = '[data-testid="whatsapp-select-product__text__product"]';
    this.whatsapp_pilih_product_product_text = '(//*[@data-testid="whatsapp-select-product__text__product"])';
    this.whatsapp_pilih_product_product_sku_title = '[data-testid="whatsapp-select-product__text__sku-title]';
    this.whatsapp_pilih_product_product_sku_value = '[data-testid="whatsapp-select-product__text__sku-value"]';
    this.whatsapp_pilih_product_product_harga_title = '[data-testid="whatsapp-select-product__text__price-title"]';
    this.whatsapp_pilih_product_product_harga_value = '[data-testid="whatsapp-select-product__text__price-value"]';
    this.whatsapp_pilih_product_product_varian_tersedia = '[data-testid="whatsapp-select-product-store__text__variant-value"]';
    // Produk dipilih (SAAS-4264)
    this.whatsapp_pilih_product_produk_dipilih_title = '[data-testid="whatsapp-select-product__text__selected-product-title"]';
    this.whatsapp_pilih_product_produk_dipilih_value = '[data-testid="whatsapp-select-product__text__selected-product-value"]';
    this.whatsapp_pilih_product_pilih_maksimum_text = '[data-testid="whatsapp-select-product__text__maximum-product]';
    this.whatsapp_pilih_product_broadcast_sekarang_button = '[data-testid="whatsapp-select-product__button__broadcast"]';
    this.whatsapp_pilih_product_kembali_button = '[data-testid="whatsapp-select-product__button__back"]';
    this.whatsapp_pilih_product_search_field = '[type="search"]';
    // Empty state product (SAAS-4264)
    this.whatsapp_pilih_product_empty_image = '[data-testid="whatsapp-select-product__image__empty-product"]';
    this.whatsapp_pilih_product_empty_text = '[data-testid="whatsapp-select-product__text__empty-product"]';
    // Kirim Broadcast Sekarang (SAAS-4266)
    this.whatsapp_kirim_broadcast_icon = '[data-testid="whatsapp-send-broadcast__icon__icon"]';
    this.whatsapp_kirim_broadcast_title = '[data-testid="whatsapp-send-broadcast__text__title"]';
    this.whatsapp_kirim_broadcast_kuota_title = '[data-testid="whatsapp-send-broadcast__text__quota-title"]';
    this.whatsapp_kirim_broadcast_kuota_value = '[data-testid="whatsapp-send-broadcast__text__quota-value"]';
    this.whatsapp_kirim_broadcast_kuota_nama_kamu_text = '[data-testid="whatsapp-send-broadcast__text__your-name-text"]';
    this.whatsapp_kirim_broadcast_kuota_total_penerima_title = '[data-testid="whatsapp-send-broadcast__text__quota-total-recipient-title"]';
    this.whatsapp_kirim_broadcast_kuota_total_penerima_value = '[data-testid="whatsapp-send-broadcast__text__quota-total-recipient-value"]';
    this.whatsapp_kirim_broadcast_kuota_template_pesan_title = '[data-testid="whatsapp-send-broadcast__text__message-template-title"]';
    this.whatsapp_kirim_broadcast_kuota_template_pesan_desc = '[data-testid="whatsapp-send-broadcast__text__message-template-desc"]';
    this.whatsapp_kirim_broadcast_apakah_kamu_yakin = '[data-testid="whatsapp-send-broadcast__text__desc"]';
    this.whatsapp_kirim_broadcast_ya_kirim_sekarang_button = '[data-testid="whatsapp-send-broadcast__button__send"]';
    this.whatsapp_kirim_broadcast_batal_button = '[data-testid="whatsapp-send-broadcast__button__cancel"]';
    // Notification Snackbar
    this.whatsapp_success_notif = '[data-testid="broadcast__snackbar__success"]';
    this.whatsapp_failed_notif = '[data-testid="broadcast__snackbar__failed"]';
    this.whatsapp_success_notif_message = '[data-testid="broadcast__snackbar__success__message"]';
    this.whatsapp_failed_notif_message = '[data-testid="broadcast__snackbar__failed__message"]';
    this.whatsapp_download_template_success_notif = '[data-testid="whatsapp-import-recipient__text__download-snackbar__message"]';

}

async validateAddRecipientPage() {
    await expect(this.page.locator(this.breadcrumb_tambah_penerima)).toBeVisible({timeout:5000});
    await expect(this.page.locator(this.whatsapp_tambah_penerima_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_impor_penerima_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_impor_penerima_download_template_button)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_impor_penerima_download_template_desc)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_impor_penerima_upload_template_desc)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_impor_penerima_upload_template_button)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_impor_penerima_upload_file_desc)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_isi_data_penerima_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_label_penerima_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_tulis_label_field)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_nama_penerima_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_tulis_nama_field)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_nomor_telepon_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_nomor_telepon_field)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_simpan_tambah_button)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_batal_button)).toBeVisible();
}

async validateAddProductBroadcastPage() {
    await expect(this.page.locator(this.whatsapp_tambahkan_produk_title)).toBeVisible({timeout:3000});
    await expect(this.page.locator(this.whatsapp_pilih_toko_value)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_pilih_product_broadcast_sekarang_button)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_pilih_product_kembali_button)).toBeVisible();
}

async addRecipientViaForm(label, name, phone) {
    await this.page.fill(this.whatsapp_tulis_label_field, label, {timeout:5000});
    await this.page.fill(this.whatsapp_tulis_nama_field, name);
    await this.page.fill(this.whatsapp_nomor_telepon_field, phone);
}

async validateSaveAndAddNewButton(state) {
    if (state) {
        await expect(this.page.locator(this.whatsapp_simpan_tambah_button)).toBeEnabled({timeout:3000});
    } else {
        await expect(this.page.locator(this.whatsapp_simpan_tambah_button)).toBeDisabled({timeout:3000});
    }
}
async clickSaveAndAddNewButton(state) {
    if (state) {
        await this.page.click(this.whatsapp_simpan_tambah_button, {timeout:5000});
    } else {
        await this.page.click(this.whatsapp_batal_button, {timeout:5000});
    }
}
async validateAddRecipientNotif(state) {
    if (state) {
        await expect(this.page.locator(this.whatsapp_success_notif)).toContainText('berhasil ditambahkan sebagai penerima.', {timeout:3000});
    } else {
        await expect(this.page.locator(this.whatsapp_failed_notif)).toHaveText('Nomor telepon telah terdaftar, silakan ganti dengan nomor telepon lainnya.', {timeout:3000});
    }
}

async selectMarketplaceToBroadcastProduct(marketplace) {
    await this.page.click(this.whatsapp_pilih_toko_value, {timeout:5000});

    switch(marketplace.toLowerCase()) {
        case 'tokopedia':
            await this.page.click(this.whatsapp_pilih_toko_tokopedia_value, {timeout:3000});
            break;
        case 'shopee':
            await this.page.click(this.whatsapp_pilih_toko_shopee_value, {timeout:3000});
            break;
        case 'tiktok':
            await this.page.click(this.whatsapp_pilih_toko_tiktok_value, {timeout:3000});
            break;
    }
}

async selectTotalProductToBroadcast(amount) {
    await this.page.waitForTimeout(1000);

    while (amount > 0) {
        await this.page.click(this.whatsapp_pilih_product_product_checkbox + '['+amount+']', {timeout:3000});
        amount--;
    }
}

async validateProductBroadcastSelectedState(state, index) {
    if (state) {
        await expect(this.page.locator(this.whatsapp_pilih_product_product_checkbox + '['+index+']')).toBeChecked({timeout:3000});
    } else {
        await expect(this.page.locator(this.whatsapp_pilih_product_product_checkbox + '['+index+']')).not.toBeChecked({timeout:3000});
    }
}

async validateMarketplaceProduct(amount, marketplace) {
    await this.page.waitForTimeout(1000);

    while (amount > 0) {
        await expect(this.page.locator(this.whatsapp_pilih_product_store_text + '['+amount+']')).toHaveText(marketplace);
        amount--;
    }
}

async validateBroadcastNowState(state) {
    if (state) {
        await expect(this.page.locator(this.whatsapp_pilih_product_broadcast_sekarang_button)).toBeEnabled({timeout:3000});
    } else {
        await expect(this.page.locator(this.whatsapp_pilih_product_broadcast_sekarang_button)).toBeDisabled({timeout:3000});
    }
}

async clickBroadcastNowButton(state) {
    if (state) {
        await this.page.click(this.whatsapp_pilih_product_broadcast_sekarang_button, {timeout:3000})
    } else {
        await this.page.click(this.whatsapp_pilih_product_kembali_button, {timeout:3000})
    }
}

async validateSureSendNowButtonState(state) {
    if (state) {
        await expect(this.page.locator(this.whatsapp_kirim_broadcast_ya_kirim_sekarang_button)).toBeEnabled({timeout:3000});
    } else {
        await expect(this.page.locator(this.whatsapp_kirim_broadcast_ya_kirim_sekarang_button)).toBeDisabled({timeout:3000});
    }
}

async clickSureSendNowButton(state) {
    if (state) {
        await this.page.click(this.whatsapp_kirim_broadcast_ya_kirim_sekarang_button, {timeout:3000})
    } else {
        await this.page.click(this.whatsapp_kirim_broadcast_batal_button, {timeout:3000})
    }
}

async validateSendBroadcastNowPage() {
    await expect(this.page.locator(this.whatsapp_kirim_broadcast_icon)).toBeVisible({timeout:5000});
    await expect(this.page.locator(this.whatsapp_kirim_broadcast_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_kirim_broadcast_apakah_kamu_yakin)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_kirim_broadcast_kuota_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_kirim_broadcast_kuota_value)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_kirim_broadcast_kuota_total_penerima_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_kirim_broadcast_kuota_total_penerima_value)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_kirim_broadcast_kuota_template_pesan_desc)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_kirim_broadcast_ya_kirim_sekarang_button)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_kirim_broadcast_batal_button)).toBeVisible();
}

async validateRemainingQuotaOnBroadcastNowPage(remaining_quota) {
    await this.page.waitForTimeout(5000);
    await expect(this.page.locator('[data-testid="whatsapp-send-broadcast__text__title"] ~ div p[data-testid]')).toHaveText('Ingat, kuota pengiriman ada batasnya! Broadcast hanya dikirim ke '+remaining_quota+' nomor pertama. Kalau mau upgrade, bisa hubungi tim kami ya!');
}

async downloadTemplateButton() {
    await this.page.click(this.whatsapp_impor_penerima_download_template_button, {timeout:5000});
}

async validateInfoAlreadyDownloadTemplate() {
    await expect(this.page.locator(this.whatsapp_impor_penerima_download_template_warning_icon)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_impor_penerima_download_template_warning_desc)).toBeVisible();
}

async validateSuccessNotifDownloadTemplate() {
    await expect(this.page.locator(this.whatsapp_download_template_success_notif)).toHaveText('Download template berhasil!');
}

async validateUploadButtonVisible() {
    await expect(this.page.locator(this.whatsapp_impor_penerima_upload_template_button)).toBeVisible();
}

async uploadRecipientCSV(file) {
    const fileChooserPromise = this.page.waitForEvent('filechooser');
    await this.page.click(this.whatsapp_impor_penerima_upload_template_button, {timeout:3000});
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(file);
}

async validateUploadRecipientNotif(state) {
    await this.page.waitForTimeout(1000);
    if (state) {
        await expect(this.page.locator(this.whatsapp_success_notif)).toHaveText('Upload daftar penerima berhasil!');
    } else {
        await expect(this.page.locator(this.whatsapp_failed_notif)).toHaveText('Upload daftar penerima gagal. Silakan coba lagi.');
    }
}

async validateUploadRecipientWarning(wrong_upload) {
    await expect(this.page.locator(this.whatsapp_impor_penerima_upload_warning_icon)).toBeVisible({timeout:5000});
    await expect(this.page.locator(this.whatsapp_impor_penerima_upload_warning_title)).toBeVisible();

    if (wrong_upload.toLowerCase() === 'wrong extension') {
        await expect(this.page.locator(this.whatsapp_impor_penerima_upload_warning_desc)).toHaveText('Mohon impor dokumen menggunakan ekstensi .csv');
    } else {
        await expect(this.page.locator(this.whatsapp_impor_penerima_upload_warning_desc)).toContainText('Kesalahan pada baris');
    }
}

async searchProductBroadcast(product){
    await this.page.fill(this.whatsapp_pilih_product_search_field, product, {timeout:5000});
    await this.page.locator(this.whatsapp_pilih_product_search_field).press('Enter');
}

async cleanProductBroadcastSearchField(){
    await this.page.fill(this.whatsapp_pilih_product_search_field, '', {timeout:5000});
    await this.page.locator(this.whatsapp_pilih_product_search_field).press('Enter');
}

async validateProductBroadcastName(index, product) {
    await this.page.waitForTimeout(3000);
    let product_name = await this.page.textContent(this.whatsapp_pilih_product_product_text + '['+index+']', {timeout:5000});
    await expect(product_name.toLowerCase()).toContain(product);
}

async validateProductBroadcastNameNotFound() {
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.whatsapp_pilih_product_product_text)).not.toBeVisible({timeout:3000});
}

async validateDropdownlistOnlyForMarketplaceConnected(marketplace) {
    // Click choose toko online dropdown list
    await this.page.click(this.whatsapp_pilih_toko_value, {timeout:5000});
    await this.page.waitForTimeout(5000);
    // Validate 
    switch(marketplace.toLowerCase()) {
        case 'tokopedia':
            // Assert tokopedia dropdownlist value should shown
            await expect(this.page.locator(this.whatsapp_pilih_toko_tokopedia_value+">> nth=0")).toBeVisible({timeout:3000});
            await expect(this.page.locator(this.whatsapp_pilih_toko_tokopedia_value+">> nth=1")).not.toBeVisible({timeout:3000});
            await this.page.click(this.whatsapp_pilih_toko_tokopedia_value, {timeout:5000});
            break;
        case 'shopee':
            // Assert shopee dropdownlist value should shown
            await expect(this.page.locator(this.whatsapp_pilih_toko_shopee_value+">> nth=0")).toBeVisible({timeout:3000});
            await expect(this.page.locator(this.whatsapp_pilih_toko_shopee_value+">> nth=1")).not.toBeVisible({timeout:3000});
            await this.page.click(this.whatsapp_pilih_toko_shopee_value, {timeout:5000});
            break;
        case 'tiktok':
            // Assert tiktok dropdownlist value should shown
            await expect(this.page.locator(this.whatsapp_pilih_toko_tiktok_value+">> nth=0")).toBeVisible({timeout:3000});
            await expect(this.page.locator(this.whatsapp_pilih_toko_tiktok_value+">> nth=1")).not.toBeVisible({timeout:3000});
            break;
    }
}

async validateDropdownlistOnlyForMarketplaceNotConnected(marketplace) {
    // Validate 
    switch(marketplace.toLowerCase()) {
        case 'tokopedia':
            // Assert tokopedia dropdownlist value should shown
            await expect(this.page.locator(this.whatsapp_pilih_toko_tokopedia_value+">> nth=0")).not.toBeVisible({timeout:3000});
            await expect(this.page.locator(this.whatsapp_pilih_toko_tokopedia_value+">> nth=1")).not.toBeVisible({timeout:3000});
            break;
        case 'shopee':
            // Assert shopee dropdownlist value should shown
            await expect(this.page.locator(this.whatsapp_pilih_toko_shopee_value+">> nth=0")).not.toBeVisible({timeout:3000});
            await expect(this.page.locator(this.whatsapp_pilih_toko_shopee_value+">> nth=1")).not.toBeVisible({timeout:3000});
            break;
        case 'tiktok':
            // Assert tiktok dropdownlist value should shown
            await expect(this.page.locator(this.whatsapp_pilih_toko_tiktok_value+">> nth=0")).not.toBeVisible({timeout:3000});
            await expect(this.page.locator(this.whatsapp_pilih_toko_tiktok_value+">> nth=1")).not.toBeVisible({timeout:3000});
            break;
    }
}

}
module.exports = {PromotionWhatsapp_RecipientProductPage};