const {LandingPage} = require('./LandingPage');
const {RegisterPage} = require('./RegisterPage');


class SaaSDashboard {
constructor(page) {
    this.page = page;
    this.landingPage = new LandingPage(this.page);
    this.registerPage = new RegisterPage(this.page);
}

getLandingPage(){
    return this.landingPage;
}
getRegisterPage(){
    return this.registerPage;
}

}
module.exports = {SaaSDashboard}
