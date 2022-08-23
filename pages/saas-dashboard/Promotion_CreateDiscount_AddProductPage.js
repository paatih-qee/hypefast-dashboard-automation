
class PromotionCreateDiscountAddProductPage {

constructor(page) {
    this.page = page;
    //header
    this.header_add_product_txt = '[data-testid="create-discount-add-product__text__header"]';
    //creation progress step
    this.isi_informasi_promosi_progress_txt = '[data-testid="create-discount-add-product__text__promotion-info-progress"]';
    this.tambahkan_produk_progress_txt = '[data-testid="create-discount-add-product__text__promotion-info-progress"]';
    //product list
    this.tambahkan_produk_dalam_promosi_txt = '[data-testid="create-discount-add-product__text__add-product-in-promotion"]';
    this.tambah_produk_button = '[data-testid="create-discount-add-product__button__add-product"]';
    this.daftar_produk_txt = '[data-testid="create-discount-add-product__text__product-list"]';
    this.total_produk_txt = '[data-testid="create-discount-add-product__text__total-product"]';
    this.total_produk_value = '[data-testid="create-discount-add-product__value__total-product"]';
    this.keyword_search_field = '[data-testid="create-discount-add-product__field__keyword-search"]';
    this.empty_product_txt = '[data-testid="create-discount-add-product__text__empty-product"]';
    this.tambah_produk_list_button = '[data-testid="create-discount-add-product__button__add-product-list"]';
    //add produk pop up
    this.pilih_produk_popup_header = '[data-testidid="create-discount-add-product__text__choose-product-popup-header"]';
    this.pilih_produk_popup_keyword_search = '[data-testid="create-discount-add-product__field__choose-product-popup-keyword"]';
    this.pilih_produk_popup_pilih_semua_checklist = '[data-testid="create-discount-add-product__checklist__choose-product-popup-choose-all"]';
    this.pilih_produk_popup_pilih_produk_checklist = '[data-testid="create-discount-add-product__checklist__choose-product-popup-choose-product"]';
    this.pilih_produk_popup_expand_nama_produk = '[data-testid="create-discount-add-product__text__choose-product-popup-expand-product-name"]';
    this.pilih_produk_popup_expanded_nama_produk = '[data-testid="create-discount-add-product__text__choose-product-popup-expanded-product-name"]';
    this.pilih_produk_popup_expanded_sku = '[data-testid="create-discount-add-product__text__choose-product-popup-expanded-sku"]';
    this.pilih_produk_popup_expanded_jumlah_stok = '[data-testid="create-discount-add-product__text__choose-product-popup-expanded-total-stock"]';
    this.pilih_produk_popup_expanded_varian = '[data-testid="create-discount-add-product__text__choose-product-popup-expanded-variant"]';
    this.pilih_produk_popup_prev_page_button = '[data-testid="create-discount-add-product__button__choose-product-popup-prev-button"]';
    this.pilih_produk_popup_next_page_button = '[data-testid="create-discount-add-product__button__choose-product-popup-next-button"]';
    this.pilih_produk_popup_produk_terpilih_txt = '[data-testid="create-discount-add-product__text__choose-product-popup-selected-product"]';
    //batalkan button
    this.pilih_produk_popup_batalkan_button = '[data-testid="create-discount-add-product__button__choose-product-popup-cancel"]';
    //pilih produk button
    this.pilih_produk_popup_pilih_produk_button = '[data-testid="create-discount-add-product__button__choose-product-popup-choose-product"]';
    //produk list
    this.pilih_semua_checklist = '[data-testid="create-discount-add-product__checklist__select-all"]';
    this.pilih_produk_checklist = '[data-testid="create-discount-add-product__checklist__choose-product"]';
    this.update_sekaligus_button = '[data-testid="create-discount-add-product__button__update-at-once"]';
    this.hapus_sekaligus_button = '[data-testid="create-discount-add-product__button__delete-at-once"]';
    this.expand_nama_produk_txt = '[data-testid="create-discount-add-product__text__product_name"]';
    this.expand_sku_txt = '[data-testid="create-discount-add-product__text__sku"]';
    this.expand_harga_awal_txt = '[data-testid="create-discount-add-product__text__starting-price"]';
    this.expand_nominal_diskon_txt = '[data-testid="create-discount-add-product__text__discount-amount"]';
    this.expand_varian_txt = '[data-testid="create-discount-add-product__text__variant"]';
    this.expand_icon = '[data-testid="create-discount-add_product__icon__expand"]';
    //expanded
    this.expanded_nama_produk_txt = '[data-testid="create-discount-add-product__text__expanded-product-name"]';
    this.expanded_sku_txt = '[data-testid="create-discount-add-product__text__expanded_sku"]';
    this.expanded_harga_awal_txt = '[data-testid="create-discount-add-product__text__expanded-starting-price"]';
    this.expanded_stok_txt = '[data-testid="create-discount-add-product__text__expanded-stock"]';
    this.expanded_nominal_diskon_field = '[data-testid="create-discount-add-product__field__expanded-discount-amount"]';
    this.expanded_stok_promosi_field = '[data-testid="create-discount-add-product__field__expanded-promotion-stock"]';
    this.expanded_batas_transaksi_field = '[data-testid="create-discount-add-product__field__expanded-transaction-limit"]';
    this.expanded_status_radio_button = '[data-testid="create-discount-add-product__radio-button__expanded-status"]';
    this.expanded_hapus_icon = '[data-testid="create-discount-add-product__icon__delete"]';
    //update sekaligus popup
    this.update_sekaligus_popup_header = '[data-testid="create-discount-add-product__text__update-at-once-popup-header"]';
    this.update_sekaligus_popup_close_icon = '[data-testid="create-discount-add-product__icon__update-at-once-popup-close"]';
    this.update_sekaligus_popup_nominal_diskon_radio_button = '[data-testid="create-discount-add-product__radio-button__update-at-once-popup-discount-amount"]';
    this.update_sekaligus_popup_persentase_diskon_radio_button = '[data-testid="create-discount-add-product__radio-button__update-at-once-popup-discount-percentage"]';
    this.update_sekaligus_popup_nominal_diskon_field = '[data-testid="create-discount-add-product__field__update-at-once-popup-discount-amount"]';
    this.update_sekaligus_popup_persentase_diskon_field = '[data-testid="create-discount-add-product__field__update-at-once-popup-discount-percentage"]';
    this.update_sekaligus_popup_stok_promosi_field = '[data-testid="create-discount-add-product__field__update-at-once-popup-promotion-stock"]';
    this.update_sekaligus_popup_batas_transaksi_field = '[data-testid="create-discount-add-product__field__update-at-once-popup-transaction-limit"]';
    this.update_sekaligus_popup_batal_button = '[data-testid="create-discount-add-product__button__update-at-once-popup-cancel"]';
    this.update_sekaligus_popup_terapkan_button = '[data-testid="create-discount-add-product__button__update-at-once-popup-apply"]';
    //failed update produk update
    this.failed_update_popup_header = '[data-testid="create-discount-add-product__text__failed-update-popup-header"]';
    this.failed_update_popup_close_icon = '[data-testid="create-discount-add-product__icon__failed-upadate-popup-close"]';
    this.failed_update_popup_sku_gagal_txt = '[data-testid="create-discount-add-product__text__failed-update-popup-sku"]';
    this.failed_update_popup_error_message_txt = '[data-testid="create-discount-add-product__text__failed-update-popup-error-message"]';
    this.failed_update_popup_nama_produk_txt ='[data-testid="create-discount-add-product__text__failed-update-popup-product-name"]';
    this.failed_update_popup_sku_txt = '[data-testid="create-discount-add-product__text__failed-update-popup-sku"]';
    this.failed_update_popup_harga_awal_txt = '[data-testid="create-discount-add-product__text__failed-update-popup-starting-price"]';
    this.failed_update_popup_nominal_diskon_txt = '[data-testid="create-discount-add-product__text__failed-update-popup-discount-amount"]';
    this.failed_update_popup_expand_icon = '[data-testid="create-discount-add-product__icon__failed-update-popup-expand"]';
    this.failed_update_popup_expanded_nama_produk_txt ='[data-testid="create-discount-add-product__text__failed-update-expanded-product-name"]';
    this.failed_update_popup_expanded_sku_txt = '[data-testid="create-discount-add-product__text__failed-update-expanded-sku"]';
    this.failed_update_popup_expanded_harga_awal_txt = '[data-testid="create-discount-add-product__text__failed-update-expanded-starting-price"]';
    this.failed_update_popup_expanded_nominal_diskon_field = '[data-testid="create-discount-add-product__field__failed-update-expanded-discount-amount"]';
    this.failed_update_popup_expanded_stok_promosi_field = '[data-testid="create-discount-add-product__text__failed-update-expanded-promotion-stock"]';
    //save button
    this.keluar_simpan_draft_button = '[data-testid="create-discount-add-product__button__save-as-draft"]';
    this.lanjutkan_button = '[data-testid="create-discount-add-product__button__continue"]';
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