const { expect } = require("@playwright/test");

class DiscountAddProductPage {

constructor(page) {
    this.page = page;
    //header
    this.header_add_product_txt = '[data-testid="create-discount-add-product__text__header"]';
    //creation progress step
    this.isi_informasi_promosi_progress_txt = '[data-testid="create-discount-add-product__text__promotion-info-progress"]';
    this.tambahkan_produk_progress_txt = '[data-testid="create-discount-add-product__text__add-product-progress"]';
    this.pratinjau_progress_txt = '[data-testid="create-discount-add-product__text__preview-progress"]';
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
    this.pilih_produk_popup_expanded_harga_produk = '[data-testid="create-discount-add-product__text__choose-product-popup-expanded-product-price"]';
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
    this.failed_update_info_txt = '[data-testid="create-discount-add-product__text__failed-update-info"]';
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
    this.failed_update_popup_simpan_button = '[data-testid="create-discount-add-product__button__failed-upadate-popup-simpan"]';
    this.failed_update_popup_batalkan_button = '[data-testid="create-discount-add-product__button__failed-upadate-popup-batalkan"]';
    //save button
    this.keluar_simpan_draft_button = '[data-testid="create-discount-add-product__button__save-as-draft"]';
    this.lanjutkan_button = '[data-testid="create-discount-add-product__button__continue"]';
}
    
async addProductsTokped() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia product A on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_first_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_first_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_first_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_first_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_first_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product A in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_first_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_first_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_first_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_first_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_first_list_variant);
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk B on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_second_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_second_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_second_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_second_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_second_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product B in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_second_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_second_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_second_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_second_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_second_list_variant);
}

async addProductsShopee() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search shopee product A on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_first_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_first_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_first_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_first_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_first_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search shopee product A in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_first_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_first_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_first_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_first_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_first_list_variant);
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search shopee produk B on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_second_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_second_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_second_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_second_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_second_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search shopee product B in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_second_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_second_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_second_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_second_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_second_list_variant);
}

async addProductsMulti() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokped & shopee product A on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //shopee tokopedia
    const get_popup_first_tokped_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    const get_popup_first_tokped_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    const get_popup_first_tokped_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    const get_popup_first_tokped_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    const get_popup_first_tokped_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=0");
    //shopee product
    const get_popup_first_shopee_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    const get_popup_first_shopee_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    const get_popup_first_shopee_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    const get_popup_first_shopee_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    const get_popup_first_shopee_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokped & shopee product A in the list
    //enter
    //expand tokopedia list
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_variant);
    await this.page.click(this.expand_icon+">> nth=0");
    //expand shopee list
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_variant);
    await this.page.click(this.expand_icon+">> nth=1");
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokped & shopee produk B on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //shopee tokopedia
    const get_popup_second_tokped_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    const get_popup_second_tokped_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    const get_popup_second_tokped_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    const get_popup_second_tokped_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    const get_popup_second_tokped_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=0");
    //shopee product
    const get_popup_second_shopee_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    const get_popup_second_shopee_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    const get_popup_second_shopee_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    const get_popup_second_shopee_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    const get_popup_second_shopee_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokped & shopee product B in the list
    //enter
    //expand tokopedia list
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_variant);
    await this.page.click(this.expand_icon+">> nth=0");
    //expand shopee list
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_variant);
    await this.page.click(this.expand_icon+">> nth=1");
}

async bulkSetDiscountPercentage() {
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_close_icon);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_batal_button);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_persentase_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_persentase_diskon_field,"20");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
}

async bulkSetDiscountNominal() {
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_close_icon);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_batal_button);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
}

async bulkSetDiscountPercentageNoLimit() {
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_persentase_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_persentase_diskon_field,"20");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
}

async bulkSetDiscountNominalNoLimit() {
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
}

async bulkSetNegativeValue() {
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"100000000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "1000");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    await expect(this.page.locator(this.failed_update_popup_header)).toHaveText("Daftar Produk Gagal Update");
    await expect(this.page.locator(this.failed_update_info_txt)).toHaveText("2 SKU gagal update, harap sesuaikan nominal diskon atau stok promosi");
    await this.page.click(this.failed_update_popup_expand_icon+">> nth=0");
    await this.page.fill(this.failed_update_popup_expanded_nominal_diskon_field+">> nth=0","10000");
    await this.page.fill(this.failed_update_popup_expanded_stok_promosi_field+">> nth=0","3");
    await this.page.click(this.failed_update_popup_expand_icon+">> nth=0");
    await this.page.click(this.failed_update_popup_expand_icon+">> nth=1");
    await this.page.fill(this.failed_update_popup_expanded_nominal_diskon_field+">> nth=1","10000");
    await this.page.fill(this.failed_update_popup_expanded_stok_promosi_field+">> nth=1","3");
    await this.page.click(this.failed_update_popup_expand_icon+">> nth=1");
    await this.page.click(this.failed_update_popup_simpan_button);
}

async bulkSetMultiNegativeValue() {
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"100000000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "1000");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    await expect(this.page.locator(this.failed_update_popup_header)).toHaveText("Daftar Produk Gagal Update");
    await expect(this.page.locator(this.failed_update_info_txt)).toHaveText("2 SKU gagal update, harap sesuaikan nominal diskon atau stok promosi");
    await this.page.click(this.failed_update_popup_expand_icon+">> nth=0");
    await this.page.fill(this.failed_update_popup_expanded_nominal_diskon_field+">> nth=0","10000");
    await this.page.fill(this.failed_update_popup_expanded_stok_promosi_field+">> nth=0","3");
    await this.page.fill(this.failed_update_popup_expanded_nominal_diskon_field+">> nth=1","10000");
    await this.page.fill(this.failed_update_popup_expanded_stok_promosi_field+">> nth=1","3");
    await this.page.click(this.failed_update_popup_expand_icon+">> nth=0");
    await this.page.click(this.failed_update_popup_expand_icon+">> nth=1");
    await this.page.fill(this.failed_update_popup_expanded_nominal_diskon_field+">> nth=2","10000");
    await this.page.fill(this.failed_update_popup_expanded_stok_promosi_field+">> nth=2","3");
    await this.page.fill(this.failed_update_popup_expanded_nominal_diskon_field+">> nth=3","10000");
    await this.page.fill(this.failed_update_popup_expanded_stok_promosi_field+">> nth=3","3");
    await this.page.click(this.failed_update_popup_expand_icon+">> nth=1");
    await this.page.click(this.failed_update_popup_simpan_button);
}

async completeAddProductTokpedThenDraft() {
    await this.addProductsTokped();
    await this.bulkSetDiscountNominal();
    await this.page.click(this.keluar_simpan_draft_button);
}

async completeAddProductShopeeThenDraft() {
    await this.addProductsShopee();
    await this.bulkSetDiscountPercentage();
    await this.page.click(this.keluar_simpan_draft_button);
}

async completeAddProductMultiThenDraft() {
    await this.addProductsMulti();
    await this.bulkSetDiscountNominal();
    await this.page.click(this.keluar_simpan_draft_button);
}

async validateCreateTokpedThenDraft() {
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate name 
    //validate sku
    //validate stok
    //validate original price
    //validate nominal diskon = 10000
    await this.page.click(this.expand_icon);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product B");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate name
    //validate sku
    //validate stok
    //validate original price
    //validate nominal diskon = 10000
    await this.page.click(this.expand_icon);
}

async validateCreateShopeeThenDraft() {
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate name +"nth"
    //validate sku
    //validate stok
    //validate original price
    //validate nominal diskon 20% * original price
    await this.page.click(this.expand_icon);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product B");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate name
    //validate sku
    //validate stok
    //validate original price
    //validate nominal diskon 20% * original price
    await this.page.click(this.expand_icon);
}

async validateCreateMultiThenDraft() {
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate name+">> nth=0" 
    //validate sku+">> nth=0"
    //validate stok+">> nth=0"
    //validate original price+">> nth=0"
    //validate nominal diskon = 10000+">> nth=0"
    //validate name+">> nth=1" 
    //validate sku+">> nth=1"
    //validate stok+">> nth=1"
    //validate original price+">> nth=1"
    //validate nominal diskon = 10000 +">> nth=1"
    await this.page.click(this.expand_icon);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product B");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate name+">> nth=0" 
    //validate sku+">> nth=0"
    //validate stok+">> nth=0"
    //validate original price+">> nth=0"
    //validate nominal diskon = 10000 +">> nth=0"
    //validate name+">> nth=1" 
    //validate sku+">> nth=1"
    //validate stok+">> nth=1"
    //validate original price+">> nth=1"
    //validate nominal diskon = 10000 +">> nth=1"
    await this.page.click(this.expand_icon);
}

async completeAddProductTokpedThenLanjutkan() {
    await this.addProductsTokped();
    await this.bulkSetDiscountPercentage();
    await this.page.click(this.lanjutkan_button);
}

async completeAddProductShopeeThenLanjutkan() {
    await this.addProductsShopee();
    await this.bulkSetDiscountNominal();
    await this.page.click(this.lanjutkan_button);
}

async completeAddProductMultiThenLanjutkan() {
    await this.addProductsMulti();
    await this.bulkSetDiscountPercentage();
    await this.page.click(this.lanjutkan_button);
}

async validateCreateMultiThenLanjutkan() {
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate name+">> nth=0" 
    //validate sku+">> nth=0"
    //validate stok+">> nth=0"
    //validate original price+">> nth=0"
    //validate nominal diskon 20% * original price+">> nth=0"
    //validate name+">> nth=1" 
    //validate sku+">> nth=1"
    //validate stok+">> nth=1"
    //validate original price+">> nth=1"
    //validate nominal diskon 20% * original price+">> nth=1"
    await this.page.click(this.expand_icon);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product B");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate name+">> nth=0" 
    //validate sku+">> nth=0"
    //validate stok+">> nth=0"
    //validate original price+">> nth=0"
    //validate nominal diskon 20% * original price+">> nth=0"
    //validate name+">> nth=1" 
    //validate sku+">> nth=1"
    //validate stok+">> nth=1"
    //validate original price+">> nth=1"
    //validate nominal diskon 20% * original price+">> nth=1"
    await this.page.click(this.expand_icon);
}

async validateCreateShopeeThenLanjutkan() {
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate name
    //validate sku
    //validate stok
    //validate original price
    //validate nominal diskon = 10000
    await this.page.click(this.expand_icon);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product B");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate name
    //validate sku
    //validate stok
    //validate original price
    //validate nominal diskon = 10000
    await this.page.click(this.expand_icon);
}

async validateCreateTokpedThenLanjutkan() {
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate name +"nth"
    //validate sku
    //validate stok
    //validate original price
    //validate nominal diskon 20% * original price
    await this.page.click(this.expand_icon);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product B");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate name
    //validate sku
    //validate stok
    //validate original price
    //validate nominal diskon 20% * original price
    await this.page.click(this.expand_icon);
}

async addAndRemoveTokpedProduct() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia product and add 3 product
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product B");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product C");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search in product list and delete the product
    await this.page.fill(this.keyword_search_field,"produk A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await this.page.click(this.expanded_hapus_icon);
    await this.page.fill(this.keyword_search_field,"produk B");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await this.page.click(this.expanded_hapus_icon);
    //add another produk
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product D");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product E");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
}

async addAndRemoveShopeeProduct() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search shopee product and add 3 product
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product B");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product C");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search in product list and delete the product
    await this.page.fill(this.keyword_search_field,"produk A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await this.page.click(this.expanded_hapus_icon);
    await this.page.fill(this.keyword_search_field,"produk B");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await this.page.click(this.expanded_hapus_icon);
    //add another produk
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product D");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product E");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
}

async addAndRemoveMultiProduct() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokped & shopee product and add 3 product
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product B");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product C");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search in product list and delete the product
    await this.page.fill(this.keyword_search_field,"produk A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await this.page.click(this.expanded_hapus_icon);
    await this.page.fill(this.keyword_search_field,"produk B");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await this.page.click(this.expanded_hapus_icon);
    //add another produk
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product D");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"product E");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
}

async validateAddAndRemoveTokpedProduct() {
    await this.page.fill(this.keyword_search_field,"produk C");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate produk name
    //validate produk price
    //validate stok
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field,"produk D");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate produk name
    //validate produk price
    //validate stok
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field,"produk E");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate produk name
    //validate produk price
    //validate stok
    await this.page.click(this.expand_icon);
}

async validateAddAndRemoveShopeeProduct() {
    await this.page.fill(this.keyword_search_field,"produk C");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate produk name
    //validate produk price
    //validate stok
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field,"produk D");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate produk name
    //validate produk price
    //validate stok
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field,"produk E");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate produk name
    //validate produk price
    //validate stok
    await this.page.click(this.expand_icon);
}
 
async validateAddAndRemoveMultiProduct() {
    await this.page.fill(this.keyword_search_field,"produk C");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate produk name
    //validate produk price
    //validate stok
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field,"produk D");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate produk name
    //validate produk price
    //validate stok
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field,"produk E");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //validate produk name
    //validate produk price
    //validate stok
    await this.page.click(this.expand_icon);
}

async validateEmptyProductList() {
    await expect(this.page.locator(this.empty_product_txt)).toHaveText('Belum ada produk dalam promosi');
    await expect(this.page.locator(this.tambah_produk_list_button)).toHaveValue('Tambah Produk Dalam Promosi');
    await this.page.click(this.tambah_produk_list_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.click(this.pilih_produk_popup_batalkan_button);
}

async validateSingleSettingTokped() {
    await this.page.fill(this.keyword_search_field,"produk A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await this.page.fill(this.expanded_nominal_diskon_field,"10000");
    await this.page.fill(this.expanded_batas_transaksi_field, "5");
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field,"produk B");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await this.page.fill(this.expanded_nominal_diskon_field,"10000");
    await this.page.fill(this.expanded_batas_transaksi_field, "5");
    await this.page.click(this.expand_icon);
}

async validateSingleSettingShopee() {
    await this.page.fill(this.keyword_search_field,"produk A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await this.page.fill(this.expanded_nominal_diskon_field,"10000");
    await this.page.fill(this.expanded_batas_transaksi_field, "5");
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field,"produk B");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await this.page.fill(this.expanded_nominal_diskon_field,"10000");
    await this.page.fill(this.expanded_batas_transaksi_field, "5");
    await this.page.click(this.expand_icon);
}

async validateSingleSettingMulti() {
    await this.page.fill(this.keyword_search_field,"produk A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await this.page.fill(this.expanded_nominal_diskon_field+">> nth=0","10000");
    await this.page.fill(this.expanded_batas_transaksi_field+">> nth=0", "5");
    await this.page.fill(this.expanded_nominal_diskon_field+">> nth=1","10000");
    await this.page.fill(this.expanded_batas_transaksi_field+">> nth=1", "5");
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field,"produk B");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    await this.page.fill(this.expanded_nominal_diskon_field+">> nth=0","10000");
    await this.page.fill(this.expanded_batas_transaksi_field+">> nth=0", "5");
    await this.page.fill(this.expanded_nominal_diskon_field+">> nth=1","10000");
    await this.page.fill(this.expanded_batas_transaksi_field+">> nth=1", "5");
    await this.page.click(this.expand_icon);
}

async validateSingleSettingTokpedNegative() {
    await this.page.fill(this.keyword_search_field,"produk A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //input nominal diskon with letter , validate it cant be filled with that
    //input nominal diskon with negative value , -1000, validate it cant be filled with that
    //input nominal diskon with value more than original price, validate it cant be filled with that
    //input stok promosi with letter, validate it cant be filled with that
    //input stok promosi with negative value, validate it cant be filled with that
    //input stok promosi with value more than stock, validate it cant be filled with that
    //input batas transaksi with letter, validate it cant be filled with that
    //input batas transaksi with negative value, validate it cant be filled with that
    //input batas transaksi with value more than stock, validate it cant be filled with that
    await this.page.click(this.expand_icon);
}

async validateSingleSettingShopeeNegative() {
    await this.page.fill(this.keyword_search_field,"produk A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //input nominal diskon with letter , validate it cant be filled with that
    //input nominal diskon with negative value , -1000, validate it cant be filled with that
    //input nominal diskon with value more than original price, validate it cant be filled with that
    //input stok promosi with letter, validate it cant be filled with that
    //input stok promosi with negative value, validate it cant be filled with that
    //input stok promosi with value more than stock, validate it cant be filled with that
    //input batas transaksi with letter, validate it cant be filled with that
    //input batas transaksi with negative value, validate it cant be filled with that
    //input batas transaksi with value more than stock, validate it cant be filled with that
    await this.page.click(this.expand_icon);
}

async validateSingleSettingMultiNegative() {
    await this.page.fill(this.keyword_search_field,"produk A");
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    //input nominal diskon with letter , validate it cant be filled with that
    //input nominal diskon with negative value , -1000, validate it cant be filled with that
    //input nominal diskon with value more than original price, validate it cant be filled with that
    //input stok promosi with letter, validate it cant be filled with that
    //input stok promosi with negative value, validate it cant be filled with that
    //input stok promosi with value more than stock, validate it cant be filled with that
    //input batas transaksi with letter, validate it cant be filled with that
    //input batas transaksi with negative value, validate it cant be filled with that
    //input batas transaksi with value more than stock, validate it cant be filled with that
    await this.page.click(this.expand_icon);
}

async addProductBasicInfoProgressBar() {
    await this.page.click(this.isi_informasi_promosi_progress_txt);
}

async addProductPreviewProgressbar() {
    await this.page.click(this.pratinjau_progress_txt);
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

async addProductTokopediaDiscountNominal() {
    await this.addProductsTokped();
    await this.bulkSetDiscountNominal();
    await this.page.click(this.lanjutkan_button);
}

async addProductTokopediaDiscountPercentage() {
    await this.addProductsTokped();
    await this.bulkSetDiscountPercentage();
    await this.page.click(this.lanjutkan_button);
}

async addProductShopeeDiscountNominal() {
    await this.addProductsShopee();
    await this.bulkSetDiscountNominal();
    await this.page.click(this.lanjutkan_button);
}

async addProductShopeeDiscountPercentage() {
    await this.addProductsShopee();
    await this.bulkSetDiscountPercentage();
    await this.page.click(this.lanjutkan_button);
}

async addProductMultiDiscountNominal() {
    await this.addProductsMulti();
    await this.bulkSetDiscountNominal();
    await this.page.click(this.lanjutkan_button);
}

async addProductMultiDiscountNominal() {
    await this.addProductsMulti();
    await this.bulkSetDiscountPercentage();
    await this.page.click(this.lanjutkan_button);
}

async addProductTokpedSingleSetting() {
    await this.addProductsTokped();
    await this.validateSingleSettingTokped();
    await this.page.click(this.lanjutkan_button);
}

async addProductShopeeSingleSetting() {
    await this.addProductsShopee();
    await this.validateSingleSettingShopee();
    await this.page.click(this.lanjutkan_button);
}

async addProductMultiSingleSetting() {
    await this.addProductsMulti();
    await this.validateSingleSettingMulti();
    await this.page.click(this.lanjutkan_button);
}

async addProductAddAndRemoveTokpedComplete () {
    await this.addAndRemoveTokpedProduct();
    await this.bulkSetDiscountNominal();
    await this.page.click(this.lanjutkan_button);
}

async addProductAddAndRemoveShopeeComplete () {
    await this.addAndRemoveShopeeProduct();
    await this.bulkSetDiscountNominal();
    await this.page.click(this.lanjutkan_button);
}

async addProductAddAndRemoveMultiComplete () {
    await this.addAndRemoveMultiProduct();
    await this.bulkSetDiscountNominal();
    await this.page.click(this.lanjutkan_button);
}

async addProductTokpedBulkSettingNominalNoLimit() {
    await this.addProductsTokped();
    await this.bulkSetDiscountNominalNoLimit();
    await this.page.click(this.lanjutkan_button);
}

async addProductShopeeBulkSettingNominalNoLimit() {
    await this.addProductsShopee();
    await this.bulkSetDiscountNominalNoLimit();
    await this.page.click(this.lanjutkan_button);
}

async addProductMultiBulkSettingNominalNoLimit() {
    await this.addProductsMulti();
    await this.bulkSetDiscountNominalNoLimit();
    await this.page.click(this.lanjutkan_button);
}

async addProductTokpedBulkSettingPercentageNoLimit() {
    await this.addProductsTokped();
    await this.bulkSetDiscountPercentageNoLimit();
    await this.page.click(this.lanjutkan_button);
}

async addProductShopeeBulkSettingPercentageNoLimit() {
    await this.addProductsShopee();
    await this.bulkSetDiscountPercentageNoLimit();
    await this.page.click(this.lanjutkan_button);
}

async addProductMultiBulkSettingPercentageNoLimit() {
    await this.addProductsMulti();
    await this.bulkSetDiscountPercentageNoLimit();
    await this.page.click(this.lanjutkan_button);
}

async addProductTokpedBulkChangeBySingle() {
    await this.addProductsTokped();
    await this.bulkSetDiscountPercentage();
    await this.validateSingleSettingTokped();
    await this.page.click(this.lanjutkan_button);
}

async addProductShopeeBulkChangeBySingle() {
    await this.addProductsShopee();
    await this.bulkSetDiscountPercentage();
    await this.validateSingleSettingShopee();
    await this.page.click(this.lanjutkan_button);
}

async addProductMultiBulkChangeBySingle() {
    await this.addProductsMulti();
    await this.bulkSetDiscountPercentage();
    await this.validateSingleSettingMulti();
    await this.page.click(this.lanjutkan_button);
}

async addProductTokpedSingleSettingChangeByBulk() {
    await this.addProductsTokped();
    await this.validateSingleSettingTokped();
    await this.bulkSetDiscountPercentage();
    await this.page.click(this.lanjutkan_button);
}

async addProductShopeeSingleSettingChangeByBulk() {
    await this.addProductsShopee();
    await this.validateSingleSettingShopee();
    await this.bulkSetDiscountPercentage();
    await this.page.click(this.lanjutkan_button);
}

async addProductMultiSingleSettingChangeByBulk() {
    await this.addProductsMulti();
    await this.validateSingleSettingMulti();
    await this.bulkSetDiscountPercentage();
    await this.page.click(this.lanjutkan_button);
}

async validatePopUpAddProduct() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.click(this.pilih_produk_popup_batalkan_button);
    await expect(this.page.locator(this.header_add_product_txt)).toHaveText('Buat Diskon Baru');
    await this.page.click(this.tambah_produk_button);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist+">> nth=0");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist+">> nth=1");
    await expect(this.page.locator(this.pilih_produk_popup_produk_terpilih_txt)).toHaveText('2 produk terpilih');
    await this.page.click(this.pilih_produk_popup_batalkan_button);
    await this.page.click(this.tambah_produk_button);
    await this.page.fill(this.pilih_produk_popup_keyword_search,"rrrrrr");
    //assert empty search result
}

async addProductsTokpedComplete1() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia product A on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_first_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_first_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_first_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_first_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_first_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product A in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_first_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_first_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_first_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_first_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_first_list_variant);
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk B on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_second_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_second_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_second_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_second_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_second_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product B in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_second_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_second_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_second_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_second_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_second_list_variant);

    //add 3nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk C on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_third_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_third_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_third_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_third_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_third_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product C in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_third_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_third_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_third_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_third_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_third_list_variant);
    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //click draft
    await this.page.click(this.keluar_simpan_draft_button);
}

async addProductsTokpedComplete2Failed() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia product A on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_first_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_first_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_first_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_first_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_first_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product A in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_first_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_first_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_first_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_first_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_first_list_variant);
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk B on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_second_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_second_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_second_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_second_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_second_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product B in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_second_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_second_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_second_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_second_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_second_list_variant);

    //add 3nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk C on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_third_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_third_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_third_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_third_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_third_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product C in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_third_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_third_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_third_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_third_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_third_list_variant);
    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //click draft
    await this.page.click(this.lanjutkan_button);
}

async addProductsTokpedComplete2Partial() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk B on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_second_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_second_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_second_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_second_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_second_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product B in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_second_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_second_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_second_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_second_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_second_list_variant);

    //add 3nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk C on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_third_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_third_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_third_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_third_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_third_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product C in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_third_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_third_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_third_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_third_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_third_list_variant);
    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //click draft
    await this.page.click(this.lanjutkan_button);
}

async addProductsShopeeComplete1() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia product A on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_first_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_first_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_first_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_first_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_first_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product A in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_first_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_first_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_first_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_first_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_first_list_variant);
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk B on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_second_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_second_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_second_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_second_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_second_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product B in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_second_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_second_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_second_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_second_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_second_list_variant);

    //add 3nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk C on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_third_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_third_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_third_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_third_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_third_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product C in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_third_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_third_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_third_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_third_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_third_list_variant);
    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //click draft
    await this.page.click(this.keluar_simpan_draft_button);
}

async addProductsShopeeComplete2Failed() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia product A on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_first_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_first_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_first_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_first_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_first_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product A in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_first_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_first_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_first_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_first_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_first_list_variant);
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk B on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_second_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_second_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_second_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_second_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_second_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product B in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_second_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_second_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_second_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_second_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_second_list_variant);

    //add 3nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk C on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_third_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_third_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_third_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_third_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_third_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product C in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_third_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_third_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_third_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_third_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_third_list_variant);
    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //click draft
    await this.page.click(this.lanjutkan_button);
}

async addProductsShopeeComplete2Partial() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk B on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_second_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_second_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_second_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_second_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_second_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product B in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_second_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_second_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_second_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_second_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_second_list_variant);

    //add 3nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk C on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    const get_popup_third_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    const get_popup_third_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    const get_popup_third_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    const get_popup_third_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    const get_popup_third_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokopedia product C in the list
    //enter
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(get_popup_third_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(get_popup_third_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(get_popup_third_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(get_popup_third_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(get_popup_third_list_variant);
    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //click draft
    await this.page.click(this.lanjutkan_button);
}

async addProductsMultiComplete1() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokped & shopee product A on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //shopee tokopedia
    const get_popup_first_tokped_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    const get_popup_first_tokped_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    const get_popup_first_tokped_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    const get_popup_first_tokped_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    const get_popup_first_tokped_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=0");
    //shopee product
    const get_popup_first_shopee_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    const get_popup_first_shopee_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    const get_popup_first_shopee_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    const get_popup_first_shopee_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    const get_popup_first_shopee_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokped & shopee product A in the list
    //enter
    //expand tokopedia list
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_variant);
    await this.page.click(this.expand_icon+">> nth=0");
    //expand shopee list
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_variant);
    await this.page.click(this.expand_icon+">> nth=1");
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk B on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //shopee tokopedia
    const get_popup_second_tokped_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    const get_popup_second_tokped_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    const get_popup_second_tokped_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    const get_popup_second_tokped_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    const get_popup_second_tokped_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=0");
    //shopee product
    const get_popup_second_shopee_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    const get_popup_second_shopee_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    const get_popup_second_shopee_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    const get_popup_second_shopee_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    const get_popup_second_shopee_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokped & shopee product A in the list
    //enter
    //expand tokopedia list
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(get_popup_second_tokped_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(get_popup_second_tokped_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(get_popup_second_tokped_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(get_popup_second_tokped_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=0")).toHaveValue(get_popup_second_tokped_list_variant);
    await this.page.click(this.expand_icon+">> nth=0");
    //expand shopee list
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(get_popup_second_shopee_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(get_popup_second_shopee_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(get_popup_second_shopee_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(get_popup_second_shopee_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=1")).toHaveValue(get_popup_second_shopee_list_variant);
    await this.page.click(this.expand_icon+">> nth=1");

    //add 3rd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk C on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //shopee tokopedia
    const get_popup_third_tokped_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    const get_popup_third_tokped_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    const get_popup_third_tokped_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    const get_popup_third_tokped_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    const get_popup_third_tokped_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=0");
    //shopee product
    const get_popup_third_shopee_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    const get_popup_third_shopee_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    const get_popup_third_shopee_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    const get_popup_third_shopee_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    const get_popup_third_shopee_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokped & shopee product A in the list
    //enter
    //expand tokopedia list
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(get_popup_third_tokped_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(get_popup_third_tokped_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(get_popup_third_tokped_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(get_popup_third_tokped_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=0")).toHaveValue(get_popup_third_tokped_list_variant);
    await this.page.click(this.expand_icon+">> nth=0");
    //expand shopee list
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(get_popup_third_shopee_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(get_popup_third_shopee_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(get_popup_third_shopee_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(get_popup_third_shopee_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=1")).toHaveValue(get_popup_third_shopee_list_variant);
    await this.page.click(this.expand_icon+">> nth=1");

    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //click draft
    await this.page.click(this.keluar_simpan_draft_button);
}

async addProductsMultiComplete2Failed() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokped & shopee product A on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //shopee tokopedia
    const get_popup_first_tokped_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    const get_popup_first_tokped_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    const get_popup_first_tokped_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    const get_popup_first_tokped_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    const get_popup_first_tokped_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=0");
    //shopee product
    const get_popup_first_shopee_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    const get_popup_first_shopee_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    const get_popup_first_shopee_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    const get_popup_first_shopee_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    const get_popup_first_shopee_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokped & shopee product A in the list
    //enter
    //expand tokopedia list
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_variant);
    await this.page.click(this.expand_icon+">> nth=0");
    //expand shopee list
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_variant);
    await this.page.click(this.expand_icon+">> nth=1");
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk B on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //shopee tokopedia
    const get_popup_second_tokped_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    const get_popup_second_tokped_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    const get_popup_second_tokped_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    const get_popup_second_tokped_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    const get_popup_second_tokped_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=0");
    //shopee product
    const get_popup_second_shopee_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    const get_popup_second_shopee_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    const get_popup_second_shopee_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    const get_popup_second_shopee_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    const get_popup_second_shopee_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokped & shopee product A in the list
    //enter
    //expand tokopedia list
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(get_popup_second_tokped_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(get_popup_second_tokped_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(get_popup_second_tokped_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(get_popup_second_tokped_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=0")).toHaveValue(get_popup_second_tokped_list_variant);
    await this.page.click(this.expand_icon+">> nth=0");
    //expand shopee list
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(get_popup_second_shopee_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(get_popup_second_shopee_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(get_popup_second_shopee_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(get_popup_second_shopee_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=1")).toHaveValue(get_popup_second_shopee_list_variant);
    await this.page.click(this.expand_icon+">> nth=1");

    //add 3rd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk C on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //shopee tokopedia
    const get_popup_third_tokped_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    const get_popup_third_tokped_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    const get_popup_third_tokped_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    const get_popup_third_tokped_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    const get_popup_third_tokped_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=0");
    //shopee product
    const get_popup_third_shopee_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    const get_popup_third_shopee_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    const get_popup_third_shopee_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    const get_popup_third_shopee_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    const get_popup_third_shopee_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokped & shopee product A in the list
    //enter
    //expand tokopedia list
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(get_popup_third_tokped_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(get_popup_third_tokped_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(get_popup_third_tokped_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(get_popup_third_tokped_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=0")).toHaveValue(get_popup_third_tokped_list_variant);
    await this.page.click(this.expand_icon+">> nth=0");
    //expand shopee list
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(get_popup_third_shopee_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(get_popup_third_shopee_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(get_popup_third_shopee_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(get_popup_third_shopee_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=1")).toHaveValue(get_popup_third_shopee_list_variant);
    await this.page.click(this.expand_icon+">> nth=1");
    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //click lanjutkan
    await this.page.click(this.lanjutkan_button);
}

async addProductsMultiComplete2Partial() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk B on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //shopee tokopedia
    const get_popup_first_tokped_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    const get_popup_first_tokped_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    const get_popup_first_tokped_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    const get_popup_first_tokped_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    const get_popup_first_tokped_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=0");
    //shopee product
    const get_popup_first_shopee_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    const get_popup_first_shopee_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    const get_popup_first_shopee_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    const get_popup_first_shopee_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    const get_popup_first_shopee_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokped & shopee product A in the list
    //enter
    //expand tokopedia list
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=0")).toHaveValue(get_popup_first_tokped_list_variant);
    await this.page.click(this.expand_icon+">> nth=0");
    //expand shopee list
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=1")).toHaveValue(get_popup_first_shopee_list_variant);
    await this.page.click(this.expand_icon+">> nth=1");
    //add 3rd` product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia produk B on the pop up
    //enter
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //shopee tokopedia
    const get_popup_second_tokped_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    const get_popup_second_tokped_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    const get_popup_second_tokped_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    const get_popup_second_tokped_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    const get_popup_second_tokped_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=0");
    //shopee product
    const get_popup_second_shopee_list_product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    const get_popup_second_shopee_list_sku_number = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    const get_popup_second_shopee_list_product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    const get_popup_second_shopee_list_total_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    const get_popup_second_shopee_list_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search tokped & shopee product A in the list
    //enter
    //expand tokopedia list
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(get_popup_second_tokped_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(get_popup_second_tokped_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(get_popup_second_tokped_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(get_popup_second_tokped_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=0")).toHaveValue(get_popup_second_tokped_list_variant);
    await this.page.click(this.expand_icon+">> nth=0");
    //expand shopee list
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(get_popup_second_shopee_list_product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(get_popup_second_shopee_list_sku_number);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(get_popup_second_shopee_list_product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(get_popup_second_shopee_list_total_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=1")).toHaveValue(get_popup_second_shopee_list_variant);
    await this.page.click(this.expand_icon+">> nth=1");
    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //click draft
    await this.page.click(this.lanjutkan_button);
}

async addProductClickDraft() {
    await this.page.click(this.keluar_simpan_draft_button);
}
    
}
    
module.exports = {DiscountAddProductPage};