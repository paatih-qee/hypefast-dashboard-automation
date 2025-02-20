const {expect} = require("@playwright/test");

class Loyalty_Login {

constructor(page) {
    this.page = page;
    // headers
    this.home_menu = '[data-testid="landing__menu__home"]:visible';
    this.edukasi_menu = '[data-testid="landing__menu__education"]:visible';
    this.edukasi_join_our_event_dropdown_menu = '[data-testid="landing__dropdown-menu__join-our-event"]:visible';
    this.edukasi_learning_center_dropdown_menu = '[data-testid="landing__dropdown-menu__learning-centre"]:visible';
    // login form
    this.login_title_text = '[data-testid="login_text__title"]';
    this.login_subtitle_text = '[data-testid="login_text__subtitle"]';
    this.email_text_field = '[data-testid="login__field__email"]';
    this.email_error_message = '[data-testid="login__field__email__error"]';
    this.kata_sandi_text_field = '[data-testid="login__field__password"]';
    this.kata_sandi_error_message = '[data-testid="login__field__password__error"]';
    this.kata_sandi_eye_icon = '[data-testid="login_icon__eye-password"]';
    this.forgot_password_text_link = '[data-testid="login__link__forgot-password"]>a';
    this.login_button = '[data-testid="login__button__login"]';
    this.register_text_link = '[data-testid="login_text-link__register"]';
    // melaka logo
    this.melaka_logo = '[data-testid="landing__logo__melaka"]';
}

async buyerGoToLoyaltyLoginPage(loyalty_url) {
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP buyerGoToLoyaltyLoginPage-----");
    console.log("=========================================");

    await this.page.goto(loyalty_url.login);
    await this.page.waitForTimeout(2000);
}

async buyerLoginUsingValidEmail(UserData) {
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP buyerLoginUsingValidEmail-----");
    console.log("=========================================");
    await this.page.fill(this.email_text_field,UserData.email );
    await this.page.fill(this.kata_sandi_text_field,UserData.Password );
    await this.page.click(this.login_button);

}

async UserInputValidEmail(UserData) {
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserInputValidEmail-----");
    console.log("=========================================");
    await this.page.fill(this.email_text_field,UserData.email );
}

async UserInputValidpassword(UserData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserInputValidpassword-----");
    console.log("=========================================");
    await this.page.fill(this.kata_sandi_text_field,UserData.Password );
}

async UserClickMasukButton(){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserClickMasukButton-----");
    console.log("=========================================");
    await this.page.click(this.login_button);
}

}
module.exports = {Loyalty_Login};
