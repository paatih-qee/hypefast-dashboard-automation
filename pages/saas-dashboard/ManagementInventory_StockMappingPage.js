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
    // error stock notif bar
    this.error_stock_notif_unexpected = '//*[contains(text(),"Sebuah kesalahan telah terjadi")]';
    this.error_stock_notif_problem_stock_title = '//*[@data-testid and contains(text(),"Wah, ada stok yang bermasalah")]';
    // stock mapping information
    this.stock_mapping_information = '[data-testid="inventory-stock-mapping__text__information-stock"]';
    this.active_channel_title = '[data-testid="inventory-stock-mapping__text__active-channel-title"]';
    this.active_channel_value = '[data-testid="inventory-stock-mapping__text__active-channel-value"]';
    this.keyword_search_field = '[data-testid="inventory-stock-mapping__field__keyword-search"]';
    this.bulk_update_button =  '[data-testid="inventory-stock-mapping__button__bulk-update"]';
    // product list table - product level
    this.product_list_select_all = '[data-testid="inventory-stock-mapping___checklist__select-all-product"]';
    this.product_list_select_product = '[data-testid="inventory-stock-mapping__checklist__select-product"]';
    this.product_list_product_name = '[data-testid="inventory-stock-mapping__checklist__select-product-name"]';
    this.product_list_product_sku = '[data-testid="inventory-stock-mapping__checklist__select-product-sku"]';
    this.product_list_available_stock = '[data-testid="inventory-stock-mapping__text__available-stock"]';
    this.product_list_available_stock_error = '[data-testid="inventory-stock-mapping__label__available-stock-error"]';
    this.product_list_offline_channel_stock = '[data-testid="inventory-stock-mapping__field__offline-channel-stock"]';
    this.product_list_tokopedia_channel_stock = '[data-testid="inventory-stock-mapping__field__tokopedia-channel-stock"]';
    this.product_list_melaka_market_channel_stock = '[data-testid="inventory-stock-mapping__field__melaka_market-channel-stock"]';
    this.product_list_shopee_channel_stock = '[data-testid="inventory-stock-mapping__field__shopee-channel-stock"]';
    this.product_list_tiktok_channel_stock = '[data-testid="inventory-stock-mapping__field__tiktok-channel-stock"]';
    this.product_list_available_variant = '[data-testid="inventory-stock-mapping__text__available-variant"]';
    this.product_list_offline_channel_column_title = '[data-testid="inventory-stock-mapping__text__offline-channel-column-title"]';
    this.product_list_tokopedia_channel_column_title = '[data-testid="inventory-stock-mapping__text__tokopedia-channel-column-title"]';
    this.product_list_shopee_channel_column_title = '[data-testid="inventory-stock-mapping__text__shopee-channel-column-title"]';
    this.product_list_error_stock_offline = '[data-testid="inventory-stock-mapping__field__offline-channel-stock__error"]';
    this.product_list_error_stock_tokopedia = '[data-testid="inventory-stock-mapping__field__tokopedia-channel-stock__error"]';
    this.product_list_error_stock_shopee = '[data-testid="inventory-stock-mapping__field__shopee-channel-stock__error"]';
    // product list - variant level
    this.select_variant_checklist = '[data-testid="inventory-stock-mapping__checklist__select-variant"]';
    this.product_list_variant_name = '[data-testid="inventory-stock-mapping__text__variant-name"]';
    this.product_list_variant_sku = '[data-testid="inventory-stock-mapping__text__variant-sku"]';
    this.product_list_offline_channel_variant_stock = '[data-testid="inventory-stock-mapping__field__offline-channel-variant-stock"]';
    this.product_list_tokopedia_channel_variant_stock = '[data-testid="inventory-stock-mapping__field__tokopedia-channel-variant-stock"]';
    this.product_list_melaka_market_channel_variant_stock = '[data-testid="inventory-stock-mapping__field__melaka_market-channel-variant-stock"]';
    this.product_list_shopee_channel_variant_stock = '[data-testid="inventory-stock-mapping__field__shopee-channel-variant-stock"]';
    this.product_list_tiktok_channel_variant_stock = '[data-testid="inventory-stock-mapping__field__tiktok-channel-variant-stock"]';
    this.product_list_variant_available_stock_error = '[data-testid="inventory-stock-mapping__label__variant-available-stock-error"]';
    // popup bulk update
    this.popup_bulk_update_title = '[data-testid="inventory-stock-mapping-bulk-popup__text__title"]';
    this.popup_bulk_update_close = '[data-testid="inventory-stock-mapping-bulk-popup__icon__close"]';
    this.popup_bulk_update_select_all = '[data-testid="inventory-stock-mapping-bulk-popup__checklist__select-all"]';
    this.popup_bulk_update_select_offline_channel = '[data-testid="inventory-stock-mapping-bulk-popup__checklist__select-offline-channel"]';
    this.popup_bulk_update_select_tokopedia = '[data-testid="inventory-stock-mapping-bulk-popup__checklist__select-tokopedia"]';
    this.popup_bulk_update_select_shopee = '[data-testid="inventory-stock-mapping-bulk-popup__checklist__select-shopee"]';
    this.popup_bulk_update_select_tiktok = '[data-testid="inventory-stock-mapping-bulk-popup__checklist__select-tiktok"]';
    this.popup_bulk_update_offline_channel_field = '[data-testid="inventory-stock-mapping-bulk-popup__field__offline-channel"]';
    this.popup_bulk_update_tokopedia_field = '[data-testid="inventory-stock-mapping-bulk-popup__field__tokopedia"]';
    this.popup_bulk_update_shopee_field = '[data-testid="inventory-stock-mapping-bulk-popup__field__shopee"]';
    this.popup_bulk_update_tiktok_field = '[data-testid="inventory-stock-mapping-bulk-popup__field__tiktok"]';
    this.popup_bulk_update_cancel = '[data-testid="inventory-stock-mapping-bulk-popup__button__batalkan"]';
    this.popup_bulk_update_apply = '[data-testid="inventory-stock-mapping-bulk-popup__button__apply"]';
    this.popup_bulk_error_stock_offline = '[data-testid="inventory-stock-mapping-bulk-popup__field__offline-channel__error"]';
    this.popup_bulk_error_stock_tokopedia = '[data-testid="inventory-stock-mapping-bulk-popup__field__tokopedia__error"]';
    this.popup_bulk_error_stock_shopee = '[data-testid="inventory-stock-mapping-bulk-popup__field__shopee__error"]';
    // snackbar success bulk update
    this.bulk_update_snackbar = '[data-testid="inventory-stock-mapping-bulk-popup__snackbar__bulk-update"]';
    // product list pagination
    this.product_list_previous_page = '[data-testid="inventory-stock-mapping__icon__previous-page]';
    this.product_list_next_page = '[data-testid="inventory-stock-mapping__icon__next-page]';
    // cancel and save button
    this.cancel_button = '[data-testid="inventory-stock-mapping__button__cancel"]';
    this.save_button = '[data-testid="inventory-stock-mapping__button__save"]';
    // save pop up
    this.popup_save_stock_mapping_title = '[data-testid="popup-save-stock-mapping__text__title"]';
    this.popup_save_stock_mapping_close = '[data-testid="popup-save-stock-mapping__icon__close"]';
    this.popup_save_stock_mapping_cancel = '[data-testid="popup-save-stock-mapping__button__cancel"]';
    this.popup_save_stock_mapping_save = '[data-testid="popup-save-stock-mapping__button__save"]';
    // cancel popup
    this.popup_cancel_stock_mapping_title = '[data-testid="popup-cancel-stock-mapping__text__title]';
    this.popup_cancel_stock_mapping_close = '[data-testid="popup-cancel-stock-mapping__icon__close]';
    this.popup_cancel_stock_mapping_cancel = '[data-testid="popup-cancel-stock-mapping__button__cancel]';
    this.popup_cancel_stock_mapping_save = '[data-testid="popup-cancel-stock-mapping__button__save]';
    // other menu popup
    this.popup_others_stock_mapping_title = '[data-testid="popup-others-stock-mapping__text__title]';
    this.popup_others_stock_mapping_close = '[data-testid="popup-others-stock-mapping__icon__close]';
    this.popup_others_stock_mapping_cancel = '[data-testid="popup-others-stock-mapping__button__cancel]';
    this.popup_others_stock_mapping_save = '[data-testid="popup-others-stock-mapping__button__save]';
    // pagination
    this.previous_arrow = '[data-testid="inventory-stock-mapping__icon__arrow__previous"]';
    this.next_arrow = '[data-testid="inventory-stock-mapping__icon__arrow__next"]';
    this.stock_mapping_page = '[data-testid="inventory-stock-mapping__icon__index"]';
    this.last_page = '//*[@data-testid="inventory-stock-mapping__icon__arrow__next"]/preceding-sibling::*[1]';
    // search not found
    this.search_not_found = '[data-testid="inventory-stock-mapping__text__search-not-found"]';
}

async validateStockMappingInitialStaticText(){
    await expect(this.page.locator(this.stock_mapping_title)).toHaveText('Pemetaan Stok');
    await expect(this.page.locator(this.stock_Mapping_subtitle)).toHaveText('Persebaran stok produk di tiap channel penjualanmu.');
    await expect(this.page.locator(this.cancel_button)).toHaveText('Kembali');
    //await expect(this.page.locator(this.save_button)).toBeDisabled();
}

async validateStockMappingProduct(product1){
    await this.validateStockMappingInitialStaticText();
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product1.product_name);
    await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product1.product_sku);
}

async validateStockMappingSearchProduct(...product){
    await this.validateStockMappingInitialStaticText();
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await this.page.keyboard.press('Enter');
        await this.page.waitForTimeout(1000);
        await this.page.locator(this.product_list_product_name).first().waitFor();

        // Validation search result should give 1 search product only, not 2 products
        // To handle previous Defect SAAS-3302
        await expect(this.page.locator(this.product_list_product_name).nth(0)).toBeVisible();
        await expect(this.page.locator(this.product_list_product_name).nth(0)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_name).nth(1)).not.toBeVisible();

        product[x].product_sku = await this.page.textContent(this.product_list_product_sku);
        // await expect(this.page.locator(this.product_list_offline_channel_column_title)).toHaveText("Toko Offline"); // defect saas-3298
        await expect(this.page.locator(this.product_list_tokopedia_channel_column_title)).toHaveText("Tokopedia");
        await expect(this.page.locator(this.product_list_shopee_channel_column_title)).toHaveText("Shopee");
        await expect(this.page.locator(this.next_arrow)).toBeDisabled();
        await expect(this.page.locator(this.previous_arrow)).toBeDisabled();
        await this.page.fill(this.keyword_search_field,'');
        await this.page.keyboard.press('Enter');
    }
}

async validateStockMappingSimilarProduct(...product) {
    await this.validateStockMappingInitialStaticText();
    for (let x = 0; x < product.length; x++) {
        await this.page.fill(this.keyword_search_field, await product[x].product_name);
        await this.page.keyboard.press('Enter');
        await expect(this.page.locator(this.product_list_product_name).nth(0)).toContainText(await product[x].product_name, {timeout:10000});

        product[x].product_sku = await this.page.textContent(this.product_list_product_sku);
        // await expect(this.page.locator(this.product_list_offline_channel_column_title)).toHaveText("Toko Offline"); // defect saas-3298
        await expect(this.page.locator(this.product_list_tokopedia_channel_column_title)).toHaveText("Tokopedia");
        await expect(this.page.locator(this.product_list_shopee_channel_column_title)).toHaveText("Shopee");

        // Validation do search result, click last page then shouldn't show broken web (Sebuah kesalahan telah terjadi)
        // Handle Defect SAAS-3303
        await this.page.locator(this.last_page).click();
        await expect(this.page.locator(this.error_stock_notif_unexpected)).not.toBeVisible();
    }
}

async stockMappingValidateSearchFailed(){
    await this.validateStockMappingInitialStaticText();
    await this.page.fill(this.keyword_search_field,"rrrr");
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
    await expect(this.page.locator(this.search_not_found)).toHaveText("Maaf, tidak ada hasil sesuai filter.Ubah filtermu untuk menampilkan data.");
    await this.page.fill(this.keyword_search_field,'');
    await this.page.keyboard.press('Enter');
}

async stockMappingClickBack(){
    await this.page.locator(this.cancel_button).first().waitFor();
    await expect(this.page.locator(this.cancel_button)).toHaveText("Kembali");
    await this.page.click(this.page.locator(this.cancel_button));
}

async stockMappingClickCancel(){
    await this.page.locator(this.cancel_button).first().waitFor();
    await expect(this.page.locator(this.cancel_button)).toHaveText("Batalkan");
    await this.page.click(this.page.locator(this.cancel_button));
    await this.page.locator(this.popup_cancel_stock_mapping_title).first().waitFor();
    await expect(this.page.locator(this.popup_cancel_stock_mapping_title)).toHaveText("Yakin batalkan perubahan?");
    await this.page.click(this.page.locator(this.popup_cancel_stock_mapping_save));
}

async stockmappingClickOtherMenu(){
    // click other menu
    await this.page.waitForSelector(this.popup_others_stock_mapping_title,{timeout:10000});
    await expect(this.page.locator(this.popup_others_stock_mapping_title)).toHaveText("Yakin mau pindah halaman?");
    await this.page.click(this.page.locator(this.popup_others_stock_mapping_cancel));
    await expect(this.page.locator(this.stock_mapping_title)).toHaveText('Pemetaan Stok');
    // click other menu
    await this.page.waitForSelector(this.popup_others_stock_mapping_title,{timeout:10000});
    await expect(this.page.locator(this.popup_others_stock_mapping_title)).toHaveText("Yakin mau pindah halaman?");
    await this.page.click(this.page.locator(this.popup_others_stock_mapping_close));
    await expect(this.page.locator(this.stock_mapping_title)).toHaveText('Pemetaan Stok');
    // click other menu
    await this.page.waitForSelector(this.popup_others_stock_mapping_title,{timeout:10000});
    await expect(this.page.locator(this.popup_others_stock_mapping_title)).toHaveText("Yakin mau pindah halaman?");
    await this.page.click(this.page.locator(this.popup_others_stock_mapping_save));
    await expect(this.page.locator(this.stock_mapping_title)).not.toBeVisible();
}

async stockMappingBulkUpdate(stock, product1){
    // validate bulk update button is not visible
    //await expect(this.page.locator(this.bulk_update_button)).not.toBeVisible();
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
    // await this.page.click(this.product_list_select_product); // this element is hidden for single product
    //await this.page.locator(this.popup_bulk_update_title).first().waitFor(); // defect saas-3601
    await this.page.fill(this.keyword_search_field,''); // defect from saas-194 , button bul not visible after search
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
    await this.page.locator(this.bulk_update_button).first().waitFor();
    await this.page.click(this.bulk_update_button);
    await this.page.locator(this.popup_bulk_update_title).first().waitFor();
    await this.page.click(this.popup_bulk_update_select_offline_channel);
    await expect(this.page.locator(this.popup_bulk_update_select_offline_channel)).toBeChecked();
    await this.page.fill(this.popup_bulk_update_offline_channel_field, await stock.offline);
    await expect(this.page.locator(this.popup_bulk_update_select_tokopedia)).not.toBeChecked();
    await this.page.fill(this.popup_bulk_update_tokopedia_field, await stock.tokopedia);
    await this.page.click(this.popup_bulk_update_select_tokopedia);
    await expect(this.page.locator(this.popup_bulk_update_select_tokopedia)).toBeChecked();
    await this.page.click(this.popup_bulk_update_select_shopee);
    await expect(this.page.locator(this.popup_bulk_update_select_shopee)).toBeChecked();
    await this.page.fill(this.popup_bulk_update_shopee_field, await stock.shopee);
    await this.page.click(this.popup_bulk_update_apply); // Defect SAAS-5110
    // await expect(this.page.locator(this.bulk_update_snackbar)).toHaveText('Update sekaligus telah dilakukan! Namun jangan lupa untuk menyimpan perubahanmu.'); // Defect SAAS-3584
}

async stockMapSingleUpdateAllChannel(product1,stock,initial_stock){
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
    product1.product_sku = await this.page.textContent(this.product_list_product_sku);
    initial_stock.tokopedia = await this.page.textContent(this.product_list_tokopedia_channel_stock);
    initial_stock.shopee = await this.page.textContent(this.product_list_shopee_channel_stock);
    initial_stock.offline = await this.page.textContent(this.product_list_offline_channel_stock);
    stock.melaka = await this.page.textContent(this.product_list_available_stock);
    // await this.page.click(this.product_list_select_product);
    await this.page.fill(this.product_list_offline_channel_stock, await stock.offline);
    await this.page.fill(this.product_list_shopee_channel_stock, await stock.shopee);
    await this.page.fill(this.product_list_tokopedia_channel_stock, await stock.tokopedia);
    await this.stockMappingClickSave();
}

async stockMappingProductBulkUpdateTokopedia(product1,stock){
    // validate bulk update button is not visible
    await expect(this.page.locator(this.bulk_update_button)).not.toBeVisible();
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.click(this.page.locator(this.product_list_select_product))
    await this.page.locator(this.bulk_update_button).first().waitFor();
    await this.page.click(this.page.locator(this.bulk_update_button));
    await this.page.locator(this.popup_bulk_update_title).first().waitFor();
    // uncheck other channel
    await this.page.click(this.page.locator(this.popup_bulk_update_select_offline_channel));
    await this.page.click(this.page.locator(this.popup_bulk_update_select_shopee));
    await this.page.click(this.page.locator(this.popup_bulk_update_select_tiktok));
    // input tokopedia
    await this.page.fill(this.popup_bulk_update_tokopedia_field, await stock.tokopedia);
    await this.page.click(this.popup_bulk_update_apply);
    await expect(this.page.locator(this.bulk_update_snackbar)).toHaveText('Update sekaligus telah dilakukan! Namun jangan lupa untuk menyimpan perubahanmu.');
}

async stockMappingProductBulkUpdateShopee(product1,stock){
    // validate bulk update button is not visible
    await expect(this.page.locator(this.bulk_update_button)).not.toBeVisible();
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.click(this.page.locator(this.product_list_select_product))
    await this.page.locator(this.bulk_update_button).first().waitFor();
    await this.page.click(this.page.locator(this.bulk_update_button));
    await this.page.locator(this.popup_bulk_update_title).first().waitFor();
    // uncheck other channel
    await this.page.click(this.page.locator(this.popup_bulk_update_select_offline_channel));
    await this.page.click(this.page.locator(this.popup_bulk_update_select_tokopedia));
    await this.page.click(this.page.locator(this.popup_bulk_update_select_tiktok));
    // input shopee
    await this.page.fill(this.popup_bulk_update_shopee_field, await stock.shopee);
    await this.page.click(this.popup_bulk_update_apply);
    await expect(this.page.locator(this.bulk_update_snackbar)).toHaveText('Update sekaligus telah dilakukan! Namun jangan lupa untuk menyimpan perubahanmu.');
}

async stockMappingProductBulkUpdateTiktok(product1,stock){
    // validate bulk update button is not visible
    await expect(this.page.locator(this.bulk_update_button)).not.toBeVisible();
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.click(this.page.locator(this.product_list_select_product))
    await this.page.locator(this.bulk_update_button).first().waitFor();
    await this.page.click(this.page.locator(this.bulk_update_button));
    await this.page.locator(this.popup_bulk_update_title).first().waitFor();
    // uncheck other channel
    await this.page.click(this.page.locator(this.popup_bulk_update_select_offline_channel));
    await this.page.click(this.page.locator(this.popup_bulk_update_select_tokopedia));
    await this.page.click(this.page.locator(this.popup_bulk_update_select_shopee));
    // input tiktok
    await this.page.fill(this.popup_bulk_update_tiktok_field, await stock.tiktok);
    await this.page.click(this.popup_bulk_update_apply);
    await expect(this.page.locator(this.bulk_update_snackbar)).toHaveText('Update sekaligus telah dilakukan! Namun jangan lupa untuk menyimpan perubahanmu.');
}

async validateStockMappingValueProduct(stock,...product){
    await this.validateStockMappingInitialStaticText();
    for (let x = 0; x < product.length; x++)  {
        await this.page.waitForTimeout(1000);
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await this.page.waitForTimeout(1000);
        await this.page.keyboard.press('Enter');
        await this.page.locator(this.product_list_product_name).first().waitFor();
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        product[x].product_sku = await this.page.textContent(this.product_list_product_sku);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        await expect(this.page.locator(this.product_list_offline_channel_stock)).toHaveValue(await stock.offline);
        await expect(this.page.locator(this.product_list_tokopedia_channel_stock)).toHaveValue(await stock.tokopedia);
        await expect(this.page.locator(this.product_list_shopee_channel_stock)).toHaveValue(await stock.shopee);
        stock.melaka = await this.page.textContent(this.product_list_available_stock);
        await this.page.waitForTimeout(1000);
        await this.page.fill(this.keyword_search_field,'');
        await this.page.waitForTimeout(1000);
        await this.page.keyboard.press('Enter');
    }
}

async changeBackStockProduct(stock,...product){
    await this.validateStockMappingInitialStaticText();
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await this.page.keyboard.press('Enter');
        await this.page.locator(this.product_list_product_name).first().waitFor();
        // await this.page.click(this.product_list_select_product); // product will be automatioc selected when search only have result 1 product
        // await expect(this.page.locator(this.product_list_select_product)).toBeChecked();
        await this.page.fill(this.product_list_offline_channel_stock , await stock.melaka);
        await this.page.fill(this.product_list_tokopedia_channel_stock , await stock.melaka);
        await this.page.fill(this.product_list_shopee_channel_stock , await stock.melaka);
        await this.stockMappingClickSave();
    }
}

async revalidateStockMappingValueProduct(stock,...product){
    await this.validateStockMappingInitialStaticText();
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await this.page.keyboard.press('Enter');
        await this.page.locator(this.product_list_product_name).first().waitFor();
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        await expect(this.page.locator(this.product_list_offline_channel_stock)).toHaveValue(await stock.melaka);
        await expect(this.page.locator(this.product_list_tokopedia_channel_stock)).toHaveValue(await stock.melaka);
        await expect(this.page.locator(this.product_list_shopee_channel_stock)).toHaveValue(await stock.melaka);
        await this.page.fill(this.keyword_search_field,'');
        await this.page.keyboard.press('Enter');
    }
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

async validateStockMappingValueVariant(stock,product1,...variants){
    await this.validateStockMappingInitialStaticText();
    //await this.page.waitForSelector(this.keyword_search_field);
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.keyword_search_field,await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
    let total_variant = variants.length;
    let product_varian_names = await this.getProductVarianNameInList();
    for (let i = 0; i < total_variant; i++)  {
        let index = product_varian_names.indexOf(await variants[i].name);
        // await expect(this.page.locator(this.product_list_variant_name).nth(index)).toHaveText(await variants[i].name); // flacky code , should be fixed
        // await expect(this.page.locator(this.product_list_variant_sku).nth(index)).toHaveText(await variants[i].sku); // flacky code , should be fixed
        await expect(this.page.locator(this.product_list_offline_channel_variant_stock).nth(index)).toHaveValue(await stock.offline);
        await expect(this.page.locator(this.product_list_tokopedia_channel_variant_stock).nth(index)).toHaveValue(await stock.tokopedia);
        await expect(this.page.locator(this.product_list_shopee_channel_variant_stock).nth(index)).toHaveValue(await stock.shopee);
    }
    await this.page.click(this.product_list_available_variant);
    await this.page.fill(this.keyword_search_field,'');
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
}

async searchAndValidateProductBeforeChecklist(stock,product1){
    await this.page.fill(this.keyword_search_field,await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.locator(this.product_list_product_name).first().waitFor();
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product1.product_name);
    product1.product_sku = await this.page.textContent(this.product_list_product_sku);
    stock.melaka = await this.page.textContent(this.product_list_available_stock);
    stock.offline = await this.page.inputValue(this.product_list_offline_channel_stock);
    stock.tokopedia = await this.page.inputValue(this.product_list_tokopedia_channel_stock);
    stock.shopee = await this.page.inputValue(this.product_list_shopee_channel_stock);
    await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product1.product_sku);
    await expect(this.page.locator(this.product_list_offline_channel_stock)).toHaveValue(await stock.offline);
    await expect(this.page.locator(this.product_list_tokopedia_channel_stock)).toHaveValue(await stock.tokopedia);
    await expect(this.page.locator(this.product_list_shopee_channel_stock)).toHaveValue(await stock.shopee);
    await this.page.fill(this.keyword_search_field,'');
    await this.page.keyboard.press('Enter');
}

async searchAndValidateProductAfterChecklist(stock,product1){
    await this.page.fill(this.keyword_search_field,await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.locator(this.product_list_product_name).first().waitFor();
    // await this.page.click(this.product_list_select_product); remove code search single product will be automatically selected
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product1.product_name);
    await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product1.product_sku);
    await expect(this.page.locator(this.product_list_offline_channel_stock)).toHaveValue(await stock.offline);
    await expect(this.page.locator(this.product_list_tokopedia_channel_stock)).toHaveValue(await stock.tokopedia);
    await expect(this.page.locator(this.product_list_shopee_channel_stock)).toHaveValue(await stock.shopee);
    // await this.page.click(this.product_list_select_product);
    await this.page.fill(this.keyword_search_field,'');
    await this.page.keyboard.press('Enter');
}

async stockMappingClickSave(){
    await this.page.locator(this.save_button).first().waitFor();
    await this.page.click(this.save_button);
    await this.page.locator(this.popup_save_stock_mapping_title).first().waitFor();
    await expect(this.page.locator(this.popup_save_stock_mapping_title)).toHaveText('Simpan pergerakan stok baru?');
    await this.page.click(this.popup_save_stock_mapping_save);
}

async stockMappingProductBulkUpdate(stock,product1){
    await this.validateStockMappingInitialStaticText();
    await this.stockMappingBulkUpdate(stock,product1);
    await this.validateStockMappingValueProduct(stock,product1);
    await this.stockMappingClickSave();
}

async stockMappingVariantBulkUpdate(product1,stock,variants1,variants2){
    await this.validateStockMappingInitialStaticText();
    await this.stockMappingBulkUpdate(stock,product1);
    await this.validateStockMappingValueVariant(stock,product1,variants1,variants2);
    await this.stockMappingClickSave();
}

async stockMappingProductBulkUpdateTokopedia(stock,product1){
    await this.validateStockMappingInitialStaticText();
    await this.stockMappingProductBulkUpdateTokopedia(stock,product1);
    await this.validateStockMappingValueProduct(stock,product1);
    await this.stockMappingClickSave();
}

async stockMappingProductBulkUpdateShopee(stock,product1){
    await this.validateStockMappingInitialStaticText();
    await this.stockMappingProductBulkUpdateShopee(stock,product1);
    await this.validateStockMappingValueProduct(stock,product1);
    await this.stockMappingClickSave();
}

async stockMappingProductBulkUpdateTiktok(stock,product1){
    await this.validateStockMappingInitialStaticText();
    await this.stockMappingProductBulkUpdateTiktok(stock,product1);
    await this.validateStockMappingValueProduct(stock,product1);
    await this.stockMappingClickSave();
}

async stockMappingCancel(stock,product1){
    await this.validateStockMappingInitialStaticText();
    await this.stockMappingBulkUpdate(stock,product1);
    await this.stockMappingCancel();
}

async stockMappingClickOtherMenu(stock,product1){
    await this.validateStockMappingInitialStaticText();
    await this.stockMappingBulkUpdate(stock,product1);
    await this.stockMappingClickOtherMenu();
}

async validateStockAllocationAndMappingPaging(){
    await expect(this.page.locator(this.previous_arrow)).toBeDisabled();
    await expect(this.page.locator(this.next_arrow)).toBeEnabled();
    await this.page.click(this.stock_mapping_page+">> nth=1");
    await expect(this.page.locator(this.stock_mapping_page+">> nth=1")).toBeFocused();
    await this.page.click(this.stock_mapping_page+">> nth=0");
    await expect(this.page.locator(this.previous_arrow)).toBeDisabled();
    await expect(this.page.locator(this.next_arrow)).toBeEnabled();
}

async validateProblemStockNotif() {
    // Validation do search result, click list problem stock button
    // Then shouldn't show pop up bulk update (title of update stok sekaligus)
    // Handle Defect SAAS-3388
    await expect(this.page.locator(this.popup_bulk_update_title)).not.toBeVisible();
    await expect(this.page.locator(this.error_stock_notif_problem_stock_title)).toBeVisible();
    //await expect(this.page.locator(this.error_stock_snackbar_stock_in)).toHaveText("Stok Masuk Baru"); // defect saas-3597 low defect
}

async problematicStockAccessStockIn(product1){
    await this.page.click(this.error_stock_snackbar_stock_in);
}

async validateProductMappingProductWithStockProblem(product1, product2){
    // search product without variant
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.product_list_available_stock_error)).toBeVisible();
    await expect(this.page.locator(this.product_list_available_stock_error)).toHaveText('Stok bermasalah');
    await expect(this.page.locator(this.product_list_offline_channel_stock)).toHaveValue('12');
    await this.page.fill(this.keyword_search_field,'');
    await this.page.keyboard.press('Enter');
    // search product with variant
    await this.page.fill(this.keyword_search_field, await product2.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.click(this.product_list_available_variant);
    await expect(this.page.locator(this.product_list_available_stock_error)).toBeVisible();
    await expect(this.page.locator(this.product_list_available_stock_error)).toHaveText('Stok bermasalah'); // Defect SAAS-3646
    await this.page.fill(this.keyword_search_field,'');
    await this.page.keyboard.press('Enter');
}

async stockMappingChangeback(stock,product1) {
    // await this.revalidateStockMappingValueProduct(stock,product1);
    await this.changeBackStockProduct(stock,product1)
}

async validateProductChecklist(stock,product1){
    await this.searchAndValidateProductBeforeChecklist(stock,product1);
    await this.searchAndValidateProductAfterChecklist(stock,product1)
}

async validateBulkUpdateError(stock,product1){
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product1.product_name);
    //await this.page.locator(this.popup_bulk_update_title).first().waitFor(); // defect saas-3601
    await this.page.fill(this.keyword_search_field,''); // defect from saas-194 , button bul not visible after search
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
    await this.page.locator(this.bulk_update_button).first().waitFor();
    await this.page.click(this.bulk_update_button);
    await this.page.locator(this.popup_bulk_update_title).first().waitFor();
    await this.page.click(this.popup_bulk_update_select_all);
    await expect(this.page.locator(this.popup_bulk_update_select_offline_channel)).toBeChecked();
    await expect(this.page.locator(this.popup_bulk_update_select_tokopedia)).toBeChecked();
    await expect(this.page.locator(this.popup_bulk_update_select_shopee)).toBeChecked();
    await this.page.fill(this.popup_bulk_update_offline_channel_field, await stock.offline);
    await expect(this.page.locator(this.popup_bulk_error_stock_offline)).toHaveText('Tidak boleh lebih dari stok tersedia.');
    await this.page.fill(this.popup_bulk_update_tokopedia_field, await stock.tokopedia);
    await expect(this.page.locator(this.popup_bulk_error_stock_tokopedia)).toHaveText('Tidak boleh lebih dari stok tersedia.');
    await this.page.fill(this.popup_bulk_update_shopee_field, await stock.shopee);
    await expect(this.page.locator(this.popup_bulk_error_stock_shopee)).toHaveText('Tidak boleh lebih dari stok tersedia.');
    await expect(this.page.locator(this.popup_bulk_update_apply)).toBeDisabled();
}

async validateSingleUpdateError(stock,product1){
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product1.product_name);
    await this.page.fill(this.product_list_offline_channel_stock, '');
    await expect(this.page.locator(this.product_list_error_stock_offline)).toHaveText('Wajib diisi');
    await this.page.fill(this.product_list_offline_channel_stock, await stock.offline);
    await expect(this.page.locator(this.product_list_error_stock_offline)).toHaveText('Tidak dapat melebihi jumlah stok tersedia.');
    await this.page.fill(this.product_list_shopee_channel_stock, '');
    await expect(this.page.locator(this.product_list_error_stock_shopee)).toHaveText('Wajib diisi');
    await this.page.fill(this.product_list_shopee_channel_stock, await stock.shopee);
    await expect(this.page.locator(this.product_list_error_stock_shopee)).toHaveText('Tidak dapat melebihi jumlah stok tersedia.');
    await this.page.fill(this.product_list_tokopedia_channel_stock, '');
    await expect(this.page.locator(this.product_list_error_stock_tokopedia)).toHaveText('Wajib diisi');
    await this.page.fill(this.product_list_tokopedia_channel_stock, await stock.tokopedia);
    await expect(this.page.locator(this.product_list_error_stock_tokopedia)).toHaveText('Tidak dapat melebihi jumlah stok tersedia.');
    await expect(this.page.locator(this.save_button)).toBeDisabled();
}

async validateMMProductMappingProductWithStockProblem(product1, product2){
    // search product without variant
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    product1.melaka_stock = await this.page.textContent(this.product_list_available_stock);
    const off_stock = await this.page.inputValue(this.product_list_melaka_market_channel_stock);
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.product_list_available_stock_error)).toBeVisible();
    await expect(this.page.locator(this.product_list_available_stock_error)).toHaveText('Stok bermasalah');
    await expect(this.page.locator(this.product_list_offline_channel_stock)).toHaveValue(await off_stock);
    await this.page.fill(this.keyword_search_field,'');
    await this.page.keyboard.press('Enter');
    // search product with variant
    await this.page.fill(this.keyword_search_field, await product2.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.click(this.product_list_available_variant);
    await expect(this.page.locator(this.product_list_available_stock_error)).toBeVisible();
    await expect(this.page.locator(this.product_list_available_stock_error)).toHaveText('Stok bermasalah'); // Defect SAAS-3646
    await this.page.fill(this.keyword_search_field,'');
    await this.page.keyboard.press('Enter');
}

async stockMapMMSingleUpdateAllChannel(product1,stock){
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product1.product_name);
    await expect(this.page.locator(this.product_list_product_sku)).toHaveText("SKU: "+await product1.product_sku);
    await expect(this.page.locator(this.product_list_available_stock)).toHaveText(await product1.product_available_stock);
    stock.melaka = await this.page.textContent(this.product_list_available_stock);
    await this.page.fill(this.product_list_offline_channel_stock, await stock.offline);
    await this.page.fill(this.product_list_melaka_market_channel_stock, await stock.melaka_market);
    await this.stockMappingClickSave();
}

async stockMappingMMChangeback(stock,product1) {
    await this.revalidateStockMappingMMValueSingleProduct(stock,product1);
    await this.changeBackMMStockProduct(stock,product1)
}

async revalidateStockMappingMMValueSingleProduct(stock,product1){
    await this.validateStockMappingInitialStaticText();
    await this.page.waitForSelector(this.keyword_search_field,{timeout:10000});
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product1.product_name);
    await expect(this.page.locator(this.product_list_product_sku)).toHaveText("SKU: "+await product1.product_sku);
    await expect(this.page.locator(this.product_list_offline_channel_stock)).toHaveValue(await stock.offline);
    await expect(this.page.locator(this.product_list_melaka_market_channel_stock)).toHaveValue(await stock.melaka_market);
}

async changeBackMMStockProduct(stock,...product){
    await this.validateStockMappingInitialStaticText();
    await this.page.fill(this.product_list_offline_channel_stock , await stock.melaka);
    await this.page.fill(this.product_list_melaka_market_channel_stock , await stock.melaka);
    await this.stockMappingClickSave();
}

async stockMapMMSingleUpdateAllVariant(product1,stock,product1_variant1,product1_variant2){
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product1.product_name);
    await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product1.product_sku);
    await expect(this.page.locator(this.product_list_available_stock+">> nth=0")).toHaveText(await product1.product_available_stock);
    stock.melaka = await this.page.textContent(this.product_list_available_stock+">> nth=0");
    product1_variant1.melaka_stock = await this.page.textContent(this.product_list_available_stock+">> nth=1");
    product1_variant1.melaka_market = await this.page.inputValue(this.product_list_melaka_market_channel_variant_stock+">> nth=0");
    product1_variant1.offline_stock = await this.page.inputValue(this.product_list_offline_channel_variant_stock+">> nth=0");
    product1_variant2.melaka_stock = await this.page.textContent(this.product_list_available_stock+">> nth=2");
    product1_variant2.melaka_market = await this.page.inputValue(this.product_list_melaka_market_channel_variant_stock+">> nth=1");
    product1_variant2.offline_stock = await this.page.inputValue(this.product_list_offline_channel_variant_stock+">> nth=1");
    await this.page.fill(this.product_list_offline_channel_variant_stock+">> nth=0", await stock.offline);
    await this.page.fill(this.product_list_melaka_market_channel_variant_stock+">> nth=0", await stock.melaka_market);
    await this.stockMappingClickSave();
}

async stockMappingMMVariantChangeback(product1, stock, product1_variant1, product1_variant2) {
    await this.revalidateStockMappingMMValueVariantProduct(product1, stock, product1_variant1, product1_variant2);
    await this.changeBackMMStockVariant(product1, stock, product1_variant1, product1_variant2);
}

async revalidateStockMappingMMValueVariantProduct(product1, stock, product1_variant1, product1_variant2){
    await this.validateStockMappingInitialStaticText();
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product1.product_name);
    // validate first variant is updated with new value
    await expect(this.page.locator(this.product_list_offline_channel_variant_stock+">> nth=0")).toHaveValue(await stock.offline);
    await expect(this.page.locator(this.product_list_melaka_market_channel_variant_stock+">> nth=0")).toHaveValue(await stock.melaka_market);
    // validate second variant is have same value
    await expect(this.page.locator(this.product_list_offline_channel_variant_stock+">> nth=1")).toHaveValue(await product1_variant2.offline_stock);
    await expect(this.page.locator(this.product_list_melaka_market_channel_variant_stock+">> nth=1")).toHaveValue(await product1_variant2.melaka_market);
}

async changeBackMMStockVariant(product1, stock, product1_variant1, product1_variant2){
    await this.validateStockMappingInitialStaticText();
    await this.page.fill(this.product_list_offline_channel_variant_stock+">> nth=0", await product1_variant1.offline_stock);
    await this.page.fill(this.product_list_melaka_market_channel_variant_stock+">> nth=0", await product1_variant1.melaka_market);
    await this.page.fill(this.product_list_offline_channel_variant_stock+">> nth=1", await product1_variant2.offline_stock);
    await this.page.fill(this.product_list_melaka_market_channel_variant_stock+">> nth=1", await product1_variant2.melaka_market);
    await this.stockMappingClickSave();
}

async stockMappingFkProductBulkUpdate(stock,product1){
    await this.validateStockMappingInitialStaticText();
    await this.stockMappingFkBulkUpdate(stock,product1);
    await this.validateStockMappingFkValueProduct(stock,product1);
    await this.stockMappingClickSave();
}

async stockMappingFkBulkUpdate(stock, product1){
    await this.page.fill(this.keyword_search_field, await product1.product_name);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.keyword_search_field,''); // defect from saas-194 , button bul not visible after search
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
    await this.page.locator(this.bulk_update_button).first().waitFor();
    await this.page.click(this.bulk_update_button);
    await this.page.locator(this.popup_bulk_update_title).first().waitFor();
    await this.page.click(this.popup_bulk_update_select_offline_channel);
    await expect(this.page.locator(this.popup_bulk_update_select_offline_channel)).toBeChecked();
    await this.page.fill(this.popup_bulk_update_offline_channel_field, await stock.offline);
    await expect(this.page.locator(this.popup_bulk_update_select_tokopedia)).not.toBeChecked();
    await this.page.fill(this.popup_bulk_update_tokopedia_field, await stock.tokopedia);
    await this.page.click(this.popup_bulk_update_select_tokopedia);
    await expect(this.page.locator(this.popup_bulk_update_select_tokopedia)).toBeChecked();
    await this.page.click(this.popup_bulk_update_select_shopee);
    await expect(this.page.locator(this.popup_bulk_update_select_shopee)).toBeChecked();
    await this.page.fill(this.popup_bulk_update_shopee_field, await stock.shopee);
    await this.page.click(this.popup_bulk_update_apply);
    // await expect(this.page.locator(this.bulk_update_snackbar)).toHaveText('Update sekaligus telah dilakukan! Namun jangan lupa untuk menyimpan perubahanmu.'); // Defect SAAS-3584
}

async validateStockMappingFkValueProduct(stock, product1){
    await this.validateStockMappingInitialStaticText();
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.keyword_search_field,await product1.product_name);
    await this.page.waitForTimeout(1000);
    await this.page.keyboard.press('Enter');
    await this.page.locator(this.product_list_product_name).first().waitFor();
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product1.product_name);
    product1.product_sku = await this.page.textContent(this.product_list_product_sku);
    await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product1.product_sku);
    await expect(this.page.locator(this.product_list_offline_channel_stock)).toHaveValue(await stock.offline);
    await expect(this.page.locator(this.product_list_tokopedia_channel_stock)).toHaveValue(await stock.tokopedia);
    await expect(this.page.locator(this.product_list_shopee_channel_stock)).toHaveValue(await stock.shopee);
    stock.melaka = await this.page.textContent(this.product_list_available_stock);
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.keyword_search_field,'');
    await this.page.waitForTimeout(1000);
    await this.page.keyboard.press('Enter');
}

}

module.exports = {ManagementInventoryStockMappingPage}
