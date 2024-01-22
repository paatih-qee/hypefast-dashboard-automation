const { expect } = require("@playwright/test");

class MyBalancePage {

constructor(page) {
    this.page = page;
    // locators
    this.page_title = 'p.headline-h2';
    // warning notification bar
    // this.my_balance_info_notification_bar='[data-testid="my-balance__warning-notification-bar"]';
    // this.my_balance_info_notification_bar_content ='[data-testid="my-balance__warning-notification-bar__content"]';
    // this.my_balance_info_notification_bar_resend_link ='[data-testid="my-balance__warning-notification-bar__resend-link"]';
    this.my_balance_info_notification_bar='div.bg-orange-O200';
    this.my_balance_info_notification_bar_content ='div.bg-orange-O200 p.body-b2';
    this.my_balance_info_notification_bar_resend_link ='div.bg-orange-O200 button';
    // active balance
    this.active_balance_section_icon = 'div.bg-green-G100 > svg';
    this.active_balance_section_title = '[data-testid="my-balance__deductible-balance__active__title"]';
    this.active_balance_section_currency = '[data-testid="my-balance__deductible-balance__active__currency"]';
    this.active_balance_section_value = '[data-testid="my-balance__deductible-balance__active__value"]';
    this.active_balance_section_button = '[data-testid="my-balance__deductible-balance__active__withdrawal__button__tooltip"] > span';
    this.active_balance_section_enable_button = '[data-testid="my-balance__deductible-balance__active__withdrawal__button"]';
    // -- tooltip
    this.active_balance_section_tooltip_message= '[data-testid="my-balance__deductible-balance__active__withdrawal__button__tooltip__message"]';
    // -- confirmation withdraw popup
    // this.confirmation_withdraw_popup_close= '[data-testid="my-balance__confirm-withdraw-popup__close__icon"]';
    // this.confirmation_withdraw_popup_title= '[data-testid="my-balance__confirm-withdraw-popup__title"]';
    // this.confirmation_withdraw_popup_subtitle= '[data-testid="my-balance__confirm-withdraw-popup__subtitle"]';
    // this.confirmation_withdraw_popup_active_balance_variable= '[data-testid="my-balance__confirm-withdraw-popup__active-balance__variable"]';
    // this.confirmation_withdraw_popup_active_balance_value= '[data-testid="my-balance__confirm-withdraw-popup__active-balance__value"]';
    // this.confirmation_withdraw_popup_service_fee_variable= '[data-testid="my-balance__confirm-withdraw-popup__service-fee__variable"]';
    // this.confirmation_withdraw_popup_service_fee_value= '[data-testid="my-balance__confirm-withdraw-popup__service-fee__value"]';
    // this.confirmation_withdraw_popup_withdraw_balance_variable= '[data-testid="my-balance__confirm-withdraw-popup__withdraw-balance__variable"]';
    // this.confirmation_withdraw_popup_withdraw_balance_value= '[data-testid="my-balance__confirm-withdraw-popup__withdraw-balance__value"]';
    // this.confirmation_withdraw_popup_bank_account= '[data-testid="my-balance__confirm-withdraw-popup__bank-account__text"]';
    // this.confirmation_withdraw_popup_remaining_balance_variable= '[data-testid="my-balance__confirm-withdraw-popup__remaining-balance__variable"]';
    // this.confirmation_withdraw_popup_remaining_balance_value= '[data-testid="my-balance__confirm-withdraw-popup__remaining-balance__value"]';
    // this.confirmation_withdraw_popup_safety_disclaimer_icon= '[data-testid="my-balance__confirm-withdraw-popup__safety-disclaimer__icon"]';
    // this.confirmation_withdraw_popup_safety_disclaimer_text= '[data-testid="my-balance__confirm-withdraw-popup__safety-disclaimer__text"]';
    // this.confirmation_withdraw_popup_cancel_button= '[data-testid="my-balance__confirm-withdraw-popup__cancel__button"]';
    // this.confirmation_withdraw_popup_confirm_button= '[data-testid="my-balance__confirm-withdraw-popup__confirm__button"]';
    this.confirmation_withdraw_popup_title= '[data-testid="__title"]';
    this.confirmation_withdraw_popup_subtitle= '[data-testid="__description_text"]';
    this.confirmation_withdraw_popup_active_balance_variable= '[data-testid="__active-balance__label"]';
    this.confirmation_withdraw_popup_active_balance_currency = '[data-testid="__active-balance__currency"]'
    this.confirmation_withdraw_popup_active_balance_value= '[data-testid="__active-balance__value"]';
    this.confirmation_withdraw_popup_service_fee_variable= '[data-testid="__service-fee__label"]';
    this.confirmation_withdraw_popup_service_fee_currency = '[data-testid="__service-fee__currency"]';
    this.confirmation_withdraw_popup_service_fee_value= '[data-testid="__service-fee__value"]';
    this.confirmation_withdraw_popup_withdraw_balance_variable= '[data-testid="__total-deductible__label"]';
    this.confirmation_withdraw_popup_withdraw_balance_currency= '[data-testid="__total-deductible__currency"]';
    this.confirmation_withdraw_popup_withdraw_balance_value= '[data-testid="__total-deductible__value"]';
    this.confirmation_withdraw_popup_bank_account= '[data-testid="__account__text"]';
    this.confirmation_withdraw_popup_remaining_balance_variable= 'label[for="post-deductible"]';
    this.confirmation_withdraw_popup_remaining_balance_value= 'output#post-deductible';
    this.confirmation_withdraw_popup_safety_disclaimer_icon= 'div.mt-2 svg.flex-shrink-0';
    this.confirmation_withdraw_popup_safety_disclaimer_text= '[data-testid="__disclaimer__text"]';
    this.confirmation_withdraw_popup_cancel_button= '[data-testid="__withdrawal__button"]';
    this.confirmation_withdraw_popup_confirm_button= '[data-testid="__cancel__button"]';
    // -- input password
    this.input_password_popup_close= '[data-testid="my-balance-popup__field__text__title"] ~ button';
    this.input_password_popup_title= '[data-testid="my-balance-popup__field__text__title"]';
    this.input_password_popup_subtitle= '[data-testid="my-balance-popup__field__text__content"]';
    this.input_password_popup_password_field_label= '[data-testid="my-balance-popup__field__current-password"] ~ label';
    this.input_password_popup_password_field= '[data-testid="my-balance-popup__field__current-password"]';
    this.input_password_popup_password_error_text= '[data-testid="my-balance-popup__field__current-password__error"]';
    this.input_password_popup_eye_icon= '[data-testid="my-balance__icon__eye-password"]';
    this.input_password_popup_cancel_button= '[data-testid="my-balance-popup__cancel__button"]';
    this.input_password_popup_confirm_button= '[data-testid="my-balance-popup__save__button"]';
    // -- information popup
    this.withdraw_verification_info_popup_close= '[data-testid="my_balance__withdraw-verification-popup__close__icon"]';
    this.withdraw_verification_info_popup_title= '[data-testid="my_balance__withdraw-verification-popup__title"]';
    this.withdraw_verification_info_popup_content= '[data-testid="my_balance__withdraw-verification-popup__content"]';
    this.withdraw_verification_info_popup_button= '[data-testid="my_balance__withdraw-verification-popup__button"]';
    // on hold balance
    this.onhold_balance_section_icon = 'div.bg-neutral-N100 > svg';
    this.onhold_balance_section_title = '[data-testid="my-balance__deductible-balance__pending__title"]';
    this.onhold_balance_section_description = '[data-testid="my-balance__deductible-balance__pending__description"]';
    this.onhold_balance_section_currency = '[data-testid="my-balance__deductible-balance__pending__currency"]';
    this.onhold_balance_section_value = '[data-testid="my-balance__deductible-balance__pending__value"]';
    this.onhold_balance_section_tooltip_icon = '[data-testid="my-balance__deductible-balance__pending__tooltip"]';
    this.onhold_balance_section_tooltip_message = '[data-testid="my-balance__deductible-balance__pending__tooltip__message"] > span';
    // // bank account
    // this.bank_account_section_title = '[data-testid="my-balance__account-card__title__text"]';
    // this.bank_account_section_description = '[data-testid="my-balance__bank-account-section__description]';
    // this.bank_account_section_account_number = '[data-testid="my-balance__bank-account-section__account-number"]';
    // this.bank_account_section_account_name = '[data-testid="my-balance__bank-account-section__account-name"]';
    // this.bank_account_section_add_new_button = '[data-testid="my-balance__bank-account-section__add-new__button"]';
    // this.bank_account_section_edit_button = '[data-testid="my-balance__bank-account-section__edit__button"]';
    // this.bank_account_section_unconfirmed_label = '[data-testid="my-balance__bank-account-section__unconfirmed__label]';
    // bank account
    this.bank_account_section_title = '[data-testid="my-balance__account-card__title__text"]';
    this.bank_account_section_description = '[data-testid="my-balance__account-card__empty-account__text"]';
    this.bank_account_section_account_number = '[data-testid="my-balance__account-card__account-number__text"]';
    this.bank_account_section_account_bank_name = '[data-testid="my-balance__account-card__account-bank__text"]';
    this.bank_account_section_account_holder_name = '[data-testid="my-balance__account-card__account-name__text"]';
    this.bank_account_section_add_new_button = '[data-testid="my-balance__account-card__create__button"]';
    this.bank_account_section_edit_button = '[data-testid="my-balance__account-card__update__button"]';
    this.bank_account_section_edit_icon = '[data-testid="my-balance__account-card__update__icon-button"]';
    this.bank_account_section_unconfirmed_label = '[data-testid="my-balance__account-card__unverified__label"]';
    this.bank_account_section_bank_account_info = 'div.flex > p.body-b1';
    // -- add bank popup
    this.add_account_popup_title= 'my-balance__account-popup__title';
    this.add_account_popup_bank_dropdown_label= '[data-testid="my-balance__account-popup__bank__dropdown"] label > span';
    this.add_account_popup_bank_dropdown= 'my-balance__account-popup__bank__dropdown';
    this.add_account_popup_account_number_lable= '[data-testid="my-balance__account-popup__account-number"] label > span';
    this.add_account_popup_account_number_field= 'my-balance__account-popup__account-number';
    this.add_account_popup_account_number_error = 'my-balance__account-popup__account-number__error';
    this.add_account_popup_account_name_label= '[data-testid="my_balance__account-popup__account-name__field__label"]';
    this.add_account_popup_account_name_field= 'my-balance__account-popup__account-name';
    this.add_account_popup_account_name_error = 'my-balance__account-popup__account-name__error';
    this.add_account_popup_hint_text= '[data-testid="my_balance__account-popup__hint__text"]';
    this.add_account_popup_error_text= '[data-testid="my_balance__account-popup__error__text"]';
    this.add_account_popup_cancel_button= 'my-balance__account-popup__cancel__button';
    this.add_account_popup_save_button= 'my-balance__account-popup__save__button';
    this.add_account_existing_bank = 'my-balance__account-popup__bank__text'
    this.add_account_existing_number = 'my-balance__account-popup__account-number__text'
    this.add_account_existing_holder_name = 'my-balance__account-popup__account-name__text'
    // // -- add account verification info popup
    // this.add_account_verification_info_popup_close= '[data-testid="my_balance__add-account-verification-popup__close__icon"]';
    // this.add_account_verification_info_popup_title= '[data-testid="my_balance__add-account-verification-popup__title"]';
    // this.add_account_verification_info_popup_content= '[data-testid="my_balance__add-account-verification-popup__content"]';
    // this.add_account_verification_info_popup_button= '[data-testid="my_balance__add-account-verification-popup__button"]';
    // // -- add account verification info popup
    this.add_account_verification_info_popup_close= 'button[data-testid="__close"]';
    this.add_account_verification_info_popup_title= 'div > h2[data-testid="__title"]';
    this.add_account_verification_info_popup_content= 'text=Harap cek email dan lakukan verifikasi maks. 24 jam dari waktu penambahan atau pengubahan akun bank.';
    this.add_account_verification_info_popup_button= '//button/span[contains(text(),"OK")]';
    // balance history
    // this.balance_history_title= '[data-testid="my_balance__history__title"]';
    // this.balance_history_subtile = '[data-testid="my_balance__history__subtitle"]';
    // balance history
    this.balance_history_title= '//div//h4[contains(text(),"Riwayat Saldo")]';
    this.balance_history_subtile = '//div//p[contains(text(),"Seluruh riwayat pemasukan dan penarikan saldo aktif kamu.")]';
    // -- filter balance history
    // this.filter_start_date = '[data-testid="my_balance__history__start-time__datepicker"]';
    // this.filter_end_date= '[data-testid="my_balance__history__end-time__datepicker"]';
    // this.apply_filter_button = '[data-testid="my_balance__history__apply__button"]';
    this.filter_start_date = 'input[name="startDate"]';
    this.filter_end_date= 'input[name="endDate"]';
    this.apply_filter_button = 'button[type="submit"]';
    // -- list balance history
    // -- header
    this.header_date = '[data-testid="my_balance__history__date__header"]';
    this.header_nominal = '[data-testid="my_balance__history__nominal__header"]';
    this.header_description = '[data-testid="my_balance__history__description__header"]';
    // -- empty
    this.image_no_data = '[data-testid="my_balance__history__image__empty-state"]';
    this.no_data_section_title = '[data-testid="my_balance__history__title__empty-state"]';
    this.no_data_section_description = '[data-testid="my_balance__history__description__empty-state"]';
    // -- has data
    // this.history_trx_date = '[data-testid="my_balance__history__date"]';
    // this.history_trx_nominal = '[data-testid="my_balance__history__nominal__text"]';
    // this.history_trx_description = '[data-testid="my_balance__history__description__text"]';
    this.history_trx_date = '[data-testid="__date"]:visible'
    this.history_trx_nominal = '[data-testid="__nominal__text"]'
    this.history_trx_description = '[data-testid="description__text"] > p.body-b2'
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
    await expect(this.page.locator(this.active_balance_section_currency)).toHaveText('Rp');
    await expect(this.page.locator(this.active_balance_section_value)).toHaveText(value.toString());
    await expect(this.page.locator(this.active_balance_section_button+'[disabled]')).toBeVisible();
}

async validateActiveBalanceAboveLimit(value) {
    // active balance section
    await this.validateMyBalancePageTitle();
    await this.page.waitForSelector(this.active_balance_section_value);
    await expect(this.page.locator(this.active_balance_section_icon)).toBeVisible();
    await expect(this.page.locator(this.active_balance_section_title)).toHaveText('Saldo Aktif');
    await expect(this.page.locator(this.active_balance_section_currency)).toHaveText('Rp');
    await expect(this.page.locator(this.active_balance_section_value)).toHaveText(value.toString());
}

async valiadateWithdrawButtonActive(){
    await expect(this.page.locator(this.active_balance_section_enable_button)).toBeEnabled();
}

async valiadateTooltipMessage(type){
    let tooltip_message = ''
    if (type === 'no bank account') {
        tooltip_message = 'Tambah dan verifikasi Akun Bank Tujuan Penarikan agar dapat menarik saldo.'
        await this.page.click(this.active_balance_section_button);
        await expect(this.page.locator(this.active_balance_section_tooltip_message)).toHaveText(tooltip_message);
    } else if (type === 'below limit balance'){
        await this.page.click(this.active_balance_section_button);
        tooltip_message = 'Min. saldo untuk penarikan adalah Rp25.000.'
        await expect(this.page.locator(this.active_balance_section_tooltip_message)).toHaveText(tooltip_message);
    } else {
        console.error(type)
    }
}

async validateOnHoldBalance(value){
    // on hold balance section
    await this.page.waitForSelector(this.onhold_balance_section_value);
    await expect(this.page.locator(this.onhold_balance_section_icon)).toBeVisible();
    await expect(this.page.locator(this.onhold_balance_section_title)).toHaveText('Saldo Tertahan');
    await expect(this.page.locator(this.onhold_balance_section_description)).toHaveText('Saldo yang belum diselesaikan proses transaksinya.');
    await expect(this.page.locator(this.onhold_balance_section_currency)).toHaveText('Rp');
    await expect(this.page.locator(this.onhold_balance_section_value)).toHaveText(value.toString());
}

async validateTooltipOnHoldBalance(){
    await this.page.click(this.onhold_balance_section_tooltip_icon);
    await expect(this.page.locator(this.onhold_balance_section_tooltip_message)).toHaveText('Saldo yang belum diselesaikan proses transaksinya.');
}

async validateNoBankAccount(){
    // bank account
    await this.page.waitForTimeout(1000);
    await this.page.waitForSelector(this.bank_account_section_add_new_button);
    await expect(this.page.locator(this.bank_account_section_title)).toHaveText('Akun Bank Tujuan Penarikan');
    await expect(this.page.locator(this.bank_account_section_description)).toHaveText('Akun Bank Tujuan Penarikan belum tersedia.');
    await expect(this.page.locator(this.bank_account_section_add_new_button)).toHaveText('Tambah Akun');
    await expect(this.page.locator(this.bank_account_section_add_new_button)).toBeEnabled();
}

async validateConfirmedBankAccount(data){
    try {
        // bank account
        await this.page.waitForTimeout(5000);
        await this.page.waitForSelector(this.bank_account_section_edit_button, {timeout:30000});
        await expect(this.page.locator(this.bank_account_section_title)).toHaveText('Akun Bank Tujuan Penarikan');
        await expect(this.page.locator(this.bank_account_section_account_number)).toHaveText(data.number);
        await expect(this.page.locator(this.bank_account_section_account_bank_name)).toHaveText(data.bank);
        await expect(this.page.locator(this.bank_account_section_account_holder_name)).toHaveText(data.name);
        await expect(this.page.locator(this.bank_account_section_add_new_button)).not.toBeVisible();
        await expect(this.page.locator(this.bank_account_section_edit_button)).toHaveText('Ubah Akun');
        await expect(this.page.locator(this.bank_account_section_edit_button)).toBeEnabled();
    } catch (error) {
        await this.page.reload();
        // bank account
        await this.page.waitForTimeout(5000);
        await this.page.waitForSelector(this.bank_account_section_edit_button, {timeout:30000});
        await expect(this.page.locator(this.bank_account_section_title)).toHaveText('Akun Bank Tujuan Penarikan');
        await expect(this.page.locator(this.bank_account_section_account_number)).toHaveText(data.number);
        await expect(this.page.locator(this.bank_account_section_account_bank_name)).toHaveText(data.bank);
        await expect(this.page.locator(this.bank_account_section_account_holder_name)).toHaveText(data.name);
        await expect(this.page.locator(this.bank_account_section_add_new_button)).not.toBeVisible();
        await expect(this.page.locator(this.bank_account_section_edit_button)).toHaveText('Ubah Akun');
        await expect(this.page.locator(this.bank_account_section_edit_button)).toBeEnabled();
    }
}

async validateUnconfirmedBankAccount(data){
    // bank account
    await this.page.waitForTimeout(5000);
    await this.page.waitForSelector(this.bank_account_section_title);
    await expect(this.page.locator(this.bank_account_section_title)).toHaveText('Akun Bank Tujuan Penarikan');
    await expect(this.page.locator(this.bank_account_section_account_number)).toHaveText(data.number);
    await expect(this.page.locator(this.bank_account_section_account_bank_name)).toHaveText(data.bank);
    await expect(this.page.locator(this.bank_account_section_account_holder_name)).toHaveText(data.name);
    await expect(this.page.locator(this.bank_account_section_add_new_button)).not.toBeVisible();
    await expect(this.page.locator(this.bank_account_section_edit_button)).not.toBeVisible();
    await expect(this.page.locator(this.bank_account_section_unconfirmed_label)).toHaveText('Akun bank belum terverifikasi.');
}

async validateNoMutationBalanceData(){
    // -- empty data
    await expect(this.page.locator(this.image_no_data)).toBeVisible();
    await expect(this.page.locator(this.no_data_section_title)).toHaveText('Riwayat transaksi belum tersedia');
    await expect(this.page.locator(this.no_data_section_description)).toHaveText('Jika ada pemasukan atau penarikan saldo aktif, maka akan ditampilkan disini.');
}

async validateBalanceHistorySection(){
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
}

async validateMutationBalanceData(data){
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

async clickAddBankAccount(){
    await this.page.waitForSelector(this.bank_account_section_add_new_button);
    await this.page.click(this.bank_account_section_add_new_button);
}

async clickEditBankAccount(){
    await this.page.waitForSelector(this.bank_account_section_edit_button);
    await this.page.waitForTimeout(2000);
    await this.page.click(this.bank_account_section_edit_button);
}

async validateValidInputBankAccount(query, bank_account){
    await this.page.waitForSelector(this.add_account_popup_bank_dropdown_label);
    await expect(this.page.getByTestId(this.add_account_popup_title)).toHaveText('Tambah Akun Bank Tujuan Penarikan');
    await expect(this.page.locator(this.add_account_popup_bank_dropdown_label)).toHaveText('Bank');
    await this.inputAccountBankNumber(bank_account.number);
    await this.inputAccountBankName(bank_account.name);
    await this.selectBank(query, bank_account.bank);
    await expect(this.page.getByTestId(this.add_account_popup_save_button)).toBeVisible();
}

async validateInvalidInputBankAccount(){
    await this.page.waitForSelector(this.add_account_popup_bank_dropdown_label);
    await expect(this.page.getByTestId(this.add_account_popup_title)).toHaveText('Tambah Akun Bank Tujuan Penarikan');
    await expect(this.page.locator(this.add_account_popup_bank_dropdown_label)).toHaveText('Bank');
    await this.selectBank('Mandiri', 'Bank Mandiri');
    await this.inputAccountBankNumber('90898499');
    await this.inputAccountBankNumber('');
    await expect(this.page.getByTestId(this.add_account_popup_account_number_error)).toHaveText('Wajib diisi.');
    await this.inputAccountBankName('Testing Account');
    await this.inputAccountBankName('');
    await expect(this.page.getByTestId(this.add_account_popup_account_name_error)).toHaveText('Wajib diisi.')
    await this.page.getByTestId(this.add_account_popup_cancel_button).click();
}

async validateInvalidInputEditBankAccount(bank_account){
    await this.page.waitForSelector(this.add_account_popup_bank_dropdown_label);
    await expect(this.page.getByTestId(this.add_account_popup_title)).toHaveText('Ubah Akun Bank Tujuan Penarikan');
    await expect(this.page.locator(this.add_account_popup_bank_dropdown_label)).toHaveText('Bank');
    await expect(this.page.locator('[data-testid="__label"]')).toHaveText('Akun Tujuan Saat Ini');
    await expect(this.page.getByTestId(this.add_account_existing_bank)).toHaveText(bank_account.bank);
    await expect(this.page.getByTestId(this.add_account_existing_number)).toHaveText(bank_account.number);
    await expect(this.page.getByTestId(this.add_account_existing_holder_name)).toHaveText(bank_account.name);
    await this.selectBank('Mandiri', 'Bank Mandiri');
    await this.inputAccountBankNumber('90898499');
    await this.inputAccountBankNumber('');
    await expect(this.page.getByTestId(this.add_account_popup_account_number_error)).toHaveText('Wajib diisi.');
    await this.inputAccountBankName('Testing Account');
    await this.inputAccountBankName('');
    await expect(this.page.getByTestId(this.add_account_popup_account_name_error)).toHaveText('Wajib diisi.')
    await this.page.getByTestId(this.add_account_popup_cancel_button).click();
}

async selectBank(query, bank_account){
    await this.page.waitForTimeout(2000);
    await this.page.getByTestId(this.add_account_popup_bank_dropdown).click();
    await this.page.getByPlaceholder('Cari').click();
    await this.page.getByPlaceholder('Cari').fill(query);
    await this.page.getByText(bank_account, { exact: true }).click();
}

async inputAccountBankNumber(input){
    await this.page.getByTestId(this.add_account_popup_account_number_field).click();
    await this.page.getByTestId(this.add_account_popup_account_number_field).fill(input);
}

async inputAccountBankName(input){
    await this.page.getByTestId(this.add_account_popup_account_name_field).click();
    await this.page.getByTestId(this.add_account_popup_account_name_field).fill(input);
}

async clickSaveBankAccount(){
    await this.page.getByTestId(this.add_account_popup_save_button).click();
}

async inputValidPassword(password){
    await this.page.waitForSelector(this.input_password_popup_title);
    await expect(this.page.locator(this.input_password_popup_title)).toHaveText('Masukkan Kata Sandi');
    await expect(this.page.locator(this.input_password_popup_subtitle)).toHaveText('Untuk melanjutkan penambahan atau pengubahan akun bank, harap masukan kata sandi Melaka kamu:');
    await this.page.click(this.input_password_popup_password_field);
    await this.page.fill(this.input_password_popup_password_field, password);
    await expect(this.page.locator(this.input_password_popup_password_field)).toHaveAttribute('type', 'password');
    await this.page.click(this.input_password_popup_eye_icon);
    await expect(this.page.locator(this.input_password_popup_password_field)).toHaveAttribute('type', 'text');
    await this.page.click(this.input_password_popup_confirm_button);
}

async inputInvalidPassword(){
    await this.page.waitForSelector(this.input_password_popup_title);
    await expect(this.page.locator(this.input_password_popup_title)).toHaveText('Masukkan Kata Sandi');
    await expect(this.page.locator(this.input_password_popup_subtitle)).toHaveText('Untuk melanjutkan penambahan atau pengubahan akun bank, harap masukan kata sandi Melaka kamu:');
    await this.page.click(this.input_password_popup_password_field);
    await this.page.fill(this.input_password_popup_password_field, 'INVALIDPASSWORDHAHA');
    await this.page.click(this.input_password_popup_confirm_button);
    await this.page.waitForSelector(this.input_password_popup_password_error_text);
    await expect(this.page.locator(this.input_password_popup_password_error_text)).toHaveText('Kata sandi tidak valid.');
    await this.page.click(this.input_password_popup_cancel_button);
}

async confirmBankAccountVerificationInformation(){
    await this.page.waitForSelector(this.add_account_verification_info_popup_title , {timeout:20000});
    await expect(this.page.locator(this.add_account_verification_info_popup_title)).toHaveText('Verifikasi Akun Bank Kamu');
    await expect(this.page.locator(this.add_account_verification_info_popup_content)).toHaveText('Harap cek email dan lakukan verifikasi maks. 24 jam dari waktu penambahan atau pengubahan akun bank.');
    await expect(this.page.locator(this.add_account_verification_info_popup_button)).toBeVisible();
    await this.page.click(this.add_account_verification_info_popup_button);
}

async validateNotificationBarToConfirmBankAccount(){
    await this.page.waitForSelector(this.my_balance_info_notification_bar , {timeout:20000});
    await expect(this.page.locator(this.my_balance_info_notification_bar_content)).toHaveText('Harap cek email dan lakukan verifikasi maks. 24 jam dari waktu pengubahan akun bank.');
    await expect(this.page.locator(this.my_balance_info_notification_bar_resend_link)).toHaveText('KIRIM ULANG LINK');
}

async clickResendLinkToConfirmBankAccount(){
    await this.page.click(this.my_balance_info_notification_bar_resend_link);
    await expect(this.page.locator(this.my_balance_info_notification_bar_resend_link)).toContainText('KIRIM ULANG LINK');
    await expect(this.page.locator(this.my_balance_info_notification_bar_resend_link)).not.toHaveText('KIRIM ULANG LINK');
    await this.page.waitForTimeout(10000);
}

async validateInputEditBankAccount(query, bank_account_edited, bank_account){
    await this.page.waitForSelector(this.add_account_popup_bank_dropdown_label);
    await expect(this.page.getByTestId(this.add_account_popup_title)).toHaveText('Ubah Akun Bank Tujuan Penarikan');
    await expect(this.page.locator(this.add_account_popup_bank_dropdown_label)).toHaveText('Bank');
    await expect(this.page.locator('[data-testid="__label"]')).toHaveText('Akun Tujuan Saat Ini');
    await expect(this.page.getByTestId(this.add_account_existing_bank)).toHaveText(bank_account.bank);
    await expect(this.page.getByTestId(this.add_account_existing_number)).toHaveText(bank_account.number);
    await expect(this.page.getByTestId(this.add_account_existing_holder_name)).toHaveText(bank_account.name);
    await this.selectBank(query, bank_account_edited.bank);
    await this.inputAccountBankNumber(bank_account_edited.number);
    await this.inputAccountBankName(bank_account_edited.name);
    await expect(this.page.getByTestId(this.add_account_popup_save_button)).toBeVisible();
}

async validateWithdrawBalanceDetailsPopup(balance,bank_account,fee){
    const desc = 'Kamu akan menarik seluruh saldo aktif yang kamu miliki, berikut ini perinciannya:'
    const disc = 'Tak perlu khawatir, penarikan saldo dijamin AMAN dan saldo akan dikirimkan ke Akun Bank Tujuan Penarikan yang sudah kamu simpan.'
    // deduct balance value
    const balanceInt = parseInt(balance.replace('.', ''));
    const feeInt = parseInt(fee.replace('.', ''));
    const deductInt = balanceInt - feeInt;
    const deductStr = deductInt.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const bank = `${bank_account.bank} - ${bank_account.number} a/n ${bank_account.name}`;

    await this.page.waitForSelector(this.confirmation_withdraw_popup_title);
    await expect(this.page.locator(this.confirmation_withdraw_popup_title)).toHaveText('Konfirmasi Tarik Saldo');
    await expect(this.page.locator(this.confirmation_withdraw_popup_subtitle)).toHaveText(desc);
    await expect(this.page.locator(this.confirmation_withdraw_popup_active_balance_variable)).toHaveText('Saldo Aktif Saat Ini');
    await expect(this.page.locator(this.confirmation_withdraw_popup_active_balance_currency)).toHaveText('Rp');
    await expect(this.page.locator(this.confirmation_withdraw_popup_active_balance_value)).toHaveText(balance);
    await expect(this.page.locator(this.confirmation_withdraw_popup_service_fee_variable)).toHaveText('Biaya Layanan');
    await expect(this.page.locator(this.confirmation_withdraw_popup_service_fee_currency)).toHaveText('- Rp');
    await expect(this.page.locator(this.confirmation_withdraw_popup_service_fee_value)).toHaveText(fee);
    await expect(this.page.locator(this.confirmation_withdraw_popup_withdraw_balance_variable)).toHaveText('Saldo yang Akan dikirim ke Akun Bank Tujuan Penarikan');
    await expect(this.page.locator(this.confirmation_withdraw_popup_withdraw_balance_value)).toHaveText(deductStr);
    await expect(this.page.locator(this.confirmation_withdraw_popup_bank_account)).toHaveText(bank);
    await expect(this.page.locator(this.confirmation_withdraw_popup_remaining_balance_variable)).toHaveText('Saldo Aktif Setelah Penarikan');
    await expect(this.page.locator(this.confirmation_withdraw_popup_remaining_balance_value)).toHaveText('Rp 0');
    await expect(this.page.locator(this.confirmation_withdraw_popup_safety_disclaimer_icon)).toBeVisible()
    await expect(this.page.locator(this.confirmation_withdraw_popup_safety_disclaimer_text)).toHaveText(disc);
    await expect(this.page.locator(this.confirmation_withdraw_popup_cancel_button)).toBeVisible();
    await expect(this.page.locator(this.confirmation_withdraw_popup_confirm_button)).toBeVisible();
}

async clickCancelWithdrawBalance(){
    await this.page.waitForSelector(this.confirmation_withdraw_popup_cancel_button);
    await this.page.click(this.confirmation_withdraw_popup_cancel_button);
}

async clickWithdrawBalance(){
    await this.page.waitForSelector(this.active_balance_section_enable_button);
    await this.page.click(this.active_balance_section_enable_button);
}

}

module.exports = {MyBalancePage};