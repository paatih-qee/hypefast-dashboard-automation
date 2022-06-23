const { expect } = require("@playwright/test");

class Voucher_CreateVoucherPage {

    constructor(page) {
        //locators
        this.page = page;
        this.header_create_voucher_page= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[1]/h1';

        }

async CreateVoucherCheck(){
        await expect(this.page.locator(this.header_create_voucher_page)).toContainText('Create New Voucher');
}

}
module.exports = {Voucher_CreateVoucherPage};
