const {LoginPage} = require('./LoginPage');
const {SalesDashboardPage} = require('./SalesDashboardPage');
const {SettingPage} = require('./SettingPage');
const {Setting_BrandPage} = require('./Setting_BrandPage');
const {Setting_CategoryPage} = require('./Setting_CategoryPage');
const {Setting_ChannelPage} = require('./Setting_ChannelPage');
const {Setting_EventPage} = require('./Setting_EventPage');
const {Setting_HaistarPage} = require('./Setting_HaistarPage');
const {Setting_ParameterPage} = require('./Setting_ParameterPage');

class SODashboard {
constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.salesDashboardPage = new SalesDashboardPage(this.page);
    //setting
    this.settingPage = new SettingPage(this.page);
    this.setting_BrandPage = new Setting_BrandPage(this.page);
    this.setting_CategoryPage = new Setting_CategoryPage(this.page);
    this.setting_ChannelPage = new Setting_ChannelPage(this.page);
    this.setting_EventPage = new Setting_EventPage(this.page);
    this.setting_HaistarPage = new Setting_HaistarPage(this.page);
    this.setting_ParameterPage = new Setting_ParameterPage(this.page);
}

getLoginPage(){
    return this.loginPage;
}

getSalesDashboardPage(){
    return this.salesDashboardPage;
}

getSettingPage(){
    return this.settingPage;
}

getSetting_BrandPage(){
    return this.setting_BrandPage;
}

getSetting_CategoryPage(){
    return this.setting_CategoryPage;
}

getSetting_ChannelPage(){
    return this.setting_ChannelPage;
}

getSetting_EventPage(){
    return this.setting_EventPage;
}

getSetting_HaistarPage(){
    return this.setting_HaistarPage;
}

getSetting_ParameterPage(){
    return this.setting_ParameterPage;
}
}
module.exports = {SODashboard}
