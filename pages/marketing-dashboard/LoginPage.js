const { expect } = require("@playwright/test");

class LoginPage {

constructor(page) {
    this.page = page;
    this.url = process.env.MARKETING_STAGING_URL;

    //locators
    this.username_field = '#login-email-input';
    this.password_field = '#login-password-input';
    this.masuk_button = '#data-testid-login-submit > div > div.css-s3wjqn > button';

    //error
    this.email_error = '//*[@id="data-testid-login-submit"]/div/div[2]/div[1]/div/div/p';
    this.password_error = '//*[@id="data-testid-login-submit"]/div/div[2]/div[2]/div/div/p';
    this.fail_username_password_error = '#chakra-toast-manager-bottom';

    this.flag_icon = '#menu-button-menu-lang';
    this.indonesia_flag_icon = '#menu-list-menu-lang-menuitem-1';
    this.america_flag_icon = '#menu-list-menu-lang-menuitem-2';

    this.remember_me_button = '#login-remember';
    this.forgot_password_link = '#login-forgot';
}

async LoginSucces() {
    await this.page.goto(this.url);
    //pilih bahasa
    await this.page.click(this.flag_icon);
    await this.page.click(this.america_flag_icon);
    //fill correct dta
    await this.page.fill(this.username_field,process.env.MARKETING_USER_EMAIL );
    await this.page.fill(this.password_field,process.env.MARKETING_PASS_USER );
    await this.page.click(this.masuk_button);
}

async checkErrorLoginPage() {
    await this.page.goto(this.url);
    //pilih bahasa
    await this.page.click(this.flag_icon);
    await this.page.click(this.america_flag_icon);

    //check all blank
    await this.page.click(this.masuk_button);
    await expect(this.page.locator(this.email_error)).toHaveText('Email address is required');
    await expect(this.page.locator(this.password_error)).toHaveText('Password is required');
    //check invalid email format
    await this.page.fill(this.username_field,'admin@' );
    await this.page.click(this.masuk_button);
    // await expect(this.page.locator(this.email_error)).toHaveText('Invalid email format');
    await expect(this.page.locator(this.password_error)).toHaveText('Password is required');
    //check invalid password
    await this.page.goto(this.url);
    await this.page.fill(this.username_field,'admin@gmail.com' );
    await this.page.fill(this.password_field,'1' );
    await this.page.click(this.masuk_button);
    await expect(this.page.locator(this.fail_username_password_error)).toHaveText('invalid user credential');
}
}
module.exports = {LoginPage};
