const { expect } = require("@playwright/test");

class MelakaCatalogPromotionCreatePage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.promotion_melaka_catalog_breadcrumbs= '[data-testid="breadcrumbs"]';
    this.promotion_melaka_catalog_name_field= '[data-testid="create-catalog-melaka-promotion__input__catalog-name"]';
    this.promotion_melaka_discount_setting_toggle= '[data-testid="create-catalog-melaka-promotion__toggle__discount-setting"]';
    this.promotion_melaka_catalog_save_catalog_button= '[data-testid="create-catalog-melaka-promotion__button__sku-product-list-save-catalog"]';
    this.promotion_melaka_catalog_back_button= '[data-testid="create-catalog-melaka-promotion__button__sku-product-list-back"]';
    this.promotion_melaka_catalog_choose_product_sku_button= '[data-testid="create-catalog-melaka-promotion__button__add-product"]';
    this.promotion_melaka_catalog_choose_sku_popup_title= '[data-testid="__title"]';
    this.promotion_melaka_catalog_choose_sku_popup_search_field= '[data-testid="create-catalog-melaka-promotion__input__search"]';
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
    this.promotion_melaka_catalog_sku_product_list_variant_name_text = '[data-testid="create-catalog-melaka-promotion__text__collection-product-sku-value"]';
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
    // catalog shipment
    this.shipment_section = '[data-testid="create-catalog-melaka-promotion__input-label__catalog-delivery-method"]';
    this.online_shipment_radio_button = '[data-testid="create-catalog-melaka-promotion__input__catalog-delivery-method__online"]';
    this.custom_shipment_radio_button = '[data-testid="create-catalog-melaka-promotion__input__catalog-delivery-method__custom"]';
    this.online_shipment_radio_label = '[data-testid="create-catalog-melaka-promotion__input__catalog-delivery-method__online"] ~ label span';
    this.custom_shipment_radio_label = '[data-testid="create-catalog-melaka-promotion__input__catalog-delivery-method__custom"] ~ label span';
    this.manual_shipment_checkbox = '[data-testid="create-catalog-melaka-promotion__input__catalog-delivery-type__manual"]';
    this.manual_shipment_fee = '[data-testid="create-catalog-melaka-promotion__input__catalog-delivery-type__manual__shipment-fee"]';
    this.manual_shipment_notes = '[data-testid="create-catalog-melaka-promotion__input__catalog-delivery-type__manual__delivery-note"]';
    this.no_shipment_checkbox = '[data-testid="create-catalog-melaka-promotion__input__catalog-delivery-type__no_shipment"]';
    this.manual_shipment_checkbox_label = '[data-testid="create-catalog-melaka-promotion__input__catalog-delivery-type__manual__text"]';
    this.no_shipment_checkbox_label = '[data-testid="create-catalog-melaka-promotion__input__catalog-delivery-type__no_shipment__text"]';
    this.manual_shipment_fee_hint ='[data-testid="create-catalog-melaka-promotion__input__catalog-delivery-type__manual__shipment-fee__error"]';

    // catalog payment
    this.payment_section = '[data-testid="create-catalog-melaka-promotion__input-label__catalog-payment-method"]';
    this.online_payment_radio_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__online"]';
    this.manual_payment_radio_button_hint = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__online__hint"]';
    this.manual_payment_radio_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__manual"]';
    this.cash_payment_checkbox = '[data-testid="catalog-melaka-promotion_buyer_checkout__manual-payment__cash"]';
    this.bank_transfer_payment_checkbox = '[data-testid="catalog-melaka-promotion_buyer_checkout__manual-payment__bank_transfer"]';
    this.top_payment_checkbox = '[data-testid="catalog-melaka-promotion_buyer_checkout__manual-payment__term_of_payment"]';
    this.bank_transfer_payment_hint = '[data-testid="ccatalog-melaka-promotion_buyer_checkout__manual-payment__bank_transfer__hint"]';
    this.bank_transfer_payment_link = '[data-testid="catalog-melaka-promotion_buyer_checkout__manual-payment__bank_transfer__link"]';
    this.manual_payment_option_desc = '[data-testid="catalog-melaka-promotion_buyer_checkout__manual-payment__desc"]';
    this.cash_payment_checkbox_label = '[data-testid="catalog-melaka-promotion_buyer_checkout__manual-payment__cash__label"]';
    this.bank_transfer_payment_checkbox_label = '[data-testid="catalog-melaka-promotion_buyer_checkout__manual-payment__bank_transfer__label"]';
    this.top_payment_checkbox_label = '[data-testid="catalog-melaka-promotion_buyer_checkout__manual-payment__term_of_payment__label"]';

    // create catalog
    this.create_catalog_choose_b2b_type = '[data-testid="create-catalog-melaka-promotion__input__catalog-type__b2b"]';
    this.create_catalog_choose_b2c_type = '[data-testid="create-catalog-melaka-promotion__input__catalog-type__b2c"]';
    this.create_catalog_type_label = '[data-testid="catalog-melaka-promotion__catalog-card__text__catalog-type"]';
    this.copy_link_catalog_button = '[data-testid="catalog-melaka-promotion__catalog-card__button__copy-link"]';
    this.catalog_name_on_card = '[data-testid="catalog-melaka-promotion__catalog-card__text__catalog-name"]'
    this.catalog_card = 'xpath=//*[@id="__next"]/div/div[3]/main/div/div[4]/div/div[2]/div[2]/div[2]/div/div[4]/div[1]/div'
    this.save_catalog_confirmation_popup = '[data-testid="edit-catalog-melaka-promotion"]'
    this.save_catalog_button_in_popup = '[data-testid="edit-catalog-melaka-promotion__save-button"]'

    // delete catalog
    this.see_more_button_catalog_card = 'xpath=//span[@data-testid="catalog-melaka-promotion__catalog-card__button__see-more-button"]/ancestor::button[1]';
    this.delete_button_catalog_card = '[data-testid="catalog-melaka-promotion__catalog-card__button__delete-catalog"]'

    // pickup handling
    this.pickup_radio_button = '[data-testid="create-catalog-melaka-promotion__input__online-delivery-type__pick-up"]'
    this.dropoff_radio_button = '[data-testid="create-catalog-melaka-promotion__input__online-delivery-type__drop-off"]'
    this.pickup_label = '[data-testid="create-catalog-melaka-promotion__input__online-delivery-type__pick-up"] + label'
    this.dropoff_label = '[data-testid="create-catalog-melaka-promotion__input__online-delivery-type__drop-off"] + label'
    this.shipping_provider_dropdown = '[data-testid="create-catalog-melaka-promotion__shipping__dropdown"] input'
    this.shipping_provider_dropdown_label = '[data-testid="create-catalog-melaka-promotion__shipping__dropdown"] input + label'

    //Show or Hidden Stock, SKU, Exclusive Catalog - new
    this.exclusive_label = '[data-testid="create-catalog-melaka-promotion__settings__label__required-access-code"]'
    this.exclusive_toggle = '[data-testid="create-catalog-melaka-promotion__settings__toggle__required-access-code"]'
    this.exclusive_toggle_desc = '[data-testid="create-catalog-melaka-promotion__settings__toggle__required-access-code__label"]'
    this.exclusive_input_access_code = '[data-testid="create-catalog-melaka-promotion__settings__input__access-code"]'
    this.stock_label = '[data-testid="create-catalog-melaka-promotion__settings__label__show-stock"]'
    this.stock_toggle = '[data-testid="create-catalog-melaka-promotion__settings__toggle__show-stock"]'
    this.stock_toggle_desc = '[data-testid="create-catalog-melaka-promotion__settings__toggle__show-stock__label"]'
    this.sku_label = '[data-testid="create-catalog-melaka-promotion__settings__label__show-sku"]'
    this.sku_toggle = '[data-testid="create-catalog-melaka-promotion__settings__toggle__show-sku"]'
    this.sku_toggle_desc = '[data-testid="create-catalog-melaka-promotion__settings__toggle__show-sku__label"]'

    // Show Error Name already exist
    this.name_already_exist_error_message = '[data-testid="create-catalog-melaka-promotion__input__catalog-name__error"]'

    // Delete Confirmation Popup - dummy
    this.delete_confirmation_title = '[data-testid="create-catalog-melaka-promotion__settings__toggle__show-sku__label"]'
    this.delete_confirmation_catalog_name = '[data-testid="create-catalog-melaka-promotion__settings__toggle__show-sku__label"]'
    this.delete_confirmation_catalog_product = '[data-testid="create-catalog-melaka-promotion__settings__toggle__show-sku__label"]'
    this.delete_confirmation_ok = '[data-testid="create-catalog-melaka-promotion__settings__toggle__show-sku__label"]'
    this.delete_confirmation_cancel = '[data-testid="create-catalog-melaka-promotion__settings__toggle__show-sku__label"]'
    
    // Save Confirmation Popup - dummy
    this.save_confirmation_title = '[data-testid="create-catalog-melaka-promotion__settings__toggle__show-sku__label"]'
    this.save_confirmation_description = '[data-testid="create-catalog-melaka-promotion__settings__toggle__show-sku__label"]'
    this.save_confirmation_ok = '[data-testid="create-catalog-melaka-promotion__settings__toggle__show-sku__label"]'
    this.save_confirmation_cancel = '[data-testid="create-catalog-melaka-promotion__settings__toggle__show-sku__label"]'

    // collection katalok di popup pilih prodak ketika create
    this.collection_name_popup_add_product = '[data-testid="create-catalog-melaka-promotion__text__collection-name"]'
    this.add_product_button_create_catalog = '[data-testid="create-catalog-melaka-promotion__button__add-product"]'
    this.back_button_popup_add_product = '[data-testid="create-catalog-melaka-promotion__button__choose-sku-popup-back"]'
    this.checkbox_collection = '[data-testid="create-catalog-melaka-promotion__checkbox__choose-all-collections"]'
    this.total_product_in_collection = '[data-testid="create-catalog-melaka-promotion__collection-text__total-variant"]'
    
    // product list after add from popup
    this.lihat_detail_prodct = '[data-testid="create-catalog-melaka-promotion__collection-button__expand"]'
    this.name_product_choose_varian = '[data-testid="create-catalog-melaka-promotion__text__collection-product-variant-name"]'
    this.name_product_choose_non_varian = '[data-testid="create-catalog-melaka-promotion__text__collection-product-name"]'
    
    // togel munculin stok yang hanya >0
    this.toggle_stock_not_zero = '[data-testid="create-catalog-melaka-promotion__settings__toggle__hide-empty-stock"]'
    this.create_catalog_melaka_romotion__checkbox__collection_card = '[data-testid="create-catalog-melaka-promotion__checkbox__collection-card"]';
    this.delete_list_produduct_create_catalog_page = '[data-testid="create-catalog-melaka-promotion__button__bulk-delete-sku-pro"]'
    this.confirm_delete_product_from_list = '[data-testid="__bulk-delete__save-button"]'
    this.empty_page_product_list = '[data-testid="create-catalog-melaka-promotion__text__empty-items-title"]'
}

async deleteProductFromListSkuProductListSection(){
    await this.page.click(this.create_catalog_melaka_romotion__checkbox__collection_card);
    await this.page.click(this.delete_list_produduct_create_catalog_page);
    await this.page.click(this.confirm_delete_product_from_list);

    var empty_page_product_list = await this.page.textContent(this.empty_page_product_list);
    console.log('status di detail  list sku  = ' + empty_page_product_list)
    expect(empty_page_product_list).toEqual('Belum ada SKU terpilih');
    
}

async chooseStockAvailableTogleOn(){
    await this.page.click(this.stock_toggle);
}
async chooseStockNotZeroTogleOn(){
    await this.page.click(this.toggle_stock_not_zero);
}
async chooseViewSkuTogleOn(){
    await this.page.click(this.sku_toggle);
}

async checkCollectionCreateInAddProductPopup(collection_edit){
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.add_product_button_create_catalog);
    await this.page.waitForTimeout(1000); 
    await this.page.fill(this.promotion_melaka_catalog_choose_sku_popup_search_field, collection_edit.names)
    await this.page.waitForTimeout(1000); 
    await expect(this.page.locator(this.collection_name_popup_add_product).nth(0)).toHaveText(collection_edit.names);
    await this.page.click(this.back_button_popup_add_product);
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
    await this.page.waitForSelector(this.promotion_melaka_catalog_choose_product_sku_button,{timeout:10000});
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
    console.log("==========================================")
    console.log("Step: Clicking Save Catalog Button")
    console.log("==========================================")
    
    await this.page.locator(this.promotion_melaka_catalog_save_catalog_button).first().waitFor();
    await this.page.click(this.promotion_melaka_catalog_save_catalog_button);
    await this.page.waitForTimeout(2000);
}

async clickSaveCatalogOnConfirmationPopup() {
    console.log("==========================================")
    console.log("Step: clickSaveCatalogOnConfirmationPopup")
    console.log("==========================================")
    //popup akan muncul jika case edit catalog
    
    const popupVisible = await this.page.locator(this.save_catalog_confirmation_popup).isVisible();

    if (popupVisible) {
        console.log("Popup muncul, klik Save di popup");
        await this.page.locator(this.save_catalog_button_in_popup).click();
    } else {
        throw new Error("Popup tidak muncul setelah klik Save Catalog");
    }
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

async chooseCatalogType(catalog_data) {
    if (catalog_data.catalog_type === 'B2B'){
        await this.page.click(this.create_catalog_choose_b2b_type);
    } else{
        await this.page.click(this.create_catalog_choose_b2c_type);
    }
}

async verifyCatalogTypeLabelOnCard(catalog_data) {
    await this.page.waitForTimeout(1000);
    await expect(this.page.locator(this.create_catalog_type_label+">> nth=0")).toHaveText(catalog_data.catalog_type);
    console.log('Catalog type = '+ catalog_data.catalog_type)
}

async openNewCatalogByCopyLink() {
    await this.page.click(this.copy_link_catalog_button + ">> nth=0");
    await this.page.waitForTimeout(2000);
    const copiedCatalogLink = await this.page.evaluate(async () => {
        return await navigator.clipboard.readText();
    });
    console.log('Link catalog yang disalin:', copiedCatalogLink);
    
    await this.page.goto(copiedCatalogLink);
    await this.page.waitForTimeout(3000);
}

async inputCatalogName(catalog_name) {
    await this.page.waitForTimeout(2000);
    await this.page.fill(this.promotion_melaka_catalog_name_field, catalog_name)
}

async addProductFromChooseMasterSKUPopup(...products) {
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
        await this.page.click(this.promotion_melaka_catalog_choose_sku_popup_all_checkbox);
    }
}


async searchProductFromChooseMasterSKUPopup(...products) {
    // Assert title popup
    await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text).first().waitFor();
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_title)).toHaveText('Pilih SKU Produk');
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
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_title)).toHaveText('Pilih SKU Produk');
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
        // products[x].product_price = await this.page.textContent(this.promotion_melaka_catalog_sku_product_list_variant_price_text+">> nth="+x);
    }
}

async assertSkuSelected(total_sku) {
    await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_counter)).toHaveText(total_sku);
}
async chooseProductNonVarianinPopupAddProduct(product){
    await this.page.waitForTimeout(2000); 
    await this.page.fill(this.promotion_melaka_catalog_choose_sku_popup_search_field, product.product_name)
    await this.page.waitForTimeout(3000); 
    await this.page.click(this.promotion_melaka_catalog_choose_sku_popup_product_checkbox);
}
async chooseProductWithVarianinPopupAddProduct(product){
    await this.page.waitForTimeout(1000); 
    await this.page.fill(this.promotion_melaka_catalog_choose_sku_popup_search_field, product.product_parent)
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.promotion_melaka_catalog_choose_sku_popup_product_checkbox);
}
async chooseCollectioninPopupAddProduct(product, collection_data){
    await this.page.waitForTimeout(1000); 
    await this.page.fill(this.promotion_melaka_catalog_choose_sku_popup_search_field, product.collection)
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.checkbox_collection);

    //get data total prodak dalam varian
    var totalProductCollection = await this.page.textContent(this.total_product_in_collection+">> nth=1");
    collection_data.totalProductCollection1 = totalProductCollection;
    console.log(totalProductCollection);
}
async verifyProductList(product,collection_data){
    await expect(this.page.locator(this.collection_name_popup_add_product).nth(0)).toHaveText(product.collection);
    await expect(this.page.locator(this.collection_name_popup_add_product).nth(1)).toHaveText('Lainnya');

    var totalProductCollectionList = await this.page.textContent(this.total_product_in_collection+">> nth=0");
    console.log(totalProductCollectionList);
    var totalProductlainnyaList = await this.page.textContent(this.total_product_in_collection+">> nth=1");
    console.log(totalProductlainnyaList);

    await expect(totalProductCollectionList).toEqual(collection_data.totalProductCollection1);
    await expect(totalProductlainnyaList).toEqual('4 Variasi Produk');

    await this.page.locator(this.lihat_detail_prodct).nth(1).click();
    await this.page.waitForTimeout(500); 

    var Name_product_choose_varian = await this.page.textContent(this.name_product_choose_varian);
    console.log(Name_product_choose_varian);
    let trimmedString = Name_product_choose_varian.trim();

    var Name_product_choose_non_varian = await this.page.textContent(this.name_product_choose_non_varian);
    console.log(Name_product_choose_non_varian);

    await expect(trimmedString).toEqual(product.product_parent);
    await expect(Name_product_choose_non_varian).toEqual(product.product_name);
    //await expect(Name_product_choose_non_varian).toEqual(product.product_name+' - '+product.product_name);


    await this.page.locator(this.lihat_detail_prodct).nth(0).click();
    await this.page.waitForTimeout(500); 

    await this.page.locator(this.lihat_detail_prodct).nth(2).click();
    await this.page.waitForTimeout(500); 




}
async getProductNameInList() {
    let product_names_list = [];
    await this.page.click(this.lihat_detail_prodct);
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
    await this.page.waitForTimeout(2000);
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

async validatePaymentOptionDisabled(){
    await this.page.waitForSelector(this.payment_section);
    await expect(this.page.locator(this.payment_section)).toHaveText('Metode Pembayaran Order');
}

async selectShipmentOption(option){
    await this.page.waitForSelector(this.shipment_section);
    await expect(this.page.locator(this.shipment_section)).toHaveText('Metode Pengiriman Order');
    await expect(this.page.locator(this.online_shipment_radio_button)).toBeEnabled();
    await expect(this.page.locator(this.custom_shipment_radio_button)).toBeEnabled();
    await expect(this.page.locator(this.online_shipment_radio_label)).toHaveText('Pengiriman Online (Tracking Otomatis)');
    await expect(this.page.locator(this.custom_shipment_radio_label)).toHaveText('Pengiriman Khusus');
    switch (option) {
        case ('Online'):
            await this.page.locator(this.online_shipment_radio_button).click();
            console.log("ONLINE")
            break;
        case ('Custom'):
            await this.page.locator(this.custom_shipment_radio_button).click();
            break;
        default:
            throw Error('Please input : Online or Custom');
    }
}

async selectManualShipmentOptions(options) {
    await expect(this.page.locator(this.manual_shipment_checkbox_label)).toHaveText('Dengan Pengiriman');
    await expect(this.page.locator(this.no_shipment_checkbox_label)).toHaveText('Diterima Di Tempat');
    for (const option of options) {
        switch (option) {
            case 'Manual Shipment':
                await this.page.locator(this.manual_shipment_checkbox).check();
                break;
            case 'No Shipment':
                await this.page.locator(this.no_shipment_checkbox).check();
                break;
            default:
                throw Error('Please input : Manual Shipment or No Shipment');
        }
    }
}

async inputShippingFee(fee){
    const hint = 'Ongkos kirim bersifat fixed atau tetap untuk pengiriman seluruh Indonesia.'
    await this.page.waitForSelector(this.manual_shipment_fee);
    await expect(this.page.locator(this.manual_shipment_fee_hint)).toHaveText(hint);
    await this.page.locator(this.manual_shipment_fee).fill(fee);
}

async inputShippingNotes(notes){
    await this.page.waitForSelector(this.manual_shipment_notes);
    await this.page.locator(this.manual_shipment_notes).fill(notes);
}

async selectOnlinePayment(){
    const desc = 'Pembayaran Online (Verifikasi Otomatis) tidak bisa digunakan untuk Pengiriman Khusus.'
    await this.page.waitForSelector(this.payment_section);
    await expect(this.page.locator(this.payment_section)).toHaveText('Metode Pembayaran Order');
    await expect(this.page.getByLabel('Pembayaran Online (Verifikasi Otomatis)')).toBeVisible();
    await expect(this.page.getByText('Pembayaran Manual tidak bisa digunakan untuk Pengiriman Online (Tracking Otomatis)')).toBeVisible();
    await expect(this.page.getByLabel('Pembayaran Online (Verifikasi Otomatis)')).toBeEnabled();
    await expect(this.page.getByLabel('Pembayaran Manual')).toBeDisabled();
    // selecting online payment
    await this.page.getByLabel('Pembayaran Online (Verifikasi Otomatis)').check();
    console.log("ONLINE PAYMENT")
}

async selectManualPayment(){
    await expect(this.page.locator(this.payment_section)).toHaveText('Metode Pembayaran Order');
    await expect(this.page.getByLabel('Pembayaran Manual')).toBeVisible();
    await expect(this.page.getByText('Pembayaran Online (Verifikasi Otomatis) tidak bisa digunakan untuk Pengiriman Khusus.')).toBeVisible();
    await expect(this.page.getByLabel('Pembayaran Online (Verifikasi Otomatis)')).toBeDisabled();
    await expect(this.page.getByLabel('Pembayaran Manual')).toBeEnabled();
    // selecting online payment
    await this.page.getByLabel('Pembayaran Manual').check();
}

async uncheckAllManualPayment(){
    await this.page.getByLabel('Tunai').uncheck();
    await this.page.getByLabel('Bank Transfer').uncheck();
    await this.page.getByLabel('Pembayaran Tempo').uncheck();
}

async selectManualPaymentOptions(options) {
    await expect(this.page.getByText('Pilih salah satu metode pembayaran:')).toBeVisible();
    await expect(this.page.getByLabel('Tunai')).toBeVisible();
    await expect(this.page.getByLabel('Bank Transfer')).toBeVisible();
    await expect(this.page.getByLabel('Pembayaran Tempo')).toBeVisible();
    await this.uncheckAllManualPayment();
    for (const option of options) {
        switch (option) {
            case 'Tunai':
                await this.page.getByLabel('Tunai').check();
                break;
            case 'Bank Transfer':
                await this.page.getByLabel('Bank Transfer').check();
                break;
            case 'Pembayaran Tempo':
                await this.page.getByLabel('Pembayaran Tempo').check();
                break;
            default:
                throw Error('Please input : Tunai, Bank Transfer or Pembayaran Tempo');
        }
    }
}

async validateBankTransferIsUnavailable(){
    const hint = 'Kamu belum memiliki akun bank, hubungkan akun bank di menu Saldo Saya untuk mendapatkan layanan pembayaran secara manual.'
    await expect(this.page.getByLabel('Bank Transfer')).toBeDisabled();
    await expect(this.page.getByText(hint)).toBeVisible();
    await expect(this.page.getByText('Hubungkan Akun Bank Sekarang')).toBeVisible();
}

async clickHubungkanAkunBankSekarang(){
    await this.page.getByText('Hubungkan Akun Bank Sekarang').click();
    await this.page.waitForTimeout(2000);
}

async selectPackageHandoverOption(option){
    await this.page.waitForSelector(this.pickup_radio_button);
    await expect(this.page.locator(this.pickup_radio_button)).toBeEnabled();
    await expect(this.page.locator(this.dropoff_radio_button)).toBeEnabled();
    await expect(this.page.locator(this.pickup_label)).toHaveText('Pick Up');
    await expect(this.page.locator(this.dropoff_label)).toHaveText('Drop Off');
    await expect(this.page.getByText('Kurir dari jasa pengiriman akan menjemput pesanan yang mau kamu kirim.')).toBeVisible();
    await expect(this.page.getByText('Kamu perlu untuk mengantar pesanan yang mau dikirim ke lokasi drop off jasa pengiriman.')).toBeVisible();
    await expect(this.page.locator(this.dropoff_label)).toHaveText('Drop Off');
    switch (option) {
        case ('Pickup'):
            await this.page.locator(this.pickup_radio_button).click();
            break;
        case ('Drop-off'):
            await this.page.locator(this.dropoff_radio_button).click();
            break;
        default:
            throw Error('Please input : Pickup or Drop-off');
    }
}

async checkShippingProvider(shipping_provider){
    const total = shipping_provider.length;

    for (const option of shipping_provider) {
        await this.page.getByRole('option', { name: option }).getByRole('checkbox').check();
    }
    await expect(this.page.locator(this.shipping_provider_dropdown)).toHaveAttribute('value',`${total} jasa pengiriman terpilih`)
}

async selectShippingProviderOption(shipping_provider){
    await this.page.waitForSelector(this.shipping_provider_dropdown)
    await this.page.click(this.shipping_provider_dropdown);

    if (shipping_provider === 'Pilih Semua'){
        await this.page.getByLabel('Pilih Semua').check();
        await expect(this.page.locator(this.shipping_provider_dropdown)).toHaveAttribute('value','17 jasa pengiriman terpilih');
    } else {
        await this.checkShippingProvider(shipping_provider);
    }
}

async validateDefaultToggleSetting(){
    await this.page.waitForSelector(this.exclusive_label,{timeout:10000});
    await expect(this.page.locator(this.exclusive_label)).toHaveText("Katalog Ekslusif")
    await expect(this.page.locator(this.stock_label)).toHaveText("Stok")
    await expect(this.page.locator(this.sku_label)).toHaveText("Kode SKU")
    await expect(this.page.locator(this.exclusive_toggle_desc)).toHaveText("Batasi katalog dengan kode akses")
    await expect(this.page.locator(this.stock_toggle_desc)).toHaveText("Tampilkan stok tersedia untuk tiap produk dikatalog")
    await expect(this.page.locator(this.sku_toggle_desc)).toHaveText("Tampilkan kode SKU untuk tiap produk dikatalog")
    // Defect https://hypefast-it.atlassian.net/browse/SANS-335
    await expect(this.page.locator(this.exclusive_toggle)).toHaveAttribute('aria-checked','false')
    await expect(this.page.locator(this.stock_toggle)).toHaveAttribute('aria-checked','false')
    await expect(this.page.locator(this.sku_toggle)).toHaveAttribute('aria-checked','false')
}

async validateChangeAndReloadCreateCatalog(){
    await this.page.reload();
}

async setSKUIdToggle(status){
    let toggle = await this.page.locator(this.sku_toggle).getAttribute('aria-checked', {timeout:10000});
    let click = (status === 'active' && toggle === 'false') ? true : false;
    if (click) {
        await this.clickSkuToggle();
    }
}

async setStockToggle(status){
    let toggle = await this.page.locator(this.stock_toggle).getAttribute('aria-checked', {timeout:10000});
    let click = (status === 'active' && toggle === 'false') ? true : false;
    if (click) {
        await this.clickStockToggle();
    }
}

async setProtectedCatalogToggle(status){
    let toggle = await this.page.locator(this.exclusive_toggle).getAttribute('aria-checked', {timeout:10000});
    let click = (status === 'active' && toggle === 'false') ? true : false;
    if (click) {
        await this.clickExclusiveToggle();
    }
}

async inputAccessCode(access_code){
    await this.page.waitForSelector(this.exclusive_input_access_code,{timeout:10000});
    await this.page.fill(this.exclusive_input_access_code, access_code);
}

async clickExclusiveToggle(){
    await this.page.waitForSelector(this.exclusive_toggle,{timeout:10000});
    await this.page.click(this.exclusive_toggle)
}

async clickSkuToggle(){
    await this.page.waitForSelector(this.sku_toggle,{timeout:10000});
    await this.page.click(this.sku_toggle)
}

async clickStockToggle(){
    await this.page.waitForSelector(this.stock_toggle,{timeout:10000});
    await this.page.click(this.stock_toggle)
}

async fillAccessCode(input){
    await this.page.waitForSelector(this.exclusive_input_password,{timeout:10000});
    await expect(this.page.locator(this.exclusive_input_password)).isVisible();
    await this.page.fill(this.exclusive_input_password, input)
}

async validateEnabledExclusiveToggle(){
    await this.page.waitForSelector(this.exclusive_toggle,{timeout:10000});
    await expect(this.page.locator(this.exclusive_toggle)).toBeEnabled();
}

async validateEnabledStockToggle(){
    await this.page.waitForSelector(this.stock_toggle,{timeout:10000});
    await expect(this.page.locator(this.stock_toggle)).toBeEnabled();
}

async validateEnabledSkuToggle(){
    await this.page.waitForSelector(this.sku_toggle,{timeout:10000});
    await expect(this.page.locator(this.sku_toggle)).toBeEnabled();
}

async validateEditCatalogPage(){
    // breadcrumb
    await expect(this.page.locator(this.promotion_melaka_catalog_breadcrumbs).nth(0)).toHaveText('Promosi Katalog Melaka');
    await expect(this.page.locator(this.promotion_melaka_catalog_breadcrumbs).nth(1)).toHaveText('Buat Katalog Promosi Baru ');
    await expect(this.page.getByText('Edit Katalog')).toBeVisible();
}

async validateSimpanButtonIs(simpan_button_status){
    switch(simpan_button_status){
        case 'Disabled':
            await expect(this.page.locator(this.promotion_melaka_catalog_save_catalog_button)).toBeDisabled()
            console.log('simpan button disabled');
            break;
        case 'Enabled':
            await expect(this.page.locator(this.promotion_melaka_catalog_save_catalog_button)).toBeEnabled()
            console.log('simpan button enabled');
            break
        default:
            await expect(this.page.locator(this.promotion_melaka_catalog_save_catalog_button)).toBeDisabled()
            console.log('simpan button disabled - default mode');
            break;
    }
}

async validateKembaliEnabled(){
    await expect(this.page.locator(this.promotion_melaka_catalog_back_button)).toBeEnabled();
    console.log('kembali button enabled');
}

async validateDataPrefill(catalog, status){
    const get_catalog_name_value = await this.page.inputValue(this.promotion_melaka_catalog_name_field);
    await expect(get_catalog_name_value).toBe(catalog.name);
    switch(status){
        case 'Enabled':
            await expect(this.page.locator(this.promotion_melaka_catalog_name_field)).toBeEnabled();
            break;
        case 'Disabled':
            await expect(this.page.locator(this.promotion_melaka_catalog_name_field)).toBeDisabled();
            break;
        default:
            await expect(this.page.locator(this.promotion_melaka_catalog_name_field)).toBeEnabled();
            break;   
    }
}

async validateAllToggleDisabled(){
    await expect(this.page.locator(this.stock_toggle)).toBeDisabled();
    await expect(this.page.locator(this.exclusive_toggle)).toBeDisabled();
}

async goToMelakaPromotionPageByBreadcrumb() {
    // Click back button
    await this.page.click(this.promotion_melaka_catalog_breadcrumbs + ">>nth=0")
}

async clickChooseAllProduct(){
    // Assert title popup
    await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text).first().waitFor();
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_title)).toHaveText('Pilih Master SKU');
    await this.page.click(this.promotion_melaka_catalog_choose_sku_popup_all_checkbox);
}

async validateErrorNameExist(){
    const snackbar_message = 'Gagal buat katalog, harap tunggu beberapa saat atau batalkan buat katalog.'
    await expect(this.page.getByText(snackbar_message)).toBeVisible();
    await expect(this.page.locator(this.name_already_exist_error_message)).toBeVisible();
    await expect(this.page.locator(this.name_already_exist_error_message)).toHaveText('Nama katalog sudah digunakan sebelumnya.');
}

async undoChooseAllProduct(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_sku_product_list_add_sku_product_button, {timeout: 1000})
    await this.page.click(this.promotion_melaka_catalog_sku_product_list_add_sku_product_button)
    // Assert title popup
    await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text).first().waitFor();
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_title)).toHaveText('Pilih Master SKU');
    for(let i = 0; i<2; i++){
        await this.page.click(this.promotion_melaka_catalog_choose_sku_popup_all_checkbox);
    }
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_save_button)).toBeDisabled()
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_close_button)).toBeEnabled()
    await this.page.click(this.promotion_melaka_catalog_choose_sku_popup_close_button);
}

async getSpesificProductList(sku){

    let product_sku_list = await this.getProductSkuInList();
    // verify products
    for (let x = 0; x < product_sku_list.length; x++)  {
        let index_sku = product_sku_list.indexOf(sku);
        return index_sku
    }
}

async deleteProductList(sku) {
    // get product sku in list
    let index = await this.getSpesificProductList(sku)
    if(index != -1){
        await this.page.click(this.promotion_melaka_catalog_sku_product_list_delete_sku_product_button + `>> nth=${index}`);
        console.log(`Product with Kode Sku ${sku} found and will removed`);
    }
}

async validateDeleteConfirmationPopup(del){
    await expect(this.page.locator(this.delete_confirmation_title)).toHaveText('Yakin hapus produk dari katalog?');
    await expect(this.page.locator(this.delete_confirmation_catalog_name)).toHaveText('Mid Year Promo 2023');
    await expect(this.page.locator(this.delete_confirmation_catalog_product)).toHaveText(`${del} produk`);
}

async confirmDeleteProduct(){
    await this.page.click(this.delete_confirmation_ok)
}

async cancelDeleteProduct(){
    await this.page.click(this.delete_confirmation_cancel)
}

async validateSaveConfirmationPopup(del){
    await expect(this.page.locator(this.save_confirmation_title)).toHaveText('Sudah yakin untuk menyimpan perubahan?');
    await expect(this.page.locator(this.save_confirmation_description)).toHaveText('Perubahan pengaturan yang baru akan menghapus pengaturan lama sepenuhnya, apa kamu sudah yakin? Harap diingat bahwa aksi ini tidak dapat dibatalkan.');
}

async confirmSaveProduct(){
    await this.page.click(this.save_confirmation_ok)
}

async cancelSaveProduct(){
    await this.page.click(this.save_confirmation_cancel)
}

async validateProductIsDeleted(sku) {
    // get product sku in list
    let index = await this.getSpesificProductList(sku)
    if(index == -1){
        console.log(`Product with Kode Sku ${sku} already removed / not found`);
    }
}

async validateProductOnList(sku) {
    // get product sku in list
    let index = await this.getSpesificProductList(sku)
    if(index != -1){
        await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_variant_sku_text).nth(index)).toHaveText(sku);
    }
}

async addProductbySKU(...products){
    await this.page.waitForSelector(this.promotion_melaka_catalog_sku_product_list_add_sku_product_button, {timeout: 1000})
    await this.page.click(this.promotion_melaka_catalog_sku_product_list_add_sku_product_button)
    // Assert title popup
    await this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text).first().waitFor();
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_title)).toHaveText('Pilih Master SKU');
    // search spesific product
    for (let x = 0; x < products.length; x++)  {
        try {
            await this.page.fill(this.promotion_melaka_catalog_choose_sku_popup_search_field, products[x].kode_sku)
            await this.page.waitForTimeout(4000);
            await this.page.waitForSelector(`//*[contains(text(),"${products[x].product_name}")]`, {timeout:20000});
            await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text)).toHaveText(products[x].product_name);
            await this.page.click(this.promotion_melaka_catalog_choose_sku_popup_product_checkbox)
            await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_checkbox)).toBeChecked();
        } catch (error) {
            console.log('Need to wait until spesific search result is showing')
            await this.page.waitForTimeout(4000);
            await expect(this.page.locator(this.promotion_melaka_catalog_choose_sku_popup_product_name_text)).toHaveText(products[x].product_name);
        }
    }
    await this.page.click(this.promotion_melaka_catalog_choose_sku_popup_save_button)
}

async clickCheckboxEditOrDuplicate(){
    await this.page.getByLabel('select catalog item').nth(0).check();
}

async validateMultiaction(){
    await expect(this.page.getByText('Pilih Semua')).toBeVisible();
    await expect(this.page.getByText('Reset Item Selection')).toBeVisible();
    await expect(this.page.getByText('bulk delete')).toBeVisible();
}

async validateMultiactionHidden(){
    await expect(this.page.getByText('Pilih Semua')).not.toBeVisible();
    await expect(this.page.getByText('Reset Item Selection')).not.toBeVisible();
    await expect(this.page.getByText('bulk delete')).not.toBeVisible();
}

async validateChosenProduct(chosen_check,all_sku){
    await expect(this.page.getByText(`${chosen_check}/${all_sku} produk terpilih`)).toHaveText(`${chosen_check}/${all_sku} produk terpilih`);
}

async clickPilihSemuaMultiaction(){
    await this.page.getByText('Pilih Semua').click({timeout: 10000});
    console.log('Already Chosen All Product');
}

async clickResetMultiaction(){
    await this.page.getByText('Reset Item Selection').click({timeout: 10000}); 
    console.log('Already Reset Product by multiaction');
}

async clickDeleteMultiaction(){
    await this.page.getByText('bulk delete').click({timeout: 10000});
    console.log('Already Deleted Product by multiaction');
}

async validateProductSKUEmpty(){
    await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_empty_product_state)).toHaveText('Belum ada SKU terpilih');
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_product_sku_button)).toBeEnabled();
    await expect(this.page.locator(this.promotion_melaka_catalog_save_catalog_button)).toBeDisabled();
}

async deleteCatalog(catalog_data){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP deleteCatalog-----");
    console.log("=========================================");
    
    await this.page.waitForTimeout(1000);
    
    // Find specific catalog by name
    const catalog_cards = await this.page.$$(this.catalog_name_on_card);
    let catalog_index = -1;
    
    for (let i = 0; i < catalog_cards.length; i++) {
        const catalog_name = await catalog_cards[i].textContent();
        if (catalog_name.trim() === catalog_data.catalog_name) {
            catalog_index = i;
            console.log(`Found catalog "${catalog_data.catalog_name}" at index ${catalog_index}`);
            break;
        }
    }
    
    if (catalog_index === -1) {
        throw new Error(`Catalog "${catalog_data.catalog_name}" not found in the list`);
    }
    
    // Click see more button for specific catalog
    await this.page.waitForSelector(this.see_more_button_catalog_card, { state: 'visible', timeout: 5000 });
    await this.page.locator(this.see_more_button_catalog_card).nth(catalog_index).click();
    console.log("Clicked See More button");
    
    // Click delete button
    await this.page.waitForSelector(this.delete_button_catalog_card, { state: 'visible', timeout: 3000 });
    await this.page.click(this.delete_button_catalog_card);
    console.log("Clicked Delete button");
    
    // Wait for deletion to complete and verify catalog removed
    await this.page.waitForTimeout(2000);
    
    // Verify catalog is deleted by checking it's no longer in the list
    const updated_catalog_cards = await this.page.$$(this.catalog_name_on_card);
    let catalog_still_exists = false;
    
    for (const card of updated_catalog_cards) {
        const catalog_name = await card.textContent();
        if (catalog_name.trim() === catalog_data.catalog_name) {
            catalog_still_exists = true;
            break;
        }
    }
    
    if (catalog_still_exists) {
        throw new Error(`Failed to delete catalog "${catalog_data.catalog_name}" - still exists in the list`);
    }
    
    console.log(`✓ Catalog "${catalog_data.catalog_name}" successfully deleted`);
}

async clickSeeMoreButtonCatalogCard(catalog_url) {
    console.log("==========================================")
    console.log("Step: Clicking See More Button on Catalog Card")
    console.log("==========================================")

    const catalogName = catalog_url.name;  // nama katalog yang dicari

    // Get semua catalog card
    const cards = this.page.locator(this.catalog_card);
    const count = await cards.count();

    for (let i = 0; i < count; i++) {
        const card = cards.nth(i);
        const name = await card.locator(this.catalog_name_on_card).innerText();

        // Jika nama catalog sesuai, klik tombol see more
        if (name == catalogName) {
            await card.locator(this.see_more_button_catalog_card).click();
            console.log(`Clicked See More for catalog: ${catalogName}`);
            return;
        }
    }
    throw new Error(`Catalog with name "${catalogName}" not found`);
}


}
module.exports = {MelakaCatalogPromotionCreatePage};
