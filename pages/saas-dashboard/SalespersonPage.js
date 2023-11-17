const { expect } = require("@playwright/test");

class SalespersonPage{

constructor(page){
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
    // page title
    this.salesperson_breadcrumb = '[data-testid="breadcrumbs"]';
    this.salesperson_page_title = '[data-testid="store-salesperson__text-title"]';
    // list salesperson
    this.salesperson_list_table = '[data-testid="store-salesperson__table"]';
    this.salesperson_list_name = '[data-testid="store-salesperson__name"]';
    this.salesperson_list_phone = '[data-testid="store-salesperson__phone"]';
    this.salesperson_list_total_order = '[data-testid="store-salesperson__total-order"]';
    this.salesperson_list_total_sales = '[data-testid="store-salesperson__total-sales"]';
    this.salesperson_list_toggle_button = '[data-testid="store-salesperson__button__activate-sales-person"]';
    this.salesperson_list_edit_button = '[data-testid="store-salesperson__button__edit-sales-person"]';
    this.salesperson_list_download_report = '[data-testid="store-salesperson__button__download-report"]';
    this.salesperson_list_add_button = '[data-testid="store-salesperson__button__add__salesperson"]';
    this.salesperson_list_no_data = '[data-testid="store-salesperson__no-data"]';
    // popup add or edit salesperson data
    this.popup_form_salesperson_title = '[data-testid="store-salesperson__salesperson-form__title"]';
    this.popup_form_salesperson_name_field = '[data-testid="store-salesperson__salesperson-form__input__name"]';
    this.popup_form_salesperson_phone_field = '[data-testid="store-salesperson__salesperson-form__input__phone"]';
    this.popup_form_salesperson_save_button = '[data-testid="store-salesperson__salesperson-form__button__primary"]';
    this.popup_form_salesperson_cancel_button = '[data-testid="store-salesperson__salesperson-form__button__secondary"]';
    // popup confirm download
    this.popup_export_salesperson_title = '[data-testid="store-salesperson__download-report__title"]';
    this.popup_export_salesperson_date_range_label = '[data-testid="store-salesperson__download-report__date-range__label"]';
    this.popup_export_salesperson_date_range_value = '[data-testid="store-salesperson__download-report__date-range__value"]';
    this.popup_export_salesperson_file_format_label = '[data-testid="store-salesperson__download-report__file-format__label"]';
    this.popup_export_salesperson_file_format_value = '[data-testid="store-salesperson__download-report__file-format__value"]';
    this.popup_export_salesperson_download_button = '[data-testid="store-salesperson__download-report__button__primary"]';
    this.popup_export_salesperson_cancel_button = '[data-testid="store-salesperson__download-report__button_secondary"]';
}

async validateSalespersonPageTitle(){
    await expect(this.page.locator(this.salesperson_page_title)).toBeVisible();
    //await expect(this.page.locator(this.salesperson_breadcrumb).nth(0)).toHaveText('Toko Saya');
    await expect(this.page.locator(this.salesperson_breadcrumb).nth(1)).toHaveText('Tim Sales');
    await expect(this.page.locator(this.salesperson_page_title)).toHaveText('Tim Sales');
}

async validateListSalespersonPerformanceData(salesperson){
    // validate 5 list of dummy salesperson performance data
    await this.validateSalespersonPageTitle();
    await expect(this.page.locator(this.salesperson_list_add_button).nth(0)).toBeEnabled();

}

async validateSalespersonEmptyPage(){
    await this.validateSalespersonPageTitle();
    await expect(this.page.locator(this.salesperson_list_no_data)).toBeVisible();
    await expect(this.page.locator(this.salesperson_list_no_data)).toHaveText('Belum ada Tim Sales');
    await expect(this.page.locator(this.salesperson_list_add_button).nth(1)).toBeEnabled();
}

async validateSalespersonWithEmptyPerformanceData(salesperson){
    // validate 5 list of dummy salesperson performance data
    await expect(this.page.locator(this.salesperson_list_download_report)).toBeDisabled();
}

async clickPhoneNumberLink(){
    await this.page.locator(this.salesperson_list_phone).nth(0).click();
    // validate redirection
}

async activateSalesperson(){
    // validate inactive data
    await this.page.locator(this.salesperson_list_toggle_button).nth(0).click();
}

async deactivateSalesperson(){
    // validate active data
    await this.page.locator(this.salesperson_list_toggle_button).nth(0).click()
}

async exportSalespersonPerformanceReport(){
    await expect(this.page.locator(this.salesperson_list_download_report)).toBeEnabled();
    await this.page.locator(this.salesperson_list_download_report).click();
    await this.validatePopupDownloadReport();
    await this.page.locator(this.popup_export_salesperson_download_button).click();
    // validate snackbar
}

async clickAddSalespersonButton(){
    await this.page.locator(this.salesperson_list_add_button).nth(1).click();
    await this.page.waitForSelector(this.popup_form_salesperson_title);
    await expect(this.page.locator(this.popup_form_salesperson_title)).toHaveText('Data Sales')
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_form_salesperson_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_form_salesperson_name_field)).toBeVisible();
    await expect(this.page.locator(this.popup_form_salesperson_phone_field)).toBeVisible();
}

async validateAddSalespersonWithValidData(salesperson){
    await this.page.fill(this.popup_form_salesperson_name_field, salesperson.name);
    await this.page.fill(this.popup_form_salesperson_phone_field, salesperson.name);
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeEnabled();
    await this.page.locator(this.popup_form_salesperson_save_button).click();
}

async clickEditSalespersonButton(){
    await this.page.locator(this.salesperson_list_edit_button).nth(0).click();
    await this.page.waitForSelector(this.popup_form_salesperson_title);
    await expect(this.page.locator(this.popup_form_salesperson_title)).toHaveText('')
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_form_salesperson_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_form_salesperson_name_field)).toBeVisible();
    await expect(this.page.locator(this.popup_form_salesperson_phone_field)).toBeVisible();
}

async validateEditSalespersonWithValidData(salesperson){
    await this.page.fill(this.popup_form_salesperson_name_field, salesperson.name);
    await this.page.fill(this.popup_form_salesperson_phone_field, salesperson.name);
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeEnabled();
    await this.page.locator(this.popup_form_salesperson_save_button).click();
}

async validateAddSalespersonWithInvalidData(){
    // validate invalid data
    await this.page.fill(this.popup_form_salesperson_name_field, '');
    await this.page.fill(this.popup_form_salesperson_phone_field, '');
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeDisabled();
}

async validateEditSalespersonWithInvalidData(){
    // validate invalid data
    await this.page.fill(this.popup_form_salesperson_name_field, '');
    await this.page.fill(this.popup_form_salesperson_phone_field, '');
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeDisabled();

}

async validateAddSalespersonWithExistingData(){
    // validate invalid data
    await this.page.fill(this.popup_form_salesperson_name_field, '');
    await this.page.fill(this.popup_form_salesperson_phone_field, '');
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeDisabled();
}

async validateEditSalespersonWithExistingData(){
    // validate invalid data
    await this.page.fill(this.popup_form_salesperson_name_field, '');
    await this.page.fill(this.popup_form_salesperson_phone_field, '');
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeDisabled();
}
async validatePopupDownloadReport(){
    // popup confirm download
    await this.page.waitForSelector(this.popup_export_salesperson_title);
    await expect(this.page.locator(this.popup_export_salesperson_title)).toHaveText('');
    await expect(this.page.locator(this.popup_export_salesperson_file_format_label)).toHaveText('');
    await expect(this.page.locator(this.popup_export_salesperson_file_format_value)).toHaveText('');
    await expect(this.page.locator(this.popup_export_salesperson_date_range_label)).toHaveText('');
    await expect(this.page.locator(this.popup_export_salesperson_date_range_value)).toHaveText('');
    await expect(this.page.locator(this.popup_export_salesperson_download_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_export_salesperson_cancel_button)).toBeEnabled();
}
}

module.exports = {SalespersonPage};