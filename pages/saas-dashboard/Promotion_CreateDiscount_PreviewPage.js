
class PromotionCreateDiscountPreviewPage {

constructor(page) {
    this.page = page;
    //header
    this.header_pratinjau_txt = '[data-testid="create-discount-preview__text__header"]';
    //creation progress step
    this.isi_informasi_promosi_progress_txt = '[data-testid="create-discount-preview__text__informasi-promosi-progress"]';
    this.tambahkan_produk_progress_txt = '[data-testid="create-discount-preview__text__tambahkan-produk-progress"]';
    this.pratinjau_txt = '[data-testid="create-discount-preview__text__pratinjau-progress"]';
    //basic info section
    this.rincian_dasar_title_txt = '[data-testid="create-discount-preview__text__rincian-dasar-title"]';
    this.toko_online_txt = '[data-testid="create-discount-preview__text__toko-online"]';
    this.tipe_promosi_txt = '[data-testid="create-discount-preview__text__tipe-promosi"]';
    this.nama_promosi_diskon_txt = '[data-testid="create-discount-preview__text__nama-promosi-diskon"]';
    this.waktu_mulai_txt = '[data-testid="create-discount-preview__text__waktu-mulai"]';
    this.waktu_berakhir_txt = '[data-testid="create-discount-preview__text__waktu-berakhir]';
    //product info section 
    this.produk_dalam_promosi_title_txt = '[data-testid="create-discount-preview__text__produk-dalam-promosi-title"]'; 
    this.keyword_search_field = '[data-testid="create-discount-preview__field__keyword-search"]';
    this.empty_product_txt = '[data-testid="create-discount-preview__text__empty-product"]';
    //produk list
    //expanded
    this.nama_produk_txt = '[data-testid="create-discount-preview__text__nama-produk"]';
    this.sku_txt = '[data-testid="create-discount-preview__text__sku"]';
    this.harga_awal_txt = '[data-testid="create-preview-add-product__text__harga-awal"]';
    this.nominal_diskon_txt = '[data-testid="create-discount-preview__text__nominal-diskon"]';
    this.varian_txt = '[data-testid="create-discount-preview__text__varian"]';
    this.expand_icon = '[data-testid="create-discount-preview__icon__expand"]';
    //expanded
    this.expanded_nama_produk_txt = '[data-testid="create-discount-preview__text__expanded-nama-produk"]';
    this.expanded_sku_txt = '[data-testid="create-discount-preview__text__expanded_sku"]';
    this.expanded_harga_awal_txt = '[data-testid="create-discount-preview__text__expanded-harga-awal"]';
    this.expanded_stok_txt = '[data-testid="create-discount-preview__text__expanded-stok"]';
    this.expanded_nominal_diskon_field = '[data-testid="create-discount-preview__field__expanded-nominal-diskon"]';
    this.expanded_stok_promosi_field = '[data-testid="create-discount-preview__field__expanded-stok-promosi"]';
    this.expanded_batas_transaksi_field = '[data-testid="create-discount-preview__field__expanded-batas-transaksi"]';
    //save
    this.keluar_simpan_draft_button = '[data-testid="create-discount-preview__button__simpan-sebagai-draft"]';
    this.lanjutkan_button = '[data-testid="create-discount-preview__button__lanjutkan"]';
    //popup save
    this.popup_create_process_title_txt = '[data-testid="create-discount-preview__text__popup-create-process-title"]';
    this.popup_create_process_close_icon = '[data-testid="create-discount-preview__button__popup-create-process-close"]';
    this.popup_create_process_kembali_ke_daftar_button = '[data-testid="create-discount-preview__button__popup-create-process-kembali-ke-daftar"]';
    this.popup_create_process_buat_promosi_baru_button = '[data-testid="create-discount-preview__button__buat-promosi-baru"]';
}
    
async validatePreviewPage() {
    // validate basic information
    // validate promotion name
    // validate prmotion type
    // validate promotion period 
    // validate product
}
    
async validatePreviewDraft() {
    //klik keluar dan save as draft
}

async validateSavePreview() {
    //klik lanjutkan
    //validate pop up 
    //klik kembali ke daftar
}
    
}
    
module.exports = {PromotionCreateDiscountPreviewPage};