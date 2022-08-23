const { expect } = require("@playwright/test");

class VoucherAddProductPage {

constructor(page) {
    this.page = page;
    //locators
    this.header_tambahkan_produk_dalam_promosi_txt = '[data-testid="create-voucher-add-product__text__header"]';
    this.tambah_produk_button = '[data-testid="create-voucher-add-product__button__tambah-produk"]';
    this.cari_nama_produk_field = '[data-testid="create-voucher-add-product__field__cari-nama-produk"]';
    this.tambah_produk_dalam_promosi_button = '[data-testid="create-voucher-add-product__button__tambah-produk-dalam-promosi"]';
    // Popup pilih produk
    this.popup_pilih_produk_header_text = '[data-testid="create-voucher-add-product-popup__text__pilih-produk-header"]';
    this.popup_cari_nama_produk_field = '[data-testid="create-voucher-add-product-popup__field__cari_nama_produk"]';
    this.popup_pilih_semua_checkbox = '[data-testid="create-voucher-add-product-popup__checkbox__pilih-semua"]';
    this.popup_produk_checkbox = '[data-testid="create-voucher-add-product-popup__checkbox__produk"]';
    this.popup_produk_arrow = '[data-testid="create-voucher-add-product-popup__arrow__produk"]';
    this.popup_nama_produk_txt = '[data-testid="create-voucher-add-product-popup__text__nama-produk"]';
    this.popup_sku_number_txt = '[data-testid="create-voucher-add-product-popup__text__sku_number"]';
    this.popup_harga_produk_txt = '[data-testid="create-voucher-add-product-popup__text__harga-produk"]';
    this.popup_jumlah_stok_txt = '[data-testid="create-voucher-add-product-popup__text__jumlah-stok"]';
    this.popup_varian_txt = '[data-testid="create-voucher-add-product-popup__text__varian"]';
    this.product_list_nama_produk_txt = '[data-testid="create-voucher-add-product__text__list_nama-produk"]';
    this.product_list_harga_produk_txt = '[data-testid="create-voucher-add-product__text__list_harga-produk"]';
    this.product_list_jumlah_produk_txt = '[data-testid="create-voucher-add-product__text__jumlah-produk"]';
    this.product_list_varian_txt = '[data-testid="create-voucher-add-product__text__varian"]';
    this.product_list_delete_button = '[data-testid="create-voucher-add-product__button__delete"]';
    this.previous_arrow = '[data-testid="create-voucher-add-product__arrow__previous"]';
    this.next_arrow = '[data-testid="create-voucher-add-product__arrow__next"]';
    this.lanjutkan_btn = '[data-testid="create-voucher-add-product__button__lanjutkan"]';
    this.keluar_dan_simpan_sebagai_draft_button = '[data-testid="create-voucher-add-product__button__keluar-dan-simpan-sebagai-draft"]';
}

}

module.exports = {VoucherAddProductPage};
