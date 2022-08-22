
class PromotionCreateDiscountAddProductPage {

constructor(page) {
    this.page = page;

    this.header_add_product_txt = '[data-testid="create-discount-add-product__text__header"]';

    //creation progress step
    this.isi_informasi_promosi_progress_txt = '[data-testid="create-discount-add-product__text__informasi-promosi-progress"]';
    this.tambahkan_produk_progress_txt = '[data-testid="create-discount-add-product__text__informasi-promosi-progress"]';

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
    this.pilih_produk_popup_expand_nama_produk = '[data-testid= "create-discount-add-product__text__pilih_produk-popup-expand-nama-produk"]';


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