const { expect } = require("@playwright/test");

class Discount_CreateDiscountPage {

constructor(page) {
        //locators
        this.page = page;
        this.header_create_discount_page = '#root > div > div > div > div.css-1pip4vl > div > form > div > div.css-bxak8j > h1';
        this.title_create_discount_page_form = '#root > div > div > div > div.css-1pip4vl > div > form > div > div.rebel-shadow.css-1sssswr > p';
        this.channel_droplist = '#input-label-channel';
        this.brand_droplist = '//html/body/div[1]/div/div/div/div[2]/div/form/div/div[2]/div[2]/div[2]/div/div/div[1]/div[2]/input';
        this.discount_name = '#name-id';
        this.start_time = '#root > div > div > div > div.css-1pip4vl > div > form > div > div.rebel-shadow.css-1sssswr > div.css-0 > div > div.css-bk0ri0 > div.css-j931tg > div > div > button';
        this.end_time = '#root > div > div > div > div.css-1pip4vl > div > form > div > div.rebel-shadow.css-1sssswr > div.css-0 > div > div.css-rltemf > div > div > div > div > button';
        this.add_products_button = '#root > div > div > div > div.css-1pip4vl > div > form > div > div.rebel-shadow.css-qyw7z3 > div.css-1lekzkb > button';
        this.confirm_button = '#root > div > div > div > div.css-1pip4vl > div > form > div > div.css-dj9mir > button.chakra-button.css-77qypf';
        this.cancel_button = '#root > div > div > div > div.css-1pip4vl > div > form > div > div.css-dj9mir > button.chakra-button.css-14039xq';
        this.go_button_popup_add_products = '#chakra-modal--body-76 > div.font-public.css-128yani > div.css-1bvc4cc > button > span';
        this.confirm_button_popup_add_products = '//html/body/div[3]/div[4]/div/section/footer/button[2]';
        this.cancel_button_popup_add_products = '#chakra-modal-76 > footer > button.chakra-button.css-tdk3ot';
        this.go_to_page_popup_add_products = '#chakra-modal--body-76 > div.font-public.css-128yani > div.css-1bvc4cc > div > span > div > input';
        this.go_to_page_up_popup_add_products = '#chakra-modal--body-76 > div.font-public.css-128yani > div.css-1bvc4cc > div > span > div > div > div:nth-child(1) > svg';
        this.go_to_page_down_popup_add_products = '#chakra-modal--body-76 > div.font-public.css-128yani > div.css-1bvc4cc > div > span > div > div > div:nth-child(2) > svg';
        this.search_field_popup_add_products = '#name-id';
        this.search_icon_popup_add_products = '#chakra-modal--body-76 > div.css-3vjk35 > div > div > div > div > div > button';
        this.brand_droplist_list = '//html/body/div[1]/div/div/div/div[2]/div/form/div/div[2]/div[2]/div[2]/div/div[2]';

        //datepicker
        this.start_calender_next = '#root > div > div > div > div.css-1pip4vl > div > form > div > div.rebel-shadow.css-1sssswr > div.css-0 > div > div.css-bk0ri0 > div.css-j931tg > div.react-datepicker__tab-loop > div.react-datepicker-popper > div > div > button.react-datepicker__navigation.react-datepicker__navigation--next.react-datepicker__navigation--next--with-time';
        this.end_calender_next = '#root > div > div > div > div.css-1pip4vl > div > form > div > div.rebel-shadow.css-1sssswr > div.css-0 > div > div.css-rltemf > div > div > div.react-datepicker__tab-loop > div.react-datepicker-popper > div > div > button.react-datepicker__navigation.react-datepicker__navigation--next.react-datepicker__navigation--next--with-time';
        this.start_date_calender_pick = '//*[@id="root"]/div/div/div/div[2]/div/form/div/div[2]/div[4]/div/div[1]/div[2]/div[2]/div[2]/div/div/div[2]/div[2]/div[3]/div[5]';
        this.end_date_calender_pick = '//html/body/div[1]/div/div/div/div[2]/div/form/div/div[2]/div[4]/div/div[3]/div/div/div[2]/div[2]/div/div/div[2]/div[2]/div[6]/div[7]';
        this.choose_start_time_calender = '#root > div > div > div > div.css-1pip4vl > div > form > div > div.rebel-shadow.css-1sssswr > div.css-0 > div > div.css-bk0ri0 > div.css-j931tg > div.react-datepicker__tab-loop > div.react-datepicker-popper > div > div > div.react-datepicker__time-container > div.react-datepicker__time > div > ul > li:nth-child(46)';
        this.choose_end_time_calender = '#root > div > div > div > div.css-1pip4vl > div > form > div > div.rebel-shadow.css-1sssswr > div.css-0 > div > div.css-rltemf > div > div > div.react-datepicker__tab-loop > div.react-datepicker-popper > div > div > div.react-datepicker__time-container > div.react-datepicker__time > div > ul > li:nth-child(45)';
   
        //popup select product
        this.first_list_product = '//html/body/div[3]/div[4]/div/section/div/div[2]/div/div/table/tbody/tr[2]/td[1]/div/div/label/div/input';
    
        //error create discount page
        this.discount_blank_error = '//html/body/div[1]/div/div/div/div[2]/div/form/div/div[2]/div[3]/div[2]/p[1]';
        this.start_date_blank_error = '//html/body/div[1]/div/div/div/div[2]/div/form/div/div[2]/div[4]/div/div[1]/div[2]/p[1]';
        this.end_date_blank_error = '//html/body/div[1]/div/div/div/div[2]/div/form/div/div[2]/div[4]/div/div[3]/div/div/p';


    }

async validateCreateDiscountPage(){
        await expect(this.page.locator(this.header_create_discount_page)).toContainText('Create New Discount Promotion');
        await expect(this.page.locator(this.title_create_discount_page_form)).toContainText('Basic Information');
}

async CreateDiscount(){
    await this.page.fill(this.channel_droplist,'s' );
    await this.page.press(this.channel_droplist, "Enter");

    await this.page.fill(this.brand_droplist,'i' );
    await this.page.press(this.brand_droplist_list, "Enter");

    await this.page.fill(this.discount_name, 'testing discount');

    await this.page.click(this.start_time);
    await this.page.click(this.start_calender_next);
    await this.page.click(this.start_date_calender_pick);
    await this.page.click(this.choose_start_time_calender);

    await this.page.click(this.end_time);
    await this.page.click(this.end_calender_next);
    await this.page.click(this.end_date_calender_pick);
    await this.page.click(this.choose_end_time_calender);

    await this.page.click(this.add_products_button);
}
async checkValidationCreateDiscountPage(){
    await this.page.fill(this.channel_droplist,'s' );
    await this.page.press(this.channel_droplist, "Enter");

    await this.page.fill(this.brand_droplist,'i' );
    await this.page.press(this.brand_droplist_list, "Enter");

    await this.page.click(this.add_products_button);

    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);

    await this.page.click(this.confirm_button);

    await expect(this.page.locator(this.discount_blank_error)).toContainText('Name is required');
    await expect(this.page.locator(this.start_date_blank_error)).toContainText('Start time is required');
    await expect(this.page.locator(this.end_date_blank_error)).toContainText('End time is required');

    await this.page.waitForTimeout(4000);


}

}
module.exports = {Discount_CreateDiscountPage};
    