const { expect } = require("@playwright/test");

class RegisterMelakaMarketPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // register form
    this.register_image = '[data-testid="register-mm__image"]';
    this.register_title_text = '[data-testid="register-mm__text__title"]';
    this.register_name_field = '[data-testid="register-mm__field__name"]';
    this.register_email_field = '[data-testid="register-mm__field__email"]';
    this.register_email_check_icon = '[data-testid="register-mm__icon__email-checked"]';
    this.register_birth_date_picker = '[data-testid="register-mm__datepicker__birthdate"]';
    this.register_password_field = '[data-testid="register-mm__field__password"]';
    this.register_confirm_password_field = '[data-testid="register-mm__field__confirm-password"]';
    this.register_account_type_title = '[data-testid="register-mm__text__choose-acount-type-title"]';
    this.register_individual_radio_button = '[data-testid="register-mm__radio-button__individual"]';
    this.register_legal_entity_radio_button = '[data-testid="register-mm__radio-button__legal-enity"]';
    // -- individual
    this.register_name_ktp_field = '[data-testid="register-mm__field__ktp-name"]';
    this.register_number_ktp_field = '[data-testid="register-mm__field__ktp-number"]';
    this.register_address_ktp_field = '[data-testid="register-mm__field__ktp-address"]';
    this.register_upload_ktp_link = '[data-testid="register-mm__text-link__upload-ktp"]';
    this.register_upload_ktp_format_requirement = '[data-testid="register-mm__text__ktp-format-req"]';
    // -- legal entity
    this.register_legal_entity_type_dropdown = '[data-testid="register-mm__dropdown__legal-entity"]';
    this.register_legal_entity_type_cv_option = '[data-testid="register-mm__dropdown-option__cv"]';
    this.register_legal_entity_type_pt_option = '[data-testid="register-mm__dropdown-option__pt"]';
    this.register_legal_entity_type_koperasi_option = '[data-testid="register-mm__dropdown-option__koperasi"]';
    this.register_legal_entity_type_lainnya_option = '[data-testid="register-mm__dropdown-option__others"]';
    this.register_nib_number_field = '[data-testid="register-mm__field__nib-number"]';
    this.register_nib_name_field = '[data-testid="register-mm__field__nib-name"]';
    this.register_nib_address_field = '[data-testid="register-mm__field__nib-address"]';
    this.register_upload_nib_link = '[data-testid="register-mm__text-link__uplaod-nib"]';
    this.register_upload_nib_format_requirement = '[data-testid="register-mm__text__nib-format-req"]';
    this.register_nib_representative_name_field = '[data-testid="register-mm__field__nib-representative-name"]';
    this.register_nib_representative_role_field = '[data-testid="register-mm__field__nib-representative-role"]';
    this.register_nib_representative_ktp_number_field = '[data-testid="register-mm__field__nib-representative-ktp-name"]';
    // tnc
    this.register_checkbox_disclaimer = '[data-testid="register-mm__checkbox__disclaimer"]';
    this.register_checkbox_disclaimer_text = '[data-testid="register-mm__text__disclaimer"]';
    this.register_checkbox_tnc = '[data-testid="register-mm__checkbox__tnc"]';
    this.register_checkbox_tnc_text = '[data-testid="register-mm__text__tnc"]';
    this.register_terms_text_link = '[data-testid="register-mm__text-link__terms"]';
    this.register_policy_text_link = '[data-testid="register-mm__text-link__policy"]';
    this.register_button = '[data-testid="register-mm__button__register"]';

    // register form error message
    this.register_name_field_error_text = '[data-testid="register-mm__text__name__error-message"]';
    this.register_email_field_error_text = '[data-testid="register-mm__text__email__error-message"]';
    this.register_birth_date_picker_error_text = '[data-testid="register-mm__text__birthdate__error-message"]';
    this.register_password_field_error_text = '[data-testid="register-mm__text__password__error-message"]';
    this.register_confirm_password_field_error_text = '[data-testid="register-mm__text__confirm-password__error-message"]';
    // -- individual
    this.register_name_ktp_field_error_text = '[data-testid="register-mm__text__ktp-name__error-message"]';
    this.register_number_ktp_field_error_text = '[data-testid="register-mm__text__ktp-number__error-message"]';
    this.register_address_ktp_field_error_text = '[data-testid="register-mm__text__ktp-address__error-message"]';
    this.register_upload_ktp_error_text= '[data-testid="register-mm__text__upload-ktp__error-message"]';
    this.register_reupload_ktp_link = '[data-testid="register-mm__text-link__reupload-ktp"]';
    // -- legal entity
    this.register_nib_number_field_error_text = '[data-testid="register-mm__text__nib-number__error-message"]';
    this.register_nib_name_field_error_text = '[data-testid="register-mm__text__nib-name__error-message"]';
    this.register_nib_address_field_error_text = '[data-testid="register-mm__text__nib-address__error-message"]';
    this.register_upload_nib_error_text = '[data-testid="register-mm__text__upload-nib__error-message"]';
    this.register_reupload_nib_link = '[data-testid="register-mm__text-link__reupload-nib"]';
    this.register_nib_representative_name_field_error_text = '[data-testid="register-mm__text__nib-representative-name__error-message"]';
    this.register_nib_representative_role_field_error_text = '[data-testid="register-mm__text__nib-representative-role__error-message"]';
    this.register_nib_representative_ktp_number_field_error_text = '[data-testid="register-mm__text__nib-representative-ktp-name__error-message"]';

    // email confirmation popup
    this.email_confirmation_popup_title = '[data-testid="register-email-confirmation__text__title"]';
    this.email_confirmation_popup_description = '[data-testid="register-email-confirmation__text__description"]';
    this.email_confirmation_popup_login_button = '[data-testid="register-email-confirmation__button__login"]';
    this.email_confirmation_popup_yes_button = '[data-testid="register-email-confirmation__button__yes"]';
    this.email_confirmation_popup_no_button = '[data-testid="register-email-confirmation__button__no"]';

    // success register popup
    this.register_success_popup__icon = '[data-testid="register-mm-success__icon__checked"]';
    this.register_success_popup__title = '[data-testid="register-mm-success__text__title"]';
    this.register_success_popup__description = '[data-testid="register-mm-success__text__description"]';
    this.register_success_popup__back_to_mm_button = '[data-testid="register-mm-success__button__back-to-mm"]';
}

async fillFormRegistrationWithValidDataAsIndividual(){

}

async fillFormRegistrationWithValidDataAsLegalEntity(){

}

async validateSuccessfullyRegistered(){

}

async validateEmailConfirmationPage(){

}

async clickRegisterWithSameEmail(){

}

async validateRegistereFormUsingSameEmail(){

}

async clickRegisterWithDifferentEmail(){

}

async validateRegistereFormUsingDifferentEmail(){

}

async validateRedirectedToLoginPage(){

}

async validateRedirectedToRegisterPage(){

}

async validateFormRegistrationWithExistingNIK(){

}

async validateFormRegistrationWithExistingNIB(){

}

async uploadKTPPhotoWithInvalidFormat(){

}

async uploadNIBPhotoWithInvalidFormat(){

}

async validateRegisterMelakaMarketFormWithInvalidInput(){

}

async openKetentuanPenggunaLink(){
    await this.page.click(this.register_terms_text_link);
    await this.page.waitForTimeout(3000);
    await expect(this.page).toHaveURL(/.*\/url/);
}

async openKebijakanPrivasiLink(){
    await this.page.click(this.register_policy_text_link);
    await this.page.waitForTimeout(3000);
    await expect(this.page).toHaveURL(/.*\/url/);
}

}
module.exports = {RegisterMelakaMarketPage};