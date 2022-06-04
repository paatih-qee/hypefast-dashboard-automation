class LoginPage {

constructor(page) {
    this.page = page;
    this.url = "https://stoic-lewin-fd1c80.netlify.app/";

    //locators
    this.username_field = page.locator("");
    this.password_field = page.locator("");
}

async visitLoginPage(url) {
    await this.page.goto(url)
}

}
module.exports = {LoginPage};
