const { expect } = require("@playwright/test");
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
    this.whatsapp_impor_penerima_upload_template_desc = '[data-testid="whatsapp-import-recipient__text__upload-template"]';
    this.whatsapp_impor_penerima_upload_template_button = '[data-testid="whatsapp-import-recipient__button__upload-template"]';
    this.whatsapp_impor_penerima_upload_file_desc = '[data-testid="whatsapp-import-recipient__text__upload-file"]';
    this.whatsapp_impor_penerima_upload_warning_desc = '[data-testid="whatsapp-import-recipient__text__upload-warning"]';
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
    this.whatsapp_tambahkan_produk_title = '[data-testid="whatsapp-add-product-header__text__title"]';
    // Pilih Toko Online (SAAS-4264)
    this.whatsapp_pilih_toko_title = '[data-testid="whatsapp-add-product-store__text__title"]';
    this.whatsapp_pilih_toko_value = '[data-testid="whatsapp-add-product-store__dropdown__value"]';
    // Menampilkan 1-10 dari 100 (SAAS-4264)
    this.whatsapp_pilih_product_product_checkbox = '[data-testid="whatsapp-select-product__checkbox__product"]';
    this.whatsapp_pilih_product_product_image = '[data-testid="whatsapp-select-product_image__product"]';
    this.whatsapp_pilih_product_store_icon = '[data-testid="whatsapp-select-product__icon__store"]';
    this.whatsapp_pilih_product_store_text = '[data-testid="whatsapp-select-product-store__text__store"]';
    this.whatsapp_pilih_product_product_text = '[data-testid="whatsapp-select-product__text__product"]';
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
    // Empty state product (SAAS-4264)
    this.whatsapp_pilih_product_empty_image = '[data-testid="whatsapp-select-product__image__empty-product"]';
    this.whatsapp_pilih_product_empty_text = '[data-testid="whatsapp-select-product__text__empty-product"]';
    // Kirim Broadcast Sekarang (SAAS-4266)
    this.whatsapp_kirim_broadcast_icon = '[data-testid="whatsapp-send-broadcast__icon__icon"]';
    this.whatsapp_kirim_broadcast_title = '[data-testid="whatsapp-send-broadcast__text__title"]';
    this.whatsapp_kirim_broadcast_apakah_kamu_yakin = '[data-testid="whatsapp-send-broadcast__text__desc"]';
    this.whatsapp_kirim_broadcast_warning_icon = '[data-testid="whatsapp-send-broadcast__icon__warning"]';
    this.whatsapp_kirim_broadcast_warning_desc = '[data-testid="whatsapp-send-broadcast__text__warning"]';
    this.whatsapp_kirim_broadcast_kuota_title = '[data-testid="whatsapp-send-broadcast__text__quota-title"]';
    this.whatsapp_kirim_broadcast_kuota_value = '[data-testid="whatsapp-send-broadcast__text__quota-value"]';
    this.whatsapp_kirim_broadcast_kuota_total_produk_title = '[data-testid="whatsapp-send-broadcast__text__quota-total-product-title"]';
    this.whatsapp_kirim_broadcast_kuota_total_produk_value = '[data-testid="whatsapp-send-broadcast__text__quota-total-product-value"]';
    this.whatsapp_kirim_broadcast_kuota_total_penerima_title = '[data-testid="whatsapp-send-broadcast__text__quota-total-recipient-title"]';
    this.whatsapp_kirim_broadcast_kuota_total_penerima_value = '[data-testid="whatsapp-send-broadcast__text__quota-total-recipient-value"]';
    this.whatsapp_kirim_broadcast_kuota_waktu_broacast_title = '[data-testid="whatsapp-send-broadcast__text__quota-broadcast-time-title"]';
    this.whatsapp_kirim_broadcast_kuota_template_pesan_title = '[data-testid="whatsapp-send-broadcast__text__message-template-title"]';
    this.whatsapp_kirim_broadcast_kuota_template_pesan_desc = '[data-testid="whatsapp-send-broadcast__text__message-template-desc"]';
    this.whatsapp_kirim_broadcast_yakin_kirim_button = '[data-testid="whatsapp-send-broadcast__button__send"]';
    this.whatsapp_kirim_broadcast_batal_button = '[data-testid="whatsapp-send-broadcast__button__cancel"]';
}

}
module.exports = {PromotionWhatsapp_RecipientProductPage};