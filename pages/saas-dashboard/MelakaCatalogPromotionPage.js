const { expect } = require("@playwright/test");

class MelakaCatalogPromotionPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.promotion_melaka_catalog_header = '[data-testid="catalog-melaka-promotion__text__promotion-melaka-catalog-header"]';
    this.promotion_melaka_catalog_add_catalog_button  = '[data-testid="catalog-melaka-promotion__button__add-catalog"]';
    this.promotion_melaka_catalog_bank_name = '[data-testid="catalog-melaka-promotion__text__bank-name"]';
    this.promotion_melaka_catalog_bank_account_name = '[data-testid="catalog-melaka-promotion__text__bank—account-name"]';
    this.promotion_melaka_catalog_bank_account_number = '[data-testid="catalog-melaka-promotion__text__bank—account-number"]';
    this.promotion_melaka_catalog_phone_number = '[data-testid="catalog-melaka-promotion__text__phone-number"]';
    this.promotion_melaka_catalog_gross_income_label = '[data-testid="catalog-melaka-promotion__text__gross-income-label"]';
    this.promotion_melaka_catalog_gross_income_value = '[data-testid="catalog-melaka-promotion__text__gross-income-value"]';
    this.promotion_melaka_catalog_net_income_label = '[data-testid="catalog-melaka-promotion__text__net-income-label"]';
    this.promotion_melaka_catalog_net_income_value = '[data-testid="catalog-melaka-promotion__text__net-income-value"]';
    this.promotion_melaka_catalog_sku_product_list_counter = '[data-testid="create-catalog-melaka-promotion__text__sku-product-list-counter"]';
    this.promotion_melaka_catalog_sku_product_list_add_sku_product_button = '[data-testid="create-catalog-melaka-promotion__button__sku-product-list-add-sku-product"]';
    this.promotion_melaka_catalog_sku_product_list_delete_sku_product_button = '[data-testid="create-catalog-melaka-promotion__button__sku-product-list-delete-sku-product"]';
    this.promotion_melaka_catalog_sku_product_list_variant_name_text = '[data-testid="create-catalog-melaka-promotion__text__sku-product-list-variant-name"]';
    this.promotion_melaka_catalog_sku_product_list_variant_sku_text = '[data-testid="create-catalog-melaka-promotion__text__sku-product-list-variant-sku"]';
    this.promotion_melaka_catalog_sku_product_list_variant_price_text = '[data-testid="create-catalog-melaka-promotion__text__sku-product-list-variant-price"]';
    this.promotion_melaka_catalog_sku_product_list_save_catalog_button = '[data-testid="create-catalog-melaka-promotion__button__sku-product-list-save-catalog"]';
    this.promotion_melaka_catalog_sku_product_list_back_button = '[data-testid="create-catalog-melaka-promotion__button__sku-product-list-back"]';
    this.promotion_melaka_catalog_disclaimer_popup_title_text = '[data-testid="create-catalog-melaka-promotion__text__catalog-disclaimer-popup-title]';
    this.promotion_melaka_catalog_disclaimer_popup_tnc_text = '[data-testid="create-catalog-melaka-promotion__text__catalog-disclaimer-popup-tnc]';
    this.promotion_melaka_catalog_disclaimer_popup_tnc_checkbox = '[data-testid="create-catalog-melaka-promotion__checkbox__catalog-disclaimer-popup-tnc]';
    this.promotion_melaka_catalog_disclaimer_popup_tnc_hyperlink = '[data-testid="create-catalog-melaka-promotion__hyperlink__catalog-disclaimer-popup-tnc]';
    this.promotion_melaka_catalog_disclaimer_popup_continue_button = '[data-testid="create-catalog-melaka-promotion__button__catalog-disclaimer-continue]';
    this.promotion_melaka_catalog_disclaimer_popup_back_button = '[data-testid="create-catalog-melaka-promotion__button__catalog-disclaimer-back]';
    this.promotion_melaka_catalog_sku_product_list_title = '[data-testid="catalog-melaka-promotion__catalog-list__text__title"]:nth-child(2)';
    this.promotion_melaka_catalog_sku_product_list_display_item_count = '[data-testid="catalog-melaka-promotion__catalog-list__text__display-item-count"]:visible';
    this.promotion_melaka_catalog_sku_product_list_empty_image = 'img[src="/images/empty-state.svg"]'
    this.promotion_melaka_catalog_sku_product_list_empty_state_title = '[data-testid="catalog-melaka-promotion__catalog-list__text__empty-data-title"]';
    this.promotion_melaka_catalog_sku_product_list_empty_state_description = '[data-testid="catalog-melaka-promotion__catalog-list__text__empty-data-description"]';
    this.promotion_melaka_catalog_sku_product_list_create_catalog_button = '[data-testid="catalog-melaka-promotion__catalog-list__button__create-catalog"]';
    this.promotion_melaka_catalog_card_catalog_name = '[data-testid="catalog-melaka-promotion__catalog-card__text__catalog-name"]';
    this.promotion_melaka_catalog_card_catalog_status_active = '[data-testid="catalog-melaka-promotion__catalog-card__text__catalog-active-status"]';
    this.promotion_melaka_catalog_card_catalog_toggle_active = '[data-testid="catalog-melaka-promotion__catalog-card__switch__toggle-catalog-active"]';
    this.promotion_melaka_catalog_card_catalog_see_more_button = '[data-testid="catalog-melaka-promotion__catalog-card__button__see-more-button"]:visible';
    this.promotion_melaka_catalog_card_catalog_see_catalog_detail_button = '[data-testid="catalog-melaka-promotion__catalog-card__button__see-catalog-detail"]';
    this.promotion_melaka_catalog_card_catalog_edit_catalog_detail_button = '[data-testid="catalog-melaka-promotion__catalog-card__button__edit-catalog"]'; //new
    this.promotion_melaka_catalog_card_catalog_duplicate_catalog_detail_button = '[data-testid="catalog-melaka-promotion__catalog-card__button__duplicate-catalog"]'; //new
    this.promotion_melaka_catalog_card_catalog_remove_catalog_detail_button = '[data-testid="catalog-melaka-promotion__catalog-card__button__delete-catalog"]';
    this.promotion_melaka_catalog_card_catalog_created_at_label = '[data-testid="catalog-melaka-promotion__catalog-card__text__created-at__label"]';
    this.promotion_melaka_catalog_card_catalog_created_at_value = '[data-testid="catalog-melaka-promotion__catalog-card__text__created-at__value"]';
    this.promotion_melaka_catalog_card_catalog_total_sku_label = '[data-testid="catalog-melaka-promotion__catalog-card__text__sku-count__label"]';
    this.promotion_melaka_catalog_card_catalog_total_sku_value = '[data-testid="catalog-melaka-promotion__catalog-card__text__sku-count__value"]';
    this.promotion_melaka_catalog_card_catalog_view_count_label = '[data-testid="catalog-melaka-promotion__catalog-card__text__view-count__label"]';
    this.promotion_melaka_catalog_card_catalog_view_count_value = '[data-testid="catalog-melaka-promotion__catalog-card__text__view-count__value"]';
    this.promotion_melaka_catalog_card_catalog_order_count_label = '[data-testid="catalog-melaka-promotion__catalog-card__text__orders-count__label"]';
    this.promotion_melaka_catalog_card_catalog_order_count_value = '[data-testid="catalog-melaka-promotion__catalog-card__text__orders-count__value"]';
    this.promotion_melaka_catalog_card_copy_link_button = '[data-testid="catalog-melaka-promotion__catalog-card__button__copy-link"]';
    this.promotion_melaka_catalog_card_see_order_button = '[data-testid="catalog-melaka-promotion__catalog-card__button__see-order"]';
    this.promotion_melaka_catalog_card_no_phone_bank_account_info = '[data-testid="catalog-melaka-promotion__catalog-card__text__no-phone-bank-account"]';
    this.shipping_method_label = '[data-testid="catalog-melaka-promotion__catalog-card__shipment-method__label"]';
    this.shipping_method_value = '[data-testid="catalog-melaka-promotion__catalog-card__shipment-method__value"]';
    this.payment_method_label = '[data-testid="catalog-melaka-promotion__catalog-card__payment-method__label"]';
    this.payment_method_value = '[data-testid="catalog-melaka-promotion__catalog-card__payment-method__value"]';
    // Setting bank acount and phone number
    this.promotion_melaka_catalog_setting_icon = '[data-testid="catalog-melaka-promotion__icon__setting"]';
    this.promotion_melaka_catalog_bank_account_popup_header = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__text__header"]';
    this.promotion_melaka_catalog_bank_account_popup_bank_name_dropdown = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__dropdown__bank-name"]';
    this.promotion_melaka_catalog_bank_account_popup_bank_name_list = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__text__list-bank"]';
    this.promotion_melaka_catalog_bank_account_popup_account_bank_holder_name_field = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__field__account-bank-holder-name"]';
    this.promotion_melaka_catalog_bank_account_popup_account_bank_number_field = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__field__account-bank-number"]';
    this.promotion_melaka_catalog_bank_account_popup_phone_number_field = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__field__phone-number"]';
    this.promotion_melaka_catalog_bank_account_popup_bank_bca = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__text__list-bank"]:nth-child(1)';
    this.promotion_melaka_catalog_bank_account_popup_bank_mandiri = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__text__list-bank"]:nth-child(2)';
    this.promotion_melaka_catalog_bank_account_popup_bank_bni = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__text__list-bank"]:nth-child(3)';
    this.promotion_melaka_catalog_bank_account_popup_bank_bri = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__text__list-bank"]:nth-child(5)';
    this.promotion_melaka_catalog_bank_account_popup_bank_cimb = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__text__list-bank"]:nth-child(4)';
    this.promotion_melaka_catalog_bank_account_popup_save_button = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__button__save"]';
    this.promotion_melaka_catalog_bank_account_popup_close_button = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__button__close"]';
    this.promotion_melaka_catalog_detail_catalog_name_field = '[data-testid="create-catalog-melaka-promotion__input__catalog-name"]'
    this.promotion_melaka_catalog_detail_sku_product_counter_label = '[data-testid="create-catalog-melaka-promotion__text__sku-product-list-counter"]'
    this.promotion_melaka_catalog_detail_sku_product_variant_name_list = '[data-testid="create-catalog-melaka-promotion__text__sku-product-list-variant-name"]'
    this.promotion_melaka_catalog_detail_sku_product_variant_sku_list = '[data-testid="create-catalog-melaka-promotion__text__sku-product-list-variant-sku"]'
    this.promotion_melaka_catalog_detail_sku_product_variant_price_list = '[data-testid="create-catalog-melaka-promotion__text__sku-product-list-variant-price"]'
    this.promotion_melaka_catalog_detail_back_button = '[data-testid="create-catalog-melaka-promotion__button__sku-product-list-back"]'
    this.promotion_melaka_catalog_bank_account_popup_account_bank_holder_name_field_error = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__field__account-bank-holder-name__error"]';
    this.promotion_melaka_catalog_bank_account_popup_account_bank_number_field_error = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__field__account-bank-number__error"]';
    this.promotion_melaka_catalog_bank_account_popup_phone_number_field_error = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__field__phone-number__error"]';
    this.promotion_melaka_catalog_tnc_popup_title = '[data-testid="catalog-melaka-promotion__popup__disclaimer__text__title"]';
    this.promotion_melaka_catalog_tnc_popup_description = '[data-testid="catalog-melaka-promotion__popup__disclaimer__text__desciption"]';
    this.promotion_melaka_catalog_tnc_popup_checkbox = '[data-testid="catalog-melaka-promotion__popup__disclaimer-checkbox"]';
    this.promotion_melaka_catalog_tnc_popup_back_button = '[data-testid="catalog-melaka-promotion__popup__disclaimer__button__secondary"]';
    this.promotion_melaka_catalog_tnc_popup_continue_button = '[data-testid="catalog-melaka-promotion__popup__disclaimer__button__primary"]';
    this.promotion_melaka_catalog_tnc_hyperlink = '[data-testid="catalog-melaka-promotion__popup__disclaimer-link-terms-condition"]';
    this.promotion_melaka_catalog_privacy_policy_hyperlink = '[data-testid="catalog-melaka-promotion__popup__disclaimer-link-privacy-policy"]';
    this.promotion_melaka_discount_method_percentage_radio_button = '[data-testid="create-catalog-melaka-promotion__radio-button__discount-method-percentage"]';
    this.promotion_melaka_discount_method_fixed_amount_radio_button = '[data-testid="create-catalog-melaka-promotion__radio-button__discount-method-fixed-amount"]';
    this.promotion_melaka_percentage_field = '[data-testid="create-catalog-melaka-promotion__field__percentage"]';
    this.promotion_melaka_maximum_discount_amount_field = '[data-testid="create-catalog-melaka-promotion__field__maximum-discount-amount"]';
    this.promotion_melaka_minimum_purchase_field = '[data-testid="create-catalog-melaka-promotion__field__minimum-purchase"]';
    this.promotion_melaka_fixed_amount_field = '[data-testid="create-catalog-melaka-promotion__field__fixed-amount"]';

    // setting preview
    this.promotion_melaka_catalog_setting_info_title = '[data-testid="__catalog-information__title__text"]';
    this.promotion_melaka_catalog_setting_icon_new = '[data-testid="__catalog-information__settings__icon"]';
    this.promotion_melaka_catalog_setting_address = '[data-testid="__catalog-information__address__text"]';
    this.promotion_melaka_catalog_setting_phone = '[data-testid="__catalog-information__phone__text"]';
    // -- revenue
    this.promotion_melaka_catalog_setting_gross_income_label = 'span[data-testid="__catalog-information__total-sale-amount__label"]';
    this.promotion_melaka_catalog_setting_gross_income_value = '[data-testid="__catalog-information__total-sale-amount__value"]';
    this.promotion_melaka_catalog_setting_net_income_label = 'span[data-testid="__catalog-information__revenue-amount__label"]';
    this.promotion_melaka_catalog_setting_net_income_value = '[data-testid="__catalog-information__revenue-amount__value"]';

    // Duplicate Pop-up Confirmation
    this.duplicate_confirmation_title = '[data-testid="catalog-melaka-promotion__catalog-card__duplicate-confirmation__title"]'
    this.duplicate_confirmation_cancel_button = '[data-testid="catalog-melaka-promotion__catalog-card__duplicate-confirmation__button__cancel"]'
    this.duplicate_confirmation_confirm_button = '[data-testid="catalog-melaka-promotion__catalog-card__duplicate-confirmation__button__duplicate"]'
}

async clickAddCatalogButton() {
    try {
        // Click add catalog button
        await this.page.click(this.promotion_melaka_catalog_add_catalog_button);
        // Dismiss tnc popup
        await this.validatePopupDisclaimerAndDismissThePopup();
        await this.page.waitForTimeout(1000);
    } catch (error) {
        console.log('No tnc popup')
    }
}

async addCatalog(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_add_catalog_button)
    await this.page.click(this.promotion_melaka_catalog_add_catalog_button);
}

async clickAddCatalogButtonAndDismissTncPopup() {
    // Click add catalog button
    await this.page.click(this.promotion_melaka_catalog_add_catalog_button);
    // Dismiss tnc popup
    await this.validatePopupDisclaimerAndDismissThePopup();
}

async validateDefaultCatalogPage(bank_name, bank_account_name, bank_account_number, phone, gross_income, net_income, address) {
    var flag = process.env[this.env+'_NEW_CATALOG_PAYMENT_FLAG'];

    if (flag === 'TRUE') {
        // Assert title page
        await this.page.waitForSelector(this.promotion_melaka_catalog_header,{timeout:10000});
        await expect(this.page.locator(this.promotion_melaka_catalog_header)).toHaveText('Promosi Katalog Melaka');
        await expect(this.page.locator(this.promotion_melaka_catalog_setting_info_title)).toHaveText('Informasi Toko');
        // Assert add promotion catalog button
        await this.validateCreateCatalogDefaultButton(bank_name, phone);
        // Assert address info
        await this.validateAddressInfo(address);
        // Assert phone number info
        await this.validatePhoneNumberInfo(phone);
        // Assert sales revenue
        await this.validateNewSalesRevenue(gross_income, net_income);
    } else {
        // Assert title page
        await this.page.waitForSelector(this.promotion_melaka_catalog_header,{timeout:10000});
        await expect(this.page.locator(this.promotion_melaka_catalog_header)).toHaveText('Promosi Katalog Melaka');
        // Assert add promotion catalog button is enable
        await expect(this.page.locator(this.promotion_melaka_catalog_add_catalog_button)).toBeEnabled();
        // Assert bank account
        await this.validateBankAccount(bank_name, bank_account_name, bank_account_number);
        // Assert phone number
        await this.validatePhoneNumber(phone);
        // Assert sales revenue
        await this.validateSalesRevenue(gross_income, net_income);
    }
}

async validateAddressInfo(address){
    console.log(address)
    await this.page.waitForSelector(this.promotion_melaka_catalog_setting_address,{timeout:10000});
    await expect(this.page.locator(this.promotion_melaka_catalog_setting_address)).toHaveText(address)
}

async validatePhoneNumberInfo(phone_number){
    await this.page.waitForSelector(this.promotion_melaka_catalog_setting_phone,{timeout:10000});
    await expect(this.page.locator(this.promotion_melaka_catalog_setting_phone)).toHaveText(phone_number)
}

async validateCreateCatalogDefaultButton(bank_name, phone){
    if ( bank_name === 'Belum tersedia' || phone === 'Belum tersedia') {
        await expect(this.page.locator(this.promotion_melaka_catalog_add_catalog_button)).toBeDisabled();
    } else {
        await expect(this.page.locator(this.promotion_melaka_catalog_add_catalog_button)).toBeEnabled();
    }
}

async validateBankAccount(bank_name, bank_account_name, bank_account_number) {
    const bank_account_name_visible = await this.page.locator(this.promotion_melaka_catalog_bank_account_name).isVisible();
    if (bank_account_name_visible) {
        try {
            await expect(this.page.locator(this.promotion_melaka_catalog_bank_name, {timeout:20000})).toHaveText(bank_name);
            await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_name, {timeout:20000})).toHaveText(bank_account_name);
            await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_number, {timeout:20000})).toHaveText(bank_account_number);
        } catch (error) {
            console.log('Need to reload')
            await this.page.reload();
            await this.page.waitForTimeout(2000);
            await expect(this.page.locator(this.promotion_melaka_catalog_bank_name, {timeout:20000})).toHaveText(bank_name);
            await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_name, {timeout:20000})).toHaveText(bank_account_name);
            await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_number, {timeout:20000})).toHaveText(bank_account_number);
        }
    } else {
        try {
            await expect(this.page.locator(this.promotion_melaka_catalog_bank_name, {timeout:20000})).toHaveText(bank_name);
        } catch (error) {
            console.log('Need to reload')
            await this.page.reload();
            await expect(this.page.locator(this.promotion_melaka_catalog_bank_name, {timeout:20000})).toHaveText(bank_name);
        }
    }
}

async validatePhoneNumber(phone_number) {
    try {
        await expect(this.page.locator(this.promotion_melaka_catalog_phone_number)).toHaveText(phone_number);
    } catch (error) {
        console.log('Need to reload')
        await this.page.reload();
        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.promotion_melaka_catalog_phone_number)).toHaveText(phone_number);
    }
}

async validateNewSalesRevenue(gross_income, net_income) {
    await this.page.waitForSelector(this.promotion_melaka_catalog_setting_net_income_value,{timeout:30000});
    await expect(this.page.locator(this.promotion_melaka_catalog_setting_gross_income_label)).toHaveText('Pendapatan Kotor PenjualanTooltip Pendapatan Kotor Penjualan');
    await expect(this.page.locator(this.promotion_melaka_catalog_setting_gross_income_value)).toHaveText(gross_income);
    await expect(this.page.locator(this.promotion_melaka_catalog_setting_net_income_label)).toHaveText('Pendapatan Bersih PenjualanTooltip Pendapatan Bersih Penjualan');
    await expect(this.page.locator(this.promotion_melaka_catalog_setting_net_income_value)).toHaveText(net_income);
}

async validateSalesRevenue(gross_income, net_income) {
    try {
        await expect(this.page.locator(this.promotion_melaka_catalog_gross_income_label)).toHaveText('Pendapatan Kotor Penjualan');
        await expect(this.page.locator(this.promotion_melaka_catalog_gross_income_value)).toHaveText(gross_income);
        await expect(this.page.locator(this.promotion_melaka_catalog_net_income_label)).toHaveText('Pendapatan Bersih Penjualan');
        await expect(this.page.locator(this.promotion_melaka_catalog_net_income_value)).toHaveText(net_income);
    } catch (error) {
        console.log('Need to reload')
        await this.page.reload();
        await expect(this.page.locator(this.promotion_melaka_catalog_gross_income_label)).toHaveText('Pendapatan Kotor Penjualan');
        await expect(this.page.locator(this.promotion_melaka_catalog_gross_income_value)).toHaveText(gross_income);
        await expect(this.page.locator(this.promotion_melaka_catalog_net_income_label)).toHaveText('Pendapatan Bersih Penjualan');
        await expect(this.page.locator(this.promotion_melaka_catalog_net_income_value)).toHaveText(net_income);
    }
}

async updateBankAccountAndPhoneNumber(bank_name, bank_account_name, bank_account_number, phone) {
    // click setting icon for open bank acccount and phone number form
    await this.page.click(this.promotion_melaka_catalog_setting_icon);
    // Assert header popop
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_header)).toHaveText('Atur Akun Bank & Nomor Handphone');
    // Choose bank name
    await this.page.click(this.promotion_melaka_catalog_bank_account_popup_bank_name_dropdown);
    switch (bank_name) {
        case 'BCA':
            await this.page.click(this.promotion_melaka_catalog_bank_account_popup_bank_bca);
            break;
        case 'Mandiri':
            await this.page.click(this.promotion_melaka_catalog_bank_account_popup_bank_mandiri);
            break;
        case 'BNI':
            await this.page.click(this.promotion_melaka_catalog_bank_account_popup_bank_bni);
            break;
        case 'BRI':
            await this.page.click(this.promotion_melaka_catalog_bank_account_popup_bank_bri);
            break;
        case 'CIMB Niaga':
            await this.page.click(this.promotion_melaka_catalog_bank_account_popup_bank_cimb);
            break;
    }
    // Input bank account holder name
    await this.page.fill(this.promotion_melaka_catalog_bank_account_popup_account_bank_holder_name_field, bank_account_name);
    // Input bank account number
    await this.page.fill(this.promotion_melaka_catalog_bank_account_popup_account_bank_number_field, bank_account_number);
    // Input phone number
    await this.page.fill(this.promotion_melaka_catalog_bank_account_popup_phone_number_field, phone);
    // Click save button
    await this.page.click(this.promotion_melaka_catalog_bank_account_popup_save_button);
}

async validateEmptyStateOnCatalogList() {
    // Validate catalog list title
    await this.page.waitForSelector(this.promotion_melaka_catalog_sku_product_list_title,{timeout:30000});
    await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_title)).toHaveText('Daftar Promosi Katalog Melaka');
    // Validate counter total catalog list is visible
    await this.page.locator(this.promotion_melaka_catalog_sku_product_list_display_item_count).nth(0).isVisible();
     // Validate empty catalog list state title
     await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_empty_state_title)).toHaveText('Belum ada data');
     // Validate empty catalog list state description
     await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_empty_state_description)).toHaveText('Buat promosi katalog baru untuk menampilkan data katalog produk.');
    //  Validate "+ Katalog" button is enable
    await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_create_catalog_button)).toBeEnabled();
    // Validate function of "+ Katalog" button working well
    await this.page.click(this.promotion_melaka_catalog_sku_product_list_create_catalog_button);
    await this.validatePopupDisclaimerAndDismissThePopup();
    await expect(this.page).toHaveURL(/.*\/create/);
}

async validateCatalogCard(...catalog_data) {
    // get catalog name in list
    let catalog_names = await this.getCatalogsNameInList(await catalog_data[0].catalog_name);
    // verify products
    for (let x = 0; x < catalog_data.length; x++)  {
        let index_catalog = catalog_names.indexOf(await catalog_data[x].catalog_name);
        try {
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_name).nth(index_catalog)).toHaveText(await catalog_data[x].catalog_name);
            // Assert created at
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_created_at_label).nth(index_catalog)).toHaveText('Dibuat Pada');
            await this.page.locator(this.promotion_melaka_catalog_card_catalog_created_at_value).nth(index_catalog).isVisible();
            // Assert total sku
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_total_sku_label).nth(index_catalog)).toHaveText('Jumlah SKU');
            await this.page.locator(this.promotion_melaka_catalog_card_catalog_total_sku_value).nth(index_catalog).isVisible();
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_total_sku_value).nth(index_catalog)).toHaveText(await catalog_data[x].total_sku);
            // Assert view counter
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_view_count_label).nth(index_catalog)).toHaveText('Telah Dilihat');
            await this.page.locator(this.promotion_melaka_catalog_card_catalog_view_count_value).nth(index_catalog).isVisible();
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_view_count_value).nth(index_catalog)).toHaveText('0 kali');
            // Assert order count
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_order_count_label).nth(index_catalog)).toHaveText('Jumlah Pesanan');
            await this.page.locator(this.promotion_melaka_catalog_card_catalog_order_count_value).nth(index_catalog).isVisible();
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_order_count_value).nth(index_catalog)).toHaveText('0');
            // Assert see order button
            await expect(this.page.locator(this.promotion_melaka_catalog_card_see_order_button).nth(index_catalog)).toBeEnabled();
            // Assert payment and shipment
            await expect(this.page.locator(this.shipping_method_label).nth(index_catalog)).toHaveText('Dibuat Pada');
            await this.page.locator(this.shipping_method_value).nth(index_catalog).toHaveText(await catalog_data[x].shipping);
            await expect(this.page.locator(this.payment_method_label).nth(index_catalog)).toHaveText('Dibuat Pada');
            await this.page.locator(this.payment_method_value).nth(index_catalog).toHaveText(await catalog_data[x].payment);
        } catch (error) {
            catalog_names = await this.getCatalogsNameInList(await catalog_data[0].catalog_name);
            index_catalog = catalog_names.indexOf(await catalog_data[x].catalog_name);
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_name).nth(index_catalog)).toHaveText(await catalog_data[x].catalog_name);
            // Assert created at
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_created_at_label).nth(index_catalog)).toHaveText('Dibuat Pada');
            await this.page.locator(this.promotion_melaka_catalog_card_catalog_created_at_value).nth(index_catalog).isVisible();
            // Assert total sku
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_total_sku_label).nth(index_catalog)).toHaveText('Jumlah SKU');
            await this.page.locator(this.promotion_melaka_catalog_card_catalog_total_sku_value).nth(index_catalog).isVisible();
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_total_sku_value).nth(index_catalog)).toHaveText(await catalog_data[x].total_sku);
            // Assert view counter
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_view_count_label).nth(index_catalog)).toHaveText('Telah Dilihat');
            await this.page.locator(this.promotion_melaka_catalog_card_catalog_view_count_value).nth(index_catalog).isVisible();
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_view_count_value).nth(index_catalog)).toHaveText('0 kali');
            // Assert order count
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_order_count_label).nth(index_catalog)).toHaveText('Jumlah Pesanan');
            await this.page.locator(this.promotion_melaka_catalog_card_catalog_order_count_value).nth(index_catalog).isVisible();
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_order_count_value).nth(index_catalog)).toHaveText('0');
            // Assert see order button
            await expect(this.page.locator(this.promotion_melaka_catalog_card_see_order_button).nth(index_catalog)).toBeEnabled();
        }
        // Assert see more button
        await this.page.locator(this.promotion_melaka_catalog_card_catalog_see_more_button).nth(index_catalog).click();
        await this.page.locator(this.promotion_melaka_catalog_card_catalog_see_catalog_detail_button).isVisible();
        await this.page.locator(this.promotion_melaka_catalog_card_catalog_edit_catalog_detail_button).isVisible();
        await this.page.locator(this.promotion_melaka_catalog_card_catalog_duplicate_catalog_detail_button).isVisible();
        await this.page.locator(this.promotion_melaka_catalog_card_catalog_remove_catalog_detail_button).isVisible();
    }
}

async getCatalogsNameInList(catalog_name) {
    let catalog_names_list = [];
    await this.page.waitForSelector(`//*[text() = "${catalog_name}"]`, {timeout:20000});
    await this.page.locator(this.promotion_melaka_catalog_card_catalog_name).first().waitFor();
    let catalogNumbers = await this.page.locator(this.promotion_melaka_catalog_card_catalog_name).count();
    // get catalog name in list
    for (let i = 0; i < catalogNumbers; i++)  {
        catalog_names_list.push(await this.page.locator(this.promotion_melaka_catalog_card_catalog_name).nth(i).textContent());
    }
    return catalog_names_list
}

async deleteCatalog(...catalog_data) {
    // get catalog name in list
    let catalog_names = await this.getCatalogsNameInList(await catalog_data[0].catalog_name);
    // verify products
    for (let x = 0; x < catalog_data.length; x++)  {
        let index_catalog = catalog_names.indexOf(await catalog_data[x].catalog_name);
        // Assert catalog name
        try {
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_name).nth(index_catalog)).toHaveText(await catalog_data[x].catalog_name);
        } catch (error) {
            catalog_names = await this.getCatalogsNameInList(await catalog_data[0].catalog_name);
            index_catalog = catalog_names.indexOf(await catalog_data[x].catalog_name);
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_name).nth(index_catalog)).toHaveText(await catalog_data[x].catalog_name);
        }
        const removeButtonVisible = await this.page.locator(this.promotion_melaka_catalog_card_catalog_remove_catalog_detail_button).isVisible();
        if (removeButtonVisible) {
            // Click delete catalog button
            await this.page.locator(this.promotion_melaka_catalog_card_catalog_remove_catalog_detail_button).click();
        } else {
            // Click see more detail
            await this.page.click(this.promotion_melaka_catalog_card_catalog_see_more_button+`>> nth=${index_catalog}`);
            await this.page.locator(this.promotion_melaka_catalog_card_catalog_remove_catalog_detail_button).click();
            await this.page.waitForTimeout(2000)
        }

        // Validate catalog already removed fro catalog list
        try {
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_name).nth(index_catalog)).not.toHaveText(await catalog_data[x].catalog_name,{timeout:20000});
        } catch (error) {
            console.log('Catalog list no data')
            await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_empty_state_title)).toBeVisible();
        }
    }
}

async deleteAllcatalog() {
    await this.page.waitForTimeout(5000);
    const noCatalog = await this.page.locator(this.promotion_melaka_catalog_sku_product_list_empty_state_title ,{timeout:10000}).isVisible();
    if (noCatalog) {
        //Assert catalog already empty
        await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_empty_state_title)).toBeVisible();
    }
    else {
        await this.page.locator(this.promotion_melaka_catalog_card_catalog_name).first().waitFor();
        let total_catalog = await this.page.locator(this.promotion_melaka_catalog_card_catalog_name).count();
        if (total_catalog > 0) {
            for (let i = 0; i < total_catalog; i++)  {
                // Click see more detail
                await this.page.locator(this.promotion_melaka_catalog_card_catalog_see_more_button).nth(i).click();
                // Click delete catalog button
                await this.page.locator(this.promotion_melaka_catalog_card_catalog_remove_catalog_detail_button).click();
                //Assert catalog already empty
                await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_empty_state_title)).toBeVisible();
            }
        }
    }
}

async assertToggleAndstatusCatalogAndCopyLinkButton() {
    await this.page.waitForSelector(this.promotion_melaka_catalog_phone_number,{timeout:5000});
    await this.page.locator(this.promotion_melaka_catalog_phone_number).textContent()
    const phoneNumberNotAvailable = await this.page.locator(this.promotion_melaka_catalog_phone_number).textContent()
    const bankAccountNotAvailable = await this.page.locator(this.promotion_melaka_catalog_bank_name).textContent()
    if (bankAccountNotAvailable === 'Belum tersedia' ) {
            // Assert toggle off when bank account not available
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_toggle_active).nth(0)).toHaveAttribute('aria-checked','false');
            // Assert status label active is hidden when bank account not available
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_status_active).nth(0)).not.toBeVisible();
            // Assert info text when there is no phone number or bank account
            await expect(this.page.locator(this.promotion_melaka_catalog_card_no_phone_bank_account_info).nth(0)).toHaveText('Lengkapi nomor handphone dan akun bank-mu untuk mengaktifkan Salin Link.');
            // Assert copy link is disable
            await expect(this.page.locator(this.promotion_melaka_catalog_card_copy_link_button).nth(0)).toBeDisabled();
        } else if (phoneNumberNotAvailable === 'Belum tersedia' ) {
            // Assert toggle off when phone number not available
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_toggle_active).nth(0)).toHaveAttribute('aria-checked','false');
            // Assert status label active is hidden when phone number not available
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_status_active).nth(0)).not.toBeVisible();
            // Assert info text when there is no phone number or bank account
            await expect(this.page.locator(this.promotion_melaka_catalog_card_no_phone_bank_account_info).nth(0)).toHaveText('Lengkapi nomor handphone dan akun bank-mu untuk mengaktifkan Salin Link.');
            // Assert copy link is disable
            await expect(this.page.locator(this.promotion_melaka_catalog_card_copy_link_button).nth(0)).toBeDisabled();
        } else if (phoneNumberNotAvailable != 'Belum tersedia' && bankAccountNotAvailable != 'Belum tersedia') {
            // Assert toggle on when bank account and phone number are available
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_toggle_active).nth(0)).toHaveAttribute('aria-checked','true');
            // Assert status label active appeared when bank account and phone number are available
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_status_active).nth(0)).toBeVisible();
            // Assert copy link is enable
            await expect(this.page.locator(this.promotion_melaka_catalog_card_copy_link_button).nth(0)).toBeEnabled();
        }
}

async assertTitleCatalogListPage() {
    // Assert title page
    await expect(this.page.locator(this.promotion_melaka_catalog_header)).toHaveText('Promosi Katalog Melaka');
    // Assert add promotion catalog button is enable
    await expect(this.page.locator(this.promotion_melaka_catalog_add_catalog_button)).toBeEnabled();
}

async assertAllSalinkLinkIsEnableOrDisable(status) {
    await this.page.locator(this.promotion_melaka_catalog_card_copy_link_button).first().waitFor();
    let salinLinkNumbers = await this.page.locator(this.promotion_melaka_catalog_card_copy_link_button).count();
    for (let i = 0; i < salinLinkNumbers; i++)  {
        switch (status){
            case ('Disable'):
                // Assert copy link is disable when phone number not available
                await expect(this.page.locator(this.promotion_melaka_catalog_card_copy_link_button).nth(i)).toBeDisabled();
                break;
            case ('Enable'):
                // Assert copy link is enable when phone number is available
                await expect(this.page.locator(this.promotion_melaka_catalog_card_copy_link_button).nth(i)).toBeEnabled();
                break;
            default:
                throw Error('Please input : Disable or Enable');
        }
    }
}

async settingToggleCatalog(toggle_status, ...catalog_data) {
    // get catalog name in list
    let catalog_names = await this.getCatalogsNameInList(await catalog_data[0].catalog_name);

    for (let x = 0; x < catalog_data.length; x++)  {
        let index_catalog = catalog_names.indexOf(await catalog_data[x].catalog_name);
        try {
            // Assert catalog name
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_name).nth(index_catalog)).toHaveText(await catalog_data[x].catalog_name);
        } catch (error) {
            catalog_names = await this.getCatalogsNameInList(await catalog_data[0].catalog_name);
            index_catalog = catalog_names.indexOf(await catalog_data[x].catalog_name);
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_name).nth(index_catalog)).toHaveText(await catalog_data[x].catalog_name);
        }
        // Click toggle catalog
        await this.page.locator(this.promotion_melaka_catalog_card_catalog_toggle_active).nth(index_catalog).click();
        switch (toggle_status){
            case ('On'):
                // Assert toggle status after turn on the toggle
                await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_toggle_active).nth(0)).toHaveAttribute('aria-checked','true');
                break;
            case ('Off'):
                // Assert toggle status after turn off the toggle
                await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_toggle_active).nth(0)).toHaveAttribute('aria-checked','false');
                break;
            default:
                throw Error('Please input : On or Off');
        }
    }
}

async assertCatalogCardWhenTheStatusCatalogIsActiveOrInactive(status_catalog) {
    switch (status_catalog){
        case ('Active'):
            // Assert copy link is disable when there is phone number or bank account but catalog is active
            await expect(this.page.locator(this.promotion_melaka_catalog_card_copy_link_button).nth(0)).toBeEnabled();
            // Assert info text when there is phone number or bank account but catalog is active
            await expect(this.page.locator(this.promotion_melaka_catalog_card_no_phone_bank_account_info).nth(0)).not.toBeVisible();
            break;
        case ('Inactive'):
            // Assert copy link is disable when there is phone number or bank account but catalog is inactive
            await expect(this.page.locator(this.promotion_melaka_catalog_card_copy_link_button).nth(0)).toBeDisabled();
            // Assert info text when there is phone number or bank account but catalog is inactive
            await expect(this.page.locator(this.promotion_melaka_catalog_card_no_phone_bank_account_info).nth(0)).not.toBeVisible();
            break;
        default:
            throw Error('Please input : Active or Inactive');
    }
}

async clickSeeDetailButton() {
    // Click see detail button
    await this.page.waitForSelector(this.promotion_melaka_catalog_card_catalog_see_catalog_detail_button,{timeout:25000});
    await this.page.click(this.promotion_melaka_catalog_card_catalog_see_catalog_detail_button);
}

async validateCatalogDetailWithVariant(catalog_data, ...products) {
    // Validate catalog name on the catalog detail
    await this.page.waitForSelector(this.promotion_melaka_catalog_detail_catalog_name_field,{timeout:25000});
    const get_catalog_name = await this.page.inputValue(this.promotion_melaka_catalog_detail_catalog_name_field);
    await expect(get_catalog_name).toBe(await catalog_data.catalog_name);
    // Validate total sku on the catalog detail
    await expect(this.page.locator(this.promotion_melaka_catalog_detail_sku_product_counter_label)).toHaveText(await catalog_data.total_sku);
    // get product name in list
    let product_names = await this.getProductNameInDetailList();
    // verify products
    for (let x = 0; x < products.length; x++)  {
        let index_product = product_names.indexOf(await products[x].product_name+' - '+products[x].product_variant);
        // Assert data product
        await expect(this.page.locator(this.promotion_melaka_catalog_detail_sku_product_variant_name_list).nth(index_product)).toHaveText(await products[x].product_name+' - '+products[x].product_variant);
        await expect(this.page.locator(this.promotion_melaka_catalog_detail_sku_product_variant_sku_list).nth(index_product)).toHaveText(await products[x].product_sku);
        await expect(this.page.locator(this.promotion_melaka_catalog_detail_sku_product_variant_price_list).nth(index_product)).toHaveText(await products[x].product_price);
        // Get product price
        products[x].product_price = await this.page.textContent(this.promotion_melaka_catalog_sku_product_list_variant_price_text+">> nth="+x);
    }
    // Click back button
    await this.page.click(this.promotion_melaka_catalog_detail_back_button);
}

async validateCatalogDetailWithDiscount(discount_method, ...discount_data) {
    switch (discount_method){
        case ('Percentage'):
            for (let y = 0; y < discount_data.length; y++)  {
                // Assert discount method selected is percentage
                await this.page.waitForSelector(this.promotion_melaka_discount_method_percentage_radio_button,{timeout:25000});
                await expect(this.page.locator(this.promotion_melaka_discount_method_percentage_radio_button)).toBeChecked();
                // Assert value percentage field
                const get_percentage_value = await this.page.inputValue(this.promotion_melaka_percentage_field+`>> nth=${y}`);
                await expect(get_percentage_value).toBe(await discount_data[y].percentage);
                // Assert value maximum discount field
                const get_maximum_discount_amount_value_str = await this.page.inputValue(this.promotion_melaka_maximum_discount_amount_field+`>> nth=${y}`);
                const get_maximum_discount_amount_value_int = get_maximum_discount_amount_value_str.replace(/\D/g, "")
                await expect(get_maximum_discount_amount_value_int).toBe(await discount_data[y].max_discount_value);
                // Assert value minimum purchase field
                const get_minimum_purchase_value_str = await this.page.inputValue(this.promotion_melaka_minimum_purchase_field+`>> nth=${y}`);
                const get_minimum_purchase_value_int = get_minimum_purchase_value_str.replace(/\D/g, "")
                await expect(get_minimum_purchase_value_int).toBe(await discount_data[y].minimum_purchase);
            }
            break;
        case ('Fixed Amount'):
            for (let y = 0; y < discount_data.length; y++)  {
                // Assert discount method selected is fixed amount
                await this.page.waitForSelector(this.promotion_melaka_discount_method_fixed_amount_radio_button,{timeout:25000});
                await expect(this.page.locator(this.promotion_melaka_discount_method_fixed_amount_radio_button)).toBeChecked();
                // Assert value fixed amount discount field
                const get_fixed_amount_value_str = await this.page.inputValue(this.promotion_melaka_fixed_amount_field+`>> nth=${y}`);
                const get_fixed_amount_value_int = get_fixed_amount_value_str.replace(/\D/g, "")
                await expect(get_fixed_amount_value_int).toBe(await discount_data[y].nominal);
                // Assert value minimum purchase field
                const get_minimum_purchase_value_str = await this.page.inputValue(this.promotion_melaka_minimum_purchase_field+`>> nth=${y}`);
                const get_minimum_purchase_value_int = get_minimum_purchase_value_str.replace(/\D/g, "")
                await expect(get_minimum_purchase_value_int).toBe(await discount_data[y].minimum_purchase);
            }
            break;
        default:
            throw Error('Please input : Percentage or Fixed Amount');
    }
}

async getProductNameInDetailList() {
    let catalog_detail_product_names_list = [];
    await this.page.locator(this.promotion_melaka_catalog_detail_sku_product_variant_name_list).first().waitFor();
    let productVariantNumbers = await this.page.locator(this.promotion_melaka_catalog_detail_sku_product_variant_name_list).count();
    // get product name in list
    for (let i = 0; i < productVariantNumbers; i++)  {
        catalog_detail_product_names_list.push(await this.page.locator(this.promotion_melaka_catalog_detail_sku_product_variant_name_list).nth(i).textContent());
    }
    return catalog_detail_product_names_list
}

async clickIconSettingPhoneNumberAndBankAccount() {
    var flag = process.env[this.env+'_NEW_CATALOG_PAYMENT_FLAG'];

    if (flag === 'TRUE') {
        await this.page.waitForSelector(this.promotion_melaka_catalog_setting_icon_new,{timeout:10000});
        await this.page.click(this.promotion_melaka_catalog_setting_icon_new);
    } else {
        await this.page.waitForSelector(this.promotion_melaka_catalog_setting_icon,{timeout:10000});
        await this.page.click(this.promotion_melaka_catalog_setting_icon);
        // Assert header catalog bank account header
        await this.page.waitForSelector(this.promotion_melaka_catalog_bank_account_popup_header,{timeout:10000});
        await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_header)).toHaveText('Atur Akun Bank & Nomor Handphone');
    }
}

async inputBankName(bank_name) {
    // Input bank name
    await this.page.click(this.promotion_melaka_catalog_bank_account_popup_bank_name_dropdown);
    await this.page.waitForSelector(this.promotion_melaka_catalog_bank_account_popup_bank_name_list,{timeout:10000});
    // Select bank name
    switch (bank_name) {
        case 'Bank BCA':
            await this.page.click(this.promotion_melaka_catalog_bank_account_popup_bank_bca);
            break;
        case 'Bank Mandiri':
            await this.page.click(this.promotion_melaka_catalog_bank_account_popup_bank_mandiri);
            break;
        case 'Bank BNI':
            await this.page.click(this.promotion_melaka_catalog_bank_account_popup_bank_bni);
            break;
        case 'Bank CIMB Niaga':
            await this.page.click(this.promotion_melaka_catalog_bank_account_popup_bank_cimb);
            break;
        case 'Bank BRI':
            await this.page.click(this.promotion_melaka_catalog_bank_account_popup_bank_bri);
            break;
    }
}

async inputAccountBankHolderName(bank_account_name) {
    // Input account bank holder name
    await this.page.fill(this.promotion_melaka_catalog_bank_account_popup_account_bank_holder_name_field, bank_account_name);
    // Assert account bank holder name already inputted
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_account_bank_holder_name_field)).toHaveValue(bank_account_name);
}

async inputAccountBankNumber(bank_account_number) {
    // Input account bank number
    await this.page.fill(this.promotion_melaka_catalog_bank_account_popup_account_bank_number_field, bank_account_number);
    // Assert account bank number already inputted
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_account_bank_number_field)).toHaveValue(bank_account_number);
}

async inputPhoneNumber(phone_number) {
    // Input phone number
    await this.page.fill(this.promotion_melaka_catalog_bank_account_popup_phone_number_field, phone_number);
    // Assert phone number already inputted
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_phone_number_field)).toHaveValue(phone_number);
}

async validateDataPhoneNumberAndBankAccount(bank_name, bank_account_holder_name, bank_account_number, phone_number) {
    // Assert bank name
    await this.page.click(this.promotion_melaka_catalog_bank_account_popup_bank_name_dropdown);
    switch (bank_name) {
        case 'Bank BCA':
            await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_bank_bca, {timeout:50000})).toHaveAttribute('aria-selected', 'true');
            await this.page.click(this.promotion_melaka_catalog_bank_account_popup_bank_bca);
            break;
        case 'Bank Mandiri':
            await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_bank_mandiri, {timeout:50000})).toHaveAttribute('aria-selected', 'true');
            await this.page.click(promotion_melaka_catalog_bank_account_popup_bank_mandiri);
            break;
        case 'Bank BNI':
            await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_bank_bni, {timeout:50000})).toHaveAttribute('aria-selected', 'true');
            await this.page.click(promotion_melaka_catalog_bank_account_popup_bank_bni);
            break;
        case 'Bank CIMB Niaga':
            await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_bank_cimb, {timeout:50000})).toHaveAttribute('aria-selected', 'true');
            await this.page.click(promotion_melaka_catalog_bank_account_popup_bank_cimb);
            break;
        case 'Bank BRI':
            await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_bank_bri, {timeout:50000})).toHaveAttribute('aria-selected', 'true');
            await this.page.click(promotion_melaka_catalog_bank_account_popup_bank_bri);
            break;
    }
    // Assert bank account holder name
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_account_bank_holder_name_field)).toHaveValue(bank_account_holder_name);
    // Assert bank account number
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_account_bank_number_field)).toHaveValue(bank_account_number);
    // Assert phone number
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_phone_number_field)).toHaveValue(phone_number);
    // Assert save button is enable
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_save_button)).toBeEnabled();
}

async validateSavebuttonIsDisableWhenBankAccountHolderNameIsEmpty(account_bank_holder_name) {
    // Fill the blank account bank holder name field
    await this.inputAccountBankHolderName('');
    // Assert account bank holder name field can not be empty
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_account_bank_holder_name_field_error)).toHaveText("Wajib diisi.");
    // Assert save button is disable
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_save_button)).toBeDisabled();
    // Input account bank holder name field
    await this.inputAccountBankHolderName(account_bank_holder_name);
    // Assert error bank holder name field not appeared
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_account_bank_holder_name_field_error)).not.toBeVisible();
}

async validateSavebuttonIsDisableWhenAccountBankNumberIsEmpty(account_bank_number) {
    // Fill the blank account bank number field
    await this.inputAccountBankNumber('');
    // Assert account bank number field can not be empty
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_account_bank_number_field_error)).toHaveText("Wajib diisi.");
    // Assert save button is disable
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_save_button)).toBeDisabled();
    // Input account bank number field
    await this.inputAccountBankNumber(account_bank_number);
    // Assert error account bank number field not appeared
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_account_bank_number_field_error)).not.toBeVisible();
}

async validateSavebuttonIsDisableWhenPhoneNumberIsEmpty(phone_number) {
    // Fill the blank phone number field
    await this.inputPhoneNumber('');
    // Assert phone number field can not be empty
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_phone_number_field_error)).toHaveText("Wajib diisi.");
    // Assert save button is disable
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_save_button)).toBeDisabled();
    // Input phone number field
    await this.inputPhoneNumber(phone_number);
    // Assert error phone number field not appeared
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_phone_number_field_error)).not.toBeVisible();
}

async inputAllMandatoryDataBankAccountAndPhoneNumber(bank_name, account_bank_holder_name, account_bank_number, phone_number) {
    // Input account bank name dropdown field
    await this.inputBankName(bank_name);
    // Input account bank holder name field
    await this.inputAccountBankHolderName(account_bank_holder_name);
    // Input account bank number field
    await this.inputAccountBankNumber(account_bank_number);
    // Input phone number field
    await this.inputPhoneNumber(phone_number);
    // Click save button
    await this.page.click(this.promotion_melaka_catalog_bank_account_popup_save_button);
}

async validateMinCharAccountBankNumber() {
    // Input account bank number less than 5 char
    await this.inputAccountBankNumber('123');
    // Assert value cannot input less than 5 char
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_account_bank_number_field_error)).toHaveText("Minimal 5 digit.");
}

async validateMinCharPhoneNumber() {
    // Input phone number less than 10 char
    await this.inputPhoneNumber('+628');
    // Assert value cannot input less than 10 char
    await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_popup_phone_number_field_error)).toHaveText("Min. 10 angka, boleh memakai \"+\" untuk karakter pertama.");
}

async validatePopupDisclaimerAndDismissThePopup() {
    try{
        await this.page.waitForSelector(this.promotion_melaka_catalog_tnc_popup_description,{timeout:2000});
        const tncPopupVisible = await this.page.locator(this.promotion_melaka_catalog_tnc_popup_description).isVisible();
        if (tncPopupVisible) {
            await this.page.waitForSelector(this.promotion_melaka_catalog_tnc_popup_continue_button,{timeout:2000});
            // Checklist the disclaimer checkbox
            await this.page.click(this.promotion_melaka_catalog_tnc_popup_checkbox);
            // Click continue button
            await this.page.click(this.promotion_melaka_catalog_tnc_popup_continue_button);
        }
    } catch (error) {
        console.log("No tnc popup");
    }
}

async validateDisclaimerPopupCreatecatalog() {
    const tnc_popup_title = 'Pernyataan'
    const tnc_popup_description = 'Dengan melanjutkan pembuatan Katalog Melaka, kamu setuju dengan Syarat dan Ketentuan serta Kebijakan Privasi Melaka'

    // Assert tnc popup title
    await this.page.waitForSelector(this.promotion_melaka_catalog_tnc_popup_title,{timeout:2000});
    await expect(this.page.locator(this.promotion_melaka_catalog_tnc_popup_title)).toHaveText(tnc_popup_title);
    // Assert tnc popup description
    await expect(this.page.locator(this.promotion_melaka_catalog_tnc_popup_description)).toHaveText(tnc_popup_description);
    // Validate disclaimer tnc
    await this.validateDisclaimerTermAndCondition();
    // Validate disclaimer privacy policy
    await this.validateDisclaimerPrivacyPolicy();
    // Validate continue button is disable when checkbox still uncheck
    await expect(this.page.locator(this.promotion_melaka_catalog_tnc_popup_continue_button)).toBeDisabled();
    // Checklist the disclaimer checkbox
    await this.page.click(this.promotion_melaka_catalog_tnc_popup_checkbox);
    // Validate continue button is enable when checkbox already checked
    await expect(this.page.locator(this.promotion_melaka_catalog_tnc_popup_continue_button)).toBeEnabled();
    // Click back button
    await this.page.click(this.promotion_melaka_catalog_tnc_popup_back_button);
    // Validate popup will be dismiss after click back button
    await expect(this.page.locator(this.promotion_melaka_catalog_tnc_popup_title)).not.toBeVisible();
    // Click add catalog
    await this.addCatalog();
    // Validate after click continue button popup will be dismiss and redirect to the create catalog page
    await this.page.waitForSelector(this.promotion_melaka_catalog_tnc_popup_continue_button,{timeout:10000});
    await this.page.click(this.promotion_melaka_catalog_tnc_popup_continue_button);
    await expect(this.page).toHaveURL(/.*\/create/);
}

async validateDisclaimerTermAndCondition() {
    await this.page.waitForSelector(this.promotion_melaka_catalog_tnc_hyperlink);
        const [page1] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.click(this.promotion_melaka_catalog_tnc_hyperlink)
          ]);
        await expect(page1).toHaveURL(process.env[this.env+'_SAAS_LANDINGPAGE_URL']+'/term-condition');
        await page1.close();
}

async validateDisclaimerPrivacyPolicy() {
    await this.page.waitForSelector(this.promotion_melaka_catalog_privacy_policy_hyperlink);
        const [page2] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.click(this.promotion_melaka_catalog_privacy_policy_hyperlink)
          ]);
        await expect(page2).toHaveURL(process.env[this.env+'_SAAS_LANDINGPAGE_URL']+'/privacy-policy');
        await page2.close();
}

async clickSeeOrder(...catalog_data) {
    // get catalog name in list
    let catalog_names = await this.getCatalogsNameInList(await catalog_data[0].catalog_name);
    // verify products
    for (let x = 0; x < catalog_data.length; x++)  {
        let index_catalog = catalog_names.indexOf(await catalog_data[x].catalog_name);
        // Click see order button
        await this.page.locator(this.promotion_melaka_catalog_card_see_order_button).nth(index_catalog).click();
    }
}

async clickFilter(filter){
    await this.page.waitForSelector(this.promotion_melaka_catalog_sku_product_list_title);
    switch (filter) {
        case 'Katalog Aktif':
            await this.page.getByRole('button', { name: 'Katalog Aktif' }).click();
            break;
        case 'Katalog Tidak Aktif':
            await this.page.getByRole('button', { name: 'Katalog Tidak Aktif' }).click();
            break;
        case 'Semua':
            await this.page.getByRole('button', { name: 'Semua' }).click();
            break;
        default:
            break;
    }
    await this.page.waitForTimeout(3000);
}

async validateNoCatalogData(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_sku_product_list_title);
    await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_title)).toHaveText('Daftar Promosi Katalog Melaka');
    await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_display_item_count)).toHaveText('Menampilkan 0 dari 0 entri.');
    await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_empty_image)).toBeVisible();
    await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_empty_state_title)).toHaveText('Belum ada data');
    await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_empty_state_description)).toHaveText('Buat promosi katalog baru untuk menampilkan data katalog produk.');
    await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_create_catalog_button)).toBeEnabled();
}

async validateAllDataIsInactive() {
    const buttons = await this.page.locator(this.promotion_melaka_catalog_card_copy_link_button).elementHandles();
    const toggles = await this.page.locator(this.promotion_melaka_catalog_card_catalog_toggle_active).elementHandles();

    for (const button of buttons) {
        const isButtonDisabled = await button.isDisabled();
        expect(isButtonDisabled).toBe(true);
    }

    for (const toggle of toggles) {
        const ariaChecked = await toggle.getAttribute('aria-checked');
        expect(ariaChecked).toBe('false');
    }
}

async validateAllDataIsActive(){
    const buttons = await this.page.locator(this.promotion_melaka_catalog_card_copy_link_button).elementHandles();
    const toggles = await this.page.locator(this.promotion_melaka_catalog_card_catalog_toggle_active).elementHandles();

    for (const button of buttons) {
        const isButtonDisabled = await button.isDisabled();
        expect(isButtonDisabled).toBe(false);
    }

    for (const toggle of toggles) {
        const ariaChecked = await toggle.getAttribute('aria-checked');
        expect(ariaChecked).toBe('true');
    }
}

async validateDetaultCatalogButtonIsDisabled(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_add_catalog_button);
    await expect(this.page.locator(this.promotion_melaka_catalog_add_catalog_button)).toBeDisabled();
    await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_create_catalog_button)).toBeDisabled();
}

async validateEditCatalogButton(){
    await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_edit_catalog_detail_button)).toBeVisible();
}

async validateDuplicateCatalogButton(){
    await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_duplicate_catalog_detail_button)).toBeVisible();
}

async clickEditCataloglButton() {
    // Click see edit catalog button
    await this.page.waitForSelector(this.promotion_melaka_catalog_card_catalog_edit_catalog_detail_button,{timeout:25000});
    await this.page.click(this.promotion_melaka_catalog_card_catalog_edit_catalog_detail_button);
}

async clickDuplicateCatalogButton() {
    // Click see duplicate catalog button
    await this.page.waitForSelector(this.promotion_melaka_catalog_card_catalog_duplicate_catalog_detail_button,{timeout:25000});
    await this.page.click(this.promotion_melaka_catalog_card_catalog_duplicate_catalog_detail_button);
}

async clickDeleteCatalogButton() {
    // Click see duplicate catalog button
    await this.page.waitForSelector(this.promotion_melaka_catalog_card_catalog_remove_catalog_detail_button,{timeout:25000});
    await this.page.click(this.promotion_melaka_catalog_card_catalog_remove_catalog_detail_button);
}

async getCatalogNameInList() {
    let all_catalog_list = [];
    await this.page.locator(this.promotion_melaka_catalog_card_catalog_name).first().waitFor();
    let catalog_all = await this.page.locator(this.promotion_melaka_catalog_card_catalog_name).count();
    // get product name in list
    for (let i = 0; i < catalog_all; i++)  {
        all_catalog_list.push(await this.page.locator(this.promotion_melaka_catalog_card_catalog_name).nth(i).textContent());
    }
    return all_catalog_list
}

async getSpesificIndexCatalog(catalog_name){
    let all_catalog_list = await this.getCatalogNameInList();
    let all_catalog = all_catalog_list.length;
    for (let i = 0; i < all_catalog; i++)  {
        let index = all_catalog_list.indexOf(await catalog_name);
        return index
    }
}

async clickSpesificMoreButton(catalog_name){
    let index_catalog = await this.getSpesificIndexCatalog(catalog_name)
    await this.page.locator(this.promotion_melaka_catalog_card_catalog_see_more_button).nth(index_catalog).click();
}

async validateOnMelakaCatalogPromotionPage(){
    await expect(this.page.locator(this.promotion_melaka_catalog_header)).toHaveText('Promosi Katalog Melaka');
}

async validateCatalogExist(name){
    let all_catalog_list = await this.getCatalogNameInList();
    let all_catalog = all_catalog_list.length;
    for (let i = 0; i < all_catalog; i++)  {
        let index = all_catalog_list.indexOf(await name);
        await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_name + `>> nth=${index}`)).toHaveText(name);
    }

}

async validateTotalSKUAdjust(catalog_name, total_sku){
    let index_catalog = await this.getSpesificIndexCatalog(catalog_name)
    await this.page.waitForTimeout(4000);
    await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_total_sku_value).nth(index_catalog)).toHaveText(total_sku);
}

async validateDuplicateConfirmationPopup(){
    await expect(this.page.locator(this.duplicate_confirmation_title)).toHaveText('Yakin mau duplikat katalog?');
    await expect(this.page.locator(this.duplicate_confirmation_cancel_button)).toBeVisible();
    await expect(this.page.locator(this.duplicate_confirmation_confirm_button)).toBeVisible();
    console.log('confirmation dupliate pop up alreadt validate');
}

async clickCancelDuplicateConfirmationPopup(){
    await this.page.click(this.duplicate_confirmation_cancel_button, {timeout: 1000})
    console.log('cancel dupliate pop up clicked');
}

async clickConfirmDuplicateConfirmationPopup(){
    await this.page.click(this.duplicate_confirmation_confirm_button, {timeout: 1000})
    console.log('confirm dupliate pop up clicked');
}

}
module.exports = {MelakaCatalogPromotionPage};
