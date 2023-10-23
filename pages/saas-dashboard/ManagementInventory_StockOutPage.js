const { expect } = require("@playwright/test");

class ManagementInventoryStockOutPage{

constructor(page){
    this.page = page;
    this.stock_out_title = '[data-testid="inventory-stock-out__text__title"]';
    this.stock_out_subtitle = '[data-testid="inventory-stock-out__text__subtitle"]';
    this.warehouse_title = '[data-testid="inventory-stock-out__text__warehouse-title"]';
    this.warehouse_value = '[data-testid="inventory-stock-out__text-field__warehouse-value"]';
    this.category_activity_title = '[data-testid="inventory-stock-out__text__category-activity-title"]';
    this.category_activity_dropdown = '[data-testid="inventory-stock-out__dropdown__category-activity"]';
    this.category_activity_dropdown_penjualan = '[data-testid="inventory-stock-out__text__category-activity-penjualan"]';
    //this.category_activity_dropdown_penjualan = '[data-testid="inventory-stock-out__text__category-activity-barang-rusak"]:nth-child(1)';
    this.category_activity_dropdown_barang_rusak = '[data-testid="inventory-stock-out__text__category-activity-barang-rusak"]:nth-child(2)';
    this.import_data_order = '[data-testid="inventory-stock-out__text-field__import-data-order"]';
    this.activity_date_title = '[data-testid="inventory-stock-out__text__activity-date-title"]';
    this.activity_date_value = '[data-testid="inventory-stock-out__date-picker__activity-date"]';
    this.activity_date_error = '[data-testid="inventory-stock-out__date-picker__activity-date__error"]';
    this.saving_notes_title = '[data-testid="inventory-stock-out__text__saving-notes-title"]';
    this.saving_notes_subtitle = '[data-testid="inventory-stock-out__text__saving-notes-subtitle"]';
    this.saving_notes_value = '[data-testid="inventory-stock-out__field__saving-notes"]';
    // return order popup
    this.popup_return_order_title = '[data-testid="popup-return-order-stock-out__text__title"]';
    this.popup_return_order_close_icon = '[data-testid="popup-return-order-stock-out__icon__close"]';
    this.popup_return_order_keyword_search = '[data-testid="popup-return-order-stock-out__field__keyword-search"]';
    this.popup_return_order_select_order = '[data-testid="popup-return-order-stock-out__radio-button__select-order"]';
    this.popup_return_order_available_order = '[data-testid="popup-return-order-stock-out__text__available-order"]';
    this.popup_return_order_order_id = '[data-testid="popup-return-order-stock-out__text__order-id"]';
    this.popup_return_order_passed_day = '[data-testid="popup-return-order-stock-out__text__passed-day"]';
    this.popup_return_order_channel = '[data-testid="popup-return-order-stock-out__text__channel"]';
    this.popup_return_order_shop_name = '[data-testid="popup-return-order-stock-out__text__shop-name"]';
    this.popup_return_order_courier = '[data-testid="popup-return-order-stock-out__text__courier"]';
    this.popup_return_order_receipt = '[data-testid="popup-return-order-stock-out__text__order-receipt"]';
    this.popup_return_order_product_name = '[data-testid="popup-return-order-stock-out__text__product-name"]';
    this.popup_return_order_product_sku = '[data-testid="popup-return-order-stock-out__text__product-sku"]';
    this.popup_return_order_variant_name = '[data-testid="popup-return-order-stock-out__text__variant-name"]';
    this.popup_return_order_variant_sku = '[data-testid="popup-return-order-stock-out__text__variant-sku"]';
    this.popup_return_order_price_and_stock = '[data-testid="popup-return-order-stock-out__text__price-and-stock"]';
    this.popup_return_order_total_order_price = '[data-testid="popup-return-order-stock-out__text__total-order-price"]';
    this.popup_return_order_back_button = '[data-testid="popup-return-order-stock-out__button__back"]';
    this.popup_return_order_import_order = '[data-testid="popup-return-order-stock-out__button__import_order"]';
    this.selected_product_title = '[data-testid="inventory-stock-out__text__selected-product-title"]';
    this.selected_product_content = '[data-testid="inventory-stock-out__text__selected-product-content"]';
    // this.keyword_search_field = '[data-testid="inventory-stock-out__field__keyword-search"]'; 
    this.keyword_search_field = '[data-testid="inventory-stock-out-product-list__keyword-search"]';
    //this.add_sku_master = '[data-testid="inventory-stock-out__button__add-sku-master"]';
    this.add_sku_master = '[data-testid="promotion__button__buat_promosi_baru"]'
    // order list product level
    this.product_list_bulk_update = '[data-testid="inventory-stock-out-product-list__button__bulk-update"]';
    this.product_list_bulk_update_price = '[data-testid="inventory-stock-out-product-list__button__bulk-update-capital-price"]';
    this.product_list_bulk_update_stock = '[data-testid="inventory-stock-out-product-list__button__bulk-update-stock-out"]';
    this.product_list_bulk_update_delete = '[data-testid="inventory-stock-out-product-list__button__bulk-update-delete"]';
    this.product_list_reset_icon = '[data-testid="inventory-stock-out-product-list__icon__reset-checklist"]'; 
    this.product_list_select_all = '[data-testid="inventory-stock-out-product-list__checklist__select-all"]';
    this.product_list_select_first_list = '[data-testid="inventory-stock-out-product-list__checklist__select-product"]';
    this.product_list_product_name = '[data-testid="inventory-stock-out-product-list__text__product-name"]';
    this.product_list_product_sku = '[data-testid="inventory-stock-out-product-list__text__product-sku"]';
    this.product_list_total_stock_out = '[data-testid="inventory-stock-out-product-list__field__total-stock-out"]';
    this.product_list_selling_price = '[data-testid="inventory-stock-out-product-list__field__selling-price"]';
    this.product_list_total_selling_price = '[data-testid="inventory-stock-out-product-list__field__total-selling-price"]';
    this.product_list_available_variant = '[data-testid="inventory-stock-out-product-list__text__available-variant"]';
    this.product_list_product_not_found = '[data-testid="inventory-stock-out-product-list__text__product-not-found"]';
    // product list variant level
    this.product_list_variant_name = '[data-testid="inventory-stock-out-product-list__text__variant-name"]';
    this.product_list_variant_sku = '[data-testid="inventory-stock-out-product-list__text__variant-sku"]';
    this.product_list_variant_total_stock_out = '[data-testid="inventory-stock-out-product-list__field__variant-total-stock-out"]';
    this.product_list_variant_selling_price = '[data-testid="inventory-stock-out-product-list__field__variant-selling-price"]';
    this.product_list_variant_total_selling_price = '[data-testid="inventory-stock-out-product-list__field__variant-total-selling-price"]';
    // add sku master popup
    this.popup_add_product_title = '[data-testid="popup-add-product-stock-out__text__title"]';
    this.popup_add_product_close_icon = '[data-testid="popup-add-product-stock-out__icon__close"]';
    this.popup_add_product_keyword_search = '[data-testid="popup-add-product-stock-out__field__keyword-search"]';
    //this.popup_add_product_keyword_search = '[data-testid="popup-add-product-stock-in__field__keyword-search"]';
    this.popup_add_product_select_all = '[data-testid="popup-add-product-stock-out__checklist__select-all"]';
    //this.popup_add_product_select_all = '[data-testid="popup-add-product-stock-in__checklist__select-all"]';
    this.popup_add_product_select_first_list = '[data-testid="popup-add-product-stock-out__checklist__select-product"]';
    //this.popup_add_product_select_first_list = '[data-testid="popup-add-product-stock-in__checklist__select-product"]';
    this.popup_add_product_product_name = '[data-testid="popup-add-product-stock-out__text__product-name"]';
    //this.popup_add_product_product_name = '[data-testid="popup-add-product-stock-in__text__product-name"]';
    this.popup_add_product_product_sku = '[data-testid="popup-add-product-stock-out__text__product-sku"]';
    //this.popup_add_product_product_sku = '[data-testid="popup-add-product-stock-in__text__product-sku"]';
    this.popup_add_product_available_variant = '[data-testid="popup-add-product-stock-out__text__available-variant"]';
    //this.popup_add_product_available_variant = '[data-testid="popup-add-product-stock-in__text__available-variant"]';
    this.popup_add_product_variant_name = '[data-testid="popup-add-product-stock-out__text__variant-name"]';
    //this.popup_add_product_variant_name = '[data-testid="popup-add-product-stock-in__text__variant-name"]';
    this.popup_add_product_variant_sku = '[data-testid="popup-add-product-stock-out__text__variant-sku"]';
    //this.popup_add_product_variant_sku = '[data-testid="popup-add-product-stock-in__text__variant-sku"]';
    this.popup_add_product_select_variant = '[data-testid="popup-add-product-stock-out__checklist__select-variant"]';
    //this.popup_add_product_select_variant = '[data-testid="popup-add-product-stock-in__checklist__select-variant"]';
    this.popup_add_product_list_of_total_product_page = '[data-testid="popup-add-product-stock-out__text__list-of total-product-page"]';
    //this.popup_add_product_list_of_total_product_page = '[data-testid="popup-add-product-stock-in__text__list-of total-product-page"]';
    this.popup_add_product_total_sku_selected = '[data-testid="popup-add-product-stock-out__text__total-sku-selected"]';
    //this.popup_add_product_total_sku_selected = '[data-testid="popup-add-product-stock-in__text__total-sku-selected"]';
    this.popup_add_product_back_button = '[data-testid="popup-add-product-stock-out__button__back"]';
    //this.popup_add_product_back_button = '[data-testid="popup-add-product-stock-in__button__back"]';
    this.popup_add_product_add_sku = '[data-testid="popup-add-product-stock-out__button__add-sku"]';
    //this.popup_add_product_add_sku = '[data-testid="popup-add-product-stock-in__button__add-sku"]';
    this.popup_add_product_product_not_found = '[data-testid="popup-add-product-stock-out__text__product-not-found"]';
    //this.popup_add_product_product_not_found = '[data-testid="popup-add-product-stock-in__text__product-not-found"]';
    // button save and batalkan
    this.cancel_button = '[data-testid="inventory-stock-out__button__cancel"]';
    this.save_button = '[data-testid="inventory-stock-out__button__save"]';
    // save popup
    this.popup_save_stock_out_title = '[data-testid="popup-save-stock-out__text__title"]';
    this.popup_save_stock_out_close = '[data-testid="popup-save-stock-out__icon__close"]';
    this.popup_save_stock_out_cancel = '[data-testid="popup-save-stock-out__button__cancel"]';
    this.popup_save_stock_out_save = '[data-testid="popup-save-stock-out__button__save"]';
    // cancel popup
    this.popup_cancel_stock_out_title = '[data-testid="popup-cancel-stock-out__text__title"]';
    this.popup_cancel_stock_out_close = '[data-testid="popup-cancel-stock-out__icon__close"]';
    this.popup_cancel_stock_out_cancel = '[data-testid="popup-cancel-stock-out__button__cancel"]';
    this.popup_cancel_stock_out_continue = '[data-testid="popup-cancel-stock-out__button__continue"]';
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
    this.bulk_update_price_popup_save = '[data-testid="popup-bulk-update-price__text__delete"]';
    // bulk update popup stock
    this.bulk_update_stock_popup_title = '[data-testid="popup-bulk-update-stock__text__title"]';
    this.bulk_update_stock_popup_close = '[data-testid="popup-bulk-update-stock__icon__close"]';
    this.bulk_update_stock_popup_price_field = '[data-testid="popup-bulk-update-stock__field__stock"]';
    this.bulk_update_stock_popup_cancel = '[data-testid="popup-bulk-update-stock__button__cancel"]';
    this.bulk_update_stock_popup_save = '[data-testid="popup-bulk-update-stock__button__delete"]';
    // bulk update snackbar
    this.stock_in_bulk_update_snackbar = '[data-testid="inventory-stock-out__snackbar__bulk-update-success"]';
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

async validateStockOutInitialPage(){
    await this.page.locator(this.stock_out_title).first().waitFor();
    await expect(this.page.locator(this.stock_out_title)).toHaveText('Stok Keluar Baru');
    await expect(this.page.locator(this.stock_out_subtitle)).toHaveText('Seluruh kegiatan pergerakan stok produkmu.');
    await expect(this.page.locator(this.warehouse_value)).toBeDisabled();
    await expect(this.page.locator(this.category_activity_dropdown)).toBeEnabled();
    // await expect(this.page.locator(this.save_button)).toBeDisabled(); // saas-3165 not done yet
    // await expect(this.page.locator(this.cancel_button)).toBeEnabled();
    // await expect(this.page.locator(this.cancel_button)).toHaveText('Kembali');
}

async validateStockOutUsabilityInitialPage(){
    await this.page.locator(this.stock_out_title).first().waitFor();
    await expect(this.page.locator(this.stock_out_title)).toHaveText('Stok Keluar Baru');
    await expect(this.page.locator(this.stock_out_subtitle)).toHaveText('Seluruh kegiatan pergerakan stok produkmu.');
    await expect(this.page.locator(this.warehouse_value)).toBeDisabled();
    await expect(this.page.locator(this.category_activity_dropdown)).toBeEnabled();
    await expect(this.page.locator(this.save_button)).toHaveText('Simpan');
    await expect(this.page.locator(this.cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.cancel_button)).toHaveText('Kembali');
}

async validateStockOutAfterSelectCategory(){
    await this.page.locator(this.activity_date_value).first().waitFor();
    await expect(this.page.locator(this.activity_date_value)).toBeEnabled();
    await expect(this.page.locator(this.saving_notes_value)).toBeVisible();
    await this.page.waitForTimeout(1000);
    await expect(this.page.locator(this.add_sku_master)).toBeVisible();
    await expect(this.page.locator(this.keyword_search_field)).toBeVisible();
    await expect(this.page.locator(this.product_list_product_not_found)).toHaveText('Maaf, tidak ada hasil sesuai filter.Ubah filtermu untuk menampilkan data.');
}

async stockOutCategorySelectBarangRusak(){
    await this.validateStockOutInitialPage();
    await this.page.click(this.category_activity_dropdown);
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.category_activity_dropdown_penjualan)).toBeDisabled();
    await expect(this.page.locator(this.category_activity_dropdown_barang_rusak)).toBeEnabled();
    await this.page.click(this.category_activity_dropdown_barang_rusak);
    await this.page.waitForTimeout(2000);
    await this.validateStockOutAfterSelectCategory();
}

async stockOutUsabilityCategorySelectBarangRusak(){
    await this.validateStockOutUsabilityInitialPage();
    await this.page.click(this.category_activity_dropdown);
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.category_activity_dropdown_penjualan)).toBeDisabled();
    await expect(this.page.locator(this.category_activity_dropdown_barang_rusak)).toBeEnabled();
    await this.page.click(this.category_activity_dropdown_barang_rusak);
    await this.page.waitForTimeout(2000);
}

async getMovementInfoDetail(movement_info){
    var category = await this.page.textContent(this.category_activity_dropdown);
    movement_info.category_activity = category.replace("Kategori Aktivitas Stok Keluar","")
    await this.page.fill(this.saving_notes_value,await movement_info.saving_notes);
}

async selectAndAddProductFromPopup(...product){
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
        await expect(this.page.locator(this.popup_add_product_product_name).nth(1)).not.toBeVisible({timeout:10000});
        await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText(await product[x].product_name);
        product[x].product_sku = await this.page.textContent(this.popup_add_product_product_sku);
        await this.page.click(this.popup_add_product_select_all);
        await this.page.waitForTimeout(2000);
    }
    // click pilih SKU
    await this.page.click(this.popup_add_product_add_sku);
}

async validateProductAddedToProductList(...product){
    await this.page.waitForTimeout(1000);
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await this.page.locator(this.product_list_select_first_list).first().waitFor();
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        await expect(this.page.locator(this.product_list_total_selling_price)).toHaveText("Rp "+ await product[x].product_total_modal_price);
        await this.page.fill(this.keyword_search_field,'');
    }
}

async singleUpdateStockOut(...product){
    await this.page.waitForTimeout(3000);
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await this.page.locator(this.product_list_select_first_list).first().waitFor();
        await this.page.waitForTimeout(1000);
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        await this.page.fill(this.product_list_total_stock_out, '2');
        const product_total_seling_price = await this.page.textContent(this.product_list_total_selling_price);
        product[x].product_total_modal_price = product_total_seling_price.replace("Rp",'');
        await this.page.fill(this.keyword_search_field,'');
    }
}

async singleUpdateStockOutUsability(...product){
    await this.page.waitForTimeout(3000);
    for (let x = 0; x < product.length; x++)  {
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        await this.page.fill(this.product_list_total_stock_out, '2');
        const product_total_seling_price = await this.page.textContent(this.product_list_total_selling_price);
        product[x].product_total_modal_price = product_total_seling_price.replace("Rp",'');
        await this.page.fill(this.keyword_search_field,'');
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
    await expect(this.page.locator(this.bulk_update_stock_popup_title)).toHaveText('Update Jumlah Stok Keluar');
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
    await expect(this.page.locator(this.bulk_update_stock_popup_title)).toHaveText('Update Jumlah Stok Keluar');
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
    await expect(this.page.locator(this.bulk_update_stock_popup_title)).toHaveText('Update Jumlah Stok Keluar');
    await expect(this.page.locator(this.bulk_update_stock_popup_cancel)).toBeEnabled();
    await expect(this.page.locator(this.bulk_update_stock_popup_save)).toBeEnabled();
    // input stock and click save
    let y =1 ;
    await this.page.fill(this.bulk_update_stock_popup_price_field, await product[y].product_stock_out_stock);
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
        await expect(this.page.locator(this.product_list_total_stock_out)).toHaveValue(await product[x].product_stock_out_stock);
        await this.page.waitForTimeout(1000);
        await this.page.fill(this.keyword_search_field,'');
        await this.page.waitForTimeout(1000);
    }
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

async singleUpdateProductWithVariantStockOut(product,...product_variant){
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
        await this.page.fill(this.product_list_variant_total_stock_out+">> nth="+index, product_variant[y].variant_total_stock_out);
        await this.page.fill(this.product_list_variant_selling_price+">> nth="+index, product_variant[y].variant_modal_price);
        const variant_total_modal_price = await this.page.textContent(this.product_list_variant_total_selling_price+">> nth="+index);
        product_variant[y].variant_total_modal_price = variant_total_modal_price.replace("Rp",'');    
    }
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product.product_name);
    await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product.product_sku);
    await this.page.fill(this.keyword_search_field,'');
}

async singleUpdateProductWithVariantStockOutUsability(product,...product_variant){
    // click expand variant
    await this.page.click(this.product_list_available_variant);
    await this.page.locator(this.product_list_variant_name).first().waitFor();
    let product_varian_names = await this.getProductVarianNameInList();
    for (let y = 0; y < product_variant.length; y++) {
        let index = product_varian_names.indexOf(await product_variant[y].variant_name);
        await expect(this.page.locator(this.product_list_variant_name).nth(index)).toHaveText(await product_variant[y].variant_name);
        await expect(this.page.locator(this.product_list_variant_sku).nth(index)).toHaveText(await product_variant[y].variant_sku);
        await this.page.fill(this.product_list_variant_total_stock_out+">> nth="+index, product_variant[y].variant_total_stock_out);
        await this.page.fill(this.product_list_variant_selling_price+">> nth="+index, product_variant[y].variant_modal_price);
        const variant_total_modal_price = await this.page.textContent(this.product_list_variant_total_selling_price+">> nth="+index);
        product_variant[y].variant_total_modal_price = variant_total_modal_price.replace("Rp",'');    
    }
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product.product_name);
    await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product.product_sku);
    await this.page.fill(this.keyword_search_field,'');
}

async singleUpdateProductWithCostVariantStockOut(product,...product_variant){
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
        await this.page.fill(this.product_list_variant_total_stock_out+">> nth="+index, product_variant[y].variant_total_stock_out);
        await this.page.fill(this.product_list_variant_selling_price+">> nth="+index, product_variant[y].variant_cost_price);
        const variant_total_modal_price = await this.page.textContent(this.product_list_variant_total_selling_price+">> nth="+index);
        product_variant[y].variant_total_cost_price = variant_total_modal_price.replace("Rp ",'');   
        console.log("variant total cost "+y+"= "+await product_variant[y].variant_total_cost_price);
    }
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product.product_name);
    await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product.product_sku);
    await this.page.fill(this.keyword_search_field,'');
}

async singleUpdateWithCostPriceStockOut(...product){
    await this.page.waitForTimeout(3000);
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await this.page.locator(this.product_list_select_first_list).first().waitFor();
        await this.page.waitForTimeout(1000);
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        await this.page.fill(this.product_list_total_stock_out, await product[x].total_stock_out);
        await this.page.fill(this.product_list_selling_price, await product[x].cost_price);
        product[x].total_cost_price = await this.page.textContent(this.product_list_total_selling_price);
        console.log("total cost price = "+await product[x].total_cost_price)
        await this.page.fill(this.keyword_search_field,'');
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

async stockOutRusakDanHilang(...product){
    await this.stockOutCategorySelectBarangRusak();
    await this.selectAndAddProductFromPopup(...product);
    await this.singleUpdateStockOut(...product);
    await this.saveStockOut(); 
}

async stockOutUsability(...product){
    await this.validateStockOutUsabilityInitialPage();
    await this.singleUpdateStockOutUsability(...product);
    await this.saveStockOut();
}

async stockOutWithCostPriceRusakDanHilang(...product){
    await this.stockOutCategorySelectBarangRusak();
    await this.selectAndAddProductFromPopup(...product);
    await this.singleUpdateWithCostPriceStockOut(...product);
    await this.saveStockOut(); 
}

async stockOutWithCostPriceRusakDanHilangAndDetails(movement_info,...product){
    await this.stockOutCategorySelectBarangRusak();
    await this.getMovementInfoDetail(movement_info);
    await this.selectAndAddProductFromPopup(...product);
    await this.singleUpdateWithCostPriceStockOut(...product);
    await this.saveStockOut(); 
}

async stockOutAddAndRemoveProductFromPopup(new_product,...product){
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

async stockOutProductWithVariant(...product){
    await this.stockOutCategorySelectBarangRusak();
    await this.selectAndAddProductWithVariantFromPopup(...product);
    await this.singleUpdateProductWithVariantStockOut(...product);
    await this.saveStockOut();
}

async stockOutWithCostProductWithVariant(product, product_variant1, product_variant2){
    await this.stockOutCategorySelectBarangRusak();
    await this.selectAndAddProductWithCostVariantFromPopup(product, product_variant1, product_variant2);
    await this.singleUpdateProductWithCostVariantStockOut(product, product_variant1, product_variant2);
    await this.saveStockOut();
}

async stockOutWithVariantUsability(product, product_variant1, product_variant2){
    await this.validateStockOutUsabilityInitialPage();
    await this.singleUpdateProductWithVariantStockOutUsability(product, product_variant1, product_variant2);
    await this.saveStockOut();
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
    await this.page.locator(this.stock_out_title).first().waitFor();
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_not_found)).toHaveText('Maaf, tidak ada hasil sesuai filter.Ubah filtermu untuk menampilkan data.');
        await this.page.fill(this.keyword_search_field,'');
    }
}

async saveStockOut(){
    await this.page.click(this.save_button);
    await this.page.locator(this.popup_save_stock_out_title).first().waitFor();
    await expect(this.page.locator(this.popup_save_stock_out_title)).toHaveText('Simpan pergerakan stok baru?');
    await this.page.click(this.popup_save_stock_out_save);
}

async stockOutToLow(product){
    await this.stockOutCategorySelectBarangRusak();
    await this.singleUpdateToLowStockOut(product);
    await this.saveStockOut(); 
    await this.page.waitForTimeout(3000);
}

async singleUpdateToLowStockOut(product){    
    await this.page.click(this.add_sku_master);
    await this.page.waitForTimeout(1000);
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
    await expect(this.page.locator(this.popup_add_product_product_name).nth(1)).not.toBeVisible({timeout:10000});
    await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText(await product.product_name);    
    await this.page.click(this.popup_add_product_select_all);
    await this.page.waitForTimeout(2000);
    // click pilih SKU
    product.product_sku = await product.product_sku.replace("kode sku: ",'');
    await this.page.click(this.popup_add_product_add_sku);
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product.product_name);
    await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product.product_sku);
    const stok = await product.using_stock
    await this.page.click(this.product_list_total_stock_out);
    await this.page.fill(this.product_list_total_stock_out, stok);
    await expect(this.page.locator(this.product_list_total_stock_out)).toHaveValue(await product.using_stock);
    console.log('stok ='+stok)
    await this.page.waitForTimeout(2000);
}

}

module.exports = {ManagementInventoryStockOutPage}