const { expect } = require("@playwright/test");

class LoginPopupPage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
    // popup login form
    this.popup_login_page_description = '[data-testid="event_detail_login_popup__text__login-popup-description"]';
    this.popup_login_title_text = '[data-testid="event_detail_login_popup__text__title"]';
    this.popup_login_email_text_field = '[data-testid="event_detail_login_popup__field__email"]';
    this.popup_login_email_error_message = '[data-testid="event_detail_login_popup__field__email__error"]';
    this.popup_login_kata_sandi_text_field = '[data-testid="event_detail_login_popup__field__password"]';
    this.popup_login_kata_sandi_error_message = '[data-testid="event_detail_login_popup__field__password__error"]';
    this.popup_login_kata_sandi_eye_icon = '[data-testid="event_detail_login_popup__icon__eye-password"]';
    this.popup_login_forgot_password_text_link = '[data-testid="event_detail_login_popup__link__forgot-password"]';
    this.popup_login_button = '[data-testid="event_detail_login_popup__button__login"]';
    this.popup_login_register_text_link = '[data-testid="event_detail_login_popup__link__register"] > button > span';
    // popup register form
    this.popup_register_page_description = '[data-testid="event_detail_register_popup__text__register-popup-description"]';
    this.popup_register_title_text = '[data-testid="event_detail_login_popup__text__title"]';
    this.popup_register_nama_text_field = '[data-testid="event_detail_register_popup__text-field__name"]';
    this.popup_register_nama_error_message = '[data-testid="event_detail_register_popup__text-field__name__error"]';
    this.popup_register_email_text_field = '[data-testid="event_detail_register_popup__text-field__email"]';
    this.popup_register_email_error_message = '[data-testid="event_detail_register_popup__text-field__email__error"]';
    this.popup_register_nomor_telepon_text_field = '[data-testid="event_detail_register_popup__text-field__phone-number"]';
    this.popup_register_nomor_telepon_error_message = '[data-testid="event_detail_register_popup__text-field__phone-number__error"]';
    this.popup_register_kata_sandi_text_field = '[data-testid="event_detail_register_popup__text-field__password"]';
    this.popup_register_kata_sandi_eye_icon= '[data-testid="event_detail_register_popup__icon__eye-password"]';
    this.popup_register_kata_sandi_error_message = '[data-testid="event_detail_register_popup__text-field__password__error"]';
    this.popup_register_konfirmasi_kata_sandi_text_field = '[data-testid="event_detail_register_popup__text-field__confirm-password"]';
    this.popup_register_konfirmasi_kata_sandi_eye_icon= '[data-testid="event_detail_register_popup__icon__eye-confirm-password"]';
    this.popup_register_konfirmasi_kata_sandi_error_message = '[data-testid="event_detail_register_popup__text-field__confirm-password__error"]';
    this.popup_register_daftar_sekarang_button = '[data-testid="event_detail_register_popup__button__sign-up"]';
    this.popup_register_syarat_dan_ketentuan_link = '[data-testid="event_detail_register_popup__text-link__tnc"]';
    this.popup_register_masuk_link = '[data-testid="event_detail_register_popup__text-link__login"]';
    this.register_tnc_checkbox= '[data-testid="register__checkbox__tnc"]';
}

async validateLoginPopup(newPage = 'No New Tab'){
    this.page = newPage === 'No New Tab' ? this.page : newPage
    await this.page.waitForSelector(this.popup_login_title_text);
    await expect(this.page.locator(this.popup_login_title_text)).toHaveText('Login');
}

async validateRegisterPopup(newPage = 'No New Tab'){
    this.page = newPage === 'No New Tab' ? this.page : newPage
    await this.page.waitForSelector(this.popup_register_title_text);
    await expect(this.page.locator(this.popup_register_title_text)).toHaveText('Daftar Akun');
}

async loginWithValidCredentials(newPage = 'No New Tab', email, password) {
    this.page = newPage === 'No New Tab' ? this.page : newPage
    await this.validateLoginPopup();
    await this.page.click(this.popup_login_email_text_field);
    await this.page.fill(this.popup_login_email_text_field, await email);
    await this.page.click(this.popup_login_kata_sandi_text_field);
    await this.page.fill(this.popup_login_kata_sandi_text_field, await password);
    await this.page.click(this.popup_login_button);
    const cookies = await this.page.context().cookies();
    await expect(this.page).toHaveURL(/.*\//);
}

async failedLoginWithInvalidCredentials(newPage = 'No New Tab'){
    this.page = newPage === 'No New Tab' ? this.page : newPage
    await this.validateLoginPopup(newPage);
    // assert invalid email and password
    await this.page.fill(this.popup_login_email_text_field, "invalid@mail.com");
    await this.page.fill(this.popup_login_kata_sandi_text_field, "inva");
    await this.page.click(this.popup_login_button);
    await expect(this.page.locator(this.popup_login_email_error_message)).toHaveText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.popup_login_email_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.popup_login_kata_sandi_error_message)).toHaveText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.popup_login_kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
}

async goToRegisterFromLoginPage(newPage = 'No New Tab') {
    this.page = newPage === 'No New Tab' ? this.page : newPage
    await this.page.click(this.popup_login_register_text_link);
}

async registerToMelakaWithValidData(newPage = 'No New Tab',user) {
    this.page = newPage === 'No New Tab' ? this.page : newPage
    await this.validateLoginPopup();
    await this.goToRegisterFromLoginPage();
    await this.validateRegisterPopup();
    // fill registration form
    await this.page.click(this.popup_register_nama_text_field);
    await this.page.fill(this.popup_register_nama_text_field, await user.name);
    await this.page.click(this.popup_register_email_text_field);
    await this.page.fill(this.popup_register_email_text_field, await user.email);
    await this.page.click(this.popup_register_nomor_telepon_text_field);
    await this.page.fill(this.popup_register_nomor_telepon_text_field, await user.phone);
    await this.page.click(this.popup_register_kata_sandi_text_field);
    await this.page.fill(this.popup_register_kata_sandi_text_field, await user.password);
    await this.page.click(this.popup_register_konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.popup_register_konfirmasi_kata_sandi_text_field, await user.password);
    await this.page.waitForTimeout(1000);
    await expect(this.page.locator(this.popup_register_daftar_sekarang_button)).toBeDisabled();
    await this.page.click(this.register_tnc_checkbox);
    await expect(this.page.locator(this.popup_register_daftar_sekarang_button)).toBeEnabled();
    await this.page.click(this.popup_register_daftar_sekarang_button);
    await this.page.waitForTimeout(5000)
}

async failedregisterToParticipatingEvents(newPage = 'No New Tab',user) {
    this.page = newPage === 'No New Tab' ? this.page : newPage
    await this.validateLoginPopup(newPage);
    await this.goToRegisterFromLoginPage(newPage);
    await this.validateRegisterPopup(newPage);
    // fill registration form
    await this.page.click(this.popup_register_nama_text_field);
    console.log(await user.name);
    await this.page.fill(this.popup_register_nama_text_field, await user.name);
    await this.page.click(this.popup_register_email_text_field);
    await this.page.fill(this.popup_register_email_text_field, 'test_autoku@email.com');
    await this.page.click(this.popup_register_nomor_telepon_text_field);
    await this.page.fill(this.popup_register_nomor_telepon_text_field, await user.phone);
    await this.page.click(this.popup_register_kata_sandi_text_field);
    await this.page.fill(this.popup_register_kata_sandi_text_field, await user.password);
    await this.page.click(this.popup_register_konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.popup_register_konfirmasi_kata_sandi_text_field, await user.password);
    await this.page.click(this.register_tnc_checkbox);
    await this.page.click(this.popup_register_daftar_sekarang_button);
    await expect(this.page.locator(this.popup_register_email_error_message)).toHaveText('Maaf, identitas sudah digunakan. Silakan coba yang lain.');
    await expect(this.page.locator(this.popup_register_email_error_message)).toHaveAttribute('class', /text-red-R700/);
}
}

module.exports = {LoginPopupPage};