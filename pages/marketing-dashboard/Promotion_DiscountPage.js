const { expect } = require("@playwright/test");

class Promotion_DiscountPage {

constructor(page) {
        //locators
        this.page = page;
        this.header_discount_page = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[1]/h1';
        this.create_discount_button = '#discount-create';
        this.channel_list = '#root > div > div > div > div.css-1pip4vl > div > div.css-tiglit > div.css-16z38yh > div.css-3vjk35 > div.chakra-stack.css-8vjl7u > div > div > div > div > div.css-1wy0on6';
        this.apply_button = '#discount-filter-apply';
        this.search_keyword_input= '#discount-search-table';
        this.search_button = '#discount-search-table-add_on';
        this.filter_status = '#discount-status';
        this.filter_sort = '#discount-sort';
        this.filter_sort_list = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div[1]/div[3]/div/div/div[2]';

        //status filter
        this.status_all = 'text="All"';
        this.status_ongoing = 'text="OnGoing"';
        this.status_upcoming = 'text="UpComing"';
        this.status_ended = 'text="Ended"';

        //diskon status 
        this.discount_status = '#discount-status-line-1';

        //sort
        this.sort_news = 'text="Newest"';
        this.sort_desc = 'text="Latest"';

        //list prodak 
        this.first_list = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div[2]/div/div/table/tbody/tr[1]/td[2]/div/p';
    }

async DiscountSubmenuCheck(){

        await expect(this.page.locator(this.header_discount_page)).toContainText('Discount');
        await expect(this.page.locator(this.create_discount_button)).toContainText('Create discount');
        await expect(this.page.locator(this.apply_button)).toContainText('Apply');

        await this.page.click(this.filter_status);
        await expect(this.page.locator(this.status_all)).toContainText('All');
        await expect(this.page.locator(this.status_ongoing)).toContainText('OnGoing');
        await expect(this.page.locator(this.status_upcoming)).toContainText('UpComing');
        await expect(this.page.locator(this.status_ended)).toContainText('Ended');

        await this.page.click(this.filter_sort);
        await expect(this.page.locator(this.filter_sort_list)).toContainText('Newest');
        await expect(this.page.locator(this.filter_sort_list)).toContainText('Latest');
        await expect(this.page.locator(this.create_discount_button)).toContainText('Create discount');
}
async checkFilterDiscountStatus(){
    await this.page.click(this.channel_list);
    await this.page.click(this.status_upcoming);
    await this.page.click(this.channel_list);
    await this.page.click(this.channel_list);
    await expect(this.page.locator(this.discount_status)).toContainText('upcoming');

    await this.page.click(this.channel_list);
    await this.page.click(this.status_ongoing);
    await this.page.click(this.channel_list);
    await this.page.click(this.channel_list);
    await expect(this.page.locator(this.discount_status)).toContainText('ongoing');
}

async checksearch(){
    var First_product_name = await this.page.textContent(this.first_list);
    await this.page.fill(this.search_keyword_input, First_product_name);
    await this.page.click(this.search_button);
    await expect(this.page.locator(this.first_list)).toContainText(First_product_name);
}

async GoToCreateDiscount(){
    await this.page.click(this.create_discount_button);
}

async DeleteDiscount(){
    
}

}
module.exports = {Promotion_DiscountPage};
    