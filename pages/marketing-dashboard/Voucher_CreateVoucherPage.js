const { expect } = require("@playwright/test");

class Voucher_CreateVoucherPage {

constructor(page) {
    //locators
    this.page = page;
    this.header_create_voucher_page= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[1]/h1';
    this.shop_voucher_checklist_button= '#voucher-form-shop-voucher';
    this.voucher_name_field= '#voucher-form-name';
    this.voucher_code_field='#voucher-form-code';
    this.reward_type_discount_radio_button= '//*[@id="voucher-form-rewardType"]/div/div[1]/label/span[1]';
    this.reward_type_coins_cashback_radio_button = '//*[@id="voucher-form-rewardType"]/div/div[2]/label/span[1]'
    this.discount_type_droplist= '#voucher-form-discountType';
    this.discount_amount= '#voucher-form-amount';
    this.minimum_basket_price_field= '#voucher-form-minBasketPrice';
    this.usage_quantity_field= '#voucher-form-usageQty';
    this.display_on_all_pages_radio_button= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[4]/div/div[1]/div/div/div/div/div/div[1]/label';
    this.confirm_button= '#voucher-form-confirm';
    this.shop_blank_error= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[1]/div[1]/div[2]/div[2]/p';
    this.voucher_name_blank_error= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[1]/div[1]/div[2]/div[2]/p[1]';
    this.voucher_code_blank_error= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[1]/div[1]/div[3]/div[2]/p[1]';
    this.start_time_blank_error= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[1]/div/p';
    this.end_time_blank_error= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[3]/div/p';
    this.min_basket_price_blank_error= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[3]/div/div[3]/div/div/div/p';
    this.usage_quantity_blank_error= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[3]/div/div[4]/div/div/div/p[1]';
    this.discount_amount_blank_error= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[3]/div/div[1]/div/p';
    this.product_voucher_checklist_button= '#voucher-form-product-voucher';
    this.add_product_button= '#voucher-form-addProduct';
    this.no_limit_radio_button= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[3]/div/div[2]/div/div/div/div/div/div/div[2]/label/span[1]';
    this.maximum_discount_amount_field = '#voucher-form-maximumDiscount';
    this.display_voucher_early_checkbox = '//input[@name="display_voucher_early"]';
    //shop
    this.brand = 'text="ID / Monomom Official Shop"';
    //discount type
    this.discount_type_fix_amount = 'text="Fix Amount"';
    this.discount_type_by_percentage = 'text="By Percentage"';
    //datepicker
    //Start time
    this.start_time= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[1]/div/div/div/button';
    this.start_calendar_next_arrow= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[1]/div/div[2]/div[2]/div/div/button';
    this.start_calendar_pick= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[1]/div/div[2]/div[2]/div/div/div[2]/div[2]/div[3]/div[5]';
    this.start_calendar_time= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[1]/div/div[2]/div[2]/div/div/div[3]/div[2]/div/ul/li[623]';
    //End time
    this.end_time= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[3]/div/div/div/button';
    this.end_calendar_next_arrow= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[3]/div/div[2]/div[2]/div/div/button';
    this.end_calendar_pick= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[3]/div/div[2]/div[2]/div/div/div[2]/div[2]/div[4]/div[6]';
    this.end_calendar_time= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[3]/div/div[2]/div[2]/div/div/div[3]/div[2]/div/ul/li[627]';
    //Display voucher early
    this.display_voucher_early = '#voucher-form-earlyTime'
    this.display_voucher_early_calendar_pick = '//div[@aria-disabled="false"]'        
    //Popup select product
    // Next improvement long xpath should be changed to stable xpath
    this.popup_product_name_first_list = '//html/body/div[6]/div[4]/div/section/div/div/div[2]/div/div/table/tbody/tr[1]/td[2]/div/p';
    this.popup_product_price_first_list = '//html/body/div[6]/div[4]/div/section/div/div/div[2]/div/div/table/tbody/tr[1]/td[3]/div/p';
    this.popup_product_stock_first_list = '//html/body/div[6]/div[4]/div/section/div/div/div[2]/div/div/table/tbody/tr[1]/td[4]/div/p';
    this.popup_checklist_first_list = '//html/body/div[6]/div[4]/div/section/div/div/div[2]/div/div/table/tbody/tr[1]/td[1]/div/div/label/div/input';
    // Next improvement long xpath should be changed to stable xpath
    this.popup_confirm_button = '#confirmAddProduct';
    //List product added
    this.list_product_name = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[6]/div/div/table/tbody/tr/td[1]/div/p';
    this.list_product_price = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[6]/div/div/table/tbody/tr/td[2]/div/p';
    this.list_product_stock = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[6]/div/div/table/tbody/tr/td[3]/div/p';
}

async CreateVoucherCheck(){
    await expect(this.page.locator(this.header_create_voucher_page)).toContainText('Create New Voucher');
}

async VerifyValidationCreateShopVoucher() {
    await this.page.click(this.shop_voucher_checklist_button);
    await this.page.click(this.confirm_button);
    await expect(this.page.locator(this.voucher_name_blank_error)).toContainText('Voucher Name is required');
    await expect(this.page.locator(this.voucher_code_blank_error)).toContainText('Voucher Code is required');
    await expect(this.page.locator(this.start_time_blank_error)).toContainText('Start time is required');
    await expect(this.page.locator(this.end_time_blank_error)).toContainText('End time is required');
    await expect(this.page.locator(this.discount_amount_blank_error)).toContainText('Discount Type is required');
    await expect(this.page.locator(this.min_basket_price_blank_error)).toContainText('Min Basket Price is required');
    await expect(this.page.locator(this.usage_quantity_blank_error)).toContainText('Usage Quantity is required');
}

async CreateShopVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(voucher_name, voucher_code) {
    // Choose shop voucher
    await this.page.click(this.shop_voucher_checklist_button);

    // Input voucher name and code
    await this.page.fill(this.voucher_name_field, voucher_name);
    await this.page.fill(this.voucher_code_field, voucher_code);

    // Choose start time
    await this.page.click(this.start_time);
    await this.page.click(this.start_calendar_next_arrow);
    await this.page.click(this.start_calendar_pick);
    await this.page.click(this.start_calendar_time);

    // Choose end time
    await this.page.click(this.end_time);
    await this.page.click(this.end_calendar_next_arrow);
    await this.page.click(this.end_calendar_pick);
    await this.page.click(this.end_calendar_time);

    // Choose discount type and by percentage
    await this.page.click(this.reward_type_discount_radio_button);
    await this.page.fill(this.discount_amount, process.env.VOUCHER_DISCOUNT_BY_PERCENTAGE);
    await this.page.click(this.no_limit_radio_button);

    // Input minimum basket price, usage quantity
    await this.page.fill(this.minimum_basket_price_field, process.env.VOUCHER_MINIMUM_BASKET_PRICE);
    await this.page.fill(this.usage_quantity_field, process.env.VOUCHER_USAGE_QUANTITY);

    // Choose voucher display setting
    await this.page.click(this.display_on_all_pages_radio_button);

    // Click confirm button
    await this.page.click(this.confirm_button);
}

async CreateShopVoucherWithDiscountByPercentageAndSetMaximumDiscountPrice(voucher_name, voucher_code) {
    // Choose shop voucher
    await this.page.click(this.shop_voucher_checklist_button);

    // Input voucher name and code
    await this.page.fill(this.voucher_name_field, voucher_name);
    await this.page.fill(this.voucher_code_field, voucher_code);

    // Choose start time
    await this.page.click(this.start_time);
    await this.page.click(this.start_calendar_next_arrow);
    await this.page.click(this.start_calendar_pick);
    await this.page.click(this.start_calendar_time);

    // Choose end time
    await this.page.click(this.end_time);
    await this.page.click(this.end_calendar_next_arrow);
    await this.page.click(this.end_calendar_pick);
    await this.page.click(this.end_calendar_time);

    // Choose discount type and by percentage
    await this.page.click(this.reward_type_discount_radio_button);
    await this.page.fill(this.discount_amount, '10');

    // Set maximum discount amount
    await this.page.fill(this.maximum_discount_amount_field, '10000');

    // Input minimum basket price, usage quantity
    await this.page.fill(this.minimum_basket_price_field, '100000');
    await this.page.fill(this.usage_quantity_field, '2');

    // Choose voucher display setting
    await this.page.click(this.display_on_all_pages_radio_button);

    // Click confirm button
    await this.page.click(this.confirm_button);
}

async CreateShopVoucherWithDiscountByFixAmount(voucher_name, voucher_code) {
    // Choose shop voucher
    await this.page.click(this.shop_voucher_checklist_button);

    // Input voucher name and code
    await this.page.fill(this.voucher_name_field, voucher_name);
    await this.page.fill(this.voucher_code_field, voucher_code);

    // Choose start time
    await this.page.click(this.start_time);
    await this.page.click(this.start_calendar_next_arrow);
    await this.page.click(this.start_calendar_pick);
    await this.page.click(this.start_calendar_time);

    // Choose end time
    await this.page.click(this.end_time);
    await this.page.click(this.end_calendar_next_arrow);
    await this.page.click(this.end_calendar_pick);
    await this.page.click(this.end_calendar_time);

    // Choose reward type as discount
    await this.page.click(this.reward_type_discount_radio_button);

    // choose discount type and by fix amount
    await this.page.click(this.discount_type_droplist);
    await this.page.click(this.discount_type_fix_amount);
    await this.page.fill(this.discount_amount, process.env.VOUCHER_DISCOUNT_BY_FIX_AMOUNT);

    // Input minimum basket price, usage quantity
    await this.page.fill(this.minimum_basket_price_field, process.env.VOUCHER_MINIMUM_BASKET_PRICE);
    await this.page.fill(this.usage_quantity_field, process.env.VOUCHER_USAGE_QUANTITY);

    // Choose voucher display setting
    await this.page.click(this.display_on_all_pages_radio_button);

    // Click confirm button
    await this.page.click(this.confirm_button);
}

async CreateShopVoucherWithCoinsCashbacktByPercentageAndNoLimitCappedAmount(voucher_name, voucher_code) {
   // Choose shop voucher
   await this.page.click(this.shop_voucher_checklist_button);

   // Input voucher name and code
   await this.page.fill(this.voucher_name_field, voucher_name);
   await this.page.fill(this.voucher_code_field, voucher_code);

   // Choose start time
   await this.page.click(this.start_time);
   await this.page.click(this.start_calendar_next_arrow);
   await this.page.click(this.start_calendar_pick);
   await this.page.click(this.start_calendar_time);

   // Choose end time
   await this.page.click(this.end_time);
   await this.page.click(this.end_calendar_next_arrow);
   await this.page.click(this.end_calendar_pick);
   await this.page.click(this.end_calendar_time);

   // Choose coins cashback type and by percentage
   await this.page.click(this.reward_type_coins_cashback_radio_button);
   await this.page.fill(this.discount_amount, '3');
   await this.page.click(this.no_limit_radio_button);

   // Input minimum basket price, usage quantity
   await this.page.fill(this.minimum_basket_price_field, '100000');
   await this.page.fill(this.usage_quantity_field, '1');

   // Choose voucher display setting
   await this.page.click(this.display_on_all_pages_radio_button);

   // Click confirm button
   await this.page.click(this.confirm_button); 
}

async CreateShopVoucherWithCoinsCashbackByPercentageAndSetMaximumCappedAmount(voucher_name, voucher_code) {
    // Choose shop voucher
    await this.page.click(this.shop_voucher_checklist_button);

    // Input voucher name and code
    await this.page.fill(this.voucher_name_field, voucher_name);
    await this.page.fill(this.voucher_code_field, voucher_code);

    // Choose start time
    await this.page.click(this.start_time);
    await this.page.click(this.start_calendar_next_arrow);
    await this.page.click(this.start_calendar_pick);
    await this.page.click(this.start_calendar_time);

    // Choose end time
    await this.page.click(this.end_time);
    await this.page.click(this.end_calendar_next_arrow);
    await this.page.click(this.end_calendar_pick);
    await this.page.click(this.end_calendar_time);

    // Choose coins cashback type and by percentage
    await this.page.click(this.reward_type_coins_cashback_radio_button);
    await this.page.fill(this.discount_amount, '10');

    // Set maximum capped amount
    await this.page.fill(this.maximum_discount_amount_field, '10000');

    // Input minimum basket price, usage quantity
    await this.page.fill(this.minimum_basket_price_field, '100000');
    await this.page.fill(this.usage_quantity_field, '2');

    // Choose voucher display setting
    await this.page.click(this.display_on_all_pages_radio_button);

    // Click confirm button
    await this.page.click(this.confirm_button);
}

async CreateShopVoucherWithSetDisplayVoucherEarly(voucher_name, voucher_code) {
   // Choose shop voucher
   await this.page.click(this.shop_voucher_checklist_button);

   // Input voucher name and code
   await this.page.fill(this.voucher_name_field, voucher_name);
   await this.page.fill(this.voucher_code_field, voucher_code);

   // Choose start time
   await this.page.click(this.start_time);
   await this.page.click(this.start_calendar_next_arrow);
   await this.page.click(this.start_calendar_pick);
   await this.page.click(this.start_calendar_time);

   // Choose end time
   await this.page.click(this.end_time);
   await this.page.click(this.end_calendar_next_arrow);
   await this.page.click(this.end_calendar_pick);
   await this.page.click(this.end_calendar_time);

   // Choose display voucher early
   await this.page.click(this.display_voucher_early_checkbox)
   await this.page.click(this.display_voucher_early)
   await this.page.click(this.display_voucher_early_calendar_pick)

   // Choose coins cashback type and by percentage
   await this.page.click(this.reward_type_coins_cashback_radio_button);
   await this.page.fill(this.discount_amount, '10');

   // Set maximum capped amount
   await this.page.fill(this.maximum_discount_amount_field, '10000');

   // Input minimum basket price, usage quantity
   await this.page.fill(this.minimum_basket_price_field, '100000');
   await this.page.fill(this.usage_quantity_field, '2');

   // Click confirm button
   await this.page.click(this.confirm_button); 
}

async CreateProductVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(voucher_name, voucher_code) {
    // Choose product voucher
    await this.page.click(this.product_voucher_checklist_button);

    // Input voucher name and code
    await this.page.fill(this.voucher_name_field, voucher_name);
    await this.page.fill(this.voucher_code_field, voucher_code);

    // Choose start time
    await this.page.click(this.start_time);
    await this.page.click(this.start_calendar_next_arrow);
    await this.page.click(this.start_calendar_pick);
    await this.page.click(this.start_calendar_time);

    // Choose end time
    await this.page.click(this.end_time);
    await this.page.click(this.end_calendar_next_arrow);
    await this.page.click(this.end_calendar_pick);
    await this.page.click(this.end_calendar_time);

    // Choose reward type as discount
    await this.page.click(this.reward_type_discount_radio_button);

    // Choose discount type and by fix amount
    await this.page.click(this.reward_type_discount_radio_button);
    await this.page.fill(this.discount_amount, process.env.VOUCHER_DISCOUNT_BY_PERCENTAGE);
    await this.page.click(this.no_limit_radio_button);

    // Input minimum basket price, usage quantity
    await this.page.fill(this.minimum_basket_price_field, process.env.VOUCHER_MINIMUM_BASKET_PRICE);
    await this.page.fill(this.usage_quantity_field, process.env.VOUCHER_USAGE_QUANTITY);

    // Click new product button
    await this.page.click(this.add_product_button);
        
    // Popup select product - get product detail
    const get_product_name = await this.page.textContent(this.popup_product_name_first_list);
    const get_product_price = await this.page.textContent(this.popup_product_price_first_list);
    const get_product_stock = await this.page.textContent(this.popup_product_stock_first_list);
    await this.page.click(this.popup_checklist_first_list);

    // Popup add new product click confirm button
    await this.page.click(this.popup_confirm_button);
        
    // Assert new product that has been added
    await expect(this.page.locator(this.list_product_name)).toContainText(get_product_name);
    await expect(this.page.locator(this.list_product_price)).toContainText(get_product_price);
    await expect(this.page.locator(this.list_product_stock)).toContainText(get_product_stock);

    // Choose voucher display setting
    await this.page.click(this.display_on_all_pages_radio_button);

    // Click confirm button
    await this.page.click(this.confirm_button);
}

async CreateProductVoucherWithDiscountByPercentageAndSetMaximumDiscountPrice(voucher_name, voucher_code) {
    // Choose product voucher
    await this.page.click(this.product_voucher_checklist_button);

    // Input voucher name and code
    await this.page.fill(this.voucher_name_field, voucher_name);
    await this.page.fill(this.voucher_code_field, voucher_code);

    // choose start time
    await this.page.click(this.start_time);
    await this.page.click(this.start_calendar_next_arrow);
    await this.page.click(this.start_calendar_pick);
    await this.page.click(this.start_calendar_time);

    // choose end time
    await this.page.click(this.end_time);
    await this.page.click(this.end_calendar_next_arrow);
    await this.page.click(this.end_calendar_pick);
    await this.page.click(this.end_calendar_time);

    // Choose reward type as discount
    await this.page.click(this.reward_type_discount_radio_button);

    // Choose discount type and by percentage
    await this.page.click(this.reward_type_discount_radio_button);
    await this.page.fill(this.discount_amount, '10');

    // Set maximum discount amount
    await this.page.fill(this.maximum_discount_amount_field, '10000');

    // Input minimum basket price, usage quantity
    await this.page.fill(this.minimum_basket_price_field, '100000');
    await this.page.fill(this.usage_quantity_field, '2');

    // Click new product button
    await this.page.click(this.add_product_button);
        
    // Popup select product - get product detail
    const get_product_name = await this.page.textContent(this.popup_product_name_first_list);
    const get_product_price = await this.page.textContent(this.popup_product_price_first_list);
    const get_product_stock = await this.page.textContent(this.popup_product_stock_first_list);
    await this.page.click(this.popup_checklist_first_list);

    // Popup add new product click confirm button
    await this.page.click(this.popup_confirm_button);

    // Assert new product that has been added
    await expect(this.page.locator(this.list_product_name)).toContainText(get_product_name);
    await expect(this.page.locator(this.list_product_price)).toContainText(get_product_price);
    await expect(this.page.locator(this.list_product_stock)).toContainText(get_product_stock);

    // Choose voucher display setting
    await this.page.click(this.display_on_all_pages_radio_button);

    // Click confirm button
    await this.page.click(this.confirm_button);
}

async CreateProductVoucherWithDiscountByFixAmount(voucher_name, voucher_code) {
    // Choose product voucher
    await this.page.click(this.product_voucher_checklist_button);

    // Input voucher name and code
    await this.page.fill(this.voucher_name_field, voucher_name);
    await this.page.fill(this.voucher_code_field, voucher_code);

    // choose start time
    await this.page.click(this.start_time);
    await this.page.click(this.start_calendar_next_arrow);
    await this.page.click(this.start_calendar_pick);
    await this.page.click(this.start_calendar_time);

    // choose end time
    await this.page.click(this.end_time);
    await this.page.click(this.end_calendar_next_arrow);
    await this.page.click(this.end_calendar_pick);
    await this.page.click(this.end_calendar_time);

    // Choose reward type as discount
    await this.page.click(this.reward_type_discount_radio_button);

    // Choose discount type and by fix amount
    await this.page.click(this.discount_type_droplist);
    await this.page.click(this.discount_type_fix_amount);
    await this.page.fill(this.discount_amount, process.env.VOUCHER_DISCOUNT_BY_FIX_AMOUNT);

    // Input minimum basket price, usage quantity
    await this.page.fill(this.minimum_basket_price_field, process.env.VOUCHER_MINIMUM_BASKET_PRICE);
    await this.page.fill(this.usage_quantity_field, process.env.VOUCHER_USAGE_QUANTITY);

    // Click new product button
    await this.page.click(this.add_product_button);
        
    // Popup select product - get product detail
    const get_product_name = await this.page.textContent(this.popup_product_name_first_list);
    const get_product_price = await this.page.textContent(this.popup_product_price_first_list);
    const get_product_stock = await this.page.textContent(this.popup_product_stock_first_list);
    await this.page.click(this.popup_checklist_first_list);

    // Popup add new product click confirm button
    await this.page.click(this.popup_confirm_button);

    // Assert new product that has been added
    await expect(this.page.locator(this.list_product_name)).toContainText(get_product_name);
    await expect(this.page.locator(this.list_product_price)).toContainText(get_product_price);
    await expect(this.page.locator(this.list_product_stock)).toContainText(get_product_stock);

    // Choose voucher display setting
    await this.page.click(this.display_on_all_pages_radio_button);

    // Click confirm button
    await this.page.click(this.confirm_button);
}

async CreateProductVoucherWithCoinsCashbackByPercentageAndNoLimitCappedAmount(voucher_name, voucher_code) {
    // Choose shop voucher
    await this.page.click(this.product_voucher_checklist_button);

    // Input voucher name and code
    await this.page.fill(this.voucher_name_field, voucher_name);
    await this.page.fill(this.voucher_code_field, voucher_code);

    // Choose start time
    await this.page.click(this.start_time);
    await this.page.click(this.start_calendar_next_arrow);
    await this.page.click(this.start_calendar_pick);
    await this.page.click(this.start_calendar_time);

    // Choose end time
    await this.page.click(this.end_time);
    await this.page.click(this.end_calendar_next_arrow);
    await this.page.click(this.end_calendar_pick);
    await this.page.click(this.end_calendar_time);

    // Choose coins cashback type and by percentage
    await this.page.click(this.reward_type_coins_cashback_radio_button);
    await this.page.fill(this.discount_amount, '3');
    await this.page.click(this.no_limit_radio_button);

    // Input minimum basket price, usage quantity
    await this.page.fill(this.minimum_basket_price_field, '100000');
    await this.page.fill(this.usage_quantity_field, '1');

    // Click new product button
    await this.page.click(this.add_product_button);
        
    // Popup select product - get product detail
    const get_product_name = await this.page.textContent(this.popup_product_name_first_list);
    const get_product_price = await this.page.textContent(this.popup_product_price_first_list);
    const get_product_stock = await this.page.textContent(this.popup_product_stock_first_list);
    await this.page.click(this.popup_checklist_first_list);

    // Popup add new product click confirm button
    await this.page.click(this.popup_confirm_button);

    // Assert new product that has been added
    await expect(this.page.locator(this.list_product_name)).toContainText(get_product_name);
    await expect(this.page.locator(this.list_product_price)).toContainText(get_product_price);
    await expect(this.page.locator(this.list_product_stock)).toContainText(get_product_stock);

    // Choose voucher display setting
    await this.page.click(this.display_on_all_pages_radio_button);

    // Click confirm button
    await this.page.click(this.confirm_button);
}

async CreateProductVoucherWithCoinsCashbackByPercentageAndSetMaximumCappedAmount(voucher_name, voucher_code) {
    // Choose shop voucher
    await this.page.click(this.product_voucher_checklist_button);

    // Input voucher name and code
    await this.page.fill(this.voucher_name_field, voucher_name);
    await this.page.fill(this.voucher_code_field, voucher_code);

    // Choose start time
    await this.page.click(this.start_time);
    await this.page.click(this.start_calendar_next_arrow);
    await this.page.click(this.start_calendar_pick);
    await this.page.click(this.start_calendar_time);

    // Choose end time
    await this.page.click(this.end_time);
    await this.page.click(this.end_calendar_next_arrow);
    await this.page.click(this.end_calendar_pick);
    await this.page.click(this.end_calendar_time);

    // Choose coins cashback type and by percentage
    await this.page.click(this.reward_type_coins_cashback_radio_button);
    await this.page.fill(this.discount_amount, '3');

    // Set maximum capped amount
    await this.page.fill(this.maximum_discount_amount_field, '10000');

    // Input minimum basket price, usage quantity
    await this.page.fill(this.minimum_basket_price_field, '100000');
    await this.page.fill(this.usage_quantity_field, '1');

    // Click new product button
    await this.page.click(this.add_product_button);
      
    // Popup select product - get product detail
    const get_product_name = await this.page.textContent(this.popup_product_name_first_list);
    const get_product_price = await this.page.textContent(this.popup_product_price_first_list);
    const get_product_stock = await this.page.textContent(this.popup_product_stock_first_list);
    await this.page.click(this.popup_checklist_first_list);

    // Popup add new product click confirm button
    await this.page.click(this.popup_confirm_button);

    // Assert new product that has been added
    await expect(this.page.locator(this.list_product_name)).toContainText(get_product_name);
    await expect(this.page.locator(this.list_product_price)).toContainText(get_product_price);
    await expect(this.page.locator(this.list_product_stock)).toContainText(get_product_stock);

    // Choose voucher display setting
    await this.page.click(this.display_on_all_pages_radio_button);

    // Click confirm button
    await this.page.click(this.confirm_button);  
}

async CreateProductVoucherWithDisplayVoucherEarly(voucher_name, voucher_code) {
    // Choose shop voucher
    await this.page.click(this.product_voucher_checklist_button);

    // Input voucher name and code
    await this.page.fill(this.voucher_name_field, voucher_name);
    await this.page.fill(this.voucher_code_field, voucher_code);

    // Choose start time
    await this.page.click(this.start_time);
    await this.page.click(this.start_calendar_next_arrow);
    await this.page.click(this.start_calendar_pick);
    await this.page.click(this.start_calendar_time);

    // Choose end time
    await this.page.click(this.end_time);
    await this.page.click(this.end_calendar_next_arrow);
    await this.page.click(this.end_calendar_pick);
    await this.page.click(this.end_calendar_time);

    // Choose display voucher early
    await this.page.click(this.display_voucher_early_checkbox)
    await this.page.click(this.display_voucher_early)
    await this.page.click(this.display_voucher_early_calendar_pick)

    // Choose coins cashback type and by percentage
    await this.page.click(this.reward_type_coins_cashback_radio_button);
    await this.page.fill(this.discount_amount, '3');

    // Set maximum capped amount
    await this.page.fill(this.maximum_discount_amount_field, '10000');

    // Input minimum basket price, usage quantity
    await this.page.fill(this.minimum_basket_price_field, '100000');
    await this.page.fill(this.usage_quantity_field, '1');

    // Click new product button
    await this.page.click(this.add_product_button);
      
    // Popup select product - get product detail
    const get_product_name = await this.page.textContent(this.popup_product_name_first_list);
    const get_product_price = await this.page.textContent(this.popup_product_price_first_list);
    const get_product_stock = await this.page.textContent(this.popup_product_stock_first_list);
    await this.page.click(this.popup_checklist_first_list);

    // Popup add new product click confirm button
    await this.page.click(this.popup_confirm_button);

    // Assert new product that has been added
    await expect(this.page.locator(this.list_product_name)).toContainText(get_product_name);
    await expect(this.page.locator(this.list_product_price)).toContainText(get_product_price);
    await expect(this.page.locator(this.list_product_stock)).toContainText(get_product_stock);

    // Click confirm button
    await this.page.click(this.confirm_button);  
}

}
const RandomVoucherName = async ()  => {
    const voucher_name = "Automation Create Voucher "+Math.random().toString(36).substring(3,9)+""
    return voucher_name;
}

const RandomVoucherCode = async ()  => {
    const voucher_code = Math.random().toString(36).substring(4,9)
    return voucher_code.toUpperCase();
}

module.exports = {Voucher_CreateVoucherPage, RandomVoucherName, RandomVoucherCode};

