const { expect } = require("@playwright/test");
const {LandingPage} = require('./LandingPage');

class ForgotPasswordPage {

constructor(page) {
    this.page = page;
    // locator
    this.env = process.env.ENV;
    this.header = new LandingPage(this.page);
    // headers
    this.home_menu = '[data-testid="landing__menu__home"]:visible';
    this.edukasi_menu = '[data-testid="landing__menu__education"]:visible';
    this.edukasi_join_our_event_dropdown_menu = '[data-testid="landing__dropdown-menu__join-our-event"]:visible';
    this.edukasi_learning_center_dropdown_menu = '[data-testid="landing__dropdown-menu__learning-centre"]:visible';
    // forgot password form
    this.forgot_password_title_text = '[data-testid="forgot-password__text__title"]';
    this.forgot_password_subtitle_text = '[data-testid="forgot-password__text__subtitle"]';
    this.email_text_field = '[data-testid="forgot-password__text-field__email"]';
    this.email_error_message = '[data-testid="forgot-password__text-field__email__error"]';
    this.kirim_instruksi_button = '[data-testid="forgot-password__button__send-instruction"]';
    // popup instruksi terkirim
    this.popup_forgot_password_title_text = '[data-testid="forgot-password-popup__text__title"]';
    this.popup_forgot_password_subtitle_text = '[data-testid="forgot-password-popup__text__subtitle"]';
    this.popup_forgot_password_ok_button = '[data-testid="forgot-password-popup__button__ok"]';
    // melaka logo
    this.melaka_logo = '[data-testid="landing__logo__melaka"]';
}

async validateForgotPasswordForm() {
    // validate form title
    await this.page.waitForSelector(this.forgot_password_title_text);
    await expect(this.page.locator(this.forgot_password_title_text)).toContainText('Lupa Kata Sandi');
    await expect(this.page.locator(this.forgot_password_subtitle_text)).toContainText('Masukkan email kamu yang terdaftar di Melaka. Instruksi perubahan email akan dikirimkan ke email tersebut.');
    // input invalid email
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, "email.com");
    await this.page.locator(this.email_text_field).press('Enter');
    await this.page.click(this.kirim_instruksi_button);
    await expect(this.page.locator(this.email_error_message)).toContainText('Harap isi dengan format yang benar.');
    await expect(this.page.locator(this.email_error_message)).toHaveAttribute('class', /text-red-R700/);
    // input empty email
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, "");
    await this.page.locator(this.email_text_field).press('Enter');
    await expect(this.page.locator(this.email_error_message)).toContainText('Wajib diisi.');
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
    await this.page.waitForTimeout(2000);
    await expect(this.page).toHaveURL(/.*\/login/);
}

async goToHomeFromForgotPasswordPage() {
    var flag = process.env[this.env+'_NEW_LANDING_FLAG'];

    if (flag === 'TRUE'){
        await this.page.click(this.melaka_logo);
        await this.page.waitForTimeout(1000);
        await expect(this.page).toHaveURL(process.env[this.env+'_SAAS_LANDINGPAGE_URL']);
    } else {
        await this.header.checkMobileView();
        await this.page.click(this.home_menu);
        await this.page.waitForTimeout(1000);
        await expect(this.page).toHaveURL(/.*\//);
    }
}

async goToEventsPageFromForgotPasswordPage() {
    await this.header.checkMobileView();
    await this.page.click(this.edukasi_menu);
    await this.page.click(this.edukasi_join_our_event_dropdown_menu);
    await expect(this.page).toHaveURL(/.*\/join/);
}

async goToLearningPageFromForgotPasswordPage() {
    await this.header.checkMobileView();
    await this.page.click(this.edukasi_menu);
    await this.page.click(this.edukasi_learning_center_dropdown_menu);
    await expect(this.page).toHaveURL(/.*\/learn/);
}
}
module.exports = {ForgotPasswordPage};