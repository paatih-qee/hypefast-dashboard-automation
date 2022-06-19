const { expect } = require("@playwright/test");

class Promotion_DiscountPage {

constructor(page) {
        //locators
        this.page = page;
        this.Promotion_menu = '#root > div > div > div > div.css-19xo6lj > div > div > div > div > div.css-j7qwjs > div:nth-child(3) > button > p';
        this.discount_submenu = '#root > div > div > div > div.css-19xo6lj > div > div > div > div > div.css-j7qwjs > div:nth-child(3) > div > button:nth-child(1) > p';
        this.create_discount_button = '#root > div > div > div > div.css-1pip4vl > div > div.css-tiglit > div.css-2k2qf4 > button';
        this.apply_button = '#root > div > div > div > div.css-1pip4vl > div > div.css-tiglit > div.css-2imjyh > div:nth-child(3) > button';
        this.discount_tab = '#tabs-9--tab-0';
        this.product_tab = '#tabs-9--tab-1';
        this.channel_list = '#root > div > div > div > div.css-1pip4vl > div > div.css-tiglit > div.css-2imjyh > div:nth-child(2)';   
    }

async DiscountSubmenuCheck(){
        await this.page.click(this.Promotion_menu);
        await this.page.click(this.discount_submenu);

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
    