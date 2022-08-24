const { expect } = require("@playwright/test");

class VoucherAddProductPage {

constructor(page) {
    this.page = page;
    //locators
    this.header_tambahkan_produk_dalam_promosi_txt = '[data-testid="create-voucher-add-product__text__header"]';
    this.tambah_produk_button = '[data-testid="create-voucher-add-product__button__add-product"]';
    this.cari_nama_produk_field = '[data-testid="create-voucher-add-product__field__search-product-name"]';
    this.tambah_produk_button = '[data-testid="create-voucher-add-product__button__add-product"]';
    // Popup pilih produk
    this.popup_pilih_produk_header_text = '[data-testid="create-voucher-add-product-popup__text__header"]';
    this.popup_cari_nama_produk_field = '[data-testid="create-voucher-add-product-popup__field__search-product-name"]';
    this.popup_pilih_semua_checkbox = '[data-testid="create-voucher-add-product-popup__checkbox__select-all"]';
    this.popup_produk_checkbox = '[data-testid="create-voucher-add-product-popup__checkbox__product"]';
    this.popup_produk_arrow = '[data-testid="create-voucher-add-product-popup__arrow__product"]';
    this.popup_nama_produk_txt = '[data-testid="create-voucher-add-product-popup__text__product-name"]';
    this.popup_sku_number_txt = '[data-testid="create-voucher-add-product-popup__text__sku_number"]';
    this.popup_harga_produk_txt = '[data-testid="create-voucher-add-product-popup__text__product-price"]';
    this.popup_jumlah_stok_txt = '[data-testid="create-voucher-add-product-popup__text__total-stock"]';
    this.popup_varian_txt = '[data-testid="create-voucher-add-product-popup__text__variant"]';
    this.product_list_nama_produk_txt = '[data-testid="create-voucher-add-product__text__product-name-list"]';
    this.product_list_harga_produk_txt = '[data-testid="create-voucher-add-product__text__product-price-list"]';
    this.product_list_jumlah_produk_txt = '[data-testid="create-voucher-add-product__text__total-product-list"]';
    this.product_list_varian_txt = '[data-testid="create-voucher-add-product__text__variant-list"]';
    this.product_list_delete_button = '[data-testid="create-voucher-add-product__button__delete-list"]';
    this.previous_arrow = '[data-testid="create-voucher-add-product__arrow__previous"]';
    this.next_arrow = '[data-testid="create-voucher-add-product__arrow__next"]';
    this.lanjutkan_btn = '[data-testid="create-voucher-add-product__button__continue"]';
    this.keluar_dan_simpan_sebagai_draft_button = '[data-testid="create-voucher-add-product__button__save-as-draft"]';
}

}

module.exports = {VoucherAddProductPage};
