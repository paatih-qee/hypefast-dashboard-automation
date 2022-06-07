class LoginPage {

constructor(page) {
    this.page = page;
    this.url = "https://stoic-lewin-fd1c80.netlify.app/";

    //locators
    this.username_field = '#data-testid-login-submit > div > div > div:nth-child(1) > div > input';
    this.password_field = '#data-testid-login-submit > div > div > div:nth-child(2) > div > input';
    this.masuk_button = '#data-testid-login-submit > div > div > button';
}

async visitLoginPage() {
    await this.page.goto(this.url);
    await this.page.fill(this.password_field,'kk' );
    await this.page.fill(this.username_field,'dd' );
    await this.page.click(this.masuk_button);
    await this.page.waitForTimeout(3000);
}

}
module.exports = {LoginPage};
