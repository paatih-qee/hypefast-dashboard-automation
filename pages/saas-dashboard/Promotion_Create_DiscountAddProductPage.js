const { expect } = require("@playwright/test");

class DiscountAddProductPage {

constructor(page) {
    this.page = page;
    //header
    this.header_add_product_txt = '[data-testid="create-promotion__text__header"]';
    //creation progress step
    this.isi_informasi_promosi_progress_txt = '[data-testid="create-promotion__text__promotion-progress__step-1"]';
    this.tambahkan_produk_progress_txt = '[data-testid="create-promotion__text__promotion-progress__step-2"]';
    this.pratinjau_progress_txt = '[data-testid="create-promotion__text__promotion-progress__step-3"]';
    //product list
    this.tambahkan_produk_dalam_promosi_txt = '[data-testid="create-discount-add-product__text__add-product-in-promotion"]';
    this.tambah_produk_button = '[data-testid="create-discount-add-product__button__add-product"]';
    this.daftar_produk_txt = '[data-testid="create-discount-add-product__text__product-list"]';
    this.total_produk_txt = '[data-testid="create-promotion-add-product__text__total-product"]';
    this.total_produk_value = '[data-testid="create-promotion-add-product__value__total-product"]';
    this.keyword_search_field = '[data-testid="create-promotion-add-product__field__keyword-search"]';
    this.empty_product_txt = '[data-testid="create-discount-add-product__text__empty-product"]';
    this.tambah_produk_list_button = '[data-testid="create-discount-add-product__button__add-product-list"]';
    //add produk pop up
    this.pilih_produk_popup_header = '[data-testid="create-promotion-add-product-popup__text__header"]';
    this.pilih_produk_popup_keyword_search = '[data-testid="create-promotion-add-product-popup__field__search-product-name"]';
    this.pilih_produk_popup_pilih_semua_checklist = '[data-testid="create-discount-add-product__checklist__choose-product-popup-choose-all"]';
    this.pilih_produk_popup_pilih_produk_checklist = '[data-testid="create-promotion-add-product-popup__checkbox__product"]';
    this.pilih_produk_popup_expand_nama_produk = '[data-testid="create-promotion-add-product-popup__arrow__product"]';
    this.pilih_produk_popup_expanded_nama_produk = '[data-testid="create-promotion-add-product-popup__text__product-name"]';
    this.pilih_produk_popup_expanded_sku = '[data-testid="create-promotion-add-product-popup__text__sku_number"]';
    this.pilih_produk_popup_expanded_harga_produk = '[data-testid="create-promotion-add-product-popup__text__product-price"]';
    this.pilih_produk_popup_expanded_jumlah_stok = '[data-testid="create-promotion-add-product-popup__text__total-stock"]';
    this.pilih_produk_popup_expanded_varian = '[data-testid="create-promotion-add-product-popup__text__variant"]';
    this.pilih_produk_popup_prev_page_button = '[data-testid="create-promotion-add-product__button__choose-product-popup-prev-button"]';
    this.pilih_produk_popup_next_page_button = '[data-testid="create-promotion-add-product__button__choose-product-popup-next-button"]';
    this.pilih_produk_popup_produk_terpilih_txt = '[data-testid="create-promotion-add-product__text__choose-product-popup-selected-product"]';
    this.pilih_produk_popup_empty = '[data-testid="create-promotion-add-product__text__empty-product"]';
    //batalkan button
    this.pilih_produk_popup_batalkan_button = '[data-testid="create-promotion-add-product-popup__button__cancel"]';
    //pilih produk button
    this.pilih_produk_popup_pilih_produk_button = '[data-testid="create-promotion-add-product-popup__button__choose_product"]';
    //produk list
    this.pilih_semua_checklist = '[data-testid="create-promotion-add-product__checklist__select-all"]';
    this.pilih_produk_checklist = '[data-testid="create-promotion-add-product__checklist__choose-product"]';
    this.update_sekaligus_button = '[data-testid="create-promotion-add-product__button__update-at-once"]';
    this.hapus_sekaligus_button = '[data-testid="create-promotion-add-product__button__delete-at-once"]';
    this.expand_nama_produk_txt = '[data-testid="create-promotion-add-product__text__product_name"]';
    this.expand_sku_txt = '[data-testid="create-promotion-add-product__text__sku"]';
    this.expand_harga_awal_txt = '[data-testid="create-promotion-add-product__text__starting-price"]';
    this.expand_nominal_diskon_txt = '[data-testid="create-promotion-add-product__text__discount-amount"]';
    this.expand_varian_txt = '[data-testid="create-promotion-add-product__text__variant"]';
    this.expand_icon = '[data-testid="create-promotion-add_product__icon__expand"]:visible';
    //expanded
    this.expanded_nama_produk_txt = '[data-testid="create-promotion-add-product__text__expanded-product-name"]';
    this.expanded_sku_txt = '[data-testid="create-promotion-add-product__text__expanded_sku"]';
    this.expanded_harga_awal_txt = '[data-testid="create-promotion-add-product__text__expanded-starting-price"]';
    this.expanded_stok_txt = '[data-testid="create-promotion-add-product__text__expanded-stock"]';
    this.expanded_nominal_diskon_field = '[data-testid="create-promotion-add-product__field__expanded-discount-amount"]';
    this.expanded_stok_promosi_field = '[data-testid="create-promotion-add-product__field__expanded-promotion-stock"]';
    this.expanded_batas_transaksi_field = '[data-testid="create-promotion-add-product__field__expanded-transaction-limit"]';
    this.expanded_status_radio_button = '[data-testid="create-promotion-add-product__radio-button__expanded-status"]';
    this.expanded_hapus_icon = '[data-testid="create-promotion-add-product__icon__delete"]';
    //update sekaligus popup
    this.update_sekaligus_popup_header = '[data-testid="create-discount-add-product__text__update-at-once-popup-header"]'; 
    this.update_sekaligus_popup_close_icon = '[data-testid="create-discount-add-product__icon__update-at-once-popup-close"]';
    this.update_sekaligus_popup_nominal_diskon_radio_button = '[data-testid="create-discount-add-product__radio-button__update-at-once-popup-discount-amount"]';
    this.update_sekaligus_popup_persentase_diskon_radio_button = '[data-testid="create-discount-add-product__radio-button__update-at-once-popup-discount-percentage"]';
    this.update_sekaligus_popup_nominal_diskon_field = '[data-testid="create-discount-basic-info__field__promotion-discount-input-product-type-value"]';
    this.update_sekaligus_popup_persentase_diskon_field = '[data-testid="create-discount-basic-info__field__promotion-discount-input-product-type-value"]';
    this.update_sekaligus_popup_stok_promosi_field = '[data-testid="create-discount-add-product__field__update-at-once-popup-promotion-stock"]';
    this.update_sekaligus_popup_batas_transaksi_field = '[data-testid="create-discount-add-product__field__update-at-once-popup-transaction-limit"]';
    this.update_sekaligus_popup_batal_button = '[data-testid="create-discount-add-product__button__update-at-once-popup-cancel"]';
    this.update_sekaligus_popup_terapkan_button = '[data-testid="create-discount-add-product__button__update-at-once-popup-apply"]';
    //failed update produk update
    this.see_product_failed_button = '[data-testid="create-promotion-basic-info__modal__promotion-discount-modal-failed-product"]>div>div>div>span';
    this.failed_update_popup_header = '[data-testid="create-discount-add-product__text__failed-update-popup-header"]';
    this.failed_update_info_txt = '[data-testid="create-discount-add-product__text__failed-update-info"]';
    this.failed_update_popup_close_icon = '[data-testid="create-discount-add-product__icon__failed-upadate-popup-close"]';
    this.failed_update_popup_sku_gagal_txt = '[data-testid="create-discount-add-product__text__failed-update-popup-sku"]';
    //this.failed_update_popup_error_snack_bar = '[data-testid="create-discount-add-product__text__failed-update-popup-error-message"]';
    //this.failed_update_popup_error_snack_bar = '[id="notification-marketplace-product"]';
    this.failed_update_popup_error_snack_bar = '//html/body/div[1]/div/div[3]/main/div[1]/div/div/div/span';
    this.failed_update_popup_nama_produk_txt ='[data-testid="create-discount-add-product__text__failed-update-popup-product-name"]';
    this.failed_update_popup_sku_txt = '[data-testid="create-discount-add-product__text__failed-update-popup-sku"]';
    this.failed_update_popup_harga_awal_txt = '[data-testid="create-discount-add-product__text__failed-update-popup-starting-price"]';
    this.failed_update_popup_nominal_diskon_txt = '[data-testid="create-discount-add-product__text__failed-update-popup-discount-amount"]';
    this.failed_update_popup_expand_icon = '[data-testid="create-discount-add-product__icon__failed-update-popup-expand"]';
    this.failed_update_popup_expanded_nama_produk_txt ='[data-testid="create-promotion-add-product__text__failed-update-expanded-product-name"]';
    this.failed_update_popup_expanded_sku_txt = '[data-testid="create-promotion-add-product__text__failed-update-expanded-sku"]';
    this.failed_update_popup_expanded_harga_awal_txt = '[data-testid="create-promotion-add-product__text__failed-update-expanded-starting-price"]';
    this.failed_update_popup_expanded_nominal_diskon_field = '[data-testid="create-promotion-add-product__field__failed-update-expanded-discount-amount"]';
    this.failed_update_popup_expanded_stok_promosi_field = '[data-testid="create-promotion-add-product__text__failed-update-expanded-promotion-stock"]';
    this.failed_update_popup_simpan_button = '[data-testid="create-discount-add-product__button__failed-upadate-popup-simpan"]';
    this.failed_update_popup_batalkan_button = '[data-testid="create-discount-add-product__button__failed-upadate-popup-batalkan"]';
    //save button
    this.keluar_simpan_draft_button = '[data-testid="create-promotion__button__save-as-draft"]';
    this.lanjutkan_button = '[data-testid="create-promotion__button__continue"]';
    //draft confirmation popup
    this.draft_confirmation_back_to_promotion = '[data-testid="create-promotion-draft-confirmation__button__see-list-promotion"]';
    this.draft_confirmation_cancel = '[data-testid="create-promotion-draft-confirmation__button__cancel"]'; 
    this.draft_confirmation_close_icon = '[data-testid="__close"]';
}

async addProductsTokped(product1, product2) {
    await this.page.waitForTimeout(1000);
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.pilih_produk_popup_keyword_search, await product1.product_name);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product1.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product1.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product1.product_sku = await product1.product_sku.replace("SKU:",'');
    product1.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    await this.page.fill(this.keyword_search_field, product1.product_name); //issue product cant be expanded after being search
    await this.page.waitForTimeout(1000);
    await this.page.click(this.expand_icon);
    await this.page.waitForTimeout(1000);
    product1.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    product1.product_stock = await this.page.textContent(this.expanded_stok_txt);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(product1.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toContainText(product1.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(product1.product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(product1.product_stock);
    await this.page.click(this.expand_icon);
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search, await product2.product_name);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product2.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product2.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product2.product_sku = await product2.product_sku.replace("SKU:",'');
    product2.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    await this.page.fill(this.keyword_search_field, product2.product_name);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.expand_icon);
    product2.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    product2.product_stock = await this.page.textContent(this.expanded_stok_txt);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(product2.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toContainText(product2.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(product2.product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(product2.product_stock);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field, ''); 
}

async addMoreShopee(product1, product2, product3, varian1_product1, varian1_product2, varian1_product3, varian2_product3){
    await this.page.waitForTimeout(3000);
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    // 1st product
    await this.page.fill(this.pilih_produk_popup_keyword_search, await product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    // 2nd product
    await this.page.fill(this.pilih_produk_popup_keyword_search, await product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    // 3rd product
    await this.page.fill(this.pilih_produk_popup_keyword_search, await product3.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"5000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    /// lanjutin disini
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.click(this.expand_icon);
    await this.getProductVarian(await product1.product_variant_list);
    //await this.page.click(this.expand_icon);
    varian1_product1.product_name = await this.page.textContent(this.expanded_nama_produk_txt);
    varian1_product1.product_sku = await this.page.textContent(this.expanded_sku_txt);
    varian1_product1.product_nominal_discount = await this.page.textContent(this.expanded_nominal_diskon_field);
    varian1_product1.product_promotion_stock = await this.page.textContent(this.expanded_stok_promosi_field);
    varian1_product1.product_limit_transaction = await this.page.textContent(this.expanded_batas_transaksi_field);
    await this.page.fill(this.keyword_search_field, await product2.product_name);
    await this.page.click(this.expand_icon);
    varian1_product2.product_name = await this.page.textContent(this.expanded_nama_produk_txt);
    varian1_product2.product_sku = await this.page.textContent(this.expanded_sku_txt);
    varian1_product2.product_nominal_discount = await this.page.textContent(this.expanded_nominal_diskon_field);
    varian1_product2.product_promotion_stock = await this.page.textContent(this.expanded_stok_promosi_field);
    varian1_product2.product_limit_transaction = await this.page.textContent(this.expanded_batas_transaksi_field);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field, await product3.product_name);
    await this.page.click(this.expand_icon);
    varian1_product3.product_name = await this.page.textContent(this.expanded_nama_produk_txt+">> nth=0");
    varian1_product3.product_sku = await this.page.textContent(this.expanded_sku_txt+">> nth=0");
    varian1_product3.product_nominal_discount = await this.page.textContent(this.expanded_nominal_diskon_field+">> nth=0");
    varian1_product3.product_promotion_stock = await this.page.textContent(this.expanded_stok_promosi_field+">> nth=0");
    varian1_product3.product_limit_transaction = await this.page.textContent(this.expanded_batas_transaksi_field+">> nth=0");
    varian2_product3.product_name = await this.page.textContent(this.expanded_nama_produk_txt+">> nth=1");
    varian2_product3.product_sku = await this.page.textContent(this.expanded_sku_txt+">> nth=1");
    varian2_product3.product_nominal_discount = await this.page.textContent(this.expanded_nominal_diskon_field+">> nth=1");
    varian2_product3.product_promotion_stock = await this.page.textContent(this.expanded_stok_promosi_field+">> nth=1");
    varian2_product3.product_limit_transaction = await this.page.textContent(this.expanded_batas_transaksi_field+">> nth=1");
    await this.page.click(this.expand_icon);
}

async addProductsShopee(product1, product2) {
    await this.page.waitForTimeout(3000);
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    // 1st product
    await this.page.fill(this.pilih_produk_popup_keyword_search, await product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product1.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product1.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product1.product_sku = await product1.product_sku.replace("SKU:",'');
    product1.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    //await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product1.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    product1.product_stock = await this.page.textContent(this.expanded_stok_txt);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(product1.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toContainText(product1.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(product1.product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(product1.product_stock);
    await this.page.click(this.expand_icon);
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search, await product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product2.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product2.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product2.product_sku = await product2.product_sku.replace("SKU:",'');
    product2.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    await this.page.fill(this.keyword_search_field, await product2.product_name);
    await this.page.click(this.expand_icon);
    product2.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    product2.product_stock = await this.page.textContent(this.expanded_stok_txt);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(product2.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toContainText(product2.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(product2.product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(product2.product_stock);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field, '');
}

async addProductsMulti(product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.page.waitForTimeout(3000);
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search, await product1_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //tokopedia product
    product1_tokped.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    product1_tokped.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    product1_tokped.product_sku = await product1_tokped.product_sku.replace("SKU:",'');
    product1_tokped.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    product1_tokped.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    product1_tokped.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=0");
    //shopee product
    product1_shopee.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    product1_shopee.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    product1_shopee.product_sku = await product1_shopee.product_sku.replace("SKU:",'');
    product1_shopee.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    product1_shopee.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    product1_shopee.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    await this.page.fill(this.keyword_search_field, product1_tokped.product_name);
    await this.page.waitForTimeout(3000);
    //expand tokopedia list
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveText(product1_tokped.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toContainText(product1_tokped.product_sku);
    await this.page.click(this.expand_icon+">> nth=0");
    //expand shopee list
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveText(product1_shopee.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toContainText(product1_shopee.product_sku);
    await this.page.click(this.expand_icon+">> nth=1");
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search, await product2_shopee.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //tokopedia product
    product2_tokped.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    product2_tokped.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    product2_tokped.product_sku = await product2_tokped.product_sku.replace("SKU:",'');
    product2_tokped.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    product2_tokped.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    product2_tokped.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=0");
    //shopee product
    product2_shopee.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    product2_shopee.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    product2_shopee.product_sku = await product2_shopee.product_sku.replace("SKU:",'');
    product2_shopee.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    product2_shopee.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    product2_tokped.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    await this.page.fill(this.keyword_search_field, product2_tokped.product_name);
    await this.page.waitForTimeout(3000);
    //expand tokopedia list
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveText(product2_tokped.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toContainText(product2_tokped.product_sku);
    await this.page.click(this.expand_icon+">> nth=0");
    //expand shopee list
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).  toHaveText(product2_shopee.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toContainText(product2_shopee.product_sku);
    await this.page.click(this.expand_icon+">> nth=1");
    await this.page.fill(this.keyword_search_field,'');
    await this.page.waitForTimeout(3000);
}

async validateAddProductSingleMarketplace(product1, product2) {
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.keyword_search_field, product1.product_name); //error saas-1394
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(product1.product_name); //error saas-1410
    await expect(this.page.locator(this.expanded_sku_txt)).toContainText(product1.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(product1.product_price);
    const stockRange1 = await product1.product_stock;
    const stock1 = this.page.locator(this.expanded_stok_txt).textContent();
    expect(await stockRange1).toContain(await stock1);
    await expect(this.page.locator(this.expanded_nominal_diskon_field)).toHaveValue(product1.product_nominal_discount);
    await expect(this.page.locator(this.expanded_stok_promosi_field)).toHaveValue(product1.product_promotion_stock);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field, product2.product_name); //error saas-1394
    await this.page.waitForTimeout(2000);
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(product2.product_name); //error saas-1410
    await expect(this.page.locator(this.expanded_sku_txt)).toContainText(product2.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(product2.product_price);
    const stockRange2 = await product2.product_stock;
    const stock2 = this.page.locator(this.expanded_stok_txt).textContent();
    expect(await stockRange2).toContain(await stock2);
    await expect(this.page.locator(this.expanded_nominal_diskon_field)).toHaveValue(product2.product_nominal_discount);
    await expect(this.page.locator(this.expanded_stok_promosi_field)).toHaveValue(product2.product_promotion_stock);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field, '');
}

async validateAddProductMultiMarketplace(product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.page.waitForTimeout(3000);
    await this.page.fill(this.keyword_search_field, product1_tokped.product_name);
    await this.page.waitForTimeout(3000);
    //expand tokopedia list
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveText(product1_tokped.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toContainText(product1_tokped.product_sku);
    const hargarangetokped1 = await product1_tokped.product_price.replace(/\D/g, "");
    const hargatokped1 = this.page.locator(this.expanded_harga_awal_txt+">> nth=0").textContent();
    expect(await hargarangetokped1).toContain(await hargatokped1.toString().replace(/\D/g, ""));
    const stockRangeTokped1 = await product1_tokped.product_stock;
    const stockTokped1 = this.page.locator(this.expanded_stok_txt+">> nth=0").textContent();
    expect(await stockRangeTokped1).toContain(await stockTokped1);
    product1_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1_tokped.product_limit_transaction = await this.page.inputValue(this.expanded_batas_transaksi_field);
    await this.page.click(this.expand_icon+">> nth=0");
    //expand shopee list
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(product1_shopee.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toContainText(product1_shopee.product_sku);
    const hargarangeshopee1 = await product1_shopee.product_price.replace(/\D/g, "");
    const hargashopee1 = this.page.locator(this.expanded_harga_awal_txt).textContent();
    expect(await hargarangeshopee1).toContain(await hargashopee1.toString().replace(/\D/g, ""));
    const stockRangeShopee1 = await product1_shopee.product_stock;
    const stockShopee1 = this.page.locator(this.expanded_stok_txt).textContent();
    expect(await stockRangeShopee1).toContain(await stockShopee1);
    product1_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1_shopee.product_limit_transaction = await this.page.inputValue(this.expanded_batas_transaksi_field);
    await this.page.click(this.expand_icon+">> nth=1");
    await this.page.fill(this.keyword_search_field, product2_tokped.product_name);
    await this.page.waitForTimeout(3000);
    //expand tokopedia list
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveText(product2_tokped.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toContainText(product2_tokped.product_sku);
    const hargarangetokped2 = await product2_tokped.product_price.replace(/\D/g, "");
    const hargatokped2 = this.page.locator(this.expanded_harga_awal_txt+">> nth=0").textContent();
    expect(await hargarangetokped2).toContain(await hargatokped2.toString().replace(/\D/g, ""));
    const stockRangeTokped2 = await product2_tokped.product_stock;
    const stockTokped2 = this.page.locator(this.expanded_stok_txt+">> nth=0").textContent();
    expect(await stockRangeTokped2).toContain(await stockTokped2);
    product2_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2_tokped.product_limit_transaction = await this.page.inputValue(this.expanded_batas_transaksi_field);
    await this.page.click(this.expand_icon+">> nth=0");
    //expand shopee list
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(product2_shopee.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toContainText(product2_shopee.product_sku);
    const hargarangeshopee2 = await product2_shopee.product_price.replace(/\D/g, "");
    const hargashopee2 = this.page.locator(this.expanded_harga_awal_txt).textContent();
    expect(await hargarangeshopee2).toContain(await hargashopee2.toString().replace(/\D/g, ""));
    const stockRangeShopee2 = await product2_shopee.product_stock;
    const stockShopee2 = this.page.locator(this.expanded_stok_txt).textContent();
    expect(await stockRangeShopee2).toContain(await stockShopee2);
    product2_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2_shopee.product_limit_transaction = await this.page.inputValue(this.expanded_batas_transaksi_field);
    await this.page.click(this.expand_icon+">> nth=1");
}

async bulkSetDiscountPercentage(product1,product2) {
    await this.page.fill(this.keyword_search_field, "");
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_close_icon);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_batal_button);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_persentase_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_persentase_diskon_field,"20");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    product1.product_promotion_stock = await this.page.inputValue(this.update_sekaligus_popup_stok_promosi_field);
    product1.product_limit_transaction = await this.page.inputValue(this.update_sekaligus_popup_batas_transaksi_field);
    product2.product_promotion_stock = await this.page.inputValue(this.update_sekaligus_popup_stok_promosi_field);
    product2.product_limit_transaction = await this.page.inputValue(this.update_sekaligus_popup_batas_transaksi_field);
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    await this.page.waitForTimeout(1000);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, '');
    await this.page.keyboard.press('Enter');
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    product1.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, await product2.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.click(this.expand_icon);
    product2.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.expand_icon);
    console.log("price 1 = "+product1.product_nominal_discount);
    console.log("price 2 = "+product2.product_nominal_discount);
}

async bulkSetDiscountPercentageMulti(product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_close_icon);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_batal_button);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_persentase_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_persentase_diskon_field,"20");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    product1_shopee.product_promotion_stock = await this.page.inputValue(this.update_sekaligus_popup_stok_promosi_field);
    product1_shopee.product_limit_transaction = await this.page.inputValue(this.update_sekaligus_popup_batas_transaksi_field);
    product1_tokped.product_promotion_stock = await this.page.inputValue(this.update_sekaligus_popup_stok_promosi_field);
    product1_tokped.product_limit_transaction = await this.page.inputValue(this.update_sekaligus_popup_batas_transaksi_field);
    product2_shopee.product_promotion_stock = await this.page.inputValue(this.update_sekaligus_popup_stok_promosi_field);
    product2_shopee.product_limit_transaction = await this.page.inputValue(this.update_sekaligus_popup_batas_transaksi_field);
    product2_tokped.product_promotion_stock = await this.page.inputValue(this.update_sekaligus_popup_stok_promosi_field);
    product2_tokped.product_limit_transaction = await this.page.inputValue(this.update_sekaligus_popup_batas_transaksi_field);
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, await product1_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon+">> nth=0");
    product1_shopee.product_stock = await this.page.textContent(this.expanded_stok_txt);
    product1_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    product1_shopee.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    await this.page.click(this.expand_icon+">> nth=0");
    await this.page.click(this.expand_icon+">> nth=1");
    product1_tokped.product_stock = await this.page.textContent(this.expanded_stok_txt);
    product1_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    product1_tokped.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    await this.page.click(this.expand_icon+">> nth=1");
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, await product2_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon+">> nth=0");
    product2_shopee.product_stock = await this.page.textContent(this.expanded_stok_txt);
    product2_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    product2_shopee.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    await this.page.click(this.expand_icon+">> nth=0");
    await this.page.click(this.expand_icon+">> nth=1");
    product2_tokped.product_stock = await this.page.textContent(this.expanded_stok_txt);
    product2_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    product2_tokped.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    await this.page.click(this.expand_icon+">> nth=1");
    await this.page.fill(this.keyword_search_field, '');
}

async bulkSetDiscountNominal(product1, product2) {
    //await expect(this.page.locator(this.update_sekaligus_button)).toBeDisabled(); //error saas-970
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_close_icon);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_batal_button);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"5000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    product1.product_nominal_discount = await this.page.inputValue(this.update_sekaligus_popup_nominal_diskon_field);
    product1.product_promotion_stock = await this.page.inputValue(this.update_sekaligus_popup_stok_promosi_field);
    product1.product_limit_transaction = await this.page.inputValue(this.update_sekaligus_popup_batas_transaksi_field);
    product2.product_nominal_discount = await this.page.inputValue(this.update_sekaligus_popup_nominal_diskon_field);
    product2.product_promotion_stock = await this.page.inputValue(this.update_sekaligus_popup_stok_promosi_field);
    product2.product_limit_transaction = await this.page.inputValue(this.update_sekaligus_popup_batas_transaksi_field);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product1.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, await product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product2.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon); 
}

async bulkSetDiscountNominalMulti(product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.page.fill(this.keyword_search_field, "");
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_close_icon);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_batal_button);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"8000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    product1_shopee.product_nominal_discount = await this.page.inputValue(this.update_sekaligus_popup_nominal_diskon_field);
    product1_shopee.product_promotion_stock = await this.page.inputValue(this.update_sekaligus_popup_stok_promosi_field);
    product1_shopee.product_limit_transaction = await this.page.inputValue(this.update_sekaligus_popup_batas_transaksi_field);
    product1_tokped.product_nominal_discount = await this.page.inputValue(this.update_sekaligus_popup_nominal_diskon_field);
    product1_tokped.product_promotion_stock = await this.page.inputValue(this.update_sekaligus_popup_stok_promosi_field);
    product1_tokped.product_limit_transaction = await this.page.inputValue(this.update_sekaligus_popup_batas_transaksi_field);
    product2_shopee.product_nominal_discount = await this.page.inputValue(this.update_sekaligus_popup_nominal_diskon_field);
    product2_shopee.product_promotion_stock = await this.page.inputValue(this.update_sekaligus_popup_stok_promosi_field);
    product2_shopee.product_limit_transaction = await this.page.inputValue(this.update_sekaligus_popup_batas_transaksi_field);
    product2_tokped.product_nominal_discount = await this.page.inputValue(this.update_sekaligus_popup_nominal_diskon_field);
    product2_tokped.product_promotion_stock = await this.page.inputValue(this.update_sekaligus_popup_stok_promosi_field);
    product2_tokped.product_limit_transaction = await this.page.inputValue(this.update_sekaligus_popup_batas_transaksi_field);
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, await product1_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon+">> nth=0");
    product1_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=0");
    await this.page.click(this.expand_icon+">> nth=1");
    product1_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=1");
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, await product2_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon+">> nth=0");
    product2_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=0");
    await this.page.click(this.expand_icon+">> nth=1");
    product2_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=1");
}

async bulkSetDiscountPercentageNoLimit(product1,product2) {
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_persentase_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_persentase_diskon_field,"20");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product1.product_promotion_stock = "-";
    product1.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    product1.product_limit_transaction = "-";
    product1.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product2.product_promotion_stock = "-";
    product2.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    product2.product_limit_transaction = "-";
    product2.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    await this.page.click(this.expand_icon);
}

async bulkSetDiscountPercentageNoLimitMulti(product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_persentase_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_persentase_diskon_field,"20");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, await product1_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon+">> nth=1");
    product1_tokped.product_promotion_stock = "-";
    product1_tokped.product_limit_transaction = "-";
    product1_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=1");
    await this.page.click(this.expand_icon+">> nth=0");
    product1_shopee.product_promotion_stock = "-";
    product1_shopee.product_limit_transaction = "-";
    product1_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=0");
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, await product2_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon+">> nth=1");
    product2_tokped.product_promotion_stock = "-";
    product2_tokped.product_limit_transaction = "-";
    product2_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=1");
    await this.page.click(this.expand_icon+">> nth=0");
    product2_shopee.product_promotion_stock = "-";
    product2_shopee.product_limit_transaction = "-";
    product2_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=0");
}

async bulkSetDiscountNominalNoLimit(product1, product2) {
    await this.page.fill(this.keyword_search_field,'');
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product1.product_promotion_stock = "-";
    product1.product_nominal_discount = "-";
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, await product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product2.product_promotion_stock = "-";
    product2.product_nominal_discount = "-";
}

async bulkSetDiscountNominalNoLimitMulti(product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, await product1_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon+">> nth=1");
    product1_tokped.product_promotion_stock = "-";
    product1_tokped.product_limit_transaction = "-";
    product1_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=1");
    await this.page.click(this.expand_icon+">> nth=0");
    product1_shopee.product_promotion_stock = "-";
    product1_shopee.product_limit_transaction = "-";
    product1_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=0");
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, await product2_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon+">> nth=1");
    product2_tokped.product_promotion_stock = "-";
    product2_tokped.product_limit_transaction = "-";
    product2_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=1");
    await this.page.click(this.expand_icon+">> nth=0");
    product2_shopee.product_promotion_stock = "-";
    product2_shopee.product_limit_transaction = "-";
    product2_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=0");
}

async bulkSetNegativeValue() {
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"100000000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "1000");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    await expect(this.page.locator(this.failed_update_popup_error_snack_bar)).toHaveText("2 dari 2 SKU varian gagal di update!");
    await expect(this.page.locator(this.see_product_failed_button)).toHaveText("Lihat Daftar Produk Gagal Update");
    await this.page.click(this.see_product_failed_button);
    await expect(this.page.locator(this.failed_update_popup_header)).toHaveText("Daftar Produk Gagal Update");
    /*await expect(this.page.locator(this.failed_update_info_txt)).toHaveText("2 SKU gagal update, harap sesuaikan nominal diskon atau stok promosi");
    await this.page.click(this.failed_update_popup_expand_icon+">> nth=0");
    await this.page.fill(this.failed_update_popup_expanded_nominal_diskon_field+">> nth=0","10000");
    await this.page.fill(this.failed_update_popup_expanded_stok_promosi_field+">> nth=0","3");
    await this.page.click(this.failed_update_popup_expand_icon+">> nth=0");
    await this.page.click(this.failed_update_popup_expand_icon+">> nth=1");
    await this.page.fill(this.failed_update_popup_expanded_nominal_diskon_field+">> nth=1","10000"); //error saas-1069 //error saas-730 //saas-732
    await this.page.fill(this.failed_update_popup_expanded_stok_promosi_field+">> nth=1","3");
    await this.page.click(this.failed_update_popup_expand_icon+">> nth=1");
    await this.page.click(this.failed_update_popup_simpan_button);*/
    await this.page.click(this.failed_update_popup_batalkan_button);
}

async bulkSetMultiNegativeValue() {
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"100000000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "1000");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    await expect(this.page.locator(this.see_product_failed_button)).toHaveText("Lihat Daftar Produk Gagal Update");
    await expect(this.page.locator(this.failed_update_popup_error_snack_bar)).toHaveText("4 dari 4 SKU varian gagal di update!");
    await this.page.click(this.see_product_failed_button);
    await expect(this.page.locator(this.failed_update_popup_header)).toHaveText("Daftar Produk Gagal Update");
    /*await this.page.click(this.failed_update_popup_expand_icon+">> nth=0");
    await this.page.fill(this.failed_update_popup_expanded_nominal_diskon_field+">> nth=0","10000");
    await this.page.fill(this.failed_update_popup_expanded_stok_promosi_field+">> nth=0","3");
    await this.page.fill(this.failed_update_popup_expanded_nominal_diskon_field+">> nth=1","10000");
    await this.page.fill(this.failed_update_popup_expanded_stok_promosi_field+">> nth=1","3");
    await this.page.click(this.failed_update_popup_expand_icon+">> nth=0");
    await this.page.click(this.failed_update_popup_expand_icon+">> nth=1");
    await this.page.fill(this.failed_update_popup_expanded_nominal_diskon_field+">> nth=2","10000");
    await this.page.fill(this.failed_update_popup_expanded_stok_promosi_field+">> nth=2","3");
    await this.page.fill(this.failed_update_popup_expanded_nominal_diskon_field+">> nth=3","10000");    //error saas-1069 //error saas-730 //saas-732
    await this.page.fill(this.failed_update_popup_expanded_stok_promosi_field+">> nth=3","3");
    await this.page.click(this.failed_update_popup_expand_icon+">> nth=1");*/
    await this.page.click(this.failed_update_popup_batalkan_button);
}

async completeAddProductTokpedThenDraft(product1, product2) {
    await this.validateEmptyProductList();
    await this.addProductsTokped(await product1, await product2); 
    await this.bulkSetDiscountNominal(await product1, await product2); 
    await this.page.click(this.keluar_simpan_draft_button);
    await this.page.click(this.draft_confirmation_back_to_promotion);
}

async completeAddProductShopeeThenDraft(product1, product2) {
    await this.validateEmptyProductList();
    await this.addProductsShopee(await product1, await product2); 
    await this.bulkSetDiscountPercentage(await product1, await product2); 
    await this.page.click(this.keluar_simpan_draft_button);
    await this.page.click(this.draft_confirmation_back_to_promotion);
}

async completeAddProductMultiThenDraft(product1_tokped, product1_shopee, product2_tokped ,product2_shopee) {
    await this.addProductsMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.bulkSetDiscountNominal(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.page.click(this.keluar_simpan_draft_button);
    await this.page.click(this.draft_confirmation_back_to_promotion);
}

async validateCreateTokpedThenDraft(product1,product2) {
    //await this.page.fill(this.keyword_search_field,await product1.product_name); //error saas-1394
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nominal_diskon_field)).toHaveValue(await product1.product_nominal_discount);
    await expect(this.page.locator(this.expanded_batas_transaksi_field)).toHaveValue(await product1.product_limit_transaction);
    await expect(this.page.locator(this.expanded_stok_promosi_field)).toHaveValue(await product1.product_promotion_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(await product1.product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(await product1.product_stock);
    await this.page.click(this.expand_icon+">> nth=0");
    //await this.page.fill(this.keyword_search_field,await product2.product_name); //error saas-1394
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nominal_diskon_field)).toHaveValue(await product2.product_nominal_discount);
    await expect(this.page.locator(this.expanded_batas_transaksi_field)).toHaveValue(await product2.product_limit_transaction);
    await expect(this.page.locator(this.expanded_stok_promosi_field)).toHaveValue(await product2.product_promotion_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(await product2.product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(await product2.product_stock);
    await this.page.click(this.expand_icon+">> nth=1");
}

async validateCreateShopeeThenDraft(product1,product2) {
    //await this.page.fill(this.keyword_search_field,await product1.product_name); //error saas-1394
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nominal_diskon_field)).toHaveValue(await product1.product_nominal_discount);
    await expect(this.page.locator(this.expanded_batas_transaksi_field)).toHaveValue(await product1.product_limit_transaction);
    await expect(this.page.locator(this.expanded_stok_promosi_field)).toHaveValue(await product1.product_promotion_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(await product1.product_price); //relate error saas-1394
    //await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(await product1.product_stock);
    await this.page.click(this.expand_icon+">> nth=0");
    //await this.page.fill(this.keyword_search_field,await product2.product_name); //error saas-1394
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nominal_diskon_field)).toHaveValue(await product2.product_nominal_discount);
    await expect(this.page.locator(this.expanded_batas_transaksi_field)).toHaveValue(await product2.product_limit_transaction);
    await expect(this.page.locator(this.expanded_stok_promosi_field)).toHaveValue(await product2.product_promotion_stock);
    //await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(await product2.product_price);
    //await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(await product2.product_stock);
    await this.page.click(this.expand_icon+">> nth=1");
}

async validateCreateMultiThenDraft(product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    //product 1
    await this.page.fill(this.keyword_search_field,await product1_tokped.product_name); //error saas-1394
    await this.page.waitForTimeout(2000);
    //product 1 shopee
    await this.page.click(this.expand_icon+">> nth=0");
    console.log("nominal diskon = "+await product1_shopee.product_nominal_discount);
    await expect(this.page.locator(this.expanded_nominal_diskon_field)).toHaveValue(await product1_shopee.product_nominal_discount);
    await expect(this.page.locator(this.expanded_batas_transaksi_field)).toHaveValue(await product1_shopee.product_limit_transaction);
    await expect(this.page.locator(this.expanded_stok_promosi_field)).toHaveValue(await product1_shopee.product_promotion_stock);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(await product1_shopee.product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(await product1_shopee.product_stock);
    await this.page.click(this.expand_icon+">> nth=0");
    //product 1 tokped
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nominal_diskon_field)).toHaveValue(await product1_tokped.product_nominal_discount);
    await expect(this.page.locator(this.expanded_batas_transaksi_field)).toHaveValue(await product1_tokped.product_limit_transaction);
    await expect(this.page.locator(this.expanded_stok_promosi_field)).toHaveValue(await product1_tokped.product_promotion_stock);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(await product1_tokped.product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(await product1_tokped.product_stock);
    await this.page.click(this.expand_icon+">> nth=1");
    //product 2
    await this.page.fill(this.keyword_search_field,await product2_tokped.product_name); //error saas-1394
    await this.page.waitForTimeout(2000);
    //product 2 shopee
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nominal_diskon_field)).toHaveValue(await product2_shopee.product_nominal_discount);
    await expect(this.page.locator(this.expanded_batas_transaksi_field)).toHaveValue(await product2_shopee.product_limit_transaction);
    await expect(this.page.locator(this.expanded_stok_promosi_field)).toHaveValue(await product2_shopee.product_promotion_stock);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(await product2_shopee.product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(await product2_shopee.product_stock);
    await this.page.click(this.expand_icon+">> nth=0");
    //product 2 tokped
    await this.page.click(this.expand_icon+">> nth=1");
    await expect(this.page.locator(this.expanded_nominal_diskon_field)).toHaveValue(await product2_tokped.product_nominal_discount);
    await expect(this.page.locator(this.expanded_batas_transaksi_field)).toHaveValue(await product2_tokped.product_limit_transaction);
    await expect(this.page.locator(this.expanded_stok_promosi_field)).toHaveValue(await product2_tokped.product_promotion_stock);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(await product2_tokped.product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveText(await product2_tokped.product_stock);
    await this.page.click(this.expand_icon+">> nth=1");
    await this.page.fill(this.keyword_search_field,'');
}

async completeAddProductTokpedThenLanjutkan(product1,product2) {
    await this.addProductsTokped(await product1, await product2);
    await this.bulkSetDiscountPercentage(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async completeAddProductShopeeThenLanjutkan(product1,product2) {
    await this.addProductsShopee(await product1, await product2);
    await this.bulkSetDiscountNominal(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async completeAddProductMultiThenLanjutkan(product1_tokped,product1_shopee,product2_tokped,product2_shopee) {
    await this.addProductsMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.bulkSetDiscountPercentageMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.page.click(this.lanjutkan_button);
}

async validateCreateMultiThenLanjutkan(product1_tokped,product1_shopee,product2_tokped,product2_shopee) {
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product1_tokped.product_name);
    await this.page.click(this.expand_icon);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product2_shopee.product_name);
    await this.page.click(this.expand_icon);
    await this.page.click(this.expand_icon);
}

async validateCreateShopeeThenLanjutkan(product1, product2) {
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product1.product_name);
    await this.page.click(this.expand_icon);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product2.product_name);
    await this.page.click(this.expand_icon);
    await this.page.click(this.expand_icon);
}

async validateCreateTokpedThenLanjutkan() {
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product1.product_name);
    await this.page.click(this.expand_icon);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product2.product_name);
    await this.page.click(this.expand_icon);
    await this.page.click(this.expand_icon);
}

async addAndRemoveTokpedProduct(product1, product2, product3) {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokopedia product and add 3 product
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product1.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product1.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product1.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product1.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product1.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product2.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product2.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product2.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product2.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product2.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product3.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product3.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product3.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product3.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product3.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product3.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search in product list and delete the product
    await this.page.fill(this.keyword_search_field,product1.product_name);
    await this.page.click(this.expanded_hapus_icon);
    await this.page.fill(this.keyword_search_field,product2.product_name);
    await this.page.click(this.expanded_hapus_icon);
    await this.page.fill(this.keyword_search_field,product3.product_name);
    await this.page.click(this.expanded_hapus_icon);
    await this.page.waitForTimeout(2000);
    await this.page.fill(this.keyword_search_field,'');
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.empty_product_txt)).toHaveText('Belum ada produk dalam promosi');
    //add another produk
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product1.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product1.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product1.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product1.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product1.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product2.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product2.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product2.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product2.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product2.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
}

async addAndRemoveShopeeProduct(product1, product2, product3) {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search shopee product and add 3 product
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product1.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product1.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product1.product_sku = await product1.product_sku.replace("SKU:",'');
    product1.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product1.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product1.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product2.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product2.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product2.product_sku = await product2.product_sku.replace("SKU:",'');
    product2.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product2.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product2.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product3.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product3.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product3.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product3.product_sku = await product3.product_sku.replace("SKU:",'');
    product3.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product3.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product3.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search in product list and delete the product
    await this.page.fill(this.keyword_search_field,product1.product_name);
    await this.page.click(this.expanded_hapus_icon);
    await this.page.fill(this.keyword_search_field,product2.product_name);
    await this.page.click(this.expanded_hapus_icon);
    await this.page.waitForTimeout(2000);
    await this.page.fill(this.keyword_search_field,product3.product_name);
    await this.page.click(this.expanded_hapus_icon);
    await this.page.waitForTimeout(2000);
    await this.page.fill(this.keyword_search_field,'');
    await this.page.waitForTimeout(2000);
    //add another produk
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product1.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product1.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product1.product_sku = await product1.product_sku.replace("SKU:",'');
    product1.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product1.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product1.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product2.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product2.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product2.product_sku = await product2.product_sku.replace("SKU:",'');
    product2.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product2.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product2.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
}

async addAndRemoveMultiProduct(product1_tokped, product1_shopee, product2_tokped, product2_shopee, product3_tokped, product3_shopee) {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //search tokped & shopee product and add 3 product
    //first product
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product1_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //tokopedia product
    product1_tokped.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    product1_tokped.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    product1_tokped.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    product1_tokped.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    //shopee product
    product1_shopee.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    product1_shopee.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    product1_shopee.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    product1_shopee.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    //second product
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product2_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //tokopedia product
    product2_tokped.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    product2_tokped.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    product2_tokped.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    product2_tokped.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    //shopee product
    product2_shopee.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    product2_shopee.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    product2_shopee.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    product2_shopee.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    //third product
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product3_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //tokopedia product
    product3_tokped.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    product3_tokped.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    product3_tokped.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    product3_tokped.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    //shopee product
    product3_shopee.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    product3_shopee.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    product3_shopee.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    product3_shopee.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search in product list and delete the product
    await this.page.fill(this.keyword_search_field,product1_tokped.product_name);
    await this.page.click(this.expanded_hapus_icon+">> nth=1");
    await this.page.click(this.expanded_hapus_icon+">> nth=0");
    await this.page.fill(this.keyword_search_field,product2_tokped.product_name);
    await this.page.click(this.expanded_hapus_icon+">> nth=1");
    await this.page.click(this.expanded_hapus_icon+">> nth=0");
    await this.page.fill(this.keyword_search_field,product3_tokped.product_name);
    await this.page.click(this.expanded_hapus_icon+">> nth=1");
    await this.page.click(this.expanded_hapus_icon+">> nth=0");
    //add another produk
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product1_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //tokopedia product
    product1_tokped.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    product1_tokped.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    product1_tokped.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    product1_tokped.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    //shopee product
    product1_shopee.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    product1_shopee.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    product1_shopee.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    product1_shopee.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product2_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    //tokopedia product
    product2_tokped.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    product2_tokped.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    product2_tokped.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    product2_tokped.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    //shopee product
    product2_shopee.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    product2_shopee.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    product2_shopee.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    product2_shopee.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
}

//pindahin produknya ke spec
async validateAddAndRemoveProduct(product1,product2) {
    await this.page.fill(this.keyword_search_field,product1.product_name); //error saas-1394
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(await product1.product_name); //error saas-1410
    await expect(this.page.locator(this.expanded_sku_txt)).toContainText(await product1.product_sku);
    const harga1 = await product1.product_price.replace(/\D/g, "");
    const hargarange1 = this.page.locator(this.expand_harga_awal_txt+">> nth=0").textContent();
    expect(await harga1).toContain(await hargarange1.toString().replace(/\D/g, ""));
    const stok1 = this.page.locator(this.expanded_stok_txt).textContent();
    const stockRange1 = await product1.product_stock;
    expect(await stockRange1).toContain(await stok1);
    await this.page.click(this.expand_icon+">> nth=0");
    await this.page.fill(this.keyword_search_field,await product2.product_name); //error saas-1394
    await this.page.click(this.expand_icon+">> nth=0");
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(await product2.product_name); //error saas-1410
    await expect(this.page.locator(this.expanded_sku_txt)).toContainText(await product2.product_sku);
    const harga2 = await product2.product_price.replace(/\D/g, "");
    const hargarange2 = this.page.locator(this.expand_harga_awal_txt+">> nth=0").textContent();
    expect(await harga1).toContain(await hargarange1.toString().replace(/\D/g, ""));
    const stok2 = this.page.locator(this.expanded_stok_txt).textContent();
    const stockRange2 = await product2.product_stock;
    expect(await stockRange2).toContain(await stok2);
    await this.page.click(this.expand_icon+">> nth=0");
}

async validateAddAndRemoveShopeeProduct() {
    await this.page.fill(this.keyword_search_field,product3.product_name);
    await this.page.click(this.expand_icon);
    //validate produk name
    //validate produk price
    //validate stok
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field,"produk D");
    await this.page.click(this.expand_icon);
    //validate produk name
    //validate produk price
    //validate stok
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field,"produk E");
    await this.page.click(this.expand_icon);
    //validate produk name
    //validate produk price
    //validate stok
    await this.page.click(this.expand_icon);
}

async validateAddAndRemoveMultiProduct(product1_tokped,product1_shopee,product2_tokped,product2_shopee) {
    await this.page.fill(this.keyword_search_field,product1_tokped.product_name); //error saas-1394
    //shopee product 1
    await this.page.click(this.expand_icon+">> nth=0");
    //await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(await product1.product_name); //error saas-1410
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveText(await product1_shopee.product_sku);
    const hargas1 = await product1_shopee.product_price.replace("IDR ", '').replace(".",'').replace("IDR ", '').replace(".",'');
    await expect(this.page.locator(this.expand_harga_awal_txt+">> nth=0")).toHaveText(await hargas1);
    const stoks1 = this.page.locator(this.expanded_stok_txt).textContent();
    const stockRanges1 = await product1_shopee.product_stock;
    expect(await stockRanges1).toContain(await stoks1);
    await this.page.click(this.expand_icon+">> nth=0");
    //tokped product 1
    await this.page.click(this.expand_icon+">> nth=1");
    //await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(await product1.product_name); //error saas-1410
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveText(await product1_tokped.product_sku);
    const hargat1 = await product1_tokped.product_price.replace("IDR ", '').replace(".",'').replace("IDR ", '').replace(".",'');
    await expect(this.page.locator(this.expand_harga_awal_txt+">> nth=0")).toHaveText(await hargat1);
    const stokt1 = this.page.locator(this.expanded_stok_txt).textContent();
    const stockRanget1 = await product1_tokped.product_stock;
    expect(await stockRanget1).toContain(await stokt1);
    await this.page.click(this.expand_icon+">> nth=1");
    
    await this.page.fill(this.keyword_search_field,product1_tokped.product_name); //error saas-1394
    //shopee product 1
    await this.page.click(this.expand_icon+">> nth=0");
    //await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(await product1.product_name); //error saas-1410
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveText(await product2_shopee.product_sku);
    const hargas2 = await product2_shopee.product_price.replace("IDR ", '').replace(".",'').replace("IDR ", '').replace(".",'');
    await expect(this.page.locator(this.expand_harga_awal_txt+">> nth=0")).toHaveText(await hargas2);
    const stoks2 = this.page.locator(this.expanded_stok_txt).textContent();
    const stockRanges2 = await product2_shopee.product_stock;
    expect(await stockRanges2).toContain(await stoks2);
    await this.page.click(this.expand_icon+">> nth=0");
    //tokped product 1
    await this.page.click(this.expand_icon+">> nth=1");
    //await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(await product1.product_name); //error saas-1410
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveText(await product2_tokped.product_sku);
    const hargat2 = await product2_tokped.product_price.replace("IDR ", '').replace(".",'').replace("IDR ", '').replace(".",'');
    await expect(this.page.locator(this.expand_harga_awal_txt+">> nth=0")).toHaveText(await hargat2);
    const stokt2 = this.page.locator(this.expanded_stok_txt).textContent();
    const stockRanget2 = await product1_tokped.product_stock;
    expect(await stockRanget2).toContain(await stokt2);
    await this.page.click(this.expand_icon+">> nth=1");
}

async validateEmptyProductList() {
    //await expect(this.page.locator(this.header_add_product_txt)).toHaveText('Tambahkan Produk Dalam Promosi'); //error saas-721
    await expect(this.page.locator(this.empty_product_txt)).toHaveText('Belum ada produk dalam promosi');
    await expect(this.page.locator(this.total_produk_txt)).toHaveText('Total Produk');
    await expect(this.page.locator(this.total_produk_value)).toContainText('0');
    await expect(this.page.locator(this.tambah_produk_list_button)).toHaveText('Tambah Produk');
    await this.page.click(this.tambah_produk_list_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await expect(this.page.locator(this.pilih_produk_popup_produk_terpilih_txt)).toContainText('0');
    //await this.page.fill(this.pilih_produk_popup_keyword_search,'rrrrr');
    //await expect(this.page.locator(this.pilih_produk_popup_empty)).toHaveText('product not found'); //error saas-756 
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_batalkan_button);
}

async validateSingleSettingTokped(product1, product2) {
    await this.page.fill(this.keyword_search_field,product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.expanded_nominal_diskon_field,"10000");
    await this.page.fill(this.expanded_batas_transaksi_field, "5");
    product1.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    product1.product_stock = await this.page.textContent(this.expanded_stok_txt);
    product1.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    product1.product_limit_transaction = await this.page.inputValue(this.expanded_batas_transaksi_field);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field,product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.expanded_nominal_diskon_field,"10000");
    await this.page.fill(this.expanded_batas_transaksi_field, "5");
    product2.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    product2.product_stock = await this.page.textContent(this.expanded_stok_txt);
    product2.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    product2.product_limit_transaction = await this.page.inputValue(this.expanded_batas_transaksi_field);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field,'');
}

async validateSingleSettingShopee(product1, product2) {
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.expanded_nominal_diskon_field,"10000");
    await this.page.fill(this.expanded_batas_transaksi_field, "5");
    product1.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    product1.product_stock = await this.page.textContent(this.expanded_stok_txt);
    product1.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    product1.product_limit_transaction = await this.page.inputValue(this.expanded_batas_transaksi_field);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.keyword_search_field, await product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    await this.page.fill(this.expanded_nominal_diskon_field,"10000");
    await this.page.fill(this.expanded_batas_transaksi_field, "5");
    product2.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    product2.product_stock = await this.page.textContent(this.expanded_stok_txt);
    product2.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    product2.product_limit_transaction = await this.page.inputValue(this.expanded_batas_transaksi_field);
    await this.page.click(this.expand_icon);
}

async validateSingleSettingMulti(product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.page.fill(this.keyword_search_field,product1_shopee.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon+">> nth=0");
    product1_shopee.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    product1_shopee.product_stock = await this.page.textContent(this.expanded_stok_txt);
    await this.page.fill(this.expanded_nominal_diskon_field,"10000");
    await this.page.fill(this.expanded_batas_transaksi_field, "3");
    await this.page.fill(this.expanded_stok_promosi_field, "3");
    product1_shopee.product_limit_transaction = await this.page.inputValue(this.expanded_batas_transaksi_field);
    console.log("limit trans shopee 1 = "+product1_shopee.product_limit_transaction);
    product1_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    product1_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=0");
    await this.page.click(this.expand_icon+">> nth=1");
    product1_tokped.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    product1_tokped.product_stock = await this.page.textContent(this.expanded_stok_txt);
    await this.page.fill(this.expanded_nominal_diskon_field,"10000");
    await this.page.fill(this.expanded_batas_transaksi_field, "3");
    await this.page.fill(this.expanded_stok_promosi_field, "3");
    product1_tokped.product_limit_transaction = await this.page.inputValue(this.expanded_batas_transaksi_field);
    console.log("limit trans tokped 1 = "+product1_tokped.product_limit_transaction);
    product1_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    product1_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=1");
    await this.page.fill(this.keyword_search_field,product2_shopee.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon+">> nth=0");
    product2_shopee.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    product2_shopee.product_stock = await this.page.textContent(this.expanded_stok_txt);
    await this.page.fill(this.expanded_nominal_diskon_field,"10000");
    await this.page.fill(this.expanded_batas_transaksi_field, "3");
    await this.page.fill(this.expanded_stok_promosi_field, "3");
    product2_shopee.product_limit_transaction = await this.page.inputValue(this.expanded_batas_transaksi_field);
    console.log("limit trans shopee 2 = "+product2_shopee.product_limit_transaction);
    product2_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    product2_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=0");
    await this.page.click(this.expand_icon+">> nth=1");
    product2_tokped.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    product2_tokped.product_stock = await this.page.textContent(this.expanded_stok_txt);
    await this.page.fill(this.expanded_nominal_diskon_field,"10000");
    await this.page.fill(this.expanded_batas_transaksi_field, "3");
    await this.page.fill(this.expanded_batas_transaksi_field, "3");
    await this.page.fill(this.expanded_stok_promosi_field, "3");
    product2_tokped.product_limit_transaction = await this.page.inputValue(this.expanded_batas_transaksi_field);
    console.log("limit trans tokped 2 = "+product2_tokped.product_limit_transaction);
    product2_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    product2_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon+">> nth=1");
}

async validateSingleSettingNegative(product1) {
    await this.page.fill(this.keyword_search_field,await product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    //input nominal diskon with special character
    await this.page.type(this.expanded_nominal_diskon_field, '10#?000')
    await expect(this.page.locator(this.expanded_nominal_diskon_field)).toHaveValue("10000");
    await this.page.fill(this.expanded_nominal_diskon_field,'');
    //diskon nominal input letter
    await this.page.type(this.expanded_nominal_diskon_field, '10ABD000')
    await expect(this.page.locator(this.expanded_nominal_diskon_field)).toHaveValue("10000");
    await this.page.fill(this.expanded_nominal_diskon_field,'');
    //dikon nominal less than 0
    //await this.page.type(this.expanded_nominal_diskon_field, '-10000')
    //await expect(this.page.locator(this.expanded_nominal_diskon_field)).toHaveValue("10000");  //error saas-733
    //await this.page.fill(this.expanded_nominal_diskon_field,'');
    //await this.page.fill(this.expanded_nominal_diskon_field, await product1.product_price);
    //await expect(this.page.locator(this.expanded_nominal_diskon_field)).toHaveValue("");
    //stok promosi
    await this.page.type(this.expanded_stok_promosi_field, '-1');
    await expect(this.page.locator(this.expanded_stok_promosi_field)).toHaveValue("");
    await this.page.fill(this.expanded_stok_promosi_field,'');
    //await this.page.type(this.expanded_stok_promosi_field, '1A2');
    //await expect(this.page.locator(this.expanded_stok_promosi_field)).toHaveValue("12"); //error saas-729
    await this.page.fill(this.expanded_stok_promosi_field,'');
    await this.page.type(this.expanded_stok_promosi_field, '1#$2');
    //await expect(this.page.locator(this.expanded_stok_promosi_field)).toHaveValue("12");//error saas-729
    await this.page.fill(this.expanded_stok_promosi_field,'');
    //await this.page.fill(this.expanded_stok_promosi_field, product1.product_stock);
    //await expect(this.page.locator(this.expanded_stok_promosi_field)).toHaveValue("12");
    //batas transaksi
    await this.page.type(this.expanded_batas_transaksi_field, '-1');
    //await expect(this.page.locator(this.expanded_batas_transaksi_field)).toHaveValue(""); //error saas-731
    await this.page.fill(this.expanded_batas_transaksi_field,'');
    await this.page.type(this.expanded_batas_transaksi_field, '1A2');
    await expect(this.page.locator(this.expanded_batas_transaksi_field)).toHaveValue("12");
    await this.page.fill(this.expanded_batas_transaksi_field,'');
    await this.page.type(this.expanded_batas_transaksi_field, '1#$2');
    await expect(this.page.locator(this.expanded_batas_transaksi_field)).toHaveValue("12");
    await this.page.fill(this.expanded_batas_transaksi_field,'');
    //await this.page.fill(this.expanded_stok_promosi_field, product1.product_stock);
    //get_batas_transaksi_value = await this.page.inputValue(this.expanded_batas_transaksi_field); //error saas-731
    await expect(this.page.locator(this.expanded_batas_transaksi_field)).toHaveValue("");
    await this.page.click(this.expand_icon);
}

async validateSingleSettingMultiNegative(product1_tokped,product1_shopee) {
    await this.page.fill(this.keyword_search_field,await product1_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    //input nominal diskon with special character
    await this.page.type(this.expanded_nominal_diskon_field+">> nth=0", '10#?000');
    await expect(this.page.locator(this.expanded_nominal_diskon_field+">> nth=0")).toHaveValue("10000");
    await this.page.fill(this.expanded_nominal_diskon_field,'');
    //diskon nominal input letter
    await this.page.type(this.expanded_nominal_diskon_field+">> nth=0", '10ABD000')
    await expect(this.page.locator(this.expanded_nominal_diskon_field+">> nth=0")).toHaveValue("10000");
    await this.page.fill(this.expanded_nominal_diskon_field,'');
    //dikon nominal less than 0
    //await this.page.type(this.expanded_nominal_diskon_field+">> nth=0", '-10000')
    //await expect(this.page.locator(this.expanded_nominal_diskon_field+">> nth=0")).toHaveValue("10000");  //error saas-733
    //await this.page.fill(this.expanded_nominal_diskon_field,'');
    //await this.page.fill(this.expanded_nominal_diskon_field+">> nth=0", await product1.product_price);
    //get_nominal_diskon_value = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=0");
    //expect(get_nominal_diskon_value).toHaveText('');
    //stok promosi
    await this.page.type(this.expanded_stok_promosi_field+">> nth=0", '-1');
    await expect(this.page.locator(this.expanded_stok_promosi_field+">> nth=0")).toHaveValue("");
    await this.page.fill(this.expanded_stok_promosi_field,'');
    await this.page.type(this.expanded_stok_promosi_field+">> nth=0", '1A2');
    //await expect(this.page.locator(this.expanded_stok_promosi_field+">> nth=0")).toHaveValue("12"); //error saas-729
    await this.page.fill(this.expanded_stok_promosi_field,'');
    await this.page.type(this.expanded_stok_promosi_field+">> nth=0", '1#$2');
    //await expect(this.page.locator(this.expanded_stok_promosi_field+">> nth=0")).toHaveValue("12"); //error saas-729
    await this.page.fill(this.expanded_stok_promosi_field,'');
    //await this.page.fill(this.expanded_stok_promosi_field+">> nth=0", await product1.product_stock); //error saas-729
    //await expect(this.page.locator(this.expanded_stok_promosi_field+">> nth=0")).toHaveValue("1");
    //await this.page.fill(this.expanded_stok_promosi_field,'');
    //batas transaksi
    await this.page.type(this.expanded_batas_transaksi_field+">> nth=0", '-1');
    //await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=0")).toHaveValue(""); //error saas-731
    await this.page.fill(this.expanded_batas_transaksi_field,'');
    await this.page.type(this.expanded_batas_transaksi_field+">> nth=0", '1A2');
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=0")).toHaveValue("12");
    await this.page.fill(this.expanded_batas_transaksi_field,'');
    await this.page.type(this.expanded_batas_transaksi_field+">> nth=0", '1#$2');
    await expect(this.page.locator(this.expanded_batas_transaksi_field+">> nth=0")).toHaveValue("12");
    await this.page.fill(this.expanded_batas_transaksi_field,'');
    //await this.page.fill(this.expanded_stok_promosi_field+">> nth=0", await product1.product_stock);
    //get_batas_transaksi_value = await this.page.inputValue(this.expanded_batas_transaksi_field+">> nth=0"); //error saas-731
    //expect(get_batas_transaksi_value).toHaveText('');
    await this.page.click(this.expand_icon);
}

async addProductBasicInfoProgressBar() {
    await this.page.click(this.isi_informasi_promosi_progress_txt);
}

async addProductPreviewProgressbar() {
    await this.page.click(this.pratinjau_progress_txt);
}

async addProductTokopediaDiscountNominal(product1, product2) {
    await this.addProductsTokped(await product1, await product2);
    await this.bulkSetDiscountNominal(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async addProductTokopediaDiscountPercentage(product1, product2) {
    await this.addProductsTokped(await product1, await product2);
    await this.bulkSetDiscountPercentage(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async addProductShopeeDiscountNominal(product1,product2) {
    await this.addProductsShopee(await product1, await product2);
    await this.bulkSetDiscountNominal(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async addProductShopeeDiscountPercentage(product1,product2) {
    await this.addProductsShopee(await product1, await product2);
    await this.bulkSetDiscountPercentage(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async addProductShopeeDiscountPercentageVariant(product1, product2, product3, varian1_product1, varian1_product2, varian1_product3, varian2_product3) {
    await this.addMoreShopee(await product1, await product2, await product3, await varian1_product1, await varian1_product2, await varian1_product3, await varian2_product3);
    await this.page.click(this.lanjutkan_button);
}

async addProductMultiDiscountNominal(product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.addProductsMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.bulkSetDiscountNominalMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.page.click(this.lanjutkan_button);
}

async addProductMultiDiscountPercentage(product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.addProductsMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.bulkSetDiscountPercentageMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.page.click(this.lanjutkan_button);
}

async addProductTokpedSingleSetting(product1,product2) {
    await this.addProductsTokped(await product1, await product2);
    await this.validateSingleSettingTokped(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async addProductShopeeSingleSetting(product1,product2) {
    await this.addProductsShopee(await product1, await product2);
    await this.validateSingleSettingShopee(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async addProductMultiSingleSetting(product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.addProductsMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.validateSingleSettingMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.page.click(this.lanjutkan_button);
}

async addProductAddAndRemoveTokpedComplete(product1,product2,product3) {
    await this.addAndRemoveTokpedProduct(await product1, await product2, await product3);
    await this.bulkSetDiscountNominal(await product1, await product2, await product3);
    await this.page.click(this.lanjutkan_button);
}

async addProductAddAndRemoveShopeeComplete(product1, product2, product3) {
    await this.addAndRemoveShopeeProduct(await product1, await product2, await product3);
    await this.bulkSetDiscountNominal(await product1, await product2, await product3);
    await this.page.click(this.lanjutkan_button);
}

async addProductAddAndRemoveMultiComplete (product1_tokped, product1_shopee, product2_tokped, product2_shopee, product3_tokped, product3_shopee) {
    await this.addAndRemoveMultiProduct(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee, await product3_tokped, await product3_shopee);
    await this.bulkSetDiscountNominalMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee, await product3_tokped, await product3_shopee);
    await this.page.click(this.lanjutkan_button);
}

async addProductTokpedBulkSettingNominalNoLimit(product1, product2) {
    await this.addProductsTokped(await product1, await product2);
    await this.bulkSetDiscountNominalNoLimit(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async addProductShopeeBulkSettingNominalNoLimit(product1,product2) {
    await this.addProductsShopee(await product1, await product2);
    await this.bulkSetDiscountNominalNoLimit(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async addProductMultiBulkSettingNominalNoLimit(product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.addProductsMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.bulkSetDiscountNominalNoLimitMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.page.click(this.lanjutkan_button);
}

async addProductTokpedBulkSettingPercentageNoLimit(product1, product2) {
    await this.addProductsTokped(await product1, await product2);
    await this.bulkSetDiscountPercentageNoLimit(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async addProductShopeeBulkSettingPercentageNoLimit(product1,product2) {
    await this.addProductsShopee(await product1, await product2);
    await this.bulkSetDiscountPercentageNoLimit(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async addProductMultiBulkSettingPercentageNoLimit(product1_tokped, product1_shopee, product2_tokped,product2_shopee) {
    await this.addProductsMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.bulkSetDiscountPercentageNoLimitMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.page.click(this.lanjutkan_button);
}

async addProductTokpedBulkChangeBySingle(product1,product2) {
    await this.addProductsTokped(await product1, await product2);
    await this.bulkSetDiscountPercentage(await product1, await product2);
    await this.validateSingleSettingTokped(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async addProductShopeeBulkChangeBySingle(product1,product2) {
    await this.addProductsShopee(await product1, await product2);
    await this.bulkSetDiscountPercentage(await product1, await product2);
    await this.validateSingleSettingShopee(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async addProductMultiBulkChangeBySingle(product1_tokped,product1_shopee,product2_tokped,product2_shopee) {
    await this.addProductsMulti(await product1_tokped,await product1_shopee,await product2_tokped,await product2_shopee);
    await this.bulkSetDiscountPercentageMulti(await product1_tokped,await product1_shopee,await product2_tokped,await product2_shopee);
    await this.validateSingleSettingMulti(await product1_tokped,await product1_shopee,await product2_tokped,await product2_shopee);
    await this.page.click(this.lanjutkan_button);
}

async addProductTokpedSingleSettingChangeByBulk(product1,product2) {
    await this.addProductsTokped(await product1, await product2);
    await this.validateSingleSettingTokped(await product1, await product2);
    await this.bulkSetDiscountPercentage(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async addProductShopeeSingleSettingChangeByBulk(product1,product2) {
    await this.addProductsShopee(await product1, await product2);
    await this.validateSingleSettingShopee(await product1, await product2);
    await this.bulkSetDiscountPercentage(await product1, await product2);
    await this.page.click(this.lanjutkan_button);
}

async addProductMultiSingleSettingChangeByBulk(product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.addProductsMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.validateSingleSettingMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.bulkSetDiscountPercentage(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
    await this.page.click(this.lanjutkan_button);
}

async validatePopUpAddProduct() {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.click(this.pilih_produk_popup_batalkan_button);
    //await expect(this.page.locator(this.header_add_product_txt)).toHaveText('Buat Diskon Baru'); //error saas-721
    await this.page.click(this.tambah_produk_button);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist+">> nth=0");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist+">> nth=1");
    await expect(this.page.locator(this.pilih_produk_popup_produk_terpilih_txt)).toHaveText('2 Produk terpilih');
    //await this.page.fill(this.pilih_produk_popup_keyword_search,"rrrrrr");
    //await expect(this.page.locator(this.pilih_produk_popup_expand_nama_produk)).toHaveText('Produk tidak ditemukan'); //error saas-756
    await this.page.click(this.pilih_produk_popup_batalkan_button);
    await this.page.click(this.tambah_produk_button);
    //await this.page.fill(this.keyword_search_field,"rrrrrr");
    //await expect(this.page.locator(this.pilih_produk_popup_expand_nama_produk)).toHaveText('Produk tidak ditemukan'); //error saas-755
}

async addProductAndVerifyListTokped(product1,product2,product3) {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //add 1st product
    await this.page.fill(this.pilih_produk_popup_keyword_search, await product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product1.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product1.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product1.product_sku = await product1.product_sku.replace("SKU:",'');
    product1.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product1.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product1.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search on list
    await this.page.fill(this.keyword_search_field,product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product1.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(product1.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toContainText(product1.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(product1.product_price);
    const stok1 = this.page.locator(this.expanded_stok_txt).textContent();
    const stockRange1 = await product1.product_stock;
    expect(await stockRange1).toContain(await stok1);
    await this.page.click(this.expand_icon);
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search,product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product2.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product2.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product2.product_sku = await product2.product_sku.replace("SKU:",'');
    product2.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product2.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product2.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search on list
    await this.page.fill(this.keyword_search_field,product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product2.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(product2.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toContainText(product2.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(product2.product_price);
    const stok2 = this.page.locator(this.expanded_stok_txt).textContent();
    const stockRange2 = await product2.product_stock;
    expect(await stockRange2).toContain(await stok2);
    await this.page.click(this.expand_icon);
    //add 3nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search,product3.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product3.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product3.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product3.product_sku = await product3.product_sku.replace("SKU:",'');
    product3.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product3.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product3.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search on list
    await this.page.fill(this.keyword_search_field,product3.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product3.product_price = await this.page.textContent(this.expanded_harga_awal_txt);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(product3.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toContainText(product3.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveText(product3.product_price);
    const stok3 = this.page.locator(this.expanded_stok_txt).textContent();
    const stockRange3 = await product3.product_stock;
    expect(await stockRange3).toContain(await stok3);
    await this.page.click(this.expand_icon);
}

async addProductAndVerifyListShopee(product1,product2,product3) {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //add 1st product
    await this.page.fill(this.pilih_produk_popup_keyword_search, await product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product1.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product1.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product1.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product1.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product1.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search on list
    await this.page.fill(this.keyword_search_field,product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(product1.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(product1.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(product1.product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(product1.product_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(product1.total_variant);
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search,product2);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product2.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product2.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product2.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product2.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product2.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search on list
    await this.page.fill(this.keyword_search_field,product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(product2.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(product2.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(product2.product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(product2.product_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(product2.total_variant);
    //add 3nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search,product3);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product3.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk);
    product3.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku);
    product3.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk);
    product3.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok);
    product3.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search on list
    await this.page.fill(this.keyword_search_field,product3.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveValue(product3.product_name);
    await expect(this.page.locator(this.expanded_sku_txt)).toHaveValue(product3.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt)).toHaveValue(product3.product_price);
    await expect(this.page.locator(this.expanded_stok_txt)).toHaveValue(product3.product_stock);
    await expect(this.page.locator(this.expand_varian_txt)).toHaveValue(product3.product_variant);
}

async addProductAndVerifyListMulti(product1_tokped, product1_shopee, product2_tokped, product2_shopee, product3_tokped, product3_shopee) {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //add 1st product
    await this.page.fill(this.pilih_produk_popup_keyword_search, await product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product1_tokped.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    product1_tokped.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    product1_tokped.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    product1_tokped.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    product1_tokped.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=0");
    product1_shopee.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    product1_shopee.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    product1_shopee.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    product1_shopee.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    product1_shopee.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search on list
    await this.page.fill(this.keyword_search_field,product1_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(product1_tokped.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(product1_tokped.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(product1_tokped.product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(product1_tokped.product_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=0")).toHaveValue(product1_tokped.total_variant);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(product1_shopee.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(product1_shopee.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(product1_shopee.product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(product1_shopee.product_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=1")).toHaveValue(product1_shopee.total_variant);
    //add 2nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search,await product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product2_tokped.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    product2_tokped.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    product2_tokped.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    product2_tokped.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    product2_tokped.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=0");
    product2_shopee.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    product2_shopee.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    product2_shopee.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    product2_shopee.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    product2_shopee.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search on list
    await this.page.fill(this.keyword_search_field,product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(product2_tokped.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(product2_tokped.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(product2_tokped.product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(product2_tokped.product_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=0")).toHaveValue(product2_tokped.total_variant);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(product2_shopee.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(product2_shopee.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(product2_shopee.product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(product2_shopee.product_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=1")).toHaveValue(product2_shopee.total_variant);
    //add 3nd product
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    await this.page.fill(this.pilih_produk_popup_keyword_search,product3);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_expand_nama_produk);
    product3_tokped.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=0");
    product3_tokped.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=0");
    product3_tokped.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=0");
    product3_tokped.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=0");
    product3_tokped.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=0");
    product3_shopee.product_name = await this.page.textContent(this.pilih_produk_popup_expanded_nama_produk+">> nth=1");
    product3_shopee.product_sku = await this.page.textContent(this.pilih_produk_popup_expanded_sku+">> nth=1");
    product3_shopee.product_price = await this.page.textContent(this.pilih_produk_popup_expanded_harga_produk+">> nth=1");
    product3_shopee.product_stock = await this.page.textContent(this.pilih_produk_popup_expanded_jumlah_stok+">> nth=1");
    product3_shopee.product_variant = await this.page.textContent(this.pilih_produk_popup_expanded_varian+">> nth=1");
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //search on list
    await this.page.fill(this.keyword_search_field,product3.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=0")).toHaveValue(product3_tokped.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=0")).toHaveValue(product3_tokped.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=0")).toHaveValue(product3_tokped.product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=0")).toHaveValue(product3_tokped.product_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=0")).toHaveValue(product3_tokped.total_variant);
    await expect(this.page.locator(this.expanded_nama_produk_txt+">> nth=1")).toHaveValue(product3_shopee.product_name);
    await expect(this.page.locator(this.expanded_sku_txt+">> nth=1")).toHaveValue(product3_shopee.product_sku);
    await expect(this.page.locator(this.expanded_harga_awal_txt+">> nth=1")).toHaveValue(product3_shopee.product_price);
    await expect(this.page.locator(this.expanded_stok_txt+">> nth=1")).toHaveValue(product3_shopee.product_stock);
    await expect(this.page.locator(this.expand_varian_txt+">> nth=1")).toHaveValue(product3_shopee.total_variant);
}

async addProductsTokpedComplete1(product1,product2,product3) {
    await this.addProductAndVerifyListTokped(await product1, await product2, await product3);
    //bulk setting for all product
    await this.page.fill(this.keyword_search_field, ""); 
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product1.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product2.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke3
    await this.page.fill(this.keyword_search_field, product3.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product3.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product3.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
}

async addProductsTokpedComplete2Failed(product1,product2,product3) {
    await this.addProductAndVerifyListTokped(await product1, await product2, await product3);
    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product1.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product2.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke3
    await this.page.fill(this.keyword_search_field, product3.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product3.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product3.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //click lanjutkan
    await this.page.click(this.lanjutkan_button);
}

async addProductsTokpedComplete2Partial(product1,product2) {
    await this.addProductAndVerifyListTokped(await product1, await product2);
    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product1.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product2.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //click draft
    await this.page.click(this.lanjutkan_button);
}

async addProductsShopeeComplete1(product1,product2,product3) {
    await this.addProductAndVerifyListShopee(await product1, await product2, await product3)
    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product1.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product2.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke3
    await this.page.fill(this.keyword_search_field, product3.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product3.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product3.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //click draft
    await this.page.click(this.keluar_simpan_draft_button);
}

async addProductsShopeeComplete2Failed(product1, product2, product3) {
    await this.addProductAndVerifyListShopee(await product1, await product2, await product3);
    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product1.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product2.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke3
    await this.page.fill(this.keyword_search_field, product3.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product3.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product3.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //click lanjutkan
    //click lanjutkan
    await this.page.click(this.lanjutkan_button);
}

async addProductsShopeeComplete2Partial(product1, product2) {
    await this.addProductAndVerifyListShopee(await product1, await product2);
    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product1.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product1.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, product2.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product2.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field);
    product2.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field);
    await this.page.click(this.expand_icon);
    //click draft
    await this.page.click(this.lanjutkan_button);
}

async addProductsMultiComplete1(product1_tokped, product1_shopee, product2_tokped, product2_shopee, product3_tokped, product3_shopee) {
    await this.addProductAndVerifyListMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee, await product3_tokped, await product3_shopee);
    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, product1_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product1_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=0");
    product1_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=0");
    product1_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=1");
    product1_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=1");
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, product2_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product2_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=0");
    product2_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=0");
    product2_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=1");
    product2_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=1");
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke3
    await this.page.fill(this.keyword_search_field, product3_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product3_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=0");
    product3_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=0");
    product3_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=1");
    product3_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=1");
    await this.page.click(this.expand_icon);
    //click draft
    await this.page.click(this.keluar_simpan_draft_button);
}

async addProductsMultiComplete2Failed(product1_tokped, product1_shopee, product2_tokped, product2_shopee, product3_tokped, product3_shopee) {
    await this.addProductAndVerifyListMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee, await product3_tokped, await product3_shopee);
    //bulk setting for all product
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveValue("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"10000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, product1_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product1_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=0");
    product1_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=0");
    product1_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=1");
    product1_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=1");
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, product2_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product2_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=0");
    product2_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=0");
    product2_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=1");
    product2_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=1");
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke3
    await this.page.fill(this.keyword_search_field, product3_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product3_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=0");
    product3_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=0");
    product3_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=1");
    product3_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=1");
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke1
    await this.page.fill(this.keyword_search_field, product1_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product1_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=0");
    product1_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=0");
    product1_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=1");
    product1_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=1");
    await this.page.click(this.expand_icon);
    //search di list untuk get data produk ke2
    await this.page.fill(this.keyword_search_field, product2_tokped.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.expand_icon);
    product2_tokped.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=0");
    product2_tokped.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=0");
    product2_shopee.product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth=1");
    product2_shopee.product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth=1");
    await this.page.click(this.expand_icon);
    //click lanjutkan
    await this.page.click(this.lanjutkan_button);
}

async addProductsMultiComplete2Partial(product1_tokped, product1_shopee, product2_tokped, product2_shopee) {
    await this.addProductAndVerifyListMulti(await product1_tokped, await product1_shopee, await product2_tokped, await product2_shopee);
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
    await this.page.click(this.draft_confirmation_back_to_promotion);
}

async addProductClickLanjutkan() {
    await this.page.click(this.lanjutkan_button);
}

async addProductsMultiVariant(product1, product2) {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //add 1st product
    await this.page.fill(this.pilih_produk_popup_keyword_search, await product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"500");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    await this.page.click(this.expand_icon+">> nth=0");
    await this.getProductVarian(await product1.product_variant_list);
    await this.page.click(this.expand_icon+">> nth=0");
    await this.page.click(this.expand_icon+">> nth=1");
    await this.getProductVarian(await product2.product_variant_list);
    await this.page.click(this.expand_icon+">> nth=1");
}

async addProductsVariant(product1) {
    await this.page.click(this.tambah_produk_button);
    await expect(this.page.locator(this.pilih_produk_popup_header)).toHaveText('Pilih Produk');
    //add 1st product
    await this.page.fill(this.pilih_produk_popup_keyword_search, await product1.product_name);
    await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_produk_popup_pilih_produk_checklist);
    await this.page.click(this.pilih_produk_popup_pilih_produk_button);
    //await this.page.fill(this.keyword_search_field, await product1.product_name);
    //await this.page.waitForTimeout(3000);
    await this.page.click(this.pilih_semua_checklist);
    await this.page.click(this.update_sekaligus_button);
    await expect(this.page.locator(this.update_sekaligus_popup_header)).toHaveText("Update Sekaligus");
    await this.page.click(this.update_sekaligus_popup_nominal_diskon_radio_button);
    await this.page.fill(this.update_sekaligus_popup_nominal_diskon_field,"5000");
    await this.page.fill(this.update_sekaligus_popup_stok_promosi_field, "3");
    await this.page.fill(this.update_sekaligus_popup_batas_transaksi_field, "3");
    await this.page.click(this.update_sekaligus_popup_terapkan_button);
    await this.page.click(this.expand_icon);
    //await this.setProductVarian(await product1.product_variant_list);
    await this.getProductVarian(await product1.product_variant_list);
}

async validateDuplicateProductNotAvailable(...product){
    // validate snackbar product not available
    await expect(this.page.locator(this.lanjutkan_button)).toBeDisabled();
    // validate product is disabled
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field, product[x].product_name);
        await this.page.waitForTimeout(1000);
        await this.page.click(this.expand_icon);
        await expect(this.page.locator(this.expanded_nama_produk_txt)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.expanded_sku_txt)).toContainText(await product[x].product_sku);
        //await expect(this.page.locator(this.expanded_nominal_diskon_field)).toBeDisabled(); //it still defect
        //await expect(this.page.locator(this.expanded_batas_transaksi_field)).toBeDisabled();
        //await expect(this.page.locator(this.expanded_stok_promosi_field)).toBeDisabled();
        await this.page.click(this.expand_icon);
        await this.page.fill(this.keyword_search_field, '');
    }
}

async deactiveVariantAndValidate(product1){
    //await this.page.click(this.expanded_status_radio_button+">> nth=3");
    //await this.page.click(this.expanded_status_radio_button+">> nth=2");
    await this.getProductVarian(await product1.product_variant_list);
    await this.page.click(this.lanjutkan_button);
}

async deleteVariantAndValidate(product1){
    await this.page.click(this.expanded_hapus_icon+">> nth=3");
    await this.page.click(this.expanded_hapus_icon+">> nth=2");
    await this.getProductVarian(await product1.product_variant_list);
    await this.page.click(this.lanjutkan_button);
}

async getProductVarian(varian_product){
    const product_varian_names = []
    // get urutan di display asli
    await this.page.locator(this.expanded_nama_produk_txt).first().waitFor();
    const varianNumbers = await this.page.locator(this.expanded_nama_produk_txt).count();
    for (let i = 0; i < varianNumbers; i++)  {
        product_varian_names.push(await this.page.locator(this.expanded_nama_produk_txt).nth(i).textContent());
    }
    for (let x = 0; x < varian_product.length; x++)  {
        varian_product[x].product_name = await this.page.textContent(this.expanded_nama_produk_txt+">> nth="+x);
        console.log("variant name = "+ varian_product[x].product_name);
        varian_product[x].product_sku = await this.page.textContent(this.expanded_sku_txt+">> nth="+x);
        varian_product[x].product_stock = await this.page.textContent(this.expanded_stok_txt+">> nth="+x);
        varian_product[x].product_price = await this.page.textContent(this.expanded_harga_awal_txt+">> nth="+x);
        varian_product[x].product_nominal_discount = await this.page.inputValue(this.expanded_nominal_diskon_field+">> nth="+x);
        varian_product[x].product_promotion_stock = await this.page.inputValue(this.expanded_stok_promosi_field+">> nth="+x);
        varian_product[x].product_limit_transaction = await this.page.inputValue(this.expanded_batas_transaksi_field+">> nth="+x);
        //varian_product[x].product_status = await this.page.inputValue(this.expanded_status_radio_button+">> nth="+index);
    }
}
async setProductVarian(...varian_product){
    const product_varian_names = []
    await this.page.locator(this.expanded_nama_produk_txt).first().waitFor();
    const varianNumbers = await this.page.locator(this.expanded_nama_produk_txt).count();
    for (let i = 0; i < varianNumbers; i++)  {
        product_varian_names.push(await this.page.locator(this.expanded_nama_produk_txt).nth(i).textContent());
    }
    for (let x = 0; x < varian_product.length; x++)  {
        let index =  product_varian_names.indexOf(varian_product[x].promotion_name);
        await this.page.type(this.expanded_nominal_diskon_field+">> nth="+index, varian_product[x].product_nominal_discount);
        await this.page.type(this.expanded_stok_promosi_field+">> nth="+index, varian_product[x].product_promotion_stock);
        await this.page.type(this.expanded_batas_transaksi_field+">> nth="+index, varian_product[x].product_limit_transaction);
    }
}

async deleteAllProductInList(){
    await this.page.locator(this.pilih_semua_checklist).click();
    await this.page.locator(this.pilih_semua_checklist).click();
}

// - Duplicated Cases - //
async changeDuplicatedPrefilledDiscountProductsValue(products1,products2) {
    await this.page.waitForTimeout(3000);
    // change duplicated product list
    await this.deleteAllProductInList();
    await this.completeAddProductTokpedThenLanjutkan(products1,products2);
}

async verifyDuplicatedPrefilledDiscountProductsIsEmpty() {
    await this.page.waitForTimeout(3000);
    // validate snackbar notif info product unavailable
    await this.validateNotificationInfoProductUnavailable();
    await this.validateEmptyProductList();
}

async getProductNameInList(){
    let product_names = [];
    let productNumbers = await this.page.locator('this.product_nama_txt').count();
    // get product name in list
    for (let i = 0; i < productNumbers; i++)  {
        product_names.push(await this.page.locator('this.product_nama_txt').nth(i).textContent());
    }
    return product_names
}

async getProductVarianNameInList(){
    let product_varian_names = [];
    // get product varian name in list
    let productVarianNumbers = await this.page.locator(this.product_varian_nama_txt).count();
    for (let i = 0; i < productVarianNumbers; i++)  {
        product_varian_names.push(await this.page.locator(this.product_varian_nama_txt).nth(i).textContent());
    }
    return product_varian_names
}

async expandAllProductWithVarian(){
    // expand product with varian in list
    //await this.page.locator(this.product_varian_expand).first().waitFor();
    await this.page.locator(this.expand_varian_txt).first().waitFor();
    let productWithVarian = await this.page.locator(this.expand_varian_txt).count();
    for (let i = 0; i < productWithVarian; i++)  {
        await this.page.click(this.expand_varian_txt);
    }
}

async verifyDuplicatedPrefilledDiscountProducts(...products) {
    // get product name in list
    let product_names = await this.getProductNameInList();
    // expand product with varian in list
    await this.expandAllProductWithVarian();
    // get product varian name in list
    let product_varian_names = await this.getProductNameInList();
    // verify products
    for (let x = 0; x < products.length; x++)  {
        let index = product_names.indexOf(await products[x].promotion_name);
        let total_varian = await products[x].product_variant;
        if (total_varian == 0) {
            // verify product without varian
            await expect(this.page.locator('this.product_nama_txt').nth(index).textContent()).toContainText(await products[x].product_name);
            await expect(this.page.locator('this.product_sku_id_txt').nth(index).textContent()).toContainText(await products[x].product_sku);
            await expect(this.page.locator('this.product_harga_awal_txt').nth(index).textContent()).toContainText(await products[x].product_price);
            await expect(this.page.locator('this.product_stok_sku_txt').nth(index).textContent()).toContainText(await products[x].product_stock);
            await expect(this.page.locator('this.product_nominal_diskon_txt').nth(index).textContent()).toContainText(await products[x].product_nominal_discount);
            await expect(this.page.locator('this.product_stok_promosi_txt').nth(index).textContent()).toContainText(await products[x].product_promotion_stock);
            await expect(this.page.locator('this.product_batas_transaksi_txt').nth(index).textContent()).toContainText(await products[x].product_limit_transaction);
            await expect(this.page.locator('this.product_status_toggle').nth(index).textContent()).toContainText(await products[x].product_status);
        }
        else {
            // verify product
            await expect(this.page.locator('this.product_nama_txt').nth(index).textContent()).toContainText(await products[x].product_name);
            await expect(this.page.locator('this.product_sku_id_txt').nth(index).textContent()).toContainText(await products[x].product_sku);
            await expect(this.page.locator('this.product_harga_awal_txt').nth(index).textContent()).toContainText(await products[x].product_price);
            await expect(this.page.locator('this.product_stok_sku_txt').nth(index).textContent()).toContainText(await products[x].product_stock);
            await expect(this.page.locator('this.product_jumlah_varian_txt').nth(index).textContent()).toContainText('0/'+total_varian+' varian terpilih');
            // verify products variant
            for (let i = 0; i < total_varian; i++)  {
                let indexVar = product_varian_names.indexOf(await products[x].product_variant_list[i].product_name);
                // verify product with varian
                await expect(this.page.locator('this.product_varian_nama_txt').nth(indexVar).textContent()).toContainText(await products[x].product_variant_list[i].product_name);
                await expect(this.page.locator('this.product_varian_sku_id_txt').nth(indexVar).textContent()).toContainText(await products[x].product_variant_list[i].product_sku);
                await expect(this.page.locator('this.product_varian_harga_awal_txt').nth(indexVar).textContent()).toContainText(await products[x].product_variant_list[i].product_price);
                await expect(this.page.locator('this.product_varian_stok_sku_txt').nth(indexVar).textContent()).toContainText(await products[x].product_variant_list[i].product_stock);
                await expect(this.page.locator('this.product_varian_nominal_diskon_txt').nth(indexVar).textContent()).toContainText(await products[x].product_variant_list[i].product_nominal_discount);
                await expect(this.page.locator('this.product_varian_stok_promosi_txt').nth(indexVar).textContent()).toContainText(await products[x].product_variant_list[i].product_promotion_stock);
                await expect(this.page.locator('this.product_varian_batas_transaksi_txt').nth(indexVar).textContent()).toContainText(await products[x].product_variant_list[i].product_limit_transaction);
                await expect(this.page.locator('this.product_varian_status_toggle').nth(indexVar).textContent()).toContainText(await products[x].product_variant_list[i].product_status);
            }
        }
    }
}

async searchProductForDicount(product) {
    // Assert header
    await expect(this.page.locator(this.header_tambahkan_produk_dalam_promosi_txt)).toHaveText('Buat Diskon Baru');
    // Add product
    await expect(this.page.locator(this.tambah_produk_button)).toBeEnabled();
    await this.page.click(this.tambah_produk_button);
    // Search product
    await this.page.waitForSelector(this.pilih_produk_popup_keyword_search,{timeout:10000});
    await this.page.fill(this.pilih_produk_popup_keyword_search, product);
}

async validateProductDiscountFromPrimaryAccountShown(primary_product) {
    // Search product
    await this.searchProductForDicount(primary_product);
    // Assert product shown on discount product list
    await expect(this.page.locator(`//div[@class='ml-2 w-[180px] lg:w-auto']//span[text()='${primary_product}']`)).toBeVisible();
}

async validateProductDiscountFromNotPrimaryAccountWillNotShown(secondary_product) {
    // Search product
    await this.searchProductForDicount(secondary_product);
    // Assert product not shown on discount product list
    await expect(this.page.locator(`//div[@class='ml-2 w-[180px] lg:w-auto']//span[text()='${secondary_product}']`)).not.toBeVisible();
}

}

module.exports = {DiscountAddProductPage};