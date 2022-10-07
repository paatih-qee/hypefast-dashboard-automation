const { expect } = require("@playwright/test");

class ProductListPage {

constructor(page) {
    this.page = page;
    // page title
    this.product_list_title = '[data-testid="product-list__text__title"]';
    this.product_list_subtitle = '[data-testid="product-list__text__subtitle"]';
    // filter product list section
    this.toko_online_dropdown = '[data-testid="product-list__dropdown__online-shop"]';
    this.toko_online_shopee_dropdown_list = '[data-testid="product-list__dropdownlist__shopee-online-shop"]';
    this.toko_online_tokopedia_dropdown_list = '[data-testid="product-list__dropdownlist__tokopedia-online-shop"]';
    this.jumlah_stok_minimal_field = '[data-testid="create-discount-basic-info__field__minimum-stock"]';
    this.jumlah_stok_maksimal_field = '[data-testid="create-discount-basic-info__field__maximal-stock"]';
    this.atur_ulang_filter_base_button_text = '[data-testid="product-list__button__reset-filter"]';
    this.terapkan_button = '[data-testid="product-list__button__apply"]';
    // product list section
    this.total_product_label = '[data-testid="product-list__text__total-product-label"]';
    this.total_product_value = '[data-testid="product-list__text__total-product-value"]';
    this.total_product_tooltip = '[data-testid="product-list__text__total-product__tooltip"]';
    this.total_product_tooltip_message = '[data-testid="product-list__text__total-product__tooltip__message"]';
    this.toko_online_tersinkronisasi_text = '[data-testid="product-list__text__online-shop-syncronized"]';
    this.toko_online_shopee_icon = '[data-testid="product-list__icon__shopee]';
    this.toko_online_tokopedia_icon = '[data-testid="product-list__icon__tokopedia"]';
    this.terakir_sinkronisasi_date = '[data-testid="product-list__text__last-sync-date"]';
    this.update_sync_product_data_link = '[data-testid="product-list__text-link__sync-product-data"]';
    this.searchbox_field = '[data-testid="product-list__field__search"]';
    this.placeholder_no_product_title = '[data-testid="product-list__text__no-product__title"]';
    this.placeholder_no_product_desc = '[data-testid="product-list__text__no-product__description"]';
    this.syncronize_product_data_button = '[data-testid="product-list__button__sync-product-data"]';
    // notification bar
    this.warning_notification_sync_product_title = '[data-testid="product-list__warning-notification-bar__title"]';
    this.warning_notification_sync_product_message = '[data-testid="product-list__warning-notification-bar__message"]';
    this.success_notification_sync_product_title = '[data-testid="product-list__text__success-notification-bar__title"]';
    this.success_notification_sync_product_message = '[data-testid="product-list__success-notification-bar__message"]';
    // single product card
    this.single_product_name = '[data-testid="product-list__text__single-product-name"]';
    this.single_product_sku = '[data-testid="product-list__text__single-product-sku"]';
    this.single_product_category = '[data-testid="product-list__text__single-product-category"]';
    this.single_product_price = '[data-testid="product-list__text__single-product-price]';
    this.single_product_stock = '[data-testid="product-list__text__single-product-stock"]';
    this.single_product_stock_tooltip = '[data-testid="product-list__text__single-product-stock__tooltip"]';
    this.single_product_stock_tooltip_message = '[data-testid="product-list__text__single-product-stock__tooltip__message"]';
    this.single_product_see_detail_button = '[data-testid="product-list__button__single-product-see-details]';
    this.single_product_varian_expand_bar = '[data-testid="product-list__expand-bar__single-product-variant]';
    this.single_product_varian_expand_bar_text = '[data-testid="product-list__text__single-product-total-variant]';
    // single product variant
    this.single_product_varian_name = '[data-testid="product-list__text__single-product-variant-name"]';
    this.single_product_varian_sku = '[data-testid="product-list__text__single-product-variant-sku"]';
    this.single_product_varian_price = '[data-testid="product-list__text__single-product-variant-price]';
    this.single_product_varian_stock = '[data-testid="product-list__text__single-product-variant-stock"]';
    // grouped product card
    this.grouped_product_shopee_name = '[data-testid="product-list__text__group-shopee-product-name"]';
    this.grouped_product_shopee_sku = '[data-testid="product-list__text__group-shopee-product-sku"]';
    this.grouped_product_shopee_category = '[data-testid="product-list__text__group-shopee-product-category"]';
    this.grouped_product_shopee_label_total_variant = '[data-testid="product-list__text__group-shopee-label-total-variant]';
    this.grouped_product_tokped_name = '[data-testid="product-list__text__group-tokopedia-product-name"]';
    this.grouped_product_tokped_sku = '[data-testid="product-list__text__group-tokopedia-product-sku"]';
    this.grouped_product_tokped_category = '[data-testid="product-list__text__group-tokopedia-product-category"]';
    this.grouped_product_tokped_label_total_variant = '[data-testid="product-list__text__group-tokopedia-label-total-variant]';
    this.grouped_product_stock = '[data-testid="product-list__text__group-product-stock"]';
    this.grouped_product_stock_tooltip = '[data-testid="product-list__text__group-product-stock__tooltip"]';
    this.grouped_product_stock_tooltip_message = '[data-testid="product-list__text__group-product-stock__tooltip__message"]';
    this.grouped_product_varian_expand_bar_text = '[data-testid="product-list__text__grouped-product-total-variant]';
    // shopee grouped product variant
    this.grouped_product_shopee_marketplace_name = '[data-testid="product-list__text__grouped-product-shopee-marketplace]';
    this.grouped_product_shopee_total_variant = '[data-testid="product-list__text__grouped-product-shopee-total-variant]';
    this.grouped_product_shopee_total_stock = '[data-testid="product-list__text__grouped-product-shopee-total-stock]';
    this.grouped_product_shopee_see_detail_button = '[data-testid="product-list__button__grouped-product-shopee-see-details]';
    this.grouped_product_shopee_varian_name = '[data-testid="product-list__text__grouped-product-shopee-variant-name"]';
    this.grouped_product_shopee_varian_sku = '[data-testid="product-list__text__grouped-product-shopee-variant-sku"]';
    this.grouped_product_shopee_varian_price = '[data-testid="product-list__text__grouped-product-shopee-variant-price]';
    this.grouped_product_shopee_varian_stock = '[data-testid="product-list__text__grouped-product-shopee-variant-stock"]';
    // tokopedia grouped product variant
    this.grouped_product_tokped_marketplace_name = '[data-testid="product-list__text__grouped-product-tokopedia-marketplace]';
    this.grouped_product_tokped_total_variant = '[data-testid="product-list__text__grouped-product-tokopedia-total-variant]';
    this.grouped_product_tokped_total_stock = '[data-testid="product-list__text__grouped-product-tokopedia-total-stock]';
    this.grouped_product_tokped_see_detail_button = '[data-testid="product-list__button__grouped-product-tokopedia-see-details]';
    this.grouped_product_tokped_varian_name = '[data-testid="product-list__text__grouped-product-tokopedia-variant-name"]';
    this.grouped_product_tokped_varian_sku = '[data-testid="product-list__text__grouped-product-tokopedia-variant-sku"]';
    this.grouped_product_tokped_varian_price = '[data-testid="product-list__text__grouped-product-tokopedia-variant-price]';
    this.grouped_product_tokped_varian_stock = '[data-testid="product-list__text__grouped-product-tokopedia-variant-stock"]';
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
    this.popup_sync_product_confirmation_sinkronisasi_sekarang = '[data-testid="product-list-sync-popup__button__sync-now]';
    // Detail SKU Popup
    this.product_list_popup_detail_header = '[data-test="product-list__text__popup-detail-header"]';
    this.product_list_popup_detail_product_name = '[data-test="product-list__text__popup-detail-product-name"]';
    this.product_list_popup_detail_product_sku = '[data-test="product-list__text__popup-detail-product-sku"]';
    this.product_list_popup_detail_marketplace = '[data-test="product-list__text__popup-detail-marketplace-name"]';
    this.product_list_popup_detail_close_icon = '[data-test="product-list__icon__popup-detail-close"]';
    this.product_list_popup_detail_info_product_title = '[data-test="product-list__text__popup-detail-product-info-title"]';
    this.product_list_popup_detail_product_descriptionn = '[data-test="product-list__text__popup-detail-product-description"]';
    this.product_list_popup_detail_product_preorder = '[data-test="product-list__text__popup-detail-product-preorder"]';
    this.product_list_popup_detail_product_condition = '[data-test="product-list__text__popup-detail-product-condition"]';
    this.product_list_popup_detail_product_stock = '[data-test="product-list__text__popup-detail-product-stock"]';
    this.product_list_popup_detail_product_price = '[data-test="product-list__text__popup-detail-product-price"]';
    this.product_list_popup_detail_product_weight = '[data-test="product-list__text__popup-detail-product-weight"]';
    this.product_list_popup_detail_product_minimum_order = '[data-test="product-list__text__popup-detail-product-minimum-order"]';
    this.product_list_popup_detail_bundle_price_title = '[data-test="product-list__text__popup-detail-bundle-price-title"]';
    this.product_list_popup_detail_bundle_minimum_order = '[data-test="product-list__text__popup-detail-bundle-minimum-order"]';
    this.product_list_popup_detail_bundle_maximum_order = '[data-test="product-list__text__popup-detail-bundle-maximum-order"]';
    this.product_list_popup_detail_bundle_price = '[data-test="product-list__text__popup-detail-bundle-price"]';
    this.product_list_popup_detail_variant_title = '[data-test="product-list__text__popup-detail-variant-title"]';
    this.product_list_popup_detail_variant_name = '[data-test="product-list__text__popup-detail-variant-name"]';
    this.product_list_popup_detail_variant_sku = '[data-test="product-list__text__popup-detail-variant-sku"]';
    this.product_list_popup_detail_variant_price = '[data-test="product-list__text__popup-detail-variant-price"]';
    this.product_list_popup_detail_variant_stock = '[data-test="product-list__text__popup-detail-variant-stock"]';
    this.product_list_popup_detail_back_button + '[data-test="product-list__button__popup-detail-back-to-product"]';
    // Popup Koneksikan Toko Online
    this.popup_marketplace_connection_close_icon = '[data-testid="marketplace-connection-popup__icon__close"]';
    this.popup_marketplace_connection_title = '[data-testid="marketplace-connection-popup__text__title"]';
    this.popup_marketplace_connection_content = '[data-testid="marketplace-connection-popup__text__content"]';
    this.popup_marketplace_connection_kembali_button = '[data-testid="marketplace-connection-popup__button__back"]';
    this.popup_marketplace_connection_koneksikan_toko_button = '[data-testid="marketplace-connection-popup__button__connect-marketplace"]';
}
}

module.exports = { ProductListPage};
