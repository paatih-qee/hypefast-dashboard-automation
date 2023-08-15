const { expect } = require("@playwright/test");

class MyBalancePage {

constructor(page) {
    this.page = page;
    // locators
    this.page_title = '[data-testid="my-balance__title"]'
    // warning notification bar
    this.my_balance_info_notification_bar='[data-testid="my-balance__warning-notification-bar"]';
    this.my_balance_info_notification_bar_content ='[data-testid="my-balance__warning-notification-bar__content"]';
    this.my_balance_info_notification_bar_resend_link ='[data-testid="my-balance__warning-notification-bar__resend-link"]';
    // active balance
    this.active_balance_section_icon = '[data-testid="my-balance__active-balance-section__icon"]';
    this.active_balance_section_title = '[data-testid="my-balance__active-balance-section__title"]';
    this.active_balance_section_value = '[data-testid="my-balance__active-balance-section__value"]';
    this.active_balance_section_button = '[data-testid="my-balance__active-balance-section__withdraw__button"]';
    // -- tooltip
    this.active_balance_section_tooltip_message= '[data-testid="my-balance__withdraw-button__tooltip__message"]';
    // -- confirmation withdraw popup
    this.confirmation_withdraw_popup_close= '[data-testid="my-balance__confirm-withdraw-popup__close__icon"]';
    this.confirmation_withdraw_popup_title= '[data-testid="my-balance__confirm-withdraw-popup__title"]';
    this.confirmation_withdraw_popup_subtitle= '[data-testid="my-balance__confirm-withdraw-popup__subtitle"]';
    this.confirmation_withdraw_popup_active_balance_variable= '[data-testid="my-balance__confirm-withdraw-popup__active-balance__variable"]';
    this.confirmation_withdraw_popup_active_balance_value= '[data-testid="my-balance__confirm-withdraw-popup__active-balance__value"]';
    this.confirmation_withdraw_popup_service_fee_variable= '[data-testid="my-balance__confirm-withdraw-popup__service-fee__variable"]';
    this.confirmation_withdraw_popup_service_fee_value= '[data-testid="my-balance__confirm-withdraw-popup__service-fee__value"]';
    this.confirmation_withdraw_popup_withdraw_balance_variable= '[data-testid="my-balance__confirm-withdraw-popup__withdraw-balance__variable"]';
    this.confirmation_withdraw_popup_withdraw_balance_value= '[data-testid="my-balance__confirm-withdraw-popup__withdraw-balance__value"]';
    this.confirmation_withdraw_popup_bank_account= '[data-testid="my-balance__confirm-withdraw-popup__bank-account__text"]';
    this.confirmation_withdraw_popup_remaining_balance_variable= '[data-testid="my-balance__confirm-withdraw-popup__remaining-balance__variable"]';
    this.confirmation_withdraw_popup_remaining_balance_value= '[data-testid="my-balance__confirm-withdraw-popup__remaining-balance__value"]';
    this.confirmation_withdraw_popup_safety_disclaimer_icon= '[data-testid="my-balance__confirm-withdraw-popup__safety-disclaimer__icon"]';
    this.confirmation_withdraw_popup_safety_disclaimer_text= '[data-testid="my-balance__confirm-withdraw-popup__safety-disclaimer__text"]';
    this.confirmation_withdraw_popup_cancel_button= '[data-testid="my-balance__confirm-withdraw-popup__cancel__button"]';
    this.confirmation_withdraw_popup_confirm_button= '[data-testid="my-balance__confirm-withdraw-popup__confirm__button"]';
    // -- input password
    this.input_password_popup_close= '[data-testid="my-balance__input-password-popup__close__icon"]';
    this.input_password_popup_title= '[data-testid="my-balance__input-password-popup__title"]';
    this.input_password_popup_subtitle= '[data-testid="my-balance__input-password-popup__subtitle"]';
    this.input_password_popup_password_field_label= '[data-testid="my-balance__input-password-popup__password__field__label"]';
    this.input_password_popup_password_field= '[data-testid="my-balance__input-password-popup__password__field"]';
    this.input_password_popup_password_error_text= '[data-testid="my-balance__input-password-popup__password__error__text"]';
    this.input_password_popup_eye_icon= '[data-testid="my-balance__input-password-popup__eye__icon"]';
    this.input_password_popup_cancel_button= '[data-testid="my-balance__input-password-popup__cancel__button"]';
    this.input_password_popup_confirm_button= '[data-testid="my-balance__input-password-popup__confirm__button"]';
    // -- information popup
    this.withdraw_verification_info_popup_close= '[data-testid="my_balance__withdraw-verification-popup__close__icon"]';
    this.withdraw_verification_info_popup_title= '[data-testid="my_balance__withdraw-verification-popup__title"]';
    this.withdraw_verification_info_popup_content= '[data-testid="my_balance__withdraw-verification-popup__content"]';
    this.withdraw_verification_info_popup_button= '[data-testid="my_balance__withdraw-verification-popup__button"]';
    // on hold balance
    this.onhold_balance_section_icon = '[data-testid="my-balance__onhold-balance-section__icon"]';
    this.onhold_balance_section_title = '[data-testid="my-balance__onhold-balance-section__title"]';
    this.onhold_balance_section_description = '[data-testid="my-balance__onhold-balance-section__description]';
    this.onhold_balance_section_value = '[data-testid="my-balance__onhold-balance-section__value"]';
    // bank account
    this.bank_account_section_title = '[data-testid="my-balance__bank-account-section__title"]';
    this.bank_account_section_description = '[data-testid="my-balance__bank-account-section__description]';
    this.bank_account_section_account_number = '[data-testid="my-balance__bank-account-section__account-number"]';
    this.bank_account_section_account_name = '[data-testid="my-balance__bank-account-section__account-name"]';
    this.bank_account_section_add_new_button = '[data-testid="my-balance__bank-account-section__add-new__button"]';
    this.bank_account_section_edit_button = '[data-testid="my-balance__bank-account-section__edit__button"]';
    this.bank_account_section_unconfirmed_label = '[data-testid="my-balance__bank-account-section__unconfirmed__label]';
    // -- add bank popup
    this.add_account_popup_title= '[data-testid="my_balance__add-account-popup__title"]';
    this.add_account_popup_bank_dropdown_label= '[data-testid="my_balance__add-account-popup__bank__dropdown__label"]';
    this.add_account_popup_bank_dropdown= '[data-testid="my_balance__add-account-popup__bank__dropdown"]';
    this.add_account_popup_account_number_lable= '[data-testid="my_balance__add-account-popup__account-number__field__label"]';
    this.add_account_popup_account_number_field= '[data-testid="my_balance__add-account-popup__account-number__field"]';
    this.add_account_popup_account_name_label= '[data-testid="my_balance__add-account-popup__account-name__field__label"]';
    this.add_account_popup_account_name_field= '[data-testid="my_balance__add-account-popup__account-name__field"]';
    this.add_account_popup_hint_text= '[data-testid="my_balance__add-account-popup__hint__text"]';
    this.add_account_popup_error_text= '[data-testid="my_balance__add-account-popup__error__text"]';
    this.add_account_popup_cancel_button= '[data-testid="my_balance__add-account-popup__cancel__button"]';
    this.add_account_popup_save_button= '[data-testid="my_balance__add-account-popup__save__button"]';
    // -- add account verification info popup
    this.add_account_verification_info_popup_close= '[data-testid="my_balance__add-account-verification-popup__close__icon"]';
    this.add_account_verification_info_popup_title= '[data-testid="my_balance__add-account-verification-popup__title"]';
    this.add_account_verification_info_popup_content= '[data-testid="my_balance__add-account-verification-popup__content"]';
    this.add_account_verification_info_popup_button= '[data-testid="my_balance__add-account-verification-popup__button"]';
    // balance history
    this.balance_history_title= '[data-testid="my_balance__history__title"]';
    this.balance_history_subtile = '[data-testid="my_balance__history__subtitle"]';
    // -- filter balance history
    this.filter_start_date = '[data-testid="my_balance__history__start-time__datepicker"]';
    this.filter_end_date= '[data-testid="my_balance__history__end-time__datepicker"]';
    this.apply_filter_button = '[data-testid="my_balance__history__apply__button"]';
    // -- list balance history
    // -- header
    this.header_date = '[data-testid="my_balance__history__date__header"]';
    this.header_nominal = '[data-testid="my_balance__history__nominal__header"]';
    this.header_description = '[data-testid="my_balance__history__description__header"]';
    // -- empty
    this.image_no_data = '[data-testid="my_balance__history__no-data__image"]';
    this.no_data_section_title = '[data-testid="my_balance__history__no-data__title"]';
    this.no_data_section_description = '[data-testid="my_balance__history__no-data__description"]';
    // -- has data
    this.history_trx_date = '[data-testid="my_balance__history__date"]';
    this.history_trx_nominal = '[data-testid="my_balance__history__nominal__text"]';
    this.history_trx_description = '[data-testid="my_balance__history__description__text"]';
    // pagination
    this.history_data_per_page_filter = '[data-testid="my_balance__history__dropdown__data-per-page-filter"]';
    this.history_previous_page = '[data-testid="my_balance__history__icon__previous-page]';
    this.history_next_page = '[data-testid="my_balance__history__icon__next-page]';
}

async validateMyBalancePageTitle() {
    // Verify title header on header page
    await this.page.waitForSelector(this.page_title);
    await expect(this.page.locator(this.page_title)).toHaveText('Saldo Saya');
}

async validateActiveBalanceBelowLimitOrNoBankAccount(value) {
    // active balance section
    await this.validateMyBalancePageTitle();
    await this.page.waitForSelector(this.active_balance_section_value);
    await expect(this.page.locator(this.active_balance_section_icon)).toBeVisible();
    await expect(this.page.locator(this.active_balance_section_title)).toHaveText('Saldo Aktif');
    await expect(this.page.locator(this.active_balance_section_value)).toHaveText('Rp.'+value);
    await expect(this.page.locator(this.active_balance_section_button)).toBeDisabled();
}

async validateActiveBalanceAboveLimit(value) {
    // active balance section
    await this.validateMyBalancePageTitle();
    await this.page.waitForSelector(this.active_balance_section_value);
    await expect(this.page.locator(this.active_balance_section_icon)).toBeVisible();
    await expect(this.page.locator(this.active_balance_section_title)).toHaveText('Saldo Aktif');
    await expect(this.page.locator(this.active_balance_section_value)).toHaveText('Rp.'+value);
    await expect(this.page.locator(this.active_balance_section_button)).toBeEnabled();
}

async valiadateTooltipMessage(type){
    let tooltip_message = ''
    if ('no bank_account') {
        tooltip_message = 'Tambah dan verifikasi Akun Bank Tujuan Penarikan agar dapat menarik saldo.'
        await this.page.hover(this.active_balance_section_button);
        await expect(this.page.locator(this.active_balance_section_tooltip_message)).toHaveText(tooltip_message);
    } else if ('below limit balance'){
        await this.page.hover(this.active_balance_section_button);
        tooltip_message = 'Min. saldo untuk penarikan adalah Rp25.000.'
        await expect(this.page.locator(this.active_balance_section_tooltip_message)).toHaveText(tooltip_message);
    } else {
        console.log('invalid input Tooltip Message type')
    }
}

async validateOnHoldBalance(value){
    // on hold balance section
    await this.page.waitForSelector(this.onhold_balance_section_value);
    await expect(this.page.locator(this.onhold_balance_section_icon)).toBeVisible();
    await expect(this.page.locator(this.onhold_balance_section_title)).toHaveText('Saldo Tertahan');
    await expect(this.page.locator(this.onhold_balance_section_description)).toHaveText('Saldo yang belum diselesaikan proses transaksinya.');
    await expect(this.page.locator(this.onhold_balance_section_value)).toHaveText('Rp.'+value);
}

async validateNoBankAccount(){
    // bank account
    await this.page.waitForSelector(this.bank_account_section_add_new_button);
    await expect(this.page.locator(this.bank_account_section_title)).toHaveText('Akun Bank Tujuan Penarikan');
    await expect(this.page.locator(this.bank_account_section_description)).toHaveText('Akun Bank Tujuan Penarikan belum tersedia.');
    await expect(this.page.locator(this.bank_account_section_add_new_button)).toHaveText('Tambah Akun');
    await expect(this.page.locator(this.bank_account_section_add_new_button)).toBeEnabled();
}

async validateConfirmedBankAccount(data){
    // bank account
    await this.page.waitForSelector(this.bank_account_section_title);
    await expect(this.page.locator(this.bank_account_section_title)).toHaveText('Akun Bank Tujuan Penarikan');
    await expect(this.page.locator(this.bank_account_section_account_number)).toHaveText(data.account_number);
    await expect(this.page.locator(this.bank_account_section_account_name)).toHaveText(data.account_name);
    await expect(this.page.locator(this.bank_account_section_add_new_button)).not.toBeVisible();
    await expect(this.page.locator(this.bank_account_section_edit_button)).toHaveText('Ubah Akun Bank');
    await expect(this.page.locator(this.bank_account_section_edit_button)).toBeEnabled();
}

async validateUnconfirmedBankAccount(data){
    // bank account
    await this.page.waitForSelector(this.bank_account_section_title);
    await expect(this.page.locator(this.bank_account_section_title)).toHaveText('Akun Bank Tujuan Penarikan');
    await expect(this.page.locator(this.bank_account_section_account_number)).toHaveText(data.account_number);
    await expect(this.page.locator(this.bank_account_section_account_name)).toHaveText(data.account_name);
    await expect(this.page.locator(this.bank_account_section_add_new_button)).not.toBeVisible();
    await expect(this.page.locator(this.bank_account_section_edit_button)).not.toBeVisible();
    await expect(this.page.locator(this.bank_account_section_unconfirmed_label)).toHaveText('Akun bank belum terverifikasi.');
}

async validateNoMutationBalanceData(){
    // balance history
    await this.page.waitForSelector(this.balance_history_title);
    await expect(this.page.locator(this.balance_history_title)).toHaveText('Riwayat Saldo');
    await expect(this.page.locator(this.balance_history_subtile)).toHaveText('Seluruh riwayat pemasukan dan penarikan saldo aktif kamu.');
    // -- filter balance history
    await expect(this.page.locator(this.filter_start_date)).toBeVisible();
    await expect(this.page.locator(this.filter_end_date)).toBeVisible();
    await expect(this.page.locator(this.apply_filter_button)).toBeDisabled();
    // -- list balance history header
    await expect(this.page.locator(this.header_date)).toHaveText('Tanggal Transaksi');
    await expect(this.page.locator(this.header_nominal)).toHaveText('Jumlah Uang');
    await expect(this.page.locator(this.header_description)).toHaveText('Deskripsi');
    // -- empty data
    await expect(this.page.locator(this.image_no_data)).toBeVisible();
    await expect(this.page.locator(this.no_data_section_title)).toHaveText('Riwayat transaksi belum tersedia');
    await expect(this.page.locator(this.no_data_section_description)).toHaveText('Jika ada pemasukan atau penarikan saldo aktif, maka akan ditampilkan disini.');
}

async validateMutationBalanceData(data){
    // balance history
    await this.page.waitForSelector(this.balance_history_title);
    await expect(this.page.locator(this.balance_history_title)).toHaveText('Riwayat Saldo');
    await expect(this.page.locator(this.balance_history_subtile)).toHaveText('Seluruh riwayat pemasukan dan penarikan saldo aktif kamu.');
    // -- filter balance history
    await expect(this.page.locator(this.filter_start_date)).toBeVisible();
    await expect(this.page.locator(this.filter_end_date)).toBeVisible();
    await expect(this.page.locator(this.apply_filter_button)).toBeDisabled();
    // -- list balance history header
    await expect(this.page.locator(this.header_date)).toHaveText('Tanggal Transaksi');
    await expect(this.page.locator(this.header_nominal)).toHaveText('Jumlah Uang');
    await expect(this.page.locator(this.header_description)).toHaveText('Deskripsi');
    // -- validate data
    await expect(this.page.locator(this.history_trx_date).nth(data.index)).toHaveText(data.date);
    await expect(this.page.locator(this.history_trx_nominal).nth(data.index)).toHaveText(data.nominal);
    await expect(this.page.locator(this.history_trx_description).nth(data.index)).toHaveText(data.description);
}

async filterByPeriod(start_date, end_date){
    await this.page.waitForSelector(this.filter_start_date);
    await this.page.fill(this.filter_start_date, start_date);
    await this.page.fill(this.filter_end_date, end_date);
    await this.page.click(this.apply_filter_button)
}

}

module.exports = {MyBalancePage};