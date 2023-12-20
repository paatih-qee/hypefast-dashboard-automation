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

    async validateSetupPasswordPage(newTab = 'No New Tab', email){
        this.page = newTab !== 'No New Tab' ? newTab : this.page
        await this.page.locator(this.setup_password_title).waitFor();
        // Defect SAAS-13575
        // await expect(this.page.locator(this.setup_password_title)).toHaveText("Atur Kata Sandi");
        await this.page.waitForTimeout(3000);
        //await this.page.reload();
        await expect(this.page.locator(this.setup_password_subtitle)).toHaveText("Masukkan kata sandimu untuk email: " + email);
        await expect(this.page.locator(this.password_field)).toBeEnabled();
        await expect(this.page.locator(this.confirm_password_field)).toBeEnabled();
        await expect(this.page.locator(this.save_button)).toBeDisabled();
    }

    async fillPassword(newTab = 'No New Tab', pass){
        this.page = newTab !== 'No New Tab' ? newTab : this.page
        await this.page.fill(this.password_field, pass);
    }

    async fillConfirmPassword(newTab = 'No New Tab', confirmPass){
        this.page = newTab !== 'No New Tab' ? newTab : this.page
    await this.page.fill(this.confirm_password_field, confirmPass);
    }

    async clickSaveButton(newTab = 'No New Tab'){
        this.page = newTab !== 'No New Tab' ? newTab : this.page
        await this.page.waitForSelector(this.save_button);
        await expect(this.page.locator(this.save_button)).toHaveText('Tentukan Kata Sandi dan Lanjut');
        await this.page.click(this.save_button, {timeout: 10000});
        // wait for loading
        await this.page.waitForTimeout(5000);
    }
    
    async validatePasswordErrorMessage(newTab = 'No New Tab'){
        this.page = newTab !== 'No New Tab' ? newTab : this.page
        await expect(this.page.locator(this.password_field_error_message)).toBeEnabled();
        await expect(this.page.locator(this.password_field_error_message)).toHaveText('Min. 8 karakter, harus kombinasi dari huruf dan angka.');
    }

    async validateConfirmPasswordErrorMessage(newTab = 'No New Tab'){
        this.page = newTab !== 'No New Tab' ? newTab : this.page
        await expect(this.page.locator(this.confirm_password_field_error_message)).toBeEnabled();
        await expect(this.page.locator(this.confirm_password_field_error_message)).toHaveText('Belum sesuai dengan kata sandi.');
    }

    async validateGoToMainDashboard(newTab = 'No New Tab'){
        this.page = newTab !== 'No New Tab' ? newTab : this.page
        await this.page.waitForTimeout(2000);
        await this.page.reload();
        await expect(this.page).toHaveURL(/.\//, {timeout: 10000});
    }

    async closePage(newTab = 'No New Tab'){
        this.page = newTab !== 'No New Tab' ? newTab : this.page
        await this.page.close();
    }
}

module.exports = {SubAccountSetupPasswordPage};