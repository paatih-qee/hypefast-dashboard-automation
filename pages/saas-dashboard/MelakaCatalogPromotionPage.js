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
    this.promotion_melaka_catalog_setting_icon = '[data-testid="catalog-melaka-promotion__icon__setting"]';
    this.promotion_melaka_catalog_sales_revenue_label = '[data-testid="catalog-melaka-promotion__text__sales-revenue-label"]';
    this.promotion_melaka_catalog_sales_revenue_value = '[data-testid="catalog-melaka-promotion__text__sales-revenue-value"]';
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
    this.promotion_melaka_catalog_bank_account_popup_header = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__text__header]';
    this.promotion_melaka_catalog_bank_account_popup_bank_name_dropdown = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__dropdown__bank-name]';
    this.promotion_melaka_catalog_bank_account_popup_account_bank_holder_name_field = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__field__account-bank-holder-name]';
    this.promotion_melaka_catalog_bank_account_popup_account_bank_number_field = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__field__account-bank-number]';
    this.promotion_melaka_catalog_bank_account_popup_phone_number_field = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__field__phone-number]';
    this.promotion_melaka_catalog_bank_account_popup_bank_bca = 'text="BCA"';
    this.promotion_melaka_catalog_bank_account_popup_bank_mandiri = 'text="Mandiri"';
    this.promotion_melaka_catalog_bank_account_popup_bank_bni = 'text="BNI"';
    this.promotion_melaka_catalog_bank_account_popup_bank_bri = 'text="BRI"';
    this.promotion_melaka_catalog_bank_account_popup_bank_cimb = 'text="CIMB Niaga"';
    this.promotion_melaka_catalog_bank_account_popup_save_button = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__button__save]';
    this.promotion_melaka_catalog_bank_account_popup_close_button = '[data-testid="create-catalog-melaka-promotion_bank_account_popup__button__close]';   
}

async clickAddCatalogButton() {
    await this.page.click(this.promotion_melaka_catalog_add_catalog_button);
}

async validateDefaultCatalogPage(bank_name, bank_account_name, bank_account_number, phone, revenue) {
    // Assert title page
    await expect(this.page.locator(this.promotion_melaka_catalog_header)).toHaveText('Promosi Katalog Melaka');
    // Assert add promotion catalog button is enable
    await expect(this.page.locator(this.promotion_melaka_catalog_add_catalog_button)).toBeEnabled();
    // Assert bank account
    await this.validateBankAccount(bank_name, bank_account_name, bank_account_number);
    // Assert phone number
    await this.validatePhoneNumber(phone);
    // Assert sales revenue
    await this.validateSalesRevenue(revenue);
}

async validateBankAccount(bank_name, bank_account_name, bank_account_number) {
    const bank_account_name_visible = await this.page.locator(this.promotion_melaka_catalog_bank_account_name).isVisible();
    if (bank_account_name_visible) {
        await expect(this.page.locator(this.promotion_melaka_catalog_bank_name)).toHaveText(bank_name);
        await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_name)).toHaveText(bank_account_name);
        await expect(this.page.locator(this.promotion_melaka_catalog_bank_account_number)).toHaveText(bank_account_number);
    } else {
        await expect(this.page.locator(this.promotion_melaka_catalog_bank_name)).toHaveText('Belum tersedia');
    }
}

async validatePhoneNumber(phone_number) {
    await expect(this.page.locator(this.promotion_melaka_catalog_phone_number)).toHaveText(phone_number);
}

async validateSalesRevenue(revenue) {
    await expect(this.page.locator(this.promotion_melaka_catalog_sales_revenue_label)).toHaveText('Pendapatan Penjualan');
    await expect(this.page.locator(this.promotion_melaka_catalog_sales_revenue_value)).toHaveText(revenue);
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

}
module.exports = {MelakaCatalogPromotionPage};