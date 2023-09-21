const { expect } = require("@playwright/test");

class InventoryProductPage {

constructor(page) {
    this.page = page;
    // bread crumb
    this.breadcrumb_product_and_stock = '//*[@data-testid="breadcrumbs" and text()="Produk & Stok"]';
    this.breadcrumb_product_list = '//*[@data-testid="breadcrumbs" and text()="Daftar Produk"]'
    // Product list title
    this.product_list_title = '[data-testid="product-list__text__title"]';
    this.product_list_subtitle = '[data-testid="product-list__text__subtitle"]';
    this.product_list_add_new_button = '[data-testid="product-list__button__add-product"]';
    // sync snackbar
    this.success_notification_bar_title = '[data-testid="product-list__success-notification-bar__title"]';
    this.success_notification_bar_content = '[data-testid="product-list__success-notification-bar__content"]';
    this.product_list_sync_ongoing_title = '[data-testid="product-list__warning-notification-bar__title"]';
    this.prioduct_list_sync_ongoing_content = '[data-testid="product-list__warning-notification-bar__content"]';
    this.product_list_sync_button = '[data-testid="product-list__button__sync-button"]';
    this.product_list_total_product_found = '[data-testid="product-list__text__total-product"]';
    this.product_list_keyword_search = '[data-testid="product-list__field__keyword-search"]';
    // product list header
    this.product_list_name_header = '';
    this.product_list_variant_header = '';
    this.product_list_sales_price_header = '';
    this.product_list_last_transaction_header = '';
    this.product_list_marketplace_header = '';
    this.product_list_action_header = '';
    // product list content table 
    this.product_list_product_name = '[data-testid="product-list__text__product-name"]';
    this.product_list_product_sku = '[data-testid="product-list__text_product-sku"]';
    this.product_list_new_tag = '[data-testid="product-list__label__new-product"]';
    this.product_list_variant_name_1 = '[data-testid="product-list__text__variant-name-0"]';
    this.product_list_variant_name_2 = '[data-testid="product-list__text__variant-name-1"]';
    this.product_list_variant_name_3 = '[data-testid="product-list__text__variant-name-2"]';
    this.product_list_variant_sku_1 = '[data-testid="product-list__text__variant-sku-0"]';
    this.product_list_variant_sku_2 = '[data-testid="product-list__text__variant-sku-1"]';
    this.product_list_variant_sku_3 = '[data-testid="product-list__text__variant-sku-2"]';
    this.prodcut_list_show_all_variant = '[data-testid="product-list__button__show-all-variation"]';
    this.product_list_price_variant_1 = '[data-testid="product-list__text__sell-price-0"]';
    this.product_list_price_variant_2 = '[data-testid="product-list__text__sell-price-1"]';
    this.product_list_price_variant_3 = '[data-testid="product-list__text__sell-price-2"]';
    this.product_list_last_transaction_date_1 = '[data-testid="product-list__text__sell-price-0"]';
    this.product_list_last_transaction_date_2 = '[data-testid="product-list__text__sell-price-1"]';
    this.product_list_last_transaction_date_3 = '[data-testid="product-list__text__sell-price-2"]';
    this.product_list_offline_icon = '[data-testid="product-list__icon__offline"]';
    this.product_list_tokopedia = '[data-testid="product-list__icon__tokopedia"]';
    this.product_list_shopee = '[data-testid="product-list__icon__shopee"]';
    this.product_list_tiktok = '[data-testid="product-list__icon__tiktok"]';
    this.product_list_tokopedia_count = '[data-testid="product-list__text__tokopedia__product-count"]';
    this.product_list_shopee_count = '[data-testid="product-list__text__shopee__product-count"]';
    this.product_list_tiktok_count = '[data-testid="product-list__text__tiktok__product-count"]'
    // action button
    this.product_list_action_button = '[data-testid="product-list__button_select-product"]';
    this.product_list_edit_button = '[data-testid="product-list__button__edit-product"]';
    this.product_list_attach_button = '[data-testid="product-list__button__attach-product"]';
    // showing per page
    // pagination
}
    
async validateProductListInitialState(){
    await expect(this.page.locator(this.product_list_title)).toHaveText('Produk');
    await expect(this.page.locator(this.product_list_add_new_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_add_new_button)).toBeVisible();
    await expect(this.page.locator(this.save_button)).toBeDisabled();
}

async accessAddNewProduct(){
    await this.page.click(this.product_list_add_new_button);
    await expect(this.page).toHaveURL(/.*\/new-product/);
}
    
}
    
module.exports = {InventoryProductPage};