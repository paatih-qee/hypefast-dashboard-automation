const { expect } = require("@playwright/test");

class AccountActivationPage {

    constructor(page){
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
        // components
        this.aktivasi_akun_title = '[data-testid="account-activation__title"]';
        this.aktivasi_akun_text_content = '[data-testid="account-activation__content"]';
        this.aktivasi_akun_notif_icon = '[data-testid="account-activation__icon"]';
        this.aktivasi_akun_text_description = '[data-testid="account-activation__notification__description"]';
        this.aktivasi_akun_counter = '[data-testid="account-activation__counter__resend-verification"]';
        this.aktivasi_akun_button_resend = '[data-testid="account-activation__button__resend-verification"]';
    }

    async validateAccountActivationPage(email){
        await expect(this.page.locator(this.aktivasi_akun_title)).toHaveText("Aktivasi Akun");
        await expect(this.page.locator(this.aktivasi_akun_notif_icon)).toBeVisible();
        await expect(this.page.locator(this.aktivasi_akun_text_content)).toHaveText("Link verifikasi telah dikirimkan ke " + email);
        await expect(this.page.locator(this.aktivasi_akun_counter)).toBeVisible();
        await expect(this.page.locator(this.aktivasi_akun_button_resend)).toBeDisabled();
    }

    async hitURLFromAccountActivation(){
        await this.page.goto(this.url);
        await expect(this.page).toHaveURL(/.\/account-activation/);
        await this.page.goto(this.url + '/payment');
        await expect(this.page).toHaveURL(/.\/account-activation/);
        await this.page.goto(this.url + '/catalog');
        await expect(this.page).toHaveURL(/.\/account-activation/);
        await this.page.goto(this.url + '/order');
        await expect(this.page).toHaveURL(/.\/account-activation/);
        await this.page.goto(this.url + '/inventory/products');
        await expect(this.page).toHaveURL(/.\/account-activation/);
        await this.page.goto(this.url + '/inventory/stocks');
        await expect(this.page).toHaveURL(/.\/account-activation/);
        await this.page.goto(this.url + '/marketplace-connections');
        await expect(this.page).toHaveURL(/.\/account-activation/);
    }
}

module.exports = {AccountActivationPage};