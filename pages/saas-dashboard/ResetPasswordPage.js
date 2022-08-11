const { expect } = require("@playwright/test");

class ResetPasswordPage {

constructor(page) {
    this.page = page;
    // locator
    this.reset_password_title_text = '[data-testid="reset-password__text__title"]';
    this.reset_password_subtitle_text = '[data-testid="reset-password__text__subtitle"]';
    this.kata_sandi_text_field = '[data-testid="reset-password__text-field__password"]';
    this.kata_sandi_error_message = '[data-testid="reset-password__text-field__password__error"]';
    this.kata_sandi_eye_icon= '[data-testid="reset-password__icon__eye-password"]';
    this.konfirmasi_kata_sandi_text_field = '[data-testid="reset-password_text-field__confirm-password"]';
    this.konfirmasi_kata_sandi_error_message = '[data-testid="reset-password_text-field__confirm-password__error"]';
    this.konfirmasi_kata_sandi_eye_icon= '[data-testid="reset-password__icon__eye-confirm-password"]';
    this.ubah_kata_sandi_button = '[data-testid="reset-password__button__change-password"]';
    // success reset password
    this.success_reset_password_title_text = '[data-testid="success-reset-password__text__title"]';
    this.success_reset_password_subtitle_text = '[data-testid="success-reset-password__text__subtitle"]';
    this.back_to_login_button = '[data-testid="success-reset-password__button__back-to-login"]';
}

async inputEmptyPassword() {
    // form title
    await this.page.waitForSelector(this.reset_password_title_text);
    await expect(this.page.locator(this.reset_password_title_text)).toContainText('Atur Ulang Kata Sandi');
    await expect(this.page.locator(this.reset_password_subtitle_text)).toContainText('Masukkan kata sandi barumu disini.');
    // form validation
    await this.page.click(this.ubah_kata_sandi_button);
    await expect(this.page.locator(this.kata_sandi_error_message)).toContainText("Wajib diisi.");
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toContainText("Wajib diisi.");
}

async inputInvalidPasswordFormat() {
    // form title
    await this.page.waitForSelector(this.reset_password_title_text);
    await expect(this.page.locator(this.reset_password_title_text)).toContainText('Atur Ulang Kata Sandi');
    // invalid password - no number on password
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "mempunyaipedangpendek");
    await this.page.click(this.konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, "mempunyaipedangpendek");
    await this.page.click(this.ubah_kata_sandi_button);
    await expect(this.page.locator(this.kata_sandi_error_message)).toContainText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toContainText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    // invalid password - no words on password
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "12345678");
    await this.page.click(this.konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, "12345678");
    await this.page.click(this.ubah_kata_sandi_button);
    await expect(this.page.locator(this.kata_sandi_error_message)).toContainText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toContainText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    // invalid password - length
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "qwe12");
    await this.page.click(this.konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, "qwe12");
    await this.page.click(this.ubah_kata_sandi_button);
    await expect(this.page.locator(this.kata_sandi_error_message)).toContainText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toContainText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
}

async inputUnmatchPassword() {
    // form title
    await this.page.waitForSelector(this.reset_password_title_text);
    await expect(this.page.locator(this.reset_password_title_text)).toContainText('Atur Ulang Kata Sandi');
    // input unmatch password
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, "QWER1234");
    await this.page.click(this.konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, "QWER3456");
    // await this.page.click(this.ubah_kata_sandi_button);
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toContainText('Belum sesuai dengan kata sandi.');
    await expect(this.page.locator(this.konfirmasi_kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
}

async inputValidPassword(password) {
    //generate random password
    console.log(password);
    // form title
    await this.page.waitForSelector(this.reset_password_title_text);
    await expect(this.page.locator(this.reset_password_title_text)).toContainText('Atur Ulang Kata Sandi');
    // input valid password
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, password);
    await this.page.click(this.konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.konfirmasi_kata_sandi_text_field, password);
}
}
module.exports = {ResetPasswordPage};