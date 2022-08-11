const { expect } = require("@playwright/test");

class ForgotPasswordPage {

constructor(page) {
    this.page = page;
    // locator
    // forgot password form
    this.forgot_password_title_text = '[data-testid="forgot-password__text__title"]';
    this.forgot_password_subtitle_text = '[data-testid="forgot-password__text__subtitle"]';
    this.email_text_field = '[data-testid="forgot-password__text-field__email"]';
    this.email_error_message = '[data-testid="forgot-password__error_message__email"]';
    this.kirim_instruksi_button = '[data-testid="forgot-password__button__send-instruction"]';
    // popup instruksi terkirim
    this.popup_forgot_password_title_text = '[data-testid="forgot-password-popup__text__title"]';
    this.popup_forgot_password_subtitle_text = '[data-testid="forgot-password-popup__text__subtitle"]';
    this.popup_forgot_password_ok_button = '[data-testid="forgot-password-popup__button__ok"]';
}

async validateForgotPasswordForm() {
    // validate form title
    await this.page.waitForSelector(this.forgot_password_title_text);
    await expect(this.page.locator(this.forgot_password_title_text)).toContainText('Lupa Kata Sandi');
    await expect(this.page.locator(this.forgot_password_subtitle_text)).toContainText('Masukkan email kamu yang terdaftar di Melaka. Instruksi perubahan email akan dikirimkan ke email tersebut.');
    // input empty email
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, "");
    await this.page.locator(this.email_text_field).press('Enter');
    await expect(this.page.locator(this.email_error_message)).toContainText('Wajib diisi.');
    await expect(this.page.locator(this.email_error_message)).toHaveAttribute('class', /text-red-R700/);
    // input invalid email
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, "email.com");
    await this.page.locator(this.email_text_field).press('Enter');
    await this.page.click(this.kirim_instruksi_button);
    await expect(this.page.locator(this.email_error_message)).toContainText('Harap isi dengan format yang benar.');
    await expect(this.page.locator(this.email_error_message)).toHaveAttribute('class', /text-red-R700/);
}

async inputEmailToResetPassword(email) {
    // validate form title
    await this.page.waitForSelector(this.forgot_password_title_text);
    await expect(this.page.locator(this.forgot_password_title_text)).toContainText('Lupa Kata Sandi');
    // input registered email
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, email);
    await this.page.click(this.kirim_instruksi_button);
    // popup instruksi terkirim
    await this.page.waitForSelector(this.popup_forgot_password_title_text);
    await expect(this.page.locator(this.popup_forgot_password_title_text)).toContainText('Instruksi Terkirim');
    await expect(this.page.locator(this.popup_forgot_password_subtitle_text)).toContainText('Kami telah mengirimkan instruksi untuk mengganti kata sandi ke email '+ email +', cek kotak masuk dan juga spam-mu.');
    await this.page.click(this.popup_forgot_password_ok_button);
    await expect(this.page).toHaveURL(/.*\/login/);
}
}
module.exports = {ForgotPasswordPage};