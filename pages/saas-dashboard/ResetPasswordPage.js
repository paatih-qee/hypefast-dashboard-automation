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

    // mailtrap
    this.body_email_iframe = '[data-test-id="message_view_iframe"]';
    // Button verification
    this.reset_password_button = '//a[contains(@href,"https://dashboard.staging.melaka.io/api/accounts/self-service/recovery?")]/span'
    // avatar homepage
    this.avatar = '[data-testid="home__menu__my-account"] > span > span:visible';
}

async validateResetPasswordForm() {
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.frameLocator(this.body_email_iframe).locator(this.reset_password_button).click(),
    ]);
    await newPage.waitForLoadState();
    // form title
    await newPage.waitForSelector(this.reset_password_title_text, {timeout:10000});
    await expect(newPage.locator(this.reset_password_title_text)).toContainText('Atur Ulang Kata Sandi');
    await expect(newPage.locator(this.reset_password_subtitle_text)).toContainText('Masukkan kata sandi barumu disini.');
    // #1
    // validate empty form
    await newPage.click(this.ubah_kata_sandi_button);
    await newPage.waitForSelector(this.kata_sandi_error_message);
    await expect(newPage.locator(this.kata_sandi_error_message)).toContainText("Wajib diisi.");
    await expect(newPage.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(newPage.locator(this.konfirmasi_kata_sandi_error_message)).toContainText("Wajib diisi.");
    await expect(newPage.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    // #2
    // validate wrong format
    await newPage.waitForSelector(this.reset_password_title_text);
    await expect(newPage.locator(this.reset_password_title_text)).toContainText('Atur Ulang Kata Sandi');
    // invalid password - no number on password
    await newPage.click(this.kata_sandi_text_field);
    await newPage.fill(this.kata_sandi_text_field, "mempunyaipedangpendek");
    await newPage.click(this.konfirmasi_kata_sandi_text_field);
    await newPage.fill(this.konfirmasi_kata_sandi_text_field, "mempunyaipedangpendek");
    await newPage.click(this.ubah_kata_sandi_button);
    await newPage.waitForSelector(this.kata_sandi_error_message);
    await expect(newPage.locator(this.kata_sandi_error_message)).toContainText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(newPage.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(newPage.locator(this.konfirmasi_kata_sandi_error_message)).toContainText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(newPage.locator(this.konfirmasi_kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    // invalid password - no words on password
    await newPage.click(this.kata_sandi_text_field);
    await newPage.fill(this.kata_sandi_text_field, "12345678");
    await newPage.click(this.konfirmasi_kata_sandi_text_field);
    await newPage.fill(this.konfirmasi_kata_sandi_text_field, "12345678");
    await newPage.click(this.ubah_kata_sandi_button);
    await newPage.waitForSelector(this.kata_sandi_error_message);
    await expect(newPage.locator(this.kata_sandi_error_message)).toContainText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(newPage.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(newPage.locator(this.konfirmasi_kata_sandi_error_message)).toContainText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(newPage.locator(this.konfirmasi_kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    // invalid password - length
    await newPage.click(this.kata_sandi_text_field);
    await newPage.fill(this.kata_sandi_text_field, "qwe12");
    await newPage.click(this.konfirmasi_kata_sandi_text_field);
    await newPage.fill(this.konfirmasi_kata_sandi_text_field, "qwe12");
    await newPage.click(this.ubah_kata_sandi_button);
    await newPage.waitForSelector(this.kata_sandi_error_message);
    await expect(newPage.locator(this.kata_sandi_error_message)).toContainText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(newPage.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(newPage.locator(this.konfirmasi_kata_sandi_error_message)).toContainText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    await expect(newPage.locator(this.konfirmasi_kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
    // #3
    // validate unmatch password
    await newPage.waitForSelector(this.reset_password_title_text);
    await expect(newPage.locator(this.reset_password_title_text)).toContainText('Atur Ulang Kata Sandi');
    // input unmatch password
    await newPage.click(this.kata_sandi_text_field);
    await newPage.fill(this.kata_sandi_text_field, "QWER1234");
    await newPage.click(this.konfirmasi_kata_sandi_text_field);
    await newPage.fill(this.konfirmasi_kata_sandi_text_field, "QWER3456");
    // await newPage.click(this.ubah_kata_sandi_button);
    await newPage.waitForSelector(this.konfirmasi_kata_sandi_error_message);
    await expect(newPage.locator(this.konfirmasi_kata_sandi_error_message)).toContainText('Belum sesuai dengan kata sandi.');
    await expect(newPage.locator(this.konfirmasi_kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
}

async inputValidPassword(password) {
    //generate random password
    console.log(password);
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.frameLocator(this.body_email_iframe).locator(this.reset_password_button).click()
    ]);
    await newPage.waitForLoadState();
    // form title
    await newPage.waitForTimeout(3000); // flaky loading from mailtrap
    await newPage.waitForSelector(this.reset_password_title_text);
    await expect(newPage.locator(this.reset_password_title_text)).toContainText('Atur Ulang Kata Sandi');
    // input valid password
    await newPage.click(this.kata_sandi_text_field);
    await newPage.fill(this.kata_sandi_text_field, password);
    await newPage.click(this.konfirmasi_kata_sandi_text_field);
    await newPage.fill(this.konfirmasi_kata_sandi_text_field, password);
    await newPage.click(this.ubah_kata_sandi_button);
    await newPage.waitForTimeout(3000);
    await newPage.waitForSelector(this.success_reset_password_title_text);
    await expect(newPage.locator(this.success_reset_password_title_text)).toContainText('Kata Sandi Berhasil Diperbaharui!');
    await expect(newPage.locator(this.success_reset_password_subtitle_text)).toContainText('Kata sandi lamamu sudah berhasil diganti dengan kata sandi yang baru.');
    await newPage.click(this.back_to_login_button);
    await newPage.waitForSelector(this.avatar);
    const avatars = await newPage.locator(this.avatar).first().textContent();
    await expect(avatars).toEqual("TA");
}
}
module.exports = {ResetPasswordPage};