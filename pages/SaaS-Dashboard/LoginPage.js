const { expect } = require("@playwright/test");

class LoginPage {

constructor(page) {
    this.page = page;
    this.url = process.env.SAAS_DASHBOARD_STAGING_URL;
    // headers
    this.home_menu = '[data-testid="login__menu__home"]';
    this.edukasi_menu = '[data-testid="login_menu__edukasi"]';
    this.edukasi_join_our_event_dropdown_menu = '[data-testid="login_dropdown-menu__join-our-event"]';
    this.edukasi_learning_center_dropdown_menu = '[data-testid="login_dropdown-menu__learning-center"]';
    // login form
    this.login_title_text = '[data-testid="login_text__title"]';
    this.login_subtitle_text = '[data-testid="login_text__subtitle"]';
    this.email_text_field = '[data-testid="login_text-field__email"]';
    this.email_error_message = '[data-testid="login_error-message__email"]';
    this.kata_sandi_text_field = '[data-testid="login_text-field__password"]';
    this.kata_sandi_error_message = '[data-testid="login_error-message__password"]';
    this.kata_sandi_eye_icon = '[data-testid="login_icon__eye-password"]';
    this.forgot_password_text_link = '[data-testid="login_text-link__forgot-password"]';
    this.login_button = '[data-testid="login_button__login"]';
    this.register_text_link = '[data-testid="login_text-link__register"]';
}

async goToLoginPage() {
    const pageUrl = this.url + '/login';
    await this.page.goto(pageUrl);
}

async loginWithVerifiedAccountToSaaSDashboard() {
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, process.env.SAAS_DASHBOARD_VERIFIED_USER_EMAIL);
    await this.page.click(this.password_text_field);
    await this.page.fill(this.password_text_field, process.env.SAAS_DASHBOARD_VERIFIED_USER_PASSWORD);
    await this.page.click(this.login_button);
    await expect(this.page).toHaveURL(/.*\//);
}

async loginWithUnverifiedAccountToSaaSDashboard() {
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, process.env.SAAS_DASHBOARD_UNVERIFIED_USER_EMAIL);
    await this.page.click(this.password_text_field);
    await this.page.fill(this.password_text_field, process.env.SAAS_DASHBOARD_UNVERIFIED_USER_PASSWORD);
    await this.page.click(this.login_button);
    await expect(this.page).toHaveURL(/.*\//);
}

async loginWithCertainAccountToSaaSDashboard(email, password) {
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, email);
    await this.page.click(this.password_text_field);
    await this.page.fill(this.password_text_field, password);
    await this.page.click(this.login_button);
    await expect(this.page).toHaveURL(/.*\//);
}

async failedLoginWithEmptyData() {
    // case button disable
    // assert empty email
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, "");
    await expect(this.page.locator(this.email_error_message)).toContainText("Wajib diisi.");
    // assert empty password
    await this.page.click(this.password_text_field);
    await this.page.fill(this.password_text_field, "");
    await expect(this.page.locator(this.password_error_message)).toContainText("Wajib diisi.");

    // case button enable
    // assert empty email and password
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.email_error_message)).toContainText("Wajib diisi.");
    await expect(this.page.locator(this.password_error_message)).toContainText("Wajib diisi.");
}

async failedLoginWithInvalidData() {
    // assert invalid email and password
    await this.page.fill(this.email_text_field, "invalid.mail");
    await this.page.fill(this.password_text_field, "invalid.password");
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.email_error_message)).toContainText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.password_error_message)).toContainText("Email atau kata sandi tidak valid.");
}

async failedLoginWithInvalidPassword() {
    // assert unmatch email and password
    await this.page.fill(this.email_text_field, process.env.SAAS_DASHBOARD_VERIFIED_USER_EMAIL);
    await this.page.fill(this.password_text_field, "invalid.password");
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.email_error_message)).toContainText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.password_error_message)).toContainText("Email atau kata sandi tidak valid.");
}

async goToForgotPasswordFromLoginPage() {
    await this.page.click(this.forgot_password_link);
    await expect(this.page).toHaveURL(/.*\/forgot-password/);
}

async goToRegisterFromLoginPage() {
    await this.page.click(this.register_text_link);
    await expect(this.page).toHaveURL(/.*\/register/);
}

async goToHomeFromLoginPage() {
    await this.page.click(this.home_menu);
    await expect(this.page).toHaveURL(/.*\//);
}

async goToEventsPageFromLoginPage() {
    await this.page.click(this.edukasi_menu);
    await this.page.click(this.edukasi_join_our_event_dropdown_menu);
    await expect(this.page).toHaveURL(/.*\/events/);
}

async goToLearningPageFromLoginPage() {
    await this.page.click(this.edukasi_menu);
    await this.page.click(this.edukasi_learning_center_dropdown_menu);
    await expect(this.page).toHaveURL(/.*\/learning-center/);
}

async loginSaasDashboard(register_data) {
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await register_data.email);
    await this.page.click(this.password_text_field);
    await this.page.fill(this.password_text_field, await register_data.password);
    await this.page.click(this.login_button);
    await expect(this.page).toHaveURL(/.*\//);
}

async loginSaasDashboardUsingOldEmailAndOldPassword(register_data) {
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await register_data.email);
    await this.page.click(this.password_text_field);
    await this.page.fill(this.password_text_field, await register_data.password);
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.email_error_message)).toContainText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.password_error_message)).toContainText("Email atau kata sandi tidak valid.");
}

async loginSaasDashboardUsingNewEmailAndOldPassword(update_email_data, register_data) {
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await update_email_data);
    await this.page.click(this.password_text_field);
    await this.page.fill(this.password_text_field, await register_data.password);
    await this.page.click(this.login_button);
    await expect(this.page).toHaveURL(/.*\//);
}

async loginSaasDashboardUsingOldPassword(register_data) {
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await register_data.email);
    await this.page.click(this.password_text_field);
    await this.page.fill(this.password_text_field, await register_data.password);
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.email_error_message)).toContainText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.password_error_message)).toContainText("Email atau kata sandi tidak valid.");
}

async loginSaasDashboardUsingNewPassword(register_data, update_email_data) {
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await register_data.email);
    await this.page.click(this.password_text_field);
    await this.page.fill(this.password_text_field, await update_email_data);
    await this.page.click(this.login_button);
    await expect(this.page).toHaveURL(/.*\//);
}

}
module.exports = {LoginPage};
