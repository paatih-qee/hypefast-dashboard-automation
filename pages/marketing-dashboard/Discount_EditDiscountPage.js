const { expect } = require("@playwright/test");

class Discount_EditDiscountPage {

constructor(page) {
    //locators
    this.page = page;
    //menu
    this.edit_header = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[1]/h1';
    this.Discount_Promotion_Name_field = '#discount-form-name';
    this.discount_promotion_name_error = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[2]/div[2]/p[1]';
    this.search_keyword_input= '#discount-search-table';
    this.search_button = '#discount-search-table-add_on';

    this.first_discount_list_view_edit = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div[2]/div/div/div/table/tbody/tr/td[4]/div/div/div[1]/p';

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

    this.error_popup_notification = '//html/body/div[2]/ul[5]/li/div/div/div/div';

    this.add_products_button = '#discount-form-addProduct';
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


    //list product added
    this.expanded_list_discount_field = '#discount-form-set_variant_discount-1';
    this.expanded_list_discounted_price_field = '#discount-form-set_variant_discounted_price-1';
    this.expanded_promotion_stock_field = '#discount-form-set_variant_stock-1';
    this.expanded_purchase_limit_field = '#discount-form-set_variant_purchase_limit-1';
    this.expanded_list_name = '#discount-form-variant_name-1';
    this.expanded_remove_button = '#discount-form-delete_product';
    this.expanded_list_product = '#products-item';
    this.expanded_list_product_name = '#discount-form-product_name';

    //bulk checklist product
    this.bulk_checklist_radio_button = '#discount-form-select_all';
    this.update_button = '#batch-setting-update';

    //set discount list
    this.Set_Discount_base_on_Discounted_Price ='text="Discounted Price"';
    this.Set_Discount_base_on_Discount ='#batch-setting > div > div:nth-child(2) > label > span.chakra-radio__label.css-1i66d7g';
    this.amount_discounted_price_field = '#batch_discounted_price-input';
    this.percent_discount_field ='#batch_discount-input';
    this.stock_promotion_stock_field = '#batch_promotion_stock-input';
    this.purchase_limit_field = '#batch_purchase_limit-input';

    //confirm create discount pop up
    this.confirm_create_popup_header = '//html/body/div[5]/div[4]/div/section/header';
    this.confirm_create_popup_startdate = '//html/body/div[3]/div[4]/div/section/div/p/strong/text()[1]';
    this.confirm_create_popup_endadate = '//html/body/div[3]/div[4]/div/section/div/p/strong/text()[3]';
    this.confirm_create_popup_cancel_button = '#voucher-form-tokpedCancelSave';
    this.confirm_create_popup_confirm_button= '#voucher-form-tokpedConfirmSave';
    this.success_discount_creation = '//html/body/div[2]/ul[5]/li/div/div/div/div';

}
    
async EditPageCheck() {
    await expect(this.page.locator(this.edit_header)).toContainText("Edit Discount Promotion");
}

async EditEndedDiscount() {
    //search for ended discount and click edit
    await this.page.fill(this.search_keyword_input,"shopee manual duplicate 2807");
    await this.ClickSearchButton();
    await this.page.click(this.first_discount_list_view_edit);

    //validate edit page
    await expect(this.page.locator(this.edit_header)).toContainText("Edit Discount Promotion");
    await expect((this.page.locator(this.Discount_Promotion_Name_field))).toHaveValue("shopee manual duplicate 2807");

    //click confirm and validate the error
    await this.page.click(this.confirm_button);
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.error_popup_notification)).toContainText("The end discount cannot be updated or deleted.");

}

async EditDiscountWithEmptyName(set_discount){
    await expect(this.page.locator(this.edit_header)).toContainText("Edit Discount Promotion");
    await expect((this.page.locator(this.Discount_Promotion_Name_field))).toHaveValue(set_discount);

    //blank name field
    await this.page.fill(this.Discount_Promotion_Name_field, "");

    //Click confirm
     await this.page.click(this.confirm_button);
     await expect(this.page.locator(this.discount_promotion_name_error)).toContainText("Name is required");
}

async EditDiscountShopee(set_discount){
    await expect(this.page.locator(this.edit_header)).toContainText("Edit Discount Promotion");
    await expect((this.page.locator(this.Discount_Promotion_Name_field))).toHaveValue(set_discount);

    //validate the value
    await this.page.click(this.expanded_list_product+">> nth=0");
    await this.page.click(this.expanded_list_product+">> nth=1");
    await this.page.click(this.expanded_list_product+">> nth=2");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=2")).toContainText("Product F Nona/agni UAT");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("Product D Nona/agni UAT");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("Product B Nona/agni UAT");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=2")).toHaveValue("69300");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("103500");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("108000");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=0")).toHaveValue("10");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=1")).toHaveValue("10");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=2")).toHaveValue("10");
    await expect(this.page.locator(this.expanded_promotion_stock_field+">> nth=0")).toHaveValue("7");
    await expect(this.page.locator(this.expanded_promotion_stock_field+">> nth=1")).toHaveValue("7");
    await expect(this.page.locator(this.expanded_promotion_stock_field+">> nth=2")).toHaveValue("7");

    //remove 2nd item
    await this.page.click(this.expanded_remove_button+">> nth=1");
    await this.page.click(this.expanded_list_product+">> nth=0");
    await this.page.click(this.expanded_list_product+">> nth=1");

    //add product
    await this.page.click(this.add_products_button);
    //1st product
    await this.page.fill(this.search_field_popup_add_products,"Product C Reclays UAT");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);

    //batch setting
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discount);
    await this.page.fill(this.percent_discount_field, "12");
    await this.page.fill(this.stock_promotion_stock_field, "4");
    await this.page.click(this.update_button);
    await this.page.click(this.expanded_list_product+">> nth=0");
    await this.page.click(this.expanded_list_product+">> nth=1");
    await this.page.click(this.expanded_list_product+">> nth=2");

    //validate the value after add new product and changes the setting
    /*await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("Product F Nona/agni UAT");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("Product D Nona/agni UAT");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=2")).toContainText("Product C Reclays UAT");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("67760");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("101200");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=2")).toHaveValue("69432");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=0")).toHaveValue("12");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=1")).toHaveValue("12");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=2")).toHaveValue("12");*/

    //Click confirm button
    await this.page.click(this.confirm_button);
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("Update discount success!");

}

async EditDiscountTokopedia(set_discount){
    await expect(this.page.locator(this.edit_header)).toContainText("Edit Discount Promotion");
    await expect((this.page.locator(this.Discount_Promotion_Name_field))).toHaveValue(set_discount);

    //validate the value
    await this.page.click(this.expanded_list_product+">> nth=0");
    await this.page.click(this.expanded_list_product+">> nth=1");
    await this.page.click(this.expanded_list_product+">> nth=2");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("auto stand hp");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("auto hanger multifungsi");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=2")).toContainText("auto gagang pintu");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("2970");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("4500");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=2")).toHaveValue("4500");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=0")).toHaveValue("10");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=1")).toHaveValue("10");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=2")).toHaveValue("10");

    //remove 3nd item
    await this.page.click(this.expanded_remove_button+">> nth=2");
    await this.page.click(this.expanded_list_product+">> nth=0");
    await this.page.click(this.expanded_list_product+">> nth=1");

    //batch setting
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discount);
    await this.page.fill(this.percent_discount_field, "12");
    await this.page.click(this.update_button);
    await this.page.click(this.expanded_list_product+">> nth=0");
    await this.page.click(this.expanded_list_product+">> nth=1");

    //validate the value after add new product and changes the setting
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("auto stand hp");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("auto hanger multifungsi");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("2904");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("4400");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=0")).toHaveValue("12");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=1")).toHaveValue("12");

    //Click confirm button
    await this.page.click(this.confirm_button);
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("Update discount success!");
}

async EditMultiDiscount(set_discount){
    await expect(this.page.locator(this.edit_header)).toContainText("Edit Discount Promotion");
    await expect((this.page.locator(this.Discount_Promotion_Name_field))).toHaveValue(set_discount);

    //validate the value
    await this.page.click(this.expanded_list_product+">> nth=0");
    await this.page.click(this.expanded_list_product+">> nth=1");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("auto hanger multifungsi");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("auto hanger multifungsi");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=2")).toContainText("auto gagang pintu");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=3")).toContainText("auto gagang pintu");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("4750");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("4750");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=2")).toHaveValue("4750");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=3")).toHaveValue("4750");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=0")).toHaveValue("5");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=1")).toHaveValue("5");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=2")).toHaveValue("5");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=3")).toHaveValue("5");

    //remove 2nd item shopee & tokped
    await this.page.click(this.expanded_remove_button+">> nth=3");
    await this.page.click(this.expanded_remove_button+">> nth=2");

    //batch setting
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discount);
    await this.page.fill(this.percent_discount_field, "12");
    await this.page.click(this.update_button);

    //validate the value after add new product and changes the setting
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("auto hanger multifungsi");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("auto hanger multifungsi");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("4400");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("4400");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=0")).toHaveValue("12");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=1")).toHaveValue("12");

    //Click confirm button
    await this.page.click(this.confirm_button);
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("Update discount success!");

}

async EditMultiRemoveAllShopee(set_discount){
    await expect(this.page.locator(this.edit_header)).toContainText("Edit Discount Promotion");
    await expect((this.page.locator(this.Discount_Promotion_Name_field))).toHaveValue(set_discount);

    //validate the value
    await this.page.click(this.expanded_list_product+">> nth=0");
    await this.page.click(this.expanded_list_product+">> nth=1");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("auto hanger multifungsi");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("auto hanger multifungsi");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=2")).toContainText("auto gagang pintu");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=3")).toContainText("auto gagang pintu");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("4750");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("4750");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=2")).toHaveValue("4750");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=3")).toHaveValue("4750");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=0")).toHaveValue("5");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=1")).toHaveValue("5");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=2")).toHaveValue("5");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=3")).toHaveValue("5");

    //remove all shopee product
    await this.page.click(this.expanded_remove_button+">> nth=2");
    await this.page.click(this.expanded_remove_button+">> nth=0");

    //batch setting
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discount);
    await this.page.fill(this.percent_discount_field, "12");
    await this.page.click(this.update_button);

    //validate the value after add new product and changes the setting
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("auto hanger multifungsi");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("auto gagang pintu");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("4400");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("4400");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=0")).toHaveValue("12");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=1")).toHaveValue("12");

    //Click confirm button
    await this.page.click(this.confirm_button);
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("Update discount success!");

}

async EditMultiRemoveAllTokped(set_discount){
    await expect(this.page.locator(this.edit_header)).toContainText("Edit Discount Promotion");
    await expect((this.page.locator(this.Discount_Promotion_Name_field))).toHaveValue(set_discount);

    //validate the value
    await this.page.click(this.expanded_list_product+">> nth=0");
    await this.page.click(this.expanded_list_product+">> nth=1");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("auto hanger multifungsi");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("auto hanger multifungsi");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=2")).toContainText("auto gagang pintu");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=3")).toContainText("auto gagang pintu");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("4750");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("4750");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=2")).toHaveValue("4750");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=3")).toHaveValue("4750");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=0")).toHaveValue("5");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=1")).toHaveValue("5");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=2")).toHaveValue("5");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=3")).toHaveValue("5");

    //remove all shopee product
    await this.page.click(this.expanded_remove_button+">> nth=3");
    await this.page.click(this.expanded_remove_button+">> nth=1");

    //batch setting
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discount);
    await this.page.fill(this.percent_discount_field, "12");
    await this.page.click(this.update_button);

    //validate the value after add new product and changes the setting
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("auto hanger multifungsi");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("auto gagang pintu");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("4400");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("4400");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=0")).toHaveValue("12");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=1")).toHaveValue("12");

    //Click confirm button
    await this.page.click(this.confirm_button);
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("Update discount success!");
}

async ClickSearchButton() {
    await this.page.click(this.search_button);
    await this.page.click(this.search_button);
    await this.page.click(this.search_button);
}

}
module.exports = {Discount_EditDiscountPage};
    