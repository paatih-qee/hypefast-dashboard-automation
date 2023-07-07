const { expect } = require("@playwright/test");

class MelakaCatalogPromotionCreatePage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.promotion_melaka_catalog_name_field= '[data-testid="create-catalog-melaka-promotion__input__catalog-name"]';
    this.promotion_melaka_discount_setting_toggle= '[data-testid="create-catalog-melaka-promotion__toggle__discount-setting"]';
    this.promotion_melaka_catalog_save_catalog_button= '[data-testid="create-catalog-melaka-promotion__button__sku-product-list-save-catalog"]';
    this.promotion_melaka_catalog_back_button= '[data-testid="create-catalog-melaka-promotion__button__sku-product-list-back"]';
    this.promotion_melaka_catalog_choose_product_sku_button= '[data-testid="create-catalog-melaka-promotion__button__add-catalog-items"]';
    this.promotion_melaka_catalog_choose_sku_popup_title= '[data-testid="create-catalog-melaka-promotion__text__choose-sku-popup-title"]';
    this.promotion_melaka_catalog_choose_sku_popup_search_field= '[data-testid="create-catalog-melaka-promotion__field__choose-sku-popup-search"]';
    this.promotion_melaka_catalog_choose_sku_popup_all_checkbox= '[data-testid="create-catalog-melaka-promotion__checkbox__choose-sku-popup-choose-all"]';
    this.promotion_melaka_catalog_choose_sku_popup_product_checkbox= '[data-testid="create-catalog-melaka-promotion__checkbox__choose-sku-popup-product-checkbox"]';
    this.promotion_melaka_catalog_choose_sku_popup_variant_checkbox= '[data-testid="create-catalog-melaka-promotion__checkbox__choose-sku-popup-variant-checkbox"]';
    this.promotion_melaka_catalog_choose_sku_popup_selected_sku_counter_text= '[data-testid="create-catalog-melaka-promotion__text__choose-sku-popup-selected-sku-counter"]';
    this.promotion_melaka_catalog_choose_sku_popup_save_button= '[data-testid="create-catalog-melaka-promotion__button__choose-sku-popup-save"]';
    this.promotion_melaka_catalog_choose_sku_popup_close_button= '[data-testid="create-catalog-melaka-promotion__button__choose-sku-popup-close"]';
    this.promotion_melaka_catalog_choose_sku_popup_product_name_text= '[data-testid="create-catalog-melaka-promotion__text__choose-sku-popup-product-name"]';
    this.promotion_melaka_catalog_choose_sku_popup_product_sku_text= '[data-testid="create-catalog-melaka-promotion__text__choose-sku-popup-product-sku"]';
    this.promotion_melaka_catalog_choose_sku_popup_product_total_stock_text= '[data-testid="create-catalog-melaka-promotion__text__choose-sku-popup-product-total-stock"]';
    this.promotion_melaka_catalog_choose_sku_popup_variant_name_text= '[data-testid="create-catalog-melaka-promotion__text__choose-sku-popup-variant-name"]';
    this.promotion_melaka_catalog_choose_sku_popup_variant_sku_text= '[data-testid="create-catalog-melaka-promotion__text__choose-sku-popup-variant-sku"]';
    this.promotion_melaka_catalog_choose_sku_popup_variant_total_stock_text= '[data-testid="create-catalog-melaka-promotion__text__choose-sku-popup-variant-total-stock"]';
    this.promotion_melaka_catalog_choose_sku_popup_need_restock_label_text= '[data-testid="create-catalog-melaka-promotion__text__choose-sku-popup-need-restock-label"]';
    this.promotion_melaka_catalog_choose_sku_popup_expand_variant_arrow= '[data-testid="create-catalog-melaka-promotion__arrow__choose-sku-popup-expand-variant"]>span';
    this.promotion_melaka_catalog_choose_sku_popup_next_arrow= '[data-testid="create-catalog-melaka-promotion__arrow__next"]';
    this.promotion_melaka_catalog_choose_sku_popup_previous_arrow= '[data-testid="create-catalog-melaka-promotion__arrow__next"]';
    this.promotion_melaka_catalog_sku_product_list_counter = '[data-testid="create-catalog-melaka-promotion__text__sku-product-list-counter"]';
    this.promotion_melaka_catalog_sku_product_list_add_sku_product_button = '[data-testid="create-catalog-melaka-promotion__button__sku-product-list-add-sku-product"]';
    this.promotion_melaka_catalog_sku_product_list_delete_sku_product_button = '[data-testid="create-catalog-melaka-promotion__button__sku-product-list-delete-sku-product"]';
    this.promotion_melaka_catalog_sku_product_list_variant_name_text = '[data-testid="create-catalog-melaka-promotion__text__sku-product-list-variant-name"]';
    this.promotion_melaka_catalog_sku_product_list_variant_sku_text = '[data-testid="create-catalog-melaka-promotion__text__sku-product-list-variant-sku"]';
    this.promotion_melaka_catalog_sku_product_list_variant_price_text = '[data-testid="create-catalog-melaka-promotion__text__sku-product-list-variant-price"]';
    this.promotion_melaka_catalog_sku_product_list_save_catalog_button = '[data-testid="create-catalog-melaka-promotion__button__sku-product-list-save-catalog"]';
    this.promotion_melaka_catalog_sku_product_list_back_button = '[data-testid="create-catalog-melaka-promotion__button__sku-product-list-back"]';
    this.promotion_melaka_catalog_sku_product_search_not_found_state = 'text="Maaf, tidak ada produk"';
    this.promotion_melaka_catalog_sku_product_list_empty_product_state = '[data-testid="create-catalog-melaka-promotion__text__empty-items"]';
    this.promotion_melaka_setting_discount_toggle = '[data-testid="create-catalog-melaka-promotion__toggle__setting-discount-toggle"]';
    this.promotion_melaka_discount_method_label = '[data-testid="create-catalog-melaka-promotion__text__change-discount-method-label"]';
    this.promotion_melaka_discount_method_percentage_radio_button = '[data-testid="create-catalog-melaka-promotion__radio-button__discount-method-percentage"]';
    this.promotion_melaka_discount_method_fixed_amount_radio_button = '[data-testid="create-catalog-melaka-promotion__radio-button__discount-method-fixed-amount"]';
    this.promotion_melaka_percentage_field = '[data-testid="create-catalog-melaka-promotion__field__percentage"]';
    this.promotion_melaka_percentage_field_error = '[data-testid="create-catalog-melaka-promotion__field__percentage__error"]';
    this.promotion_melaka_maximum_discount_amount_field = '[data-testid="create-catalog-melaka-promotion__field__maximum-discount-amount"]';
    this.promotion_melaka_maximum_discount_amount_field_error = '[data-testid="create-catalog-melaka-promotion__field__maximum-discount-amount__error"]';
    this.promotion_melaka_minimum_purchase_field = '[data-testid="create-catalog-melaka-promotion__field__minimum-purchase"]';
    this.promotion_melaka_minimum_purchase_field_error = '[data-testid="create-catalog-melaka-promotion__field__minimum-purchase__error"]';
    this.promotion_melaka_fixed_amount_field = '[data-testid="create-catalog-melaka-promotion__field__fixed-amount"]';
    this.promotion_melaka_fixed_amount_field_error = '[data-testid="create-catalog-melaka-promotion__field__fixed-amount__error"]';
    this.promotion_melaka_add_discount_scheme_button = '[data-testid="create-catalog-melaka-promotion__button__discount-scheme"]';
    this.promotion_melaka_delete_discount_scheme_button = '[data-testid="create-catalog-melaka-promotion__button__delete-discount-scheme"]';
}

async validateDefaultCatalogCreatePage() {
    // Assert default prefilled catalog name field value
    const get_catalog_name_value = await this.page.inputValue(this.promotion_melaka_catalog_name_field);
    await expect(get_catalog_name_value).toBe('');
    // Assert default choose product sku button is enable
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_product_sku_button)).toBeEnabled();
    // Assert default save catalog button is disable
    await expect(this.page.locator(this.promotion_melaka_catalog_save_catalog_button)).toBeDisabled();
    // Assert default back button is enable
    await expect(this.page.locator(this.promotion_melaka_catalog_back_button)).toBeEnabled();
}

async validateMinAndMaxCatalogNameChar(catalog_name, expected_catalog_name) {
    // Input 41 character on catalog name field
    await this.page.fill(this.promotion_melaka_catalog_name_field, catalog_name)
    // Assert only can input 40 character
    await expect(this.page.locator(this.promotion_melaka_catalog_name_field)).toHaveValue(expected_catalog_name);
}

async clickChooseProductSkuButton() {
    // click choose product sku button
    await this.page.click(this.promotion_melaka_catalog_choose_product_sku_button);
}

async checkSaveCatalogValidation(catalog_name, product_1, product_2) {
    // Input catalog name
    await this.inputCatalogName(catalog_name);
    // Assert save catalog button is enable when catalog name is filled and product not selected yet
    await expect(this.page.locator(this.promotion_melaka_catalog_save_catalog_button)).toBeDisabled();
    // click choose product sku button
    await this.clickChooseProductSkuButton();
    // Select product from master sku popup
    await this.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    // click select and save button from master sku popup
    await this.clickSaveButtonFromMasterSkuPopup();
    // Assert save catalog button is enable when catalog name and product selected are no empty
    await expect(this.page.locator(this.promotion_melaka_catalog_save_catalog_button)).toBeEnabled();
    // Remove catalog name
    await this.inputCatalogName('');
    await this.page.waitForTimeout(5000);
    // Assert save catalog button is enable when catalog name is empty and product already selected
    await expect(this.page.locator(this.promotion_melaka_catalog_save_catalog_button)).toBeDisabled();
    // Input catalog name
    await this.inputCatalogName(catalog_name);
    // Assert save catalog button is enable when catalog name and product selected are no empty
    await expect(this.page.locator(this.promotion_melaka_catalog_save_catalog_button)).toBeEnabled();
}

async clickSaveButtonFromMasterSkuPopup() {
    await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_save_button).first().waitFor();
    await this.page.click(this.promotion_melaka_catalog_choose_sku_popup_save_button);
}

async clickSaveCatalogButton() {
    await this.page.locator(this.promotion_melaka_catalog_save_catalog_button).first().waitFor();
    await this.page.click(this.promotion_melaka_catalog_save_catalog_button);
}

async checkEmptyStockLabelOnMasterSkuPopup(product) {
    const empty_stock_product_label = 'Perlu Restock'

    // click choose product sku button
    await this.page.click(this.promotion_melaka_catalog_choose_product_sku_button);
    // Select product from master sku popup
    await this.page.fill(this.promotion_melaka_catalog_choose_sku_popup_search_field, product.product_name)
    await this.page.waitForTimeout(2000);
    // Assert empty stock label
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_need_restock_label_text)).toHaveText(empty_stock_product_label);
}

async inputCatalogName(catalog_name) {
    await this.page.waitForTimeout(2000);
    await this.page.fill(this.promotion_melaka_catalog_name_field, catalog_name)
}

async searchProductFromChooseMasterSKUPopup(...products) {
    // Assert title popup
    await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text).first().waitFor();
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_title)).toHaveText('Pilih Master SKU');
    // verify products
    for (let x = 0; x < products.length; x++)  {
        // search spesific product
        try {
            await this.page.fill(this.promotion_melaka_catalog_choose_sku_popup_search_field, products[x].product_name)
            await this.page.waitForSelector(`//*[contains(text(),"${products[x].product_name}")]`, {timeout:20000});
            await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text)).toHaveText(products[x].product_name);
        } catch (error) {
            console.log('Need to wait until spesific search result is showing')
            await this.page.waitForTimeout(4000);
            await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text)).toHaveText(products[x].product_name);
        }
        products[x].product_sku = await this.page.textContent(this.promotion_melaka_catalog_choose_sku_popup_product_sku_text);
        await this.page.click(this.promotion_melaka_catalog_choose_sku_popup_all_checkbox);
    }
}

async searchProductNameWithVariantFromChooseMasterSKUPopup(...products) {
    // Assert title popup
    await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text).first().waitFor();
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_title)).toHaveText('Pilih Master SKU');
    // verify products
    for (let x = 0; x < products.length; x++)  {
        // search spesific product
        await this.page.fill(this.promotion_melaka_catalog_choose_sku_popup_search_field, products[x].product_name)
        await this.page.waitForTimeout(2000);
        await this.page.waitForSelector(`//*[text() = "${products[x].product_name}"]`, {timeout:10000});
        // Expand product variant
        await this.expandProductVariantList();
        // Assert variant name and sku
        if (x % 2 === 0) {
            // Assert variant name
            await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_variant_name_text).nth(0)).toHaveText(products[x].product_variant);
            // Assert variant sku
            await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_variant_sku_text).nth(0)).toHaveText(products[x].product_sku);
            // Assert variant total stock
            await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_variant_total_stock_text).nth(0).isVisible();
            // Click checkbox
            await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_variant_checkbox).nth(0).click();
        } else {
            // Assert variant name
            await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_variant_name_text).nth(1)).toHaveText(products[x].product_variant);
            // Assert variant sku
            await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_variant_sku_text).nth(1)).toHaveText(products[x].product_sku);
            // Assert variant total stock
            await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_variant_total_stock_text).nth(0).isVisible();
            // Click checkbox
            await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_variant_checkbox).nth(1).click();
        }
    }
}

async expandProductVariantList() {
    for (let x = 0; x < 10 ; x++)  {
        try {
            const visible_variant_product = await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_variant_name_text).isVisible();
            if (visible_variant_product === false){
                await this.page.click(this.promotion_melaka_catalog_choose_sku_popup_expand_variant_arrow);
            }
          } catch (error) {
            console.log("Already expand");
            break;
          }
    }
}

async verifyProductNameWithVariantInCatalogProductList(...products) {
    // get product name in list
    let product_names = await this.getProductNameInList();
    let product_sku = await this.getProductSkuInList();
    // verify products
    for (let x = 0; x < products.length; x++)  {
        let index_product = product_names.indexOf(await products[x].product_name+' - '+products[x].product_variant);
        let index_sku = product_sku.indexOf(await products[x].product_sku);
        // Assert data product
        await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_variant_name_text).nth(index_product)).toHaveText(await products[x].product_name+' - '+products[x].product_variant);
        await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_variant_sku_text).nth(index_sku)).toHaveText(await products[x].product_sku);
        // Get product price
        products[x].product_price = await this.page.textContent(this.promotion_melaka_catalog_sku_product_list_variant_price_text+">> nth="+x);
    }
}

async expandProductVariantList() {
    for (let x = 0; x < 10 ; x++)  {
        try {
            const visible_variant_product = await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_variant_name_text).isVisible();
            if (visible_variant_product === false){
                await this.page.click(this.promotion_melaka_catalog_choose_sku_popup_expand_variant_arrow);
            }
          } catch (error) {
            console.log("Already expand");
            break;
          }
    }
}

async verifyProductNameWithVariantInCatalogProductList(...products) {
    // get product name in list
    let product_names_list = await this.getProductNameInList();
    let product_sku_list = await this.getProductSkuInList();
    // verify products
    for (let x = 0; x < products.length; x++)  {
        let index_product = product_names_list.indexOf(await products[x].product_name+' - '+products[x].product_variant);
        let index_sku = product_sku_list.indexOf(await products[x].product_sku);
        // Assert data product
        await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_variant_name_text).nth(index_product)).toHaveText(await products[x].product_name+' - '+products[x].product_variant);
        await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_variant_sku_text).nth(index_sku)).toHaveText(await products[x].product_sku);
        // Get product price
        products[x].product_price = await this.page.textContent(this.promotion_melaka_catalog_sku_product_list_variant_price_text+">> nth="+x);
    }
}

async assertSkuSelected(total_sku) {
    await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_counter)).toHaveText(total_sku);
}

async getProductNameInList() {
    let product_names_list = [];
    await this.page.locator(this.promotion_melaka_catalog_sku_product_list_variant_name_text).first().waitFor();
    let productNumbers = await this.page.locator(this.promotion_melaka_catalog_sku_product_list_variant_name_text).count();
    // get product name in list
    for (let i = 0; i < productNumbers; i++)  {
        product_names_list.push(await this.page.locator(this.promotion_melaka_catalog_sku_product_list_variant_name_text).nth(i).textContent());
    }
    return product_names_list
}

async getProductSkuInList() {
    let product_sku_list = [];
    await this.page.locator(this.promotion_melaka_catalog_sku_product_list_variant_sku_text).first().waitFor();
    let productSkuNumbers = await this.page.locator(this.promotion_melaka_catalog_sku_product_list_variant_sku_text).count();
    // get product sku in list
    for (let i = 0; i < productSkuNumbers; i++)  {
        product_sku_list.push(await this.page.locator(this.promotion_melaka_catalog_sku_product_list_variant_sku_text).nth(i).textContent());
    }
    return product_sku_list
}

async validatecatalogList() {
    // Assert catalog name
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_need_restock_label_text)).toHaveText(empty_stock_product_label);
}

async searchProductZeroStockFromChooseMasterSKUPopup(product) {
    // Assert title popup
    await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text).first().waitFor();
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_title)).toHaveText('Pilih Master SKU');
    // search spesific product
    await this.page.fill(this.promotion_melaka_catalog_choose_sku_popup_search_field, product.product_name)
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_need_restock_label_text).nth(0)).toHaveText('Perlu Restock');
    await this.page.click(this.promotion_melaka_catalog_choose_sku_popup_product_checkbox);
}

async clickBackButtonFromCreateCatalogPage() {
    // Click back button
    await this.page.click(this.promotion_melaka_catalog_back_button);
}

async validateSearchNotFoundState() {
    // Search product name with invalid product name
    await this.page.fill(this.promotion_melaka_catalog_choose_sku_popup_search_field, 'Az')
    await this.page.waitForTimeout(2000);
    await this.page.locator(this.promotion_melaka_catalog_sku_product_search_not_found_state).isVisible();
}

async deleteProductFromListSkuProductSection() {
    await this.page.locator(this.promotion_melaka_catalog_sku_product_list_delete_sku_product_button).first().waitFor();
    let productNumbers = await this.page.locator(this.promotion_melaka_catalog_sku_product_list_delete_sku_product_button).count();
    // get product name in list
    for (let i = 0; i < productNumbers; i++)  {
        await this.page.click(this.promotion_melaka_catalog_sku_product_list_delete_sku_product_button);
    }
    await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_empty_product_state)).toHaveText('Belum ada SKU terpilih');
}

async searchProductThatNoHaveSku() {
    // Search product name with invalid product name
    await this.page.fill(this.promotion_melaka_catalog_choose_sku_popup_search_field, 'Product No SKU')
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_sku_text)).toHaveText('-');
}

async validateThereIsNoProductAppearedOnTheListPopup() {
    await this.page.locator(this.promotion_melaka_catalog_sku_product_search_not_found_state).isVisible();
}

async clickSetDiscountToggle() {
    // Click setting discount toggle
    await this.page.locator(this.promotion_melaka_setting_discount_toggle).first().waitFor();
    await this.page.click(this.promotion_melaka_setting_discount_toggle);
}

async validateAllDiscountFieldValidation() {
    // Click setting discount toggle
    await this.clickSetDiscountToggle();
    // Validate default percentage discount section
    // Default radio button selected is percentage
    await expect(this.page.locator(this.promotion_melaka_discount_method_percentage_radio_button)).toBeChecked();
    // Validate default percentage default
    const get_default_value_percentage_field = await this.page.inputValue(this.promotion_melaka_percentage_field);
    expect(get_default_value_percentage_field).toBe('');
    // Validate default maximum discount value
    const get_default_value_max_discount_value_field = await this.page.inputValue(this.promotion_melaka_maximum_discount_amount_field);
    // expect(get_default_value_max_discount_value_field).toBe(''); // https://hypefast-it.atlassian.net/browse/SAAS-6922
    // Validate default minimum purchase value
    const get_default_value_min_purchase_value_field = await this.page.inputValue(this.promotion_melaka_minimum_purchase_field);
    expect(get_default_value_min_purchase_value_field).toBe('1');
    // Validate trash icon not showing when discount scheme is 1
    // await expect(this.page.locator(this.promotion_melaka_delete_discount_scheme_button)).not.toBeVisible(); // https://hypefast-it.atlassian.net/browse/SAAS-6919
    // validate error message will be appeared when fill percentage empty value
    await this.page.fill(this.promotion_melaka_percentage_field, '8');
    await this.page.fill(this.promotion_melaka_percentage_field, '');
    await expect(this.page.locator(this.promotion_melaka_percentage_field_error)).toHaveText('Wajib diisi.');
    // Validate minimum value percentage is 1
    await this.page.fill(this.promotion_melaka_percentage_field, '1');
    await expect(this.page.locator(this.promotion_melaka_percentage_field_error)).not.toBeVisible();
    // validate error message will be appeared when fill max discount value empty value
    await this.page.fill(this.promotion_melaka_maximum_discount_amount_field, '8');
    await this.page.fill(this.promotion_melaka_maximum_discount_amount_field, '');
    await expect(this.page.locator(this.promotion_melaka_maximum_discount_amount_field_error)).toHaveText('Wajib diisi.');
    // Validate minimum value maximum discount amount is 1
    await this.page.fill(this.promotion_melaka_maximum_discount_amount_field, '1');
    await expect(this.page.locator(this.promotion_melaka_maximum_discount_amount_field_error)).not.toBeVisible();
    // validate error message will be appeared when fill minimum purchase empty value
    await this.page.fill(this.promotion_melaka_minimum_purchase_field, '8');
    await this.page.fill(this.promotion_melaka_minimum_purchase_field, '');
    await expect(this.page.locator(this.promotion_melaka_minimum_purchase_field_error)).toHaveText('Wajib diisi.');
    // Validate minimum value minimum minimum purchase is 1
    await this.page.fill(this.promotion_melaka_minimum_purchase_field, '1');
    await expect(this.page.locator(this.promotion_melaka_minimum_purchase_field_error)).not.toBeVisible();
    

    // Validate default nominal section
    await this.page.click(this.promotion_melaka_discount_method_fixed_amount_radio_button);
    // Validate default percentage default
    const get_default_value_fixed_amount_field = await this.page.inputValue(this.promotion_melaka_fixed_amount_field);
    // expect(get_default_value_fixed_amount_field).toBe(''); // https://hypefast-it.atlassian.net/browse/SAAS-6922
    // Validate default minimum purchase value
    const get_default_value_fixed_amount_min_purchase_value_field = await this.page.inputValue(this.promotion_melaka_minimum_purchase_field);
    expect(get_default_value_fixed_amount_min_purchase_value_field).toBe('1');
    // Validate trash icon not showing when discount scheme is 1
    // await expect(this.page.locator(this.promotion_melaka_delete_discount_scheme_button)).not.toBeVisible(); // https://hypefast-it.atlassian.net/browse/SAAS-6919
    // validate error message will be appeared when fill max discount value empty value
    await this.page.fill(this.promotion_melaka_fixed_amount_field, '8')
    await this.page.fill(this.promotion_melaka_fixed_amount_field, '')
    await expect(this.page.locator(this.promotion_melaka_fixed_amount_field_error)).toHaveText('Wajib diisi.');
    // Validate minimum value minimum fix amount is 1
    await this.page.fill(this.promotion_melaka_fixed_amount_field, '1')
    await expect(this.page.locator(this.promotion_melaka_minimum_purchase_field_error)).not.toBeVisible();
    // validate error message will be appeared when fill minimum purchase empty value
    await this.page.fill(this.promotion_melaka_minimum_purchase_field, '8')
    await this.page.fill(this.promotion_melaka_minimum_purchase_field, '')
    await expect(this.page.locator(this.promotion_melaka_minimum_purchase_field_error)).toHaveText('Wajib diisi.');
    // Validate minimum value minimum minimum purchase is 1
    await this.page.fill(this.promotion_melaka_minimum_purchase_field, '1')
    await expect(this.page.locator(this.promotion_melaka_minimum_purchase_field_error)).not.toBeVisible();

    // Validate add until met max scheme discount tier is 3
    for (var z = 0; z < 2; z++){
        await this.page.click(this.promotion_melaka_add_discount_scheme_button);
    }
    await expect(this.page.locator(this.promotion_melaka_add_discount_scheme_button)).not.toBeVisible();

    // Validate delete discount scheme
    for (var z = 0; z < 2; z++){
        await this.page.click(this.promotion_melaka_delete_discount_scheme_button);
    }
    // await expect(this.page.locator(this.promotion_melaka_delete_discount_scheme_button)).not.toBeVisible(); // https://hypefast-it.atlassian.net/browse/SAAS-6919
}

async addDiscountScheme(...discount_percentage) {
    // Add discount scheme
    for (var x = 0; x < discount_percentage.length - 1; x++){
        await this.page.click(this.promotion_melaka_add_discount_scheme_button);
    }
}

async setDiscountByPercentage(...discount_percentage) {
    // Click setting discount toggle
    await this.clickSetDiscountToggle();
    // Add discount scheme
    await this.addDiscountScheme(...discount_percentage)
    // Input all mandatory data on percentage discount method field
    for (let y = 0; y < discount_percentage.length; y++)  {
        // Input percentage value
        await this.page.fill(this.promotion_melaka_percentage_field+`>> nth=${y}`, await discount_percentage[y].percentage);
        // Input maximum discount amount value
        await this.page.fill(this.promotion_melaka_maximum_discount_amount_field+`>> nth=${y}`, await discount_percentage[y].max_discount_value);
        // Input minimum purchase value
        await this.page.fill(this.promotion_melaka_minimum_purchase_field+`>> nth=${y}`, await discount_percentage[y].minimum_purchase);
    }
}

async setDiscountByFixedAmount(...discount_fixed_amount) {
    // Click setting discount toggle
    await this.clickSetDiscountToggle();
    // Click fixed amount discount method
    await this.page.click(this.promotion_melaka_discount_method_fixed_amount_radio_button);
    // Add discount scheme
    await this.addDiscountScheme(...discount_fixed_amount)
    // Input all mandatory data on fixed amount discount method field
    for (let y = 0; y < discount_fixed_amount.length; y++)  {
        // Input fixed amount value
        await this.page.fill(this.promotion_melaka_fixed_amount_field+`>> nth=${y}`, await discount_fixed_amount[y].nominal);
        // Input minimum purchase value
        await this.page.fill(this.promotion_melaka_minimum_purchase_field+`>> nth=${y}`, await discount_fixed_amount[y].minimum_purchase);
    }
}

}
module.exports = {MelakaCatalogPromotionCreatePage};
