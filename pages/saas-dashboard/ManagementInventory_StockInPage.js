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
    this.category_activity_dropdown_list = '[data-testid="inventory-stock-in__text__category-activity-list"]';
    this.activity_date_title = '[data-testid="inventory-stock-in__text__activity-date-title"]';
    this.activity_date_value = '[data-testid="inventory-stock-in__date-picker__activity-date"]';
    this.target_channel_title = '[data-testid="inventory-stock-in__text__target-channel-title]';
    this.target_channel_toggle = '[data-testid="inventory-stock-in__toggle__target-channel]';
    this.target_channel_list = '[data-testid="inventory-stock-in__checklist__target-channel]';
    this.saving_notes_title = '[data-testid="inventory-stock-in__text__saving-notes-title]';
    this.saving_notes_subtitle = '[data-testid="inventory-stock-in__text__saving-notes-subtitle]';
    this.saving_notes_value = '[data-testid="inventory-stock-in__field__saving-notes]';
    this.selected_product_title = '[data-testid="inventory-stock-in__text__selected-product-title]';
    this.selected_product_content = '[data-testid="inventory-stock-in__text__selected-product-content]';
    this.keyword_search_field = '[data-testid="inventory-stock-in__field__keyword-search]'; 
    this.add_sku_master = '[data-testid="inventory-stock-in__button__add-sku-master]';
    this.add_sku_master_product_list = '[data-testid="inventory-stock-in__button__add-sku-master-product-list]';
    // add sku master popup
    this.popup_add_product_title = '[data-testid="popup-add-product-stock-in__text__title]';
    this.popup_add_product_close_icon = '[data-testid="popup-add-product-stock-in__icon__close]';
    this.popup_add_product_keyword_search = '[data-testid="popup-add-product-stock-in__field__keyword-search]';
    this.popup_add_product_select_all = '[data-testid="popup-add-product-stock-in__checklist__select-all]';
    this.popup_add_product_select_first_list = '[data-testid="popup-add-product-stock-in__checklist__select-product]';
    this.popup_add_product_product_name = '[data-testid="popup-add-product-stock-in__text__product-name]';
    this.popup_add_product_product_sku = '[data-testid="popup-add-product-stock-in__text__product-sku]';
    this.popup_add_product_available_variant = '[data-testid="popup-add-product-stock-in__text__available-variant]';
    this.popup_add_product_variant_name = '[data-testid="popup-add-product-stock-in__text__variant-name]';
    this.popup_add_product_variant_sku = '[data-testid="popup-add-product-stock-in__text__variant-sku]';
    this.popup_add_product_select_variant = '[data-testid="popup-add-product-stock-in__checklist__select-variant]';
    this.popup_add_product_list_of_total_product_page = '[data-testid="popup-add-product-stock-in__text__list-of total-product-page]';
    this.popup_add_product_total_sku_selected = '[data-testid="popup-add-product-stock-in__text__total-sku-selected]';
    this.popup_add_product_back_button = '[data-testid="popup-add-product-stock-in__button__back]';
    this.popup_add_product_add_sku = '[data-testid="popup-add-product-stock-in__button__add-sku]';
    // product list product level
    this.product_list_select_all = '[data-testid="inventory-stock-in-product-list__checklist__select-all]';
    this.product_list_select_first_list = '[data-testid="inventory-stock-in-product-list__checklist__select-product]';
    this.product_list_product_name = '[data-testid="inventory-stock-in-product-list__text__product-name]';
    this.product_list_product_sku = '[data-testid="inventory-stock-in-product-list__text__product-sku]';
    this.product_list_available_stock = '[data-testid="inventory-stock-in-product-list__field__available-stock]';
    this.product_list_modal_price = '[data-testid="inventory-stock-in-product-list__field__variant-total-stock-in]';
    this.product_list_total_stock_in = '[data-testid="inventory-stock-in-product-list__field__modal-price]';
    this.product_list_total_modal_price = '[data-testid="inventory-stock-in-product-list__field__total-modal-price]';
    this.product_list_remove_icon = '[data-testid="inventory-stock-in-product-list__icon__remove]';
    this.product_list_available_variant = '[data-testid="inventory-stock-in-product-list__text__available-variant]';
    // product list variant level
    this.product_list_variant_name = '[data-testid="inventory-stock-in-product-list__text__variant-name]';
    this.product_list_variant_sku = '[data-testid="inventory-stock-in-product-list__text__variant-sku]';
    this.product_list_variant_available_stock = '[data-testid="inventory-stock-in-product-list__field__variant-available-stock]';
    this.product_list_variant_modal_price = '[data-testid="inventory-stock-in-product-list__field__variant-modal-price]';
    this.product_list_variant_total_stock_in = '[data-testid="inventory-stock-in-product-list__field__variant-total-stock-in]';
    this.product_list_variant_total_modal_price = '[data-testid="inventory-stock-in-product-list__field__variant-total-modal-price]';
    this.product_list_variant_remove_icon = '[data-testid="inventory-stock-in-product-list__icon__variant-remove]';
    // button save and batalkan
    this.cancel_button = '[data-testid="inventory-stock-in__button__cancel]';
    this.save_button = '[data-testid="inventory-stock-in__button__save]';
    // save popup
    this.popup_save_stock_in_title = '[data-testid="popup-save-stock-in__text__title]';
    this.popup_save_stock_in_close = '[data-testid="popup-save-stock-in__icon__close]';
    this.popup_save_stock_in_cancel = '[data-testid="popup-save-stock-in__button__cancel]';
    this.popup_save_stock_in_save = '[data-testid="popup-save-stock-in__button__save]';
    // cancel popup
    this.popup_cancel_stock_in_title = '[data-testid="popup-cancel-stock-in__text__title]';
    this.popup_cancel_stock_in_close = '[data-testid="popup-cancel-stock-in__icon__close]';
    this.popup_cancel_stock_in_cancel = '[data-testid="popup-cancel-stock-in__button__cancel]';
    this.popup_cancel_stock_in_continue = '[data-testid="popup-cancel-stock-in__button__continue]';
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
    await expect(this.page.locator(this.stock_in_title)).toHaveText('Stok Masuk Baru');
    await expect(this.page.locator(this.stock_in_subtitle)).toHaveText('Seluruh kegiatan pergerakan stok produkmu');
    await expect(this.page.locator(this.warehouse_value)).toBeDisabled();
    await expect(this.page.locator(this.category_activity_dropdown)).toBeEnabled();
    await expect(this.page.locator(this.save_button)).toBeDisabled();
    await expect(this.page.locator(this.cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.cancel_button)).toHaveText('Kembali');
}

async validateStockInAfterSelectCategory(){
    await this.page.locator(this.activity_date_value).first().waitFor();
    await expect(this.page.locator(this.activity_date_value)).toBeEnabled();
    await expect(this.page.locator(this.target_channel_toggle)).toBeEnabled();
    await expect(this.page.locator(this.saving_notes_value)).toBeEnabled();
}

async stockInSelectPembelian(){
    await this.validateStockInInitialPage();
    await this.page.click(this.category_activity_dropdown);
    await this.page.click(this.category_activity_dropdown_list);
    await this.validateStockInAfterSelectCategory();
}

async validateAddProductPopup(){
    await this.page.locator(this.popup_add_product_title).first().waitFor();
    await expect(this.page.locator(this.popup_add_product_title)).toHaveText('Pilih master SKU');
    await expect(this.page.locator(this.popup_add_product_close_icon)).toBeEnabled();
}

async selectAndAddProductFromPopup(...product){
    await this.page.click(this.add_sku_master);
    await this.page.waitForTimeout(3000);
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.popup_add_product_keyword_search,await product[x].product_name).press('Enter');
        await this.page.locator(this.popup_add_product_select_first_list).first().waitFor();
        await this.page.click(this.page.locator(this.popup_add_product_select_first_list));
        await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText(await product[x].product_name);
        product[x].product_sku = await this.page.textContent(this.popup_add_product_product_sku);
        await this.page.fill(this.popup_add_product_keyword_search,'');
    }
    // click pilih SKU
    await this.page.click(this.page.locator(this.popup_add_product_add_sku));
}

async selectAndAddProductWithVariantFromPopup(...product){
    await this.page.click(this.add_sku_master);
    await this.page.waitForTimeout(3000);
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.popup_add_product_keyword_search,await product[x].product_name).press('Enter');
        await this.page.locator(this.popup_add_product_select_first_list).first().waitFor();
        await this.page.click(this.page.locator(this.popup_add_product_select_first_list));
        await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText(await product[x].product_name);
        await this.page.click(this.page.locator(this.popup_add_product_available_variant));
        await this.page.locator(this.popup_add_product_variant_name).first().waitFor();
        // check variant length
        const varianNumbers = await this.page.locator(this.popup_add_product_variant_name).count();
        for (let i = 0; i < varianNumbers; i++)  {
            product.variant.variant_name.push(await this.page.locator(this.popup_add_product_variant_name).nth(i).textContent());
        }
        for (let y = 0; y < product[x].variant.length; y++) {
            await this.page.click(this.page.locator(this.popup_add_product_select_first_list));
            await expect(this.page.locator(this.popup_add_product_variant_name)).toHaveText(await product[x].variant.variant_name);
            product[x].variant.variant_sku = await this.page.textContent(this.popup_add_product_variant_sku);
        }
        await this.page.fill(this.popup_add_product_keyword_search,'').press('Enter');
    }
    // click pilih SKU
    await this.page.click(this.page.locator(this.popup_add_product_add_sku));
}

async singleUpdateStockIn(...product){
    await this.page.waitForTimeout(3000);
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name).press('Enter');
        await this.page.locator(this.product_list_select_first_list).first().waitFor();
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        await this.page.fill(this.product_list_total_stock_in, '2');
        await this.page.fill(this.product_list_modal_price, '100000');
        // validate total harga
        await this.page.fill(this.popup_add_product_keyword_search,'').press('Enter');
    }
}

async singleUpdateProductWithVariantStockIn(...product){
    await this.page.waitForTimeout(3000);
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name).press('Enter');
        await this.page.locator(this.product_list_select_first_list).first().waitFor();
        // click expand variant
        await this.page.click(this.product_list_available_variant);
        await this.page.locator(this.product_list_variant_name).first().waitFor();
        for (let y = 0; y < product[x].variant.length; y++) {
            await this.page.click(this.page.locator(this.popup_add_product_select_first_list));
            await expect(this.page.locator(this.product_list_variant_name)).toHaveText(await product[x].variant.variant_name);
            await expect(this.page.locator(this.product_list_variant_sku)).toHaveText(await product[x].variant.variant_sku);
            await this.page.fill(this.product_list_variant_total_stock_in, '2');
            await this.page.fill(this.product_list_variant_modal_price, '100000');
            // validate variant total modal tot stok in x mod price
        }
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        // validate product jumlah stok masuk
        // validate product harga modal
        // validate product total harga modal
        await this.page.fill(this.popup_add_product_keyword_search,'');
    }
}

async validateProductAddedToProductList(...product){
    await this.page.waitForTimeout(3000);
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name).press('Enter');
        await this.page.locator(this.product_list_select_first_list).first().waitFor();
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product[x].product_sku);
        // validate total harga
        await this.page.fill(this.popup_add_product_keyword_search,'').press('Enter');
    }
}

async validateSearchOnAddProductPopup(product){
    await this.page.click(this.add_sku_master);
    // validate search got data
    await this.page.fill(this.popup_add_product_keyword_search,await product.product_name).press('Enter');
    await this.page.locator(this.popup_add_product_select_first_list).first().waitFor();
    await this.page.click(this.page.locator(this.popup_add_product_select_first_list));
    await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText(await product.product_name);
    await this.page.fill(this.popup_add_product_keyword_search,'').press('Enter');
    // validate search got no data
    await this.page.fill(this.popup_add_product_keyword_search,'rrrrr').press('Enter');
    await this.page.locator(this.popup_add_product_select_first_list).first().waitFor();
    await expect(this.page.locator(this.popup_add_product_product_name)).toHaveText('Maaf, tidak ada hasil sesuai filter.');
    await this.page.fill(this.popup_add_product_keyword_search,'').press('Enter');
}

async addProductAndRemoveProductFromPopup(...product){
    await this.selectAndAddProductFromPopup(...product);
    await this.validateProductAddedToProductList(...product);
    // open the popup, search same product and uncheck it
    await this.selectAndAddProductFromPopup(...product);
    // validate no data on product list
    await this.page.waitForTimeout(3000);
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.keyword_search_field,await product[x].product_name).press('Enter');
        await this.page.locator(this.product_list_select_first_list).first().waitFor();
        await expect(this.page.locator(this.product_list_product_name)).toHaveText('Maaf, tidak ada hasil sesuai filter.');
        await this.page.fill(this.popup_add_product_keyword_search,'').press('Enter');
    }
}

async addProductAndRemoveVariantFromPopup(product, product1_variant1, product1_variant2){
    await this.selectAndAddProductWithVariantFromPopup(product);
    await this.page.fill(this.keyword_search_field,await product.product_name).press('Enter');
    await this.page.locator(this.product_list_select_first_list).first().waitFor();
    // click expand variant
    await this.page.click(this.product_list_available_variant);
    await this.page.locator(this.product_list_variant_name).first().waitFor();
    // validate variant selected
    // click add product
    await this.page.fill(this.popup_add_product_keyword_search,await product.product_name).press('Enter');
    await this.page.locator(this.popup_add_product_select_first_list).first().waitFor();
    await this.page.click(this.popup_add_product_available_variant);
    await this.page.click(this.popup_add_product_select_variant+">> nth=0");
    await this.page.click(this.page.locator(this.popup_add_product_add_sku));
    // search product on product list
    await this.page.fill(this.keyword_search_field,await product.product_name).press('Enter');
    await this.page.locator(this.product_list_select_first_list).first().waitFor();
    // click expand variant
    await this.page.click(this.product_list_available_variant);
    await this.page.locator(this.product_list_variant_name).first().waitFor();
    // validate variant left  .not.isVisible();
    await expect(this.page.locator(this.product_list_variant_name+">> nth=0")).toHaveText(await product1_variant2.variant_name);
    await expect(this.page.locator(this.product_list_variant_sku+">> nth=0")).toHaveText(await product1_variant2.variant_sku);
    await expect(this.page.locator(this.product_list_variant_name+">> nth=1")).not.isVisible();
    await expect(this.page.locator(this.product_list_variant_sku+">> nth=1")).not.isVisible();
}

async addProductWithVariantOnlyOneVariant(product, product1_variant1){
    await this.page.click(this.add_sku_master);
    await this.page.locator(this.popup_add_product_title).first().waitFor();
    await this.page.fill(this.popup_add_product_keyword_search,await product.product_name).press('Enter');
    await this.page.locator(this.popup_add_product_select_first_list).first().waitFor();
    await this.page.click(this.popup_add_product_available_variant);
    await this.page.click(this.popup_add_product_select_variant+">> nth=0");
    product1_variant1.variant_name = await this.page.textContent(this.popup_add_product_variant_name);
    product1_variant1.variant_sku = await this.page.textContent(this.popup_add_product_variant_sku);
    await this.page.click(this.page.locator(this.popup_add_product_add_sku));
}

async validateProductWithOnlyOneVariantAdded(product, product1_variant1){
    await this.page.fill(this.keyword_search_field,await product.product_name).press('Enter');
    await this.page.locator(this.product_list_select_first_list).first().waitFor();
    // click expand variant
    await this.page.click(this.product_list_available_variant);
    await this.page.locator(this.product_list_variant_name).first().waitFor();
    // validate variant left  .not.isVisible();
    await expect(this.page.locator(this.product_list_variant_name)).toHaveText(await product1_variant1.variant_name);
    await expect(this.page.locator(this.product_list_variant_sku)).toHaveText(await product1_variant1.variant_sku);
}

async saveStockIn(){
    await this.page.click(this.save_button);
    await this.page.locator(this.popup_save_stock_in_title).first().waitFor();
    await expect(this.page.locator(this.popup_save_stock_in_title)).toHaveText('Simpan pergerakan stok baru?');
    await this.page.click(this.popup_save_stock_in_save);
}

async stockInChannelTokopedia(...product){
    await this.stockInSelectPembelian();
    // select channel tokopedia
    await this.selectAndAddProductFromPopup(...product);
    await this.singleUpdateStockIn(...product);
    await this.saveStockIn();
}

async stockInChannelShopee(...product){
    await this.stockInSelectPembelian();
    // select channel shopee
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

async stockInChannelAllChannel(...product){
    await this.stockInSelectPembelian();
    // select channel all channell
    await this.selectAndAddProductFromPopup(...product);
    await this.singleUpdateStockIn(...product);
    await this.saveStockIn();
}

async stockInProductWithVariantTokopedia(...product){
    await this.stockInSelectPembelian();
    // select channel tokopedia
    await this.selectAndAddProductWithVariantFromPopup(...product);
    await this.singleUpdateProductWithVariantStockIn(...product);
    await this.saveStockIn();
}

async stockInProductWithVariantShopee(...product){
    await this.stockInSelectPembelian();
    // select channel shopee
    await this.selectAndAddProductWithVariantFromPopup(...product);
    await this.singleUpdateProductWithVariantStockIn(...product);
    await this.saveStockIn();
}

async stockInProductWithVariantTiktok(...product){
    await this.stockInSelectPembelian();
    // select channel tiktok
    await this.selectAndAddProductWithVariantFromPopup(...product);
    await this.singleUpdateProductWithVariantStockIn(...product);
    await this.saveStockIn();
}

async stockInProductWithVariantAllChannel(...product){
    await this.stockInSelectPembelian();
    // select channel all active channel
    await this.selectAndAddProductWithVariantFromPopup(...product);
    await this.singleUpdateProductWithVariantStockIn(...product);
    await this.saveStockIn();
}

async validateProduct(){
    //search product
    //click product
    //assert product
}

}

module.exports = {ManagementInventoryStockInPage}
