const { expect } = require("@playwright/test");

class RegisterPage {

constructor(page) {
    this.page = page;
    this.url = process.env.SAAS_DASHBOARD_STAGING_URL;
    // headers
    this.home_menu = '[data-testid="register__menu__home"]';
    this.edukasi_menu = '[data-testid="register__menu__edukasi"]';
    this.edukasi_join_our_event_dropdown_menu = '[data-testid="register__dropdown-menu__join-our-event"]';
    this.edukasi_learning_center_dropdown_menu = '[data-testid="register__dropdown-menu__learning-center"]';
    // register form
    this.register_title_text = '[data-testid="register__text__title"]';
    this.register_subtitle_text = '[data-testid="register__text__subtitle"]';
    this.nama_text_field = '[data-testid="register__text-field__name"]';
    this.nama_error_message = '[data-testid="register__error-message__name"]';
    this.email_text_field = '[data-testid="register__text-field__email"]';
    this.email_error_message = '[data-testid="register__error-message__email"]';
    this.nomor_telepon_text_field = '[data-testid="register__text-field__phone-number"]';
    this.nomor_telepon_error_message = '[data-testid="register__error-message__phone-number"]';
    this.kata_sandi_text_field = '[data-testid="register__text-field__password"]';
    this.kata_sandi_eye_icon= '[data-testid="register__icon__eye-password"]';
    this.kata_sandi_error_message = '[data-testid="register__error-message__password"]';
    this.konfirmasi_kata_sandi_text_field = '[data-testid="register__text-field__confirm-password"]';
    this.konfirmasi_kata_sandi_eye_icon= '[data-testid="register__icon__eye-confirm-password"]';
    this.konfirmasi_kata_sandi_error_message = '[data-testid="register__error-message__confirm-password"]';
    this.daftar_sekarang_button = '[data-testid="register__button__sign-up"]';
    this.syarat_dan_ketentuan_link = '[data-testid="register__text-link__tnc"]';
    this.masuk_link = '[data-testid="register__text-link__login"]';
    //success register
    this.register_complete_title_text = '[data-testid="register-complete__text__title"]';
    this.register_complete_email_verification_sticky_box = '[data-testid="register-complete__sticky-box__verification"]';
    this.register_complete_email_verification_sticky_box_text = '[data-testid="register-complete__sticky-box-text__verification"]';
    this.register_complete_text = '[data-testid="register-complete__text__subtitle"]';
    this.register_complete_lanjut_ke_dashboard_button = '[data-testid="register-complete__button__go-to-dashboard"]';
}

async goToRegisterPage() {
    const pageUrl = this.url + '/register';
    await this.page.goto(pageUrl);
}

async validRegisterWithPhoneNumber() {
    // fill registration form
    await this.page.fill(this.nama_text_field, process.env.NAMA_SAAS_USER);
    await this.page.fill(this.email_text_field, process.env.USER_EMAIL_REGISTER);
    await this.page.fill(this.nomor_telepon_text_field, process.env.NOMER_TELEPON_SAAS);
    await this.page.fill(this.kata_sandi_text_field, process.env.PASS_REGISTER);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, process.env.PASS_REGISTER);
    await this.page.click(this.daftar_sekarang_button);
    // assert registration complete
    await expect(this.page.locator(this.register_complete_title_text)).toContainText('Akunmu selesai dibuat!');
    await expect(this.page.locator(this.register_complete_email_verification_sticky_box)).toBeVisible();
    await expect(this.page.locator(this.register_complete_email_verification_sticky_box_text)).toContainText('Link verifikasi telah dikirim ke email.');
    await expect(this.page.locator(this.register_complete_text)).toContainText('Sekarang, kamu bisa memulai menggunakan Ludex. Yuk, mulai eksplorasimu!');
    // goes to homepage
    await this.page.click(this.register_complete_lanjut_ke_dashboard_button);
    await expect(this.page).toHaveURL('/.*homepage/');
}

async validRegisterWithoutPhoneNumber() {
    // fill registration form
    await this.page.fill(this.nama_text_field, process.env.NAMA_SAAS_USER);
    await this.page.fill(this.email_text_field, process.env.USER_EMAIL_REGISTER);
    await this.page.fill(this.kata_sandi_text_field, process.env.PASS_REGISTER);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, process.env.PASS_REGISTER);
    await this.page.click(this.daftar_sekarang_button);
    // assert registration complete
    await expect(this.page.locator(this.register_complete_title_text)).toContainText('Akunmu selesai dibuat!');
    await expect(this.page.locator(this.register_complete_email_verification_sticky_box)).toBeVisible();
    await expect(this.page.locator(this.register_complete_email_verification_sticky_box_text)).toContainText('Link verifikasi telah dikirim ke email.');
    await expect(this.page.locator(this.register_complete_text)).toContainText('Sekarang, kamu bisa memulai menggunakan Ludex. Yuk, mulai eksplorasimu!');
    // goes to homepage
    await this.page.click(this.register_complete_lanjut_ke_dashboard_button);
    await expect(this.page).toHaveURL('/.*homepage/');
}

async validateRegisterFormWithEmptyText() {
    // validate empty name text field
    await this.page.click(this.nama_text_field);
    await this.page.fill(this.nama_text_field, "");
    await expect(this.page.locator(this.nama_error_message)).toContainText('Wajib diisi, min.5 karakter.');
    // validate empty email text field
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, "" );
    await expect(this.page.locator(this.email_error_message)).toContainText('Wajib diisi');
    // validate empty password text field
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "");
    await expect(this.page.locator(this.kata_sandi_error_message)).toContainText('Min. 6 karakter, harus kombinasi dari huruf fan angka.');
    // validate empty password confirmation text field
    await this.page.click(this.konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, "");
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toContainText('Wajib diisi');
}

async validateRegisterFormWithInvalidFormat() {
    // validate invalid name text field
    await this.page.click(this.nama_text_field);
    await this.page.fill(this.nama_text_field, "adi");
    await expect(this.page.locator(this.nama_error_message)).toContainText('Wajib diisi, min.5 karakter.');
    // validate invalid email text field
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field,"adiseorangkapiten.com" );
    await expect(this.page.locator(this.email_error_message)).toContainText('Harap isi dengan format yang benar');
    // validate invalid phone number text field
    await this.page.click(this.nomor_telepon_text_field);
    await this.page.fill(this.nomor_telepon_text_field,"+123123");
    await expect(this.page.locator(this.nomor_telepon_error_message)).toContainText('Min. 10 angka, boleh memakai "+" untuk karakter pertama.');
    // validate invalid format kata sandi text field
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "mempunyaipedangpendek");
    await expect(this.page.locator(this.kata_sandi_error_message)).toContainText('Min. 6 karakter, harus kombinasi dari huruf dan angka.');
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "12345");
    await expect(this.page.locator(this.kata_sandi_error_message)).toContainText('Min. 6 karakter, harus kombinasi dari huruf dan angka.');
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "qwe12");
    await expect(this.page.locator(this.kata_sandi_error_message)).toContainText('Min. 6 karakter, harus kombinasi dari huruf dan angka.');
    // validate invalid konfirmasi kata sandi text field
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "qwe123");
    await this.page.click(this.konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, "mempunyaipedangpanjang");
    await expect(this.page.locator(this.Konfirmasi_Kata_Sandi_error_message)).toContainText('Belum sesuai dengan kata sandi');
}

async goToHomeFromRegisterPage() {
    await this.page.click(this.home_menu);
    await expect(this.page).toHaveURL(/.*\//);
}

async goToEvenPageFromRegisterPage() {
    await this.page.click(this.edukasi_menu);
    await this.page.click(this.edukasi_join_our_event_dropdown_menu);
    await expect(this.page).toHaveURL(/.*\/events/);
}

async goToLearningPageFromRegisterPage() {
    await this.page.click(this.edukasi_menu);
    await this.page.click(this.edukasi_learning_center_dropdown_menu);
    await expect(this.page).toHaveURL(/.*\/learning-center/);
}

async goToLoginPageFromRegisterPage(){
    await this.page.click(this.masuk_link);
    await expect(this.page).toHaveURL(/.*\/login/);
}

async goToSyaratdanKentuanPageFromRegisterPage(){
    await this.page.click(this.syarat_dan_ketentuan_link);
    await expect(this.page).toHaveURL(/.*\/tnc/);
}

async RegisterDashboardSaas(register_data) {
    // fill registration form
    await this.page.fill(this.nama_text_field, await register_data.name);
    await this.page.fill(this.email_text_field, await register_data.email);
    await this.page.fill(this.kata_sandi_text_field, await register_data.password);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, await register_data.password);
    await this.page.click(this.daftar_sekarang_button);
    // assert registration complete
    await expect(this.page.locator(this.register_complete_title_text)).toContainText('Akunmu selesai dibuat!');
    await expect(this.page.locator(this.register_complete_email_verification_sticky_box)).toBeVisible();
    await expect(this.page.locator(this.register_complete_email_verification_sticky_box_text)).toContainText('Link verifikasi telah dikirim ke email.');
    await expect(this.page.locator(this.register_complete_text)).toContainText('Sekarang, kamu bisa memulai menggunakan Ludex. Yuk, mulai eksplorasimu!');
    // goes to homepage
    await this.page.click(this.register_complete_lanjut_ke_dashboard_button);
    await expect(this.page).toHaveURL('/.*homepage/');
}

async RegisterSaasDashboardUsingNewEmail(update_email_data) {
    // fill registration form
    await this.page.fill(this.nama_text_field, 'joni Lasna');
    await this.page.fill(this.email_text_field, await update_email_data);
    await this.page.fill(this.kata_sandi_text_field, 'Testingdev123');
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, 'Testingdev123');
    await this.page.click(this.daftar_sekarang_button);
    // assert registration complete
    await expect(this.page.locator(this.email_error_message)).toContainText('Email sudah terdaftar.');
}

async RegisterSaasDashboardUsingNewEmail(update_email_data) {
    // fill registration form
    await this.page.fill(this.nama_text_field, 'joni Lasna');
    await this.page.fill(this.email_text_field, await update_email_data);
    await this.page.fill(this.kata_sandi_text_field, 'Testingdev123');
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, 'Testingdev123');
    await this.page.click(this.daftar_sekarang_button);
    // assert registration complete
    await expect(this.page.locator(this.email_error_message)).toContainText('Email sudah terdaftar.');
}

async RegisterSaasDashboardUsingOldEmail(register_data) {
    // fill registration form
    await this.page.fill(this.nama_text_field, register_data.name);
    await this.page.fill(this.email_text_field, register_data.email);
    await this.page.fill(this.kata_sandi_text_field, register_data.password);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, register_data.password);
    await this.page.click(this.daftar_sekarang_button);
    // assert registration complete
    await expect(this.page.locator(this.register_complete_title_text)).toContainText('Akunmu selesai dibuat!');
    await expect(this.page.locator(this.register_complete_email_verification_sticky_box)).toBeVisible();
    await expect(this.page.locator(this.register_complete_email_verification_sticky_box_text)).toContainText('Link verifikasi telah dikirim ke email.');
    await expect(this.page.locator(this.register_complete_text)).toContainText('Sekarang, kamu bisa memulai menggunakan Ludex. Yuk, mulai eksplorasimu!');
    // goes to homepage
    await this.page.click(this.register_complete_lanjut_ke_dashboard_button);
    await expect(this.page).toHaveURL('/.*homepage/');
}



}
module.exports = {RegisterPage};