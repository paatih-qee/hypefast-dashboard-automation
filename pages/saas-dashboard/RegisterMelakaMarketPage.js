const { expect } = require("@playwright/test");
const { LoginPage } = require("./LoginPage");

class RegisterMelakaMarketPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.loginPage = new LoginPage(this.page);
    // register form
    this.register_image = 'span~img';
    this.register_title_text = 'form > div.mb-1';
    this.register_name_field = '[data-testid="register-mm__field__name"]';
    this.register_email_field = '[data-testid="register-mm__field__email"]';
    this.register_email_value = '[data-testid="register-mm__field__email"] > div:nth-child(2)';
    this.register_email_check_icon = 'input ~ button > svg';
    this.register_birth_date_picker = '[data-testid="register-mm__datepicker__birthdate"]';
    this.register_password_field = '[data-testid="register-mm__field__password"]';
    this.register_confirm_password_field = '[data-testid="register-mm__field__confirm-password"]';
    this.register_account_type_title = '[data-testid="register-mm__text__choose-acount-type-title"]';
    this.register_individual_radio_button = '[data-testid="register-mm__radio-button__individual"]';
    this.register_legal_entity_radio_button = '[data-testid="register-mm__radio-button__legal-entity"]';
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
    this.register_checkbox_age = '[data-testid="register-mm__checkbox__age"]';
    this.register_checkbox_age_text = '[data-testid="register-mm__text__age"]';
    this.register_terms_text_link = '[data-testid="register-mm__text-link__terms"]';
    this.register_policy_text_link = '[data-testid="register-mm__text-link__policy"]';
    this.register_checkbox_saas_tnc = '[data-testid="register-mm__checkbox__tnc__app"]';
    this.register_checkbox_saas_tnc_text = '[data-testid="register-mm__text__tnc__app"]';
    this.register_button = '[data-testid="register-mm__button__register"]';
    this.register_terms_text_link = '[data-testid="register-mm__text-link__terms"]';
    this.register_policy_text_link = '[data-testid="register-mm__text-link__policy"]';
    this.register_melaka_app_terms_text_link = '[data-testid="register-mm__text-link__terms__app"]';
    this.register_melaka_app__policy_text_link = '[data-testid="register-mm__text-link__policy__app"]';

    // register form error message
    this.register_name_field_error_text = '[data-testid="register-mm__field__name__error"]';
    this.register_email_field_error_text = '[data-testid="register-mm__field__email__error"]';
    this.register_birth_date_picker_error_text = '[data-testid="register-mm__field__birthdate__error"]';
    this.register_password_field_error_text = '[data-testid="register-mm__field__password__error"]';
    this.register_confirm_password_field_error_text = '[data-testid="register-mm__field__confirm-password__error"]';
    // -- individual
    this.register_name_ktp_field_error_text = '[data-testid="register-mm__field__ktp-name__error"]';
    this.register_number_ktp_field_error_text = '[data-testid="register-mm__field__ktp-number__error"]';
    this.register_address_ktp_field_error_text = '[data-testid="register-mm__field__ktp-address__error"]';
    this.register_upload_ktp_error_text= '[data-testid="register-mm__field__upload-ktp__error"]';
    this.register_reupload_ktp_link = '[data-testid="register-mm__text-link__reupload-ktp"]';
    // -- legal entity
    this.register_nib_number_field_error_text = '[data-testid="register-mm__field__nib-number__error"]';
    this.register_nib_name_field_error_text = '[data-testid="register-mm__field__nib-name__error"]';
    this.register_nib_address_field_error_text = '[data-testid="register-mm__field__nib-address__error"]';
    this.register_upload_nib_error_text = '[data-testid="register-mm__field__upload-nib__error"]';
    this.register_reupload_nib_link = '[data-testid="register-mm__text-link__reupload-nib"]';
    this.register_nib_representative_name_field_error_text = '[data-testid="register-mm__field__nib-representative-name__error"]';
    this.register_nib_representative_role_field_error_text = '[data-testid="register-mm__field__nib-representative-role__error"]';
    this.register_nib_representative_ktp_number_field_error_text = '[data-testid="register-mm__field__nib-representative-ktp-name__error"]';

    // email confirmation popup
    this.email_confirmation_popup_title = '[data-testid="register-email-confirmation__text__title"]';
    this.email_confirmation_popup_description = '[data-testid="register-email-confirmation__text__description"]';
    this.email_confirmation_popup_login_button = '[data-testid="register-email-confirmation__button__login"]';
    this.email_confirmation_popup_yes_button = '[data-testid="register-email-confirmation__button__yes"]';
    this.email_confirmation_popup_no_button = '[data-testid="register-email-confirmation__button__no"]';

    // success register popup
    this.register_success_page_icon = '[data-testid="register-mm-success__icon__checked"] >> nth=1 ';
    this.register_success_page_title = '[data-testid="register-mm-success__text__title"]:visible';
    this.register_success_page_description = '[data-testid="register-mm-success__text__description"]:visible';
    this.register_success_page_password_field = '[data-testid="register-mm__field__password"]';
    this.register_success_page_eye_button = '[data-testid="register-mm__icon__eye-password"]';
    this.register_success_page_error_password = '[data-testid="register-mm__field__password__error"]';
    this.register_success_page_back_to_mm_button = '[data-testid="register-mm-success__button__back-to-mm"]:visible';
}

async validateRegisterFormTitle(){
    await this.page.waitForSelector(this.register_image);
    await expect(this.page.locator(this.register_image)).toBeVisible();
    await expect(this.page.locator(this.register_title_text )).toHaveText('Registrasi Melaka Market');
}

async uploadKTPPhoto(filePath){
    await this.page.locator(this.register_upload_ktp_link).setInputFiles(filePath);
}

async uploadNIBPhoto(filePath){
    await this.page.locator(this.register_upload_nib_link).setInputFiles(filePath);
}

async checkDisclaimerAndClickRegister(){
    const disclaimer = 'Dengan ini saya menyatakan bahwa setiap dan seluruh data yang saya isi adalah benar, akurat, dan termutakhir.';
    const tnc_n_policy = 'Dengan ini saya telah membaca, memahami, dan menyetujui untuk tunduk dan terikat kepada setiap dan seluruh Ketentuan Penggunaan dan Kebijakan Privasi dari Melaka Market tanpa terkecuali.'
    const age = 'Saya menyatakan bahwa saya sudah berumur 21 tahun.';
    const saas_tnc_n_policy = 'Dengan ini saya telah membaca, memahami, dan menyetujui untuk tunduk dan terikat kepada setiap dan seluruh Ketentuan Penggunaan dan Kebijakan Privasi dari Melaka App tanpa terkecuali.'

    // await this.page.click(this.register_checkbox_age);
    await this.page.click(this.register_checkbox_disclaimer);
    await this.page.click(this.register_checkbox_tnc);
    await this.page.click(this.register_checkbox_saas_tnc);
    // await expect(this.page.locator(this.register_checkbox_age_text)).toHaveText(age);
    await expect(this.page.locator(this.register_checkbox_disclaimer_text)).toHaveText(disclaimer);
    await expect(this.page.locator(this.register_checkbox_tnc_text)).toHaveText(tnc_n_policy);
    await expect(this.page.locator(this.register_checkbox_saas_tnc_text)).toHaveText(saas_tnc_n_policy);
    // click register
    await expect(this.page.locator(this.register_button)).toBeEnabled();
    await this.page.click(this.register_button);
    await this.page.waitForTimeout(5000);
}

async fillFormRegistrationWithValidDataAsIndividual(user){
    const upload_rules = 'Wajib dalam format .jpg, .png, .pdfUkuran file maksimal 5MB'
    const filePath = './utils/source-files/add01.png';
    // validate register form title
    await this.validateRegisterFormTitle();
    // fill registration form
    await this.page.click(this.register_name_field);
    await this.page.fill(this.register_name_field, await user.name);
    await this.page.click(this.register_email_field);
    await this.page.fill(this.register_email_field, await user.email);
    // birth date not in MVP release
    await this.page.click(this.register_password_field);
    await this.page.fill(this.register_password_field, await user.password);
    await this.page.click(this.register_confirm_password_field);
    await this.page.fill(this.register_confirm_password_field, await user.password);
    await expect(this.page.locator(this.register_account_type_title)).toHaveText('Saya mendaftar sebagai:');
    await this.page.click(this.register_individual_radio_button);
    // fill detail individual (Updated Toggle)
    // await this.page.click(this.register_name_ktp_field);
    // await this.page.fill(this.register_name_ktp_field, await user.name);
    // await this.page.click(this.register_number_ktp_field);
    // await this.page.fill(this.register_number_ktp_field, await user.nik);
    // await this.page.click(this.register_address_ktp_field);
    // await this.page.fill(this.register_address_ktp_field, await user.address_ktp);
    // await expect(this.page.locator(this.register_upload_ktp_link)).toBeVisible();
    // await expect(this.page.locator(this.register_upload_ktp_format_requirement)).toHaveText(upload_rules);
    // await this.uploadKTPPhoto(filePath);
    await expect(this.page.locator(this.register_button)).toBeDisabled();
}

async fillFormRegistrationWithValidDataWithExistingEmail(user){
    const upload_rules = 'Wajib dalam format .jpg, .png, .pdfUkuran file maksimal 5MB'
    const filePath = './utils/source-files/add01.png';

    await expect(this.page.locator(this.register_account_type_title)).toHaveText('Saya mendaftar sebagai:');
    await this.page.click(this.register_individual_radio_button);
    // fill detail individual
    // await this.page.click(this.register_name_ktp_field);
    // await this.page.fill(this.register_name_ktp_field, await user.name);
    // await this.page.click(this.register_number_ktp_field);
    // await this.page.fill(this.register_number_ktp_field, await user.nik);
    // await this.page.click(this.register_address_ktp_field);
    // await this.page.fill(this.register_address_ktp_field, await user.address_ktp);
    // await expect(this.page.locator(this.register_upload_ktp_link)).toBeVisible();
    // await expect(this.page.locator(this.register_upload_ktp_format_requirement)).toHaveText(upload_rules);
    // await this.uploadKTPPhoto(filePath);
    await expect(this.page.locator(this.register_button)).toBeDisabled();
}

async fillFormRegistrationWithValidDataAsLegalEntity(user){
    const upload_rules = 'Wajib dalam format .jpg, .png, .pdfUkuran file maksimal 5MB'
    const filePath = './utils/source-files/add01.png';
    // validate register form title
    await this.validateRegisterFormTitle();
    // fill registration form
    await this.page.click(this.register_name_field);
    await this.page.fill(this.register_name_field, await user.name);
    await this.page.click(this.register_email_field);
    await this.page.fill(this.register_email_field, await user.email);
    // birth date not in MVP release
    await this.page.click(this.register_password_field);
    await this.page.fill(this.register_password_field, await user.password);
    await this.page.click(this.register_confirm_password_field);
    await this.page.fill(this.register_confirm_password_field, await user.password);
    await expect(this.page.locator(this.register_account_type_title)).toHaveText('Saya mendaftar sebagai:');
    await this.page.click(this.register_legal_entity_radio_button);
    await this.page.click(this.register_legal_entity_type_dropdown);
    await this.page.click(this.register_legal_entity_type_pt_option);
    await this.page.click(this.register_nib_number_field);
    await this.page.fill(this.register_nib_number_field, await user.nib_number);
    await this.page.click(this.register_nib_name_field);
    await this.page.fill(this.register_nib_name_field, await user.name);
    await this.page.click(this.register_nib_address_field);
    await this.page.fill(this.register_nib_address_field, await user.address_nib);
    await this.page.click(this.register_nib_address_field);
    await this.page.fill(this.register_nib_address_field, await user.address_nib);
    // representative
    await this.page.click(this.register_nib_representative_name_field);
    await this.page.fill(this.register_nib_representative_name_field, await user.name);
    await this.page.click(this.register_nib_representative_role_field);
    await this.page.fill(this.register_nib_representative_role_field, await user.role);
    await this.page.click(this.register_nib_representative_ktp_number_field);
    await this.page.fill(this.register_nib_representative_ktp_number_field, await user.nik);
    await expect(this.page.locator(this.register_upload_nib_link)).toBeVisible();
    await expect(this.page.locator(this.register_upload_nib_format_requirement)).toHaveText(upload_rules);
    await this.uploadNIBPhoto(filePath);
    await expect(this.page.locator(this.register_button)).toBeDisabled();
}

async validateSuccessfullyRegistered(){
    // success register popup
    await this.page.waitForSelector(this.register_success_page_icon);
    await expect(this.page.locator(this.register_success_page_icon)).toBeVisible();
    await expect(this.page.locator(this.register_success_page_title)).toHaveText('Registrasi Melaka Market berhasil!');
    await expect(this.page.locator(this.register_success_page_description)).toHaveText('Kamu dapat langsung menggunakan data-data yang telah kamu daftarkan untuk masuk ke akun Melaka Market.');
    await expect(this.page.locator(this.register_success_page_back_to_mm_button)).toBeVisible();
    await expect(this.page.locator(this.register_success_page_back_to_mm_button)).toHaveText('Ke Melaka Market');
    await this.page.click(this.register_success_page_back_to_mm_button);
    await this.validateRedirectedToMelakaMarket();
}

async validateEmailConfirmationPage(email){
    // email confirmation popup
    await this.page.waitForSelector(this.email_confirmation_popup_title);
    await expect(this.page.locator(this.email_confirmation_popup_title)).toHaveText('Email-mu sudah terdaftar!');
    await expect(this.page.locator(this.email_confirmation_popup_description)).toContainText('Kami mendeteksi email yang kamu masukkan telah terdaftar di Melaka Omnichannel. Daftar Melaka Market dengan email');
    await expect(this.page.locator(this.email_confirmation_popup_description)).toContainText(email+'?');
    await expect(this.page.locator(this.email_confirmation_popup_yes_button)).toHaveText('Ya, daftar dengan email yang sama');
    await expect(this.page.locator(this.email_confirmation_popup_no_button)).toHaveText('Tidak, daftar dengan email baru');
}

async clickRegisterWithSameEmail(){
    await this.page.click(this.email_confirmation_popup_yes_button);
}

async validateRegistereFormUsingSameEmail(email){
    // validate register form title
    await this.validateRegisterFormTitle();
    // fill registration form
    await expect(this.page.locator(this.register_name_field)).not.toBeVisible();
    await expect(this.page.locator(this.register_password_field)).not.toBeVisible();
    await expect(this.page.locator(this.register_confirm_password_field)).not.toBeVisible();
    await expect(this.page.locator(this.register_email_field)).toBeVisible();
    //await expect(this.page.locator(this.register_email_value)).toHaveText(email);
    await expect(this.page.locator(this.register_email_check_icon)).toBeVisible();
    await expect(this.page.locator(this.register_account_type_title)).toHaveText('Saya mendaftar sebagai:');
    await expect(this.page.locator(this.register_button)).toBeDisabled();
}

async clickRegisterWithDifferentEmail(){
    await this.page.click(this.email_confirmation_popup_no_button);
}

async validateRegistereFormUsingDifferentEmail(){
    // validate register form title
    await this.validateRegisterFormTitle();
    // fill registration form
    await expect(this.page.locator(this.register_name_field)).toBeVisible();
    await expect(this.page.locator(this.register_email_field)).toBeVisible();
    await expect(this.page.locator(this.register_password_field)).toBeVisible();
    await expect(this.page.locator(this.register_confirm_password_field)).toBeVisible();
    await expect(this.page.locator(this.register_email_check_icon)).not.toBeVisible();
    await expect(this.page.locator(this.register_account_type_title)).toHaveText('Saya mendaftar sebagai:');
    await expect(this.page.locator(this.register_button)).toBeDisabled();
}

async validateRedirectedToLoginPage(){
    this.loginPage.validateLoginForm();
}

async validateRedirectedToRegisterPage(){
    this.validateRegisterFormTitle();
}

async validateNameAndEmail(){
    // fill registration form -
    await this.page.click(this.register_name_field);
    await this.page.fill(this.register_name_field, 'a');
    await this.page.click(this.register_email_field);
    await expect(this.page.locator(this.register_name_field_error_text)).toHaveText('Wajib diisi, min. 3 karakter.');
    await this.page.fill(this.register_email_field, 'abmail.com');
    await this.page.click(this.register_name_field);
    await expect(this.page.locator(this.register_email_field_error_text)).toHaveText('Wajib diisi dengan format yang benar.');
    await this.page.fill(this.register_name_field, '');
    await this.page.click(this.register_email_field);
    await expect(this.page.locator(this.register_name_field_error_text)).toHaveText('Wajib diisi.');
    await this.page.fill(this.register_email_field, '');
    await expect(this.page.locator(this.register_email_field_error_text)).toHaveText('Wajib diisi.');
    await this.page.click(this.register_name_field);
}

async validatePassword(){
    await this.page.click(this.register_password_field);
    await this.page.fill(this.register_password_field, '12345');
    await this.page.click(this.register_confirm_password_field);
    await expect(this.page.locator(this.register_password_field_error_text)).toHaveText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await this.page.fill(this.register_confirm_password_field, '1234');
    await this.page.click(this.register_password_field);
    await expect(this.page.locator(this.register_confirm_password_field_error_text)).toHaveText('Belum sesuai dengan kata sandi.');
    await this.page.fill(this.register_password_field, 'ASK12');
    await this.page.click(this.register_confirm_password_field);
    await expect(this.page.locator(this.register_password_field_error_text)).toHaveText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await this.page.fill(this.register_password_field, '');
    await this.page.click(this.register_confirm_password_field);
    await expect(this.page.locator(this.register_password_field_error_text)).toHaveText('Wajib diisi.');
    await this.page.fill(this.register_confirm_password_field, '');
    await this.page.click(this.register_password_field);
    await expect(this.page.locator(this.register_confirm_password_field_error_text)).toHaveText('Wajib diisi.');
    await this.page.fill(this.register_password_field, 'QWER1234');
    await this.page.click(this.register_confirm_password_field);
    await expect(this.page.locator(this.register_password_field_error_text)).not.toBeVisible();
    await this.page.fill(this.register_confirm_password_field, 'QWER1234');
    await this.page.click(this.register_password_field);
    await expect(this.page.locator(this.register_confirm_password_field_error_text)).not.toBeVisible();
    await this.page.click(this.register_name_field);
}

async validateKTP(){
    await this.page.click(this.register_name_ktp_field);
    await this.page.fill(this.register_name_ktp_field, 'a');
    await this.page.click(this.register_number_ktp_field);
    await expect(this.page.locator(this.register_name_ktp_field_error_text)).toHaveText('Wajib diisi, min. 3 karakter.');
    await this.page.fill(this.register_number_ktp_field, '4321');
    await this.page.click(this.register_name_ktp_field);
    await expect(this.page.locator(this.register_number_ktp_field_error_text)).toHaveText('Wajib diisi dengan 16 nomor KTP yang berlaku.');
    await this.page.fill(this.register_name_ktp_field, '');
    await this.page.click(this.register_address_ktp_field);
    await expect(this.page.locator(this.register_name_ktp_field_error_text)).toHaveText('Wajib diisi.');
    await this.page.fill(this.register_address_ktp_field, 'a');
    await this.page.click(this.register_name_ktp_field);
    await expect(this.page.locator(this.register_address_ktp_field_error_text)).toHaveText('Wajib diisi, min. 3 karakter.');
    await this.page.fill(this.register_number_ktp_field, '');
    await this.page.click(this.register_name_ktp_field);
    await expect(this.page.locator(this.register_number_ktp_field_error_text)).toHaveText('Wajib diisi.');
    await this.page.fill(this.register_address_ktp_field, '');
    await this.page.click(this.register_name_ktp_field);
    await expect(this.page.locator(this.register_address_ktp_field_error_text)).toHaveText('Wajib diisi.');

}

async validateNIB(){
    await this.page.click(this.register_nib_name_field);
    await this.page.fill(this.register_nib_name_field, 'a');
    await this.page.click(this.register_nib_number_field);
    await expect(this.page.locator(this.register_nib_name_field_error_text)).toHaveText('Wajib diisi, min. 3 karakter.');
    await this.page.fill(this.register_nib_number_field, '1234');
    await this.page.click(this.register_nib_address_field);
    await expect(this.page.locator(this.register_nib_number_field_error_text)).toHaveText('Wajib diisi dengan 13 nomor NIB yang berlaku.')
    await this.page.fill(this.register_nib_address_field, 'a');
    await this.page.click(this.register_nib_name_field);
    await expect(this.page.locator(this.register_nib_address_field_error_text)).toHaveText('Wajib diisi, min. 5 karakter.');
    await this.page.fill(this.register_nib_name_field, '');
    await this.page.click(this.register_nib_number_field);
    await expect(this.page.locator(this.register_nib_name_field_error_text)).toHaveText('Wajib diisi.');
    await this.page.fill(this.register_nib_number_field, '');
    await this.page.click(this.register_nib_address_field);
    await expect(this.page.locator(this.register_nib_number_field_error_text)).toHaveText('Wajib diisi.');
    await this.page.fill(this.register_nib_address_field, '');
    await this.page.click(this.register_nib_name_field);
    await expect(this.page.locator(this.register_nib_address_field_error_text)).toHaveText('Wajib diisi.');


}

async validateRepresentative(){
    await this.page.click(this.register_nib_representative_name_field);
    await this.page.fill(this.register_nib_representative_name_field, 'a');
    await this.page.click(this.register_nib_representative_ktp_number_field);
    await expect(this.page.locator(this.register_nib_representative_name_field_error_text)).toHaveText('Wajib diisi, min. 3 karakter.');
    await this.page.fill(this.register_nib_representative_ktp_number_field, '1234');
    await this.page.click(this.register_nib_representative_role_field);
    await expect(this.page.locator(this.register_nib_representative_ktp_number_field_error_text)).toHaveText('Wajib diisi dengan 16 nomor KTP yang berlaku.');
    await this.page.fill(this.register_nib_representative_role_field, 'a');
    await this.page.click(this.register_nib_representative_ktp_number_field);
    await expect(this.page.locator(this.register_nib_representative_role_field_error_text)).toHaveText('Wajib diisi, min. 3 karakter.');
    await this.page.fill(this.register_nib_representative_ktp_number_field, '');
    await this.page.click(this.register_nib_representative_name_field);
    await expect(this.page.locator(this.register_nib_representative_ktp_number_field_error_text)).toHaveText('Wajib diisi.');
    await this.page.fill(this.register_nib_representative_name_field, '');
    await this.page.click(this.register_nib_representative_role_field);
    await expect(this.page.locator(this.register_nib_representative_name_field_error_text)).toHaveText('Wajib diisi.');
    await this.page.fill(this.register_nib_representative_role_field, '');
    await this.page.click(this.register_nib_representative_ktp_number_field);
    await expect(this.page.locator(this.register_nib_representative_role_field_error_text)).toHaveText('Wajib diisi.');


}

async validateRegisterMelakaMarketFormWithInvalidInput(){
    // validate register form title
    await this.validateRegisterFormTitle();
    await this.validateNameAndEmail();
    await this.validatePassword();
    await expect(this.page.locator(this.register_account_type_title)).toHaveText('Saya mendaftar sebagai:');
    await this.page.click(this.register_individual_radio_button);
    // fill detail individual
    // await this.validateKTP();
    // fill detail legal entity
    await this.page.click(this.register_legal_entity_radio_button);
    await this.page.click(this.register_legal_entity_type_dropdown);
    await this.page.click(this.register_legal_entity_type_cv_option);
    await this.validateNIB();
    // representative
    await this.validateRepresentative();
    await expect(this.page.locator(this.register_button)).toBeDisabled();
}

async validateFormRegistrationWithExistingNIK(user){
    user.nik = '3212240909903333'; // uniqe nik
    await this.fillFormRegistrationWithValidDataAsIndividual(user)
    await this.checkDisclaimerAndClickRegister();
    await this.page.waitForTimeout(5000);
    await expect(this.page.locator(this.register_number_ktp_field_error_text)).toHaveText('Nomor KTP sudah terdaftar di Melaka Market.');
}

async validateFormRegistrationWithExistingNIB(user){
    user.nib_number = '0857909093333'; // uniqe nik
    await this.fillFormRegistrationWithValidDataAsLegalEntity(user);
    await this.checkDisclaimerAndClickRegister();
    await this.page.waitForTimeout(5000);
    await expect(this.page.locator(this.register_nib_number_field_error_text)).toHaveText('Nomor NIB sudah terdaftar di Melaka Market.');
}

async validateUploadPhotoIsFailed(file_type){
    if (file_type == 'ktp'){
        await expect(this.page.locator(this.register_upload_ktp_error_text)).toHaveText('Wajib diisi dengan ukuran file maksimal 5MB.');
        await expect(this.page.locator(this.register_upload_ktp_error_text)).toHaveAttribute('class', /text-red-R700/);
        await expect(this.page.locator(this.register_reupload_ktp_link)).toBeVisible();
    } else if (file_type == 'nib') {
        await expect(this.page.locator(this.register_upload_nib_error_text)).toHaveText('Wajib diisi dengan ukuran file maksimal 5MB.');
        await expect(this.page.locator(this.register_upload_nib_error_text)).toHaveAttribute('class', /text-red-R700/);
        await expect(this.page.locator(this.register_reupload_nib_link)).toBeVisible();
    } else{
        console.error('File Type Undefined')
    }
}

async uploadKTPPhotoWithInvalidFormat(){
    const filePath = './utils/source-files/Photo more than 5MB.jpeg';
    await this.validateRegisterFormTitle();
    await expect(this.page.locator(this.register_account_type_title)).toHaveText('Saya mendaftar sebagai:');
    await this.page.click(this.register_individual_radio_button);
    await this.uploadKTPPhoto(filePath);
    await this.validateUploadPhotoIsFailed('ktp');
}

async uploadNIBPhotoWithInvalidFormat(){
    const filePath = './utils/source-files/Photo more than 5MB.jpeg';
    await this.validateRegisterFormTitle();
    await expect(this.page.locator(this.register_account_type_title)).toHaveText('Saya mendaftar sebagai:');
    await this.page.click(this.register_legal_entity_radio_button);
    await this.page.click(this.register_legal_entity_type_dropdown);
    await this.page.click(this.register_legal_entity_type_pt_option);
    await this.uploadNIBPhoto(filePath);
    await this.validateUploadPhotoIsFailed('nib');
}

async openKetentuanPenggunaLinkMelakaMarket(){
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.register_terms_text_link)
    ]);
    await newPage.waitForTimeout(3000);
    await expect(newPage).toHaveURL(/.*\/pages\/ketentuan-penggunaan/);
}

async openKebijakanPrivasiLinkMelakaMarket(){
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.register_policy_text_link)
    ]);
    await newPage.waitForTimeout(3000);
    await expect(newPage).toHaveURL(/.*\/pages\/kebijakan-privasi/);
}

async openKetentuanPenggunaLinkMelakaApp(){
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.register_terms_text_link)
    ]);
    await newPage.waitForTimeout(3000);
    await expect(newPage).toHaveURL(/.*\/pages\/ketentuan-penggunaan/);
}

async openKebijakanPrivasiLinkMelakaApp(){
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.register_policy_text_link)
    ]);
    await newPage.waitForTimeout(3000);
    await expect(newPage).toHaveURL(/.*\/pages\/kebijakan-privasi/);
}

async validateSuccessRegisterWithPasswordField(){
    // success register popup
    await this.page.waitForSelector(this.register_success_page_icon);
    await expect(this.page.locator(this.register_success_page_icon)).toBeVisible();
    await expect(this.page.locator(this.register_success_page_title)).toHaveText('Registrasi Melaka Market berhasil!');
    await expect(this.page.locator(this.register_success_page_description)).toHaveText('Kamu dapat langsung menggunakan data-data yang telah kamu daftarkan untuk masuk ke akun Melaka Market.');
    await expect(this.page.locator(this.register_success_page_password_field)).toBeVisible();
    await expect(this.page.locator(this.register_success_page_eye_button)).toBeVisible();
    await expect(this.page.locator(this.register_success_page_back_to_mm_button)).toHaveText('Ke Melaka Market');
}

async validateSuccessRegisterWithInvalidPassword(){
    // success register popup
    await this.page.waitForSelector(this.register_success_page_password_field);
    await expect(this.page.locator(this.register_success_page_password_field)).toBeVisible();
    await expect(this.page.locator(this.register_success_page_back_to_mm_button)).toBeDisabled();
    await this.page.fill(this.register_success_page_password_field,'WrongPassword')
    await this.page.click(this.register_success_page_eye_button);
    await this.page.click(this.register_success_page_back_to_mm_button);
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.register_success_page_error_password)).toHaveText('Kata sandi tidak sesuai.');
    await this.page.fill(this.register_success_page_password_field,'')
    await this.page.click(this.register_success_page_eye_button);
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.register_success_page_error_password)).toHaveText('Wajib diisi.');
}

async validateSuccessRegisterWithValidPassword(password){
    // success register popup
    await this.page.waitForSelector(this.register_success_page_password_field);
    await expect(this.page.locator(this.register_success_page_password_field)).toBeVisible();
    await this.page.fill(this.register_success_page_password_field, password);
    await this.page.click(this.register_success_page_eye_button);
    await this.page.waitForTimeout(2000)
    await this.page.click(this.register_success_page_back_to_mm_button);
    await this.validateRedirectedToMelakaMarket();
}

async validateRedirectedToMelakaMarket(){
    const url = process.env[this.env+'_MELAKA_MARKET_URL']
    await this.page.waitForTimeout(5000);
    try {
        await expect(this.page).toHaveURL(url+'/challenge',{timeout:30000});
    } catch (error) {
        const onRegisterPage = await this.page.locator(this.register_success_page_back_to_mm_button).isVisible();
        if (onRegisterPage) {
            await this.page.click(this.register_success_page_back_to_mm_button);
            console.log("re-click ke melaka button, not yet redirected");
            await this.page.waitForTimeout(5000);
        }
        await expect(this.page).toHaveURL(url+'/challenge',{timeout:30000});
    }
}

}
module.exports = {RegisterMelakaMarketPage};