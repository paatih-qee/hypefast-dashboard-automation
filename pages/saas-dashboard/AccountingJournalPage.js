const { expect } = require("@playwright/test");

class AccountingJournalPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_LANDINGPAGE_URL'];
    // Locators
    // Catatan Keuangan Main Page
    // -- page title
    this.journal_title= '[data-testid="journal__text__title"]';
    this.journal_description = '[data-testid="journal__text__description"]';
    // -- period filter
    this.journal_filter_period= '[data-testid="journal__icon__filter"]';
    this.journal_filter_period_title= '[data-testid="journal__text__filter-title"]';
    this.journal_filter_period_value= '[data-testid="journal__text__filter-value"]';
    // -- export csv button
    this.journal_filter_period= '[data-testid="journal__button__export-csv"]';
    // -- summary card
    this.journal_income_variable= '[data-testid="journal__text__summary-income-variable"]';
    this.journal_expense_variable= '[data-testid="journal__text__summary-expense-variable"]';
    this.journal_result_variable= '[data-testid="journal__text__summary-result-variable"]';
    this.journal_income_value= '[data-testid="journal__text__summary-income-value"]';
    this.journal_expense_value= '[data-testid="journal__text__summary-expense-value"]';
    this.journal_result_value= '[data-testid="journal__text__summary-result-value"]';
    this.journal_summary_details_button= '[data-testid="journal__button__summary-details"]';
    // -- journal details table
    this.journal_table_header_rincian= '[data-testid="journal__table__text__header-details"]';
    this.journal_table_header_income= '[data-testid="journal__table__text__header-income"]';
    this.journal_table_header_expense= '[data-testid="journal__table__text__header-expense"]';
    this.journal_table_dates= '[data-testid="journal__table__text__dates"]';
    this.journal_table_items= '[data-testid="journal__table__text__items"]';
    this.journal_table_values_income= '[data-testid="journal__table__text__incomes"]';
    this.journal_table_values_expense= '[data-testid="journal__table__text__expenses"]';
    // -- empty data
    this.journal_empty_date_image= '[data-testid="journal__img__empty-data"]';
    this.journal_empty_data_text= '[data-testid="journal__text__empty-data"]';
    // -- button tambah catatan
    this.journal_add_notes_button= '[data-testid="journal__button__add-notes"]';
    // filter popup
    this.journal_filter_title= '[data-testid="journal-filter-popup__text__title"]';
    this.journal_filter_desc= '[data-testid="journal-filter-popup__text__desc"]';
    this.journal_filter_chips_weekly= '[data-testid="journal-filter-popup__button__weekly"]';
    this.journal_filter_chips_monthly= '[data-testid="journal-filter-popup__button__monthly"]';
    this.journal_filter_date_picker_period= '[data-testid="journal-filter-popup__datepicker__period"]';
    this.journal_filter_hint_period= '[data-testid="journal-filter-popup__text__hint-period"]';
    this.journal_filter_atur_ulang_button= '[data-testid="journal-filter-popup__button__reset"]';
    this.journal_filter_terapkan_button= '[data-testid="journal-filter-popup__button__apply"]';
    // Popup disclamer
    this.journal_popup_disclaimer_title= '[data-testid="journal-disclaimer-popup__text__title"]';
    this.journal_popup_disclaimer_content= '[data-testid="journal-disclaimer-popup__text__content"]';
    this.journal_popup_disclaimer_hint= '[data-testid="journal-disclaimer-popup__text__hint"]';
    this.journal_popup_disclaimer_button= '[data-testid="journal-disclaimer-popup__button__agree"]';
    // Popup connection
    this.journal_popup_connection_image= '[data-testid="journal-connection-popup__img"]';
    this.journal_popup_connection_title= '[data-testid="journal-connection-popup__text__title"]';
    this.journal_popup_connection_desc= '[data-testid="journal-connection-popup__text__desc"]';
    this.journal_popup_connection_warning_notitifaction = '[data-testid="journal-connection-popup__warning-notification"]';
    this.journal_popup_connection_notitifaction_title = '[data-testid="journal-connection-popup__warning-notification__title"]';
    this.journal_popup_connection_notitifaction_content = '[data-testid="journal-connection-popup__warning-notification__content"]';
    this.journal_popup_connection_connect_button= '[data-testid="journal-connection-popup__button__connect"]';
    this.journal_popup_connection_add_note_button= '[data-testid="journal-connection-popup__button__add-notes"]';
    // Popup empty data
    this.journal_popup_empty_data_image= '[data-testid="journal-empty-data-popup__img"]';
    this.journal_popup_empty_data_title= '[data-testid="journal-empty-data-popup__text__title"]';
    this.journal_popup_empty_data_desc= '[data-testid="journal-empty-data-popup__text__desc"]';
    this.journal_popup_empty_data_add_note_button= '[data-testid="journal-empty-data-popup__button__add-notes"]';
    // Source option modal
    this.journal_source_option_title= '[data-testid="journal-source-option__text__title"]';
    this.journal_source_option_close= '[data-testid="journal-source-option__icon__close"]';
    this.journal_source_option_manual= '[data-testid="journal-source-option__button__manual"]';
    this.journal_source_option_import= '[data-testid="journal-source-option__button__import"]';
    // Input form general
    this.journal_form_title='[data-testid="journal-form__text__title"]';
    this.journal_form_source_title ='[data-testid="journal-form__text__source-title"]';
    this.journal_form_source_value ='[data-testid="journal-form__text__source-value"]';
    this.journal_form_change_source_link='[data-testid="journal-form__text-link__change"]';
    // -- Input form manual
    this.journal_manual_form_category_title='[data-testid="journal-manual-form__text__category-title"]';
    this.journal_manual_form_category_field='[data-testid="journal-manual-form__field__category-value"]';
    this.journal_manual_form_total_title='[data-testid="journal-manual-form__text__total-title"]';
    this.journal_manual_form_total_field='[data-testid="journal-manual-form__field__total-value"]';
    this.journal_manual_form_notes_title='[data-testid="journal-manual-form__text__notes-title"]'
    this.journal_manual_form_notes_field='[data-testid="journal-manual-form__field__notes-value"]';
    this.journal_manual_form_date_title='[data-testid="journal-manual-form__text__date-title"]';
    this.journal_manual_form_date_value='[data-testid="journal-manual-form__text__date-value"]';
    this.journal_manual_form_date_datepicker='[data-testid="journal-manual-form__datepicker__date"]';
    // -- save and cancel button form
    this.journal_form_save_button='[data-testid="journal-form__button__save"]';
    this.journal_form_cancel_button='[data-testid="journal-form__button__cancel"]';
    // -- Category
    this.journal_category_title = '[data-testid="journal-manual-form__text__select-category-title"]'
    this.journal_category_expese_subtitle = '[data-testid="journal-manual-form__text__expense-category-title"]'
    this.journal_category_harga_pokok_penjualan = '[data-testid="journal-manual-form__option__category__harga-pokok-penjualan"]';
    this.journal_category_pemasaran = '[data-testid="journal-manual-form__option__category__pemasaran"]';
    this.journal_category_transportasi = '[data-testid="journal-manual-form__option__category__transportasi"]';
    this.journal_category_sewa_kantor = '[data-testid="journal-manual-form__option__category__sewa-kantor"]';
    this.journal_category_upah_pegawai = '[data-testid="journal-manual-form__option__category__upah-pegawai"]';
    this.journal_category_biaya_lain= '[data-testid="journal-manual-form__option__category__biaya-lain"]';
    this.journal_category_income_subtitle = '[data-testid="journal-manual-form__text__income-category-title"]'
    this.journal_category_penjualan = '[data-testid="journal-manual-form__option__category__penjualan"]';
    this.journal_category_pendapatan_lain = '[data-testid="journal-manual-form__option__category__pendapatan-lain"]';
    // -- Import form
    this.journal_import_form_chips_shopee='[data-testid="journal-import-form__button__shopee]';
    this.journal_import_form_chips_tiktok='[data-testid="journal-import-form__button__tiktok]';
    this.journal_import_form_chips_tokopedia='[data-testid="journal-import-form__button__tokopedia]';
    this.journal_import_form_chips_melaka='[data-testid="journal-import-form__button__melaka]';
    this.journal_import_form_instruction_shopee='[data-testid="journal-import-form__text__instruction-shopee]';
    this.journal_import_form_instruction_tiktok='[data-testid="journal-import-form__text__instruction-tiktok]';
    this.journal_import_form_instruction_tokopedia='[data-testid="journal-import-form__text__instruction-tokopedia]';
    this.journal_import_form_instruction_melaka='[data-testid="journal-import-form__text__instruction-melaka]';
    this.journal_import_form_upload_field_title='[data-testid="journal-import-form__text__upload-field-title"]';
    this.journal_import_form_upload_filed_desc='[data-testid="journal-import-form__text__upload-field-desc"]';
    this.journal_import_form_filename='[data-testid="journal-import-form__text__filename"]';
    this.journal_import_form_change_file_button='[data-testid="journal-import-form__button__change-file"]';
    this.journal_import_form_filename_hint='[data-testid="journal-import-form__text__filename-hint"]';
    // Popup Cancel Confirmation
    this.journal_popup_cancel_confirmation_title= '[data-testid="journal-cancel-confirm-popup__text__title"]';
    this.journal_popup_cancel_confirmation_desc= '[data-testid="journal-cancel-confirm-popup__text__desc"]';
    this.journal_popup_cancel_confirmation_continue= '[data-testid="journal-cancel-confirm-popup__button__save"]';
    this.journal_popup_cancel_confirmation_back= '[data-testid="journal-cancel-confirm-popup__button__back"]';
    // Popup Change Source Confirmation
    this.journal_popup_change_source_title= '[data-testid="journal-change-source-popup__text__title"]';
    this.journal_popup_change_source_desc= '[data-testid="journal-change-source-popup__text__desc"]';
    this.journal_popup_change_source_save_button= '[data-testid="journal-change-source-popup__button__save-add-new"]';
    this.journal_popup_change_source_change_button= '[data-testid="journal-change-source-popup__button__change-source"]';
    // Journal summary details
    this.journal_details_period_title= '[data-testid="journal-summary-details__text__period-title"]';
    this.journal_details_period_value= '[data-testid="journal-summary-details__text__period-value"]';
    this.journal_details_selected_date_title= '[data-testid="journal-summary-details__text__selected-date-title"]';
    this.journal_details_selected_date_title= '[data-testid="journal-summary-details__text__selected-date-value"]';
    this.journal_details_export_pdf= '[data-testid="journal-summary-details__button__export-pdf"]';
    this.journal_details_total_income_variable= '[data-testid="journal-summary-details__text__total-income-variable"]';
    this.journal_details_total_income_value= '[data-testid="journal-summary-details__text__total-income-value"]';
    this.journal_details_category_income_variable= '[data-testid="journal-summary-details__text__category-income-variable"]';
    this.journal_details_category_income_value= '[data-testid="journal-summary-details__text__category-income-value"]';
    this.journal_details_total_expense_variable= '[data-testid="journal-summary-details__text__total-expense-variable"]';
    this.journal_details_total_expense_value= '[data-testid="journal-summary-details__text__total-expense-value"]';
    this.journal_details_category_expense_variable= '[data-testid="journal-summary-details__text__category-expense-variable"]';
    this.journal_details_category_expense_value= '[data-testid="journal-summary-details__text__category-expense-value"]';
    this.journal_details_result_subtitle= '[data-testid="journal-summary-details__text__result-subtitle"]';
    this.journal_details_result_tooltip_icon= '[data-testid="journal-summary-details__tooltip__icon__result-subtitle"]';
    this.journal_details_result_tooltip_message= '[data-testid="journal-summary-details__tooltip__message__result-subtitle"]';
    this.journal_details_result_gross_variable= '[data-testid="journal-summary-details__text__result-gross-variable"]';
    this.journal_details_result_gross_value= '[data-testid="journal-summary-details__text__result-gross-value"]';
    this.journal_details_result_net_variable= '[data-testid="journal-summary-details__text__result-net-variable"]';
    this.journal_details_result_net_value= '[data-testid="journal-summary-details__text__result-net-value"]';
    this.journal_details_close_button= '[data-testid="journal-summary-details__button__close"]';
    // manual notes details entry
    this.journal_entries_details_title = '[data-testid="journal-entries-details__text__title"]';
    this.journal_entries_details_category_title = '[data-testid="journal-entries-details__text__category-title"]';
    this.journal_entries_details_category_icon = '[data-testid="journal-entries-details__text__category-icon"]';
    this.journal_entries_details_marketplace = '[data-testid="journal-entries-details__text__marketplace]';
    this.journal_entries_details_marketplace_icon = '[data-testid="journal-entries-details__text__marketplace-icon"]';
    this.journal_entries_details_category_value = '[data-testid="journal-entries-details__text__category-value"]';
    this.journal_entries_details_category_label = '[data-testid="journal-entries-details__label__category-label"]';
    this.journal_entries_details_date_title = '[data-testid="journal-entries-details__text__date-title"]';
    this.journal_entries_details_date_value = '[data-testid="journal-entries-details__text__date-value"]';
    this.journal_entries_details_notes_title = '[data-testid="journal-entries-details__text__notes-title"]';
    this.journal_entries_details_notes_value = '[data-testid="journal-entries-details__text__notes-value"]';
    this.journal_entries_details_total_title = '[data-testid="journal-entries-details__text__total-title"]';
    this.journal_entries_details_total_value = '[data-testid="journal-entries-details__text__total-value"]';
    this.journal_entries_details_deduction_title = '[data-testid="journal-entries-details__text__deduction-title"]';
    this.journal_entries_details_deduction_value = '[data-testid="journal-entries-details__text__deduction-value"]';
    this.journal_entries_details_additional_info_title = '[data-testid="journal-entries-details__text__additional-title"]';
    this.journal_entries_details_additional_profit_title = '[data-testid="journal-entries-details__text__profit-title"]';
    this.journal_entries_details_additional_profit_value = '[data-testid="journal-entries-details__text__profit-value"]';
    this.journal_entries_details_additional_stock_title = '[data-testid="journal-entries-details__text__stock-title"]';
    this.journal_entries_details_additional_stock_value = '[data-testid="journal-entries-details__text__stock-value"]';
    this.journal_entries_details_order_information = '[data-testid="journal-entries-details__text__order-info"]';
    this.journal_entries_details_delete_button = '[data-testid="journal-entries-details__button__delete"]';
    this.journal_entries_details_change_button = '[data-testid="journal-entries-details__button__change"]';
    // -- confirm delete notes details entry
    this.journal_entries_details_confirm_delete_question = '[data-testid="journal-entries-details__text__question"]';
    this.journal_entries_details_confirm_delete_button = '[data-testid="journal-entries-details__button__confirm-delete"]';
    this.journal_entries_details_confirm_cancel_button = '[data-testid="journal-entries-details__button__confirm-cancel"]';
    // order notes details entry
    this.journal_entries_details_close_button = '[data-testid="journal-entries-details__button__close"]';
    this.journal_entries_details_confirm_goto_marketplace_button = '[data-testid="journal-entries-details__button__goto-connection"]';
}

async validateConnectionPopup() {
    const title = 'Koneksikan Toko Onlinemu Sekarang';
    const content = 'Koneksikan Toko Online Kamu atau Tambah catatan untuk melihat catatan keuangan.';
    const notitifaction_title = 'Perhatian!';
    const notitifaction_content = 'Setelah selesai koneksi Toko Online, data impor manual Kamu akan terganti oleh data terbaru dari koneksi Toko Onlinemu.';
    // Validate Popup connection
    await this.page.waitForSelector(this.journal_popup_connection_title)
    await expect(this.page.locator(this.journal_popup_connection_image)).toBeVisible();
    await expect(this.page.locator(this.journal_popup_connection_title)).toHaveText(title);
    await expect(this.page.locator(this.journal_popup_connection_desc)).toHaveText(content);
    await expect(this.page.locator(this.journal_popup_connection_warning_notitifaction)).toBeVisible();
    await expect(this.page.locator(this.journal_popup_connection_notitifaction_title)).toHaveText(notitifaction_title);
    await expect(this.page.locator(this.journal_popup_connection_notitifaction_content)).toHaveText(notitifaction_content);
    await expect(this.page.locator(this.journal_popup_connection_connect_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_popup_connection_add_note_button)).toBeEnabled();
}

async clickAddMarketplaceConnectionButton(){
    await this.page.click(this.journal_popup_connection_connect_button);
    await expect(this.page).toHaveURL(/.\/account\/marketplace-connections/)
}

async clickAddNotesButton(){
    await this.page.click(this.journal_popup_connection_add_note_button);
    await expect(this.page).toHaveURL(/.\/accounting\/new-entry/)
}

async validateEmptyDataPopup() {
    const title = 'Tidak ada order di Toko Online';
    const content = 'Mulai atur produk atau mulai tambah catatan keuangan.';
    // Validate Popup empty data
    await this.page.waitForSelector(this.journal_popup_connection_title)
    await expect(this.page.locator(this.journal_popup_connection_image)).toBeVisible();
    await expect(this.page.locator(this.journal_popup_connection_title)).toHaveText(title);
    await expect(this.page.locator(this.journal_popup_connection_desc)).toHaveText(content);
    await expect(this.page.locator(this.journal_popup_connection_warning_notitifaction)).not.toBeVisible();
    await expect(this.page.locator(this.journal_popup_connection_notitifaction_title)).not.toBeVisible();
    await expect(this.page.locator(this.journal_popup_connection_notitifaction_content)).not.toBeVisible();
    await expect(this.page.locator(this.journal_popup_connection_connect_button)).not.toBeVisible();
    await expect(this.page.locator(this.journal_popup_connection_add_note_button)).toBeEnabled();
}

async validateDisclaimerPopup(visibility='visible') {
    const title = 'Disclaimer';
    const content = 'Fitur catatan keuangan ini hanya menonjolkan beberapa aspek/perhitungan tertentu dari standar akuntansi sebagaimana diatur dalam Pernyataan Standar Akuntansi Keuangan (PSAK) / International Financial Reporting Standards (IFRS), dan mungkin tidak lengkap, benar, dan/atau komprehensif. Pengguna disarankan dengan tegas untuk tidak mengandalkan/mengacu kepada ringkasan/catatan keuangan ini, dan sangat disarankan untuk menghubungi penasihat profesional untuk mendapatkan layanan yang memadai dalam menghasilkan bentuk laporan keuangan yang dibakukan berdasarkan peraturan yang berlaku. Pengguna dengan ini menyatakan bahwa Pengguna akan menanggung sendiri serta membebaskan (Kami atau PT Melaka Commerce Technologies) dari segala risiko yang mungkin timbul dari penggunaan fitur catatan keuangan dan/atau catatan keuangan yang dihasilkan.';
    const hint ='*Disclaimer hanya muncul sekali';

    await this.page.waitForTimeout(1000);

    if (visibility === 'visible') {
        // Validate disclaimer popup
        await this.page.waitForSelector(this.journal_popup_disclaimer_title);
        await expect(this.page.locator(this.journal_popup_disclaimer_title)).toHaveText(title);
        await expect(this.page.locator(this.journal_popup_disclaimer_content)).toHaveText(content);
        await expect(this.page.locator(this.journal_popup_disclaimer_hint)).toHaveText(hint);
        await expect(this.page.locator(this.journal_popup_disclaimer_button)).toBeEnabled();
    } else if (visibility === 'not visible'){
        await expect(this.page.locator(this.journal_popup_disclaimer_title)).not.toBeVisible();
        await expect(this.page.locator(this.journal_popup_disclaimer_content)).not.toBeVisible();
        await expect(this.page.locator(this.journal_popup_disclaimer_hint)).not.toBeVisible();
        await expect(this.page.locator(this.journal_popup_disclaimer_button)).not.toBeVisible();
    } else {
        console.error('wrong params, it should be "visible" or "not visible"');
    }

}

async clickAgreeAndContinueDisclaimer(){
    await this.page.click(this.journal_popup_connection_add_note_button);
    await this.validateDisclaimerPopup('not visible');
}

async validateDefaultFormManualEntry(){
    var today = ''; // to do date today
    // form title
    await this.page.waitForSelector(this.journal_form_title);
    await expect(this.page.locator(this.journal_form_title)).toHaveText('Tambah Catatan');
    // validate default note source and disabled link for R1
    await expect(this.page.locator(this.journal_form_source_title)).toHaveText('Sumber Catatan');
    await expect(this.page.locator(this.journal_form_source_value)).toHaveText('Tulis Catatan Manual');
    await expect(this.page.locator(this.journal_form_change_source_link)).toBeDisabled();
    // validate default input form manual
    await expect(this.page.locator(this.journal_manual_form_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_manual_form_category_field)).toHaveText('Pilih Pengeluaran/Pemasukan');
    await expect(this.page.locator(this.journal_manual_form_total_title)).toHaveText('Total');
    await expect(this.page.locator(this.journal_manual_form_total_field)).toHaveAttribute('placeholder', 'Rp 0');
    await expect(this.page.locator(this.journal_manual_form_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_manual_form_notes_field)).toHaveAttribute('placeholder', 'Tulis keterangan')
    await expect(this.page.locator(this.journal_manual_form_date_title)).toHaveText('Tanggal');
    await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveText(today);
    // validate default save and cancel button form
    await expect(this.page.locator(this.journal_form_save_button)).toBeDisabled();
    await expect(this.page.locator(this.journal_form_cancel_button)).toBeEnabled();
}

async chooseCategories(categories){
    // categories should be following text on category option, example : "Harga Pokok Penjualan", except for "Sewa Kantor / Tempat Usaha" just mention "Sewa Kantor"
    categories = categories.replace(/\s+/g, '_').toLocaleLowerCase();
    console.log(`selected category : ${categories}`);
    // select categories
    await this.page.click(this.journal_manual_form_category_field);
    await this.validateCategoryModal();
    await this.page.click(this[`journal_category_${categories}`]);
    // validate categories already selected
    await this.waitForSelector(this.journal_manual_form_category_field);
    await expect(this.page.locator(this.journal_manual_form_category_field)).toHaveText(categories);
}

async validateSelectAllCategories(){
    let categories = ['Harga Pokok Penjualan','Pemasaran','Transportasi','Sewa Kantor','Upah Pegawai','Biaya Lainnya','Pemasukan','Pendapatan Lainnya']

    for (let i = 0; i < categories.length; i++) {
        chooseCategories(categories[i]);
    }
}

async chooseRandomCategories(){
    const categories = ['Harga Pokok Penjualan', 'Pemasaran', 'Transportasi', 'Sewa Kantor', 'Upah Pegawai', 'Biaya Lainnya', 'Pemasukan', 'Pendapatan Lainnya'];
    const category = categories[Math.floor(Math.random() * categories.length)];

    return category
}

async validateCategoryModal(){
    await this.page.waitForSelector(this.journal_category_title);
    await expect(this.page.locator(this.journal_category_title)).toHaveText('Pilih Kategori Catatan');
    // validate category expense
    await expect(this.page.locator(this.journal_category_expese_subtitle)).toHaveText('Pengeluaran');
    await expect(this.page.locator(this.journal_category_expese_subtitle)).toHaveAttribute('color','red');
    await expect(this.page.locator(this.journal_category_harga_pokok_penjualan)).toHaveText('Harga Pokok Penjualan');
    await expect(this.page.locator(this.journal_category_pemasaran)).toHaveText('Pemasaran');
    await expect(this.page.locator(this.journal_category_transportasi)).toHaveText('Transportasi');
    await expect(this.page.locator(this.journal_category_sewa_kantor)).toHaveText('Sewa Kantor / Tempat Usaha');
    await expect(this.page.locator(this.journal_category_upah_pegawai)).toHaveText('Upah Pegawai');
    await expect(this.page.locator(this.journal_category_biaya_lain)).toHaveText('Biaya Lainnya');
    // validate category income
    await expect(this.page.locator(this.journal_category_income_subtitle)).toHaveText('Pemasukan');
    await expect(this.page.locator(this.journal_category_income_subtitle)).toHaveAttribute('color','green');
    await expect(this.page.locator(this.journal_category_penjualan)).toHaveText('Penjualan');
    await expect(this.page.locator(this.journal_category_pendapatan_lain)).toHaveText('Pendapatan Lainnya');
}

async validateFillAllMandatoryFormManualEntry(entry_data){
    var today = ''; // to do date today
    // form title
    await this.page.waitForSelector(this.journal_form_title);
    await expect(this.page.locator(this.journal_form_title)).toHaveText('Tambah Catatan');
    // validate default note source and disabled link for R1
    await expect(this.page.locator(this.journal_form_source_title)).toHaveText('Sumber Catatan');
    await expect(this.page.locator(this.journal_form_source_value)).toHaveText('Tulis Catatan Manual');
    await expect(this.page.locator(this.journal_form_change_source_link)).toBeDisabled();
    // fill mandatory data
    await this.chooseCategories(entry_data.category);
    await this.page.fill(this.journal_manual_form_total_field, total);
    // validate value input form manual
    await expect(this.page.locator(this.journal_manual_form_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_manual_form_category_field)).toHaveText(entry_data.category);
    await expect(this.page.locator(this.journal_manual_form_total_title)).toHaveText('Total');
    await expect(this.page.locator(this.journal_manual_form_total_field)).toHaveText('Rp '+entry_data.total);
    await expect(this.page.locator(this.journal_manual_form_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_manual_form_notes_field)).toHaveAttribute('placeholder', entry_data.notes)
    await expect(this.page.locator(this.journal_manual_form_date_title)).toHaveText('Tanggal');
    await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveText(today);
    // validate default save and cancel button form
    await expect(this.page.locator(this.journal_form_save_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_form_cancel_button)).toBeEnabled();
}

async clickSaveEntryButton(){
    await this.page.click(this.journal_form_save_button);
}

async clickCancelEntryButton(){
    await this.page.click(this.journal_form_cancel_button);
}

async validateConfirmCancelEntryPopop(){
    const desc = 'Kamu sudah sampai setengah pengisian. Lanjutkan catatan untuk melanjutkan pengisian catatan Kamu.';

    await expect(this.page.locator(this.journal_popup_cancel_confirmation_title)).toHaveText('Batal');
    await expect(this.page.locator(this.journal_popup_cancel_confirmation_desc)).toHaveText(desc);
    await expect(this.page.locator(this.journal_popup_cancel_confirmation_continue)).toBeEnabled();
    await expect(this.page.locator(this.journal_popup_cancel_confirmation_back)).toBeEnabled();
}

async clickConfirmContinueEntryButton(){
    await this.page.click(this.journal_popup_cancel_confirmation_continue);
}

async clickConfirmDeleteEntryButton(){
    await this.page.click(this.journal_popup_cancel_confirmation_back);
}

async validateAccountingJournalPage(){
    await this.page.waitForSelector(this.journal_title);
    await expect(this.page.locator(this.journal_title)).toHaveText('Catatan Keuangan');
    await expect(this.page.locator(this.journal_description)).toHaveText('Rekapitulasi transaksi keuangan kamu dari toko online dan transaksi manual.');
    await expect(this.page.locator(this.journal_add_notes_button)).toBeEnabled();
}

async clickAddNewNotesButton(){
    await this.page.click(this.journal_add_notes_button);
}

async validatePeriodValue(period=''){
    var currentMonth = ''; // to do current month helper
    period = period === '' ? currentMonth : period
    await expect(this.page.locator(this.journal_filter_period)).toBeVisible();
    await expect(this.page.locator(this.journal_filter_period_title)).toHaveText('Periode:');
    await expect(this.page.locator(this.journal_filter_period_value)).toHaveText(period);
}

async filterPeriodByMonth(period){
    await this.page.click(this.journal_filter_period);
    // validate filter popup
    await this.page.waitForSelector(this.journal_filter_title);
    await expect(this.page.locator(this.journal_filter_period_title)).toHaveText('Filter Periode Terpilih');
    await expect(this.page.locator(this.journal_filter_desc)).toHaveText('Tentukan periode catatan keuanganmu.');
    await expect(this.page.locator(this.journal_filter_hint_period)).toBeVisible();
    await expect(this.page.locator(this.journal_filter_date_picker_period)).toBeVisible();
    await expect(this.page.locator(this.journal_filter_atur_ulang_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_filter_terapkan_button)).toBeEnabled();
    // set filter (to do how to handle datepicker)
    // await this.page.click(this.journal_filter_date_picker_period);
    await this.page.fill(this.journal_filter_date_picker_period, period)
}

async validateSummaryTableIsProfit(){
    const total_income = ''; // to do dummy data
    const total_expense = ''; // to do dummy data
    const profit= ''; // to do dummy data

    // validate summary is profit
    await this.page.waitForSelector(this.journal_income_variable)
    await expect(this.page.locator(this.journal_income_variable)).toHaveText('Pemasukan');
    await expect(this.page.locator(this.journal_income_value)).toHaveText(total_income);
    await expect(this.page.locator(this.journal_income_value)).toHaveAttribute('color','green');
    await expect(this.page.locator(this.journal_expense_variable)).toHaveText('Pengeluaran');
    await expect(this.page.locator(this.journal_expense_value)).toHaveText(total_expense);
    await expect(this.page.locator(this.journal_expense_value)).toHaveAttribute('color','red');
    await expect(this.page.locator(this.journal_result_variable)).toHaveText('Keuntungan');
    await expect(this.page.locator(this.journal_result_value)).toHaveText(profit);
    await expect(this.page.locator(this.journal_result_variable)).toHaveAttribute('color','green');
    await expect(this.page.locator(this.journal_result_value)).toHaveAttribute('color','green');
}

async validateSummaryTableIsLoss(){
    const total_income = ''; // to do dummy data
    const total_expense = ''; // to do dummy data
    const loss= ''; // to do dummy data

    // validate summary is profit
    await this.page.waitForSelector(this.journal_income_variable)
    await expect(this.page.locator(this.journal_income_variable)).toHaveText('Pemasukan');
    await expect(this.page.locator(this.journal_income_value)).toHaveText(total_income);
    await expect(this.page.locator(this.journal_income_value)).toHaveAttribute('color','green');
    await expect(this.page.locator(this.journal_expense_variable)).toHaveText('Pengeluaran');
    await expect(this.page.locator(this.journal_expense_value)).toHaveText(total_expense);
    await expect(this.page.locator(this.journal_expense_value)).toHaveAttribute('color','red');
    await expect(this.page.locator(this.journal_result_variable)).toHaveText('Keuntungan');
    await expect(this.page.locator(this.journal_result_value)).toHaveText(loss);
    await expect(this.page.locator(this.journal_result_variable)).toHaveAttribute('color','orange');
    await expect(this.page.locator(this.journal_result_value)).toHaveAttribute('color','orange');
}

async validateSummaryTableIsDraw(){
    const total_income = ''; // to do dummy data
    const total_expense = ''; // to do dummy data

    // validate summary is profit
    await this.page.waitForSelector(this.journal_income_variable)
    await expect(this.page.locator(this.journal_income_variable)).toHaveText('Pemasukan');
    await expect(this.page.locator(this.journal_income_value)).toHaveText(total_income);
    await expect(this.page.locator(this.journal_income_value)).toHaveAttribute('color','green');
    await expect(this.page.locator(this.journal_expense_variable)).toHaveText('Pengeluaran');
    await expect(this.page.locator(this.journal_expense_value)).toHaveText(total_expense);
    await expect(this.page.locator(this.journal_expense_value)).toHaveAttribute('color','red');
    await expect(this.page.locator(this.journal_result_variable)).toHaveText('Anda memiliki cashflow netral.');
    await expect(this.page.locator(this.journal_result_value)).toHaveText('Rp 0');
    await expect(this.page.locator(this.journal_result_variable)).toHaveAttribute('color','black');
    await expect(this.page.locator(this.journal_result_value)).toHaveAttribute('color','black');
}

async validateTableEntries(){
    // table header
    await expect(this.page.locator(this.journal_table_header_rincian)).toHaveText('Rincian');
    await expect(this.page.locator(this.journal_table_header_income)).toHaveText('Pemasukan');
    await expect(this.page.locator(this.journal_table_header_expense)).toHaveText('Pengeluaran');
    // table row
    await expect(this.page.locator(this.journal_table_dates)).toBeVisible();
    await expect(this.page.locator(this.journal_table_items)).toBeVisible();
    await expect(this.page.locator(this.journal_table_values_income)).toBeVisible();
    await expect(this.page.locator(this.journal_table_values_expense)).toBeVisible();
}

async validateEntryOnTable(entryType, entryName, entryValues){
    await this.validateTableEntries();
    if (entryType === 'Income') {
        await expect(this.page.locator(this.journal_table_items).nth(0)).toHaveText(entryName);
        await expect(this.page.locator(this.journal_table_values_income).nth(0)).toHaveText(entryValues);
    } else if (entryType === 'Expense') {
        await expect(this.page.locator(this.journal_table_items).nth(0)).toHaveText(entryName);
        await expect(this.page.locator(this.journal_table_values_expense).nth(0)).toHaveText(entryValues);
    } else {
        console.error(`${entryType} is wrong entry type, only Income or Expense allowed`);
    }
}

async validateDeletedManualEntryDetails(entry_data){
    await this.validateTableEntries();
    if (entry_data.category_type === 'Income') {
        await expect(this.page.locator(this.journal_table_items).nth(0)).not.toHaveText(entry_data.category);
        await expect(this.page.locator(this.journal_table_values_income).not.nth(0)).toHaveText(entry_data.value);
    } else if (entryType === 'Expense') {
        await expect(this.page.locator(this.journal_table_items).nth(0)).not.toHaveText(entry_data.category);
        await expect(this.page.locator(this.journal_table_values_expense).nth(0)).not.toHaveText(entry_data.value);
    } else {
        console.error(`${entryType} is wrong entry type, only Income or Expense allowed`);
    }
}

async validateManualEntryDetails(entry_data){
    // manual notes details entry
    await expect(this.page.locator(this.journal_entries_details_title)).toHaveText('Rincian Catatan');
    await expect(this.page.locator(this.journal_entries_details_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_entries_details_category_icon)).toBeVisible();
    await expect(this.page.locator(this.journal_entries_details_category_value)).toHaveText(entry_data.category);
    await expect(this.page.locator(this.journal_entries_details_category_label)).toHaveText(entry_data.category_type);
    await expect(this.page.locator(this.journal_entries_details_date_title)).toHaveText('Tanggal');
    await expect(this.page.locator(this.journal_entries_details_date_value)).toHaveText(entry_data.date);
    await expect(this.page.locator(this.journal_entries_details_note_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_entries_details_note_value)).toHaveText(entry_data.note);
    await expect(this.page.locator(this.journal_entries_details_total_title)).toHaveText('Total');
    await expect(this.page.locator(this.journal_entries_details_total_value)).toHaveText(entry_data.value);
    await expect(this.page.locator(this.journal_entries_details_delete_button)).toBeVisible();
    await expect(this.page.locator(this.journal_entries_details_change_button)).toBeVisible();
}

async clickDeleteManualEntryDetails(){
    const question = 'Apakah Kamu yakin ingin menghapus rincian ini?';
    this.page.click(this.journal_entries_details_delete_button);
    await expect(this.page.locator(this.journal_entries_details_confirm_delete_question)).toHaveText(question);
    await expect(this.page.locator(this.journal_entries_details_confirm_delete_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_entries_details_confirm_cancel_button)).toBeEnabled();
}

async clickConfirmDeleteManualEntryDetails(){
    this.page.click(this.journal_entries_details_confirm_delete_button);
}

async clickCancelDeleteManualEntryDetails(){
    this.page.click(this.journal_entries_details_confirm_cancel_button);
}

async clickChangeManualEntryDetails(){
    this.page.click(this.journal_entries_details_change_button);
}

async validateExisitingFormManualEntry(entry_data){
    var today = ''; // to do date today
    // form title
    await this.page.waitForSelector(this.journal_form_title);
    await expect(this.page.locator(this.journal_form_title)).toHaveText('Tambah Catatan');
    // validate default note source and disabled link for R1
    await expect(this.page.locator(this.journal_form_source_title)).toHaveText('Sumber Catatan');
    await expect(this.page.locator(this.journal_form_source_value)).toHaveText('Tulis Catatan Manual');
    await expect(this.page.locator(this.journal_form_change_source_link)).toBeDisabled();
    // validate value input form manual
    await expect(this.page.locator(this.journal_manual_form_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_manual_form_category_field)).toHaveText(entry_data.category);
    await expect(this.page.locator(this.journal_manual_form_total_title)).toHaveText('Total');
    await expect(this.page.locator(this.journal_manual_form_total_field)).toHaveText('Rp '+entry_data.total);
    await expect(this.page.locator(this.journal_manual_form_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_manual_form_notes_field)).toHaveAttribute('placeholder', entry_data.notes)
    await expect(this.page.locator(this.journal_manual_form_date_title)).toHaveText('Tanggal');
    await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveText(today);
    // validate default save and cancel button form
    await expect(this.page.locator(this.journal_form_save_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_form_cancel_button)).toBeEnabled();
}

async EditFormManualEntry(entry_data){
    var today = ''; // to do date today
    // form title
    await this.page.waitForSelector(this.journal_form_title);
    await expect(this.page.locator(this.journal_form_title)).toHaveText('Tambah Catatan');
    // validate default note source and disabled link for R1
    await expect(this.page.locator(this.journal_form_source_title)).toHaveText('Sumber Catatan');
    await expect(this.page.locator(this.journal_form_source_value)).toHaveText('Tulis Catatan Manual');
    await expect(this.page.locator(this.journal_form_change_source_link)).toBeDisabled();
    // fill mandatory data
    await this.chooseCategories(entry_data.category);
    await this.page.fill(this.journal_manual_form_total_field, total);
    // validate value input form manual
    await expect(this.page.locator(this.journal_manual_form_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_manual_form_category_field)).toHaveText(entry_data.category);
    await expect(this.page.locator(this.journal_manual_form_total_title)).toHaveText('Total');
    await expect(this.page.locator(this.journal_manual_form_total_field)).toHaveText('Rp '+entry_data.total);
    await expect(this.page.locator(this.journal_manual_form_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_manual_form_notes_field)).toHaveAttribute('placeholder', entry_data.notes)
    await expect(this.page.locator(this.journal_manual_form_date_title)).toHaveText('Tanggal');
    await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveText(today);
    // validate default save and cancel button form
    await expect(this.page.locator(this.journal_form_save_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_form_cancel_button)).toBeEnabled();
}

async validateOrderEntryDetails(entry_data){
    // order notes details entry
    await expect(this.page.locator(this.journal_entries_details_title)).toHaveText('Rincian Catatan');
    await expect(this.page.locator(this.journal_entries_details_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_entries_details_category_value)).toHaveText(entry_data.category);
    await expect(this.page.locator(this.journal_entries_details_marketplace_icon)).toBeVisible();
    await expect(this.page.locator(this.journal_entries_details_marketplace)).toHaveText(entry_data.marketplace);
    await expect(this.page.locator(this.journal_entries_details_category_label)).toHaveText(entry_data.category_type);
    await expect(this.page.locator(this.journal_entries_details_date_title)).toHaveText('Tanggal');
    await expect(this.page.locator(this.journal_entries_details_date_value)).toHaveText(entry_data.date);
    await expect(this.page.locator(this.journal_entries_details_note_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_entries_details_order_id)).toHaveText(entry_data.order_id);
    await expect(this.page.locator(this.journal_entries_details_invoice_id)).toHaveText(entry_data.invoice_id);
    await expect(this.page.locator(this.journal_entries_details_total_title)).toHaveText('Total Pemasukan');
    await expect(this.page.locator(this.journal_entries_details_total_value)).toHaveText(entry_data.value);
    await expect(this.page.locator(this.journal_entries_details_deduction_title)).toHaveText(`Potongan Penjualan (${entry_data.promotion_name}) & Biaya lainnya `);
    await expect(this.page.locator(this.journal_entries_details_deduction_value)).toHaveText(entry_data.deduction);
    await expect(this.page.locator(this.journal_entries_details_additional_info_title)).toHaveText('Info Tambahan');
    await expect(this.page.locator(this.journal_entries_details_additional_profit_title)).toHaveText('Profit');
    await expect(this.page.locator(this.journal_entries_details_additional_profit_value)).toHaveText(entry_data.profit);
    await expect(this.page.locator(this.journal_entries_details_additional_stock_title)).toHaveText('Stok');
    await expect(this.page.locator(this.journal_entries_details_additional_stock_value)).toHaveText(entry_data.stock);
    await expect(this.page.locator(this.journal_entries_details_order_information)).toHaveText('Kamu tidak dapat mengubah catatan yang berasal dari Impor Dokumen Toko Online.');
    await expect(this.page.locator(this.journal_entries_details_delete_button)).toBeVisible();
    await expect(this.page.locator(this.journal_entries_details_change_button)).toBeVisible();
}

async clickCloseOrderEntryDetails(){
    this.page.click(this.journal_entries_details_close_button);
}

async clickDeleteOrderEntryDetails(){
    const question = "Penghapusan data dari orderan Toko Online tidak didukung. Untuk menghapus data, lakukan diskoneksi akun Toko Online. Klik 'Ya' untuk menuju halaman manajemen koneksi Toko Online.";
    this.page.click(this.journal_entries_details_delete_button);
    await expect(this.page.locator(this.journal_entries_details_confirm_delete_question)).toHaveText(question);
    await expect(this.page.locator(this.journal_entries_details_confirm_goto_marketplace_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_entries_details_confirm_cancel_button)).toBeEnabled();

}

async clickConfirmGoToMarketplaceOrderEntryDetails(){
    this.page.click(this.journal_entries_details_confirm_goto_marketplace_button);
}

async clickCancelDeleteOrderEntryDetails(){
    this.page.click(this.journal_entries_details_confirm_cancel_button);
}

async clickChangeNoteSourceLink(){
    this.page.click(this.journal_form_change_source_link);
}
async changeNoteSource(new_source){
    await this.page.waitForSelector(this.journal_source_option_title);
    await expect(this.page.locator(this.journal_source_option_title)).toHaveText('Sumber Catatan');
    await expect(this.page.locator(this.journal_source_option_close)).toBeVisible();
    await expect(this.page.locator(this.journal_source_option_manual)).toHaveText('Tulis Catatan Manual');
    await expect(this.page.locator(this.journal_source_option_import)).toHaveText('Impor Dokumen .CSV / .XLSX');

    if ( new_source ===  'manual'){
        this.page.click(this.journal_source_option_manual);
    } else if (new_source === 'import'){
        this.page.click(this.journal_source_option_import);
    } else {
        console.error('params not available, change to "manual" or "import".')
    }
}

async validateNoteSource(new_source){
    // form title
    await this.page.waitForSelector(this.journal_form_title);
    await expect(this.page.locator(this.journal_form_title)).toHaveText('Tambah Catatan');
    // validate default note source and disabled link for R1
    await expect(this.page.locator(this.journal_form_source_title)).toHaveText('Sumber Catatan');

    if ( new_source ===  'manual'){
        await expect(this.page.locator(this.journal_form_source_value)).toHaveText('Tulis Catatan Manual');
    } else if (new_source === 'import'){
        await expect(this.page.locator(this.journal_form_source_value)).toHaveText('Impor Dokumen .CSV / .XLSX');
    } else {
        console.error('params not available, change to "manual" or "import".')
    }
}

async confirmChangeNoteSourceWithoutSaveCurrentInput(){
    // validate change note source confirmation modal
    await this.page.waitForSelector(this.journal_popup_change_source_title);
    await expect(this.page.locator(this.journal_popup_change_source_title)).toHaveText('Kamu yakin mau ganti catatan?');
    await expect(this.page.locator(this.journal_popup_change_source_desc)).toHaveText('Dengan mengganti sumber catatan, catatan saat ini tidak akan tersimpan. Simpan dan tambah baru untuk menyimpan catatan.');
    await expect(this.page.locator(this.journal_popup_change_source_save_button)).toHaveText('Simpan dan Tambah Baru');
    await expect(this.page.locator(this.journal_popup_change_source_change_button)).toHaveText('Ganti Sumber Catatan');
    await expect(this.page.locator(this.journal_popup_change_source_save_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_popup_change_source_change_button)).toBeEnabled();
    // click ganti sumber catatan button
    this.page.click(this.journal_popup_change_source_change_button);
}

async confirmChangeNoteSourceAndSaveCurrentInput(){
    // validate change note source confirmation modal
    await this.page.waitForSelector(this.journal_popup_change_source_title);
    await expect(this.page.locator(this.journal_popup_change_source_title)).toHaveText('Kamu yakin mau ganti catatan?');
    await expect(this.page.locator(this.journal_popup_change_source_desc)).toHaveText('Dengan mengganti sumber catatan, catatan saat ini tidak akan tersimpan. Simpan dan tambah baru untuk menyimpan catatan.');
    await expect(this.page.locator(this.journal_popup_change_source_save_button)).toHaveText('Simpan dan Tambah Baru');
    await expect(this.page.locator(this.journal_popup_change_source_change_button)).toHaveText('Ganti Sumber Catatan');
    await expect(this.page.locator(this.journal_popup_change_source_save_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_popup_change_source_change_button)).toBeEnabled();
    // click simpan dan tambah baru button
    this.page.click(this.journal_popup_change_source_save_button);
}

async validateInstruction(marketplace){
    // TO DO NEXT PR
}
async uploadOrderEntriesFile(marketplace){
    // TO DO NEXT PR
}
async validateUploadSuccess(){
    // TO DO NEXT PR
}


}
module.exports = {AccountingJournalPage};