const { expect } = require("@playwright/test");

class LoginPage {

constructor(page) {
    this.page = page;
    this.url = "https://stoic-lewin-fd1c80.netlify.app/";

    //locators
    this.header_text = '#data-testid-login-submit > div > div > div:nth-child(1) > p.chakra-text.css-2bba1z';
    this.username_field = '#data-testid-login-submit > div > div > div:nth-child(1) > div > input';
    this.password_field = '#data-testid-login-submit > div > div > div:nth-child(2) > div > input';
    this.masuk_button = '#data-testid-login-submit > div > div > button';
    this.email_error = '#data-testid-login-submit > div > div > div:nth-child(1) > p.chakra-text.css-pwrx62';
    this.password_error = '#data-testid-login-submit > div > div > div:nth-child(2) > p.chakra-text.css-pwrx62';

}

async visitLoginPage() {
    await this.page.goto(this.url);
    await this.page.fill(this.username_field,'admin@gmail.com' );
    await this.page.fill(this.password_field,'admin' );
    await this.page.click(this.masuk_button);
}

async checkErrorLoginPage() {
    await this.page.goto(this.url);
    await this.page.click(this.masuk_button);
    await expect(this.page.locator(this.header_text)).toHaveText('Email address');
    await expect(this.page.locator(this.email_error)).toHaveText('Email is required!');
    await expect(this.page.locator(this.password_error)).toHaveText('Password is required!');
}

}
module.exports = {LoginPage};
