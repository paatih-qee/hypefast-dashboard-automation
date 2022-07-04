const { expect } = require("@playwright/test");

class Promotion_VoucherPage {

    constructor(page) {
        //locators
        this.page = page;
        this.header_voucher_page = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[1]/h1';
        this.create_voucher_button = '#voucher-create';
        this.apply_button = '#voucher-apply';
        this.shop_voucher_tab = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[1]/button[1]/div/div';
        this.product_voucher_tab = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[1]/button[2]/div';
        this.search_field = '#shop-voucher-search-table'
        this.status_field = '#shop-voucher-status';
        this.sort_field = '#shop-voucher-sort';
        this.go_button = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[2]/div[2]/div[3]/div[2]/button';
        this.date_picker = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[2]/div[1]/button';
        this.search_button = '#shop-voucher-search-table-add_on'
        this.search_result = '(//p[@class="chakra-text css-12ir4yy"])[1]'
        this.dropdown_list_OnGoing = 'text="OnGoing"'
    }

async VoucherSubmenuCheck(){
    await expect(this.page.locator(this.shop_voucher_tab)).toContainText('Shop voucher');
    await expect(this.page.locator(this.product_voucher_tab)).toContainText('Product voucher');
    await expect(this.page.locator(this.header_voucher_page)).toContainText('Vouchers');
}

async GoToCreateVoucher(){
    await this.page.click(this.create_voucher_button);
}

async SearchVoucherAndVerifySuccessCreateShopVoucher(voucher_name) {
    await this.page.fill(this.search_field, await voucher_name);
    await this.page.click(this.search_button);
    await expect(this.page.locator(this.search_result)).toContainText(await voucher_name);
}

}

module.exports = {Promotion_VoucherPage};
