const {LandingPage} = require('./LandingPage');
const {Register_Page} = require('./Register_Page');


class SaaSDashboard {
constructor(page) {
    this.page = page;
    this.landingPage = new LandingPage(this.page);
    this.registerPage = new Register_Page(this.page);
}

getLandingPage(){
    return this.landingPage;
}
getRegisterPage(){
    return this.registerPage;
}

}
module.exports = {SaaSDashboard}
