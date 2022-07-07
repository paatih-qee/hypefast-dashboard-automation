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
        this.search_keyword_input= '#discount-search-table';
        this.search_button = '#discount-search-table-add_on';
        this.filter_status = '#discount-status';
        this.filter_sort = '#discount-sort';


        //status filter
        this.status_all = 'text="All"';
        this.status_ongoing = 'text="OnGoing"';
        this.status_upcoming = 'text="UpComing"';
        this.status_ended = 'text="Ended"';

        //sort
        this.sort_asc = 'text="Asc"';
        this.sort_desc = 'text="Desc"';
    }

async DiscountSubmenuCheck(){

        await expect(this.page.locator(this.header_discount_page)).toContainText('Discount');

        await expect(this.page.locator(this.create_discount_button)).toContainText('Create discount');

        await expect(this.page.locator(this.dashboard_menu)).toContainText('Dashboard');
        await expect(this.page.locator(this.promotion_menu)).toContainText('Promotion');
        await expect(this.page.locator(this.discount_submenu)).toContainText('Discount');
        await expect(this.page.locator(this.voucher_submenu)).toContainText('Voucher');

        await expect(this.page.locator(this.apply_button)).toContainText('Apply');

        await this.page.click(this.filter_status);
        await expect(this.page.locator(this.status_all)).toContainText('All');
        await expect(this.page.locator(this.status_ongoing)).toContainText('OnGoing');
        await expect(this.page.locator(this.status_upcoming)).toContainText('UpComing');
        await expect(this.page.locator(this.status_ended)).toContainText('Ended');

        await this.page.click(this.filter_sort);
        await expect(this.page.locator(this.sort_asc)).toContainText('Asc');
        await expect(this.page.locator(this.sort_desc)).toContainText('Desc');




        await expect(this.page.locator(this.create_discount_button)).toContainText('Create discount');
}
async GoToCreateDiscount(){
    await this.page.click(this.create_discount_button);
}

}
module.exports = {Promotion_DiscountPage};
    