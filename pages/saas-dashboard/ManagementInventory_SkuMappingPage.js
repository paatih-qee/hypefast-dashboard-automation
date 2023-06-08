const { expect } = require("@playwright/test");

class ManagementInventorySkuMappingPage{

constructor(page){
    this.page = page;
    this.sku_mapping_title = '[data-testid="inventory-sku-mapping__text_title"]';
    this.sku_mapping_subtitle = '[data-testid="inventory-sku-mapping__text__subtitle"]';
    this.stock_in_button = '[data-testid="inventory-sku-mapping__button_stock-in"]';
    this.keyword_search_field = '[data-testid="inventory-sku-mapping__field__keyword-search"]';
    this.data_per_page_filter = '[data-testid="inventory-sku-mapping____dropdown__data-per-page-filter"]';
    this.data_per_page_10 = '[data-testid="inventory-sku-mapping____dropdown__data-per-page-filter"]>option[value="10"]';
    this.data_per_page_20 = '[data-testid="inventory-sku-mapping____dropdown__data-per-page-filter"]>option[value="20"]';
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
    await this.page.locator(this.sku_mapping_title).first().waitFor();
    await expect(this.page.locator(this.sku_mapping_title)).toHaveText('Pemetaan SKU');
    await expect(this.page.locator(this.stock_in_button)).toBeEnabled();
    await expect(this.page.locator(this.stock_in_button)).toHaveText('Stok Masuk');
}

async validateMelakaAndOfflineProduct(product){
    await expect(this.page.locator(this.product_list_melaka_name)).toHaveText(await product.name);
    await expect(this.page.locator(this.product_list_melaka_sku)).toHaveText("SKU: " +await product.product_sku);
    await expect(this.page.locator(this.product_list_offline_name)).toHaveText(await product.name);
    await expect(this.page.locator(this.product_list_offline_sku)).toHaveText("SKU: " +await product.product_sku);
}

async validateProductExistAllChannel(product){
    await this.page.fill(this.keyword_search_field, await product.name);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
    await this.validateMelakaAndOfflineProduct(product);
    await expect(this.page.locator(this.product_list_tokopedia_add_product_button)).not.toBeVisible();
    await expect(this.page.locator(this.product_list_shopee_add_product_button)).not.toBeVisible();
}

async validateProductOnlyExistMelaka(product){
    await this.page.fill(this.keyword_search_field, await product.name);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
    await this.validateMelakaAndOfflineProduct(product);
    await expect(this.page.locator(this.product_list_tokopedia_add_product_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_shopee_add_product_button)).toBeVisible();
}

async validateProductExistShopee(product){
    await this.page.fill(this.keyword_search_field, await product.name);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
    await this.validateMelakaAndOfflineProduct(product);
    await expect(this.page.locator(this.product_list_tokopedia_add_product_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_shopee_add_product_button)).not.toBeVisible();
    await expect(this.page.locator(this.product_list_shopee_name)).toHaveText(await product.name);
    await expect(this.page.locator(this.product_list_shopee_sku)).toHaveText("SKU: " +await product.product_sku);
}

async validateProductExistTokopedia(product){
    await this.page.fill(this.keyword_search_field, await product.name);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
    await this.validateMelakaAndOfflineProduct(product);
    await expect(this.page.locator(this.product_list_tokopedia_add_product_button)).not.toBeVisible();
    await expect(this.page.locator(this.product_list_shopee_add_product_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_tokopedia_name)).toHaveText(await product.name);
    await expect(this.page.locator(this.product_list_tokopedia_sku)).toHaveText("SKU: " +await product.product_sku);
}

async validateClickActionButtonTokopedia(){
    await this.page.click(this.product_list_tokopedia_action_button);
    await expect(this.page.locator(this.product_list_tokopedia_see_product_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_tokopedia_edit_product_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_tokopedia_delete_product_button)).toBeVisible();
    await this.page.click(this.product_list_tokopedia_action_button);
}

async validateSeeDetailTokopedia(){
    await this.page.click(this.product_list_tokopedia_see_product_button);
    // validate new tab redirect to product list (buyer view)
}

async validateEditTokopedia(){
    await this.page.click(this.product_list_tokopedia_action_button);
    await this.page.click(this.product_list_tokopedia_edit_product_button);
    // validate new tab redirect to tokopedia seller page, product page
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
    ]);
    await newPage.waitForLoadState();
    const url=await newPage.url();//get the url of the current page
    expect(url).toContain("manage-product");
    expect(url).toContain("seller.tokopedia");
    //await expect(newPage).toHaveURL(/.*manage-product$/);
    //await expect(newPage).toHaveURL('https://seller.tokopedia.com/manage-product');
    await newPage.close();
    await this.page.click(this.product_list_tokopedia_action_button);
}

async validateDeleteTokopedia(){
    await this.page.click(this.product_list_tokopedia_action_button);
    await this.page.click(this.product_list_tokopedia_delete_product_button);
    // validate redirect to tokopedia seller page, product page
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
    ]);
    await newPage.waitForLoadState();
    const url=await newPage.url();//get the url of the current page
    expect(url).toContain("manage-product");
    expect(url).toContain("seller.tokopedia");
    // await expect(newPage).toHaveURL(/.*\/manage-product/);
    // await expect(newPage).toHaveURL('https://seller.tokopedia.com/manage-product');
    await newPage.close();
    await this.page.click(this.product_list_tokopedia_action_button);
}

async validateClickActionButtonShopee(){
    await this.page.click(this.product_list_shopee_action_button);
    await expect(this.page.locator(this.product_list_shopee_see_product_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_shopee_edit_product_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_shopee_delete_product_button)).toBeVisible();
    await this.page.click(this.product_list_shopee_action_button);
}

async validateSeeDetailShopee(){
    await this.page.click(this.product_list_shopee_see_product_button);
    // validate new tab redirect to product list (buyer view)
}

async validateEditShopee(){
    await this.page.click(this.product_list_shopee_action_button);
    await this.page.click(this.product_list_shopee_edit_product_button);
    // validate new tab redirect to shopee seller page, product page
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
    ]);
    await newPage.waitForLoadState();
    await this.page.waitForTimeout(2000);
    await expect(newPage.locator('[placeholder="No. Handphone/Username/Email"]')).toBeVisible();
    await expect(newPage.locator('[placeholder="Password"]')).toBeVisible();
    //await newPage.close();
    await this.page.click(this.product_list_shopee_action_button);
}

async validateDeleteShopee(){
    await this.page.click(this.product_list_shopee_action_button);
    await this.page.click(this.product_list_shopee_delete_product_button);
    // validate redirect to shopee seller page, product page
    const [newPage1] = await Promise.all([
        this.page.waitForEvent('popup'),
    ]);
    await newPage1.waitForLoadState();
    await this.page.waitForTimeout(2000);
    await expect(newPage1.locator('[placeholder="No. Handphone/Username/Email"]')).toBeVisible();
    await expect(newPage1.locator('[placeholder="Password"]')).toBeVisible();
    //await newPage1.close();
    await this.page.click(this.product_list_shopee_action_button);
}

async goToShopeeEdit(){
    await this.page.click(this.product_list_shopee_action_button);
    await this.page.click(this.product_list_shopee_edit_product_button);
    await this.page.click(this.product_list_shopee_action_button);
    return await this.page.context().waitForEvent('page');
}

async validateShopeeEdit(newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator('[placeholder="No. Handphone/Username/Email"]')).toBeVisible();
    await expect(this.page.locator('[placeholder="Password"]')).toBeVisible();
    //await this.page.close();
    //await this.page.waitForTimeout(2000);
}

async goToShopeeDelete(){
    await this.page.click(this.product_list_shopee_action_button);
    await this.page.click(this.product_list_shopee_delete_product_button);
    await this.page.click(this.product_list_shopee_action_button);
    return await this.page.context().waitForEvent('page');
}

async validateShopeeDelete(newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator('[placeholder="No. Handphone/Username/Email"]')).toBeVisible();
    await expect(this.page.locator('[placeholder="Password"]')).toBeVisible();
}

async validateShopeeProduct(product){
    await expect(this.page.locator(this.product_list_shopee_name)).toHaveText(await product.name);
    await expect(this.page.locator(this.product_list_shopee_sku)).toHaveText("SKU: " +await product.product_sku);
    await this.validateClickActionButtonShopee();
}

async validateTokopediaProduct(product){
    await expect(this.page.locator(this.product_list_tokopedia_name)).toHaveText(await product.name);
    await expect(this.page.locator(this.product_list_tokopedia_sku)).toHaveText("SKU: " +await product.product_sku);
    await this.validateClickActionButtonTokopedia();
}

async validateAllChannelProduct(product){
    await this.validateBasicSKUStaticPage();
    await this.validateProductExistAllChannel(product);
    await this.validateMelakaAndOfflineProduct(product);
    await this.validateShopeeProduct(product);
    await this.validateTokopediaProduct(product);
}

async validateMelakaTokopediaProduct(product){
    await this.validateBasicSKUStaticPage();
    await this.validateProductExistTokopedia(product);
}

async validateMelakaShopeeProduct(product){
    await this.validateBasicSKUStaticPage();
    await this.validateProductExistShopee(product);
}

async validateOnlyMelakaProduct(product){
    await this.validateBasicSKUStaticPage();
    await this.page.fill(this.keyword_search_field, await product.name);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
    await this.validateMelakaAndOfflineProduct(product);
    await expect(this.page.locator(this.product_list_tokopedia_add_product_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_shopee_add_product_button)).toBeVisible();
}

async validateShowProductPerPage(){
    // default showing 10
    await expect(this.page.locator(this.product_list_melaka_name+">> nth=9")).toBeVisible();
    await expect(this.page.locator(this.product_list_melaka_name+">> nth=10")).not.toBeVisible();
    await this.page.locator(this.data_per_page_filter).selectOption('20');
    await this.page.waitForTimeout(1000);
    await expect(this.page.locator(this.product_list_melaka_name+">> nth=19")).toBeVisible();
    await expect(this.page.locator(this.product_list_melaka_name+">> nth=20")).not.toBeVisible();
    await this.page.locator(this.data_per_page_filter).selectOption('50');
    await this.page.waitForTimeout(1000);
    await expect(this.page.locator(this.product_list_melaka_name+">> nth=49")).toBeVisible();
    await expect(this.page.locator(this.product_list_melaka_name+">> nth=50")).not.toBeVisible();
}

}

module.exports = {ManagementInventorySkuMappingPage}