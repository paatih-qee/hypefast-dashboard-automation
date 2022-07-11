const { expect } = require("@playwright/test");

class Discount_CreateDiscountPage {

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

        //numpang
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

        // brand
        this.brand = 'text="ID / Monomom Official Shop"';

        // nama prodak list yang di add di page sebelum confirm
        this.discoun_form_product_name = '#discount-form-product_name';

        //bulk checklist product
        this.bulk_checklist_radio_button = '#discount-form-select_all';

        //set discount list
        this.Set_Discount_base_on_Discounted_Price ='text="Discounted Price"';
        this.Set_Discount_base_on_Discount ='#batch-setting > div > div:nth-child(2) > label > span.chakra-radio__label.css-1i66d7g';
        this.Set_Discount_base_on_Promotion_stock ='text="Promotion stock"';
        this.Set_Discount_base_on_Purchase_limit= 'text="Purchase limit"';

        this.amount_discounted_price_field = '//*[@id="batch_discounted_price-input"]';
        this.percent_discount_field ='#batch_discount-input';
        this.stock_promotion_stock_field = '#batch_promotion_stock-input';
        this.purchase_limit_field = '#batch_purchase_limit-input';

        //expand list prodak yang udah di diskon
        this.expand_list = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div/div[1]';
        this.first_expand_list_discount_field = '#discount-form-set_variant_discount-1';
        this.first_expand_list_discounted_price_field = '#discount-form-set_variant_discounted_price-1';
        this.first_expand_promotion_stock_field = '#discount-form-set_variant_stock-1';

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
        this.first_discount_list_view_delete = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div[2]/div/div/div/table/tbody/tr/td[4]/div/div/div[3]/p';
        this.first_discount_list_view_duplicate = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div[2]/div/div/div/table/tbody/tr/td[4]/div/div/div[2]/p';
        this.first_discount_list_view_enddiscount = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/div[2]/div/div/div/table/tbody/tr/td[4]/div/div/div[4]/p';
        this.empty_discount_list_view = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div[3]/p';
    }

async validateCreateDiscountPage(){
        await expect(this.page.locator(this.header_create_discount_page)).toContainText('Create New Discount Promotion');
        await expect(this.page.locator(this.title_create_discount_page_form)).toContainText('Basic Information');
        //await expect(this.page.locator(this.channel_droplist)).toContainText('Choose channel');
        await this.page.click(this.channel_droplist_icon);
        await expect(this.page.locator(this.tokopedia)).toContainText('Tokopedia');
        await expect(this.page.locator(this.shopee)).toContainText('Shopee');
        await expect(this.page.locator(this.all_MP)).toContainText('Shopee & Tokopedia');

        //input some field to make button enable
        await this.page.click(this.tokopedia);
        await this.page.fill(this.discount_name, 'testing discount');
        
        //check popup add product
        await this.page.click(this.add_products_button);
        await expect(this.page.locator(this.go_button_popup_add_products)).toContainText('Go');
        await expect(this.page.locator(this.add_product_cancel_button)).toContainText('Close');
        await expect(this.page.locator(this.confirm_button_popup_add_products)).toContainText('Confirm');

        //back to create discount page and check page
        await this.page.click(this.add_product_cancel_button);
}
async CreateDiscountforAllMPWithDiscountPrice(){
    // set diskon pake discount price
    var set_discount = await RandomDiscountName();

    await this.page.click(this.channel_droplist_icon);
    await this.page.click(this.all_MP);
    await this.page.fill(this.discount_name,set_discount);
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
    //kluar popup dan pilih prodak yang pertama
    await this.page.click(this.first_list_product);
    await this.page.click(this.scond_list_product);
    await this.page.click(this.confirm_button_popup_add_products);
 
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discounted_Price);
    await this.page.fill(this.amount_discounted_price_field, "1000");
    await this.page.click(this.update_button);
    await this.page.click(this.expand_list);
//blm di tambahin sampe klik confirm dan validate
}
async CreateDiscountforAllMPWithDiscount(){
    // set diskon pake discount price
    var set_discount = await RandomDiscountName();

    await this.page.click(this.channel_droplist_icon);
    await this.page.click(this.all_MP);
    await this.page.fill(this.discount_name,set_discount);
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
    //pilih prodak yang pertama
    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);

    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discount);
    await this.page.fill(this.percent_discount_field, "10");
    await this.page.click(this.update_button);
    await this.page.click(this.expand_list);
//blm di tambahin sampe klik confirm dan validate
}

async CreateDiscountforTopedWithDiscountPrice(){
    // set diskon pake discount price
    var set_discount = await RandomDiscountName();

    await this.page.click(this.channel_droplist_icon);
    await this.page.click(this.tokopedia);
    await this.page.fill(this.discount_name,set_discount);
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

    //kluar popup dan pilih prodak yang pertama
    await this.page.fill(this.search_field_popup_add_products,"auto gagang pintu");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);
    
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discounted_Price);
    await this.page.fill(this.amount_discounted_price_field, "100");
    await this.page.click(this.update_button);
    await this.page.click(this.expand_list);

    //add discount
await expect(this.page.locator(this.first_expand_list_discounted_price_field)).toHaveValue("100");
await this.page.click(this.confirm_button);
await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
await this.page.click(this.confirm_create_popup_confirm_button);
await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");

await this.page.fill(this.search_keyword_input,set_discount);
await this.page.click(this.search_button);
var sucess_create_discount_name = await this.page.textContent(this.first_list);
await expect(this.page.locator(this.first_list)).toContainText(sucess_create_discount_name);

await this.page.fill(this.search_keyword_input,set_discount);
await this.page.click(this.search_button);

//click delete
await this.page.click(this.first_discount_list_view_delete);
await expect(this.page.locator(this.confirm_delete_popup_header)).toContainText("Delete Discount");
await expect(this.page.locator(this.confirm_delete_delete_button)).toContainText("Delete");
await this.page.click(this.confirm_delete_delete_button);

await this.page.click(this.voucher_submenu);
await this.page.click(this.discount_submenu);
await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
await this.page.fill(this.search_keyword_input,set_discount);
await this.page.click(this.search_button);
await expect(this.page.locator(this.empty_discount_list_view)).toContainText("Data Empty");

}

async CreateDiscountforTopedWithDiscount(){
    // set diskon pake discount price
    var set_discount = await RandomDiscountName();

    await this.page.click(this.channel_droplist_icon);
    await this.page.click(this.tokopedia);
    await this.page.fill(this.discount_name,set_discount);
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

    //pilih prodak yang pertama
    await this.page.fill(this.search_field_popup_add_products,"auto frame kacamata");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);

     await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discount);
    await this.page.fill(this.percent_discount_field, "10");
    await this.page.click(this.update_button);
    await this.page.click(this.expand_list);

    //add discount
    await expect(this.page.locator(this.first_expand_list_discount_field)).toHaveValue("10");
    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");

    await this.page.fill(this.search_keyword_input,set_discount);
    await this.page.click(this.search_button);
    var sucess_create_discount_name = await this.page.textContent(this.first_list);
    await expect(this.page.locator(this.first_list)).toContainText(sucess_create_discount_name);

    await this.page.fill(this.search_keyword_input,set_discount);
    await this.page.click(this.search_button);

    //click delete
    await this.page.click(this.first_discount_list_view_delete);
    await expect(this.page.locator(this.confirm_delete_popup_header)).toContainText("Delete Discount");
    await expect(this.page.locator(this.confirm_delete_delete_button)).toContainText("Delete");
    await this.page.click(this.confirm_delete_delete_button);

    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,set_discount);
    await this.page.click(this.search_button);
    await expect(this.page.locator(this.empty_discount_list_view)).toContainText("Data Empty");

}

async CreateDiscountforShopeeWithDiscount(discount_name){
    // set diskon pake discount price
    var discount_name = await RandomDiscountName();

    await this.page.click(this.channel_droplist_icon);
    await this.page.click(this.shopee);
    await this.page.fill(this.discount_name,discount_name);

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

    //pilih prodak yang pertama
    await this.page.fill(this.search_field_popup_add_products,"auto hanger multifungsi");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    var Fifth_product_name = await this.page.textContent(this.fifth_list_product_name);
    await this.page.click(this.confirm_button_popup_add_products);

    await expect(this.page.locator(this.discoun_form_product_name)).toContainText(Fifth_product_name);
    //await console.log(First_product_name);
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discount);
    await this.page.fill(this.percent_discount_field, "10");
    await this.page.fill(this.stock_promotion_stock_field, "7");
    await this.page.click(this.update_button);
    await this.page.click(this.expand_list);

    await expect(this.page.locator(this.first_expand_list_discount_field)).toHaveValue("10");
    await expect(this.page.locator(this.first_expand_promotion_stock_field)).toHaveValue("7");

//confirm discount
    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");

    await this.page.fill(this.search_keyword_input,discount_name);
    await this.page.click(this.search_button);
    var sucess_create_discount_name = await this.page.textContent(this.first_list);
    await expect(this.page.locator(this.first_list)).toContainText(sucess_create_discount_name);


    await this.page.fill(this.search_keyword_input,discount_name);
    await this.page.click(this.search_button);

    //click delete
    await this.page.click(this.first_discount_list_view_delete);
    await expect(this.page.locator(this.confirm_delete_popup_header)).toContainText("Delete Discount");
    await expect(this.page.locator(this.confirm_delete_delete_button)).toContainText("Delete");
    await this.page.click(this.confirm_delete_delete_button);

    //await expect(this.page.locator(this.success_discount_deletion)).toContainText("Delete discount success!");

    //search ulang expect data empty
    //ini bikin stuck
    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,discount_name);
    await this.page.click(this.search_button);
    await expect(this.page.locator(this.empty_discount_list_view)).toContainText("Data Empty");

}

async CreateDiscountforshopeeWithDiscountPrice(){
    // set diskon pake discount price
    var set_discount = await RandomDiscountName();

    await this.page.click(this.channel_droplist_icon);
    await this.page.click(this.shopee);
    await this.page.fill(this.discount_name,set_discount);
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

    //kluar popup dan pilih prodak yang pertama
    await this.page.fill(this.search_field_popup_add_products,"auto wadah pensil");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);
 
    //pindah ke page list confirm add discount
    var Fifth_product_name = await this.page.textContent(this.fifth_list_product_name);
    await expect(this.page.locator(this.discoun_form_product_name)).toContainText(Fifth_product_name);

    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discounted_Price);
    await this.page.fill(this.amount_discounted_price_field, "1000");
    await this.page.fill(this.stock_promotion_stock_field, "6");
    await this.page.click(this.update_button);
    await this.page.click(this.expand_list);

    //blm di tambahin sampe klik confirm dan validate
    await expect(this.page.locator(this.first_expand_list_discounted_price_field)).toHaveValue("1000");
    await expect(this.page.locator(this.first_expand_promotion_stock_field)).toHaveValue("6");

    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await this.page.waitForLoadState();
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");

    //validasidiscount creation
    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,set_discount);
    await this.page.click(this.search_button);

    //click delete
    await this.page.click(this.first_discount_list_view_delete);
    await expect(this.page.locator(this.confirm_delete_popup_header)).toContainText("Delete Discount");
    //await this.page.waitForTimeout(1000);
    await expect(this.page.locator(this.confirm_delete_delete_button)).toContainText("Delete");
    await this.page.click(this.confirm_delete_delete_button);

    //await expect(this.page.locator(this.success_discount_deletion)).toContainText("Delete discount success!");

    //search ulang expect data empty
    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,set_discount);
    await this.page.click(this.search_button);
    await expect(this.page.locator(this.empty_discount_list_view)).toContainText("Data Empty");

}

async CreateDiscountforshopeeWithDiscountPriceandPromotionStock(){
    // set diskon pake discount price
    var set_discount = await RandomDiscountName();

    await this.page.click(this.channel_droplist_icon);
    await this.page.click(this.shopee);
    await this.page.fill(this.discount_name,set_discount);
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

    await this.page.fill(this.search_field_popup_add_products,"auto wadah pensil");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);

    //pindah ke page list confirm add discount
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discounted_Price);
    await this.page.fill(this.amount_discounted_price_field, "1000");
    await this.page.fill(this.stock_promotion_stock_field, "10");
    await this.page.click(this.update_button);
    await this.page.click(this.expand_list);
    //blm di tambahin sampe klik confirm dan validate
    //add discount
    await expect(this.page.locator(this.first_expand_list_discounted_price_field)).toHaveValue("1000");
    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");

    await this.page.fill(this.search_keyword_input,set_discount);
    await this.page.click(this.search_button);
    var sucess_create_discount_name = await this.page.textContent(this.first_list);
    await expect(this.page.locator(this.first_list)).toContainText(sucess_create_discount_name);

    await this.page.fill(this.search_keyword_input,set_discount);
    await this.page.click(this.search_button);

    //click delete
    await this.page.click(this.first_discount_list_view_delete);
    await expect(this.page.locator(this.confirm_delete_popup_header)).toContainText("Delete Discount");
    await expect(this.page.locator(this.confirm_delete_delete_button)).toContainText("Delete");
    await this.page.click(this.confirm_delete_delete_button);

    await this.page.click(this.voucher_submenu);
    await this.page.click(this.discount_submenu);
    await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
    await this.page.fill(this.search_keyword_input,set_discount);
    await this.page.click(this.search_button);
    await expect(this.page.locator(this.empty_discount_list_view)).toContainText("Data Empty");
}

async checkValidationDoubleCreateProductDiscountToped(){
 // set diskon pake discount price
 var set_discount = await RandomDiscountName();

 await this.page.click(this.channel_droplist_icon);
 await this.page.click(this.tokopedia);
 await this.page.fill(this.discount_name,set_discount);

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

 //pilih spesifik prodak
await this.page.fill(this.search_field_popup_add_products, "auto hanger multifungsi")
await this.page.click(this.search_icon_popup_add_products);
await this.page.click(this.search_icon_popup_add_products);
await this.page.click(this.search_icon_popup_add_products);
 await this.page.click(this.first_list_product);
 await this.page.click(this.confirm_button_popup_add_products);

 await this.page.click(this.bulk_checklist_radio_button);
 await this.page.click(this.Set_Discount_base_on_Discount);
 await this.page.fill(this.percent_discount_field, "10");
 await this.page.click(this.update_button);
 await this.page.click(this.expand_list);

 //add discount
 await expect(this.page.locator(this.first_expand_list_discount_field)).toHaveValue("10");
 await this.page.click(this.confirm_button);
 await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
 await this.page.click(this.confirm_create_popup_confirm_button);
 await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");
 await this.page.click(this.close_error);
 

 //add lagi prodak yang sama
 await this.page.click(this.create_discount_button);
 await this.page.click(this.channel_droplist_icon);
 await this.page.click(this.tokopedia);
 await this.page.fill(this.discount_name,set_discount);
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

 //pilih spesifik prodak
await this.page.fill(this.search_field_popup_add_products, "hanger multifungsi")
await this.page.click(this.search_icon_popup_add_products);
await this.page.click(this.search_icon_popup_add_products);
await this.page.click(this.search_icon_popup_add_products);
 await this.page.click(this.first_list_product);
 await this.page.click(this.confirm_button_popup_add_products);

 await this.page.click(this.bulk_checklist_radio_button);
 await this.page.click(this.Set_Discount_base_on_Discount);
 await this.page.fill(this.percent_discount_field, "10");
 await this.page.click(this.update_button);
 await this.page.click(this.expand_list);
 await expect(this.page.locator(this.first_expand_list_discount_field)).toHaveValue("10");

 //add discount
 await this.page.click(this.confirm_button);
 await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
 await this.page.click(this.confirm_create_popup_confirm_button);
 const notifErrorDobleAdd = this.page.locator(this.success_discount_creation);
 await notifErrorDobleAdd.waitFor();  
 await expect(this.page.locator(this.error_double_product_discount)).toContainText("Diskon produk telah dijadwalkan, aktif, atau dialihkan.");
 await this.page.click(this.close_error_double_product_discount);

 await this.page.click(this.confirm_create_popup_cancel_button);
 await this.page.click(this.cancel_button);

 //search diskon code buat di delete
 await this.page.click(this.voucher_submenu);
 await this.page.click(this.discount_submenu);

 await this.page.click(this.filter_sort);
 await this.page.click(this.sort_news);
 await expect(this.page.locator(this.first_list)).toContainText(set_discount);

 await this.page.fill(this.search_keyword_input,set_discount);
 await this.page.click(this.search_button);
 await this.page.click(this.search_button);
 await this.page.click(this.search_button);

 //click delete
 await this.page.click(this.first_discount_list_view_delete);
 await expect(this.page.locator(this.confirm_delete_popup_header)).toContainText("Delete Discount");
 await expect(this.page.locator(this.confirm_delete_delete_button)).toContainText("Delete");
 await this.page.click(this.confirm_delete_delete_button);

 await this.page.click(this.voucher_submenu);
 await this.page.click(this.discount_submenu);
 await expect(this.page.locator(this.header_discount_page)).toContainText("Discount");
 
 await this.page.fill(this.search_keyword_input,set_discount);
 await this.page.click(this.search_button);

 await expect(this.page.locator(this.empty_discount_list_view)).toContainText("Data Empty");

}
async checkValidationCreateDiscountPage(){
    await this.page.click(this.channel_droplist_icon);
    await this.page.click(this.tokopedia);

    //cek kalender start dikosongin isi kalender end
   // await this.page.click(this.end_time);
    //await this.page.click(this.end_calendar_pick);
    //await expect(this.page.locator(this.start_date_duration_error)).toContainText('Duration period cannot be backdated');

    await this.page.click(this.add_products_button);

    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);

    await this.page.click(this.confirm_button);

    //check discount name blank error
    await expect(this.page.locator(this.discount_blank_error)).toContainText('Name is required');

    //check calender blank error
    await expect(this.page.locator(this.start_date_blank_error)).toContainText('Start time is required');
    await expect(this.page.locator(this.end_date_blank_error)).toContainText('End time is required');
    
    //check invalid input kalneder date
    await this.page.click(this.start_time);
    await this.page.click(this.start_calendar_back_arrow);
    await this.page.click(this.start_calendar_wrong_date);
    await expect(this.page.locator(this.start_date_less_than_today_error)).toContainText('Please enter a start time that is later than the current time');

    //check end date < start date input kalneder date
    await this.page.click(this.end_time);
    await this.page.click(this.end_calendar_back_arrow);
    await this.page.click(this.end_calendar_back_arrow);
    await this.page.click(this.end_calendar_back_arrow);
    await this.page.click(this.end_calendar_wrong_date);
    await expect(this.page.locator(this.start_date_less_than_today_error)).toContainText('Please enter a start time that is later than the current time');
}
async aditionalcalendercheck(){
    //cek kalender start dikosongin isi kalender end
   await this.page.click(this.end_time);
    await this.page.click(this.end_calendar_pick);
    await expect(this.page.locator(this.start_date_duration_error)).toContainText('Duration period cannot be backdated');
}

}
const RandomDiscountName = async ()  => {
    const discount_name = Math.random().toString(36).substring(3,9)
    return discount_name;
  }
module.exports = {Discount_CreateDiscountPage, RandomDiscountName};
    