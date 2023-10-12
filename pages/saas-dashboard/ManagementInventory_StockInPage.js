const { expect } = require("@playwright/test");

class ManagementInventoryStockInPage {

constructor(page) {
    this.page = page;
    this.stock_in_title = '[data-testid="inventory-stock-in__text__title"]';
    this.stock_in_subtitle = '[data-testid="inventory-stock-in__text__subtitle"]';
    // first field
    this.warehouse_title = '[data-testid="inventory-stock-in__text__warehouse-title"]';
    this.warehouse_value = '[data-testid="inventory-stock-in__text-field__warehouse-value"]';
    this.category_activity_title = '[data-testid="inventory-stock-in__text__category-activity-title"]';
    this.category_activity_dropdown = '[data-testid="inventory-stock-in__dropdown__category-activity"]';
    this.category_selected = '//div[@data-testid="inventory-stock-in__dropdown__category-activity"]/descendant::*[text()="Stock Masuk/ Pembelian"]';
    this.category_activity_dropdown_list = '[data-testid="inventory-stock-in__text__category-activity-list"]';
    this.activity_date_title = '[data-testid="inventory-stock-in__text__activity-date-title"]';
    this.activity_date_value = '[data-testid="inventory-stock-in__date-picker__activity-date"]';
    this.activity_date_error = '[data-testid="inventory-stock-in__date-picker__activity-date__error"]';
    this.target_channel_title = '[data-testid="inventory-stock-in__text__target-channel-title"]';
    this.target_channel_toggle = '[data-testid="inventory-stock-in__toggle__target-channel"]';
    this.target_channel_list_offline = '[data-testid="inventory-stock-in__checklist__target-channel-offline"]';
    this.target_channel_list_tokopedia = '[data-testid="inventory-stock-in__checklist__target-channel-tokopedia"]';
    this.target_channel_list_Melaka_Market = '[data-testid="inventory-stock-in__checklist__target-channel-melaka_market"]';
    this.target_channel_list_shopee = '[data-testid="inventory-stock-in__checklist__target-channel-shopee"]';
    this.saving_notes_title = '[data-testid="inventory-stock-in__text__saving-notes-title"]';
    this.saving_notes_subtitle = '[data-testid="inventory-stock-in__text__saving-notes-subtitle"]';
    this.saving_notes_value = '[data-testid="inventory-stock-in__field__saving-notes"]';
    this.selected_product_title = '[data-testid="inventory-stock-in__text__selected-product-title"]';
    this.selected_product_content = '[data-testid="inventory-stock-in__text__selected-product-content"]';
    this.keyword_search_field = '[data-testid="inventory-stock-in-product-list__keyword-search"]';
    this.add_sku_master = '[data-testid="promotion__button__buat_promosi_baru"]';
    this.add_sku_master_product_list = '[data-testid="inventory-stock-in__button__add-sku-master-product-list"]';
    this.import_order_button = '[data-testid="inventory-stock-in__button__import-order"]';
    // add sku master popup
    this.popup_add_product_title = '[data-testid="popup-add-product-stock-in__text__title"]';
    this.popup_add_product_close_icon = '[data-testid="popup-add-product-stock-in__icon__close"]';
    this.popup_add_product_keyword_search = '[data-testid="popup-add-product-stock-in__field__keyword-search"]';
    this.popup_add_product_select_all = '[data-testid="popup-add-product-stock-in__checklist__select-all"]';
    this.popup_add_product_select_first_list = '[data-testid="popup-add-product-stock-in__checklist__select-product"]';
    this.popup_add_product_product_name = '[data-testid="popup-add-product-stock-in__text__product-name"]';
    this.popup_add_product_product_sku = '[data-testid="popup-add-product-stock-in__text__product-sku"]';
    this.popup_add_product_available_variant = '[data-testid="popup-add-product-stock-in__text__available-variant"]';
    this.popup_add_product_variant_name = '[data-testid="popup-add-product-stock-in__text__variant-name"]';
    this.popup_add_product_variant_sku = '[data-testid="popup-add-product-stock-in__text__variant-sku"]';
    this.popup_add_product_select_variant = '[data-testid="popup-add-product-stock-in__checklist__select-variant"]';
    this.popup_add_product_list_of_total_product_page = '[data-testid="popup-add-product-stock-in__text__list-of total-product-page"]';
    this.popup_add_product_total_sku_selected = '[data-testid="popup-add-product-stock-in__text__total-sku-selected"]';
    this.popup_add_product_back_button = '[data-testid="popup-add-product-stock-in__button__back"]';
    this.popup_add_product_add_sku = '[data-testid="popup-add-product-stock-in__button__add-sku"]';
    this.popup_add_product_product_not_found = '[data-testid="popup-add-product-stock-in__text__product-not-found"]';
    this.popup_add_product_next_page = '[data-testid="__arrow__next"]';
    this.popup_add_product_previous_page = '[data-testid="__arrow__previous"]';
    // product list product level
    this.added_product = '[data-testid="inventory-stock-in-product-list__text__total-available-sku"]';
    this.product_list_bulk_update = '[data-testid="inventory-stock-in-product-list__button__bulk-update"]';
    this.product_list_bulk_update_price = '[data-testid="inventory-stock-in-product-list__button__bulk-update-capital-price"]';
    this.product_list_bulk_update_stock = '[data-testid="inventory-stock-in-product-list__button__bulk-update-stock-in"]';
    this.product_list_bulk_update_delete = '[data-testid="inventory-stock-in-product-list__button__bulk-update-delete"]';
    this.product_list_reset_icon = '[data-testid="inventory-stock-in-product-list__icon__reset-checklist"]'; 
    this.product_list_select_all = '[data-testid="inventory-stock-in-product-list__checklist__select-all"]';
    this.product_list_select_first_list = '[data-testid="inventory-stock-in-product-list__checklist__select-product"]';
    this.product_list_product_name = '[data-testid="inventory-stock-in-product-list__text__product-name"]';
    this.product_list_product_sku = '[data-testid="inventory-stock-in-product-list__text__product-sku"]';
    this.product_list_available_stock = '[data-testid="inventory-stock-in-product-list__field__available-stock"]';
    this.product_list_product_not_found = '[data-testid="inventory-stock-in-product-list__text__product-not-found"]';
    this.product_list_modal_price = '[data-testid="inventory-stock-in-product-list__field__cost-price"]';
    this.product_list_total_stock_in = '[data-testid="inventory-stock-in-product-list__field__total-stock-in"]';
    this.product_list_total_modal_price = '[data-testid="inventory-stock-in-product-list__field__total-cost-price"]';
    this.product_list_remove_icon = '[data-testid="inventory-stock-in-product-list__icon__remove"]:visible';
    this.product_list_available_variant = '[data-testid="inventory-stock-in-product-list__text__available-variant"]';
    // product list variant level
    this.product_list_variant_name = '[data-testid="inventory-stock-in-product-list__text__variant-name"]';
    this.product_list_variant_sku = '[data-testid="inventory-stock-in-product-list__text__variant-sku"]';
    this.product_list_variant_available_stock = '[data-testid="inventory-stock-in-product-list__field__variant-available-stock"]';
    this.product_list_variant_modal_price = '[data-testid="inventory-stock-in-product-list__field__variant-cost-price"]';
    this.product_list_variant_total_stock_in = '[data-testid="inventory-stock-in-product-list__field__variant-total-stock-in"]';
    this.product_list_variant_total_modal_price = '[data-testid="inventory-stock-in-product-list__field__variant-total-cost-price"]';
    this.product_list_variant_remove_icon = '[data-testid="inventory-stock-in-product-list__icon__variant-remove"]';
    // button save and batalkan
    this.cancel_button = '[data-testid="inventory-stock-in__button__cancel"]';
    this.save_button = '[data-testid="inventory-stock-in__button__save"]';
    // save popup
    this.popup_save_stock_in_title = '[data-testid="popup-save-stock-in__text__title"]';
    this.popup_save_stock_in_close = '[data-testid="popup-save-stock-in__icon__close"]';
    this.popup_save_stock_in_cancel = '[data-testid="popup-save-stock-in__button__cancel"]';
    this.popup_save_stock_in_save = '[data-testid="popup-save-stock-in__button__save"]';
    // cancel popup
    this.popup_cancel_stock_in_title = '[data-testid="popup-cancel-stock-in__text__title"]';
    this.popup_cancel_stock_in_close = '[data-testid="popup-cancel-stock-in__icon__close"]';
    this.popup_cancel_stock_in_cancel = '[data-testid="popup-cancel-stock-in__button__cancel"]';
    this.popup_cancel_stock_in_continue = '[data-testid="popup-cancel-stock-in__button__continue"]';
    // bulk update popup delete
    this.bulk_update_delete_popup_title = '[data-testid="popup-bulk-update-delete__text__title"]';
    this.bulk_update_delete_popup_close = '[data-testid="popup-bulk-update-delete__icon__close"]';
    this.bulk_update_delete_popup_cancel = '[data-testid="popup-bulk-update-delete__button__cancel"]';
    this.bulk_update_delete_popup_delete = '[data-testid="popup-bulk-update-delete__button__delete"]';
    // bulk update popup price
    this.bulk_update_price_popup_title = '[data-testid="popup-bulk-update-price__text__title"]';
    this.bulk_update_price_popup_close = '[data-testid="popup-bulk-update-price__icon__close"]';
    this.bulk_update_price_popup_price_field = '[data-testid="popup-bulk-update-price__field__price"]';
    this.bulk_update_price_popup_cancel = '[data-testid="popup-bulk-update-price__button__cancel"]';
    this.bulk_update_price_popup_save = '[data-testid="popup-bulk-update-price__button__delete"]';
    // bulk update popup stock
    this.bulk_update_stock_popup_title = '[data-testid="popup-bulk-update-stock__text__title"]';
    this.bulk_update_stock_popup_close = '[data-testid="popup-bulk-update-stock__icon__close"]';
    this.bulk_update_stock_popup_stock_field = '[data-testid="popup-bulk-update-stock__field__stock"]';
    this.bulk_update_stock_popup_cancel = '[data-testid="popup-bulk-update-stock__button__cancel"]';
    this.bulk_update_stock_popup_save = '[data-testid="popup-bulk-update-stock__button__delete"]';
    // bulk update snackbar
    this.stock_in_bulk_update_snackbar = '[data-testid="inventory-stock-in__snackbar__bulk-update-success"]';
    // import data order popup
    this.import_order_popup_title = '[data-testid="popup-import-data-order__text__title"]';
    this.import_order_popup_keyword_search = '[data-testid="popup-import-data-order__field__keyword-search"]';
    this.import_order_popup_select_order = '[data-testid="popup-import-data-order__radio-button__select-order"]';
    this.import_order_popup_order_id = '[data-testid="popup-import-data-order__text__order-id"]';
    this.import_order_popup_last_update = '[data-testid="popup-import-data-order__text__last-update"]';
    this.import_order_popup_marketplace_name = '[data-testid="popup-import-data-order__text__marketplace-name"]';
    this.import_order_popup_shop_name = '[data-testid="popup-import-data-order__text__shop-name"]';
    this.import_order_popup_shipping_name = '[data-testid="popup-import-data-order__text__shipping-name"]';
    this.import_order_popup_shipping_id = '[data-testid="popup-import-data-order__text__shipping-id"]';
    this.import_order_popup_product_name = '[data-testid="popup-import-data-order__text__product-name"]';
    this.import_order_popup_product_sku = '[data-testid="popup-import-data-order__text__product-sku"]';
    this.import_order_popup_variant_name = '[data-testid="popup-import-data-order__text__variant-name"]';
    this.import_order_popup_variant_sku = '[data-testid="popup-import-data-order__text__variant-sku"]';
    this.import_order_popup_product_price = '[data-testid="popup-import-data-order__text__product-price]';
    this.import_order_popup_total_price = '[data-testid="popup-import-data-order__text__total-price]';
}

async clickBackButton(){
    await expect(this.page.locator(this.cancel_button)).toHaveText('Kembali');
    await this.page.click(this.cancel_button);
}

async clickCancelButton(){
    await expect(this.page.locator(this.cancel_button)).toHaveText('Batalkan');
    await this.page.click(this.cancel_button);
    await this.page.locator(this.popup_cancel_stock_in_title).first().waitFor();
    await expect(this.page.locator(this.popup_cancel_stock_in_title)).toHaveText('yakin batalkan perubahan?');
    await this.page.click(this.popup_cancel_stock_in_continue);
}

async refreshStockInPage(){
    await this.page.reload();
    await this.page.locator(this.stock_in_title).first().waitFor();
}

async validateStockInInitialPage(){
    await this.page.locator(this.stock_in_title).first().waitFor();
    //await expect(this.page.locator(this.stock_in_title)).toHaveText('Stok Masuk Baru'); // defect SAAS-2751
    await expect(this.page.locator(this.stock_in_subtitle)).toHaveText('Seluruh kegiatan pergerakan stok produkmu.',{timeout:5000});
    await expect(this.page.locator(this.warehouse_value)).toBeDisabled();
    await expect(this.page.locator(this.category_activity_dropdown)).toBeEnabled();
    await expect(this.page.locator(this.save_button)).toBeDisabled();
    await expect(this.page.locator(this.cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.cancel_button)).toHaveText('Kembali');
}

async validateStockInInitialPageUsability(){
    await this.page.locator(this.stock_in_title).first().waitFor();
    //await expect(this.page.locator(this.stock_in_title)).toHaveText('Stok Masuk Baru'); // defect SAAS-2751
    await expect(this.page.locator(this.stock_in_subtitle)).toHaveText('Seluruh kegiatan pergerakan stok produkmu.',{timeout:5000});
    await expect(this.page.locator(this.warehouse_value)).toBeDisabled();
    await expect(this.page.locator(this.category_activity_dropdown)).toBeEnabled();
    await expect(this.page.locator(this.saving_notes_title)).toBeVisible();
    await expect(this.page.locator(this.save_button)).toBeDisabled();
    await expect(this.page.locator(this.cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.cancel_button)).toHaveText('Kembali');
}

async validateStockInUsabilityInitialPage(product){
    await this.page.locator(this.stock_in_title).first().waitFor();
    //await expect(this.page.locator(this.stock_in_title)).toHaveText('Stok Masuk Baru'); // defect SAAS-2751
    await expect(this.page.locator(this.stock_in_subtitle)).toHaveText('Seluruh kegiatan pergerakan stok produkmu.',{timeout:5000});
    await expect(this.page.locator(this.warehouse_value)).toBeDisabled();
    await expect(this.page.locator(this.category_activity_dropdown)).toBeEnabled();
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(product.product_name);
    await expect(this.page.locator(this.save_button)).toBeDisabled();
    await expect(this.page.locator(this.cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.cancel_button)).toHaveText('Kembali');
}

async validateStockInUsabilityInitialPageWithVariant(product){
    await this.page.locator(this.stock_in_title).first().waitFor();
    //await expect(this.page.locator(this.stock_in_title)).toHaveText('Stok Masuk Baru'); // defect SAAS-2751
    await expect(this.page.locator(this.stock_in_subtitle)).toHaveText('Seluruh kegiatan pergerakan stok produkmu.',{timeout:5000});
    await expect(this.page.locator(this.warehouse_value)).toBeDisabled();
    await expect(this.page.locator(this.category_activity_dropdown)).toBeEnabled();
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(product.product_name);
    await expect(this.page.locator(this.save_button)).toBeEnabled();
    await expect(this.page.locator(this.cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.cancel_button)).toHaveText('Kembali');
}

async validateStockInAfterSelectCategory(){
    await this.page.locator(this.activity_date_value).first().waitFor();
    //await expect(this.page.locator(this.category_selected)).toHaveText("Stok Masuk/Pembelian"); // defect SAAS-3390
    await expect(this.page.locator(this.activity_date_value)).toBeEnabled();
    await expect(this.page.locator(this.saving_notes_value)).toBeVisible();
}

async validateStockInAfterSelectCategoryUsability(){
    await this.page.locator(this.activity_date_value).first().waitFor();
    //await expect(this.page.locator(this.category_selected)).toHaveText("Stok Masuk/Pembelian"); // defect SAAS-3390
    await expect(this.page.locator(this.activity_date_value)).toBeEnabled();
    await expect(this.page.locator(this.saving_notes_value)).toBeVisible();
}

async stockInSelectPembelian(){
    await this.validateStockInInitialPage();
    await this.page.click(this.category_activity_dropdown);
    await this.page.click(this.category_activity_dropdown_list+">> nth=0");
    await this.validateStockInAfterSelectCategory();
}

async stockInSelectPembelianUsability(){
    await this.validateStockInInitialPageUsability();
    await this.page.click(this.category_activity_dropdown);
    await this.page.click(this.category_activity_dropdown_list+">> nth=0");
    await this.validateStockInAfterSelectCategoryUsability();
}

async validatePrefilledDateAndChannel(){
    await this.page.locator(this.activity_date_title).first().waitFor();
    // validate initial period should be prefilled
    const initialDatePeriod = await this.page.inputValue(this.activity_date_value); // error SAAS-2748
    expect(await initialDatePeriod).toContain(await this.setDateNew(0));
    // validate date period is more than todays date
    await this.page.fill(this.activity_date_value, await this.setDateAndTimeNew(0, 5));
    await this.page.click(this.saving_notes_title);
    await expect(this.page.locator(this.activity_date_error)).toHaveText('Tidak boleh lebih dari waktu sekarang.');
}

async validateStockInExpand(){
    await this.stockInSelectPembelian();
    await this.validatePrefilledDateAndChannel();
}

async validateStockInExpandUsability(){
    await this.stockInSelectPembelianUsability();
    await this.validatePrefilledDateAndChannel();
}

async validateAddProductPopup(product1){
    await this.page.click(this.add_sku_master);
    await this.page.locator(this.popup_add_product_title).first().waitFor();
    await expect(this.page.locator(this.popup_add_product_title)).toHaveText('Pilih Master SKU');
    await expect(this.page.locator(this.popup_add_product_close_icon)).toBeEnabled();
    await expect(this.page.locator(this.popup_add_product_previous_page)).toBeDisabled();
    await expect(this.page.locator(this.popup_add_product_next_page)).toBeEnabled();
    await this.page.click(this.popup_add_product_next_page);
    await expect(this.page.locator(this.popup_add_product_previous_page)).toBeEnabled();
    await this.page.fill(this.popup_add_product_keyword_search,await product1.product_name); // add automation for defect SAAS-3016
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.popup_add_product_previous_page)).toBeDisabled();
    await expect(this.page.locator(this.popup_add_product_next_page)).toBeDisabled();
    await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText(await product1.product_name);
}

async selectAndAddProductFromPopup(...product){
    await this.page.waitForTimeout(1000);
    await this.page.click(this.add_sku_master);
    await this.page.waitForTimeout(1000);
    
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.popup_add_product_keyword_search,await product[x].product_name);
        await this.page.keyboard.press('Enter');
        try {
            await expect(this.page.locator(this.popup_add_product_product_name).nth(1)).not.toBeVisible({timeout:10000});
            await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText(await product[x].product_name);
            console.log("one time search");
        } catch (error) {
            await this.page.fill(this.popup_add_product_keyword_search,await product[x].product_name);
            await this.page.keyboard.press('Enter');
            console.log("re-search");
        }
        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.popup_add_product_product_name).nth(1)).not.toBeVisible({timeout:10000});
        await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText(await product[x].product_name);
        await this.page.click(this.popup_add_product_select_all);
        product[x].product_sku = await this.page.textContent(this.popup_add_product_product_sku);
        await this.page.waitForTimeout(2000);
    }
    // click pilih SKU
    await this.page.click(this.popup_add_product_add_sku);
    await this.page.waitForTimeout(1000);
    // add toautomate SAAS-3879
    let y = product.length;
    await expect(this.page.locator(this.added_product)).toHaveText(y + " SKU tersedia");
}

async removeProductFromPopup(new_product,...product){
    await this.page.click(this.add_sku_master);
    await this.page.waitForTimeout(1000);

    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.popup_add_product_keyword_search,await product[x].product_name);
        await this.page.locator(this.popup_add_product_select_first_list).first().waitFor();
        await this.page.waitForTimeout(3000);
        await this.page.click(this.popup_add_product_select_all);
        await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText(await product[x].product_name);
        product[x].product_sku = await this.page.textContent(this.popup_add_product_product_sku);
        await this.page.fill(this.popup_add_product_keyword_search,'');
    }
    // click pilih SKU
    await this.page.fill(this.popup_add_product_keyword_search,await new_product.product_name);
    await this.page.locator(this.popup_add_product_select_first_list).first().waitFor();
    await this.page.waitForTimeout(3000);
    await this.page.click(this.popup_add_product_select_all);
    await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText(await new_product.product_name);
    new_product.product_sku = await this.page.textContent(this.popup_add_product_product_sku);
    await this.page.fill(this.popup_add_product_keyword_search,'');
    await this.page.click(this.popup_add_product_add_sku);
}

async selectAndAddProductWithVariantFromPopup(product, product_variant1, product_variant2, product_variant3,product_variant4){
    await this.page.click(this.add_sku_master);
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.popup_add_product_keyword_search,await product.product_name);
    await this.page.waitForTimeout(2000);
    await this.page.click(this.popup_add_product_select_first_list);
    await this.page.waitForTimeout(1000);
    await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText(await product.product_name);
    product.product_sku = await this.page.textContent(this.popup_add_product_product_sku);
    console.log("product SKU= "+await product.product_sku);
    await this.page.click(this.popup_add_product_available_variant);
    await this.page.locator(this.popup_add_product_variant_name).first().waitFor();
    product_variant1.variant_name = await this.page.textContent(this.popup_add_product_variant_name+">> nth=0");
    product_variant1.variant_sku = await this.page.textContent(this.popup_add_product_variant_sku+">> nth=0");
    await this.page.click(this.popup_add_product_select_variant+">> nth=0");
    product_variant2.variant_name = await this.page.textContent(this.popup_add_product_variant_name+">> nth=1");
    product_variant2.variant_sku = await this.page.textContent(this.popup_add_product_variant_sku+">> nth=1");
    await this.page.click(this.popup_add_product_select_variant+">> nth=1");
    product_variant3.variant_name = await this.page.textContent(this.popup_add_product_variant_name+">> nth=2");
    product_variant3.variant_sku = await this.page.textContent(this.popup_add_product_variant_sku+">> nth=2");
    await this.page.click(this.popup_add_product_select_variant+">> nth=2");
    product_variant4.variant_name = await this.page.textContent(this.popup_add_product_variant_name+">> nth=3");
    product_variant4.variant_sku = await this.page.textContent(this.popup_add_product_variant_sku+">> nth=3");
    await this.page.click(this.popup_add_product_select_variant+">> nth=3");
    await this.page.click(this.popup_add_product_available_variant);
    // click pilih SKU
    await this.page.click(this.popup_add_product_add_sku);
}

async selectAndAddProductWithCostVariantFromPopup(product, product_variant1, product_variant2){
    await this.page.click(this.add_sku_master);
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.popup_add_product_keyword_search,await product.product_name);
    await this.page.waitForTimeout(2000);
    await this.page.click(this.popup_add_product_select_first_list);
    await this.page.waitForTimeout(1000);
    await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText(await product.product_name);
    product.product_sku = await this.page.textContent(this.popup_add_product_product_sku);
    console.log("product SKU= "+await product.product_sku);
    await this.page.click(this.popup_add_product_available_variant);
    await this.page.locator(this.popup_add_product_variant_name).first().waitFor();
    product_variant1.variant_name = await this.page.textContent(this.popup_add_product_variant_name+">> nth=0");
    product_variant1.variant_sku = await this.page.textContent(this.popup_add_product_variant_sku+">> nth=0");
    await this.page.click(this.popup_add_product_select_variant+">> nth=0");
    product_variant2.variant_name = await this.page.textContent(this.popup_add_product_variant_name+">> nth=1");
    product_variant2.variant_sku = await this.page.textContent(this.popup_add_product_variant_sku+">> nth=1");
    await this.page.click(this.popup_add_product_select_variant+">> nth=1");
    await this.page.click(this.popup_add_product_available_variant);
    // click pilih SKU
    await this.page.click(this.popup_add_product_add_sku);
}

async singleUpdateStockIn(...product){
    await this.page.waitForTimeout(3000);
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await this.page.locator(this.product_list_select_first_list).first().waitFor();
        await this.page.waitForTimeout(1000);
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        await this.page.fill(this.product_list_total_stock_in, '2');
        await this.page.fill(this.product_list_modal_price, '10000');
        const product_total_modal_price = await this.page.textContent(this.product_list_total_modal_price);
        product[x].product_total_modal_price = product_total_modal_price.replace("Rp",'');
        await this.page.fill(this.keyword_search_field,'');
    }
}

async singleUpdateStockInUsability(...product){
    await this.page.waitForTimeout(3000);
    for (let x = 0; x < product.length; x++)  {
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        await this.page.fill(this.product_list_total_stock_in, '2');
        await this.page.fill(this.product_list_modal_price, '10000');
        const product_total_modal_price = await this.page.textContent(this.product_list_total_modal_price);
        product[x].product_total_modal_price = product_total_modal_price.replace("Rp",'');
        await this.page.fill(this.keyword_search_field,'');
    }
}

async singleUpdateProductWithVariantStockIn(product,...product_variant){
    await this.page.waitForTimeout(3000);
    await this.page.fill(this.keyword_search_field,await product.product_name);
    await this.page.locator(this.product_list_select_first_list).first().waitFor();
    // click expand variant
    await this.page.click(this.product_list_available_variant);
    await this.page.locator(this.product_list_variant_name).first().waitFor();
    let product_varian_names = await this.getProductVarianNameInList();
    for (let y = 0; y < product_variant.length; y++) {
        let index = product_varian_names.indexOf(await product_variant[y].variant_name);
        await expect(this.page.locator(this.product_list_variant_name).nth(index)).toHaveText(await product_variant[y].variant_name);
        await expect(this.page.locator(this.product_list_variant_sku).nth(index)).toHaveText(await product_variant[y].variant_sku);
        await this.page.fill(this.product_list_variant_total_stock_in+">> nth="+index, product_variant[y].variant_total_stock_in);
        await this.page.fill(this.product_list_variant_modal_price+">> nth="+index, product_variant[y].variant_modal_price);
        const variant_total_modal_price = await this.page.textContent(this.product_list_variant_total_modal_price+">> nth="+index);
        console.log("variant ke = "+y +" "+await variant_total_modal_price);
        product_variant[y].variant_total_modal_price = variant_total_modal_price.replace("Rp",'');    
        console.log("variant ke = "+y +" "+await product_variant[y].variant_total_modal_price);
    
        // validate variant total modal tot stok in x mod price
    }
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product.product_name);
    await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product.product_sku);
    // validate product jumlah stok masuk
    // validate product harga modal
    // validate product total harga modal
    await this.page.fill(this.keyword_search_field,'');
}

async singleUpdateProductWithVariantStockInUsability(product,...product_variant){
    // click expand variant
    await this.page.click(this.product_list_available_variant);
    await this.page.locator(this.product_list_variant_name).first().waitFor();
    let product_varian_names = await this.getProductVarianNameInList();
    for (let y = 0; y < product_variant.length; y++) {
        let index = product_varian_names.indexOf(await product_variant[y].variant_name);
        await expect(this.page.locator(this.product_list_variant_name).nth(index)).toHaveText(await product_variant[y].variant_name);
        await expect(this.page.locator(this.product_list_variant_sku).nth(index)).toHaveText(await product_variant[y].variant_sku);
        await this.page.fill(this.product_list_variant_total_stock_in+">> nth="+index, product_variant[y].variant_total_stock_in);
        await this.page.fill(this.product_list_variant_modal_price+">> nth="+index, product_variant[y].variant_modal_price);
        const variant_total_modal_price = await this.page.textContent(this.product_list_variant_total_modal_price+">> nth="+index);
        console.log("variant ke = "+y +" "+await variant_total_modal_price);
        product_variant[y].variant_total_modal_price = variant_total_modal_price.replace("Rp",'');    
        console.log("variant ke = "+y +" "+await product_variant[y].variant_total_modal_price);
    
        // validate variant total modal tot stok in x mod price
    }
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product.product_name);
    await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product.product_sku);
    // validate product jumlah stok masuk
    // validate product harga modal
    // validate product total harga modal
    await this.page.fill(this.keyword_search_field,'');
}

async singleUpdateProductWithCostVariantStockIn(product,...product_variant){
    await this.page.waitForTimeout(3000);
    await this.page.fill(this.keyword_search_field,await product.product_name);
    await this.page.locator(this.product_list_select_first_list).first().waitFor();
    // click expand variant
    await this.page.click(this.product_list_available_variant);
    await this.page.locator(this.product_list_variant_name).first().waitFor();
    let product_varian_names = await this.getProductVarianNameInList();
    for (let y = 0; y < product_variant.length; y++) {
        let index = product_varian_names.indexOf(await product_variant[y].variant_name);
        await expect(this.page.locator(this.product_list_variant_name).nth(index)).toHaveText(await product_variant[y].variant_name);
        await expect(this.page.locator(this.product_list_variant_sku).nth(index)).toHaveText(await product_variant[y].variant_sku);
        await this.page.fill(this.product_list_variant_total_stock_in+">> nth="+index, product_variant[y].variant_total_stock_in);
        await this.page.fill(this.product_list_variant_modal_price+">> nth="+index, product_variant[y].variant_cost_price);
        const variant_total_modal_price = await this.page.textContent(this.product_list_variant_total_modal_price+">> nth="+index);
        product_variant[y].variant_total_cost_price = variant_total_modal_price.replace("Rp ",'');   
        console.log("variant total cost "+y+"= "+await product_variant[y].variant_total_cost_price);
    }
    product.product_total_cost_price = await this.page.textContent(this.product_list_total_modal_price+">> nth=0");
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product.product_name);
    await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product.product_sku);
    await this.page.fill(this.keyword_search_field,'');
}

async validateProductAddedToProductList(...product){
    await this.page.waitForTimeout(1000);
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await this.page.locator(this.product_list_select_first_list).first().waitFor();
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        await expect(this.page.locator(this.product_list_total_modal_price)).toHaveText("Rp "+ await product[x].product_total_modal_price);
        await this.page.fill(this.keyword_search_field,'');
    }
}

async validateSearchOnAddProductPopup(product){
    await this.page.click(this.add_sku_master);
    // validate search got data
    await this.page.fill(this.popup_add_product_keyword_search,await product.product_name);
    await this.page.keyboard.press('Enter');
    try {
        await expect(this.page.locator(this.popup_add_product_product_name).nth(1)).not.toBeVisible({timeout:10000});
        await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText(await product.product_name);
        console.log("one time search");
    } catch (error) {
        await this.page.fill(this.popup_add_product_keyword_search,await product.product_name);
        await this.page.keyboard.press('Enter');
        console.log("re-search");
    }
    await this.page.waitForTimeout(2000);
    await this.page.click(this.popup_add_product_select_first_list);
    await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText(await product.product_name);
    // validate search got no data
    await this.page.fill(this.popup_add_product_keyword_search,'rrrrr');
    await this.page.keyboard.press('Enter');
    try {
        await expect(this.page.locator(this.popup_add_product_product_name).nth(0)).not.toBeVisible({timeout:10000});
        await expect(this.page.locator(this.popup_add_product_product_not_found)).toHaveText('Maaf, tidak ada hasil sesuai filter.Ubah filtermu untuk menampilkan data.');
        console.log("one time search");
    } catch (error) {
        await this.page.fill(this.popup_add_product_keyword_search,'rrrrr');
        await this.page.keyboard.press('Enter');
        console.log("re-search");
    }
    await expect(this.page.locator(this.popup_add_product_product_not_found)).toHaveText('Maaf, tidak ada hasil sesuai filter.Ubah filtermu untuk menampilkan data.');
}

async addProductAndRemoveProductFromPopup(new_product,...product){
    await this.selectAndAddProductFromPopup(...product);
    await this.validateProductAddedToProductList(...product);
    // open the popup, search same product and uncheck it
    await this.removeProductFromPopup(new_product,...product);
    // validate no data on product list
    await this.page.waitForTimeout(3000);
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.product_list_product_not_found)).toHaveText('Maaf, tidak ada hasil sesuai filter.Ubah filtermu untuk menampilkan data.');
        await this.page.fill(this.keyword_search_field,'');
    }
}

async addProductAndRemoveVariantFromPopup(product, product_variant1, product_variant2 , product_variant3, product_variant4){
    await this.selectAndAddProductWithVariantFromPopup(product, product_variant1, product_variant2 , product_variant3, product_variant4);
    await this.page.fill(this.keyword_search_field,await product.product_name);
    await this.page.locator(this.product_list_select_first_list).first().waitFor();
    // click expand variant
    await this.page.click(this.product_list_available_variant);
    await this.page.locator(this.product_list_variant_name).first().waitFor();
    // validate variant selected
    await expect(this.page.locator(this.product_list_variant_name+">> nth=0")).toHaveText(await product_variant1.variant_name);
    await expect(this.page.locator(this.product_list_variant_sku+">> nth=0")).toHaveText(await product_variant1.variant_sku);
    await expect(this.page.locator(this.product_list_variant_name+">> nth=1")).toHaveText(await product_variant2.variant_name);
    await expect(this.page.locator(this.product_list_variant_sku+">> nth=1")).toHaveText(await product_variant2.variant_sku);
    await expect(this.page.locator(this.product_list_variant_name+">> nth=2")).toHaveText(await product_variant3.variant_name);
    await expect(this.page.locator(this.product_list_variant_sku+">> nth=2")).toHaveText(await product_variant3.variant_sku);
    await expect(this.page.locator(this.product_list_variant_name+">> nth=3")).toHaveText(await product_variant4.variant_name);
    await expect(this.page.locator(this.product_list_variant_sku+">> nth=3")).toHaveText(await product_variant4.variant_sku);
    await this.page.click(this.product_list_available_variant);
    // click add product
    await this.page.click(this.add_sku_master);
    await this.page.fill(this.popup_add_product_keyword_search,await product.product_name);
    await this.page.locator(this.popup_add_product_select_first_list).first().waitFor();
    await this.page.click(this.popup_add_product_available_variant);
    await this.page.click(this.popup_add_product_select_variant+">> nth=3");
    await this.page.click(this.popup_add_product_select_variant+">> nth=2");
    await this.page.click(this.popup_add_product_select_variant+">> nth=1");
    await this.page.click(this.popup_add_product_available_variant);
    await this.page.click(this.popup_add_product_add_sku);
    // search product on product list
    await this.page.fill(this.keyword_search_field,await product.product_name);
    await this.page.locator(this.product_list_select_first_list).first().waitFor();
    // click expand variant
    await this.page.click(this.product_list_available_variant);
    await this.page.locator(this.product_list_variant_name).first().waitFor();
    // validate variant left  .not.isVisible();
    await expect(this.page.locator(this.product_list_variant_name+">> nth=0")).toHaveText(await product_variant1.variant_name);
    await expect(this.page.locator(this.product_list_variant_sku+">> nth=0")).toHaveText(await product_variant1.variant_sku);
    await expect(this.page.locator(this.product_list_variant_name+">> nth=1")).not.toBeVisible();
    await expect(this.page.locator(this.product_list_variant_sku+">> nth=1")).not.toBeVisible();
    await expect(this.page.locator(this.product_list_variant_name+">> nth=2")).not.toBeVisible();
    await expect(this.page.locator(this.product_list_variant_sku+">> nth=2")).not.toBeVisible();
    await expect(this.page.locator(this.product_list_variant_name+">> nth=3")).not.toBeVisible();
    await expect(this.page.locator(this.product_list_variant_sku+">> nth=3")).not.toBeVisible();
}

async addProductWithVariantOnlyOneVariant(product, product_variant1){
    await this.page.click(this.add_sku_master);
    await this.page.locator(this.popup_add_product_title).first().waitFor();
    await this.page.fill(this.popup_add_product_keyword_search,await product.product_name);
    await this.page.waitForTimeout(2000);
    await this.page.locator(this.popup_add_product_select_first_list).first().waitFor();
    await this.page.click(this.popup_add_product_available_variant);
    await this.page.locator(this.popup_add_product_select_variant).first().waitFor();
    await this.page.click(this.popup_add_product_select_variant+">> nth=0");
    product_variant1.variant_name = await this.page.textContent(this.popup_add_product_variant_name);
    product_variant1.variant_sku = await this.page.textContent(this.popup_add_product_variant_sku);
    console.log("variant name "+await product_variant1.variant_name);
    await this.page.click(this.popup_add_product_add_sku);
}

async validateProductWithOnlyOneVariantAdded(product, product_variant1){
    await this.page.fill(this.keyword_search_field,await product.product_name);
    await this.page.locator(this.product_list_select_first_list).first().waitFor();
    // click expand variant
    await this.page.click(this.product_list_available_variant);
    await this.page.locator(this.product_list_variant_name).first().waitFor();
    // validate variant left  .not.isVisible();
    await expect(this.page.locator(this.product_list_variant_name)).toHaveText(await product_variant1.variant_name);
    await expect(this.page.locator(this.product_list_variant_sku)).toHaveText(await product_variant1.variant_sku);
}

async validateRemoveProductFromList(...product){
    await this.page.locator(this.stock_in_title).first().waitFor();
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await this.page.locator(this.product_list_select_first_list).first().waitFor();
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        await this.page.click(this.product_list_remove_icon);
        await this.page.waitForTimeout(1000);
        await this.page.fill(this.keyword_search_field,'');
        await this.page.waitForTimeout(1000);
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_not_found)).toHaveText('Maaf, tidak ada hasil sesuai filter.Ubah filtermu untuk menampilkan data.');
        await this.page.fill(this.keyword_search_field,'');
    }
}

async validateBulkUpdateAndReset(){
    await expect(this.page.locator(this.product_list_bulk_update)).not.toBeVisible();
    await expect(this.page.locator(this.product_list_reset_icon)).not.toBeVisible();
    await this.page.click(this.product_list_select_all);
    await this.page.locator(this.product_list_select_first_list).first().waitFor();
    await expect(this.page.locator(this.product_list_bulk_update)).toBeEnabled();
    await expect(this.page.locator(this.product_list_reset_icon)).toBeEnabled();
    await this.page.click(this.product_list_bulk_update);
    await this.page.locator(this.product_list_bulk_update_price).first().waitFor();
    await expect(this.page.locator(this.product_list_bulk_update_price)).toBeEnabled();
    await expect(this.page.locator(this.product_list_bulk_update_stock)).toBeEnabled();
    await expect(this.page.locator(this.product_list_bulk_update_delete)).toBeEnabled();
    // click reset icon
    await this.page.click(this.product_list_reset_icon);
    await this.page.waitForTimeout(1000);
    await expect(this.page.locator(this.product_list_bulk_update)).not.toBeVisible();
    await expect(this.page.locator(this.product_list_reset_icon)).not.toBeVisible();
}

async validateRemoveBulkUpdate(...product){
    await this.page.click(this.product_list_select_all);
    await this.page.locator(this.product_list_select_first_list).first().waitFor();
    await expect(this.page.locator(this.product_list_bulk_update)).toBeEnabled();
    await this.page.click(this.product_list_bulk_update);
    await this.page.locator(this.product_list_bulk_update_delete).first().waitFor();
    // click bulk delete
    await this.page.click(this.product_list_bulk_update_delete);
    await this.page.locator(this.bulk_update_delete_popup_title).first().waitFor();
    await expect(this.page.locator(this.bulk_update_delete_popup_title)).toHaveText('Hapus SKU Terpilih?');
    await expect(this.page.locator(this.bulk_update_delete_popup_cancel)).toBeEnabled();
    await expect(this.page.locator(this.bulk_update_delete_popup_delete)).toBeEnabled();
    // click close icon
    await this.page.click(this.bulk_update_delete_popup_close);
    await expect(this.page.locator(this.bulk_update_delete_popup_cancel)).not.toBeVisible();
    await expect(this.page.locator(this.bulk_update_delete_popup_delete)).not.toBeVisible();
    await this.page.click(this.product_list_bulk_update);
    await this.page.locator(this.product_list_bulk_update_delete).first().waitFor();
    // click bulk delete
    await this.page.click(this.product_list_bulk_update_delete);
    await this.page.locator(this.bulk_update_delete_popup_title).first().waitFor();
    await expect(this.page.locator(this.bulk_update_delete_popup_title)).toHaveText('Hapus SKU Terpilih?');
    await expect(this.page.locator(this.bulk_update_delete_popup_cancel)).toBeEnabled();
    await expect(this.page.locator(this.bulk_update_delete_popup_delete)).toBeEnabled();
    //  click cancel button 
    await this.page.click(this.bulk_update_delete_popup_cancel);
    await expect(this.page.locator(this.bulk_update_delete_popup_cancel)).not.toBeVisible();
    await expect(this.page.locator(this.bulk_update_delete_popup_delete)).not.toBeVisible();
    await this.page.click(this.product_list_bulk_update);
    await this.page.locator(this.product_list_bulk_update_delete).first().waitFor();
    // click bulk delete
    await this.page.click(this.product_list_bulk_update_delete);
    await this.page.locator(this.bulk_update_delete_popup_title).first().waitFor();
    await expect(this.page.locator(this.bulk_update_delete_popup_title)).toHaveText('Hapus SKU Terpilih?');
    await expect(this.page.locator(this.bulk_update_delete_popup_cancel)).toBeEnabled();
    await expect(this.page.locator(this.bulk_update_delete_popup_delete)).toBeEnabled();
    // click delete on the popup
    await this.page.click(this.bulk_update_delete_popup_delete);
    // validate product list is empty
    await expect(this.page.locator(this.product_list_product_not_found)).toHaveText('Maaf, tidak ada hasil sesuai filter.Ubah filtermu untuk menampilkan data.');
    // validate search product and not found
    await this.page.locator(this.stock_in_title).first().waitFor();
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_not_found)).toHaveText('Maaf, tidak ada hasil sesuai filter.Ubah filtermu untuk menampilkan data.');
        await this.page.fill(this.keyword_search_field,'');
    }
}

async validateProductCostBulkUpdate(...product){
    await this.page.click(this.product_list_select_all);
    await this.page.locator(this.product_list_select_first_list).first().waitFor();
    await expect(this.page.locator(this.product_list_bulk_update)).toBeEnabled();
    await this.page.click(this.product_list_bulk_update);
    await this.page.locator(this.product_list_bulk_update_price).first().waitFor();
    // click bulk product cost price
    await this.page.click(this.product_list_bulk_update_price);
    await this.page.locator(this.bulk_update_price_popup_title).first().waitFor();
    await expect(this.page.locator(this.bulk_update_price_popup_title)).toHaveText('Update Harga Modal');
    await expect(this.page.locator(this.bulk_update_price_popup_cancel)).toBeEnabled();
    await expect(this.page.locator(this.bulk_update_price_popup_save)).toBeEnabled();
    // click close icon
    await this.page.click(this.bulk_update_price_popup_close);
    await expect(this.page.locator(this.bulk_update_price_popup_cancel)).not.toBeVisible();
    await expect(this.page.locator(this.bulk_update_price_popup_save)).not.toBeVisible();
    await this.page.click(this.product_list_bulk_update);
    await this.page.locator(this.product_list_bulk_update_price).first().waitFor();
    // click bulk product cost price
    await this.page.click(this.product_list_bulk_update_price);
    await this.page.locator(this.bulk_update_price_popup_title).first().waitFor();
    await expect(this.page.locator(this.bulk_update_price_popup_title)).toHaveText('Update Harga Modal');
    await expect(this.page.locator(this.bulk_update_price_popup_cancel)).toBeEnabled();
    await expect(this.page.locator(this.bulk_update_price_popup_save)).toBeEnabled();
    //  click cancel button 
    await this.page.click(this.bulk_update_price_popup_cancel);
    await expect(this.page.locator(this.bulk_update_price_popup_cancel)).not.toBeVisible();
    await expect(this.page.locator(this.bulk_update_price_popup_save)).not.toBeVisible();
    await this.page.click(this.product_list_bulk_update);
    await this.page.locator(this.product_list_bulk_update_price).first().waitFor();
    // click bulk product cost price
    await this.page.click(this.product_list_bulk_update_price);
    await this.page.locator(this.bulk_update_price_popup_title).first().waitFor();
    await expect(this.page.locator(this.bulk_update_price_popup_title)).toHaveText('Update Harga Modal');
    await expect(this.page.locator(this.bulk_update_price_popup_cancel)).toBeEnabled();
    await expect(this.page.locator(this.bulk_update_price_popup_save)).toBeEnabled();
    // input price and click save
    let y =1 ;
    await this.page.fill(this.bulk_update_price_popup_price_field, await product[y].product_capital_price);
    await this.page.click(this.bulk_update_price_popup_save);
    await this.page.locator(this.stock_in_bulk_update_snackbar).first().waitFor();
    await expect(this.page.locator(this.stock_in_bulk_update_snackbar)).toHaveText('Berhasil update sekaligus!');
    // validate product cost price for each product
    for (let x = 0; x < product.length; x++)  {
        await this.page.waitForTimeout(1000);
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await this.page.waitForTimeout(1000);
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        //await expect(this.page.locator(this.product_list_modal_price)).toHaveValue(await product[x].product_capital_price);
        await this.page.waitForTimeout(1000);
        await this.page.fill(this.keyword_search_field,'');
        await this.page.waitForTimeout(1000);
    }
}

async validateProductStockBulkUpdate(...product){
    await this.page.click(this.product_list_select_all);
    await this.page.locator(this.product_list_select_first_list).first().waitFor();
    await expect(this.page.locator(this.product_list_bulk_update)).toBeEnabled();
    await this.page.click(this.product_list_bulk_update);
    await this.page.locator(this.product_list_bulk_update_stock).first().waitFor();
    // click bulk product stock
    await this.page.click(this.product_list_bulk_update_stock);
    await this.page.locator(this.bulk_update_stock_popup_title).first().waitFor();
    await expect(this.page.locator(this.bulk_update_stock_popup_title)).toHaveText('Jumlah Stok Masuk');
    await expect(this.page.locator(this.bulk_update_stock_popup_cancel)).toBeEnabled();
    await expect(this.page.locator(this.bulk_update_stock_popup_save)).toBeEnabled();
    // click close icon
    await this.page.click(this.bulk_update_stock_popup_close);
    await expect(this.page.locator(this.bulk_update_stock_popup_cancel)).not.toBeVisible();
    await expect(this.page.locator(this.bulk_update_stock_popup_save)).not.toBeVisible();
    await this.page.click(this.product_list_bulk_update);
    await this.page.locator(this.product_list_bulk_update_stock).first().waitFor();
    // click bulk product stock
    await this.page.click(this.product_list_bulk_update_stock);
    await this.page.locator(this.bulk_update_stock_popup_title).first().waitFor();
    await expect(this.page.locator(this.bulk_update_stock_popup_title)).toHaveText('Jumlah Stok Masuk');
    await expect(this.page.locator(this.bulk_update_stock_popup_cancel)).toBeEnabled();
    await expect(this.page.locator(this.bulk_update_stock_popup_save)).toBeEnabled();
    //  click cancel button 
    await this.page.click(this.bulk_update_stock_popup_cancel);
    await expect(this.page.locator(this.bulk_update_stock_popup_cancel)).not.toBeVisible();
    await expect(this.page.locator(this.bulk_update_stock_popup_save)).not.toBeVisible();
    await this.page.click(this.product_list_bulk_update);
    await this.page.locator(this.product_list_bulk_update_stock).first().waitFor();
    // click bulk product cost price
    await this.page.click(this.product_list_bulk_update_stock);
    await this.page.locator(this.bulk_update_stock_popup_title).first().waitFor();
    await expect(this.page.locator(this.bulk_update_stock_popup_title)).toHaveText('Jumlah Stok Masuk');
    await expect(this.page.locator(this.bulk_update_stock_popup_cancel)).toBeEnabled();
    await expect(this.page.locator(this.bulk_update_stock_popup_save)).toBeEnabled();
    // input stock and click save
    let y =1 ;
    await this.page.fill(this.bulk_update_stock_popup_stock_field, await product[y].product_stock_in_stock);
    await this.page.click(this.bulk_update_stock_popup_save);
    // waiting for success bulk update popup
    await this.page.locator(this.stock_in_bulk_update_snackbar).first().waitFor();
    await expect(this.page.locator(this.stock_in_bulk_update_snackbar)).toHaveText('Berhasil update sekaligus!');
    // validate product stock in for each product
    for (let x = 0; x < product.length; x++)  {
        await this.page.waitForTimeout(1000);
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await this.page.waitForTimeout(1000);
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        await expect(this.page.locator(this.product_list_total_stock_in)).toHaveValue(await product[x].product_stock_in_stock);
        await this.page.waitForTimeout(1000);
        await this.page.fill(this.keyword_search_field,'');
        await this.page.waitForTimeout(1000);
    }
}

async saveStockIn(){
    await this.page.click(this.save_button);
    await this.page.locator(this.popup_save_stock_in_title).first().waitFor();
    await expect(this.page.locator(this.popup_save_stock_in_title)).toHaveText('Simpan pergerakan stok baru?');
    await this.page.click(this.popup_save_stock_in_save);
}

async stockInChannelTokopedia(...product){
    await this.stockInSelectPembelian();
    await this.page.click(this.target_channel_list_shopee);
    await expect(this.page.locator(this.target_channel_list_offline).isChecked()).toBeTruthy();
    await expect(this.page.locator(this.target_channel_list_tokopedia).isChecked()).toBeTruthy();
    await this.selectAndAddProductFromPopup(...product);
    await this.singleUpdateStockIn(...product);
    await this.saveStockIn(); 
}

async stockInChannelTokopediaUsability(...product){
    await this.stockInSelectPembelianUsability();
    await this.selectAndAddProductFromPopup(...product);
    await this.singleUpdateStockIn(...product);
    await this.saveStockIn();
}

async stockInChannelShopee(...product){
    await this.stockInSelectPembelian();
    await this.page.click(this.target_channel_list_tokopedia);
    await expect(this.page.locator(this.target_channel_list_offline).isChecked()).toBeTruthy();
    await expect(this.page.locator(this.target_channel_list_tokopedia).isChecked()).toBeTruthy();
    await this.selectAndAddProductFromPopup(...product);
    await this.singleUpdateStockIn(...product);
    await this.saveStockIn(); //not implemented yet
}

async stockInChannelShopeeUsability(...product){
    await this.stockInSelectPembelianUsability();
    await this.selectAndAddProductFromPopup(...product);
    await this.singleUpdateStockIn(...product);
    await this.saveStockIn();
}

async stockInChannelTiktok(...product){
    await this.stockInSelectPembelian();
    // select channel tiktok
    await this.selectAndAddProductFromPopup(...product);
    await this.singleUpdateStockIn(...product);
    await this.saveStockIn();
}

async stockInUsability(...product){
    await this.validateStockInUsabilityInitialPage(...product);
    await this.singleUpdateStockInUsability(...product);
    await this.saveStockIn();
}

async stockInChannelTiktokUsability(...product){
    await this.stockInSelectPembelianUsability();
    // select channel tiktok
    await this.selectAndAddProductFromPopup(...product);
    await this.singleUpdateStockIn(...product);
    await this.saveStockIn();
}

async stockInChannelAllChannel(...product){
    await this.stockInSelectPembelian();
    // select channel all channell
    await this.page.fill(this.activity_date_value, await this.setDateAndTimeNew(0, -1));
    await this.selectAndAddProductFromPopup(...product);
    await this.singleUpdateStockIn(...product);
    await this.saveStockIn(); 
}

async stockInChannelAllChannelUsability(...product){
    await this.stockInSelectPembelianUsability();
    // select channel all channell
    await this.page.fill(this.activity_date_value, await this.setDateAndTimeNew(0, -1));
    await this.selectAndAddProductFromPopup(...product);
    await this.singleUpdateStockIn(...product);
    await this.saveStockIn();
}

async stockInProductWithVariantTokopedia(product, product_variant1, product_variant2, product_variant3, product_variant4){
    await this.stockInSelectPembelian();
    // select channel tokopedia
    await this.selectAndAddProductWithVariantFromPopup(product, product_variant1, product_variant2, product_variant3, product_variant4);
    await this.singleUpdateProductWithVariantStockIn(product, product_variant1, product_variant2, product_variant3, product_variant4);
    await this.saveStockIn();
}

async stockInProductWithVariantTokopediaUsability(product, product_variant1, product_variant2, product_variant3, product_variant4){
    await this.stockInSelectPembelianUsability();
    // select channel tokopedia
    await this.selectAndAddProductWithVariantFromPopup(product, product_variant1, product_variant2, product_variant3, product_variant4);
    await this.singleUpdateProductWithVariantStockIn(product, product_variant1, product_variant2, product_variant3, product_variant4);
    await this.saveStockIn();
}

async stockInProductWithVariantShopee(product, product_variant1, product_variant2, product_variant3, product_variant4){
    await this.stockInSelectPembelian();
    // select channel shopee
    await this.selectAndAddProductWithVariantFromPopup(product, product_variant1, product_variant2, product_variant3, product_variant4);
    await this.singleUpdateProductWithVariantStockIn(product, product_variant1, product_variant2, product_variant3, product_variant4);
    await this.saveStockIn();
}

async stockInProductUsabilityWithVariant(product, product_variant1, product_variant2){
    await this.validateStockInUsabilityInitialPageWithVariant(product);
    await this.singleUpdateProductWithVariantStockInUsability(product, product_variant1, product_variant2);
    await this.saveStockIn();
}

async stockInProductWithVariantShopeeUsability(product, product_variant1, product_variant2, product_variant3, product_variant4){
    await this.stockInSelectPembelian();
    // select channel shopee
    await this.selectAndAddProductWithVariantFromPopup(product, product_variant1, product_variant2, product_variant3, product_variant4);
    await this.singleUpdateProductWithVariantStockIn(product, product_variant1, product_variant2, product_variant3, product_variant4);
    await this.saveStockIn();
}

async getMovementInfo(movement_info){
    var category = await this.page.textContent(this.category_activity_dropdown);
    movement_info.category_activity = category.replace("Kategori Aktivitas Stok Masuk","").replace("PembelianPengembalian","");
    console.log("category = "+await movement_info.category_activity);
    await this.page.fill(this.saving_notes_value,await movement_info.saving_notes);
}

async stockInWithCostProductWithVariant(movement_info, product, product_variant1, product_variant2){
    await this.stockInSelectPembelian();
    await this.getMovementInfo(movement_info);
    await this.selectAndAddProductWithCostVariantFromPopup(product, product_variant1, product_variant2);
    await this.singleUpdateProductWithCostVariantStockIn(product, product_variant1, product_variant2);
    await this.saveStockIn();
}

async stockInWithCostProductWithVariantUsability(movement_info, product, product_variant1, product_variant2){
    await this.stockInSelectPembelianUsability();
    await this.getMovementInfo(movement_info);
    await this.selectAndAddProductWithCostVariantFromPopup(product, product_variant1, product_variant2);
    await this.singleUpdateProductWithCostVariantStockIn(product, product_variant1, product_variant2);
    await this.saveStockIn();
}

async stockInProductWithVariantTiktok(...product){
    await this.stockInSelectPembelian();
    // select channel tiktok
    await this.selectAndAddProductWithVariantFromPopup(...product);
    await this.singleUpdateProductWithVariantStockIn(...product);
    await this.saveStockIn();
}

async stockInProductWithVariantTiktokUsability(...product){
    await this.stockInSelectPembelianUsability();
    // select channel tiktok
    await this.selectAndAddProductWithVariantFromPopup(...product);
    await this.singleUpdateProductWithVariantStockIn(...product);
    await this.saveStockIn();
}

async stockInProductWithVariantAllChannel(product, product_variant1, product_variant2 , product_variant3, product_variant4){
    await this.stockInSelectPembelian();
    // select channel all active channel
    await this.selectAndAddProductWithVariantFromPopup(product, product_variant1, product_variant2 , product_variant3, product_variant4);
    await this.singleUpdateProductWithVariantStockIn(product, product_variant1, product_variant2 , product_variant3, product_variant4);
    await this.saveStockIn();
}

async stockInProductWithVariantAllChannelUsability(product, product_variant1, product_variant2 , product_variant3, product_variant4){
    await this.stockInSelectPembelianUsability();
    // select channel all active channel
    await this.selectAndAddProductWithVariantFromPopup(product, product_variant1, product_variant2 , product_variant3, product_variant4);
    await this.singleUpdateProductWithVariantStockIn(product, product_variant1, product_variant2 , product_variant3, product_variant4);
    await this.saveStockIn();
}

async validateProduct(){
    //search product
    //click product
    //assert product
}

async getProductVarianNameInList(){
    let product_varian_names = [];
    // get product varian name in list
    let productVariantNumbers = await this.page.locator(this.product_list_variant_name).count();
    for (let i = 0; i < productVariantNumbers; i++)  {
        product_varian_names.push(await this.page.locator(this.product_list_variant_name).nth(i).textContent());
    }
    return product_varian_names
}

async setDateNew(date) {
    // set date
    const start_date = new Date();
    start_date.setDate(start_date.getDate() + date);
    const dd = String(start_date.getDate()).padStart(2, '0');
    const mm = String(start_date.getMonth() + 1).padStart(2, '0');
    const yyyy = start_date.getFullYear();
    const set_date = `${yyyy}-${mm}-${dd}`;
    return set_date
}

async setDateAndTimeNew(date, time='') {
    // set date
    const set_date = `${await this.setDateNew(date)}`;
    // set time
    const set_time = time == "" ? "" : `T${await this.setTime(time)}`;
    // set date and time format
    const set_date_time = `${set_date}${set_time}`;
    return set_date_time
}

async setTime(minutes) {
    var currentTime = new Date();
    var Time = currentTime.setTime(currentTime.getTime() + (60000 * minutes));
    var date = new Date(Time);
    var date = new Date(Time);
    let hours
    if (date.getHours() < 10){
        hours = "0" + date.getHours();
    } else {
        hours = date.getHours();
    }
    var minutes = "0" + date.getMinutes();
    var seconds = "0" + date.getSeconds();
    var formattedTime = hours + ':' + minutes.substr(-2);
    return formattedTime
}

async stockInSelectPengembalian(){
    await this.validateStockInInitialPage();
    await this.page.click(this.category_activity_dropdown);
    await this.page.click(this.category_activity_dropdown_list);
    await this.validateStockInAfterSelectPengembalian();
}

async validateStockInAfterSelectPengembalian(order_data){
    await this.page.locator(this.activity_date_value).first().waitFor();
    await expect(this.page.locator(this.activity_date_value)).toBeEnabled();
    await expect(this.page.locator(this.import_order_button)).toBeVisible();
    await expect(this.page.locator(this.saving_notes_value)).toBeVisible();
    await this.page.locator(this.activity_date_title).first().waitFor();
    // validate initial period should be prefilled
    const initialDatePeriod = await this.page.inputValue(this.activity_date_value);
    expect(await initialDatePeriod).toContain(await this.setDateNew(0));
    await this.pengembalianValidateImportDataOrder(order_data);
}

async pengembalianValidateImportDataOrder(order_data){
    await this.page.click(this.import_order_button);
    await this.page.locator(this.import_order_popup_title).first().waitFor();
    await expect(this.page.locator(this.import_order_popup_title)).toHaveText('Daftar Pesanan Yang Perlu Pengembalian');
    await this.page.fill(this.import_order_popup_keyword_search,await order_data.order_id).press('Enter');
    await expect(this.page.locator(this.import_order_popup_marketplace_name)).toHaveText(await order_data.marketplace_name);
    await expect(this.page.locator(this.import_order_popup_shipping_name)).toHaveText(await order_data.import_order_popup_shipping_name);
    await expect(this.page.locator(this.import_order_popup_shipping_id)).toHaveText(await order_data.import_order_popup_shipping_id);
    await expect(this.page.locator(this.import_order_popup_product_name)).toHaveText(await order_data.product_name);
}

async validateStockInProblematicStock(product1,product2){
    // defect SAAS-3420
    // await expect(this.page.locator(this.stock_in_title)).toHaveText('Stok Masuk Baru'); // defect SAAS-2751
    await expect(this.page.locator(this.target_channel_list_offline).isChecked()).toBeTruthy();
    await expect(this.page.locator(this.target_channel_list_shopee)).toHaveAttribute('aria-checked', 'false');
    await expect(this.page.locator(this.add_sku_master)).toBeDisabled();
    await this.page.fill(this.keyword_search_field,await product1.product_name);
    await this.page.click(this.product_list_available_variant);
    await expect(this.page.locator(this.product_list_variant_total_stock_in+">> nth=0")).toHaveValue('2');
    await expect(this.page.locator(this.product_list_variant_total_stock_in+">> nth=1")).toHaveValue('0');
    await this.page.click(this.product_list_available_variant);
    await this.page.fill(this.keyword_search_field,'');
    await this.page.waitForTimeout(1000);
    // add automation for saas-3865
    await this.page.fill(this.keyword_search_field,await product2.product_name);
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product2.product_name);
}

async clickRemoveAddedProduct(...product){
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await this.page.locator(this.product_list_select_first_list).first().waitFor();
        await this.page.waitForTimeout(1000);
        await this.page.click(this.product_list_remove_icon);
        await this.page.fill(this.keyword_search_field,'');
    }
}

async stockInChannelMelakaMarket(...product){
    await this.stockInMMSelectPembelian();
    // assert shopee and tokopedia is hidden
    await expect(this.page.locator(this.target_channel_list_offline).isChecked()).toBeTruthy();
    await expect(this.page.locator(this.target_channel_list_Melaka_Market).isChecked()).toBeTruthy();
    await this.selectAndAddProductFromPopup(...product);
    await this.singleUpdateStockIn(...product);
    await this.saveStockIn(); 
}

async stockInChannelMelakaMarketUsability(...product){
    await this.stockInMMSelectPembelianUsability();
    // assert shopee and tokopedia is hidden
    await this.selectAndAddProductFromPopup(...product);
    await this.singleUpdateStockIn(...product);
    await this.saveStockIn();
}

async stockInProductWithVariantMelakaMarket(product, product_variant1, product_variant2, product_variant3, product_variant4){
    await this.stockInMMSelectPembelian();
    await this.selectAndAddProductWithVariantFromPopup(product, product_variant1, product_variant2, product_variant3, product_variant4);
    await this.singleUpdateProductWithVariantStockIn(product, product_variant1, product_variant2, product_variant3, product_variant4);
    await this.saveStockIn();
}

async stockInMMSelectPembelian(){
    await this.validateStockInInitialPage();
    await this.page.click(this.category_activity_dropdown);
    await this.page.click(this.category_activity_dropdown_list+">> nth=0");
    await this.validateMMStockInAfterSelectCategory();
}

async stockInMMSelectPembelianUsability(){
    await this.validateStockInInitialPageUsability();
    await this.page.click(this.category_activity_dropdown);
    await this.page.click(this.category_activity_dropdown_list+">> nth=0");
    await this.validateMMStockInAfterSelectCategoryUsability();
}

async validateMMStockInAfterSelectCategory(){
    await this.page.locator(this.activity_date_value).first().waitFor();
    await expect(this.page.locator(this.activity_date_value)).toBeEnabled();
    await expect(this.page.locator(this.saving_notes_value)).toBeVisible();
}

async validateMMStockInAfterSelectCategoryUsability(){
    await this.page.locator(this.activity_date_value).first().waitFor();
    await expect(this.page.locator(this.activity_date_value)).toBeEnabled();
    await expect(this.page.locator(this.saving_notes_value)).toBeVisible();
}

async validateMMStockInProblematicStock(product1,product2){
    await expect(this.page.locator(this.target_channel_list_Melaka_Market)).toHaveAttribute('aria-checked', 'false');
    await expect(this.page.locator(this.add_sku_master)).toBeDisabled();
    await this.page.fill(this.keyword_search_field,await product1.product_name);
    await this.page.click(this.product_list_available_variant);
    await expect(this.page.locator(this.product_list_variant_total_stock_in+">> nth=0")).toHaveValue('2');
    await expect(this.page.locator(this.product_list_variant_total_stock_in+">> nth=1")).toHaveValue('0');
    await this.page.click(this.product_list_available_variant);
    await this.page.fill(this.keyword_search_field,'');
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.keyword_search_field,await product2.product_name);
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product2.product_name);
}

async stockInToLow(product){
    await this.stockInMMSelectPembelian();
    await this.page.waitForTimeout(1000);
    await this.page.click(this.add_sku_master);
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.popup_add_product_keyword_search,await product.product_name);
    await this.page.waitForTimeout(2000);
    await this.page.click(this.popup_add_product_select_all);
    await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText(await product.product_name);
    await this.page.fill(this.popup_add_product_keyword_search,'');
    // click pilih SKU
    await this.page.click(this.popup_add_product_add_sku);
    await this.page.waitForTimeout(1000);
    await this.singleUpdateStockIn(product);    
    await this.page.fill(this.product_list_total_stock_in, await product.using_stock);
    await this.saveStockIn(); 
}

async validateNewStockInPage(){
    await this.page.waitForTimeout(1000);
    await expect(this.page.locator(this.stock_in_title)).toHaveText('Tambah Stok Baru');
    await expect(this.page.locator())
}

async stockInNew(...product){
    await this.validateStockInInitialPage();
    await this.page.fill(this.activity_date_value, await this.setDateAndTimeNew(0, -1));
    await this.page.waitForTimeout(3000);
    for (let x = 0; x < product.length; x++)  {
        // await this.page.fill(this.keyword_search_field,await product[x].product_name);
        // await this.page.locator(this.product_list_select_first_list).first().waitFor();
        // await this.page.waitForTimeout(1000);
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        await this.page.fill(this.product_list_total_stock_in, '2');
        await this.page.fill(this.product_list_modal_price, '10000');
        const product_total_modal_price = await this.page.textContent(this.product_list_total_modal_price);
        product[x].product_total_modal_price = product_total_modal_price.replace("Rp",'');
        await this.page.fill(this.keyword_search_field,'');
    }
    await this.saveStockIn();

}

}

module.exports = {ManagementInventoryStockInPage}
