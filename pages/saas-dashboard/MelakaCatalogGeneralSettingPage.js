const { expect } = require("@playwright/test");

class MelakaCatalogGeneralSettingPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Header
    this.catalog_general_setting_breadcrumb = '[data-testid="catalog-general-settings__breadcrumb"]';
    this.catalog_general_setting_page_title = '[data-testid="catalog-general-settings__page-title__text"]';
    // Store name
    this.catalog_general_setting_store_name_title = '[data-testid="catalog-general-settings__store-name__title"]';
    this.catalog_general_setting_store_name_field = '[data-testid="catalog-general-settings__store-name__field"]';
    // Bank Account
    this.catalog_general_setting_bank_account_title = '[data-testid="catalog-general-settings__bank-account__title"]';
    this.catalog_general_setting_bank_account_field = '[data-testid="catalog-general-settings__bank-account__label"]';
    this.catalog_general_setting_bank_account_empty_description = '[data-testid="catalog-general-settings__bank-account__empty-description__text"]';
    this.catalog_general_setting_bank_account_empty_link = '[data-testid="catalog-general-settings__bank-account__empty__link"]';
    this.catalog_general_setting_bank_account_name = '[data-testid="catalog-general-settings__bank-account__name__text]';
    this.catalog_general_setting_bank_account_number = '[data-testid="catalog-general-settings__bank-account__number__text]';
    this.catalog_general_setting_bank_account_edit_button = '[data-testid="catalog-general-settings__bank-account__edit__button]';
    // Address
    this.catalog_general_setting_address_title = '[data-testid="catalog-general-settings__address__title"]';
    this.catalog_general_setting_address_text_area = '[data-testid="catalog-general-settings__address__text-area"]';
    this.catalog_general_setting_address_error= '[data-testid="catalog-general-settings__address__error"]';
    this.catalog_general_setting_province_dropdown = '[data-testid="catalog-general-settings__province__dropdown"]';
    this.catalog_general_setting_search_province_field = '[data-testid="catalog-general-settings__province__search__field"]';
    this.catalog_general_setting_search_province_list_result_text = '[data-testid="catalog-general-settings__province__result__text"]';
    this.catalog_general_setting_city_dropdown = '[data-testid="catalog-general-settings__city__dropdown"]';
    this.catalog_general_setting_search_city_field = '[data-testid="catalog-general-settings__city__search__field"]';
    this.catalog_general_setting_search_city_list_result_text = '[data-testid="catalog-general-settings__city__result__text"]';
    this.catalog_general_setting_zipcode_field = '[data-testid="catalog-general-settings__zipcode__field"]';
    this.catalog_general_setting_zipcode_error= '[data-testid="catalog-general-settings__zipcode__error"]';
    // Shipping Method
    this.catalog_general_setting_shipping_title = '[data-testid="catalog-general-settings__shipping__title"]';
    this.catalog_general_setting_shipping_dropdown = '[data-testid="catalog-general-settings__shipping__dropdown"]';
    this.catalog_general_setting_shipping_checkbox = '[data-testid="catalog-general-settings__shipping__checkbox"]';
    // Logo
    this.catalog_general_setting_logo_title = '[data-testid="catalog-general-settings__logo__title"]';
    this.catalog_general_setting_logo_upload_button = '[data-testid="catalog-general-settings__logo__upload__button"]';
    this.catalog_general_setting_logo_thumbnail = '[data-testid="catalog-general-settings__logo__thumbnail"]';
    this.catalog_general_setting_logo_delete_icon = '[data-testid="catalog-general-settings__logo__delete__icon"]';
    this.catalog_general_setting_logo_resolution_text = '[data-testid="catalog-general-settings__logo__resolution__text"]';
    this.catalog_general_setting_logo_file_size_text = '[data-testid="catalog-general-settings__logo__file-size__text"]';
    this.catalog_general_setting_logo_file_format_text = '[data-testid="catalog-general-settings__logo__file-format__text"]';
    // button cancel and submit
    this.catalog_general_setting_cancel_button = '[data-testid="catalog-general-settings__cancel__button"]';
    this.catalog_general_setting_submit_button = '[data-testid="catalog-general-settings__submit__button"]';
}

}

module.exports = {MelakaCatalogGeneralSettingPage};