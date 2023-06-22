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
    await this.searchProductFromChooseMasterSKUPopup(product_1.product_name, product_2.product_name);
    // click select and save button from master sku popup
    await this.clickSaveButtonFromMasterSkuPopup();
    // Assert save catalog button is enable when catalog name and product selected are no empty
    await expect(this.page.locator(this.promotion_melaka_catalog_save_catalog_button)).toBeEnabled();
    // Remove catalog name
    await this.inputCatalogName('');
    // Assert save catalog button is enable when catalog name is empty and product already selected
    await expect(this.page.locator(this.promotion_melaka_catalog_save_catalog_button)).toBeDisabled();
    // Input catalog name
    await this.inputCatalogName(catalog_name);
    // Assert save catalog button is enable when catalog name and product selected are no empty
    await expect(this.page.locator(this.promotion_melaka_catalog_save_catalog_button)).toBeEnabled();
}

async clickSaveButtonFromMasterSkuPopup() {
    await this.page.click(this.promotion_melaka_catalog_choose_sku_popup_save_button);
}

async clickSaveCatalogButton() {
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
    await this.page.fill(this.promotion_melaka_catalog_name_field, catalog_name)
}

async searchProductFromChooseMasterSKUPopup(...products) {
    // Assert title popup
    await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text).first().waitFor();
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_title)).toHaveText('Pilih Master SKU');
    // verify products
    for (let x = 0; x < products.length; x++)  {
        // search spesific product
        await this.page.fill(this.promotion_melaka_catalog_choose_sku_popup_search_field, products[x].product_name)
        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text)).toHaveText(products[x].product_name);
        products[x].product_sku = await this.page.textContent(this.promotion_melaka_catalog_choose_sku_popup_product_sku_text);
        await this.page.click(this.promotion_melaka_catalog_choose_sku_popup_all_checkbox);
    }
}

async verifyProductInCatalogProductList(...products) {
    // get product name in list
    let product_names = await this.getProductNameInList();
    let product_sku = await this.getProductSkuInList();
    // verify products
    for (let x = 0; x < products.length; x++)  {
        let index_product = product_names.indexOf(await products[x].product_name+' - '+products[x].product_name);
        let index_sku = product_sku.indexOf(await products[x].product_sku);
        // Assert data product
        await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_variant_name_text).nth(index_product)).toHaveText(await products[x].product_name+' - '+products[x].product_name);
        await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_variant_sku_text).nth(index_product)).toHaveText(await products[x].product_sku);
        // Get product price
        products[x].product_price = await this.page.textContent(this.promotion_melaka_catalog_sku_product_list_variant_price_text+">> nth="+x);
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
        await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text)).toHaveText(products[x].product_name);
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

async searchProductNameWithVariantFromChooseMasterSKUPopup(...products) {
    // Assert title popup
    await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text).first().waitFor();
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_title)).toHaveText('Pilih Master SKU');
    // verify products
    for (let x = 0; x < products.length; x++)  {
        // search spesific product
        await this.page.fill(this.promotion_melaka_catalog_choose_sku_popup_search_field, products[x].product_name)
        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text)).toHaveText(products[x].product_name);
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

}
module.exports = {MelakaCatalogPromotionCreatePage};
