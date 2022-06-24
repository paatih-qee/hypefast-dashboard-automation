const { expect } = require("@playwright/test");

class LoginPage {

constructor(page) {
    this.page = page;
    this.url = "https://stoic-lewin-fd1c80.netlify.app/";

    //locators
    this.username_field = '//html/body/div[1]/div/div/form/div/div[2]/div[1]/div/input';
    this.password_field = '//html/body/div[1]/div/div/form/div/div[2]/div[2]/div/input';
    this.masuk_button = '//html/body/div[1]/div/div/form/div/div[2]/button';
    
    //error 
    this.email_error = '//html/body/div[1]/div/div/form/div/div[2]/div[1]/p[2]';
    this.password_error = '//html/body/div[1]/div/div/form/div/div[2]/div[2]/p[2]';
    this.fail_username_password_error = '//html/body/div[2]/ul[5]/li/div/div/div/div';

    this.flag_icon = '//html/body/div[1]/div/div/form/div/div[1]/button';
    this.indonesia_flag_icon = '//html/body/div[1]/div/div/form/div/div[1]/div/div/button[1]/div/p';
    this.america_flag_icon = '//html/body/div[1]/div/div/form/div/div[1]/div/div/button[2]/div/p';

    this.remember_me_button = '//html/body/div[1]/div/div/form/div/div[2]/div[3]/div/label/span';
    this.forgot_password_link = '//html/body/div[1]/div/div/form/div/div[2]/div[3]/p';
}

async LoginSucces() {
    await this.page.goto(this.url);
    //pilih bahasa
    await this.page.click(this.flag_icon);
    await this.page.click(this.america_flag_icon);
    //fill correct dta
    await this.page.fill(this.username_field,'admin@gmail.com' );
    await this.page.fill(this.password_field,'admin' );
    await this.page.click(this.masuk_button);
}

async checkErrorLoginPage() {
    await this.page.goto(this.url);
    //pilih bahasa
    await this.page.click(this.flag_icon);
    await this.page.click(this.america_flag_icon);

    //check all blank
    await this.page.click(this.masuk_button);
    await expect(this.page.locator(this.email_error)).toHaveText('Email is required!');
    await expect(this.page.locator(this.password_error)).toHaveText('Password is required!');
    //check invalid email format
    await this.page.fill(this.username_field,'admin@' );
    await this.page.click(this.masuk_button);
    await expect(this.page.locator(this.email_error)).toHaveText('Invalid email format');
    await expect(this.page.locator(this.password_error)).toHaveText('Password is required!');
    //check invalid password
    await this.page.goto(this.url);
    await this.page.fill(this.username_field,'admin@gmail.com' );
    await this.page.fill(this.password_field,'1' );
    await this.page.click(this.masuk_button);
    await expect(this.page.locator(this.fail_username_password_error)).toHaveText('Inccorect username or password');
}
}
module.exports = {LoginPage};
