const { expect } = require("@playwright/test");

class Discount_CreateDiscountPage {

constructor(page) {
        //locators
        this.page = page;
        this.header_create_discount_page = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[1]/h1';
        this.title_create_discount_page_form = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/p';
        this.channel_droplist = '#dicount-form-channel';
        this.channel_droplist_icon = '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[2]/div/div/div[2]/div';
        this.brand_droplist = '#dicount-form-brand';
        this.discount_name = '#discount-form-name';
        this.add_products_button = '#discount-form-addProduct';
        this.confirm_button = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[4]/button[2]';
        this.cancel_button = '#root > div > div > div > div.css-1pip4vl > div > form > div > div.css-dj9mir > button.chakra-button.css-14039xq';
        //this.channel_droplist = '#discount-form-channel';
        this.channel_droplist = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[2]/div/div[1]/div[1]/div';
        this.brand_droplist = '#discount-form-brand';
        this.discount_name = '#discount-form-name';
        this.start_time = '#discount-form-startTime';
        this.end_time = '#discount-form-endTime';
        this.add_products_button = '#discount-form-addProduct';
        this.confirm_button = '#discount-form-confirm';
        this.cancel_button = '#discount-form-cancel';
        this.go_button_popup_add_products = '#chakra-modal--body-76 > div.font-public.css-128yani > div.css-1bvc4cc > button > span';
        this.confirm_button_popup_add_products = '#discount-form-confirmAddProduct';
        this.cancel_button_popup_add_products = '#chakra-modal-76 > footer > button.chakra-button.css-tdk3ot';
        this.go_to_page_popup_add_products = '#chakra-modal--body-76 > div.font-public.css-128yani > div.css-1bvc4cc > div > span > div > input';
        this.go_to_page_up_popup_add_products = '#chakra-modal--body-76 > div.font-public.css-128yani > div.css-1bvc4cc > div > span > div > div > div:nth-child(1) > svg';
        this.go_to_page_down_popup_add_products = '#chakra-modal--body-76 > div.font-public.css-128yani > div.css-1bvc4cc > div > span > div > div > div:nth-child(2) > svg';
        this.search_field_popup_add_products = '#name-id';
        this.search_icon_popup_add_products = '#chakra-modal--body-76 > div.css-3vjk35 > div > div > div > div > div > button';
        this.brand_droplist_list = '//html/body/div[1]/div/div/div/div[2]/div/form/div/div[2]/div[2]/div[2]/div/div[2]';

        //batch setting
        this.batch_select_all = '#discount-form-select_all';
        this.batch_discounted_price_selection = '#batch-setting-set_price';
        this.batch_discounted_price_input = '#batch_discounted_price-input';
        this.batch_discount_selection = '#batch-setting-set_discount';
        this.batch_promotion_stock_input = '#batch_promotion_stock-input';
        this.batch_purchase_limit_input = '#batch_purchase_limit-input';
        this.batch_update_button = '#batch-setting-update';

        //datepicker
        this.start_time= '#discount-form-startTime'
        this.start_calendar_next_arrow= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[1]/div[2]/div[2]/div[2]/div/div/button[2]';
        this.start_calendar_pick= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[1]/div[2]/div[2]/div[2]/div/div/div[2]/div[2]/div[3]/div[4]';
        this.start_calendar_time= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[1]/div[2]/div[2]/div[2]/div/div/div[3]/div[2]/div/ul/li[930]';

        this.end_time= '#discount-form-endTime'
        this.end_calendar_next_arrow= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[3]/div/div/div[2]/div[2]/div/div/button[2]';
        this.end_calendar_pick= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[3]/div/div/div[2]/div[2]/div/div/div[2]/div[2]/div[4]/div[3]';
        this.end_calendar_time= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[3]/div/div/div[2]/div[2]/div/div/div[3]/div[2]/div/ul/li[965]';

        //popup select product
        this.first_list_product = '//*[@id="chakra-modal--body-35"]/div[2]/div/div/table/tbody/tr[1]/td[1]/div/div/label/div/input';
        this.header_popup_add_product = '//html/body/div[3]/div[4]/div/section/header';
        this.add_product_keyword_input = '#undefined-search-table';
        this.add_product_search_button = '#undefined-search-table-add_on';
        //this.first_list_product = '//html/body/div[3]/div[4]/div/section/div/div[2]/div/div/table/tbody/tr[2]/td[1]/div/div/label/div/input';
        this.add_product_cancel_button = '#discount-form-cancelAddProduct';
        this.add_product_confirm_button = '#discount-form-confirmAddProduct';


        //error create discount page 
        this.discount_blank_error = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div[2]';
        this.start_date_blank_error = '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[1]/div[2]/p[1]';
        this.end_date_blank_error = '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[3]/div/div/p';

        // channel
        this.tokopedia = 'text="Tokopedia"';
        this.shopee = 'text="Shopee"';

        // brand
        this.brand = 'text="ID / Monomom Official Shop"';

    }

async validateCreateDiscountPage(){
        await expect(this.page.locator(this.header_create_discount_page)).toContainText('Create New Discount Promotion');
        await expect(this.page.locator(this.title_create_discount_page_form)).toContainText('Basic Information');
        await expect(this.page.locator(this.channel_droplist)).toContainText('Choose channel');
        await this.page.click(this.channel_droplist);
        await expect(this.page.locator(this.tokopedia)).toContainText('Tokopedia');
        await expect(this.page.locator(this.shopee)).toContainText('Shopee');
        await this.page.click(this.channel_droplist);
        await this.page.click(this.brand_droplist);
        await expect(this.page.locator(this.brand)).toContainText('ID / Monomom Official Shop');
        await this.page.click(this.brand_droplist);
        await this.page.locator(this.add_products_button).isDisabled();
        //await expect(this.page.locator(this.add_products_button)).not.toBeEnable();

        //input some field to make button enable
        await this.page.click(this.channel_droplist);
        await this.page.click(this.tokopedia);
        await this.page.click(this.brand_droplist);
        await this.page.click(this.brand);
        await this.page.fill(this.discount_name, 'testing discount');
        //


        await this.page.click(this.add_products_button);
        await expect(this.page.locator(this.header_popup_add_product)).toContainText('Select Products');
        await expect(this.page.locator(this.add_product_cancel_button)).toContainText('Close');
        await expect(this.page.locator(this.add_product_confirm_button)).toContainText('Confirm');


}

async CreateDiscount(){
  
    await this.page.click(this.channel_droplist_icon);
    await this.page.click(this.tokopedia);

    await this.page.fill(this.discount_name, 'testing discount');

    // choose start time
    await this.page.click(this.start_time);
    await this.page.click(this.start_calendar_next_arrow);
    await this.page.click(this.start_calendar_pick);
    await this.page.click(this.start_calendar_time);

    // choose end time
    await this.page.click(this.end_time);
    await this.page.click(this.end_calendar_next_arrow);
    await this.page.click(this.end_calendar_next_arrow);
    await this.page.click(this.end_calendar_pick);
    await this.page.click(this.end_calendar_time);

    await this.page.click(this.add_products_button);
    await this.page.click(this.first_list_product);
    await this.page.click(this.add_product_confirm_button);

}
async checkValidationCreateDiscountPage(){
    await this.page.click(this.channel_droplist_icon);
    await this.page.click(this.tokopedia);

    await this.page.fill(this.discount_name, 'testing discount');

    await this.page.click(this.add_products_button);

    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);

    await this.page.click(this.confirm_button);

    //await expect(this.page.locator(this.discount_blank_error)).toContainText('Name is required');
    await expect(this.page.locator(this.start_date_blank_error)).toContainText('Start time is required');
    await expect(this.page.locator(this.end_date_blank_error)).toContainText('End time is required');

}
}
module.exports = {Discount_CreateDiscountPage};
    