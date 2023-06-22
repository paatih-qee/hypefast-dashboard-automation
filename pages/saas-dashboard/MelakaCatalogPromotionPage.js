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
    this.promotion_melaka_catalog_sku_product_list_title = '[data-testid="catalog-melaka-promotion__catalog-list__text__title"]';
    this.promotion_melaka_catalog_sku_product_list_display_item_count = '[data-testid="catalog-melaka-promotion__catalog-list__text__display-item-count"]';
    this.promotion_melaka_catalog_sku_product_list_empty_state_title = '[data-testid="catalog-melaka-promotion__catalog-list__text__empty-data-title"]';
    this.promotion_melaka_catalog_sku_product_list_empty_state_description = '[data-testid="catalog-melaka-promotion__catalog-list__text__empty-data-description"]';
    this.promotion_melaka_catalog_sku_product_list_create_catalog_button = '[data-testid="catalog-melaka-promotion__catalog-list__button__create-catalog"]';
    this.promotion_melaka_catalog_card_catalog_name = '[data-testid="catalog-melaka-promotion__catalog-card__text__catalog-name"]';
    this.promotion_melaka_catalog_card_catalog_status_active = '[data-testid="catalog-melaka-promotion__catalog-card__text__catalog-active-status"]';
    this.promotion_melaka_catalog_card_catalog_toggle_active = '[data-testid="catalog-melaka-promotion__catalog-card__switch__toggle-catalog-active"]';
    this.promotion_melaka_catalog_card_catalog_see_more_button = '[data-testid="catalog-melaka-promotion__catalog-card__button__see-more-button"]:visible';
    this.promotion_melaka_catalog_card_catalog_see_catalog_detail_button = '[data-testid="catalog-melaka-promotion__catalog-card__button__see-catalog-detail"]';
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
    // Setting bank acount and phone number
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

async validateEmptyStateOnCatalogList() {
    // Validate catalog list title
    await expect(this.page.locator(this.promotion_melaka_catalog_sku_product_list_title).nth(0)).toHaveText('Daftar Promosi Katalog Melaka');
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
    await expect(this.page).toHaveURL(/.*\/create/);
}

async validateCatalogCard(catalog_name, total_sku) {
    // Assert catalog name
    await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_name).nth(0)).toHaveText(catalog_name);
    // Assert default toggle and status catalog and copy link button
    await this.assertToggleAndstatusCatalogAndCopyLinkButton();
    // Assert created at 
    await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_created_at_label).nth(0)).toHaveText('Dibuat Pada');
    await this.page.locator(this.promotion_melaka_catalog_card_catalog_created_at_value).nth(0).isVisible();
    // Assert total sku
    await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_total_sku_label).nth(0)).toHaveText('Jumlah SKU');
    await this.page.locator(this.promotion_melaka_catalog_card_catalog_total_sku_value).nth(0).isVisible();
    await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_total_sku_value).nth(0)).toHaveText(total_sku);
    // Assert view counter
    await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_view_count_label).nth(0)).toHaveText('Telah Dilihat');
    await this.page.locator(this.promotion_melaka_catalog_card_catalog_view_count_value).nth(0).isVisible();
    await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_view_count_value).nth(0)).toHaveText('0 kali');
    // Assert order count
    await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_order_count_label).nth(0)).toHaveText('Jumlah Pesanan');
    await this.page.locator(this.promotion_melaka_catalog_card_catalog_order_count_value).nth(0).isVisible();
    await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_order_count_value).nth(0)).toHaveText('0');
    // Assert see order button
    await expect(this.page.locator(this.promotion_melaka_catalog_card_see_order_button).nth(0)).toBeEnabled();
    // Assert see more button
    await this.page.locator(this.promotion_melaka_catalog_card_catalog_see_more_button).nth(0).click();
    await this.page.locator(this.promotion_melaka_catalog_card_catalog_see_catalog_detail_button).nth(0).isVisible();
    await this.page.locator(this.promotion_melaka_catalog_card_catalog_remove_catalog_detail_button).nth(0).isVisible();
}

async deleteCatalog(catalog_name) {
    // Click delete catalog button
    await this.page.locator(this.promotion_melaka_catalog_card_catalog_remove_catalog_detail_button).click();
    // Validate catalog already removed fro catalog list
    await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_name).nth(0)).not.toHaveText(catalog_name);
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

async settingToggleCatalog(toggle_status) {
    const checkCurrentToggleStatus = await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_toggle_active).nth(0)).toHaveAttribute('aria-checked','false');
    switch (toggle_status){
        case ('On'):
            if (checkCurrentToggleStatus === true ) {
                await this.page.click(this.promotion_melaka_catalog_card_catalog_toggle_active).nth(0);
            }
            // Assert toggle status after turn on the toggle
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_toggle_active).nth(0)).toHaveAttribute('aria-checked','true');
            break;
        case ('Off'):
            if (checkCurrentToggleStatus === false ) {
                await this.page.click(this.promotion_melaka_catalog_card_catalog_toggle_active);
            }
            // Assert toggle status after turn off the toggle
            await expect(this.page.locator(this.promotion_melaka_catalog_card_catalog_toggle_active).nth(0)).toHaveAttribute('aria-checked','false');
            break;
        default:
            throw Error('Please input : On or Off');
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

}
module.exports = {MelakaCatalogPromotionPage};
