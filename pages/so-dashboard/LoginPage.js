const { expect } = require("@playwright/test");

class SoDashboardLoginPage {

constructor(page) {
    this.page = page;
    this.url = process.env.URL_SALES_OPS_DASHBOARD;

    email_field = '//html/body/div[1]/div[2]/div[2]/div[1]/div/input'
    password_field = '//html/body/div[1]/div[2]/div[2]/div[2]/div/input'
    login_button = '//html/body/div[1]/div[2]/div[2]/div[4]/div[1]/button'
}

async SoDashboardLoginSucces() {
    await this.page.goto(this.url);

    await this.page.fill(this.username_field,process.env.USER_EMAIL );
    await this.page.fill(this.password_field,process.env.PASS_USER );
    await this.page.click(this.login_button);
}

}
module.exports = {SoDashboardLoginPage};
