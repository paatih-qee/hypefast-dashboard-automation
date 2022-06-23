const { expect } = require("@playwright/test");

class Promotion_DiscountPage {

constructor(page) {
        //locators
        this.page = page;
        this.Promotion_menu = '//html/body/div[1]/div/div/div/div[1]/div/div/div/div/div[1]/div[3]/button';
        this.discount_submenu = '//html/body/div[1]/div/div/div/div[1]/div/div/div/div/div[1]/div[3]/div/button[1]';
        this.create_discount_button = '#root > div > div > div > div.css-1pip4vl > div > div.css-tiglit > div.css-2k2qf4 > button';
        this.apply_button = '#root > div > div > div > div.css-1pip4vl > div > div.css-tiglit > div.css-2imjyh > div:nth-child(3) > button';
        this.discount_tab = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[1]/button[1]';
        this.product_tab = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div/div[1]/button[2]';
        this.channel_list = '#root > div > div > div > div.css-1pip4vl > div > div.css-tiglit > div.css-2imjyh > div:nth-child(2)';   
    }

async DiscountSubmenuCheck(){

        await expect(this.page.locator(this.discount_tab)).toContainText('Discounts');
        await expect(this.page.locator(this.product_tab)).toContainText('Products');
        await expect(this.page.locator(this.create_discount_button)).toContainText('Create Discount');
        await expect(this.page.locator(this.apply_button)).toContainText('Apply');
}
async CreateDiscount(){
    await this.page.click(this.Promotion_menu);
    await this.page.click(this.discount_submenu);
    await this.page.click(this.create_discount_button);
}

}
module.exports = {Promotion_DiscountPage};
    