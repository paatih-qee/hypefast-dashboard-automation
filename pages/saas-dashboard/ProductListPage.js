const { expect } = require("@playwright/test");
const { getValueFromSort }  = require('../../helper/sort');

class ProductListPage {

    // Declare these private variables for Marketplaces Product Total Variant
    #marketplaceTotalVariant; #shopeeTotalVariant; #tokopediaTotalVariant; #tiktokTotalVariant;

    constructor(page) {
    this.page = page;
    // page title
    this.product_list_title = '[data-testid="product-list__text__title"]';
    this.product_list_subtitle = '[data-testid="product-list__text__subtitle"]';
    this.add_new_product = '[data-testid="product-list__button__add-product"]';
    this.add_manual_product_radio_button = '[data-testid="add-product-modal__radio-button-tambah-manual"]'
    this.create_button_add_product_popup = '[data-testid="add-product-modal__button__submit"]'
    
    // filter product list section
    this.toko_online_dropdown = '[data-testid="product-list__dropdown__online-shop"]';
    this.toko_online_semua_dropdown_list = '[data-testid="product-list__dropdownlist__all-online-shop"]';
    this.toko_online_shopee_dropdown_list = '[data-testid="product-list__dropdownlist__shopee-online-shop"]';
    this.toko_online_tokopedia_dropdown_list = '[data-testid="product-list__dropdownlist__tokopedia-online-shop"]';
    this.toko_online_tiktok_dropdown_list = '[data-testid="product-list__dropdownlist__tiktok-online-shop"]';
    this.toko_online_melaka_market_dropdown_list = '[data-testid="product-list__dropdownlist__melaka_market-online-shop"]';
    this.jumlah_stok_minimal_field = '[data-testid="create-discount-basic-info__field__minimum-stock"]';
    this.jumlah_stok_minimal_field_error_text = '[data-testid="create-discount-basic-info__field__minimum-stock__error"]';
    this.jumlah_stok_maksimal_field = '[data-testid="create-discount-basic-info__field__maximal-stock"]';
    this.jumlah_stok_maksimal_field_error_text = '[data-testid="create-discount-basic-info__field__maximal-stock__error"]';
    this.atur_ulang_filter_base_button = '[data-testid="product-list__button__reset-filter"]';
    this.terapkan_button = '[data-testid="product-list__button__apply"]';
    // product list section
    this.total_product_label = '[data-testid="product-list__text__total-product-label"]';
    this.total_product_value = '[data-testid="product-list__text__total-product-value"]';
    this.total_product_tooltip = '[data-testid="product-list__text__total-product__tooltip"]';
    this.total_product_tooltip_message = '[data-testid="product-list__text__total-product__tooltip__message"]';
    this.toko_online_tersinkronisasi_text = '[data-testid="product-list__text__online-shop-syncronized"]';
    this.toko_online_shopee_icon = '[data-testid="product-list__icon__shopee"]';
    this.toko_online_tokopedia_icon = '[data-testid="product-list__icon__tokopedia"]';
    this.toko_online_tiktok_icon = '[data-testid="product-list__icon__tiktok"]';
    this.terakir_sinkronisasi_date = '[data-testid="product-list__text__last-sync-date"]';
    this.update_sync_product_data_link = '[data-testid="product-list__button__update-sync-product-data"]';
    this.searchbox_field = '[data-testid="product-list__field__search"]';
    this.placeholder_no_product_title = '[data-testid="product-list__text__no-product__title"]';
    this.placeholder_no_product_desc = '[data-testid="product-list__text__no-product__description"]';
    this.syncronize_product_data_button = '[data-testid="product-list__button__sync-product-data"]';
    // notification bar
    this.warning_notification_sync_product_title = '[data-testid="product-list__warning-notification-bar__title"]';
    this.warning_notification_sync_product_message = '[data-testid="product-list__warning-notification-bar__content"]';
    this.success_notification_sync_product_title = '[data-testid="product-list__success-notification-bar__title"]';
    this.success_notification_sync_product_message = '[data-testid="product-list__success-notification-bar__content"]';
    // single product card
    this.single_product_shopee_icon = '[data-testid="product-list__icon__single-product-shopee"]';
    this.single_product_tokopedia_icon= '[data-testid="product-list__icon__single-product-tokopedia"]';
    this.single_product_name = '[data-testid="product-list__text__single-product-name"]';
    this.single_product_sku = '[data-testid="product-list__text__single-product-sku"]';
    this.single_product_category = '[data-testid="product-list__text__single-product-category"]';
    this.single_product_price = '[data-testid="product-list__text__single-product-price"]';
    this.single_product_stock = '[data-testid="product-list__text__single-product-stock"]';
    this.single_product_stock_tooltip = '[data-testid="product-list__text__single-product-stock__tooltip"]';
    this.single_product_stock_tooltip_message = '[data-testid="product-list__text__single-product-stock__tooltip__message"]';
    this.single_product_see_detail_button = '[data-testid="product-list__button__single-product-see-details"]';
    this.single_product_varian_expand_bar = '[data-testid="product-list__expand-bar__single-product-variant"]';
    this.single_product_varian_expand_bar_text = '[data-testid="product-list__expand-bar__single-product-total-variant"]';
    // single product variant
    this.single_product_varian_name = '[data-testid="product-list__text__single-product-variant-name"]';
    this.single_product_varian_sku = '[data-testid="product-list__text__single-product-variant-sku"]';
    this.single_product_varian_price = '[data-testid="product-list__text__single-product-variant-price"]';;
    this.single_product_varian_stock = '[data-testid="product-list__text__single-product-variant-stock"]';
    // grouped product card
    this.grouped_product_shopee_icon = '[data-testid="product-list__icon__group-product-shopee"]';
    this.grouped_product_shopee_name = '[data-testid="product-list__text__group-shopee-product-name"]';
    this.grouped_product_shopee_sku = '[data-testid="product-list__text__group-shopee-product-sku"]';
    this.grouped_product_shopee_price = '[data-testid="product-list__text__grouped-product-shopee-price"]';
    this.grouped_product_shopee_stock = '[data-testid="product-list__text__grouped-product-shopee-stock"]';
    this.grouped_product_shopee_category = '[data-testid="product-list__text__group-shopee-product-category"]';
    this.grouped_product_shopee_label_total_variant = '[data-testid="product-list__text__group-shopee-label-total-variant"]';
    this.grouped_product_tokopedia_icon= '[data-testid="product-list__icon__group-product-tokopedia"]';
    this.grouped_product_tokped_name = '[data-testid="product-list__text__group-tokopedia-product-name"]';
    this.grouped_product_tokped_sku = '[data-testid="product-list__text__group-tokopedia-product-sku"]';
    this.grouped_product_tokped_price = '[data-testid="product-list__text__grouped-product-tokopedia-price"]';
    this.grouped_product_tokped_stock = '[data-testid="product-list__text__grouped-product-tokopedia-stock"]';
    this.grouped_product_tokped_category = '[data-testid="product-list__text__group-tokopedia-product-category"]';
    this.grouped_product_tokped_label_total_variant = '[data-testid="product-list__text__group-tokopedia-label-total-variant"]';
    this.grouped_product_tiktok_icon= '[data-testid="product-list__icon__group-product-tiktok"]';
    this.grouped_product_tiktok_name = '[data-testid="product-list__text__group-tiktok-product-name"]';
    this.grouped_product_tiktok_sku = '[data-testid="product-list__text__group-tiktok-product-sku"]';
    this.grouped_product_tiktok_price = '[data-testid="product-list__text__grouped-product-tiktok-price"]';
    this.grouped_product_tiktok_stock = '[data-testid="product-list__text__grouped-product-tiktok-stock"]';
    this.grouped_product_tiktok_category = '[data-testid="product-list__text__group-tiktok-product-category"]';
    this.grouped_product_tiktok_label_total_variant = '[data-testid="product-list__text__group-tiktok-label-total-variant"]';

    this.grouped_product_stock = '[data-testid="product-list__text__group-product-stock"]';
    this.grouped_product_stock_tooltip = '[data-testid="product-list__text__group-product-stock__tooltip"]';
    this.grouped_product_stock_tooltip_message = '[data-testid="product-list__text__group-product-stock__tooltip__message"]';
    this.grouped_product_varian_expand_bar = '[data-testid="product-list__expand-bar__group-product-variant"]';
    this.grouped_product_varian_expand_bar_text = '[data-testid="product-list__expand-bar__group-product-total-variant"]';
    // shopee grouped product variant
    this.grouped_product_shopee_marketplace_name = '[data-testid="product-list__text__grouped-product-shopee-marketplace"]';
    this.grouped_product_shopee_total_variant = '[data-testid="product-list__text__grouped-product-shopee-total-variant"]';
    this.grouped_product_shopee_total_stock = '[data-testid="product-list__text__grouped-product-shopee-total-stock"]';
    this.grouped_product_shopee_see_detail_button = '[data-testid="product-list__button__grouped-product-shopee-see-details"]';
    this.grouped_product_shopee_varian_name = '[data-testid="product-list__text__grouped-product-shopee-name"]';
    this.grouped_product_shopee_varian_sku = '[data-testid="product-list__text__grouped-product-shopee-sku"]';
    this.grouped_product_shopee_varian_price = '[data-testid="product-list__text__grouped-product-shopee-price"]';
    this.grouped_product_shopee_varian_stock = '[data-testid="product-list__text__grouped-product-shopee-stock"]';
    // tokopedia grouped product variant
    this.grouped_product_tokped_marketplace_name = '[data-testid="product-list__text__grouped-product-tokopedia-marketplace"]';
    this.grouped_product_tokped_total_variant = '[data-testid="product-list__text__grouped-product-tokopedia-total-variant"]';
    this.grouped_product_tokped_total_stock = '[data-testid="product-list__text__grouped-product-tokopedia-total-stock"]';
    this.grouped_product_tokped_see_detail_button = '[data-testid="product-list__button__grouped-product-tokopedia-see-details"]';
    this.grouped_product_tokped_varian_name = '[data-testid="product-list__text__grouped-product-tokopedia-name"]';
    this.grouped_product_tokped_varian_sku = '[data-testid="product-list__text__grouped-product-tokopedia-sku"]';
    this.grouped_product_tokped_varian_price = '[data-testid="product-list__text__grouped-product-tokopedia-price"]';
    this.grouped_product_tokped_varian_stock = '[data-testid="product-list__text__grouped-product-tokopedia-stock"]';
    // tiktok grouped product variant
    this.grouped_product_tiktok_marketplace_name = '[data-testid="product-list__text__grouped-product-tiktok-marketplace"]';
    this.grouped_product_tiktok_total_variant = '[data-testid="product-list__text__grouped-product-tiktok-total-variant"]';
    this.grouped_product_tiktok_total_stock = '[data-testid="product-list__text__grouped-product-tiktok-total-stock"]';
    this.grouped_product_tiktok_see_detail_button = '[data-testid="product-list__button__grouped-product-tiktok-see-details"]';
    this.grouped_product_tiktok_varian_name = '[data-testid="product-list__text__grouped-product-tiktok-name"]';
    this.grouped_product_tiktok_varian_sku = '[data-testid="product-list__text__grouped-product-tiktok-sku"]';
    this.grouped_product_tiktok_varian_price = '[data-testid="product-list__text__grouped-product-tiktok-price"]';
    this.grouped_product_tiktok_varian_stock = '[data-testid="product-list__text__grouped-product-tiktok-stock"]';

    // when seacrh and no data found
    this.search_filter_not_found_title = '[data-testid="product-list__text__product-not-found__title"]';
    // this.search_filter_not_found_title = 'text=Maaf, tidak ada hasil sesuai filter.';
    this.search_filter_not_found_desc = '[data-testid="product-list__text__product-not-found__description"]';
    // this.search_filter_not_found_desc = 'text=Ubah filtermu untuk menampilkan data.';
    // Popup Sinkronisasi Data Toko Online Confirmation
    this.popup_sync_product_confirmation_close_icon = '[data-testid="product-list-sync-popup__icon__close"]';
    this.popup_sync_product_confirmation_title = '[data-testid="product-list-sync-popup__text__title"]';
    this.popup_sync_product_confirmation_shopee_checkbox = '[data-testid="product-list-sync-popup__checkbox__shopee"]';
    this.popup_sync_product_confirmation_tokopedia_checkbox = '[data-testid="product-list-sync-popup__checkbox__tokopedia"]';
    this.popup_sync_product_confirmation_shopee_text = '[data-testid="product-list-sync-popup__text__shopee"]';
    this.popup_sync_product_confirmation_tokopedia_text = '[data-testid="product-list-sync-popup__text__tokopedia"]';
    this.popup_sync_product_confirmation_info_data_title = '[data-testid="product-list-sync-popup__text__info-data__title"]';
    this.popup_sync_product_confirmation_info_data_product_title = '[data-testid="product-list-sync-popup__text__info-product-data__title"]';
    this.popup_sync_product_confirmation_info_data_product_desc= '[data-testid="product-list-sync-popup__text__info-product-data__description"]';
    this.popup_sync_product_confirmation_info_stok_title = '[data-testid="product-list-sync-popup__text__info-stock__title"]';
    this.popup_sync_product_confirmation_info_stok_desc = '[data-testid="product-list-sync-popup__text__info-stock__description"]';
    this.popup_sync_product_confirmation_batalkan_button = '[data-testid="product-list-sync-popup__button__cancel"]';
    this.popup_sync_product_confirmation_sinkronisasi_sekarang = '[data-testid="product-list-sync-popup__button__sync-now"]';
    // Detail SKU Popup
    this.popup_detail_product_title = '[data-testid="product-list__text__popup-detail-header"]';
    this.popup_detail_product_name = '[data-testid="product-list__text__popup-detail-product-name"]';
    this.popup_detail_product_sku = '[data-testid="product-list__text__popup-detail-product-sku"]';
    this.popup_detail_product_marketplace = '[data-testid="product-list__text__popup-detail-product-marketplace-name"]';
    this.popup_detail_close_icon = '[data-testid="product-list__icon__popup-detail-close"]';
    this.popup_detail_info_product_title = '[data-testid="product-list__text__popup-detail-product-info-title"]';
    this.popup_detail_product_description = '[data-testid="product-list__text__popup-detail-product-description"]';
    this.popup_detail_product_preorder = '[data-testid="product-list__text__popup-detail-product-preorder"]';
    this.popup_detail_product_condition = '[data-testid="product-list__text__popup-detail-product-condition"]';
    this.popup_detail_product_stock = '[data-testid="product-list__text__popup-detail-product-stock"]';
    this.popup_detail_product_price = '[data-testid="product-list__text__popup-detail-product-price"]';
    this.popup_detail_product_weight = '[data-testid="product-list__text__popup-detail-product-weight"]';
    this.popup_detail_product_minimum_order = '[data-testid="product-list__text__popup-detail-product-minimum-order"]';
    this.popup_detail_grosir_price_title = '[data-testid="product-list__text__popup-detail-bundle-price-title"]';
    this.popup_detail_grosir_minimum_order = '[data-testid="product-list__text__popup-detail-bundle-minimum-order"]';
    this.popup_detail_grosir_maximum_order = '[data-testid="product-list__text__popup-detail-bundle-maximum-order"]';
    this.popup_detail_grosir_price = '[data-testid="product-list__text__popup-detail-bundle-price"]';
    // -- variant section
    this.popup_detail_variant_title = '[data-testid="product-list__text__popup-detail-variant-title"]';
    this.popup_detail_variant_tidak_aktif_label = '[data-testid="product-list__neutral_lable__not-active"]';
    this.popup_detail_variant_name = '[data-testid="product-list__text__popup-detail-variant-name"]';
    this.popup_detail_variant_sku = '[data-testid="product-list__text__popup-detail-variant-sku"]~ span';
    this.popup_detail_variant_price = '[data-testid="product-list__text__popup-detail-variant-price"]';
    this.popup_detail_variant_stock = '[data-testid="product-list__text__popup-detail-variant-stock"]';
    this.popup_detail_back_button = '[data-testid="product-list__button__popup-detail-back-to-product"]';
    // Popup Koneksikan Toko Online
    this.popup_marketplace_connection_close_icon = '[data-testid="marketplace-connection-popup__close"]';
    this.popup_marketplace_connection_title = '[data-testid="marketplace-connection-popup__text__title"]';
    this.popup_marketplace_connection_content = '[data-testid="marketplace-connection-popup__text__content"]';
    this.popup_marketplace_connection_kembali_button = '[data-testid="marketplace-connection-popup__button__back"]';
    this.popup_marketplace_connection_koneksikan_toko_button = '[data-testid="marketplace-connection-popup__button__connect-marketplace"]';
}

async userGoToCreateManualProduct(){
    await this.page.waitForTimeout(2000);
    await this.page.click(this.add_new_product);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.add_manual_product_radio_button);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.create_button_add_product_popup);
    await this.page.waitForTimeout(1000);
}

async verifyProductListPage(){
    // page title
    await this.page.waitForSelector(this.product_list_title);
    await expect(this.page.locator(this.product_list_title)).toHaveText('Pemetaan Produk (Live)');
    await expect(this.page.locator(this.product_list_subtitle)).toHaveText('Seluruh inventori produk yang kamu kamu miliki dan tampil di toko online.');
    // filter section
    await expect(this.page.locator(this.toko_online_dropdown)).toBeVisible();
    await expect(this.page.locator(this.jumlah_stok_minimal_field)).toBeVisible();
    await expect(this.page.locator(this.jumlah_stok_maksimal_field)).toBeVisible();
    await expect(this.page.locator(this.atur_ulang_filter_base_button)).toBeVisible();
    await expect(this.page.locator(this.terapkan_button)).toBeVisible();
    // product list section
    await expect(this.page.locator(this.total_product_label)).toBeVisible();
    await expect(this.page.locator(this.total_product_tooltip)).toBeVisible();
    await expect(this.page.locator(this.total_product_value)).toBeVisible();
    await expect(this.page.locator(this.toko_online_tersinkronisasi_text)).toBeVisible();
    await expect(this.page.locator(this.update_sync_product_data_link)).toBeVisible();
    await expect(this.page.locator(this.searchbox_field)).toBeVisible();
}

async validateTotalProduct(total){
    total = total.toString();
    await expect(this.page.locator(this.total_product_label)).toHaveText('Total Produk');
    await expect(this.page.locator(this.total_product_value)).toHaveText(total);
}

async validateProductIsExist(){
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.total_product_label)).toHaveText('Total Produk');
    let total_product = await this.page.textContent(this.total_product_value);
    await expect(parseInt(total_product)).toBeGreaterThan(0);
}

async validateMarketplaceConnected(...marketplace) {
    await this.verifyProductListPage();

    for (let i = 0; i < marketplace.length; i++) {
        switch (marketplace[i].toString().toLowerCase()) {
            case 'tokopedia':
                await expect(this.page.locator(this.toko_online_tokopedia_icon)).toBeVisible();
                break;
            case 'shopee':
                await expect(this.page.locator(this.toko_online_shopee_icon)).toBeVisible();
                break;
            case 'tiktok':
                await expect(this.page.locator(this.toko_online_tiktok_icon)).toBeVisible();
                break;
            default:
                throw Error('On validateMarketplaceConnected, please input : tokopedia, shopee, or tiktok');
        }
    }
}

async validateMarketplaceUnconnected(...marketplace) {
    for (let i = 0; i < marketplace.length; i++) {
        switch (marketplace[i].toString().toLowerCase()) {
            case 'tokopedia':
                await expect(this.page.locator(this.toko_online_tokopedia_icon)).not.toBeVisible({timeout:5000});
                break;
            case 'shopee':
                await expect(this.page.locator(this.toko_online_shopee_icon)).not.toBeVisible({timeout:5000});
                break;
            case 'tiktok':
                await expect(this.page.locator(this.toko_online_tiktok_icon)).not.toBeVisible({timeout:5000});
                break;
            default:
                throw Error('On validateMarketplaceConnected, please input : tokopedia, shopee, or tiktok');
        }
    }
}

async searchByProductName(product_name){
    // clear search
    await this.page.click(this.searchbox_field);
    await this.page.fill(this.searchbox_field, '');
    //search
    await this.page.click(this.searchbox_field);
    await this.page.fill(this.searchbox_field, product_name);
    await this.page.locator(this.searchbox_field).press('Enter');
}

async filterByMarketplace(marketplace){
    // Select marketplaces filter
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.toko_online_semua_dropdown_list);

    switch (marketplace.toLowerCase()) {
        case 'semua':
            await this.page.click(this.toko_online_semua_dropdown_list);
            break;
        case 'shopee':
            await this.page.click(this.toko_online_tokopedia_dropdown_list);
            // await this.page.click(this.toko_online_tiktok_dropdown_list); Commented until Tiktok is released on Staging
            break;
        case 'tokopedia':
            await this.page.click(this.toko_online_shopee_dropdown_list);
            // await this.page.click(this.toko_online_tiktok_dropdown_list); Commented until Tiktok is released on Staging
            break;
        case 'tiktok':
            await this.page.click(this.toko_online_tokopedia_dropdown_list);
            await this.page.click(this.toko_online_shopee_dropdown_list);
            break;
        default:
            throw Error('Your keyword is invalid, please input : semua, shopee, tokopedia or tiktok')
    }
    // click apply button
    await this.page.click(this.terapkan_button);
}

// TO-DO : Need to refactor this method to be more scalable
async filterByMultipleMarketplace(marketplace) {
    // Select marketplaces filter
    await this.page.click(this.toko_online_dropdown);
    await this.page.click(this.toko_online_semua_dropdown_list);

    // Need to click (which means to unselect) Melaka Market first
    await this.page.click(this.toko_online_melaka_market_dropdown_list);

    switch (marketplace.toLowerCase()) {
        case 'shopee & tokopedia':
            await this.page.click(this.toko_online_tiktok_dropdown_list);
            break;
        case 'shopee & tiktok':
            await this.page.click(this.toko_online_tokopedia_dropdown_list);
            break;
        case 'tokopedia & tiktok':
            await this.page.click(this.toko_online_shopee_dropdown_list);
            break;
        default:
            throw Error('Your keyword is invalid, please input : shopee & tokopedia - shopee & tiktok - or tokopedia & tiktok')
    }
    await expect(this.page.locator(this.toko_online_dropdown)).toContainText('2 Toko Terpilih');

    // click apply button
    await this.page.click(this.terapkan_button);
}

async filterByMinimumStock(min_stock){
    // input minimum stock
    await this.page.click(this.jumlah_stok_minimal_field);
    await this.page.fill(this.jumlah_stok_minimal_field, min_stock);
}

async filterByMaximumStock(max_stock){
    // input maximum stock
    await this.page.click(this.jumlah_stok_maksimal_field);
    await this.page.fill(this.jumlah_stok_maksimal_field, max_stock);
}

async clickAppliedFilterButton(){
    // click apply button
    await this.page.click(this.terapkan_button);
    await this.page.waitForTimeout(2000);
}

async filterByInvalidStockRange(min_stock, max_stock){
    // input minimum stock
    await this.page.click(this.jumlah_stok_minimal_field);
    await this.page.fill(this.jumlah_stok_minimal_field, max_stock);
    // input maximum stock
    await this.page.click(this.jumlah_stok_maksimal_field);
    await this.page.fill(this.jumlah_stok_maksimal_field, min_stock);
    await expect(this.page.locator(this.jumlah_stok_maksimal_field_error_text)).toHaveText('Harus lebih dari min stok.');
}

async clickAturUlangFilter(){
    await expect(this.page.locator(this.atur_ulang_filter_base_button)).toBeEnabled();
    await this.page.click(this.atur_ulang_filter_base_button);
}

async validateProductNotFound(){
    await this.page.waitForSelector(this.search_filter_not_found_title);
    await expect(this.page.locator(this.search_filter_not_found_title)).toHaveText('Maaf, tidak ada hasil sesuai filter.');
    await expect(this.page.locator(this.search_filter_not_found_desc)).toHaveText('Ubah filtermu untuk menampilkan data.');
}

async validateProductFound(){
    await expect(this.page.locator(this.total_product_value)).not.toEqual('0');
    await expect(this.page.locator(this.search_filter_not_found_title)).not.toBeVisible();
    await expect(this.page.locator(this.search_filter_not_found_desc)).not.toBeVisible();
}

async validateNoMarketplaceConnection(){
    await this.validateNoProductData();
    await expect(this.page.locator(this.toko_online_tersinkronisasi_text)).toHaveText('Toko Online Tersinkronisasi (0):');
    await expect(this.page.locator(this.terapkan_button)).toBeDisabled();
}

async validateNoProductData(){
    await this.verifyProductListPage();
    await this.validateTotalProduct(0);
    await expect(this.page.locator(this.placeholder_no_product_title)).toHaveText('Belum ada produk');
    await expect(this.page.locator(this.placeholder_no_product_desc)).toHaveText('Sinkronisasi ke toko online atau tambah produk untuk menampilkan produkmu.');
    await expect(this.page.locator(this.syncronize_product_data_button)).toBeEnabled();
}

async clickSyncronizeProductDataLink(){
    await expect(this.page.locator(this.update_sync_product_data_link)).toBeEnabled();
    await this.page.click(this.update_sync_product_data_link);
    await this.page.waitForSelector(this.popup_sync_product_confirmation_sinkronisasi_sekarang);
    await this.page.click(this.popup_sync_product_confirmation_sinkronisasi_sekarang);
}

async clickSyncronizeProductDataButton(){
    // only appears when have no product data
    await expect(this.page.locator(this.syncronize_product_data_button)).toBeEnabled();
    await this.page.click(this.syncronize_product_data_button);
}

async validateSyncronizeProductDataLinkIsDisabled(){
    await expect(this.page.locator(this.update_sync_product_data_link)).toBeDisabled();
    await this.page.click(this.update_sync_product_data_link);
}

async validateSyncProductInProgress(){
    const title = 'Proses sinkronisasi data sedang berlangsung.'
    const desc = 'Data masih bisa bertambah. Harap lakukan refresh halaman berkala untuk meng-update daftar produk.'
    // validate sync product data link is disable
    await expect(this.page.locator(this.update_sync_product_data_link)).toBeDisabled();
    // validate warning notification bar
    await expect(this.page.locator(this.terakir_sinkronisasi_date)).toBeVisible();
    await expect(this.page.locator(this.warning_notification_sync_product_title)).toHaveText(title);
    await expect(this.page.locator(this.warning_notification_sync_product_message)).toHaveText(desc);
    // wait for sync process
    await this.page.waitForTimeout(150000);
    await this.page.reload();
}

async validateSyncProductFinished(){
    const title = 'Proses sinkronisasi data sudah selesai!'
    const desc = 'Produk dengan nama atau kode SKU yang sama dari toko online berbeda akan ditampilkan dalam satu grup. Pastikan stok sama dengan stok fisik.'
    // validate sync product data link is enable
    for (let x = 0; x < 5; x++)  {
        try {
            await expect(this.page.locator(this.update_sync_product_data_link)).toBeEnabled();
          } catch (error) {
            console.log("Sync still on progress");
            await this.page.reload();
            await this.page.waitForTimeout(3000);
          }
    }
    // validate success notification bar
    await expect(this.page.locator(this.terakir_sinkronisasi_date)).not.toHaveText('-');
    await expect(this.page.locator(this.success_notification_sync_product_title)).toHaveText(title);
    await expect(this.page.locator(this.success_notification_sync_product_message)).toHaveText(desc);
}

async verifySingleProductwithNoVariantList(product){
    await this.page.waitForTimeout(3000);
    await this.checkMarketplaceSingleProduct(product.marketplace);
    await expect(this.page.locator(this.single_product_name)).toHaveText(await product.name);
    await expect(this.page.locator(this.single_product_sku)).toHaveText(await product.sku);
    await expect(this.page.locator(this.single_product_category)).toHaveText(await product.category);
    await expect(this.page.locator(this.single_product_price)).toHaveText(await product.price , {ignoreCase: true});
    await expect(this.page.locator(this.single_product_stock)).toHaveText(await product.stock);
    await expect(this.page.locator(this.single_product_stock_tooltip)).toBeVisible();
    await expect(this.page.locator(this.single_product_see_detail_button)).toBeVisible();
}

async verifySingleProductwithVariantList(product, ...variants){
    const total_variant = variants.length;
    await this.page.waitForTimeout(3000);
    await this.checkMarketplaceSingleProduct(product.marketplace);
    await expect(this.page.locator(this.single_product_name)).toHaveText(await product.name,{timeout:5000});
    await expect(this.page.locator(this.single_product_sku)).toHaveText(await product.sku);
    await expect(this.page.locator(this.single_product_category)).toHaveText(await product.category);
    await expect(this.page.locator(this.single_product_stock)).toHaveText(await product.stock);
    await expect(this.page.locator(this.single_product_see_detail_button)).toBeVisible();
    await expect(this.page.locator(this.single_product_varian_expand_bar)).toBeVisible();
    await expect(this.page.locator(this.single_product_varian_expand_bar_text)).toHaveText(total_variant.toString() + ' item')
    await this.verifySingleProductVariantList(variants);
}

async verifyGroupedProductwithNoVariantList(...marketplaceProduct){
    await this.page.waitForTimeout(3000);

    // Verify grouped card and total stock
    await this.#verifyGroupedProductDetailAndTotalStock(marketplaceProduct);

    if (this.#shopeeTotalVariant != null) {
        await expect(this.page.locator(this.grouped_product_shopee_label_total_variant)).toHaveText(await this.#shopeeTotalVariant + ' variasi');
    }

    if (this.#tokopediaTotalVariant != null) {
        await expect(this.page.locator(this.grouped_product_tokped_label_total_variant)).toHaveText(await this.#tokopediaTotalVariant + ' variasi');
    }

    if (this.#tiktokTotalVariant != null) {
        await expect(this.page.locator(this.grouped_product_tiktok_label_total_variant)).toHaveText(await this.#tiktokTotalVariant + ' variasi');
    }

    // Verify grouped product varian bar is visible and have same value with number of marketplaces
    await expect(this.page.locator(this.grouped_product_varian_expand_bar)).toBeVisible();
    await expect(this.page.locator(this.grouped_product_varian_expand_bar_text)).toHaveText(marketplaceProduct.length + ' item');

    // Verify expand grouped card
    await this.page.click(this.grouped_product_varian_expand_bar);
    await this.#verifyGroupedProductCardMarketplace(marketplaceProduct);
}

async #verifyGroupedProductDetailAndTotalStock(...marketplace_product) {
    let arrayStock = [];
    for (let i = 0; i < marketplace_product[0].length; i++) {
        switch (marketplace_product[0][i].marketplace.toLowerCase()) {
            case 'shopee':
                await expect(this.page.locator(this.grouped_product_shopee_name)).toHaveText(await marketplace_product[0][i].name);
                await expect(this.page.locator(this.grouped_product_shopee_sku)).toHaveText(await marketplace_product[0][i].sku);
                await expect(this.page.locator(this.grouped_product_shopee_category)).toHaveText(await marketplace_product[0][i].category);
                await expect(this.page.locator(this.grouped_product_shopee_label_total_variant)).toHaveText(await marketplace_product[0][i].total_variant + ' variasi');
                this.#shopeeTotalVariant = parseInt(await marketplace_product[0][i].total_variant);
                break;
            case 'tokopedia':
                await expect(this.page.locator(this.grouped_product_tokped_name)).toHaveText(await marketplace_product[0][i].name);
                await expect(this.page.locator(this.grouped_product_tokped_sku)).toHaveText(await marketplace_product[0][i].sku);
                await expect(this.page.locator(this.grouped_product_tokped_category)).toHaveText(await marketplace_product[0][i].category);
                await expect(this.page.locator(this.grouped_product_tokped_label_total_variant)).toHaveText(await marketplace_product[0][i].total_variant + ' variasi');
                this.#tokopediaTotalVariant = parseInt(await marketplace_product[0][i].total_variant);
                break;
            case 'tiktok':
                await expect(this.page.locator(this.grouped_product_tiktok_name)).toHaveText(await marketplace_product[0][i].name);
                await expect(this.page.locator(this.grouped_product_tiktok_sku)).toHaveText(await marketplace_product[0][i].sku);
                await expect(this.page.locator(this.grouped_product_tiktok_category)).toHaveText(await marketplace_product[0][i].category);
                await expect(this.page.locator(this.grouped_product_tiktok_label_total_variant)).toHaveText(await marketplace_product[0][i].total_variant + ' variasi');
                this.#tiktokTotalVariant = parseInt(await marketplace_product[0][i].total_variant);
                break;
        }

        // Input the marketplaces product stock to array
        // For checking if Grouped Product Stock should equal with Biggest Marketplace Product Stock
        arrayStock.push(marketplace_product[0][i].stock);
    }

    // #region Verify if Grouped Product Stock should equal with Biggest Marketplace Product Stock

    // Get value of biggest stock from descending (biggest to smallest) sort
    let biggestStock;
    biggestStock = getValueFromSort(arrayStock, 'descending');

    // Second, verify if Grouped Product Stock should equal with Biggest Marketplace Product Stock
    let stock = await this.page.textContent(this.grouped_product_stock);
    await expect(stock).toEqual(biggestStock);

    // #endregion
}

async verifyGroupedProductwithVariantList(...marketplace_product) {
    await this.page.waitForTimeout(3000);
    await this.#verifyGroupedProductDetailAndTotalStock(marketplace_product);

    // Verify grouped product variant expand bar
    await expect(this.page.locator(this.grouped_product_varian_expand_bar)).toBeVisible();
    await expect(this.page.locator(this.grouped_product_stock_tooltip)).toBeVisible();

    await this.page.click(this.grouped_product_varian_expand_bar);

    // Verify for total item variant
    this.#marketplaceTotalVariant = this.#shopeeTotalVariant + this.#tokopediaTotalVariant; // + #tiktokTotalVariant will be added later after Tiktok is released on Staging
    await expect(this.page.locator(this.grouped_product_varian_expand_bar_text)).toHaveText(this.#marketplaceTotalVariant.toString() + ' item')
}

async verifyGroupedProductVariantShopee(shopee_product, ...variants){
    await expect(this.page.locator(this.grouped_product_shopee_marketplace_name)).toHaveText('Shopee');
    await expect(this.page.locator(this.grouped_product_shopee_total_variant)).toHaveText(shopee_product.total_variant)
    await expect(this.page.locator(this.grouped_product_shopee_total_stock)).toHaveText(shopee_product.stock)
    await expect(this.page.locator(this.grouped_product_shopee_see_detail_button)).toBeVisible();
    let total_variant = variants.length;
    let product_varian_names = await this.getShopeeProductVarianNameInList();
    for (let i = 0; i < total_variant; i++)  {
        let index = product_varian_names.indexOf(await variants[i].name);
        await expect(this.page.locator(this.grouped_product_shopee_varian_name).nth(index)).toHaveText(await variants[i].name);
        await expect(this.page.locator(this.grouped_product_shopee_varian_sku).nth(index)).toHaveText(await variants[i].sku);
        let locator_price = this.page.locator(this.grouped_product_shopee_varian_price);
        let price = await locator_price.nth(index).textContent();
        await expect(price.replace(/\s/g, '')).toBe(await variants[i].price);
        await expect(this.page.locator(this.grouped_product_shopee_varian_stock).nth(index)).toHaveText(await variants[i].stock);
    }
}

async verifyGroupedProductVariantTokopedia(tokped_product, ...variants){
    await expect(this.page.locator(this.grouped_product_tokped_marketplace_name)).toHaveText('Tokopedia');
    await expect(this.page.locator(this.grouped_product_tokped_total_variant)).toHaveText(tokped_product.total_variant)
    await expect(this.page.locator(this.grouped_product_tokped_total_stock)).toHaveText(tokped_product.stock)
    await expect(this.page.locator(this.grouped_product_tokped_see_detail_button)).toBeVisible();
    let total_variant = variants.length;
    let product_varian_names = await this.getTokpedProductVarianNameInList();
    for (let i = 0; i < total_variant; i++)  {
        let index = product_varian_names.indexOf(await variants[i].name);
        await expect(this.page.locator(this.grouped_product_tokped_varian_name).nth(index)).toHaveText(await variants[i].name);
        await expect(this.page.locator(this.grouped_product_tokped_varian_sku).nth(index)).toHaveText(await variants[i].sku);
        let locator_price = this.page.locator(this.grouped_product_tokped_varian_price);
        let price = await locator_price.nth(index).textContent();
        await expect(price.replace(/\s/g, '')).toBe(await variants[i].price);
        await expect(this.page.locator(this.grouped_product_tokped_varian_stock).nth(index)).toHaveText(await variants[i].stock);
    }
}

async verifyGroupedProductVariantTiktok(tiktok_product, ...variants){
    await expect(this.page.locator(this.grouped_product_tiktok_marketplace_name)).toHaveText('TikTok');
    await expect(this.page.locator(this.grouped_product_tiktok_total_variant)).toHaveText(tiktok_product.total_variant)
    await expect(this.page.locator(this.grouped_product_tiktok_total_stock)).toHaveText(tiktok_product.stock)
    await expect(this.page.locator(this.grouped_product_tiktok_see_detail_button)).toBeVisible();
    let total_variant = variants.length;
    let product_varian_names = await this.getTokpedProductVarianNameInList();
    for (let i = 0; i < total_variant; i++)  {
        let index = product_varian_names.indexOf(await variants[i].name);
        await expect(this.page.locator(this.grouped_product_tiktok_varian_name).nth(index)).toHaveText(await variants[i].name);
        await expect(this.page.locator(this.grouped_product_tiktok_varian_sku).nth(index)).toHaveText(await variants[i].sku);
        let locator_price = this.page.locator(this.grouped_product_tiktok_varian_price);
        let price = await locator_price.nth(index).textContent();
        await expect(price.replace(/\s/g, '')).toBe(await variants[i].price);
        await expect(this.page.locator(this.grouped_product_tiktok_varian_stock).nth(index)).toHaveText(await variants[i].stock);
    }
}

async viewDetailSingleProductwithVariant(product, ...variants){
    // click view details
    await this.page.click(this.single_product_see_detail_button);
    await this.page.waitForTimeout(3000);
    await this.verifyDetailProductInfo(product);
    await this.verifyDetailProductVariant(variants);
    // click back to product list / close popup
    await this.page.click(this.popup_detail_back_button);
}
async viewDetailSingleProductwithNoVariant(product){
    // click view details
    await this.page.click(this.single_product_see_detail_button, {timeout:5000});
    await this.page.waitForTimeout(3000);
    await this.verifyDetailProductInfo(product);
    let index = (product.wholesale_price.length === 0) ? 1:0;
    await expect(this.page.locator('text="Tidak tersedia"').nth(index)).toBeVisible();
    // click back to product list / close popup
    await this.page.click(this.popup_detail_back_button);
}
async viewDetailGroupedProductwithVariant(product, ...variants){
    // Click view details of Product Variant
    switch (product.marketplace.toLowerCase()) {
        case 'shopee':
            await this.page.click(this.grouped_product_shopee_see_detail_button);
            break;
        case 'tokopedia':
            await this.page.click(this.grouped_product_tokped_see_detail_button);
            break;
        case 'tiktok':
            await this.page.click(this.grouped_product_tiktok_see_detail_button);
            break;
        default:
            throw Error('Product marketplace to use is only : shopee, tokopedia, or tiktok');
    }
    await this.page.waitForTimeout(3000);
    await this.verifyDetailProductInfo(product);
    await this.verifyDetailProductVariant(variants);

    // Click back to Product List / Close Popup
    await this.page.click(this.popup_detail_back_button);
}
async viewDetailGroupedProductwithNoVariant(product){
    // Click view details
    switch (product.marketplace.toLowerCase()) {
        case 'shopee':
            await this.page.click(this.grouped_product_shopee_see_detail_button);
            break;
        case 'tokopedia':
            await this.page.click(this.grouped_product_tokped_see_detail_button);
            break;
        case 'tiktok':
            await this.page.click(this.grouped_product_tiktok_see_detail_button);
            break;
        default:
            throw Error('Product marketplace unrecognized, use : shopee, tokopedia, or tiktok');
    }
    await this.page.waitForTimeout(3000);
    await this.verifyDetailProductInfo(product);

    let index = (product.wholesale_price.length === 0) ? 0:1;
    await expect(this.page.locator('text="Tidak tersedia"').nth(index)).toBeVisible();

    // Click back to product list / close popup
    await this.page.click(this.popup_detail_back_button);
}

async checkMarketplaceSingleProduct(marketplace){
    if (marketplace.toLowerCase() == 'shopee'){
        await expect(this.page.locator(this.single_product_shopee_icon)).toBeVisible();
        await expect(this.page.locator(this.single_product_tokopedia_icon)).not.toBeVisible();
    } else if (marketplace.toLowerCase() == 'tokopedia'){
        await expect(this.page.locator(this.single_product_shopee_icon)).not.toBeVisible();
        await expect(this.page.locator(this.single_product_tokopedia_icon)).toBeVisible();
    }
}

async checkMarketplaceGroupedCardProduct(marketplace){
    if (marketplace.toLowerCase() == 'shopee'){
        await expect(this.page.locator(this.grouped_product_shopee_icon)).toBeVisible();
        await expect(this.page.locator(this.grouped_product_tokopedia_icon)).not.toBeVisible();
    } else if (marketplace.toLowerCase() == 'tokopedia'){
        await expect(this.page.locator(this.grouped_product_shopee_icon)).not.toBeVisible();
        await expect(this.page.locator(this.grouped_product_tokopedia_icon)).toBeVisible();
    }
}

async getSingleProductVarianNameInList(){
    let product_varian_names = [];
    // get product varian name in list
    let productVariantNumbers = await this.page.locator(this.single_product_varian_name).count();
    for (let i = 0; i < productVariantNumbers; i++)  {
        product_varian_names.push(await this.page.locator(this.single_product_varian_name).nth(i).textContent());
    }
    return product_varian_names
}

async getShopeeProductVarianNameInList(){
    let shopee_product_varian_names = [];
    // get product varian name in list
    let productVariantNumbers = await this.page.locator(this.grouped_product_shopee_varian_name).count();
    for (let i = 0; i < productVariantNumbers; i++)  {
        shopee_product_varian_names.push(await this.page.locator(this.grouped_product_shopee_varian_name).nth(i).textContent());
    }
    return shopee_product_varian_names
}

async getTokpedProductVarianNameInList(){
    let tokped_product_varian_names = [];
    // get product varian name in list
    let productVariantNumbers = await this.page.locator(this.grouped_product_tokped_varian_name).count();
    for (let i = 0; i < productVariantNumbers; i++)  {
        tokped_product_varian_names.push(await this.page.locator(this.grouped_product_tokped_varian_name).nth(i).textContent());
    }
    return tokped_product_varian_names
}

async verifySingleProductVariantList(variants){
    let total_variant = variants.length;
    await this.page.click(this.single_product_varian_expand_bar);
    let product_varian_names = await this.getSingleProductVarianNameInList();
    for (let i = 0; i < total_variant; i++)  {
        let index = product_varian_names.indexOf(variants[i].name);
        let locator_price = this.page.locator(this.single_product_varian_price)
        let price = await locator_price.nth(index).textContent();
        await expect(this.page.locator(this.single_product_varian_name).nth(index)).toHaveText(variants[i].name);
        await expect(this.page.locator(this.single_product_varian_sku).nth(index)).toHaveText(await variants[i].sku);
        await expect(this.page.locator(this.single_product_varian_stock).nth(index)).toHaveText(await variants[i].stock);
        await expect(price.replace(/\s/g, '')).toBe(await variants[i].price);
}
}

async #verifyGroupedProductCardMarketplace(...groupedMarketplaceProduct) {
    for (let i = 0; i < groupedMarketplaceProduct[0].length; i++) {
        switch (groupedMarketplaceProduct[0][i].marketplace.toLowerCase()) {
            case 'shopee':
                await expect(this.page.locator(this.grouped_product_shopee_marketplace_name)).toHaveText('Shopee');
                await expect(this.page.locator(this.grouped_product_shopee_total_variant)).not.toBeVisible();
                await expect(this.page.locator(this.grouped_product_shopee_total_stock)).not.toBeVisible();
                await expect(this.page.locator(this.grouped_product_shopee_see_detail_button)).toBeVisible();
                await expect(this.page.locator(this.grouped_product_shopee_name)).toHaveText(await groupedMarketplaceProduct[0][i].name);
                await expect(this.page.locator(this.grouped_product_shopee_sku)).toHaveText(await groupedMarketplaceProduct[0][i].sku);
                await expect(this.page.locator(this.grouped_product_shopee_price)).toHaveText(await groupedMarketplaceProduct[0][i].price);
                await expect(this.page.locator(this.grouped_product_shopee_stock)).toHaveText(await groupedMarketplaceProduct[0][i].stock);
                break;
            case 'tokopedia':
                await expect(this.page.locator(this.grouped_product_tokped_marketplace_name)).toHaveText('Tokopedia');
                await expect(this.page.locator(this.grouped_product_tokped_total_variant)).not.toBeVisible();
                await expect(this.page.locator(this.grouped_product_tokped_total_stock)).not.toBeVisible();
                await expect(this.page.locator(this.grouped_product_tokped_see_detail_button)).toBeVisible();
                await expect(this.page.locator(this.grouped_product_tokped_name)).toHaveText(await groupedMarketplaceProduct[0][i].name);
                await expect(this.page.locator(this.grouped_product_tokped_sku)).toHaveText(await groupedMarketplaceProduct[0][i].sku);
                await expect(this.page.locator(this.grouped_product_tokped_price)).toHaveText(await groupedMarketplaceProduct[0][i].price);
                await expect(this.page.locator(this.grouped_product_tokped_stock)).toHaveText(await groupedMarketplaceProduct[0][i].stock);
                break;
            case 'tiktok':
                await expect(this.page.locator(this.grouped_product_tiktok_marketplace_name)).toHaveText('TikTok Shop');
                await expect(this.page.locator(this.grouped_product_tiktok_total_variant)).not.toBeVisible();
                await expect(this.page.locator(this.grouped_product_tiktok_total_stock)).not.toBeVisible();
                await expect(this.page.locator(this.grouped_product_tiktok_see_detail_button)).toBeVisible();
                await expect(this.page.locator(this.grouped_product_tiktok_name)).toHaveText(await groupedMarketplaceProduct[0][i].name);
                await expect(this.page.locator(this.grouped_product_tiktok_sku)).toHaveText(await groupedMarketplaceProduct[0][i].sku);
                await expect(this.page.locator(this.grouped_product_tiktok_price)).toHaveText(await groupedMarketplaceProduct[0][i].price);
                await expect(this.page.locator(this.grouped_product_tiktok_stock)).toHaveText(await groupedMarketplaceProduct[0][i].stock);
                break;
            default:
                throw Error("Input grouped product card marketplace doesn't use : shopee, tokopedia or tiktok");
        }
    }
}

async verifyDetailProductInfo(product){
    // page title
    await this.page.waitForSelector(this.popup_detail_product_title);
    await expect(this.page.locator(this.popup_detail_product_title)).toHaveText('Detail SKU');
    await expect(this.page.locator(this.popup_detail_close_icon)).toBeVisible();
    // general product section
    await expect(this.page.locator(this.popup_detail_product_name)).toHaveText(product.name,{timeout:3000});
    await expect(this.page.locator(this.popup_detail_product_sku)).toHaveText(product.sku);
    await expect(this.page.locator(this.popup_detail_product_marketplace)).toHaveText(product.marketplace);
    // info product section
    await expect(this.page.locator(this.popup_detail_info_product_title)).toHaveText('Info Produk');
    // await expect(this.page.locator(this.popup_detail_product_description)).toHaveText(product.desc); Defect SAAS-3620
    await expect(this.page.locator(this.popup_detail_product_preorder)).toHaveText(product.preorder);
    await expect(this.page.locator(this.popup_detail_product_condition)).toHaveText(product.condition);
    await expect(this.page.locator(this.popup_detail_product_stock)).toHaveText(product.stock);
    await expect(this.page.locator(this.popup_detail_product_price)).toHaveText(product.price);
    await expect(this.page.locator(this.popup_detail_product_weight)).toHaveText(product.weight);
    await expect(this.page.locator(this.popup_detail_product_minimum_order)).toHaveText(product.min_order);
    // harga grosir section
    await expect(this.page.locator(this.popup_detail_grosir_price_title)).toHaveText('Harga Grosir');
    if (product.wholesale_price.length === 0){
        await expect(this.page.locator('text="Tidak tersedia"').nth(0)).toBeVisible();
    }else{
        for (let i = 0; i < product.wholesale_price.length; i++)  {
            await expect(this.page.locator(this.popup_detail_grosir_minimum_order).nth(i)).toHaveText(product.wholesale_price[i][0]);
            await expect(this.page.locator(this.popup_detail_grosir_maximum_order).nth(i)).toHaveText(product.wholesale_price[i][1]);
            await expect(this.page.locator(this.popup_detail_grosir_price).nth(i)).toHaveText(product.wholesale_price[i][2]);
        }
    }
}

async getProductVarianDetail(){
    let product_varian_names = [];
    // get product varian name in list
    await this.page.locator(this.popup_detail_variant_name).first().waitFor();
    let productVariantNumbers = await this.page.locator(this.popup_detail_variant_name).count();
    for (let i = 0; i < productVariantNumbers; i++)  {
        product_varian_names.push(await this.page.locator(this.popup_detail_variant_name).nth(i).textContent());
    }
    return product_varian_names
}

async verifyDetailProductVariant(variant){
    // page title
    await expect(this.page.locator(this.popup_detail_variant_title)).toHaveText('Variasi');
    let total_variant = variant.length;
    let product_varian_names = await this.getProductVarianDetail();
    for (let i = 0; i < total_variant; i++)  {
        let index = product_varian_names.indexOf(await variant[i].name);
        await expect(this.page.locator(this.popup_detail_variant_name).nth(index)).toHaveText(await variant[i].name,{timeout:3000});
        await expect(this.page.locator(this.popup_detail_variant_sku).nth(index)).toHaveText(await variant[i].sku);
        let price = await this.page.locator(this.popup_detail_variant_price).nth(index).textContent();
        await expect(price.replace(/\s/g, '')).toEqual(await variant[i].price);
        await expect(this.page.locator(this.popup_detail_variant_stock).nth(index)).toHaveText(await variant[i].stock);
    }
}

// popup access marketplace connection
async verifyPopupAddMarketplaceConnectionAndAccessMarketplaceConnectionPage(){
    const popup_content = `Untuk menambahkan inventori dan data dari toko online ke Melaka, kamu perlu melakukan koneksi toko online terlebih dahulu.`
    // verify warning
    await expect(this.page.locator(this.popup_marketplace_connection_close_icon)).toBeVisible();
    await expect(this.page.locator(this.popup_marketplace_connection_title)).toHaveText('Perlu koneksi toko online');
    await expect(this.page.locator(this.popup_marketplace_connection_content)).toHaveText(popup_content);
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_koneksikan_toko_button)).toBeEnabled();
    // go to marketplace connection page
    await this.page.click(this.popup_marketplace_connection_koneksikan_toko_button);
}

async verifyPopupAddMarketplaceConnectionAndStayOnProductListPage(){
    const popup_content = `Untuk menambahkan inventori dan data dari toko online ke Melaka, kamu perlu melakukan koneksi toko online terlebih dahulu.`
    // verify warning
    await expect(this.page.locator(this.popup_marketplace_connection_close_icon)).toBeVisible();
    await expect(this.page.locator(this.popup_marketplace_connection_title)).toHaveText('Perlu koneksi toko online');
    await expect(this.page.locator(this.popup_marketplace_connection_content)).toHaveText(popup_content);
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_koneksikan_toko_button)).toBeEnabled();
    // stay on promotion page
    await this.page.click(this.popup_marketplace_connection_kembali_button);
}

async validateNoPopupMarketplaceConnection(){
    await this.page.waitForTimeout(1000);
    await expect(this.page.locator(this.popup_marketplace_connection_title)).not.toBeVisible();
}
}

module.exports = { ProductListPage};
