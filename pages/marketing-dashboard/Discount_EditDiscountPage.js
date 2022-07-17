const { expect } = require("@playwright/test");

class Discount_EditDiscountPage {

constructor(page) {
        //locators
        this.page = page;
        //menu
        this.Edit_header = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[1]/h1';
        this.Discount_Promotion_Name_field = '#discount-form-name';
    
        //Kalender
        //datepicker start
        this.start_time= '#discount-form-startTime'
        this.start_calendar_back_arrow = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[1]/div[2]/div[2]/div[2]/div/div/button[1]';
        this.start_calendar_wrong_date = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[1]/div[2]/div[2]/div[2]/div/div/div[2]/div[2]/div[1]/div[1]';
        this.start_calendar_next_arrow= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[1]/div[2]/div[2]/div[2]/div/div/button[2]';
        this.start_calendar_pick= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[1]/div[2]/div[2]/div[2]/div/div/div[2]/div[2]/div[3]/div[4]';
        this.start_calendar_time= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[1]/div[2]/div[2]/div[2]/div/div/div[3]/div[2]/div/ul/li[930]';
    //datepicker start
        this.end_time= '#discount-form-endTime'
        this.end_calendar_back_arrow = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[3]/div/div/div[2]/div[2]/div/div/button[1]';
        this.end_calendar_wrong_date = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[3]/div/div/div[2]/div[2]/div/div/div[2]/div[2]/div[1]/div[1]';
        this.end_calendar_next_arrow= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[3]/div/div/div[2]/div[2]/div/div/button[2]';
        this.end_calendar_pick= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[3]/div/div/div[2]/div[2]/div/div/div[2]/div[2]/div[4]/div[3]';
        this.end_calendar_time= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[3]/div/div/div[2]/div[2]/div/div/div[3]/div[2]/div/ul/li[965]';

        this.confirm_button = '#discount-form-confirm';
        this.cancel_button = '#discount-form-cancel';

      //popup add product
        this.go_button_popup_add_products = '#go_to_page-apply';
        this.confirm_button_popup_add_products = '#confirmAddProduct';
        this.cancel_button_popup_add_products = '#cancelAddProduct';
        this.go_to_page_popup_add_products = '#go_to_page-input';
        this.go_to_page_up_popup_add_products = '//html/body/div[4]/div[4]/div/section/div/div/div[3]/div[2]/div/span/div/div/div[1]';
        this.go_to_page_down_popup_add_products = '//html/body/div[4]/div[4]/div/section/div/div/div[3]/div[2]/div/span/div/div/div[2]';
        this.search_field_popup_add_products = '#select_product_modal-search-table';
        this.search_icon_popup_add_products = '#select_product_modal-search-table-add_on';
        this.brand_droplist_list = '//html/body/div[1]/div/div/div/div[2]/div/form/div/div[2]/div[2]/div[2]/div/div[2]';
        this.first_list_product = '#select-products-selection-line-1 > div > div > label > div > input';
        this.scond_list_product = '#select-products-selection-line-2 > div > div > label > div > input';
        this.fifth_list_product = '//html/body/div[3]/div[4]/div/section/div/div[2]/div/div/table/tbody/tr[5]/td[1]/div/div/label';
        this.fifth_list_product_name = '#select-products-products-line-1 > div > p';
      
      //popup confirm edit diskon
        this.Popup_Submit_Edit_Page_Confirm_btn = '#voucher-form-tokpedConfirmSave';
        this.Popup_Submit_Edit_Page_Cancel_btn = '#voucher-form-tokpedCancelSave';
    }
    
async EditPageCheck() {
    await expect(this.page.locator(this.Edit_header)).toContainText("Edit Discount Promotion");
 }

}
module.exports = {Discount_EditDiscountPage};
    