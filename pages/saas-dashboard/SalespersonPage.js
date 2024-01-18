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
    this.salesperson_list_status = '[data-testid="store-salesperson__status"]';
    this.salesperson_list_toggle_button = '[data-testid="store-salesperson__button__activate-salesperson"]';
    this.salesperson_list_edit_button = '[data-testid="store-salesperson__button__edit-salesperson"] > svg';
    this.salesperson_list_download_report = '[data-testid="store-salesperson__button__download-report"]';
    this.salesperson_list_add_button = '[data-testid="store-salesperson__button__add__salesperson"]';
    this.salesperson_list_no_data = '[data-testid="store-salesperson__no-data"]';
    // popup add or edit salesperson data
    this.popup_form_salesperson_title = '[data-testid="store-salesperson__salesperson-form__title"]';
    this.popup_form_salesperson_name_field = '[data-testid="store-salesperson__salesperson-form__input__name"]';
    this.popup_form_salesperson_phone_field = '[data-testid="store-salesperson__salesperson-form__input__phone"]';
    this.popup_form_salesperson_email_field = '[data-testid="__input__email"]' //new
    this.popup_form_salesperson_save_button = '[data-testid="store-salesperson__salesperson-form__button__primary"]';
    this.popup_form_salesperson_cancel_button = '[data-testid="store-salesperson__salesperson-form__button__secondary"]';
    this.popup_form_salesperson_name_error = '[data-testid="store-salesperson__salesperson-form__input__name__error"]';
    this.popup_form_salesperson_phone_error = '[data-testid="store-salesperson__salesperson-form__input__phone__error"]';
    this.popup_form_salesperson_email_error = '[data-testid="__input__email__error"]' //new
    // popup confirm download
    this.popup_export_salesperson_title = '[data-testid="store-salesperson__modal__download-report__title"]';
    this.popup_export_salesperson_close_icon = '[data-testid="store-salesperson__modal__download-report__close"]'
    this.popup_export_salesperson_date_range_label = '[data-testid="store-salesperson__modal__download-report__date-range"]';
    this.popup_export_salesperson_date_range_value = '[data-testid="store-salesperson__modal__download-report__date-range"] span';
    this.popup_export_salesperson_file_format_label = '[data-testid="store-salesperson__modal__download-report__file-format"]';
    this.popup_export_salesperson_file_format_value = '[data-testid="store-salesperson__modal__download-report__file-format"] span';
    this.popup_export_salesperson_download_button = '[data-testid="store-salesperson__modal__download-report__button__primary"]';
    this.popup_export_salesperson_cancel_button = '[data-testid="store-salesperson__modal__download-report__button__secondary"]';
    // snackbar
    this.success_add_snackbar = '[data-testid="store-salesperson__create-status__success-snackbar__message"]';
    this.success_edit_snackbar = '[data-testid="store-salesperson__update-status__success-snackbar__message"]';
    this.failed_add_snackbar = '[data-testid="store-salesperson__add-status__failed-snackbar__message"]';
    this.failed_edit_snackbar = '[data-testid="store-salesperson__update-status__failed-snackbar__message"]';
}

async validateSalespersonPageTitle(){
    await expect(this.page.locator(this.salesperson_page_title)).toBeVisible();
    await expect(this.page.locator(this.salesperson_page_title)).toHaveText('Tim Sales');
}

async getSalesNameInList(){
    let sales_names = [];
    // get product varian name in list
    let total_sales = await this.page.locator(this.salesperson_list_name).count();
    for (let i = 0; i < total_sales; i++)  {
        sales_names.push(await this.page.locator(this.salesperson_list_name).nth(i).textContent());
    }
    return sales_names
}

async validateListSalespersonPerformanceData(salesperson){
    // validate 5 list of dummy salesperson performance data
    await this.validateSalespersonPageTitle();
    let sales_name = await this.getSalesNameInList();
    await expect(this.page.locator(this.salesperson_list_add_button).nth(0)).toBeEnabled();
    // validate header
    await expect(this.page.getByRole('cell', { name: 'Nama' })).toBeVisible();
    await expect(this.page.getByRole('cell', { name: 'No. Handphone' })).toBeVisible();
    await expect(this.page.getByRole('cell', { name: 'Jumlah Orderan' })).toBeVisible();
    await expect(this.page.getByRole('cell', { name: 'Total Pendapatan' })).toBeVisible();
    await expect(this.page.getByRole('cell', { name: 'Status', exact: true })).toBeVisible();
    let total_sales = salesperson.length;
    for (let i = 0; i < total_sales; i++)  {
        let index = sales_name.indexOf(await salesperson[i].name);
        await expect(this.page.locator(this.salesperson_list_name).nth(index)).toHaveText(await salesperson[i].name);
        await expect(this.page.locator(this.salesperson_list_phone).nth(index)).toHaveText(await salesperson[i].phone);
        await expect(this.page.locator(this.salesperson_list_total_order).nth(index)).toHaveText(await salesperson[i].total_order);
        await expect(this.page.locator(this.salesperson_list_total_sales).nth(index)).toHaveText(await salesperson[i].total_sales);
        await expect(this.page.locator(this.salesperson_list_status).nth(index)).toHaveText(await salesperson[i].status);
        if (salesperson[i].status == 'Aktif'){
            await expect(this.page.locator(this.salesperson_list_toggle_button).nth(index)).toHaveAttribute('aria-checked','true');
            await expect(this.page.locator(this.salesperson_list_edit_button).nth(index)).toBeVisible();
        } else {
            await expect(this.page.locator(this.salesperson_list_toggle_button).nth(index)).toHaveAttribute('aria-checked','false');
            await expect(this.page.locator(this.salesperson_list_edit_button).nth(index)).not.toBeVisible();
        }
    }
}

async validateSalespersonEmptyPage(){
    await this.validateSalespersonPageTitle();
    await expect(this.page.locator(this.salesperson_list_no_data)).toBeVisible();
    await expect(this.page.locator(this.salesperson_list_no_data)).toHaveText('Belum ada Tim Sales');
    await expect(this.page.locator(this.salesperson_list_add_button).nth(0)).toBeEnabled();
}

async clickPhoneNumberLink(phone_number){
    await this.validateSalespersonPageTitle();
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.locator(this.salesperson_list_phone).nth(0).click()
      ]);
    await expect(page2).toHaveURL(`https://api.whatsapp.com/send/?phone=${phone_number}&text&type=phone_number&app_absent=0`);
    await page2.close();
}

async validateScheduleDemoButton() {
    await this.page.waitForSelector(this.schedule_demo_button);

}

async activateSalesperson(){
    // validate inactive data
    await this.page.locator(this.salesperson_list_toggle_button).nth(0).click();
}

async deactivateSalesperson(){
    // validate active data
    await this.page.locator(this.salesperson_list_toggle_button).nth(0).click()
}

async validateActivationSuccess(salesperson){
        await this.page.waitForSelector(this.success_edit_snackbar);
        await expect(this.page.locator(this.success_edit_snackbar)).toHaveText(`Sales ${salesperson.name} telah berhasil diaktifkan!`)
        // validate first row value
        await expect(this.page.locator(this.salesperson_list_name).nth(0)).toHaveText(salesperson.name);
        await expect(this.page.locator(this.salesperson_list_phone).nth(0)).toHaveText(salesperson.phone);
        await expect(this.page.locator(this.salesperson_list_total_order).nth(0)).toHaveText('0');
        await expect(this.page.locator(this.salesperson_list_total_sales).nth(0)).toHaveText('Rp0');
        await expect(this.page.locator(this.salesperson_list_status).nth(0)).toHaveText('Aktif');
        await expect(this.page.locator(this.salesperson_list_toggle_button).nth(0)).toHaveAttribute('aria-checked','true');
        await this.page.waitForSelector(this.success_edit_snackbar, { state: 'hidden' });
}

async validateDeactivationSuccess(salesperson){
    await this.page.waitForSelector(this.success_edit_snackbar);
    await expect(this.page.locator(this.success_edit_snackbar)).toHaveText(`Sales ${salesperson.name} telah berhasil dinon-aktifkan!`)
    // validate first row value
    await expect(this.page.locator(this.salesperson_list_name).nth(0)).toHaveText(salesperson.name);
    await expect(this.page.locator(this.salesperson_list_phone).nth(0)).toHaveText(salesperson.phone);
    await expect(this.page.locator(this.salesperson_list_total_order).nth(0)).toHaveText('0');
    await expect(this.page.locator(this.salesperson_list_total_sales).nth(0)).toHaveText('Rp0');
    await expect(this.page.locator(this.salesperson_list_status).nth(0)).toHaveText('Non Aktif');
    await expect(this.page.locator(this.salesperson_list_toggle_button).nth(0)).toHaveAttribute('aria-checked','false');
    await this.page.waitForSelector(this.success_edit_snackbar, { state: 'hidden' });
}

async exportSalespersonPerformanceReport(){
    await expect(this.page.locator(this.salesperson_list_download_report)).toBeEnabled();
    await this.page.locator(this.salesperson_list_download_report).click();
    await this.validatePopupDownloadReport();
    await this.page.locator(this.popup_export_salesperson_download_button).click();
    // validate snackbar blocked by DEFECT https://hypefast-it.atlassian.net/browse/SAAS-13008
}
async cancelToExportSalespersonPerformanceReport(){
    await expect(this.page.locator(this.salesperson_list_download_report)).toBeEnabled();
    await this.page.locator(this.salesperson_list_download_report).click();
    await this.page.locator(this.popup_export_salesperson_cancel_button).click();
    await this.validateSalespersonPageTitle();
}

async clickAddSalespersonButton(){
    await this.page.locator(this.salesperson_list_add_button).nth(0).click();
    await this.page.waitForSelector(this.popup_form_salesperson_title);
    await expect(this.page.locator(this.popup_form_salesperson_title)).toHaveText('Data Sales')
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_form_salesperson_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_form_salesperson_name_field)).toBeVisible();
    await expect(this.page.locator(this.popup_form_salesperson_phone_field)).toBeVisible();
    //await expect(this.page.locator(this.popup_form_salesperson_email_field)).toBeVisible();
}

async validateAddSalespersonWithValidData(salesperson){
    await this.page.fill(this.popup_form_salesperson_name_field, salesperson.name);
    await this.page.fill(this.popup_form_salesperson_phone_field, salesperson.phone);
    //await this.page.fill(this.popup_form_salesperson_email_field, salesperson.email);
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeEnabled();
    await this.page.locator(this.popup_form_salesperson_save_button).click();
}

async clickEditSalespersonButton(){
    await this.validateSalespersonPageTitle();
    await this.page.locator(this.salesperson_list_edit_button).nth(0).click();
}

async validateEditSalespersonWithValidData(salesperson){
    await this.page.waitForSelector(this.popup_form_salesperson_title);
    await expect(this.page.locator(this.popup_form_salesperson_title)).toHaveText('Data Sales')
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_form_salesperson_cancel_button)).toBeEnabled();
    await this.page.fill(this.popup_form_salesperson_name_field, salesperson.name);
    await this.page.fill(this.popup_form_salesperson_phone_field, salesperson.phone);
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeEnabled();
    await this.page.locator(this.popup_form_salesperson_save_button).click();
}

async validateAddSalespersonSuccess(salesperson){
    // validate snackbar
    await this.page.waitForSelector(this.success_add_snackbar);
    await expect(this.page.locator(this.success_add_snackbar)).toHaveText(`Tambah Sales ${salesperson.name} berhasil!`);
    await this.page.waitForTimeout(1000);
    // validate first row value
    await expect(this.page.locator(this.salesperson_list_name).nth(0)).toHaveText(await salesperson.name);
    await expect(this.page.locator(this.salesperson_list_phone).nth(0)).toHaveText('0'+await salesperson.phone);
    await expect(this.page.locator(this.salesperson_list_total_order).nth(0)).toHaveText('0');
    await expect(this.page.locator(this.salesperson_list_total_sales).nth(0)).toHaveText('Rp0');
    //await expect(this.page.locator(this.salesperson_list_status).nth(0)).toHaveText('Aktif');
    //await expect(this.page.locator(this.salesperson_list_toggle_button).nth(0)).toHaveAttribute('aria-checked','true');
    await expect(this.page.locator(this.salesperson_list_edit_button).nth(0)).toBeVisible();
}

async validateEditSalespersonSuccess(salesperson){
    // validate snackbar
    await this.page.waitForSelector(this.success_edit_snackbar);
    await expect(this.page.locator(this.success_edit_snackbar)).toHaveText('Ubah data sales berhasil!')
    // validate first row value
    await expect(this.page.locator(this.salesperson_list_name).nth(0)).toHaveText(await salesperson.name);
    await expect(this.page.locator(this.salesperson_list_phone).nth(0)).toHaveText('0'+await salesperson.phone);
    await expect(this.page.locator(this.salesperson_list_total_order).nth(0)).toHaveText('0');
    await expect(this.page.locator(this.salesperson_list_total_sales).nth(0)).toHaveText('Rp0');
    await expect(this.page.locator(this.salesperson_list_status).nth(0)).toHaveText('Aktif');
    await expect(this.page.locator(this.salesperson_list_toggle_button).nth(0)).toHaveAttribute('aria-checked','true');
    await expect(this.page.locator(this.salesperson_list_edit_button).nth(0)).toBeVisible();
}

async validateAddOrEditSalespersonWithInvalidData(){
    // validate invalid data
    await this.page.fill(this.popup_form_salesperson_name_field, 'wx');
    await this.page.fill(this.popup_form_salesperson_phone_field, '9878');
    //await this.page.fill(this.popup_form_salesperson_email_field, 'kudokiyoka');
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_form_salesperson_name_error)).toHaveText('Min. 3 karakter, maksimum 35 karakter.');
    await expect(this.page.locator(this.popup_form_salesperson_phone_error)).toHaveText('Harap isi dengan min. 6 karakter dan maks. 15 karakter.');
    //await expect(this.page.locator(this.popup_form_salesperson_email_error)).toHaveText('Format email tidak sesuai.');
    await this.page.fill(this.popup_form_salesperson_name_field, 'qwertyuiopasdfghjklzxcvbnmabcdefghij');
    await this.page.fill(this.popup_form_salesperson_phone_field, '1234567890123456');
    //await this.page.fill(this.popup_form_salesperson_email_field, 'kudokiyokagmail.com');
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_form_salesperson_name_error)).toHaveText('Min. 3 karakter, maksimum 35 karakter.');
    await expect(this.page.locator(this.popup_form_salesperson_phone_error)).toHaveText('Harap isi dengan min. 6 karakter dan maks. 15 karakter.');
    //await expect(this.page.locator(this.popup_form_salesperson_email_error)).toHaveText('Format email tidak sesuai.');
    await this.page.fill(this.popup_form_salesperson_name_field, '');
    await this.page.fill(this.popup_form_salesperson_phone_field, '');
    await this.page.fill(this.popup_form_salesperson_phone_field, '');
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_form_salesperson_name_error)).toHaveText('Wajib diisi.');
    await expect(this.page.locator(this.popup_form_salesperson_phone_error)).toHaveText('Wajib diisi.');
    //await expect(this.page.locator(this.popup_form_salesperson_email_error)).toHaveText('Wajib diisi.');
    await this.page.locator(this.popup_form_salesperson_cancel_button).click();
}

async validateEditSalespersonWithInvalidData(){
    // validate invalid data
    await this.page.fill(this.popup_form_salesperson_name_field, '');
    await this.page.fill(this.popup_form_salesperson_phone_field, '');
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeDisabled();

}

async validateInputSalespersonDataIsExist(){
    // validate snackbar
    await this.page.waitForSelector(this.failed_add_snackbar);
    await expect(this.page.locator(this.failed_add_snackbar)).toHaveText('Nama atau no. telepon sales sudah ada, mohon ganti dengan lainnya!')
}

async validateEditedSalespersonDataIsExist(){
    // validate snackbar
    await this.page.waitForSelector(this.failed_edit_snackbar);
    await expect(this.page.locator(this.failed_edit_snackbar)).toHaveText('Nama atau no. telepon sales sudah ada, mohon ganti dengan lainnya!')
}

async validateExportReportButtonDisabled(){
    await this.page.waitForSelector(this.salesperson_list_download_report);
    await expect(this.page.locator(this.salesperson_list_download_report)).toBeDisabled();
}

async validatePopupDownloadReport(){
    // popup confirm download
    await this.page.waitForSelector(this.popup_export_salesperson_title);
    await expect(this.page.locator(this.popup_export_salesperson_title)).toHaveText('Download Laporan');
    await expect(this.page.getByText('Kamu akan men-download laporan performa tim sales:')).toBeVisible();
    await expect(this.page.locator(this.popup_export_salesperson_date_range_label)).toHaveText('Periode tanggal laporan 1 tahun terakhir');
    await expect(this.page.locator(this.popup_export_salesperson_file_format_label)).toHaveText('Format file yang akan di download adalah .xls.');
    await expect(this.page.locator(this.popup_export_salesperson_download_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_export_salesperson_cancel_button)).toBeEnabled();
}
}

module.exports = {SalespersonPage};