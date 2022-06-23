const { expect } = require("@playwright/test");

class Promotion_VoucherPage {

    constructor(page) {
        //locators
        this.page = page;
        this.header_voucher_page = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[1]/h1';
        this.create_voucher_button = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[1]/button';
        this.apply_button = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[2]/div[2]/button';
        this.shop_voucher_tab = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[1]/button[1]/div/div';
        this.product_voucher_tab = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[1]/button[2]/div';
        this.search_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[2]/div[2]/div[1]/div[1]/div/div/div/input';
        this.status_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[2]/div[2]/div[1]/div[2]/div/div/div/div/div[1]/div[2]/input';
        this.sort_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[2]/div[2]/div[1]/div[3]/div/div/div/div[1]/div[2]/input';
        this.go_button = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[2]/div[2]/div[3]/div[2]/button';
        this.date_picker = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[2]/div[1]/button';
    }

async VoucherSubmenuCheck(){
        await expect(this.page.locator(this.shop_voucher_tab)).toContainText('Shop Vouchers');
        await expect(this.page.locator(this.product_voucher_tab)).toContainText('Product Vouchers');
        await expect(this.page.locator(this.header_voucher_page)).toContainText('Vouchers');
}

async GoToCreateVoucher(){
    await this.page.click(this.create_voucher_button);
}
}
module.exports = {Promotion_VoucherPage};
