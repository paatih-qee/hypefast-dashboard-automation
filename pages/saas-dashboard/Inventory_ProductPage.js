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
    this.product_list_melaka_market ='[data-testid="product-list__icon__melaka_market"]';
    this.product_list_tokopedia_count = '[data-testid="product-list__text__tokopedia__product-count"]';
    this.product_list_shopee_count = '[data-testid="product-list__text__shopee__product-count"]';
    this.product_list_tiktok_count = '[data-testid="product-list__text__tiktok__product-count"]'
    // action button
    this.product_list_action_button = '[data-testid="product-list__button_select-product"]';
    this.product_list_edit_button = '[data-testid="product-list__button__edit-product"]';
    this.product_list_attach_button = '[data-testid="product-list__button__attach-product"]';
    // showing per page
    // pagination
    // problematic variant tag
    this.product_list_problematic_variant = '[data-testid="product-list__label__problematic-variant"]';
    // pop up attach
    this.popup_attach_title = '[data-testid="attach-product-modal__title"]';
    this.popup_attach_description = '[data-testid="attach-product-modal__text__description"]';
    this.popup_attach_master_product_name = '[data-testid="attach-product-modal__text__product-name"]';
    this.popup_attach_master_product_sku = '[data-testid="attach-product-modal__text__product-sku"]';
    this.select_shop_dropdown = '[data-testid="attach-product-modal__field__select-marketplace"]';
    this.popup_search_keyword = '[data-testid="attach-product-modal__field__search"]';
    this.popup_select_product_attach = '[data-testid="master-product-list__button__action"]';
    this.popup_submit_attach_button = '[data-testid="attach-product-modal__button__submit"]';
    this.popup_attach_product_to_name = '[data-testid="master-product-list__text__product-name"]';
    this.popup_attach_product_to_sku = '[data-testid="master-product-list__text_product-sku"]';
    this.snackbar_success_attach = '[data-testid="attach-product-modal__snackbar__success-attach"]';
    // filter and popup
    this.filter_button = '[data-testid="product-list__button__filter-button"]';
    this.popup_filter_title = '[data-testid="product-list__title"]';
    this.popup_filter_channel_dropdown = '[data-testid="product-list__field__popup-filter-online-shop"]';
    this.popup_filter_reset = '[data-testid="product-list__button__popup-filter-reset"]';
    this.popup_filter_cancel = '[data-testid="product-list__button__popup-filter-cancel"]';
    this.popup_filter_submit = '[data-testid="product-list__button__popup-filter-apply"]';
    this.popup_shop_channel_selection_shopee = '[data-testid="product-list__text__popup-filter-online-shop-shopee-adii-shop"]';
    this.popup_shop_channel_selection_tokopedia = '[data-testid="product-list__text__popup-filter-online-shop-tokopedia-sellerapi-saas-staging"]';
    this.popup_tokopedia_channel = '[data-testid="product-list__text__popup-filter-online-shop-tokopedia"]';
    this.popup_shopee_channel = '[data-testid="product-list__text__popup-filter-online-shop-shopee"]';
    this.popup_tiktok_channel = '[data-testid="product-list__text__popup-filter-online-shop-tiktok"]';
    this.popup_melaka_market_channel = '[data-testid="product-list__text__popup-filter-online-shop-melaka_market"]';
    // not found
    this.search_not_found = '[data-testid="product-list__title__empty-state"]';
    this.sync_empty_state_button = '[data-testid="product-list__button__sync-product"]';
    // gudangio integration
    this.add_product_popup_title = '[data-testid="__title"]';
    this.add_product_popup_tambah_manual = '[data-testid="add-product-modal__radio-button-tambah-manual"]';
    this.add_product_popup_upload_file = '[data-testid="add-product-modal__radio-button__upload-file"]';
    this.add_product_popup_lanjutkan_button = '[data-testid="add-product-modal__button__submit"]';
    this.add_product_popup_file = '[id="productData"]';
    this.add_product_popup_file_name = '[data-testid="add-product-modal__text__file-name"]';
    this.add_product_popup_content = '[data-testid="add-product-modal__text__upload-file"]';
    // ekspor produk
    this.export_product_button = '[data-testid="product-list__button__export"]';
    this.export_product_popup_title = '[data-testid="product-list__export-modal__title"]';
    this.export_product_popup_mp = '[data-testid="product-list__export-modal__text__selected-shop"]';
    this.export_product_popup_total_product = '[data-testid="product-list__export-modal__total-product"]';
    this.export_product_popup_dropdown = '[data-testid="product-list__export-modal__dropdown_format"]';
    this.export_product_popup_select_gudang = '[data-testid="format__dropdown-option_gudang-io"]';
    this.export_product_popup_select_melaka = '[data-testid="format__dropdown-option_melaka"]';
    this.export_product_popup_cancel = '[data-testid="product-list__export-modal__button-cancel"]';
    this.export_product_popup_export_now = '[data-testid="product-list__export-modal__button-export"]';
    this.export_product_popup_alert_title = '[data-testid="product-list__export-modal__alert__title"]';
    this.export_product_popup_alert_content = '[data-testid="product-list__export-modal__alert__content"]';
    this.import_snackbar_onprogress = '[data-testid="upload-on-progress__snackbar__success__message"]';
    // action mobile
    this.mobile_product_action = '[data-testid="product-list__select-more__button"]';
}
    
async validateProductListInitialState(){
    await expect(this.page.locator(this.product_list_title)).toHaveText('Produk', {timeout:10000});
    await expect(this.page.locator(this.product_list_add_new_button)).toBeVisible();
}

async accessAddNewProduct(){
    await this.page.click(this.product_list_add_new_button);
    await expect(this.page.locator(this.add_product_popup_title)).toBeVisible();
    await expect(this.page.locator(this.add_product_popup_title)).toHaveText('Tambah Produk');
    await this.page.click(this.add_product_popup_tambah_manual);
    await this.page.click(this.add_product_popup_lanjutkan_button);
    await expect(this.page).toHaveURL(/.*\/new-product/);
}

async searchProductByName(product){
    await this.page.fill(this.product_list_keyword_search, product.name || product, {timeout:5000})
    await this.validateProductSearch(product);
    await this.page.waitForTimeout(2000);
}

async searchProductBySku(product){
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.product_list_keyword_search, product.product_sku || product, {timeout:5000})
    await this.validateProductSearch(product);
}

async validateProductSearch(product) {
    await expect(this.page.locator(this.product_list_product_name).nth(0)).toHaveText(product.name);
    await expect(this.page.locator(this.product_list_product_sku).nth(0)).toContainText(product.product_sku);
}

async accessEditProduct(){
    try {
        await expect(this.page.locator(this.product_list_action_button)).toBeVisible({timeout:5000});
        await this.page.click(this.product_list_action_button);
    } catch (error) {
        await expect(this.page.locator(this.mobile_product_action)).toBeVisible({timeout:5000});
        await this.page.click(this.mobile_product_action);
    }
    await expect(this.page.locator(this.product_list_edit_button)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.product_list_attach_button)).toBeVisible();
    await this.page.click(this.product_list_edit_button);
}

async accessEditMMProduct(){
    try {
        await expect(this.page.locator(this.product_list_action_button)).toBeVisible({timeout:5000});
        await this.page.click(this.product_list_action_button);
    } catch (error) {
        await expect(this.page.locator(this.mobile_product_action)).toBeVisible({timeout:5000});
        await this.page.click(this.mobile_product_action);
    }
    await expect(this.page.locator(this.product_list_edit_button)).toBeVisible();
    await expect(this.page.locator(this.product_list_attach_button)).toBeVisible();
    await this.page.click(this.product_list_edit_button);
    await this.page.waitForTimeout(2000);
}

async validateProductWithoutVariant(product){
    await this.validateProductSearch(product);
    await this.page.waitForTimeout(1000);
    await expect(this.page.locator(this.product_list_variant_name_1)).toHaveText(product.name)
    await expect(this.page.locator(this.product_list_variant_sku_1)).toHaveText(product.product_sku)
}

async validateProductShopChannel(marketplace){
    switch (marketplace){
        case ('shopee'):
            await expect(this.page.locator(this.product_list_shopee)).toBeVisible();
            break;
        case ('tokopedia'):
            await expect(this.page.locator(this.product_list_tokopedia)).toBeVisible();
            break;
        case ('tiktok'):
            await expect(this.page.locator(this.product_list_tiktok)).toBeVisible();
            break;
        case ('melakamarket'):
            await expect(this.page.locator(this.product_list_melaka_market)).toBeVisible();
            break;
        case ('offline'):
            await expect(this.page.locator(this.product_list_offline_icon)).toBeVisible();
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }
}

async validateProductNoShopChannel(marketplace){
    switch (marketplace){
        case ('shopee'):
            await expect(this.page.locator(this.product_list_shopee)).not.toBeVisible();
            break;
        case ('tokopedia'):
            await expect(this.page.locator(this.product_list_tokopedia)).not.toBeVisible();
            break;
        case ('tiktok'):
            await expect(this.page.locator(this.product_list_tiktok)).not.toBeVisible();
            break;
        case ('melakamarket'):
            await expect(this.page.locator(this.product_list_melaka_market)).not.toBeVisible();
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }
}

async validateProblematicVariant(){
    await expect(this.page.locator(this.product_list_problematic_variant)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.product_list_problematic_variant)).toHaveText('Variasi bermasalah');
    try {
        await expect(this.page.locator(this.product_list_action_button)).toBeVisible({timeout:5000});
        await this.page.click(this.product_list_action_button);
    } catch (error) {
        await expect(this.page.locator(this.mobile_product_action)).toBeVisible({timeout:5000});
        await this.page.click(this.mobile_product_action);
    }
    await expect(this.page.locator(this.product_list_attach_button)).toBeDisabled({timeout:10000});
    await expect(this.page.locator(this.product_list_edit_button)).toBeEnabled();
}

async accessAttach(){
    await this.page.waitForTimeout(1000);
    try {
        await expect(this.page.locator(this.product_list_action_button)).toBeVisible({timeout:5000});
        await this.page.click(this.product_list_action_button);
    } catch (error) {
        await expect(this.page.locator(this.mobile_product_action)).toBeVisible({timeout:5000});
        await this.page.click(this.mobile_product_action);
    }
    await this.page.click(this.product_list_attach_button);
    await expect(this.page.locator(this.popup_attach_title)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.popup_attach_title)).toHaveText('Ikat Produk Lain ke Master Produk Ini');
    await expect(this.page.locator(this.popup_attach_description)).toHaveText('Produk diikat agar pengaturan stok tergabung.');
}

async attachProduct(shop, product){
    await this.selectShopAndProduct(shop,product);
    await this.validateProductToAttach(product);
    await this.page.click(this.popup_submit_attach_button);
    await expect(this.page.locator(this.snackbar_success_attach)).toBeVisible({timeout:25000});
}

async selectShopAndProduct(shop, product){
    await this.page.click(this.select_shop_dropdown);
    await this.page.getByText(await shop).click();
    await this.page.fill(this.popup_search_keyword, await product.product_sku);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.popup_select_product_attach);
    await expect(this.page.locator(this.popup_submit_attach_button)).toBeEnabled({timeout:5000});
}

async validateProductToAttach(product){
    await expect(this.page.locator(this.popup_attach_product_to_name)).toHaveText(await product.name);
    await expect(this.page.locator(this.popup_attach_product_to_sku)).toHaveText("Kode SKU: "+await product.product_sku);
}

async accessFilter(){
    await expect(this.page.locator(this.filter_button)).toBeVisible({timeout:10000});
    await this.page.click(this.filter_button);
    await expect(this.page.locator(this.popup_filter_title)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.popup_filter_title)).toHaveText("Filter");
}

async selectChannelFilter(marketplace,shop){
    await this.page.click(this.popup_filter_channel_dropdown);
    await this.page.waitForTimeout(1000);
    switch (marketplace){
        case ('shopee'):
            await expect(this.page.locator(this.popup_shopee_channel)).toBeVisible({timeout:10000});
            break;
        case ('tokopedia'):
            await expect(this.page.locator(this.popup_tokopedia_channel)).toBeVisible({timeout:10000});
            break;
        case ('tiktok'):
            await expect(this.page.locator(this.popup_tiktok_channel)).toBeVisible({timeout:10000});
            break;
        case ('melakamarket'):
            await expect(this.page.locator(this.popup_melaka_market_channel)).toBeVisible({timeout:10000});
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melakamarket');
    
    }
    await expect(this.page.getByText(await shop)).toBeVisible();
    await this.page.getByText(await shop).click();
    await this.page.click(this.popup_filter_channel_dropdown);
    await this.page.waitForTimeout(1000);
}

async submitFilter(){
    await this.page.click(this.popup_filter_submit, {timeout:10000});
    await expect(this.page.locator(this.popup_filter_title)).not.toBeVisible({timeout:10000});
}

async validateFilterChannel(marketplace){
    switch (marketplace){
        case ('shopee'):
            await expect(this.page.locator(this.product_list_shopee).nth(0)).toBeVisible();
            break;
        case ('tokopedia'):
            await expect(this.page.locator(this.product_list_tokopedia).nth(0)).toBeVisible();
            break;
        case ('tiktok'):
            await expect(this.page.locator(this.product_list_tiktok).nth(0)).toBeVisible();
            break;
        case ('melakamarket'):
            await expect(this.page.locator(this.product_list_melaka_market).nth(0)).toBeVisible();
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }
}

async validateResetFilter(){
    await this.accessFilter();
    await this.page.click(this.popup_filter_reset);
    await expect(this.page.locator(this.popup_filter_title)).not.toBeVisible({timeout:10000});
}

async validateSearchNotFound(product){
    await this.page.fill(this.product_list_keyword_search, product.name || product, {timeout:5000})
    await expect(this.page.locator(this.search_not_found)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.search_not_found)).toHaveText('Maaf, tidak ada hasil yang ditampilkan');
}

async validateAllButtonsAreDisabled(){
    await expect(this.page.locator(this.product_list_add_new_button)).toBeDisabled();
    await expect(this.page.locator(this.product_list_sync_button)).toBeDisabled();
    await expect(this.page.locator(this.product_list_action_button).first()).toBeDisabled();
}

async validateEmptyStateAllButtonsAreDisabled(){
    await expect(this.page.locator(this.product_list_add_new_button).nth(0)).toBeDisabled();
    await expect(this.page.locator(this.product_list_add_new_button).nth(1)).toBeDisabled();
    // Error
    // await this.page.waitForSelector(this.sync_empty_state_button);
    // await expect(this.page.locator(this.sync_empty_state_button)).toBeDisabled();
}

async accessExport(){
    await expect(this.page.locator(this.export_product_button)).toBeVisible({timeout:10000});
    await this.page.click(this.export_product_button);
    await expect(this.page.locator(this.export_product_popup_title)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.export_product_popup_title)).toHaveText("Ekspor Data Produk");
}

async validateTotalProductListExport(){
    await expect(this.page.locator(this.product_list_total_product_found)).toBeVisible({timeout:10000});
    const get_total_product = await this.page.locator(this.product_list_total_product_found).textContent();
    const total_product = get_total_product.replace('Produk yang ditemukan:', '').replace(' ', '');
    // access export
    await this.accessExport();
    await expect(this.page.locator(this.export_product_popup_total_product)).toContainText(total_product);
}

async validateExportSelection(){
    await this.page.click(this.export_product_popup_dropdown);
    await expect(this.page.locator(this.export_product_popup_select_gudang)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.export_product_popup_select_melaka)).toBeDisabled({timeout:10000});
    await this.page.click(this.export_product_popup_select_gudang);
    await expect(this.page.locator(this.export_product_popup_alert_title)).toHaveText("Info Penting!");
    // await expect(this.page.locator(this.export_product_popup_alert_content)).toHaveText("Data yang di-ekspor menyesuaikan dengan format .xlsx di Gudang.io.");
    await expect(this.page.locator(this.export_product_popup_alert_content)).toHaveText("Data yang di-export menyesuaikan dengan format .csv di Gudang.io.");
}

async searchProductNotFound(product){
    await this.page.fill(this.product_list_keyword_search, product.name || product, {timeout:5000})
    await this.page.waitForTimeout(2000);
}

async validateExportNoProduct(){
    await expect(this.page.locator(this.export_product_popup_total_product)).toHaveText('0 data');
    await expect(this.page.locator(this.export_product_popup_export_now)).toBeDisabled({timeout:10000});
    await expect(this.page.locator(this.export_product_popup_cancel)).toBeEnabled();
    await this.page.click(this.export_product_popup_cancel);
    await expect(this.page.locator(this.export_product_popup_alert_title)).not.toBeVisible({timeout:10000});
}

async uploadFile(path){
    // upload file
    await this.page.locator(this.add_product_popup_file).setInputFiles(path);
}

async validateUploadProduct(path,filename){
    await this.uploadFile(path);
    await expect(this.page.locator(this.add_product_popup_file_name)).toHaveText(filename);
    await this.page.click(this.add_product_popup_lanjutkan_button);
}

async accessImportProduct(){
    await this.page.click(this.product_list_add_new_button);
    await expect(this.page.locator(this.add_product_popup_title)).toBeVisible();
    await expect(this.page.locator(this.add_product_popup_title)).toHaveText('Tambah Produk');
    await this.page.click(this.add_product_popup_upload_file);
    await expect(this.page.locator(this.add_product_popup_content)).toBeVisible();
}

async validateImportOnProgress(){
    await expect(this.page.locator(this.import_snackbar_onprogress)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.import_snackbar_onprogress)).toHaveText('File sedang di-upload, harap cek email secara berkala untuk melihat hasil.');
    await expect(this.page.locator(this.product_list_add_new_button)).toBeDisabled();
    await expect(this.page.locator(this.add_product_popup_title)).not.toBeVisible();
}

}
    
module.exports = {InventoryProductPage};