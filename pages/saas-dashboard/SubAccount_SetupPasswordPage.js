const { expect } = require("@playwright/test");

class SubAccountSetupPasswordPage {

    constructor(page) {
        this.page = page;
        // components
        this.setup_password_title = '[data-testid="setup-password__text__title"]';
        this.setup_password_subtitle = '[data-testid="setup-password__text__subtitle"]';
        this.setup_password_email_value = '[data-testid="setup-password__text__parent-email-value"]';
        this.password_field = '[data-testid="setup-password__text-field__password"]';
        this.password_field_error_message = '[data-testid="setup-password__text-field__password__error"]';
        this.confirm_password_field = '[data-testid="setup-password_text-field__confirm-password"]';
        this.confirm_password_field_error_message = '[data-testid="setup-password_text-field__confirm-password__error"]';
        this.save_button = '[data-testid="setup-password__button__change-password"]';
    }

    async validateSetupPasswordPage(email){
        await expect(this.page.locator(this.setup_password_title)).toHaveText("Atur Kata Sandi");
        await expect(this.page.locator(this.setup_password_subtitle)).toHaveText("Masukkan kata sandimu untuk email:");
        await expect(this.page.locator(this.setup_password_email_value)).toHaveText(email);
        await expect(this.page.locator(this.password_field)).toBeEnabled();
        await expect(this.page.locator(this.confirm_password_field)).toBeEnabled();
        await expect(this.page.locator(this.save_button)).toBeDisabled();
    }

    async fillPassword(pass){
        await this.page.fill(this.password_field, pass);
    }

    async fillConfirmPassword(confirmPass){
    await this.page.fill(this.confirm_password_field, confirmPass);
    }

    async clickSaveButton(){
        await expect(this.page.locator(this.save_button)).toHaveText('Tentukan Kata Sandi dan Lanjut');
        await this.page.click(this.save_button, {timeout: 10000});
    }
    
    async validatePasswordErrorMessage(){
        await expect(this.page.locator(this.password_field_error_message)).toBeEnabled();
        await expect(this.page.locator(this.password_field_error_message)).toHaveText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    }

    async validateConfirmPasswordErrorMessage(){
        await expect(this.page.locator(this.confirm_password_field_error_message)).toBeEnabled();
        await expect(this.page.locator(this.confirm_password_field_error_message)).toHaveText('Belum sesuai dengan kata sandi.');
    }

    async validateGoToMainDashboard(){
        await expect(this.page).toHaveURL(/.\//, {timeout: 10000});
    }
}

module.exports = {SubAccountSetupPasswordPage};