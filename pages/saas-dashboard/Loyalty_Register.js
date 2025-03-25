const { expect } = require("@playwright/test");


class Loyalty_Register{

constructor(page){
    this.page = page;

    //title
    this.register_title = '[data-testid="loyalty-register__text__title"]';
    this.register_description = '[data-testid="loyalty-register__text__description"]';
    //register form
    this.register_name_text = '[data-testid="loyalty-register-form__input__name__value"]';
    this.register_email_text = '[data-testid="loyalty-register-form__input__email__value"]';
    this.register_password_text = '[data-testid="loyalty-register-form__input__password__value"]';
    this.register_confirm_password_text = '[data-testid="loyalty-register-form__input__confirm-password__value"]';
    this.register_phone_text = '[data-testid="loyalty-register-form__input__phone__value"]';
    this.register_birth_date_text = '[data-testid="loyalty-register-form__input__birthdate__value"]';
    this.register_checkbox = '[data-testid="loyalty-register-form__checkbox__terms-condition"]';
    this.register_daftar_akun_button = '[data-testid="loyalty-register-form__button__register"]';
    //register login
    this.register_login_link_text = '[data-testid="loyalty-register__link__login"]';

    //popup register
    this.register_popup_title = '[data-testid="loyalty-register-success__title"]';
    this.confirm_button_login_app = '[data-testid="loyalty-register-success__button__login"]';


}


async buyerGoToLoyaltyRegisterPage(loyalty_url) {
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP buyerGoToLoyaltyRegisterPage-----");
    console.log("=========================================");

    await this.page.goto(loyalty_url.register);
    await this.page.waitForTimeout(2000);
}

async userInputNameField(userData) {
    console.log("user data =", userData.name)
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserInputNamaKamu-----");
    console.log("=========================================");
    console.log('------ name ------', userData.name)
    await this.page.fill(this.register_name_text,userData.name );
}

async userInputEmailField(userData) {
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserInputEmail-----");
    console.log("=========================================");
    console.log('------ email ------', userData.email)
    await this.page.fill(this.register_email_text, userData.email);
}

async userInputPasswordField(userData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserInputKataSandi-----");
    console.log("=========================================");
    console.log('------ password ------', userData.password)
    await this.page.fill(this.register_password_text, userData.password);
}

async userInputConfirmPasswordField(userData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserInputKonfirmasiKataSandi-----");
    console.log("=========================================");
    console.log('------ password ------', userData.confirmPassword)
    await this.page.fill(this.register_confirm_password_text, userData.confirmPassword);
}

async userInputPhoneNumberField(userData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserInputNomorTelepon-----");
    console.log("=========================================");
    console.log('------ phone number ------', userData.phoneNumber)
    await this.page.fill(this.register_phone_text, userData.phoneNumber);

}

async userInputDateOfBirthField(userData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserTanggalLahir-----");
    console.log("=========================================");
    await this.page.fill(this.register_birth_date_text, userData.dateOfBirth);
}

async userClickCheckBoxRegister(){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserClickCheckBox-----");
    console.log("=========================================");
    await this.page.click(this.register_checkbox);
}

async userClickRegisterButton(){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserClickDaftarAkun-----");
    console.log("=========================================");
    await this.page.click(this.register_daftar_akun_button);
    await expect(this.page.locator(this.register_popup_title)).toContainText('Akunmu telah selesai dibuat!')
}

async userClickContinueLoginButton(){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP UserClickLanjutkanMasukAplikasi-----");
    console.log("=========================================");
    await this.page.click(this.confirm_button_login_app);
}

}

module.exports = {Loyalty_Register};