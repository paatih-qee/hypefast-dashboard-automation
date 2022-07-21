const { expect } = require("@playwright/test");

/**
 * url ../setting/haistar
 */

class Setting_HaistarPage {

constructor(page) {
    this.page = page;
    //locators
    this.haistar_title_text = '.sc-feINqK.jRogAf p';
    // table header
    this.haistar_table_header = 'th[role="columnheader"]';
    // table row
    this.haistar_table_row = 'tbody > tr[role="row"]';
    this.haistar_test23_row = 'tbody > tr[role="row"]:nth-child(1)';
    this.haistar_test_row = 'tbody > tr[role="row"]:nth-child(2)';
    this.haistar_def_row = 'tbody > tr[role="row"]:nth-child(3)';
    this.haistar_offline_row = 'tbody > tr[role="row"]:nth-child(4)';
    this.haistar_defz_row = 'tbody > tr[role="row"]:nth-child(5)';
}

async viewHaistarAPIkey() {
    let headers = ['Username', 'APIKey', 'Action'];
    // expect table headers
    await this.page.waitForSelector(this.haistar_table_header);
    await expect(this.page.locator(this.haistar_table_header)).toContainText(headers);
    await this.verifyChannelType();
}

async verifyChannelType(){
    await expect (this.page.locator(this.haistar_test23_row)).toContainText(['test23', 'test23321']);
    await expect (this.page.locator(this.haistar_test_row)).toContainText(['Test', 'test12345']);
    await expect (this.page.locator(this.haistar_def_row)).toContainText(['DEF', '12345678']);
    await expect (this.page.locator(this.haistar_offline_row)).toContainText(['offline', '5b8469869adbb648bb6fbf47fe521f8a']);
    await expect (this.page.locator(this.haistar_defz_row)).toContainText(['DEFZ', '12345678']);
}
}
module.exports = {Setting_HaistarPage};
