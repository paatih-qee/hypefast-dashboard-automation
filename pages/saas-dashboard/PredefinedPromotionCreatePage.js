const { expect } = require("@playwright/test");
const dateFormater = require('../../helper/dateFormater');

class PredefinedPromotionCreatePage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Predefined Promotion list
    this.predefined_promotion_create_title_page = '[data-testid="melaka-promo__text__page-title"]';
    this.predefined_promotion_create_promotion_name_label = '[data-testid="melaka-promo__text__promotion-name-title"]';
    this.predefined_promotion_create_promotion_name_field = '[data-testid="melaka-promo__field__promotion-name"]';
    this.predefined_promotion_create_promotion_location_label = '[data-testid="melaka-promo__text__promotion-location-title"]';
    this.predefined_promotion_create_promotion_location_dropdown_field = '[data-testid="melaka-promo__field__promotion-location__selected-value"]';
    this.predefined_promotion_create_promotion_location_dropdown_search_field = '[data-testid="melaka-promo__field__promotion-location__search-input"]';
    this.predefined_promotion_create_promotion_location_dropdown_list = '//div[@class="flex justify-between py-3"]//following-sibling::span';
    this.predefined_promotion_create_promotion_location_additional_info_promotion = '[data-testid="melaka-promo__text__promotion-location-title"] ~ span';
    this.predefined_promotion_create_promotion_rule_label = '[data-testid="melaka-promo__text__promotion-rule-title"]';
    this.predefined_promotion_create_promotion_rule_dropdown_field = '[data-testid="melaka-promo__field__promotion-rule"]';
    this.predefined_promotion_create_promotion_rule_list_minimum_order_quantity = '[data-testid="melaka-promo__option__minimum-order-quantity"]';
    this.predefined_promotion_create_promotion_rule_list_minimum_order_value = '[data-testid="melaka-promo__option__minimum-order-sales-amount"]';
    this.predefined_promotion_create_promotion_rule_list_spesific_product = '[data-testid="melaka-promo__option__minimum-product-order-quantity"]';
    this.predefined_promotion_create_promotion_rule_list_spesific_payment_method = '[data-testid="melaka-promo__option__payment-method"]';
    // Discount method
    this.predefined_promotion_create_discount_method_title = '//span[@class="title-small text-he"]';
    this.predefined_promotion_create_discount_method_percentage_radio_button = '[data-testid="melaka-promo__radio__promo-reward-type__percentage"]';
    this.predefined_promotion_create_discount_method_fixed_amount_radio_button = '[data-testid="melaka-promo__radio__promo-reward-type__fixed-amount"]';
    // Percentage discount method
    this.predefined_promotion_create_percentage_field = '[data-testid="melaka-promo__input__percentage-discount"]';
    this.predefined_promotion_create_percentage_field_error = '[data-testid="melaka-promo__input__percentage-discount__error"]';
    // Fixed amount discount method
    this.predefined_promotion_create_fixed_amount_field = '[data-testid="melaka-promo__input__nominal-discount"]';
    this.predefined_promotion_create_fixed_amount_field_error = '[data-testid="melaka-promo__input__nominal-discount__error"]';
    // Minimum order quantity
    this.predefined_promotion_create_minimum_order_quanitity_field = '[data-testid="melaka-promo__input__min-order-qty"]';
    this.predefined_promotion_create_minimum_order_quanitity_field_error = '[data-testid="melaka-promo__input__min-order-qty__error"]';
    // Minimum order amount
    this.predefined_promotion_create_minimum_order_amount_field = '[data-testid="melaka-promo__input__min-order-amount"]';
    this.predefined_promotion_create_minimum_order_amount_field_error = '[data-testid="melaka-promo__input__min-order-amount__error"]';
    // Minimum order quantity
    this.predefined_promotion_create_minimum_order_quantity_field = '[data-testid="melaka-promo__input__min-order-qty"]';
    this.predefined_promotion_create_minimum_order_quantity_field_error = '[data-testid="melaka-promo__input__min-order-qty__error"]';
    // Maximum discount amount
    this.predefined_promotion_create_maximum_discount_field = '[data-testid="melaka-promo__input__max-discount"]';
    this.predefined_promotion_create_maximum_discount_field_error = '[data-testid="melaka-promo__input__max-discount__error"]';
    // Add scheme discount button
    this.predefined_promotion_create_add_discount_scheme_button = '[data-testid="melaka-promo__button__add-discount-scheme"]';
    // Save and back button
    this.predefined_promotion_create_back_button = '[data-testid="melaka-promo__button__back-action"]';
    this.predefined_promotion_create_save_button = '[data-testid="melaka-promo__button__save-action"]';
    // snackbar
    this.predefined_promotion_success_create_promotion_snackbar = '[data-testid="melaka-promo__snackbar__create-promo-success"]';
    this.predefined_promotion_failed_create_promotion_snackbar = '[data-testid="melaka-promo__snackbar__create-promo-failure"]';
    // Choose product popup
    this.predefined_promotion_choose_product_button = '[data-testid="melaka-promo__button__select-product"]';
    this.predefined_promotion_edit_product_button = '[data-testid="melaka-promo__button__edit-selected-product"]';
    this.predefined_promotion_choose_product_popup_title = '[data-testid="melaka-promo__text__choose-sku-popup-title"]';
    this.predefined_promotion_choose_product_list_product_name = '[data-testid="melaka-promo__text__choose-sku-popup-product-name"]';
    this.predefined_promotion_choose_product_search_field = '[data-testid="melaka-promo__field__choose-sku-popup-search"]';
    this.predefined_promotion_choose_product_radio_button = '[data-testid="melaka-promo__checkbox__choose-sku-popup-product-radio"]';
    this.predefined_promotion_choose_product_choose_and_save_button = '[data-testid="create-catalog-melaka-promotion__button__choose-sku-popup-save"]';
    // Product discount selected
    this.predefined_promotion_product_discount_selected_name = '[data-testid="melaka-promo__text__product-name"]';
    this.predefined_promotion_product_purchased_buy_n_get_1_radio_button = '[data-testid="melaka-promo__radio__product-buy-n-get-m"]';
    this.predefined_promotion_product_purchased_free_bundling_radio_button = '[data-testid="melaka-promo__radio__product-bundling"]';
    this.predefined_promotion_product_purchased_percentage = '[data-testid="melaka-promo__radio__product-discount"]';
    this.predefined_promotion_product_purchased_percentage_field = '[data-testid="melaka-promo__input__product-discount"]';
    this.predefined_promotion_product_purchased_percentage_field__error = '[data-testid="melaka-promo__input__product-discount__error"]';
    this.predefined_promotion_choose_product_bundling_button = '[data-testid="melaka-promo__button__select-product-bundling"]';
    this.predefined_promotion_choose_product_list_product_bundling_name = '[data-testid="melaka-promo__text__product-name-bundling"]';
    this.predefined_promotion_minimum_quantity_order_field = '[data-testid="melaka-promo__field__minimum-product-quantity"]';
    this.predefined_promotion_minimum_quantity_order_field__error = '[data-testid="melaka-promo__field__minimum-product-quantity__error"]';
    this.predefined_promotion_product_purchased_product_name_reward = '[data-testid="melaka-promo__text__product-name-reward"]';
    // Selected payment
    this.predefined_promotion_selected_payment_cash = '[data-testid="melaka-promo__checkbox__payment-cash"]';
    this.predefined_promotion_selected_payment_transfer_bank = '[data-testid="melaka-promo__checkbox__payment-transfer"]';
    this.predefined_promotion_selected_payment_invoice = '[data-testid="melaka-promo__checkbox__payment-invoice"]';
}

async inputMelakaPromotionName(promotion_data) {
    // Input melaka promotion name
    await expect(this.page.locator(this.predefined_promotion_create_promotion_name_label), {timeout:20000}).toHaveText('Nama Promosi *');
    await this.page.waitForSelector(this.predefined_promotion_create_promotion_name_field,{timeout:10000});
    await this.page.fill(this.predefined_promotion_create_promotion_name_field, promotion_data.promotion_name);
}

async inputMelakaPromoLocation(...promo_location) {
    await expect(this.page.locator(this.predefined_promotion_create_promotion_location_label), {timeout:20000}).toHaveText('Lokasi Promosi *');
    // Click dropdown promo location
    await this.page.click(this.predefined_promotion_create_promotion_location_dropdown_field);
    for (let x = 0; x < promo_location.length; x++)  {
            // Input promotion location
            await this.page.waitForSelector(this.predefined_promotion_create_promotion_location_dropdown_search_field,{timeout:50000});
            await this.page.fill(this.predefined_promotion_create_promotion_location_dropdown_search_field, promo_location[x]);
            // Choose city on dropdown list
            await this.page.waitForSelector(`//span[contains(text(),"${promo_location[x]}")]`, {timeout:50000});
            await expect(this.page.locator(this.predefined_promotion_create_promotion_location_dropdown_list, {timeout:50000})).toHaveText(promo_location[x]);
            await this.page.click(this.predefined_promotion_create_promotion_location_dropdown_list);
    }
    await this.page.click(this.predefined_promotion_create_promotion_name_field);
}

async chooseMelakaPromotionRule(promotion_data) {
    await expect(this.page.locator(this.predefined_promotion_create_promotion_rule_label), {timeout:20000}).toHaveText('Aturan Promosi *');
    // Click dropdown promo rule
    await this.page.click(this.predefined_promotion_create_promotion_rule_dropdown_field, {timeout:20000});
    // Choose pomotion rule
    switch (promotion_data.promotion_rule) {
        case 'Jumlah Pembelian Barang Minimum':
            await this.page.click(this.predefined_promotion_create_promotion_rule_list_minimum_order_quantity, {timeout:20000});
            break;
        case 'Nominal Pembelian Minimum':
            await this.page.click(this.predefined_promotion_create_promotion_rule_list_minimum_order_value, {timeout:20000});
            break;
        case 'Pembelian Produk Khusus':
            await this.page.click(this.predefined_promotion_create_promotion_rule_list_spesific_product, {timeout:20000});
            break;
        case 'Promo Pembayaran':
            await this.page.click(this.predefined_promotion_create_promotion_rule_list_spesific_payment_method, {timeout:20000});
            break;
    }
}

async inputDiscountMethod(promotion_data, ...discount_method) {
    for (let x = 0; x < discount_method.length; x++)  {
        switch (discount_method[x].type) {
            case 'Percentage':
                // Choose percentage discount type radio button
                await this.page.click(this.predefined_promotion_create_discount_method_percentage_radio_button, {timeout:20000});
                // Input percentage field
                await this.page.fill(this.predefined_promotion_create_percentage_field+`>> nth=${x}`, discount_method[x].percentage, {timeout:50000});
                switch (promotion_data.promotion_rule) {
                    case 'Jumlah Pembelian Barang Minimum':
                        // Input total minimum order quantity
                        await this.page.fill(this.predefined_promotion_create_minimum_order_quanitity_field+`>> nth=${x}`, discount_method[x].minimum_quantity, {timeout:50000});
                        break;
                    case 'Nominal Pembelian Minimum':
                        // Input total minimum order amount
                        await this.page.fill(this.predefined_promotion_create_minimum_order_amount_field+`>> nth=${x}`, discount_method[x].minimum_purchase, {timeout:50000});
                        break;
                }
                // Input maximum discount amount
                await this.page.fill(this.predefined_promotion_create_maximum_discount_field+`>> nth=${x}`, discount_method[x].max_discount_amount, {timeout:50000});
                break;
    
            case 'Fixed Amount':
                // Choose fixed amount discount type radio button
                await this.page.click(this.predefined_promotion_create_discount_method_fixed_amount_radio_button, {timeout:20000});
                // Input fixed amount
                await this.page.fill(this.predefined_promotion_create_fixed_amount_field+`>> nth=${x}`, discount_method[x].fixed_amount, {timeout:50000});
                switch (promotion_data.promotion_rule) {
                    case 'Jumlah Pembelian Barang Minimum':
                        // Input total minimum order quantity
                        await this.page.fill(this.predefined_promotion_create_minimum_order_quanitity_field+`>> nth=${x}`, discount_method[x].minimum_quantity, {timeout:50000});
                        break;
                    case 'Nominal Pembelian Minimum':
                        // Input total minimum order amount
                        await this.page.fill(this.predefined_promotion_create_minimum_order_amount_field+`>> nth=${x}`, discount_method[x].minimum_purchase, {timeout:50000});
                        break;
                }
                break;
        }
        // Add discount scheme for multi tier
        if ( x < (discount_method.length - 1) ) {
            
            await this.page.click(this.predefined_promotion_create_add_discount_scheme_button);
        }
    }
}

async validateMinimumAndMaximumCharacterForPromotionName(promotion_data, discount_method, ...promo_location) {
    const min_value_name = 'A'
    const max_value_name_exceed = 'Promotion test lentgh character'
    const max_value_name_expected = 'Promotion test lentg'

    // Input all mandatory field data
    await this.inputMelakaPromotionName(promotion_data);
    await this.inputMelakaPromoLocation(...promo_location);
    await this.chooseMelakaPromotionRule(promotion_data)
    await this.inputDiscountMethod(promotion_data, discount_method);
    // Input empty promotion name field
    await this.page.fill(this.predefined_promotion_create_promotion_name_field, '');
    // Save button is disable when user input empty on promotion name field
    await expect(this.page.locator(this.predefined_promotion_create_save_button, {timeout:20000})).toBeDisabled();
    // Input minimum promotion name field
    await this.page.fill(this.predefined_promotion_create_promotion_name_field, min_value_name);
    // Save button is disable when user input minimum character on promotion name field
    await expect(this.page.locator(this.predefined_promotion_create_save_button, {timeout:20000})).toBeEnabled();
    // Input maximum name field
    await this.page.fill(this.predefined_promotion_create_promotion_name_field, max_value_name_exceed);
    const get_promotion_name_value = await this.page.inputValue(this.predefined_promotion_create_promotion_name_field);
    expect(get_promotion_name_value).toBe(max_value_name_expected);
}

async validateSaveButtonIsDisableWhenPromoLocationIsEmpty(promotion_data, discount_method) {
    // Input all mandatory field data except promo location
    await this.inputMelakaPromotionName(promotion_data);
    await this.chooseMelakaPromotionRule(promotion_data)
    await this.inputDiscountMethod(discount_method, promotion_data);
    // Validate save button will disable when the promotion location dropdown field is empty
    await expect(this.page.locator(this.predefined_promotion_create_save_button, {timeout:20000})).toBeDisabled();
}

async validateSaveButtonIsDisableWhenPromotionRuleIsEmpty(promotion_data, ...promo_location) {
    // Input all mandatory field data except promo location
    await this.inputMelakaPromotionName(promotion_data);
    await this.inputMelakaPromoLocation(...promo_location);
    // Validate save button will disable when the promotion rule dropdown field is empty
    await expect(this.page.locator(this.predefined_promotion_create_save_button, {timeout:20000})).toBeDisabled();
}

async validateSaveButtonIsDisableWhenOneOfFieldOnDiscountSchemeIsEmptyMinimumOrderQuantity(promotion_data, discount_method_1, discount_method_2,...promo_location) {
    // Input all mandatory field data
    await this.inputMelakaPromotionName(promotion_data);
    await this.inputMelakaPromoLocation(...promo_location);
    await this.chooseMelakaPromotionRule(promotion_data)
    // Choose percentage discount type radio button
    await this.inputDiscountMethod(promotion_data, discount_method_1);
    // Input empty for percentage field and validate save button is disable
    await this.page.fill(this.predefined_promotion_create_percentage_field, '', {timeout:50000});
    await expect(this.page.locator(this.predefined_promotion_create_save_button, {timeout:20000})).toBeDisabled();
    await this.page.fill(this.predefined_promotion_create_percentage_field, discount_method_1.percentage, {timeout:50000});
    // Input empty for minimum order value field and validate save button is disable
    await this.page.fill(this.predefined_promotion_create_minimum_order_amount_field, '', {timeout:50000});
    await expect(this.page.locator(this.predefined_promotion_create_save_button, {timeout:20000})).toBeDisabled();
    await this.page.fill(this.predefined_promotion_create_minimum_order_amount_field, discount_method_1.minimum_purchase, {timeout:50000});
    // Input empty for maximum discount field and validate save button is enable
    await expect(this.page.locator(this.predefined_promotion_create_save_button, {timeout:20000})).toBeEnabled();

    // Choose fixed amount discount type radio button
    await this.inputDiscountMethod(promotion_data, discount_method_2);
    // Input empty for fixed amount field and validate save button is disable
    await this.page.fill(this.predefined_promotion_create_fixed_amount_field, '', {timeout:50000});
    await expect(this.page.locator(this.predefined_promotion_create_save_button, {timeout:20000})).toBeDisabled();
    await this.page.fill(this.predefined_promotion_create_fixed_amount_field, discount_method_2.fixed_amount, {timeout:50000});
    // Input empty for minimum order value field and validate save button is disable
    await this.page.fill(this.predefined_promotion_create_minimum_order_amount_field, '', {timeout:50000});
    await expect(this.page.locator(this.predefined_promotion_create_save_button, {timeout:20000})).toBeDisabled();
    await this.page.fill(this.predefined_promotion_create_minimum_order_amount_field, discount_method_2.minimum_purchase, {timeout:50000});
}

async validateMaximumDiscountTier(promotion_data, ...promo_location) {
    const maximum_discount_scheme = 15

    // Input all mandatory field data
    await this.inputMelakaPromotionName(promotion_data);
    await this.inputMelakaPromoLocation(...promo_location);
    await this.chooseMelakaPromotionRule(promotion_data)
    // Choose percentage discount type radio button
    await this.page.click(this.predefined_promotion_create_discount_method_percentage_radio_button, {timeout:20000});
    for (let y = 0; y < maximum_discount_scheme; y++)  {
            // Input percentage value
            await this.page.fill(this.predefined_promotion_create_percentage_field+`>> nth=${y}`, (y+1).toString());
            // Input minimum order value
            await this.page.fill(this.predefined_promotion_create_minimum_order_amount_field+`>> nth=${y}`, (y+1).toString());
            // Input maximum discount value
            await this.page.fill(this.predefined_promotion_create_maximum_discount_field+`>> nth=${y}`, (y+1).toString());
            if (y < 14) {
                // Add discount scheme
                await this.page.click(this.predefined_promotion_create_add_discount_scheme_button);
            } else {
                // Validate add discount scheme button is not visible
                await expect(this.page.locator(this.predefined_promotion_create_add_discount_scheme_button)).not.toBeVisible();
            }
    }

    // Choose fixed amount discount type radio button
    await this.page.click(this.predefined_promotion_create_discount_method_fixed_amount_radio_button, {timeout:20000});
    for (let y = 0; y < maximum_discount_scheme; y++)  {
            // Input fixed amount value
            await this.page.fill(this.predefined_promotion_create_fixed_amount_field+`>> nth=${y}`, (y+1).toString());
            // Input minimum order value
            await this.page.fill(this.predefined_promotion_create_minimum_order_amount_field+`>> nth=${y}`, (y+1).toString());
            if (y < 14) {
                // Add discount scheme
                await this.page.click(this.predefined_promotion_create_add_discount_scheme_button);
            } else {
                // Validate add discount scheme button is not visible
                await expect(this.page.locator(this.predefined_promotion_create_add_discount_scheme_button)).not.toBeVisible();
            }
    }
}

async clickSaveButton() {
    await expect(this.page.locator(this.predefined_promotion_create_save_button, {timeout:20000})).toBeEnabled();
    await this.page.click(this.predefined_promotion_create_save_button, {timeout:20000});
}

async validateSuccessCreatePromotionSnackbarShown() {
    // Validate success create promotion snackbar shown
    await expect(this.page.locator(this.predefined_promotion_success_create_promotion_snackbar, {timeout:20000})).toBeVisible();
}

async validateFailedCreatePromotionSnackbarShown() {
    // Validate failed create promotion snackbar shown
    await expect(this.page.locator(this.predefined_promotion_failed_create_promotion_snackbar, {timeout:20000})).toBeVisible();
}

async validateErrorMessageShownWhenUserInputValueSecondTierLessThanFirstTierFixedAmount() {
    // Validate error message shown on first tier
    await expect(this.page.locator(this.predefined_promotion_create_fixed_amount_field_error+`>> nth=${0}`)).toHaveText('Tidak boleh sama atau lebih dari nominal diskon selanjutnya.');
    await expect(this.page.locator(this.predefined_promotion_create_minimum_order_amount_field_error+`>> nth=${0}`)).toHaveText('Tidak boleh sama atau lebih dari skema diskon selanjutnya.');
    // Validate error message shown on second tier
    await expect(this.page.locator(this.predefined_promotion_create_fixed_amount_field_error+`>> nth=${1}`)).toHaveText('Tidak boleh kurang atau sama dengan nominal diskon sebelumnya.');
    await expect(this.page.locator(this.predefined_promotion_create_minimum_order_amount_field_error+`>> nth=${1}`)).toHaveText('Tidak boleh kurang atau sama dengan skema diskon sebelumnya.');
}

async validateErrorMessageShownWhenUserInputValueSecondTierLessThanFirstTierPercentage() {
    // Validate error message shown on first tier
    await expect(this.page.locator(this.predefined_promotion_create_percentage_field_error+`>> nth=${0}`)).toHaveText('Tidak boleh lebih atau sama dengan persentase diskon selanjutnya.');
    await expect(this.page.locator(this.predefined_promotion_create_maximum_discount_field_error+`>> nth=${0}`)).toHaveText('Tidak boleh sama atau lebih dari maks. diskon selanjutnya.');
    await expect(this.page.locator(this.predefined_promotion_create_minimum_order_amount_field_error+`>> nth=${0}`)).toHaveText('Tidak boleh sama atau lebih dari skema diskon selanjutnya.');
    // Validate error message shown on second tier
    await expect(this.page.locator(this.predefined_promotion_create_percentage_field_error+`>> nth=${1}`)).toHaveText('Tidak boleh kurang atau sama dengan persentase diskon sebelumnya.');
    await expect(this.page.locator(this.predefined_promotion_create_maximum_discount_field_error+`>> nth=${1}`)).toHaveText('Tidak boleh kurang atau sama dengan maks. diskon sebelumnya.');
    await expect(this.page.locator(this.predefined_promotion_create_minimum_order_amount_field_error+`>> nth=${1}`)).toHaveText('Tidak boleh kurang atau sama dengan skema diskon sebelumnya.');
}

async clickChooseProductButton() {
    // Click choose product button
    await this.page.click(this.predefined_promotion_choose_product_button, {timeout:20000});
}

async clickChooseProductBundlingButton() {
    // Click choose product bundling button
    await this.page.click(this.predefined_promotion_choose_product_bundling_button, {timeout:20000});
}

async clickChangeProductButton() {
    // Click change product button
    await this.page.click(this.predefined_promotion_edit_product_button, {timeout:20000});
}

async chooseDiscountProduct(product) {
    // Assert choose product popup title
    await this.page.locator(this.predefined_promotion_choose_product_list_product_name).first().waitFor();
    await expect(this.page.locator(this.predefined_promotion_choose_product_popup_title)).toHaveText('Pilih Master SKU');
        // search spesific product
        try {
            await this.page.fill(this.predefined_promotion_choose_product_search_field, product)
            await this.page.waitForSelector(`//div//*[contains(text(),"${product}")]`, {timeout:20000});
            await expect(this.page.locator(this.predefined_promotion_choose_product_list_product_name)).toHaveText(product);
        } catch (error) {
            console.log('Need to wait until spesific search result is showing')
            await this.page.waitForTimeout(4000);
            await expect(this.page.locator(this.predefined_promotion_choose_product_list_product_name)).toHaveText(product);
        }
        // Choose product by click radio button
        await this.page.click(this.predefined_promotion_choose_product_radio_button, {timeout:20000});
        // Click save and choose button
        await this.page.click(this.predefined_promotion_choose_product_choose_and_save_button, {timeout:20000});
}

async validateProductDiscountSelectedName(product) {
    // Validate product discount selected name
    await expect(this.page.locator(this.predefined_promotion_product_discount_selected_name)).toHaveText(product+' - '+product);
}

async validateProductBundlingDiscountSelectedName(product) {
    // Validate product bundling discount selected name
    await expect(this.page.locator(this.predefined_promotion_choose_product_list_product_bundling_name)).toHaveText(product+' - '+product);
}

async chooseProductAndValidateProductDiscountSelected(product) {
    // Click choose product button
    await this.clickChooseProductButton();
    // Choose product discount
    await this.chooseDiscountProduct(product);
    // Validate product discount selected name
    await this.validateProductDiscountSelectedName(product)
}

async chooseProductBundlingAndValidateProductDiscountSelected(product) {
    // Click choose product bundling button
    await this.clickChooseProductBundlingButton();
    // Choose product bundling discount
    await this.chooseDiscountProduct(product);
    // Validate product bundling discount selected name
    await this.validateProductBundlingDiscountSelectedName(product)
}

async chooseNewProductAndValidateProductDiscountSelected(product) {
    // Choose product discount
    await this.chooseDiscountProduct(product);
    // Validate product discount selected name
    await this.validateProductDiscountSelectedName(product)
}

async choosePurchaseProductDiscountMethod(discount_method, product) {
    switch (discount_method.type) {
        case 'Buy N Get 1':
            await this.page.click(this.predefined_promotion_product_purchased_buy_n_get_1_radio_button, {timeout:20000});
            // Input quantity order minimum
            await this.page.fill(this.predefined_promotion_minimum_quantity_order_field, discount_method.min_quantity, {timeout:50000})
            await expect(this.page.locator(this.predefined_promotion_product_purchased_product_name_reward)).toHaveText(product.product_name+' - '+product.product_name);
            break;
        case 'Free Bundling':
            await this.page.click(this.predefined_promotion_product_purchased_free_bundling_radio_button, {timeout:20000});
            // Click chooose product bundling button and select product bundling
            await this.chooseProductBundlingAndValidateProductDiscountSelected(product);
            break;
        case 'Persentase Khusus':
            await this.page.click(this.predefined_promotion_product_purchased_percentage, {timeout:20000});
            // Input percentage field
            await this.page.fill(this.predefined_promotion_product_purchased_percentage_field, discount_method.percentage, {timeout:50000})
            break;
    }
}

async validateMinimumAndMaximumPercentageValue() {
    // Click percentage radio button
    await this.page.click(this.predefined_promotion_product_purchased_percentage, {timeout:20000});
    // Input empty for percentage field and validate save button is disable
    await this.page.fill(this.predefined_promotion_product_purchased_percentage_field, '', {timeout:50000});
    // Validate error message and save button is disable when percentage field is empty
    await expect(this.page.locator(this.predefined_promotion_product_purchased_percentage_field__error, {timeout:20000})).toHaveText('Wajib diisi.');
    await expect(this.page.locator(this.predefined_promotion_create_save_button, {timeout:20000})).toBeDisabled();

    // Input zero for percentage field and validate save button is disable
    await this.page.fill(this.predefined_promotion_product_purchased_percentage_field, '0', {timeout:50000});
    // Validate error message and save button is disable when percentage field is zero
    await expect(this.page.locator(this.predefined_promotion_product_purchased_percentage_field__error, {timeout:20000})).toHaveText('Min. diskon 1%.');
    await expect(this.page.locator(this.predefined_promotion_create_save_button, {timeout:20000})).toBeDisabled();

    // Input more than 100 for percentage field and validate save button is disable
    await this.page.fill(this.predefined_promotion_product_purchased_percentage_field, '101', {timeout:50000});
    // Validate error message and save button is disable when percentage field is more than 100
    await expect(this.page.locator(this.predefined_promotion_product_purchased_percentage_field__error, {timeout:20000})).toHaveText('Maks. diskon 100%.');
    await expect(this.page.locator(this.predefined_promotion_create_save_button, {timeout:20000})).toBeDisabled();
}

async validateMinimumAndMaximumValueForMinimumOrderQuantityFreeBonus() {
    await this.page.click(this.predefined_promotion_product_purchased_buy_n_get_1_radio_button, {timeout:20000});
    // Input quantity order minimum
    await this.page.fill(this.predefined_promotion_minimum_quantity_order_field, '', {timeout:50000})
    // Validate error message and save button is disable when percentage field is empty
    await expect(this.page.locator(this.predefined_promotion_minimum_quantity_order_field__error, {timeout:20000})).toHaveText('Wajib diisi.');
    await expect(this.page.locator(this.predefined_promotion_create_save_button, {timeout:20000})).toBeDisabled();
    // Input zero for percentage field and validate save button is disable
    await this.page.fill(this.predefined_promotion_minimum_quantity_order_field, '0', {timeout:50000});
    // Validate error message and save button is disable when percentage field is zero
    await expect(this.page.locator(this.predefined_promotion_minimum_quantity_order_field__error, {timeout:20000})).toHaveText('Min. Pembelian 1.');
    await expect(this.page.locator(this.predefined_promotion_create_save_button, {timeout:20000})).toBeDisabled();
}

async chooseSelectedPaymentDiscountMethod(discount_method) {
    switch (discount_method.type) {
        case 'Buy N Get 1':
            await this.page.click(this.predefined_promotion_product_purchased_buy_n_get_1_radio_button, {timeout:20000});
            // Input quantity order minimum
            await this.page.fill(this.predefined_promotion_minimum_quantity_order_field, discount_method.min_quantity, {timeout:50000})
            await expect(this.page.locator(this.predefined_promotion_product_purchased_product_name_reward)).toHaveText(product.product_name+' - '+product.product_name);
            break;
        case 'Free Bundling':
            await this.page.click(this.predefined_promotion_product_purchased_free_bundling_radio_button, {timeout:20000});
            // Click chooose product bundling button and select product bundling
            await this.chooseProductBundlingAndValidateProductDiscountSelected(product);
            break;
        case 'Persentase Khusus':
            await this.page.click(this.predefined_promotion_product_purchased_percentage, {timeout:20000});
            // Input percentage field
            await this.page.fill(this.predefined_promotion_product_purchased_percentage_field, discount_method.percentage, {timeout:50000})
            break;
    }
}

async choosePaymentMethod(discount_method) {
    switch (discount_method.payment_method) {
        case 'Tunai':
            await this.page.click(this.predefined_promotion_selected_payment_cash, {timeout:20000});
            break;
        case 'Bank Transfer':
            await this.page.click(this.predefined_promotion_selected_payment_transfer_bank, {timeout:20000});
            break;
        case 'Tempo':
            await this.page.click(this.predefined_promotion_selected_payment_invoice, {timeout:20000});
            break;
        case 'All':
            // Click cash payment method checkbox
            await this.page.click(this.predefined_promotion_selected_payment_cash, {timeout:20000});
            // Click bank transfer payment method checkbox
            await this.page.click(this.predefined_promotion_selected_payment_transfer_bank, {timeout:20000});
            // Click invoice payment method checkbox
            await this.page.click(this.predefined_promotion_selected_payment_invoice, {timeout:20000});
            break;
    }
    // Choose discount method
    await this.chooseDiscountTypePaymentMethod(discount_method);
}

async chooseDiscountTypePaymentMethod(discount_method) {
    switch (discount_method.type) {
        case 'Fixed Amount':
            await this.page.click(this.predefined_promotion_create_discount_method_fixed_amount_radio_button, {timeout:20000});
            // Input fixed amount
            await this.page.fill(this.predefined_promotion_create_fixed_amount_field, discount_method.fixed_amount, {timeout:50000})
            break;
        case 'Percentage':
            // Choose discount type
            await this.page.click(this.predefined_promotion_create_discount_method_percentage_radio_button, {timeout:20000});
            // Input percentage field
            await this.page.fill(this.predefined_promotion_create_percentage_field, discount_method.percentage, {timeout:50000})
            // Input maximum discount amount
            await this.page.fill(this.predefined_promotion_create_maximum_discount_field, discount_method.max_discount_amount, {timeout:50000})
            break;
    }
}
    
}

module.exports = { PredefinedPromotionCreatePage };
