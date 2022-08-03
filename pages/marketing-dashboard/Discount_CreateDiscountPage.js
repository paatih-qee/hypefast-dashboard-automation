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
    this.fifth_list_product_name = '#select-products-products-line-1 > div > p';
    this.header_popup_add_product = '//html/body/div[6]/div[4]/div/section/header';
    this.add_product_keyword_input = '#undefined-search-table';
    this.add_product_search_button = '#undefined-search-table-add_on';
    this.add_product_cancel_button = '#cancelAddProduct';
    this.first_price_product_multi_mp = '#select-products-price-line-1';
    this.scond_price_product_multi_mp = '//html/body/div[6]/div[4]/div/section/div/div[2]/div/div/table/tbody/tr/td[3]/div/p/text()[2]';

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
    // nama varian tipe dari list prodak
    this.discount_form_produt_varian_name = '#discount-form-variant_name-1';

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
    this.expanded_list_product = '#products-item';
    this.expand_list = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div/div[1]';
    this.expand_scond_list = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[2]/div[1]';
    this.first_expand_list_discount_field = '#discount-form-set_variant_discount-1';
    this.first_expand_list_discounted_price_field = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[1]/div[2]/div/div/div[2]/div/div/div[5]/div/div/div/input';
    this.first_expand_promotion_stock_field = '#discount-form-set_variant_stock-1';
    this.original_price = '#discount-form-variant_ori_price-1';
    
    //data prodak all MP
    this.discount_price_text_first_bundle_firstProduct = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[1]/div[1]/div/div[1]/div/div/div[1]/div[6]/p';
    this.discount_price_text_scond_bundle_firstProduct = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[1]/div[1]/div/div[1]/div/div/div[2]/div[6]/p';
    //harga list add prodak bundle pertama 1 prodak ada di 2 marketplace
    this.base_price_text_firstMP_list_bundle1_add_discount_page = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[1]/div[1]/div/div[1]/div/div/div[1]/div[4]/p';
    this.base_price_text_scondMP_list_bundle1_add_discount_page = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[1]/div[1]/div/div[1]/div/div/div[2]/div[4]/p';
    this.base_price_text_firstMP_list_bundle2_add_discount_page = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[2]/div[1]/div/div[1]/div/div/div[1]/div[4]/p';
    this.base_price_text_scondMP_list_bundle2_add_discount_page = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[3]/div[5]/div[2]/div[1]/div/div[1]/div/div/div[2]/div[4]/p';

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

async checkPromotionStockShouldBeLessThanCurrentStock(){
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

    await this.page.fill(this.search_field_popup_add_products,"Product B Nona/agni UAT");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);

    //pindah ke page list confirm add discount
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discounted_Price);
    await this.page.fill(this.amount_discounted_price_field, "100000");
    await this.page.fill(this.stock_promotion_stock_field, "100");
    await this.page.click(this.update_button);
    await this.page.click(this.expand_list);
    //blm di tambahin sampe klik confirm dan validate
    //add discount
    await expect(this.page.locator(this.first_expand_list_discounted_price_field)).toHaveValue("100000");
    await this.page.click(this.confirm_button);
    //await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    //this validation no longer valid
    //await this.page.click(this.confirm_create_popup_confirm_button);
    //await expect(this.page.locator(this.success_discount_creation)).toContainText("Promotion Sock should be less than current stock");
}

async CreateDiscountforAllMPWithDiscountPrice(set_discount){
    await this.page.click(this.channel_droplist_icon);
    await this.page.click(this.all_MP);
    //masukin diskon name random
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
    //casesnya base on search buat milih multiple prodak list
    //pilih prodak pertama
    await this.page.fill(this.search_field_popup_add_products,"Auto All mp B");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    //get price 1st product
    //split price for item bundle first product
    var price_base_list_first_product_popup_add_product = await this.page.textContent(this.first_price_product_multi_mp);
    //karena returnnya code di atas adaah "Rp2.300  Rp2.300" mau di ambil masing2 harganya
    //item pengganti Rp129.000
    var Price_base_shoopy_first_bundle_product = price_base_list_first_product_popup_add_product.substring(0,9);
    var Price_base_toped_first_bundle_product = price_base_list_first_product_popup_add_product.substring(11,20);

    //pilih prodak kedua
    await this.page.fill(this.search_field_popup_add_products,"Auto All mp A");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    //get price 1st product
    var price_base_list_scond_product_popup_add_product = await this.page.textContent(this.first_price_product_multi_mp);
    //karena returnnya "Rp1.700  Rp1.700" mau di ambil masing2 harganya
    //produk pengganti Rp113.500
    var Price_base_shoopy_scond_bundle_product = price_base_list_scond_product_popup_add_product.substring(0,9);
    var Price_base_toped_scond_bundle_product = price_base_list_scond_product_popup_add_product.substring(11,20);

    //-----------------------handle bug search ga masuk semuanya jadinya di search kosong dulu baru confirm---------------
    await this.page.fill(this.search_field_popup_add_products,"");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    //--------------------------------------------------------------------

    // klik confirm popup pilih prodak
    await this.page.click(this.confirm_button_popup_add_products);
    // klik bulk set diskon
    await this.page.click(this.bulk_checklist_radio_button);
    //get base price di add diskon page
    var first_base_price_list_add_product_discount_bundle1 = await this.page.textContent(this.base_price_text_firstMP_list_bundle1_add_discount_page);
    var first_base_price_list_add_product_discount_bundle1_split = first_base_price_list_add_product_discount_bundle1.substring(0,9);
    var scond_base_price_list_add_product_discount_bundle1 = await this.page.textContent(this.base_price_text_scondMP_list_bundle1_add_discount_page);
    var scond_base_price_list_add_product_discount_bundle1_split = scond_base_price_list_add_product_discount_bundle1.substring(0,9);
    var first_base_price_list_add_product_discount_bundle2 = await this.page.textContent(this.base_price_text_firstMP_list_bundle2_add_discount_page);
    var first_base_price_list_add_product_discount_bundle2_split = first_base_price_list_add_product_discount_bundle2.substring(0,9);
    var scond_base_price_list_add_product_discount_bundle2 = await this.page.textContent(this.base_price_text_scondMP_list_bundle2_add_discount_page);
    var scond_base_price_list_add_product_discount_bundle2_split = scond_base_price_list_add_product_discount_bundle2.substring(0,9);
    //validation base price di list popup dan yag di list add
    //bundle 1
    expect(Price_base_shoopy_first_bundle_product).toEqual(first_base_price_list_add_product_discount_bundle1_split);
    expect(Price_base_toped_first_bundle_product).toEqual(scond_base_price_list_add_product_discount_bundle1_split);
    //bundle 2
    expect(Price_base_shoopy_scond_bundle_product).toEqual(first_base_price_list_add_product_discount_bundle2_split);
    expect(Price_base_toped_scond_bundle_product).toEqual(scond_base_price_list_add_product_discount_bundle2_split);
    // validasi harga sebelum di diskon di list add
    await expect(this.page.locator(this.discount_price_text_first_bundle_firstProduct)).toHaveText("Rp0 - Rp0");
    await expect(this.page.locator(this.discount_price_text_scond_bundle_firstProduct)).toHaveText("Rp0 - Rp0");
    //set diskon
    await this.page.click(this.Set_Discount_base_on_Discounted_Price);
    await this.page.fill(this.amount_discounted_price_field, "50000");
    await this.page.click(this.update_button); 
    await this.page.click(this.update_button);
    await this.page.click(this.update_button);
    //validasi yang di list akan keupdate dari 0 ke 1000
    //product pengganti jadi 50000
    await expect(this.page.locator(this.discount_price_text_first_bundle_firstProduct)).toHaveText("Rp50.000 - Rp50.000");
    await expect(this.page.locator(this.discount_price_text_scond_bundle_firstProduct)).toHaveText("Rp50.000 - Rp50.000");
    //validasi nama prodak
    await expect(this.page.locator(this.discoun_form_product_name+">> nth=0")).toHaveText("Auto All mp B");
    await expect(this.page.locator(this.discoun_form_product_name+">> nth=2")).toHaveText("Auto All mp A");
    //validasi nama prodak yang di pilih sama dengan hasil di search list
    await expect(this.page.locator(this.discoun_form_product_name+">> nth=0")).toHaveText("Auto All mp B");
    await expect(this.page.locator(this.discoun_form_product_name+">> nth=1")).toHaveText("Auto All mp B");
    await expect(this.page.locator(this.discoun_form_product_name+">> nth=2")).toHaveText("Auto All mp A");
    await expect(this.page.locator(this.discoun_form_product_name+">> nth=3")).toHaveText("Auto All mp A");

    //check base price popup vs detail list
    //first budle
    await this.page.click(this.expand_list);
    //validasi product name
    await expect(this.page.locator(this.discoun_form_product_name+">> nth=0")).toHaveText("Auto All mp B");
    await expect(this.page.locator(this.discoun_form_product_name+">> nth=1")).toHaveText("Auto All mp B");
    // validasi varian name
    await expect(this.page.locator(this.discount_form_produt_varian_name+">> nth=0")).toHaveText("Auto All mp B");
    await expect(this.page.locator(this.discount_form_produt_varian_name+">> nth=1")).toHaveText("Auto All mp B");
    //validasi base price
    var first_original_price_bundle1 = await this.page.textContent(this.original_price+">> nth=0");
    expect(first_original_price_bundle1).toEqual(Price_base_shoopy_first_bundle_product);
    var scond_original_price_bundle1 = await this.page.textContent(this.original_price+">> nth=1");
    expect(scond_original_price_bundle1).toEqual(Price_base_toped_first_bundle_product);
    //scond bundle
    await this.page.click(this.expand_scond_list);
    // validasi product name
    await expect(this.page.locator(this.discoun_form_product_name+">> nth=2")).toHaveText("Auto All mp A");
    await expect(this.page.locator(this.discoun_form_product_name+">> nth=3")).toHaveText("Auto All mp A");
    // validasi varian name
    await expect(this.page.locator(this.discount_form_produt_varian_name+">> nth=2")).toHaveText("Auto All mp A");
    await expect(this.page.locator(this.discount_form_produt_varian_name+">> nth=3")).toHaveText("Auto All mp A");
    //validasi base price
    var first_original_price_bundle2 = await this.page.textContent(this.original_price+">> nth=2");
    expect(first_original_price_bundle2).toEqual(Price_base_shoopy_scond_bundle_product);
    var scond_original_price_bundle2 = await this.page.textContent(this.original_price+">> nth=3");
    expect(scond_original_price_bundle2).toEqual(Price_base_toped_scond_bundle_product);

    //confirm discount
    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");

    await this.page.fill(this.search_keyword_input,set_discount);
    await this.page.click(this.search_button);
    var sucess_create_discount_name = await this.page.textContent(this.first_list);
    await expect(this.page.locator(this.first_list)).toContainText(sucess_create_discount_name);

}

async CreateDiscountforAllMPWithDiscount(set_discount){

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
    await this.page.fill(this.search_field_popup_add_products,"Auto All mp B");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);

    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discount);
    await this.page.fill(this.percent_discount_field, "10");
    await this.page.click(this.update_button);
    await this.page.click(this.expand_list);

    //confirm discount
    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");

    await this.page.fill(this.search_keyword_input,set_discount);
    await this.page.click(this.search_button);
    var sucess_create_discount_name = await this.page.textContent(this.first_list);
    await expect(this.page.locator(this.first_list)).toContainText(sucess_create_discount_name);

}

async CreateDiscountforTopedWithDiscountPrice(set_discount){
    // set diskon pake discount price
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
    await this.page.fill(this.search_field_popup_add_products,"Product H Nona/agni UAT");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);
    
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discounted_Price);
    await this.page.fill(this.amount_discounted_price_field, "100000");
    await this.page.click(this.update_button);
    await this.page.click(this.expand_list);

    //add discount
    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");
    await this.page.click(this.close_error);

    await this.page.fill(this.search_keyword_input,set_discount);
    await this.page.click(this.search_button);
    var sucess_create_discount_name = await this.page.textContent(this.first_list);
    await expect(this.page.locator(this.first_list)).toContainText(sucess_create_discount_name);

}

async CreateDiscountforTopedWithDiscount(set_discount){
    // set diskon pake discount price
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
    await this.page.fill(this.search_field_popup_add_products,"Product G Nona/agni UAT");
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

    await this.page.fill(this.search_keyword_input,set_discount);
    await this.page.click(this.search_button);
    var sucess_create_discount_name = await this.page.textContent(this.first_list);
    await expect(this.page.locator(this.first_list)).toContainText(sucess_create_discount_name);

}

async CreateDiscountforShopeeWithDiscount(set_discount){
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

    //pilih prodak yang pertama
    await this.page.fill(this.search_field_popup_add_products,"auto frame kacamata");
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
    await this.page.click(this.close_error);

    await this.page.fill(this.search_keyword_input,set_discount);
    await this.page.click(this.search_button);
    var sucess_create_discount_name = await this.page.textContent(this.first_list);
    await expect(this.page.locator(this.first_list)).toContainText(sucess_create_discount_name);

}

async CreateDiscountforshopeeWithDiscountPrice(set_discount){
    // set diskon pake discount price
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
    await this.page.fill(this.search_field_popup_add_products,"Product D Luxcrime UAT");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    var Fifth_product_name = await this.page.textContent(this.fifth_list_product_name);
    await this.page.click(this.confirm_button_popup_add_products);
 
    //pindah ke page list confirm add discount
    await expect(this.page.locator(this.discoun_form_product_name)).toContainText(Fifth_product_name);

    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discounted_Price);
    await this.page.fill(this.amount_discounted_price_field, "30000");
    await this.page.fill(this.stock_promotion_stock_field, "6");
    await this.page.click(this.update_button);
    await this.page.click(this.expand_list);

    //blm di tambahin sampe klik confirm dan validate
    await expect(this.page.locator(this.first_expand_list_discounted_price_field)).toHaveValue("30000");
    await expect(this.page.locator(this.first_expand_promotion_stock_field)).toHaveValue("6");

    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await this.page.waitForLoadState();
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");
    await this.page.click(this.close_error);

}

async CreateDiscountforshopeeWithDiscountPriceandPromotionStock(set_discount){
    // set diskon pake discount price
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

    await this.page.fill(this.search_field_popup_add_products,"Product D Luxcrime UAT");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);

    //pindah ke page list confirm add discount
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discounted_Price);
    await this.page.fill(this.amount_discounted_price_field, "5700");
    await this.page.fill(this.stock_promotion_stock_field, "3");
    await this.page.click(this.update_button);
    await this.page.click(this.expand_list);
    //blm di tambahin sampe klik confirm dan validate
    //add discount
    await expect(this.page.locator(this.first_expand_list_discounted_price_field)).toHaveValue("5700");
    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");
    await this.page.click(this.close_error);

    await this.page.fill(this.search_keyword_input,set_discount);
    await this.page.click(this.search_button);
    var sucess_create_discount_name = await this.page.textContent(this.first_list);
    await expect(this.page.locator(this.first_list)).toContainText(sucess_create_discount_name);

}

async checkValidationDoubleCreateProductDiscountToped(set_discount){
    // set diskon pake discount price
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
    await this.page.fill(this.search_field_popup_add_products, "Product G Nona/agni UAT")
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
    await this.page.fill(this.search_field_popup_add_products, "Product G Nona/agni UAT")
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

    //this proccess blocked by issue pelik - should be uncomment once the issues done
    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    const notifErrorDobleAdd = this.page.locator(this.success_discount_creation);
    await notifErrorDobleAdd.waitFor();  
    await expect(this.page.locator(this.error_double_product_discount)).toContainText("Product with name Product G Nona/agni UAT is already in tokopedia discount.");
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

async CreateDiscountShopeeOnly(set_discount){
    //create diskon sampe add success aja
    //disini bakal ada var random name

    //set nama diskon random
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

    //add product
    await this.page.click(this.add_products_button);
    //1st product
    await this.page.fill(this.search_field_popup_add_products,"Product B Nona/agni UAT");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);

    //2nd product
    await this.page.fill(this.search_field_popup_add_products,"Product D Nona/agni UAT");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);

    //3rd product & confirm
    await this.page.fill(this.search_field_popup_add_products,"Product F Nona/agni UAT");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);

    //batch setting
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discount);
    await this.page.fill(this.percent_discount_field, "10");
    await this.page.fill(this.stock_promotion_stock_field, "7");
    await this.page.click(this.update_button);

    await this.page.click(this.expanded_list_product+">> nth=0");
    await this.page.click(this.expanded_list_product+">> nth=1");
    await this.page.click(this.expanded_list_product+">> nth=2");

    await expect(this.page.locator(this.first_expand_list_discount_field+">> nth=0")).toHaveValue("10");
    await expect(this.page.locator(this.first_expand_list_discount_field+">> nth=1")).toHaveValue("10");
    await expect(this.page.locator(this.first_expand_list_discount_field+">> nth=2")).toHaveValue("10");
    await expect(this.page.locator(this.first_expand_promotion_stock_field+">> nth=0")).toHaveValue("7");
    await expect(this.page.locator(this.first_expand_promotion_stock_field+">> nth=1")).toHaveValue("7");
    await expect(this.page.locator(this.first_expand_promotion_stock_field+">> nth=2")).toHaveValue("7");

    //Click confirm button
    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");
    await this.page.click(this.close_error);

}

async CreateDiscountTokopediaOnly(set_discount){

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

    //add product
    await this.page.click(this.add_products_button);
    //1st product
    await this.page.fill(this.search_field_popup_add_products,"auto stand hp");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);

    //2nd product
    await this.page.fill(this.search_field_popup_add_products,"auto hanger multifungsi");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);

    //3rd product & confirm
    await this.page.fill(this.search_field_popup_add_products,"auto gagang pintu");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);

    //batch setting
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discount);
    await this.page.fill(this.percent_discount_field, "10");
    await this.page.click(this.update_button);

    await this.page.click(this.expanded_list_product+">> nth=0");
    await this.page.click(this.expanded_list_product+">> nth=1");
    await this.page.click(this.expanded_list_product+">> nth=2");

    await expect(this.page.locator(this.first_expand_list_discount_field+">> nth=0")).toHaveValue("10");
    await expect(this.page.locator(this.first_expand_list_discount_field+">> nth=1")).toHaveValue("10");
    await expect(this.page.locator(this.first_expand_list_discount_field+">> nth=2")).toHaveValue("10");

    //Click confirm button
    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");
    await this.page.click(this.close_error);

}

async CreateDiscountMultiChannel(set_discount){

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

    //add product
    await this.page.click(this.add_products_button);
    //1st product
    await this.page.fill(this.search_field_popup_add_products,"auto hanger multifungsi");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);

    //2nd product & confirm
    await this.page.fill(this.search_field_popup_add_products,"auto gagang pintu");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);

    //batch setting
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discount);
    await this.page.fill(this.percent_discount_field, "5");
    await this.page.click(this.update_button);

    await this.page.click(this.expanded_list_product+">> nth=0");
    await this.page.click(this.expanded_list_product+">> nth=1");

    await expect(this.page.locator(this.first_expand_list_discount_field+">> nth=0")).toHaveValue("5");
    await expect(this.page.locator(this.first_expand_list_discount_field+">> nth=1")).toHaveValue("5");
    await expect(this.page.locator(this.first_expand_list_discount_field+">> nth=2")).toHaveValue("5");
    await expect(this.page.locator(this.first_expand_list_discount_field+">> nth=3")).toHaveValue("5");

    //Click confirm button
    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");
    await this.page.click(this.close_error);

}

async CreateDiscountMultiChanne2ndSet(set_discount){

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

    //add product
    await this.page.click(this.add_products_button);
    //1st product
    await this.page.fill(this.search_field_popup_add_products,"Auto Product Edit 1");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);

    //2nd product & confirm
    await this.page.fill(this.search_field_popup_add_products,"Auto Product Edit 2");
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.search_icon_popup_add_products);
    await this.page.click(this.first_list_product);
    await this.page.click(this.confirm_button_popup_add_products);

    //batch setting
    await this.page.click(this.bulk_checklist_radio_button);
    await this.page.click(this.Set_Discount_base_on_Discount);
    await this.page.fill(this.percent_discount_field, "5");
    await this.page.click(this.update_button);

    await this.page.click(this.expanded_list_product+">> nth=0");
    await this.page.click(this.expanded_list_product+">> nth=1");

    await expect(this.page.locator(this.first_expand_list_discount_field+">> nth=0")).toHaveValue("5");
    await expect(this.page.locator(this.first_expand_list_discount_field+">> nth=1")).toHaveValue("5");
    await expect(this.page.locator(this.first_expand_list_discount_field+">> nth=2")).toHaveValue("5");
    await expect(this.page.locator(this.first_expand_list_discount_field+">> nth=3")).toHaveValue("5");

    //Click confirm button
    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.confirm_create_popup_header)).toContainText("Ready for a discount");
    await this.page.click(this.confirm_create_popup_confirm_button);
    await expect(this.page.locator(this.success_discount_creation)).toContainText("add discount success");
    await this.page.click(this.close_error);

}

async aditionalcalendercheck(){
    //cek kalender start dikosongin isi kalender end
    await this.page.click(this.end_time);
    await this.page.click(this.end_calendar_pick);
    await expect(this.page.locator(this.start_date_duration_error)).toContainText('Promotion period must be less than 180 days');
}

}
const RandomDiscountName = async ()  => {
    const discount_name = Math.random().toString(36).substring(3,9)
    return discount_name;
  }
module.exports = {Discount_CreateDiscountPage, RandomDiscountName};
    