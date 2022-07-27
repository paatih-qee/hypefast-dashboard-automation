const { expect } = require("@playwright/test");

/**
 * url ../setting/parameter
 */

class Setting_ParameterPage {

constructor(page) {
    this.page = page;
    //locators
    this.parameter_title_text = '.sc-hAGLhy.dKmtuf > .sc-bczRLJ.heXYX';
    // table header
    this.parameter_table_header = 'th[role="columnheader"]';
    // table row
    this.parameter_table_row = 'tbody > tr[role="row"]';
    this.parameter_deadstock_row = 'tbody > tr[role="row"]:nth-child(1)';
    this.parameter_aging_row = 'tbody > tr[role="row"]:nth-child(2)';
    this.parameter_slowmoving_row = 'tbody > tr[role="row"]:nth-child(3)';
    this.parameter_fresh_row = 'tbody > tr[role="row"]:nth-child(4)';
}

async viewParameterManagement() {
    let headers = ['Parameter', 'Min Days', 'Max Days', 'Action'];
    // expect table headers
    await this.page.waitForSelector(this.parameter_table_header);
    await expect(this.page.locator(this.parameter_table_header)).toContainText(headers);
    await this.verifyParameterMinMaxDays();
}

async verifyParameterMinMaxDays(){
    await expect (this.page.locator(this.parameter_deadstock_row)).toContainText(['Dead Stock', '122', '-'], { ignoreCase: true });
    await expect (this.page.locator(this.parameter_aging_row)).toContainText(['Aging', '61', '120'], { ignoreCase: true });
    await expect (this.page.locator(this.parameter_slowmoving_row)).toContainText(['Slow Moving', '31', '60'], { ignoreCase: true });
    await expect (this.page.locator(this.parameter_fresh_row)).toContainText(['Fresh', '-', '30'], { ignoreCase: true });
}
}
module.exports = {Setting_ParameterPage};
