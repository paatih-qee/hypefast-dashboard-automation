const { expect } = require("@playwright/test");

class HomePage {

constructor(page) {
        //locators
        this.page = page;
        //menu
        this.dashboard_menu = '#sub-menu-Dashboard ';
        this.Promotion_menu = '#side-bar-menu-promotion';

        this.ads_placement_submenu = '#sub-menu-ads_placement';
        this.promotions_submenu = '#side-bar-menu-promotion';
        this.landing_page_submenu = '#sub-menu-landing_page';
       
        this.discount_submenu = '#sub-menu-discount';
        this.voucher_submenu = '#sub-menu-voucher';
       
        //user data
        this.user_name = '#top-bar-account';

        //close popup connect brand
        this.close_connect_brand_popup ='//html/body/div[2]/ul[6]/li/div/div/button';
    }
    
async HomePageCheck() {
    //close connect brand popup
        await this.page.click(this.close_connect_brand_popup);
 
    //klik semua menu
        await this.page.click(this.dashboard_menu);
        //await this.page.click(this.ads_placement_menu); dihilangkan sementara menunya
        await this.page.click(this.Promotion_menu);

    //check semua sub menu
        await expect(this.page.locator(this.dashboard_menu)).toContainText('Dashboard');
        await expect(this.page.locator(this.promotions_submenu)).toContainText('Promotion');
       
        await expect(this.page.locator(this.Promotion_menu)).toContainText('Promotion');
        await expect(this.page.locator(this.discount_submenu)).toContainText('Discount');
        await expect(this.page.locator(this.voucher_submenu)).toContainText('Voucher');
    }

async GoToDiscountSubmenu(){
    //close connect brand popup
    await this.page.click(this.close_connect_brand_popup);

        await this.page.click(this.Promotion_menu);
        await this.page.click(this.discount_submenu);
    }
async GoToDiscountSubmenuWithoutClickPromotionMenu(){     
    await this.page.click(this.discount_submenu);
}

async GoToVoucherSubmenu(){
    //close connect brand popup
    await this.page.click(this.close_connect_brand_popup);
        await this.page.click(this.Promotion_menu);
        await this.page.click(this.voucher_submenu);
    }
}
module.exports = {HomePage};
    