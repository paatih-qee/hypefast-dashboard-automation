const { expect } = require("@playwright/test");

class HomePage {

constructor(page) {
        //locators
        this.page = page;
        //menu
        this.dashboard_menu = '#side-bar-menu-dashboard';
        //this.ads_placement_menu = '#side-bar-menu-ads_placement';
        this.Promotion_menu = '#side-bar-menu-promotion';

        //sub menu
        //Dashboard menu
        this.ads_placement_submenu = '#sub-menu-ads_placement';
        this.promotions_submenu = '#sub-menu-promotion';
        this.landing_page_submenu = '#sub-menu-landing_page';
        //Ads Placement
        //menu dan submenunya di hilangkan sementara
        //this.keywords_bidding_submenu = '';
        //this.shop_ads_submenu = '';
        //Promotion
        this.discount_submenu = '#sub-menu-discount';
        this.voucher_submenu = '#sub-menu-voucher';
        //this.bundle_deal_submenu = '//html/body/div[1]/div/div/div/div[1]/div/div/div/div/div[1]/div[3]/div[2]/div[3]/p';
        //this.addon_deal_submenu = '//html/body/div[1]/div/div/div/div[1]/div/div/div/div/div[1]/div[3]/div[2]/div[4]/p';
        //this.discount_package_submenu = '//html/body/div[1]/div/div/div/div[1]/div/div/div/div/div[1]/div[3]/div[2]/div[5]/p';

        //user data
        this.user_name = '#top-bar-account';
    }
    
async HomePageCheck() {
    //klik semua menu
        await this.page.click(this.dashboard_menu);
        //await this.page.click(this.ads_placement_menu); dihilangkan sementara menunya
        await this.page.click(this.Promotion_menu);

    //check semua sub menu
        await expect(this.page.locator(this.dashboard_menu)).toContainText('Dashboard');
        // await expect(this.page.locator(this.ads_placement_submenu)).toContainText('Ads Placement'); dihilangkan sementara menunya
        await expect(this.page.locator(this.promotions_submenu)).toContainText('Promotion');
        //await expect(this.page.locator(this.landing_page_submenu)).toContainText('Landing page'); dihilangkan sementara menunya

        //menu dan submenunya dihilangkan sementara dari staging
        //await expect(this.page.locator(this.ads_placement_submenu)).toContainText('Ads Placement');
        //await expect(this.page.locator(this.keywords_bidding_submenu)).toContainText('Keywords Bidding');
        //await expect(this.page.locator(this.shop_ads_submenu)).toContainText('Shop Ads');

        await expect(this.page.locator(this.Promotion_menu)).toContainText('Promotion');
        await expect(this.page.locator(this.discount_submenu)).toContainText('Discount');
        await expect(this.page.locator(this.voucher_submenu)).toContainText('Voucher');
        //await expect(this.page.locator(this.bundle_deal_submenu)).toContainText('Bundle Deal');
        //await expect(this.page.locator(this.addon_deal_submenu)).toContainText('Add-on Deal');
        //await expect(this.page.locator(this.discount_package_submenu)).toContainText('Discount Package');
    }

async GoToDiscountSubmenu(){
        await this.page.click(this.Promotion_menu);
        await this.page.click(this.discount_submenu);
    }

async GoToVoucherSubmenu(){
        await this.page.click(this.Promotion_menu);
        await this.page.click(this.voucher_submenu);
    }
}
module.exports = {HomePage};
    