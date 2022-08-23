
class PromotionCreateDiscountAddProductPage {

constructor(page) {
    this.page = page;
    //header
    this.header_add_product_txt = '[data-testid="create-discount-add-product__text__header"]';
    //creation progress step
    this.isi_informasi_promosi_progress_txt = '[data-testid="create-discount-add-product__text__informasi-promosi-progress"]';
    this.tambahkan_produk_progress_txt = '[data-testid="create-discount-add-product__text__informasi-promosi-progress"]';
    //product list
    this.tambahkan_produk_dalam_promosi_txt = '[data-testid="create-discount-add-product__text__tambahkan_produk_dalam_promosi"]';
    this.tambah_produk_button = '[data-testid="create-discount-add-product__button__tambah-produk"]';
    this.daftar_produk_txt = '[data-testid="create-discount-add-product__text__daftar-produk"]';
    this.total_produk_txt = '[data-testid="create-discount-add-product__text__total-produk"]';
    this.total_produk_value = '[data-testid="create-discount-add-product__value__total-produk"]';
    this.keyword_search_field = '[data-testid="create-discount-add-product__field__keyword-search"]';
    this.empty_product_txt = '[data-testid="create-discount-add-product__text__empty-product"]';
    this.tambah_produk_list_button = '[data-testid="create-discount-add-product__button__tambah-produk-list"]';
    //add produk pop up
    this.pilih_produk_popup_header = '[data-testidid="create-discount-add-product__text__pilih-produk-popup-header"]';
    this.pilih_produk_popup_keyword_search = '[data-testid="create-discount-add-product__field__pilih-produk-popup-keyword"]';
    this.pilih_produk_popup_pilih_semua_checklist = '[data-testid="create-discount-add-product__checklist__pilih-produk-popup-pilih-semua"]';
    this.pilih_produk_popup_pilih_produk_checklist = '[data-testid="create-discount-add-product__checklist__pilih-produk-popup-pilih-produk"]';
    this.pilih_produk_popup_expand_nama_produk = '[data-testid="create-discount-add-product__text__pilih-produk-popup-expand-nama-produk"]';
    this.pilih_produk_popup_expanded_nama_produk = '[data-testid="create-discount-add-product__text__pilih-produk-popup-expanded-nama-produk"]';
    this.pilih_produk_popup_expanded_sku = '[data-testid="create-discount-add-product__text__pilih-produk-popup-expanded-sku"]';
    this.pilih_produk_popup_expanded_jumlah_stok = '[data-testid="create-discount-add-product__text__pilih-produk-popup-expanded-jumlah-stok"]';
    this.pilih_produk_popup_expanded_varian = '[data-testid="create-discount-add-product__text__pilih-produk-popup-expanded-varian"]';
    this.pilih_produk_popup_prev_page_button = '[data-testid="create-discount-add-product__button__pilih-produk-popup-prev-button"]';
    this.pilih_produk_popup_next_page_button = '[data-testid="create-discount-add-product__button__pilih-produk-popup-next-button"]';
    this.pilih_produk_popup_produk_terpilih_txt = '[data-testid="create-discount-add-product__text__pilih-produk-popup-produk-terpilih"]';
    //batalkan button
    this.pilih_produk_popup_batalkan_button = '[data-testid="create-discount-add-product__button__pilih-produk-popup-batalkan"]';
    //pilih produk button
    this.pilih_produk_popup_pilih_produk_button = '[data-testid="create-discount-add-product__button__pilih-produk-popup-pilih-produk"]';
    //produk list
    this.pilih_semua_checklist = '[data-testid="create-discount-add-product__checklist__pilih_semua"]';
    this.pilih_produk_checklist = '[data-testid="create-discount-add-product__checklist__pilih_produk"]';
    this.update_sekaligus_button = '[data-testid="create-discount-add-product__button__update-sekaligus"]';
    this.hapus_sekaligus_button = '[data-testid="create-discount-add-product__button__hapus-sekaligus"]';
    this.expand_nama_produk_txt = '[data-testid="create-discount-add-product__text__nama-produk"]';
    this.expand_sku_txt = '[data-testid="create-discount-add-product__text__sku"]';
    this.expand_harga_awal_txt = '[data-testid="create-discount-add-product__text__harga-awal"]';
    this.expand_nominal_diskon_txt = '[data-testid="create-discount-add-product__text__nominal-diskon"]';
    this.expand_varian_txt = '[data-testid="create-discount-add-product__text__varian"]';
    this.expand_icon = '[data-testid="create-discount-add_product__icon__expand"]';
    //expanded
    this.expanded_nama_produk_txt = '[data-testid="create-discount-add-product__text__expanded-nama-produk"]';
    this.expanded_sku_txt = '[data-testid="create-discount-add-product__text__expanded_sku"]';
    this.expanded_harga_awal_txt = '[data-testid="create-discount-add-product__text__expanded-harga-awal"]';
    this.expanded_stok_txt = '[data-testid="create-discount-add-product__text__expanded-stok"]';
    this.expanded_nominal_diskon_field = '[data-testid="create-discount-add-product__field__expanded-nominal-diskon"]';
    this.expanded_stok_promosi_field = '[data-testid="create-discount-add-product__field__expanded-stok-promosi"]';
    this.expanded_batas_transaksi_field = '[data-testid="create-discount-add-product__field__expanded-batas-transaksi"]';
    this.expanded_status_radio_button = '[data-testid="create-discount-add-product__radio-button__expanded-status"]';
    this.expanded_hapus_icon = '[data-testid="create-discount-add-product__icon__hapus"]';
    //update sekaligus popup
    this.update_sekaligus_popup_header = '[data-testid="create-discount-add-product__text__update-sekaligus-popup-header"]';
    this.update_sekaligus_popup_close_icon = '[data-testid="create-discount-add-product__icon__update-sekaligus-popup-close"]';
    this.update_sekaligus_popup_nominal_diskon_radio_button = '[data-testid="create-discount-add-product__radio-button__update-sekaligus-popup-nominal-diskon"]';
    this.update_sekaligus_popup_persentase_diskon_radio_button = '[data-testid="create-discount-add-product__radio-button__update-sekaligus-popup-persentase-diskon"]';
    this.update_sekaligus_popup_nominal_diskon_field = '[data-testid="create-discount-add-product__field__update-sekaligus-popup-nominal-diskon"]';
    this.update_sekaligus_popup_persentase_diskon_field = '[data-testid="create-discount-add-product__field__update-sekaligus-popup-persentase-diskon"]';
    this.update_sekaligus_popup_stok_promosi_field = '[data-testid="create-discount-add-product__field__update-sekaligus-popup-stok-promosi"]';
    this.update_sekaligus_popup_batas_transaksi_field = '[data-testid="create-discount-add-product__field__update-sekaligus-popup-batas-transaksi"]';
    this.update_sekaligus_popup_batal_button = '[data-testid="create-discount-add-product__button__update-sekaligus-popup-batal"]';
    this.update_sekaligus_popup_terapkan_button = '[data-testid="create-discount-add-product__button__update-sekaligus-popup-terapkan"]';
    //failed update produk update
    this.failed_update_popup_header = '[data-testid="create-discount-add-product__text__failed-update-popup-header"]';
    this.failed_update_popup_close_icon = '[data-testid="create-discount-add-product__icon__failed-upadate-popup-close"]';
    this.failed_update_popup_sku_gagal_txt = '[data-testid="create-discount-add-product__text__failed-update-popup-sku-gagal"]';
    this.failed_update_popup_error_message_txt = '[data-testid="create-discount-add-product__text__failed-update-popup-error-message"]';
    this.failed_update_popup_nama_produk_txt ='[data-testid="create-discount-add-product__text__failed-update-popup-nama-produk"]';
    this.failed_update_popup_sku_txt = '[data-testid="create-discount-add-product__text__failed-update-popup-sku"]';
    this.failed_update_popup_harga_awal_txt = '[data-testid="create-discount-add-product__text__failed-update-popup-harga-awal"]';
    this.failed_update_popup_nominal_diskon_txt = '[data-testid="create-discount-add-product__text__failed-update-popup-nominal-diskon"]';
    this.failed_update_popup_expand_icon = '[data-testid="create-discount-add-product__icon__failed-update-popup-expand"]';
    this.failed_update_popup_expanded_nama_produk_txt ='[data-testid="create-discount-add-product__text__failed-update-expanded-nama-produk"]';
    this.failed_update_popup_expanded_sku_txt = '[data-testid="create-discount-add-product__text__failed-update-expanded-sku"]';
    this.failed_update_popup_expanded_harga_awal_txt = '[data-testid="create-discount-add-product__text__failed-update-expanded-harga-awal"]';
    this.failed_update_popup_expanded_nominal_diskon_field = '[data-testid="create-discount-add-product__field__failed-update-expanded-nominal-diskon"]';
    this.failed_update_popup_expanded_stok_promosi_field = '[data-testid="create-discount-add-product__text__failed-update-expanded-stok-promosi"]';
    //save button
    this.keluar_simpan_draft_button = '[data-testid="create-discount-add-product__button__simpan-sebagai-draft"]';
    this.lanjutkan_button = '[data-testid="create-discount-add-product__button__lanjutkan"]';
}
    
async validateCreateAddProduct() {
    // validate add product 
    // validate remove product
    // validate bulk setting
    // validate 
}
    
async validateAddProductDraft() {
    // add product
    // search for product
    // select product by click checklist
    // click "pilih product"
    // click select all
    // click update sekaligus
    // click radio button discount percentage
    // enter discount percentage field
    // klik terapkan
    // klik simpan sebagai draft      
}

async validateCreatestep2() {
    // validate add product 
    // validate remove product
    // validate bulk setting
    // validate 
}
    
async validateStep2Draft() {
    // add product
    // search for product
    // select product by click checklist
    // click "pilih product"
    // click select all
    // click update sekaligus
    // click radio button discount percentage
    // enter discount percentage field
    // klik terapkan
    // klik simpan sebagai draft    
}
    
}
    
module.exports = {PromotionCreateDiscountAddProductPage};