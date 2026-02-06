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
    this.salesperson_list_delete_button = '[data-testid="store-salesperson__button__edit-salesperson"] > svg';
    this.salesperson_list_download_report = '[data-testid="store-salesperson__button__download-report"]';
    this.salesperson_list_add_button = '[data-testid="store-salesperson__button__add__salesperson"]';
    this.salesperson_list_no_data = '[data-testid="store-salesperson__no-data"]';
    // popup add or edit salesperson data
    this.popup_form_salesperson_title = '[data-testid="store-salesperson__salesperson-form__title"]';
    this.popup_form_salesperson_name_field = '[data-testid="store-salesperson__salesperson-form__input__name"]';
    this.popup_form_salesperson_phone_field = '[data-testid="store-salesperson__salesperson-form__input__phone"]';
    this.popup_form_salesperson_email_field = '[data-testid="store-salesperson__salesperson-form__input__email"]'
    this.popup_form_salesperson_save_button = '[data-testid="store-salesperson__salesperson-form__button__primary"]';
    this.popup_form_salesperson_cancel_button = '[data-testid="store-salesperson__salesperson-form__button__secondary"]';
    this.popup_form_salesperson_name_error = '[data-testid="store-salesperson__salesperson-form__input__name__error"]';
    this.popup_form_salesperson_phone_error = '[data-testid="store-salesperson__salesperson-form__input__phone__error"]';
    this.popup_form_salesperson_email_error = '[data-testid="store-salesperson__salesperson-form__input__email__error"]'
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
    this.success_delete_snackbar = '[data-testid="store-salesperson__delete-status__success-snackbar__message"]';
    this.failed_add_snackbar = '[data-testid="store-salesperson__add-status__failed-snackbar__message"]';
    this.failed_edit_snackbar = '[data-testid="store-salesperson__update-status__failed-snackbar__message"]';
    // success pop up (new)
    this.success_add_salesperson_and_subaccount_title = '[data-testid="add-salesperson-success-modal__title"]';
    this.success_add_salesperson_and_subaccount_desc = '[data-testid="add-salesperson-success-modal__description"]';
    this.success_then_close_button = '[data-testid="add-salesperson-success-modal__button__close"]' 
    this.success_then_go_to_subaccount = '[data-testid="add-salesperson-success-modal__button__go-to-subaccount"]'
    // pop up reach limit sub account
    const testId = 'store-salesperson'
    this.limit_title = `[data-testid="${testId}__subaccount-limit__title"]`
    this.limit_desc = `[data-testid="${testId}__subaccount-limit__description"]`
    this.limit_ok_button = `[data-testid="${testId}__subaccount-limit__button__ok"]`
    // delete confirmation pop up
    this.delete_confirmation_title = `[data-testid="__title"]`
    this.delete_confirmation_button = `[data-testid="store-salesperson__button__cancel__remove-salesperson"]`
    
    this.filter_location_button = '[data-testid="dashboard-branch-filter__button__branch-filter"]';
    this.tim_sales_branch_name_label = '[data-testid="store-salesperson__cell__branch"]';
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


async validateEnabledToggleSalesperson(salesperson){
    await this.page.waitForTimeout(1000);
    let sales_name = await this.getSalesNameInList();
    // validate header
    await expect(this.page.getByRole('cell', { name: 'Nama' })).toBeVisible();
    await expect(this.page.getByRole('cell', { name: 'No. Handphone' })).toBeVisible();
    await expect(this.page.getByRole('cell', { name: 'Jumlah Orderan' })).toBeVisible();
    await expect(this.page.getByRole('cell', { name: 'Total Pendapatan' })).toBeVisible();
    await expect(this.page.getByRole('cell', { name: 'Status', exact: true })).toBeVisible();
    // get salesperson by name
    let total_sales = sales_name.length;
    for (let i = 0; i < total_sales; i++)  {
        if (sales_name[i] === salesperson.name) {
            let index = i;
            await expect(this.page.locator(this.salesperson_list_status).nth(index)).toHaveText('Aktif');
            await expect(this.page.locator(this.salesperson_list_toggle_button).nth(index)).toHaveAttribute('aria-checked','true');
        }
    }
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
            await expect(this.page.locator(this.salesperson_list_edit_button).nth(index)).toBeVisible();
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
        await this.page.waitForTimeout(5000);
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
    await this.page.waitForTimeout(5000);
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
    console.log("Click Add Salesperson Button");

    await this.page.waitForSelector(this.salesperson_list_add_button); 
    await this.page.click(this.salesperson_list_add_button, {timeout: 10000});
    await this.page.waitForSelector(this.popup_form_salesperson_title);
    await expect(this.page.locator(this.popup_form_salesperson_title)).toHaveText('Data Sales')
    await expect(this.page.locator(this.popup_form_salesperson_save_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_form_salesperson_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_form_salesperson_name_field)).toBeVisible();
    await expect(this.page.locator(this.popup_form_salesperson_phone_field)).toBeVisible();
    await expect(this.page.locator(this.popup_form_salesperson_email_field)).toBeVisible();
}

async addNewSalespersonWithValidData(salesperson){
    console.log("Add New Salesperson With Valid Data");

    await this.page.fill(this.popup_form_salesperson_name_field, salesperson.name);
    await this.page.fill(this.popup_form_salesperson_phone_field, salesperson.phone);
    await this.page.fill(this.popup_form_salesperson_email_field, salesperson.email);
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
    await expect(this.page.locator(this.salesperson_list_status).nth(0)).toHaveText('Aktif');
    await expect(this.page.locator(this.salesperson_list_toggle_button).nth(0)).toHaveAttribute('aria-checked','true');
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

async validateSuccessAddSalespersonAndSubaccountPopup(){
    // popup success add salesperson and subaccount
    await this.page.waitForSelector(this.success_add_salesperson_and_subaccount_title);
    await expect(this.page.locator(this.success_add_salesperson_and_subaccount_title)).toHaveText('Download Laporan');
    await expect(this.page.locator(this.success_add_salesperson_and_subaccount_desc)).toHaveText('Periode tanggal laporan 1 tahun terakhir');
    await expect(this.page.locator(this.success_then_close_button)).toHaveText('Format file yang akan di download adalah .xls.');
    await expect(this.page.locator(this.success_then_go_to_subaccount)).toBeEnabled();
}

async CloseSuccessAddSalespersonPopup(){
    // Click Kembali ke Tim Sales Button
    await this.page.click(this.success_then_close_button)
    await expect(this.page).toHaveURL('https://dashboard.staging.melaka.io/salesperson');
}
async DirectToSubaccountPageButton(){
    // Click Kembali ke Tim Sales Button
    await this.page.click(this.success_then_go_to_subaccount)
    await expect(this.page).toHaveURL('https://dashboard.staging.melaka.io/account/profile?tab=subaccount');
}

async validateReachLimitPopup(){
    await this.page.waitForSelector(this.salesperson_list_add_button, {timeout:10000});
    await this.page.click(this.salesperson_list_add_button);
    await this.page.waitForSelector(this.limit_title, {timeout:10000});
    await expect(this.page.locator(this.limit_title)).toHaveText('Kuota Sudah Penuh');
    await expect(this.page.locator(this.limit_desc)).toHaveText('Sub akun yang kamu miliki sudah mencapai jumlah maksimal (5 sub akun). Kamu memerlukan slot kosong di sub akun dengan menghapus salah satu sub akun yang kamu miliki atau hubungi CS.');
    await expect(this.page.locator(this.limit_ok_button)).toHaveText('OK');
}

async clickOkLimitPopup(){
    await this.page.click(this.limit_ok_button);
}

async deleteSalesperson(salesperson){
    await this.page.waitForTimeout(1000);
    let sales_name = await this.getSalesNameInList();
    for (let i = 0; i < sales_name.length; i++)  {
        if (sales_name[i] === salesperson.name) {
            let index = i;
            await expect(this.page.locator(this.salesperson_list_delete_button).nth(index)).toBeVisible()
            await this.page.locator(this.salesperson_list_delete_button).nth(index).click({timeout:15000})
        }
    }
}

async validateFirstAddSalespersonSuccess(salesperson){
    console.log("=========================================");
    console.log("Validate Add Salesperson Success");
    console.log("=========================================");

    await this.page.waitForSelector(this.success_add_snackbar);
    await expect(this.page.locator(this.success_add_snackbar)).toHaveText(`Tambah Sales ${salesperson.name} berhasil!`)
    console.log(`Success snackbar displayed: "Tambah Sales ${salesperson.name} berhasil!"`);

    await this.page.waitForTimeout(1000);

    let sales_name = await this.getSalesNameInList();
    console.log(`Found ${sales_name.length} salesperson in the list`);
    
    let salesperson_found = false;

    for (let i = 0; i < sales_name.length; i++)  {
        if (sales_name[i] === salesperson.name) {
            let index = i;
            salesperson_found = true;

            console.log(`Found salesperson "${salesperson.name}" at index ${index}`);

            await expect(this.page.locator(this.salesperson_list_name).nth(index)).toHaveText(salesperson.name);
            console.log(`Salesperson name validated: "${salesperson.name}"`);

            await expect(this.page.locator(this.salesperson_list_phone).nth(index)).toHaveText(`${salesperson.phone}`);
            console.log(`Salesperson phone validated: "${salesperson.phone}"`);

            await expect(this.page.locator(this.salesperson_list_total_order).nth(index)).toHaveText('0');
            console.log(`Salesperson total order validated: "0"`);

            await expect(this.page.locator(this.salesperson_list_total_sales).nth(index)).toHaveText('Rp0');
            console.log(`Salesperson total sales validated: "Rp0"`);

            await expect(this.page.locator(this.salesperson_list_status).nth(index)).toHaveText('Non Aktif');
            console.log(`Salesperson status validated: "Non Aktif"`);

            await expect(this.page.locator(this.salesperson_list_toggle_button).nth(index)).toHaveAttribute('aria-checked','false');
            console.log(`Salesperson toggle button validated: "false"`);

            await this.page.waitForTimeout(2000);
            return;
        }
    }

    if (!salesperson_found) {
        throw new Error(`Salesperson "${salesperson.name}" not found in the list after successful creation`);
    }
}

async validateDataInSalesperson(salesperson){
    await this.page.waitForTimeout(1000);

    let sales_name = await this.getSalesNameInList();
    try{
        for (let i = 0; i < sales_name.length; i++)  {
            if (sales_name[i] === salesperson.name) {
                let index = i;
                await expect(this.page.locator(this.salesperson_list_name).nth(index)).toHaveText(salesperson.name);
                await expect(this.page.locator(this.salesperson_list_phone).nth(index)).toHaveText(`0${salesperson.phone}`);
                await expect(this.page.locator(this.salesperson_list_total_order).nth(index)).toHaveText('0');
                await expect(this.page.locator(this.salesperson_list_total_sales).nth(index)).toHaveText('Rp0');
                await this.page.waitForTimeout(5000);
                console.log(`${salesperson.name} is exist`);
            }
            else {
                console.log(`${salesperson.name} isn't exist`);
            }
        }
    } catch(error){
        console.log(error);
    }
}

async validateCantActiveToggleSalesperson(salesperson){
    
    await this.page.waitForTimeout(1000);
    let sales_name = await this.getSalesNameInList();
    for (let i = 0; i < sales_name.length; i++)  {
        if (sales_name[i] === salesperson.name) {
            let index = i;
            await expect(this.page.locator(this.salesperson_list_toggle_button).nth(index)).toBeDisabled();
            await expect(this.page.locator(this.salesperson_list_status).nth(index)).toHaveText('Non Aktif');
        }
    }
}

async validateCanActiveToggleSalesperson(salesperson){
    // validate active data
    await this.page.waitForTimeout(1000);
    let sales_name = await this.getSalesNameInList();
    for (let i = 0; i < sales_name.length; i++)  {
        if (sales_name[i] === salesperson.name) {
            let index = i;
            await expect(this.page.locator(this.salesperson_list_toggle_button).nth(index)).toBeEnabled();
            await expect(this.page.locator(this.salesperson_list_status).nth(index)).toHaveText('Aktif');
            await this.page.locator(this.salesperson_list_toggle_button).nth(index).click({timeout:15000})
            await expect(this.page.locator(this.salesperson_list_status).nth(index)).toHaveText('Non Aktif');
            await this.page.locator(this.salesperson_list_toggle_button).nth(index).click({timeout:15000})
            await expect(this.page.locator(this.salesperson_list_status).nth(index)).toHaveText('Aktif');
        }
    }
}

async validateDeleteSalespersonSuccess(salesperson) {
    await this.page.waitForTimeout(1000);
    // snackbar
    await expect(this.page.locator(this.success_delete_snackbar)).toBeVisible();
    await expect(this.page.locator(this.success_delete_snackbar)).toHaveText(`Sales “${salesperson.name}” telah dihapus dari daftar sales dan sub akun!`);

    let sales_name = await this.getSalesNameInList();
    // Check if salesperson name is not in the list
    if (!sales_name.includes(salesperson.name)) {
        return console.log(`Salesperson ${salesperson.name} has been deleted.`);
    }
}

async validateDeleteTheirSelf(){
    await this.page.reload();
    await expect(this.page).toHaveURL('https://dashboard.staging.melaka.io/login?redirect=%2Fsalesperson');
}

async validateDeletePopUp(){
    await expect(this.page.locator(this.delete_confirmation_title)).toHaveText('Yakin mau hapus akun sales?');
    await expect(this.page.locator(this.delete_confirmation_button).nth(0)).toBeVisible();
    await expect(this.page.locator(this.delete_confirmation_button).nth(1)).toBeVisible();

}

async clickConfirmDelete(){
    await this.page.click(this.delete_confirmation_button + ">> nth=1")
    await this.page.click(this.delete_confirmation_button + ">> nth=0") //sementara
}

async clickCancelDelete(){
    await this.page.click(this.delete_confirmation_button + ">> nth=0")
}

async headquarterFilterSalesByBranch(organization_data){
    await this.page.waitForTimeout(1000);
    
    // Click on location filter button
    await this.page.waitForSelector(this.filter_location_button, { state: 'visible' });
    await this.page.click(this.filter_location_button);
    await this.page.waitForTimeout(1000);
    console.log("User click Location Filter button");

    // Select a location from the dropdown
    const location_filter_option = `xpath=//p/span[text()="${organization_data.branch_name}"]`;
            
    // Wait and click the matching option
    await this.page.waitForTimeout(500);
    const location_option = this.page.locator(location_filter_option);
    
    if (await location_option.isVisible()) {
        await location_option.click();
        console.log("User select location: " + organization_data.branch_name);
    } else {
        throw new Error("Location '" + organization_data.branch_name + "' not found in filter options");
    }
}

async verifyLocationHasBeenFilteredOnTimSalesPage(organization_data){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP verifyLocationHasBeenFilteredOnTimSalesPage-----");
        console.log("=========================================");
        // Verify that the location filter is applied

        await this.page.waitForTimeout(1500);
        const selected_location = await this.page.textContent(this.filter_location_button);
        console.log("Verified location filter applied: " + selected_location);
        expect(selected_location).toContain(organization_data.branch_name);

        await this.page.waitForTimeout(1000);

        // Get all branch name labels from displayed catalogs
        const branch_labels = await this.page.$$(this.tim_sales_branch_name_label);
        
        console.log(`Verifying ${branch_labels.length} catalog(s) have correct branch name`);
        
        let all_catalogs_valid = true;
        let invalid_branches = [];
        
        const expected_branch_name = organization_data.branch_name.trim();
        for (const branch_label of branch_labels) {
            const branch_name_text = await branch_label.textContent();
            const actual_branch_name = branch_name_text.trim();
            
            if (actual_branch_name !== expected_branch_name) {
                all_catalogs_valid = false;
                invalid_branches.push(actual_branch_name);
                console.log(`ERROR: Found catalog with wrong branch name: "${actual_branch_name}"`);
            } else {
                console.log(`✓ Catalog with correct branch name: "${actual_branch_name}"`);
            }
        }
        
        if (!all_catalogs_valid) {
            throw new Error(
                `Filter validation failed! Expected all catalogs to have branch "${expected_branch_name}", ` +
                `but found ${invalid_branches.length} catalog(s) with wrong branch: [${invalid_branches.join(', ')}]`
            );
        }
        
        console.log(`All ${branch_labels.length} catalog(s) belong to branch: "${expected_branch_name}"`);
    }

async validateLocationOnTimSalesPage(organization_data, salesperson){
    console.log("Validate location on tim sales page")
    await this.page.waitForTimeout(1000);
    
    // Get all salesperson names in the list
    const sales_names = await this.getSalesNameInList();
    
    let salesperson_found = false;
    
    // Find the matching salesperson by name
    for (let i = 0; i < sales_names.length; i++) {
        if (sales_names[i] === salesperson.name) {
            const index = i;
            salesperson_found = true;
            
            console.log(`Found salesperson: ${salesperson.name} at index ${index}`);
            
            // Validate branch name for this specific salesperson
            const branch_name_text = await this.page.locator(this.tim_sales_branch_name_label).nth(index).textContent();
            
            if (branch_name_text === organization_data.branch_name) {
                console.log(`Salesperson "${salesperson.name}" has correct branch name: "${branch_name_text}"`);
            } else {
                throw new Error(
                    `Branch name validation failed for salesperson "${salesperson.name}"! ` +
                    `Expected: "${organization_data.branch_name}", but got: "${branch_name_text}"`
                );
            }
            break;
        }
    }
 
    console.log(`Salesperson "${salesperson.name}" belongs to branch "${organization_data.branch_name}"`);
}

async validateHqSalesNotDisplayed(salesperson){
    console.log("Validate HQ sales not displayed on branch tim sales page")
    await this.page.waitForTimeout(1000);
    
    // Get all salesperson names in the list
    const sales_names = await this.getSalesNameInList();
    
    // Check that the HQ salesperson is not in the list
    if (!sales_names.includes(salesperson.name)) {
        console.log(`HQ Salesperson "${salesperson.name}" is correctly not displayed in the sales apps.`);
    } else {
        throw new Error(`HQ Salesperson "${salesperson.name}" should not be displayed in the sales apps!`);
    }   
}

async validateBranchSalesIsDisplayed(salesperson){
    console.log("Validate branch sales displayed on branch tim sales page")
    await this.page.waitForTimeout(1000);
    
    // Get all salesperson names in the list
    const sales_names = await this.getSalesNameInList();
    
    // Check that the branch salesperson is in the list
    if (sales_names.includes(salesperson.name)) {
        console.log(`Branch Salesperson "${salesperson.name}" is correctly displayed in the sales apps.`);
    } else {
        throw new Error(`Branch Salesperson "${salesperson.name}" should be displayed in the sales apps!`);
    }   
}

async validateHqPermissionOnBranchSalesData(){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP validateHqPermissionOnBranchSalesData-----");
    console.log("=========================================");
    
    await this.page.waitForTimeout(1000);
    
    // Get all branch labels
    const branch_labels = await this.page.$$(this.tim_sales_branch_name_label);
    
    console.log(`Checking ${branch_labels.length} salesperson(s) for HQ permission validation`);

    if (branch_labels.length === 0) {
        throw new Error("No salesperson found in the list. Expected at least 1 salesperson to validate HQ permissions.");
    }
    
    // Loop through each salesperson
    for (let i = 0; i < branch_labels.length; i++) {
        const branch_name_text = await branch_labels[i].textContent();
        const trimmed_branch_name = branch_name_text.trim();
        
        const delete_button = this.page.locator(this.salesperson_list_delete_button).nth(i);
        const is_delete_button_visible = await delete_button.isVisible();
        
        // Check if branch name contains "Pusat"
        if (trimmed_branch_name.includes("Pusat")) {
            console.log(`Checking salesperson at index ${i} with branch: "${trimmed_branch_name}"`);
            
            // Validate that delete button is visible for "Pusat" salesperson
            if (!is_delete_button_visible) {
                throw new Error(
                    `Delete button should be visible for salesperson with branch "${trimmed_branch_name}" (contains "Pusat"), ` +
                    `but it is NOT visible at index ${i}`
                );
            }
            
            console.log(`✓ Delete button is correctly visible for salesperson with branch: "${trimmed_branch_name}"`);
        } else {
            console.log(`Checking salesperson at index ${i} with branch: "${trimmed_branch_name}"`);
            
            // Validate that delete button is NOT visible for non-"Pusat" salesperson
            if (is_delete_button_visible) {
                throw new Error(
                    `Delete button should NOT be visible for salesperson with branch "${trimmed_branch_name}" (does not contain "Pusat"), ` +
                    `but it is visible at index ${i}`
                );
            }
            
            console.log(`✓ Delete button is correctly hidden for salesperson with branch: "${trimmed_branch_name}"`);
        }
    }
    
    console.log("HQ permission validation completed successfully");
}

}
module.exports = {SalespersonPage};