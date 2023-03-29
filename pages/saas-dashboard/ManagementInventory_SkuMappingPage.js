const { expect } = require("@playwright/test");

class ManagementInventorySkuMappingPage{

constructor(page){
    this.page = page;
    this.sku_mapping_title = '[data-testid="inventory-sku-mapping__text__title"]';
    this.sku_mapping_subtitle = '[data-testid="inventory-sku-mapping__text__subtitle"]';
    this.stock_in_button = '[data-testid="inventory-sku-mapping__button__stock-in"]';
    this.keyword_search_field = '[data-testid="inventory-sku-mapping__field__keyword-search"]';
    this.data_per_page_filter = '[data-testid="inventory-sku-mapping__dropdown__data-per-page-filter"]';
    this.data_per_page_10 = '[data-testid="inventory-sku-mapping__dropdown__data-per-page-10"]';
    this.data_per_page_20 = '[data-testid="inventory-sku-mapping__dropdown__data-per-page-20"]';
    // pagination
    this.product_list_previous_page = '[data-testid="inventory-sku-mapping__icon__previous-page]';
    this.product_list_next_page = '[data-testid="inventory-sku-mapping__icon__next-page]';
    // melaka product
    this.product_list_melaka_name = '[data-testid="inventory-sku-mapping__text__melaka-product-name"]';
    this.product_list_melaka_sku = '[data-testid="inventory-sku-mapping__text__melaka-product-sku"]';
    this.product_list_melaka_action_button = '[data-testid="inventory-sku-mapping__button__melaka-action"]';
    // offline product
    this.product_list_offline_name = '[data-testid="inventory-sku-mapping__text__offline-product-name"]';
    this.product_list_offline_sku = '[data-testid="inventory-sku-mapping__text__offline-product-sku"]';
    this.product_list_offline_action_button = '[data-testid="inventory-sku-mapping__button__offline-action"]';
    this.product_list_offline_tooltip = '[data-testid="inventory-sku-mapping__tooltip__offline"]';
    this.product_list_offline_tooltip_wording = '[data-testid="inventory-sku-mapping__tooltip__offline-wording"]';
    this.product_list_offline_add_product_button = '[data-testid="inventory-sku-mapping__button__offline-add-product"]';
    // tokopedia product
    this.product_list_tokopedia_name = '[data-testid="inventory-sku-mapping__text__tokopedia-product-name"]';
    this.product_list_tokopedia_sku = '[data-testid="inventory-sku-mapping__text__tokopedia-product-sku"]';
    this.product_list_tokopedia_action_button = '[data-testid="inventory-sku-mapping__button__tokopedia-action"]';
    this.product_list_tokopedia_add_product_button = '[data-testid="inventory-sku-mapping__button__tokopedia-add-product"]';
    this.product_list_tokopedia_see_product_button = '[data-testid="inventory-sku-mapping__button__tokopedia-see-product"]';
    this.product_list_tokopedia_edit_product_button = '[data-testid="inventory-sku-mapping__button__tokopedia-edit-product"]';
    this.product_list_tokopedia_delete_product_button = '[data-testid="inventory-sku-mapping__button__tokopedia-delete-product"]';
    // shopee product
    this.product_list_shopee_name = '[data-testid="inventory-sku-mapping__text__shopee-product-name"]';
    this.product_list_shopee_sku = '[data-testid="inventory-sku-mapping__text__shopee-product-sku"]';
    this.product_list_shopee_action_button = '[data-testid="inventory-sku-mapping__button__shopee-action"]';
    this.product_list_shopee_add_product_button = '[data-testid="inventory-sku-mapping__button__shopee-add-product"]';
    this.product_list_shopee_see_product_button = '[data-testid="inventory-sku-mapping__button__shopee-see-product"]';
    this.product_list_shopee_edit_product_button = '[data-testid="inventory-sku-mapping__button__shopee-edit-product"]';
    this.product_list_shopee_delete_product_button = '[data-testid="inventory-sku-mapping__button__shopee-delete-product"]';
    // tiktok product
    this.product_list_tiktok_name = '[data-testid="inventory-sku-mapping__text__tiktok-product-name"]';
    this.product_list_tiktok_sku = '[data-testid="inventory-sku-mapping__text__tiktok-product-sku"]';
    this.product_list_tiktok_action_button = '[data-testid="inventory-sku-mapping__button__tiktok-action"]';
    this.product_list_tiktok_add_product_button = '[data-testid="inventory-sku-mapping__button__tiktok-add-product"]';
    this.product_list_tiktok_edit_product_button = '[data-testid="inventory-sku-mapping__button__tiktok-edit-product"]';
    this.product_list_tiktok_delete_product_button = '[data-testid="inventory-sku-mapping__button__tiktok-delete-product"]';
    // snack bar
    this.sku_mapping_snackbar = '[data-testid="inventory-sku-mapping__text__sku-mapping-snackbar"]';
}

async validateBasicSKUStaticPage(){
    await expect(this.page.locator(this.sku_mapping_title)).toHaveText('Pemetaan SKU');
    await expect(this.page.locator(this.stock_in_button)).toBeEnabled();
    await expect(this.page.locator(this.stock_in_button)).toHaveText('Stok Masuk');
}

async validateMelakaAndOfflineProduct(product){
    await expect(this.page.locator(this.product_list_melaka_name)).toHaveText(await product.name);
    await expect(this.page.locator(this.product_list_melaka_sku)).toHaveText(await product.product_sku);
    await expect(this.page.locator(this.product_list_offline_name)).toHaveText(await product.name);
    await expect(this.page.locator(this.product_list_offline_sku)).toHaveText(await product.product_sku);
}

async validateProductExistAllChannel(product){
    await this.page.fill(this.keyword_search_field, await product.name);
    await this.validateMelakaAndOfflineProduct(product);
    await expect(this.page.locator(this.product_list_tokopedia_add_product_button)).not.toBeVisible();
    await expect(this.page.locator(this.product_list_shopee_add_product_button)).not.toBeVisible();
}

async validateProductOnlyExistMelaka(product){
    await this.page.fill(this.keyword_search_field, await product.name);
    await this.validateMelakaAndOfflineProduct(product);
    await expect(this.page.locator(this.product_list_tokopedia_add_product_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_shopee_add_product_button)).toBeVisible();
}

async validateProductExistShopee(product){
    await this.page.fill(this.keyword_search_field, await product.name);
    await this.validateMelakaAndOfflineProduct(product);
    await expect(this.page.locator(this.product_list_tokopedia_add_product_button)).not.toBeVisible();
    await expect(this.page.locator(this.product_list_shopee_add_product_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_shopee_name)).toHaveText(await product.name);
    await expect(this.page.locator(this.product_list_shopee_sku)).toHaveText(await product.product_sku);
}

async validateProductExistTokopedia(product){
    await this.page.fill(this.keyword_search_field, await product.name);
    await this.validateMelakaAndOfflineProduct(product);
    await expect(this.page.locator(this.product_list_tokopedia_add_product_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_shopee_add_product_button)).not.toBeVisible();
    await expect(this.page.locator(this.product_list_tokopedia_name)).toHaveText(await product.name);
    await expect(this.page.locator(this.product_list_tokopedia_sku)).toHaveText(await product.product_sku);
}

async validateClickActionButtonTokopedia(){
    await this.page.click(this.product_list_tokopedia_action_button);
    await expect(this.page.locator(this.product_list_tokopedia_see_product_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_tokopedia_edit_product_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_tokopedia_delete_product_button)).toBeVisible();
}

async validateSeeDetailTokopedia(){
    await this.page.click(this.product_list_tokopedia_see_product_button);
    // validate new tab redirect to product list (buyer view)
}

async validateEditTokopedia(){
    await this.page.click(this.product_list_tokopedia_edit_product_button);
    // validate new tab redirect to tokopedia seller page, product page
}

async validateDeleteTokopedia(){
    await this.page.click(this.product_list_tokopedia_delete_product_button);
    // validate redirect to tokopedia seller page, product page
}

async validateClickActionButtonShopee(){
    await this.page.click(this.product_list_shopee_action_button);
    await expect(this.page.locator(this.product_list_shopee_see_product_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_shopee_add_product_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_shopee_delete_product_button)).toBeVisible();
}

async validateSeeDetailShopee(){
    await this.page.click(this.product_list_shopee_see_product_button);
    // validate new tab redirect to product list (buyer view)
}

async validateEditShopee(){
    await this.page.click(this.product_list_shopee_edit_product_button);
    // validate new tab redirect to shopee seller page, product page
}

async validateDeleteShopee(){
    await this.page.click(this.product_list_shopee_delete_product_button);
    // validate redirect to shopee seller page, product page
}

}

module.exports = {ManagementInventorySkuMappingPage}