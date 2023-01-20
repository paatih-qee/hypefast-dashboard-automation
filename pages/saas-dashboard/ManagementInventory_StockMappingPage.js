const { expect } = require("@playwright/test");

class ManagementInventoryStockMappingPage {

constructor(page) {
    this.page = page;
    this.stock_mapping_title = '[data-testid="inventory-stock-mapping__text__title"]';
    this.stock_Mapping_subtitle = '[data-testid="inventory-stock-mapping__text__subtitle"]';
    // error stock snack bar
    this.error_stock_snackbar_title = '[data-testid="inventory-stock-mapping__text__error-stock-title"]';
    this.error_stock_snackbar_content = '[data-testid="inventory-stock-mapping__text__error-stock-content"]';
    this.error_stock_snackbar_stock_in = '[data-testid="inventory-stock-mapping__text__error-stock-stock-in"]';
    // stock mapping information
    this.stock_mapping_information = '[data-testid="inventory-stock-mapping__text__information-stock"]';
    this.active_channel_title = '[data-testid="inventory-stock-mapping__text__active-channel-title"]';
    this.active_channel_value = '[data-testid="inventory-stock-mapping__text__active-channel-value"]';
    this.keyword_search_field = '[data-testid="inventory-stock-mapping__field__keyword-search]';
    this.bulk_update_button =  '[data-testid="inventory-stock-mapping__button__bulk-uupdate]';
    // product list table - product level
    this.product_list_select_all = '[data-testid="inventory-stock-mapping___checklist__select-all-product]';
    this.product_list_select_product = '[data-testid="inventory-stock-mapping__checklist__select-product]';
    this.product_list_product_name = '[data-testid="inventory-stock-mapping__text__product-name]';
    this.product_list_product_sku = '[data-testid="inventory-stock-mapping__text__product-sku]';
    this.product_list_available_stock = '[data-testid="inventory-stock-mapping__text__available-stock]';
    this.product_list_available_stock_error = '[data-testid="inventory-stock-mapping__label__available-stock-error]';
    this.product_list_offline_channel_stock = '[data-testid="inventory-stock-mapping__field__offline-channel-stock]';
    this.product_list_tokopedia_channel_stock = '[data-testid="inventory-stock-mapping__field__tokopedia-channel-stock]';
    this.product_list_shopee_channel_stock = '[data-testid="inventory-stock-mapping__field__shopee-channel-stock]';
    this.product_list_tiktok_channel_stock = '[data-testid="inventory-stock-mapping__field__offline-channel-stock]';
    this.product_list_available_variant = '[data-testid="inventory-stock-mapping__text__available-variant]';
    // product list - variant level
    this.select_variant_checklist = '[data-testid="inventory-stock-mapping__checklist__select-variant]';
    this.product_list_variant_name = '[data-testid="inventory-stock-mapping__text__variant-name]';
    this.product_list_variant_sku = '[data-testid="inventory-stock-mapping__text__variant-sku]';
    this.product_list_offline_channel_variant_stock = '[data-testid="inventory-stock-mapping__field__offline-channel-variant-stock]';
    this.product_list_tokopedia_channel_stock = '[data-testid="inventory-stock-mapping__field__tokopedia-channel-variant-stock]';
    this.product_list_shopee_channel_stock = '[data-testid="inventory-stock-mapping__field__shopee-channel-variant-stock]';
    this.product_list_tiktok_channel_stock = '[data-testid="inventory-stock-mapping__field__offline-channel-variant-stock]';
    // product list pagination
    this.product_list_previous_page = '[data-testid="inventory-stock-mapping__icon__previous-page]';
    this.product_list_next_page = '[data-testid="inventory-stock-mapping__icon__next-page]';
    // cancel and save button
    this.cancel_button = '[data-testid="inventory-stock-mapping__button__cancel]';
    this.save_button = '[data-testid="inventory-stock-mapping__button__save]';
}

}

module.exports = {ManagementInventoryStockMappingPage}
