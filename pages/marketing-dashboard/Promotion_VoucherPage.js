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
    this.tab_product_voucher = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[1]/button[2]'
    this.product_voucher_search_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[2]/div[2]/div[1]/div[1]/div/div/div/input'
    this.product_voucher_search_button = '#product-voucher-search-table-add_on'
    this.product_voucher_search_result = '//td[@id="product-voucher-voucher name-line-1"]//p[@class="chakra-text css-12ir4yy"]'
    this.delete_button = '#delete-line-1'
    this.product_voucher_delete_button = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[2]/div[2]/div[2]/div/div/div/table/tbody/tr/td[8]/div/div/div[3]/p'
    this.edit_button = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[2]/div[1]/div[2]/div/div/div/table/tbody/tr/td[7]/div/div/div[1]/p'
    this.product_voucher_edit_button = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[2]/div[2]/div[2]/div/div/div/table/tbody/tr/td[8]/div/div/div[1]/p'
        
    // Confirmation pop up delete voucher
    this.confirmation_popup_delete_button = '//*[@class="chakra-modal__content css-hxtskf"]//*[text()="Delete"]'

    // Notification succesfully delete voucher
    this.notif_successfully_delete_voucher  = '//html/body/div[2]/ul[5]/li/div/div/div/div'
}

async VoucherSubmenuCheck(){
    await expect(this.page.locator(this.shop_voucher_tab)).toContainText('Shop voucher');
    await expect(this.page.locator(this.product_voucher_tab)).toContainText('Product voucher');
    await expect(this.page.locator(this.header_voucher_page)).toContainText('Vouchers');
}

async GoToCreateVoucher(){
    await this.page.click(this.create_voucher_button);
}

async SearchShopVoucherAndClickEdit(voucher_name) {
    // search spesific shop voucher
    await this.page.waitForSelector(this.search_result);
    await this.page.fill(this.search_field, voucher_name);
    await this.ClickSearchButtonShopVoucher();
    await this.page.waitForSelector(this.search_result);
    await expect(this.page.locator(this.search_result)).toContainText(voucher_name);

    // edit spesific shop voucher
    await this.page.click(this.edit_button);
}

async SearchShopVoucherAndDeleteVoucher(voucher_name) {
    // search spesific shop voucher
    await this.page.waitForSelector(this.search_result);
    await this.page.fill(this.search_field, voucher_name);
    await this.ClickSearchButtonShopVoucher();
    await this.page.waitForSelector(this.search_result);
    await expect(this.page.locator(this.search_result)).toContainText(voucher_name);

    // delete spesific shop voucher
    await this.page.click(this.delete_button);
    await this.page.click(this.confirmation_popup_delete_button);
    await this.page.waitForSelector(this.search_result);
    await this.page.fill(this.search_field, voucher_name);
    await this.ClickSearchButtonShopVoucher();
    await expect(this.page.locator("text='Data Empty'")).toBeVisible();
}

async SearchProductVoucherAndClickEdit(voucher_name) {
    // search spesific product voucher
    await this.page.click(this.tab_product_voucher);
    await this.page.waitForSelector(this.product_voucher_search_result);
    await this.page.fill(this.product_voucher_search_field, voucher_name);
    await this.page.click(this.product_voucher_search_button);
    await this.page.waitForSelector(this.product_voucher_search_result);
    await expect(this.page.locator(this.product_voucher_search_result)).toContainText(voucher_name);

    // edit spesific product voucher
    await this.page.click(this.product_voucher_edit_button);
}

async SearchProductVoucherAndDeleteVoucher(voucher_name) {
    // search spesific product voucher
    await this.page.click(this.tab_product_voucher);
    await this.page.waitForSelector(this.product_voucher_search_result);
    await this.page.fill(this.product_voucher_search_field, voucher_name);
    await this.ClickSearchButtonProductVoucher();
    await this.page.waitForSelector(this.product_voucher_search_result);
    await expect(this.page.locator(this.product_voucher_search_result)).toContainText(voucher_name);

    // delete spesific product voucher
    await this.page.click(this.product_voucher_delete_button);
    await this.page.click(this.confirmation_popup_delete_button);
    await this.page.waitForSelector(this.product_voucher_search_result);
    await this.page.fill(this.product_voucher_search_field, voucher_name);
    await this.page.click(this.tab_product_voucher);
    await this.ClickSearchButtonProductVoucher();
    await expect(this.page.locator("text='Data Empty'")).toBeVisible();
}

async ClickSearchButtonProductVoucher() {
    await this.page.click(this.product_voucher_search_button);
    await this.page.click(this.product_voucher_search_button);
    await this.page.click(this.product_voucher_search_button);
}

async ClickSearchButtonShopVoucher() {
    await this.page.click(this.search_button);
    await this.page.click(this.search_button);
    await this.page.click(this.search_button);
}

}

module.exports = {Promotion_VoucherPage};
