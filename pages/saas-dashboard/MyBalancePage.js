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
    this.bank_account_section_value = '[data-testid="my-balance__bank-account-section__account-number"]';
    this.bank_account_section_value = '[data-testid="my-balance__bank-account-section__account-name"]';
    this.bank_account_section_value = '[data-testid="my-balance__bank-account-section__add-new__button"]';
    this.bank_account_section_value = '[data-testid="my-balance__bank-account-section__edit__button"]';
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

}

module.exports = {MyBalancePage};