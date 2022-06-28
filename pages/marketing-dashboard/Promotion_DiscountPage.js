const { expect } = require("@playwright/test");

class Promotion_DiscountPage {

constructor(page) {
        //locators
        this.page = page;
        this.header_discount_page = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[1]/h1';
        this.dashboard_menu = '#side-bar-menu-dashboard';
        this.promotion_menu = '#side-bar-menu-promotion';
        this.discount_submenu = '#sub-menu-discount';
        this.voucher_submenu = '#sub-menu-voucher';
        this.create_discount_button = '#discount-create';
        this.rand_category_droplist = '#root > div > div > div > div.css-1pip4vl > div > div.css-tiglit > div.css-2imjyh > div:nth-child(3) > button';
        this.product_tab = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[1]/button[2]';
        this.channel_list = '#root > div > div > div > div.css-1pip4vl > div > div.css-tiglit > div.css-2imjyh > div:nth-child(2)';
        this.apply_button = '#discount-filter-apply';
    }

async DiscountSubmenuCheck(){

        await expect(this.page.locator(this.header_discount_page)).toContainText('Discount');

        await expect(this.page.locator(this.create_discount_button)).toContainText('Create discount');
        //await this.page.click(this.create_discount_button);
        //await this.page.waitForTimeout(4000);

        await expect(this.page.locator(this.dashboard_menu)).toContainText('Dashboard');
        await expect(this.page.locator(this.promotion_menu)).toContainText('Promotion');
        await expect(this.page.locator(this.discount_submenu)).toContainText('Discount');
        await expect(this.page.locator(this.voucher_submenu)).toContainText('Voucher');

        await expect(this.page.locator(this.apply_button)).toContainText('Apply');

}
async GoToCreateDiscount(){
    await this.page.click(this.create_discount_button);
}

}
module.exports = {Promotion_DiscountPage};
    