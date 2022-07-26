const {LandingPage} = require('./LandingPage');
const {RegisterPage} = require('./RegisterPage');
const {LoginPage} = require('./LoginPage');
const {ForgotPasswordPage} = require('./ForgotPasswordPage');
const {ResetPasswordPage} = require('./ResetPasswordPage');
const {MailtrapPage} = require('./MailtrapPage');

class SaaSDashboard {
constructor(page) {
    this.page = page;
    this.landingPage = new LandingPage(this.page);
    this.registerPage = new RegisterPage(this.page);
    this.loginPage = new LoginPage(this.page);
    this.forgotPasswordPage = new ForgotPasswordPage(this.page);
    this.resetPasswordPage = new ResetPasswordPage(this.page);
    this.mailtrapPage = new MailtrapPage(this.page)
}

getLandingPage(){
    return this.landingPage;
}

getRegisterPage(){
    return this.registerPage;
}

getLoginPage(){
    return this.loginPage;
}

getForgotPasswordPage(){
    return this.forgotPasswordPage;
}

getResetPasswordPage(){
    return this.resetPasswordPage;
}

getMailtrapePage(){
    return this.mailtrapPage;
}
}
module.exports = {SaaSDashboard}
