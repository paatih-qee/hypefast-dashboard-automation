const { expect } = require("@playwright/test");

class Discount_DuplicateDiscountPromotionPage {

constructor(page) {
    //locators
    this.page = page;
    this.discount_submenu = '#sub-menu-discount';
    this.voucher_submenu = '#sub-menu-voucher';
    this.header_discount_page = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[1]/h1';
    this.header_create_discount_page = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[1]/h1';
    this.title_create_discount_page_form = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/p';
    this.channel_droplist = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[2]/div/div/div[1]/div[2]';
    this.channel_droplist_icon = '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[2]/div/div/div[2]/div';
    this.brand_droplist = '#dicount-form-brand';
    this.discount_name = '#discount-form-name';
    this.add_products_button = '#discount-form-addProduct';
    this.update_button = '#batch-setting-update';
    this.first_list = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div[2]/div/div/table/tbody/tr[1]/td[2]/div/p';
    this.create_discount_button = '#discount-create';
    this.choose_Channels_MP_search ='//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[2]/div[2]/button';
    this.filter_sort = '#discount-sort';
    this.filter_sort_list = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div[1]/div[3]/div/div/div[2]';
    this.sort_news = 'text="Newest"';
    this.sort_desc = 'text="Latest"';
    this.apply_search_channel_MP = '#discount-filter-apply';
    this.Tokopedia_search_channel = '#discount-channel-tokopedia';
    this.Shopee_search_channel = '#discount-channel-shopee';

    //datepicker
    this.start_time= '#discount-form-startTime'
    this.start_calendar_back_arrow = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[1]/div[2]/div[2]/div[2]/div/div/button[1]';
    this.start_calendar_wrong_date = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[1]/div[2]/div[2]/div[2]/div/div/div[2]/div[2]/div[1]/div[1]';
    this.start_calendar_next_arrow= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[1]/div[2]/div[2]/div[2]/div/div/button[2]';
    this.start_calendar_pick= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[1]/div[2]/div[2]/div[2]/div/div/div[2]/div[2]/div[3]/div[4]';
    this.start_calendar_time= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[1]/div[2]/div[2]/div[2]/div/div/div[3]/div[2]/div/ul/li[930]';

    this.end_time= '#discount-form-endTime'
    this.end_calendar_back_arrow = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[3]/div/div/div[2]/div[2]/div/div/button[1]';
    this.end_calendar_wrong_date = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[3]/div/div/div[2]/div[2]/div/div/div[2]/div[2]/div[1]/div[1]';
    this.end_calendar_next_arrow= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[3]/div/div/div[2]/div[2]/div/div/button[2]';
    this.end_calendar_pick= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[3]/div/div/div[2]/div[2]/div/div/div[2]/div[2]/div[4]/div[3]';
    this.end_calendar_time= '//*[@id="root"]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[3]/div/div/div[2]/div[2]/div/div/div[3]/div[2]/div/ul/li[965]';

    //popup select product
    this.confirm_button = '#discount-form-confirm';
    this.cancel_button = '#discount-form-cancel';
    this.go_button_popup_add_products = '#go_to_page-apply';
    this.confirm_button_popup_add_products = '#confirmAddProduct';
    this.cancel_button_popup_add_products = '#chakra-modal-76 > footer > button.chakra-button.css-tdk3ot';
    this.go_to_page_popup_add_products = '#chakra-modal--body-76 > div.font-public.css-128yani > div.css-1bvc4cc > div > span > div > input';
    this.go_to_page_up_popup_add_products = '#chakra-modal--body-76 > div.font-public.css-128yani > div.css-1bvc4cc > div > span > div > div > div:nth-child(1) > svg';
    this.go_to_page_down_popup_add_products = '#chakra-modal--body-76 > div.font-public.css-128yani > div.css-1bvc4cc > div > span > div > div > div:nth-child(2) > svg';
    this.search_field_popup_add_products = '#select_product_modal-search-table';
    this.search_icon_popup_add_products = '#select_product_modal-search-table-add_on';
    this.brand_droplist_list = '//html/body/div[1]/div/div/div/div[2]/div/form/div/div[2]/div[2]/div[2]/div/div[2]';
    this.first_list_product = '#select-products-selection-line-1 > div > div > label > div > input';
    this.scond_list_product = '#select-products-selection-line-2 > div > div > label > div > input';
    this.fifth_list_product = '//html/body/div[3]/div[4]/div/section/div/div[2]/div/div/table/tbody/tr[5]/td[1]/div/div/label';
    this.fifth_list_product_name = '//html/body/div[4]/div[4]/div/section/div/div[2]/div/div/table/tbody/tr[1]/td[2]/div/p';
    this.header_popup_add_product = '//html/body/div[6]/div[4]/div/section/header';
    this.add_product_keyword_input = '#undefined-search-table';
    this.add_product_search_button = '#undefined-search-table-add_on';
    this.add_product_cancel_button = '#cancelAddProduct';

    //error create discount page
    this.discount_blank_error = '#root > div > div > div > div.css-1pip4vl > div > div:nth-child(1) > div > div.rebel-shadow.css-1sssswr > div:nth-child(3) > div.css-959zwe > p.chakra-text.css-1u0mnu4';
    this.start_date_blank_error = '#root > div > div > div > div.css-1pip4vl > div > div:nth-child(1) > div > div.rebel-shadow.css-1sssswr > div.css-0 > div > div.css-bk0ri0 > div.css-j931tg > p.chakra-text.css-16d3xix';
    this.end_date_blank_error = '#root > div > div > div > div.css-1pip4vl > div > div:nth-child(1) > div > div.rebel-shadow.css-1sssswr > div.css-0 > div > div.css-rltemf > div > div > p';
    this.start_date_less_than_today_error = '#root > div > div > div > div.css-1pip4vl > div > div:nth-child(1) > div > div.rebel-shadow.css-1sssswr > div.css-0 > div > div.css-bk0ri0 > div.css-j931tg > p.chakra-text.css-4uu2nl';
    this.end_date_less_than_today_error = '#root > div > div > div > div.css-1pip4vl > div > div:nth-child(1) > div > div.rebel-shadow.css-1sssswr > div.css-0 > div > div.css-rltemf > div > div > p';
    this.end_date_blank_error = '#root > div > div > div > div.css-1pip4vl > div > div:nth-child(1) > div > div.rebel-shadow.css-1sssswr > div.css-0 > div > div.css-rltemf > div > div > p';
    this.start_date_duration_error = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[3]/div/div[1]/div[2]/p[1]';
    this.error_double_product_discount = '//html/body/div[2]/ul[5]/li/div/div/div/div';
    this.close_error_double_product_discount= '//html/body/div[2]/ul[5]/li/div/div/button';
    this.close_error = '//html/body/div[2]/ul[5]/li/div/div/button';

    // channel
    this.tokopedia = 'text="Tokopedia"';
    this.shopee = 'text="Shopee"';
    this.all_MP = 'text="Shopee & Tokopedia"';

    //bulk checklist product
    this.bulk_checklist_radio_button = '#discount-form-select_all';

    //set discount list
    this.Set_Discount_base_on_Discounted_Price ='text="Discounted Price"';
    this.Set_Discount_base_on_Discount ='#batch-setting > div > div:nth-child(2) > label > span.chakra-radio__label.css-1i66d7g';
    this.Set_Discount_base_on_Promotion_stock ='text="Promotion stock"';
    this.Set_Discount_base_on_Purchase_limit= 'text="Purchase limit"';

    //batch details setup
    this.amount_discounted_price_field = '//*[@id="batch_discounted_price-input"]';
    this.percent_discount_field ='#batch_discount-input';
    this.stock_promotion_stock_field = '#batch_promotion_stock-input';
    this.purchase_limit_field = '#batch_purchase_limit-input';

    //expand list prodak yang udah di diskon
    this.expand_list = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div/div[1]';
    this.expanded_list_discount_field = '#discount-form-set_variant_discount-1';
    this.expanded_list_discounted_price_field = '#discount-form-set_variant_discounted_price-1';
    this.expanded_promotion_stock_field = '#discount-form-set_variant_stock-1';
    this.expanded_purchase_limit_field = '#discount-form-set_variant_purchase_limit-1';
    this.expand_list_third = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[3]/div[1]';
    this.expand_list_second = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[2]/div[1]';
    this.third_expand_remove_button = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[3]/div[2]/div/div/div[1]/div[10]';
    this.expanded_list_name = '#discount-form-variant_name-1';
    this.expanded_remove_button = '#discount-form-delete_product';
    this.expanded_list_product = '#products-item';
    this.expanded_list_product_name = '#discount-form-product_name';

    this.first_expanded_list_name = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[1]/div[2]/div/div/div[2]/div/div/div[2]/p';
    this.first_expanded_discounted_price_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[1]/div[2]/div/div/div[2]/div/div/div[5]/div/div/div/input';
    this.first_expanded_discount_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[1]/div[2]/div/div/div[2]/div/div/div[6]/div/div/div/input';
    this.first_expanded_promotion_stock_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[1]/div[2]/div/div/div[2]/div/div/div[7]/div/div/div/input';
    this.first_expanded_purchase_limit_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[1]/div[2]/div/div/div[2]/div/div/div[8]';

    this.second_expanded_list_name = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[2]/div[2]/div/div/div[2]/div/div/div[2]/p';
    this.second_expanded_discounted_price_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[2]/div[2]/div/div/div[2]/div/div/div[5]/div/div/div/input';
    this.second_expanded_discount_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[2]/div[2]/div/div/div[2]/div/div/div[6]/div/div/div/input';
    this.second_expanded_promotion_stock_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[2]/div[2]/div/div/div[2]/div/div/div[7]/div/div/div/input';
    this.second_expanded_purchase_limit_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[2]/div[2]/div/div/div[2]/div/div/div[8]';

    this.third_expanded_list_name = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[3]/div[2]/div/div/div[2]/div/div/div[2]/p';
    this.third_expanded_discounted_price_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[3]/div[2]/div/div/div[2]/div/div/div[5]/div/div/div/input';
    this.third_expanded_discount_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[3]/div[2]/div/div/div[2]/div/div/div[6]/div/div/div/input';
    this.third_expanded_promotion_stock_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[3]/div[2]/div/div/div[2]/div/div/div[7]/div/div/div/input';
    this.third_expanded_purchase_limit_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[3]/div[2]/div/div/div[2]/div/div/div[8]';

    //confirm create discount pop up
    this.confirm_create_popup_header = '//html/body/div[4]/div[4]/div/section/header';
    this.confirm_create_popup_startdate = '//html/body/div[3]/div[4]/div/section/div/p/strong/text()[1]';
    this.confirm_create_popup_endadate = '//html/body/div[3]/div[4]/div/section/div/p/strong/text()[3]';
    this.confirm_create_popup_cancel_button = '#voucher-form-tokpedCancelSave';
    this.confirm_create_popup_confirm_button= '#voucher-form-tokpedConfirmSave';

    //confirm delete
    this.confirm_delete_popup_header = '//html/body/div[4]/div[4]/div/section/header';
    this.confirm_delete_cancel_button = '//html/body/div[4]/div[4]/div/section/footer/div/button[1]';
    this.confirm_delete_delete_button = '//html/body/div[4]/div[4]/div/section/footer/div/button[2]';

    //success created notif
    this.success_discount_creation = '//html/body/div[2]/ul[5]/li/div/div/div/div';

    //success deletion notif
    this.success_discount_deletion = '//html/body/div[2]/ul[5]/li/div/div/div/div'

    //discount page list view
    this.search_keyword_input= '#discount-search-table';
    this.search_button = '#discount-search-table-add_on';
    this.first_discount_list_view_name ='#root > div > div > div > div.css-1pip4vl > div > div.css-tiglit > div.css-16z38yh > div.css-0 > div > div > table > tbody > tr > td:nth-child(2) > div > p';
    this.first_discount_list_view_edit = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div[2]/div/div/div/table/tbody/tr/td[4]/div/div/div[1]/p';
    this.first_discount_list_view_duplicate = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div[2]/div/div/div/table/tbody/tr/td[4]/div/div/div[2]/p';
    this.first_discount_list_view_delete = '#delete-line-1';
    this.first_discount_list_view_enddiscount = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div[2]/div/div/div/table/tbody/tr/td[4]/div/div/div[4]/p';
    this.empty_discount_list_view = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/p';

}

async DuplicateDiscountShopee(){
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,"manual shopee 0308");
    await this.ClickSearchButton();
    await this.page.click(this.first_discount_list_view_duplicate);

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

    //change promotion name
    var set_discount_name = await RandomDiscountName();
    await this.page.fill(this.discount_name,set_discount_name);

    await this.page.click(this.expand_list);
    //tambahkan tc verifikasi data dari hasil duplicate

    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await this.page.waitForLoadState();
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");

    //validasidiscount creation
    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,set_discount_name);
    await this.ClickSearchButton();

    //click delete
    await this.page.click(this.first_discount_list_view_delete);
    await expect(this.page.locator(this.confirm_delete_popup_header)).toContainText("Delete Discount");
    await expect(this.page.locator(this.confirm_delete_delete_button)).toContainText("Delete");
    await this.page.click(this.confirm_delete_delete_button);

    //validate empty data
    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,set_discount_name);
    await this.ClickSearchButton();
    await expect(this.page.locator(this.empty_discount_list_view)).toContainText("Data Empty");
}

async DuplicateDiscountShopeeAddAndRemoveProduct(){
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,"manual shopee 0308");
    await this.ClickSearchButton();
    await this.page.click(this.first_discount_list_view_duplicate);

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

    //change promotion name
    await this.page.fill(this.discount_name,"shopee automation duplicate");

    //await this.page.click(this.expand_list);
    await this.page.click(this.expand_list);
    await expect(this.page.locator(this.first_expanded_list_name)).toContainText("Auto Product Create 1");
    await expect(this.page.locator(this.first_expanded_discounted_price_field)).toHaveValue("4500");
    await expect(this.page.locator(this.first_expanded_discount_field)).toHaveValue("10");
    await this.page.click(this.expand_list);

    await this.page.click(this.expand_list_second);
    await expect(this.page.locator(this.second_expanded_list_name)).toContainText("Auto Product Create 2");
    await expect(this.page.locator(this.second_expanded_discounted_price_field)).toHaveValue("5400");
    await expect(this.page.locator(this.second_expanded_discount_field)).toHaveValue("10");
    await this.page.click(this.expand_list_second);

    await this.page.click(this.expand_list_third);
    await expect(this.page.locator(this.third_expanded_list_name)).toContainText("Auto Product Create 3");
    await expect(this.page.locator(this.third_expanded_discounted_price_field)).toHaveValue("4950");
    await expect(this.page.locator(this.third_expanded_discount_field)).toHaveValue("10");
    await this.page.click(this.third_expand_remove_button);

    await this.page.click(this.add_products_button);
    await this.page.fill(this.search_field_popup_add_products, "auto stand hp");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.fill(this.search_field_popup_add_products, "");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.confirm_button_popup_add_products);

    //change value from the list
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discounted_Price);
    await this.page.fill(this.amount_discounted_price_field, "1800");
    await this.page.fill(this.stock_promotion_stock_field, "7");
    await this.page.click(this.update_button);
    await this.page.click(this.expand_list);
    await expect(this.page.locator(this.first_expanded_list_name)).toContainText("Auto Product Create 1");
    await expect(this.page.locator(this.first_expanded_discounted_price_field)).toHaveValue("1800");
    await expect(this.page.locator(this.first_expanded_promotion_stock_field)).toHaveValue("7");
    await this.page.click(this.expand_list);

    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await this.page.waitForLoadState();
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");

    //verify data changes after duplication
    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await this.page.fill(this.search_keyword_input,"shopee automation duplicate");
    await this.ClickSearchButton();
    await this.page.click(this.first_discount_list_view_edit);

    await this.page.click(this.expand_list);
    await expect(this.page.locator(this.first_expanded_list_name)).toContainText("Auto Product Create 1");
    await expect(this.page.locator(this.first_expanded_discounted_price_field)).toHaveValue("1800");
    await expect(this.page.locator(this.first_expanded_promotion_stock_field)).toHaveValue("7");
    await this.page.click(this.expand_list);

    await this.page.click(this.expand_list_second);
    await expect(this.page.locator(this.second_expanded_list_name)).toContainText("Auto Product Create 2");
    await expect(this.page.locator(this.second_expanded_discounted_price_field)).toHaveValue("1800");
    await expect(this.page.locator(this.second_expanded_promotion_stock_field)).toHaveValue("7");
    await this.page.click(this.expand_list_second);

    await this.page.click(this.expand_list_third);
    await expect(this.page.locator(this.third_expanded_list_name)).toContainText("auto stand hp");
    await expect(this.page.locator(this.third_expanded_discounted_price_field)).toHaveValue("1800");
    await expect(this.page.locator(this.third_expanded_promotion_stock_field)).toHaveValue("7");
    await this.page.click(this.expand_list_third);

    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,"shopee automation duplicate");
    await this.ClickSearchButton();

    //click delete
    await this.page.click(this.first_discount_list_view_delete);
    await expect(this.page.locator(this.confirm_delete_popup_header)).toContainText("Delete Discount");
    await expect(this.page.locator(this.confirm_delete_delete_button)).toContainText("Delete");
    await this.page.click(this.confirm_delete_delete_button);

    //validate empty data
    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,"shopee automation duplicate");
    await this.ClickSearchButton();
    await expect(this.page.locator(this.empty_discount_list_view)).toContainText("Data Empty");
}

async VerifyOverlappedfDuplicateDiscountShopee(){
    var discount_name = await RandomDiscountName();
    await this.page.click(this.channel_droplist_icon);
    await this.page.click(this.shopee);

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

    //change promotion name
    await this.page.fill(this.discount_name,discount_name);

    await this.page.click(this.add_products_button);
    await this.page.fill(this.search_field_popup_add_products, "auto hanger multifungsi");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.fill(this.search_field_popup_add_products, "");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.confirm_button_popup_add_products);

    //batch setting
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discount);
    await this.page.fill(this.percent_discount_field, "17");
    await this.page.click(this.update_button);
    await this.page.click(this.expand_list);
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("auto hanger multifungsi");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=0")).toHaveValue("17");

    //confirm discount
    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await this.page.waitForLoadState();
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");

    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,discount_name);
    await this.ClickSearchButton();
    await this.page.click(this.first_discount_list_view_duplicate);
    await this.page.fill(this.discount_name,"shopee overlaped duplicate");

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

    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.error_double_product_discount+">> nth=1")).toContainText("Item is already in other overlapped discount.");
    await this.page.click(this.confirm_create_popup_cancel_button);
    await this.page.click(this.cancel_button);

    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await this.page.fill(this.search_keyword_input,discount_name);
    await this.ClickSearchButton();

    //click delete
    await this.page.click(this.first_discount_list_view_delete);
    await expect(this.page.locator(this.confirm_delete_popup_header)).toContainText("Delete Discount");
    await expect(this.page.locator(this.confirm_delete_delete_button)).toContainText("Delete");
    await this.page.click(this.confirm_delete_delete_button);
    //validate empty data
    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,"shopee automation duplicate");
    await this.ClickSearchButton();
    await expect(this.page.locator(this.empty_discount_list_view)).toContainText("Data Empty");
}

async DuplicateDiscountMultiChannelAddAndRemoveProduct(){
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,"multi duplicate 2807");
    await this.ClickSearchButton();
    await this.page.click(this.first_discount_list_view_duplicate);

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

    //change promotion name
    await this.page.fill(this.discount_name,"multi automation duplicate");

    //await this.page.click(this.expand_list);
    await this.page.click(this.expanded_list_product+">> nth=0");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("auto koper biru");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("auto koper biru");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("2070");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("2070");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=0")).toHaveValue("10");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=1")).toHaveValue("10");
    //await this.page.click(this.expanded_list_product+">> nth=0");

    await this.page.click(this.expanded_list_product+">> nth=1");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=2")).toContainText("auto frame kacamata");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=3")).toContainText("auto frame kacamata");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=2")).toHaveValue("1530");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=3")).toHaveValue("1530");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=2")).toHaveValue("10");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=3")).toHaveValue("10");
    await this.page.click(this.expanded_remove_button+">> nth=3");
    await this.page.click(this.expanded_remove_button+">> nth=2");

    await this.page.click(this.add_products_button);
    await this.page.fill(this.search_field_popup_add_products, "auto stand hp");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.fill(this.search_field_popup_add_products, "");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.confirm_button_popup_add_products);

    //change value from the list
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discounted_Price);
    await this.page.fill(this.amount_discounted_price_field, "1800");
    await this.page.fill(this.stock_promotion_stock_field, "7");
    await this.page.click(this.update_button);
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("auto koper biru");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("auto koper biru");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("1800");
    //nanti kalau multi duplicate 2807 uda ended, tolong di uncomment
    //await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("1800");
    await expect(this.page.locator(this.expanded_promotion_stock_field+">> nth=0")).toHaveValue("7");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=2")).toContainText("auto stand hp");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=3")).toContainText("auto stand hp");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=2")).toHaveValue("1800");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=3")).toHaveValue("1800");
    await expect(this.page.locator(this.expanded_promotion_stock_field+">> nth=1")).toHaveValue("7");

    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await this.page.waitForLoadState();
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");

    //verify data changes after duplication
    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await this.page.fill(this.search_keyword_input,"multi automation duplicate");
    await this.ClickSearchButton();
    await this.page.click(this.first_discount_list_view_edit);

    await this.page.click(this.expand_list+">> nth=0");
    await this.page.click(this.expand_list+">> nth=1");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("auto koper biru");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("auto koper biru");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("1800");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("1800");
    await expect(this.page.locator(this.expanded_promotion_stock_field+">> nth=0")).toHaveValue("7");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=2")).toContainText("auto stand hp");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=3")).toContainText("auto stand hp");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=2")).toHaveValue("1800");
    //await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=3")).toHaveValue("1800");
    await expect(this.page.locator(this.expanded_promotion_stock_field+">> nth=1")).toHaveValue("7");

    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,"multi automation duplicate");
    await this.ClickSearchButton();

    //click delete
    await this.page.click(this.first_discount_list_view_delete);
    await expect(this.page.locator(this.confirm_delete_popup_header)).toContainText("Delete Discount");
    await expect(this.page.locator(this.confirm_delete_delete_button)).toContainText("Delete");
    await this.page.click(this.confirm_delete_delete_button);
    //validate empty data
    //await this.page.click(this.voucher_submenu);
    //await this.page.click(this.discount_submenu);
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,"multi automation duplicate");
    //await this.page.waitForTimeout(3000);
    await this.ClickSearchButton();
    await expect(this.page.locator(this.empty_discount_list_view)).toContainText("Data Empty");
}

async DuplicateDiscountTokpedAndRemoveProduct(){
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,"Tokped manual duplicated 2807");
    await this.ClickSearchButton();
    await this.page.click(this.first_discount_list_view_duplicate);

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

    //change promotion name
    await this.page.fill(this.discount_name,"tokped automation duplicate");

    //verify detail prodcuts from previous discount
    await this.page.click(this.expanded_list_product+">> nth=0");
    await this.page.click(this.expanded_list_product+">> nth=1");
    await this.page.click(this.expanded_list_product+">> nth=2");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("auto frame kacamata");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("auto stand hp");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=2")).toContainText("auto wadah pensil");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("1530");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("2970");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=2")).toHaveValue("3600");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=0")).toHaveValue("10");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=1")).toHaveValue("10");
    await expect(this.page.locator(this.expanded_list_discount_field+">> nth=2")).toHaveValue("10");

    //remove one product from previous discount
    await this.page.click(this.expanded_remove_button+">> nth=2");

    //should add step to add new product here

    //change value from the list using batch setting
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discounted_Price);
    await this.page.fill(this.amount_discounted_price_field, "1000");
    await this.page.fill(this.purchase_limit_field, "4");
    await this.page.click(this.update_button);

    //verify details after batch setting
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("auto frame kacamata");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("1000");
    await expect(this.page.locator(this.expanded_purchase_limit_field+">> nth=0")).toHaveValue("4");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("auto stand hp");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("1000");
    await expect(this.page.locator(this.expanded_purchase_limit_field+">> nth=1")).toHaveValue("4");

    //confirm changes
    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await this.page.waitForLoadState();
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");

    //verify data changes after duplication
    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await this.page.fill(this.search_keyword_input,"tokped automation duplicate");
    await this.ClickSearchButton();
    await this.page.click(this.first_discount_list_view_edit);
    await this.page.click(this.expand_list+">> nth=0");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=0")).toContainText("auto frame kacamata");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=0")).toHaveValue("1000");
    await expect(this.page.locator(this.expanded_purchase_limit_field+">> nth=0")).toHaveValue("4");
    await expect(this.page.locator(this.expanded_list_product_name+">> nth=1")).toContainText("auto stand hp");
    await expect(this.page.locator(this.expanded_list_discounted_price_field+">> nth=1")).toHaveValue("1000");
    await expect(this.page.locator(this.expanded_purchase_limit_field+">> nth=1")).toHaveValue("4");

    //search and delete the discount
    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,"tokped automation duplicate");
    await this.ClickSearchButton();
    await this.page.click(this.first_discount_list_view_delete);
    await expect(this.page.locator(this.confirm_delete_popup_header)).toContainText("Delete Discount");
    await expect(this.page.locator(this.confirm_delete_delete_button)).toContainText("Delete");
    await this.page.click(this.confirm_delete_delete_button);

    //validate empty data
    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,"tokped automation duplicate");
    await this.ClickSearchButton();
    await expect(this.page.locator(this.empty_discount_list_view)).toContainText("Data Empty");
}

async ClickSearchButton() {
    await this.page.click(this.search_button);
    await this.page.click(this.search_button);
    await this.page.click(this.search_button);
}

}

const RandomDiscountName = async ()  => {
    const discount_name = Math.random().toString(36).substring(3,9)
    return discount_name;
  }
module.exports = {Discount_DuplicateDiscountPromotionPage, RandomDiscountName};