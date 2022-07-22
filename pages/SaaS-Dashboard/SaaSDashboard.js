const {LandingPage} = require('./LandingPage');
const {RegisterPage} = require('./RegisterPage');
const {LoginPage} = require('./LoginPage');

class SaaSDashboard {
constructor(page) {
    this.page = page;
    this.landingPage = new LandingPage(this.page);
    this.registerPage = new RegisterPage(this.page);
    this.loginPage = new LoginPage(this.page);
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

}
module.exports = {SaaSDashboard}
