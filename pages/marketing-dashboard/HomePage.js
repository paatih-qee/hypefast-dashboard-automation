const { expect } = require("@playwright/test");

class HomePage {

constructor(page) {
        //locators
        this.page = page;
        this.dashboard_menu = '#root > div > div > div > div.css-19xo6lj > div > div > div > div > div.css-j7qwjs > div:nth-child(1) > button > p';
        this.ads_placement_menu = '#root > div > div > div > div.css-19xo6lj > div > div > div > div > div.css-j7qwjs > div:nth-child(2) > button > p';
        this.Promotion_menu = '#root > div > div > div > div.css-19xo6lj > div > div > div > div > div.css-j7qwjs > div:nth-child(3) > button > p';
        this.ads_placement_submenu = '#root > div > div > div > div.css-19xo6lj > div > div > div > div > div.css-j7qwjs > div:nth-child(1) > div > button:nth-child(1)';
        this.promotions_submenu = '#root > div > div > div > div.css-19xo6lj > div > div > div > div > div.css-j7qwjs > div:nth-child(1) > div > button:nth-child(2) > p';
        this.landing_page_submenu = '#root > div > div > div > div.css-19xo6lj > div > div > div > div > div.css-j7qwjs > div:nth-child(1) > div > button:nth-child(3) > p';
        this.keywords_bidding_submenu = '#root > div > div > div > div.css-19xo6lj > div > div > div > div > div.css-j7qwjs > div:nth-child(2) > div > button:nth-child(1) > p';
        this.shop_ads_submenu = '#root > div > div > div > div.css-19xo6lj > div > div > div > div > div.css-j7qwjs > div:nth-child(2) > div > button:nth-child(2) > p';
        this.discount_submenu = '#root > div > div > div > div.css-19xo6lj > div > div > div > div > div.css-j7qwjs > div:nth-child(3) > div > button:nth-child(1) > p';
        this.voucher_submenu = '#root > div > div > div > div.css-19xo6lj > div > div > div > div > div.css-j7qwjs > div:nth-child(3) > div > button:nth-child(2) > p';
        this.bundle_deal_submenu = '#root > div > div > div > div.css-19xo6lj > div > div > div > div > div.css-j7qwjs > div:nth-child(3) > div > button:nth-child(3) > p';
        this.addon_deal_submenu = '#root > div > div > div > div.css-19xo6lj > div > div > div > div > div.css-j7qwjs > div:nth-child(3) > div > button:nth-child(4) > p';
        this.discount_package = '#root > div > div > div > div.css-19xo6lj > div > div > div > div > div.css-j7qwjs > div:nth-child(3) > div > button:nth-child(5) > p';
}
    
async HomePageCheck() {
        await this.page.click(this.dashboard_menu);
        await this.page.click(this.ads_placement_menu);
        await this.page.click(this.Promotion_menu);
        await this.page.click(this.ads_placement_submenu);

        await expect(this.page.locator(this.dashboard_menu)).toContainText('dashboard');
        await expect(this.page.locator(this.ads_placement_menu)).toContainText('Ads Placement');
        await expect(this.page.locator(this.Promotion_menu)).toContainText('Promotion');

        await expect(this.page.locator(this.ads_placement_submenu)).toContainText('Ads Placement');
        await expect(this.page.locator(this.promotions_submenu)).toContainText('Promotions');
        await expect(this.page.locator(this.promotions_submenu)).toContainText('Promotions');
        await expect(this.page.locator(this.landing_page_submenu)).toContainText('Landing Page');

        await expect(this.page.locator(this.keywords_bidding_submenu)).toContainText('Keywords Bidding');
        await expect(this.page.locator(this.shop_ads_submenu)).toContainText('Shop Ads');

        await expect(this.page.locator(this.discount_submenu)).toContainText('Discount');
        await expect(this.page.locator(this.voucher_submenu)).toContainText('Voucher');
        await expect(this.page.locator(this.bundle_deal_submenu)).toContainText('Bundle Deal');
        await expect(this.page.locator(this.addon_deal_submenu)).toContainText('Add-on Deal');
        await expect(this.page.locator(this.discount_package)).toContainText('Discount Package');
    }

async DiscountSubmenuCheck(){
        await this.page.click(this.Promotion_menu);
        await this.page.click(this.discount_submenu);

    }
}
module.exports = {HomePage};
    