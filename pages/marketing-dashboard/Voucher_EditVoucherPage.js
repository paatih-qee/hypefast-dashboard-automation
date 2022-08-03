const { expect } = require("@playwright/test");

class Voucher_EditVoucherPage {

constructor(page) {
    //locators
    this.page = page;
    this.header_update_voucher_page= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[1]/h1';
    this.reward_type_discount_button= '//*[@id="voucher-form-rewardType"]/div/div[1]/label/span[1]';
    this.discount_amount= '#voucher-form-amount';
    this.delete_button = '#delete-line-1';
    this.shop_voucher_checklist_button= '#voucher-form-shop-voucher';
    this.voucher_name_field= '#voucher-form-name';
    this.discount_type_droplist= '#voucher-form-discountType';
    this.minimum_basket_price_field= '#voucher-form-minBasketPrice';
    this.usage_quantity_field= '#voucher-form-usageQty';
    this.display_on_all_pages_radio_button= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[4]/div/div[1]/div/div/div/div/div/div[1]/label';
    this.confirm_button= '#voucher-form-confirm';
    this.product_voucher_checklist_button= '#voucher-form-product-voucher';
    this.add_product_button= '#voucher-form-addProduct';
    this.no_limit_radio_button= '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[3]/div/div[2]/div/div/div/div/div/div/div[2]/label/span[1]';
    this.shop_voucher_tab_active = '//*[text()="Shop Voucher"]//parent::div[@class="rebel-shadow css-1ugbbfx"]';
    this.product_voucher_tab_active = '//*[text()="Product Voucher"]//parent::div[@class="rebel-shadow css-1ugbbfx"]';
    this.discount_type = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[3]/div/div[1]/div/div/div[1]/div/div/div/div/div[1]/div[1]';
    this.maximum_discount_price_no_limit_active = '//*[text()="No Limit"]//parent::span[@data-checked]';
    this.maximum_discount_price_set_amount_active = '//*[text()="Set Amount"]//parent::span[@data-checked]'
    this.cancel_button = '#voucher-form-cancel';
    this.voucher_code_field ='#voucher-form-code';
    this.reward_type_discount_active = '//*[text()="Discount"]//parent::span[@data-checked]';
    this.reward_type_coins_cashback_active = '//*[text()="Coins Cashback"]//ancestor::span[@data-checked]'
    this.maximum_discount_amount_field = '#voucher-form-maximumDiscount'

    //discount type
    this.discount_type_fix_amount = 'text="Fix Amount"';
    this.discount_type_by_percentage = 'text="By Percentage"';
        
    //Popup select product
    this.popup_product_name_second_list = '//html/body/div[6]/div[4]/div/section/div/div/div[2]/div/div/table/tbody/tr[2]/td[2]/div/p';
    this.popup_product_price_second_list = '//html/body/div[6]/div[4]/div/section/div/div/div[2]/div/div/table/tbody/tr[2]/td[3]/div/p';
    this.popup_product_stock_second_list =  '//html/body/div[6]/div[4]/div/section/div/div/div[2]/div/div/table/tbody/tr[2]/td[4]/div/p';
    this.popup_checklist_second_list = '//*[@id="select-products-selection-line-2"]/div/div/label/div/input';
    this.popup_confirm_button = '#confirmAddProduct';

    //List product added
    this.list_product_name = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[6]/div/div/table/tbody/tr/td[1]/div/p';
    this.list_product_price = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[6]/div/div/table/tbody/tr/td[2]/div/p';
    this.list_product_stock = '//html/body/div[1]/div/div/div/div[2]/div/div[1]/div/div[2]/div[1]/div[6]/div/div/table/tbody/tr/td[3]/div/p';

    //Popup Attention
    this.popup_attention_confirm_button = '#voucher-form-confirmSave';
        
}

async EditShopVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(old_voucher_name, edit_voucher_name) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');
    
    // Update voucher name
    await this.page.waitForSelector(`//input[@value="${old_voucher_name}"]`);
    await this.page.fill(this.voucher_name_field, edit_voucher_name);

    // Choose discount type and by percentage
    await this.page.fill(this.discount_amount, '5');
    await this.page.click(this.no_limit_radio_button);

    // Update min basket price & quantity and click confirm button
    await this.page.fill(this.minimum_basket_price_field, '50000');
    await this.page.fill(this.usage_quantity_field, '3');
    await this.page.click(this.confirm_button);
}

async EditShopVoucherWithDiscountByFixAmount(old_voucher_name, edit_voucher_name) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Update voucher name
    await this.page.waitForSelector(`//input[@value="${old_voucher_name}"]`);
    await this.page.fill(this.voucher_name_field, edit_voucher_name);

    // Choose discount type and by fix amount
    await this.page.fill(this.discount_amount, '10000');

    // Update min basket price & quantity and click confirm button
    await this.page.fill(this.minimum_basket_price_field, '1000000');
    await this.page.fill(this.usage_quantity_field, '4');
    await this.page.click(this.confirm_button);
}

async EditShopVoucherWithSetDisplayVoucherEarly(old_voucher_name, edit_voucher_name) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Update voucher name
    await this.page.waitForSelector(`//input[@value="${old_voucher_name}"]`);
    await this.page.fill(this.voucher_name_field, edit_voucher_name);

    // Update discount amount
    await this.page.fill(this.discount_amount, '6');

    // Set maximum capped amount
    await this.page.fill(this.maximum_discount_amount_field, '60000');

    // Update min basket price & quantity and click confirm button
    await this.page.fill(this.minimum_basket_price_field, '1000000');
    await this.page.fill(this.usage_quantity_field, '7');
    await this.page.click(this.confirm_button);
}

async EditProductVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(old_voucher_name, edit_voucher_name) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Update voucher name
    await this.page.waitForSelector(`//input[@value="${old_voucher_name}"]`);
    await this.page.fill(this.voucher_name_field, edit_voucher_name);

    // choose discount type and by fix amount
    await this.page.fill(this.discount_amount, '15');
    await this.page.click(this.no_limit_radio_button);

    // Update min basket price & quantity
    await this.page.fill(this.minimum_basket_price_field, '150000');
    await this.page.fill(this.usage_quantity_field, '5');

    // Delete previous product
    await this.page.click(this.delete_button);

    // Add new product after previous product deleted
    await this.page.click(this.add_product_button);
        
    // Popup select new product - get product detail
    const get_product_name = await this.page.textContent(this.popup_product_name_second_list);
    const get_product_price = await this.page.textContent(this.popup_product_price_second_list);
    const get_product_stock = await this.page.textContent(this.popup_product_stock_second_list);
    await this.page.click(this.popup_checklist_second_list);

    // Click popup add product confirm button 
    await this.page.click(this.popup_confirm_button);
        
    // Assert new product that has been added
    await expect(this.page.locator(this.list_product_name)).toContainText(get_product_name);
    await expect(this.page.locator(this.list_product_price)).toContainText(get_product_price);
    await expect(this.page.locator(this.list_product_stock)).toContainText(get_product_stock);

    // Click confirm button 
    await this.page.click(this.confirm_button);
}

async EditProductVoucherWithDiscountByFixAmount(old_voucher_name, edit_voucher_name) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');
        
    // Update voucher name
    await this.page.waitForSelector(`//input[@value="${old_voucher_name}"]`);
    await this.page.fill(this.voucher_name_field, edit_voucher_name);

    // Choose discount type and by fix amount
    await this.page.fill(this.discount_amount, '1000');

    // Update min basket price & quantity
    await this.page.fill(this.minimum_basket_price_field, '1000000');
    await this.page.fill(this.usage_quantity_field, '2');

    // Delete previous product
    await this.page.click(this.delete_button);

    // Add new product after previous product deleted
    await this.page.click(this.add_product_button);
        
    // Popup select product - get product detail
    const get_product_name = await this.page.textContent(this.popup_product_name_second_list);
    const get_product_price = await this.page.textContent(this.popup_product_price_second_list);
    const get_product_stock = await this.page.textContent(this.popup_product_stock_second_list);
    await this.page.click(this.popup_checklist_second_list);

    // Click popup add product confirm button 
    await this.page.click(this.popup_confirm_button);
        
    // Assert new product that has been added
    await expect(this.page.locator(this.list_product_name)).toContainText(get_product_name);
    await expect(this.page.locator(this.list_product_price)).toContainText(get_product_price);
    await expect(this.page.locator(this.list_product_stock)).toContainText(get_product_stock);

    // Click confirm button 
    await this.page.click(this.confirm_button);
}

async EditProductVoucherWithDisplayVoucherEarly(old_voucher_name, edit_voucher_name) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');
        
    // Update voucher name
    await this.page.waitForSelector(`//input[@value="${old_voucher_name}"]`);
    await this.page.fill(this.voucher_name_field, edit_voucher_name);

    // Update coins cashback amount
    await this.page.fill(this.discount_amount, '3');

    // Set maximum capped amount
    await this.page.fill(this.maximum_discount_amount_field, '30000');

    // Update min basket price & quantity
    await this.page.fill(this.minimum_basket_price_field, '1000000');
    await this.page.fill(this.usage_quantity_field, '2');

    // Delete previous product
    await this.page.click(this.delete_button);

    // Add new product after previous product deleted
    await this.page.click(this.add_product_button);
        
    // Popup select product - get product detail
    const get_product_name = await this.page.textContent(this.popup_product_name_second_list);
    const get_product_price = await this.page.textContent(this.popup_product_price_second_list);
    const get_product_stock = await this.page.textContent(this.popup_product_stock_second_list);
    await this.page.click(this.popup_checklist_second_list);

    // Click popup add product confirm button 
    await this.page.click(this.popup_confirm_button);
        
    // Assert new product that has been added
    await expect(this.page.locator(this.list_product_name)).toContainText(get_product_name);
    await expect(this.page.locator(this.list_product_price)).toContainText(get_product_price);
    await expect(this.page.locator(this.list_product_stock)).toContainText(get_product_stock);

    // Click confirm button 
    await this.page.click(this.confirm_button);
}

async VerifyCreateShopVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_discount_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('By Percentage');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe(process.env.VOUCHER_DISCOUNT_BY_PERCENTAGE);

    // Assert maximum discount price option radio button
    await expect(this.page.locator(this.maximum_discount_price_no_limit_active)).toBeVisible();

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe(process.env.VOUCHER_MINIMUM_BASKET_PRICE);

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe(process.env.VOUCHER_USAGE_QUANTITY);

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyCreateShopVoucherWithDiscountByPercentageAndSetMaximumDiscountPrice(voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_discount_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('By Percentage');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe('10');

    // Assert maximum discount price option radio button
    await expect(this.page.locator(this.maximum_discount_price_set_amount_active)).toBeVisible();

    // Assert maximum discount amount
    const get_maximum_discount_amount = await this.page.inputValue(this.maximum_discount_amount_field);
    expect(get_maximum_discount_amount).toBe('10000');

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe('100000');

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe('2');

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyCreateShopVoucherWithDiscountByFixAmount(voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_discount_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('Fix Amount');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe(process.env.VOUCHER_DISCOUNT_BY_FIX_AMOUNT);

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe(process.env.VOUCHER_MINIMUM_BASKET_PRICE);

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe(process.env.VOUCHER_USAGE_QUANTITY);

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyCreateShopVoucherWithCoinsCashbacktByPercentageAndNoLimitCappedAmount(voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_coins_cashback_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('By Percentage');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe('3');

    // Assert maximum discount price option radio button
    await expect(this.page.locator(this.maximum_discount_price_no_limit_active)).toBeVisible();

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe('100000');

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe('1');

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);  
}

async VerifyCreateShopVoucherWithCoinsCashbackByPercentageAndSetMaximumCappedAmount(voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_coins_cashback_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('By Percentage');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe('10');

    // Assert maximum discount price option radio button
    await expect(this.page.locator(this.maximum_discount_price_set_amount_active)).toBeVisible();

    // Assert maximum discount amount
    const get_maximum_discount_amount = await this.page.inputValue(this.maximum_discount_amount_field);
    expect(get_maximum_discount_amount).toBe('10000');

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe('100000');

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe('2');

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyCreateShopVoucherAndSetDisplayVoucherEarly(voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_coins_cashback_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('By Percentage');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe('10');

    // Assert maximum discount price option radio button
    await expect(this.page.locator(this.maximum_discount_price_set_amount_active)).toBeVisible();

    // Assert maximum discount amount
    const get_maximum_discount_amount = await this.page.inputValue(this.maximum_discount_amount_field);
    expect(get_maximum_discount_amount).toBe('10000');

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe('100000');

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe('3');

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyCreateProductVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_discount_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('By Percentage');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe(process.env.VOUCHER_DISCOUNT_BY_PERCENTAGE);

    // Assert maximum discount price option radio button
    await expect(this.page.locator(this.maximum_discount_price_no_limit_active)).toBeVisible();

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe(process.env.VOUCHER_MINIMUM_BASKET_PRICE);

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe(process.env.VOUCHER_USAGE_QUANTITY);

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyCreateProductVoucherWithDiscountByPercentageAndSetMaximumDiscountPrice(voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_discount_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('By Percentage');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe('10');

    // Assert maximum discount price option radio button
    await expect(this.page.locator(this.maximum_discount_price_set_amount_active)).toBeVisible();

    // Assert discount amount
    const get_maximum_discount_amount = await this.page.inputValue(this.maximum_discount_amount_field);
    expect(get_maximum_discount_amount).toBe('10000');

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe('100000');

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe('2');

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyCreateProductVoucherWithDiscountByFixAmount(voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_discount_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('Fix Amount')

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe(process.env.VOUCHER_DISCOUNT_BY_FIX_AMOUNT)

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe(process.env.VOUCHER_MINIMUM_BASKET_PRICE)

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe(process.env.VOUCHER_USAGE_QUANTITY);

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyCreateProductVoucherWithCoinsCashbackByPercentageAndNoLimitCappedAmount(voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_coins_cashback_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('By Percentage');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe('3');

    // Assert maximum discount price option radio button
    await expect(this.page.locator(this.maximum_discount_price_no_limit_active)).toBeVisible();

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe('100000');

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe('1');

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyCreateProductVoucherWithCoinsCashbackByPercentageAndSetMaximumCappedAmount(voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_coins_cashback_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('By Percentage');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe('3');

    // Assert maximum discount price option radio button
    await expect(this.page.locator(this.maximum_discount_price_set_amount_active)).toBeVisible();

    // Assert maximum discount amount
    const get_maximum_discount_amount = await this.page.inputValue(this.maximum_discount_amount_field);
    expect(get_maximum_discount_amount).toBe('10000');

    // Assert maximum discount price option radio button
    await expect(this.page.locator(this.maximum_discount_price_set_amount_active)).toBeVisible();

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe('100000');

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe('1');

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyProductVoucherWithDisplayVoucherEarly(voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_coins_cashback_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('By Percentage');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe('3');

    // Assert maximum discount price option radio button
    await expect(this.page.locator(this.maximum_discount_price_set_amount_active)).toBeVisible();

    // Assert maximum discount amount
    const get_maximum_discount_amount = await this.page.inputValue(this.maximum_discount_amount_field);
    expect(get_maximum_discount_amount).toBe('10000');

    // Assert maximum discount price option radio button
    await expect(this.page.locator(this.maximum_discount_price_set_amount_active)).toBeVisible();

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe('100000');

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe('1');

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyEditShopVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(new_voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${new_voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(new_voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_discount_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('By Percentage');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe('5');

    // Assert maximum discount price option radio button
    await expect(this.page.locator(this.maximum_discount_price_no_limit_active)).toBeVisible();

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe('50000');

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe('3');

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyEditShopVoucherWithDiscountByFixAmount(new_voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${new_voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(new_voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_discount_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('Fix Amount');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe('10000');

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe('1000000');

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe('4')

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyEditShopVoucherWithSetDisplayVoucherEarly(new_voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${new_voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(new_voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_coins_cashback_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('By Percentage');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe('6');

    // Assert maximum discount amount
    const get_maximum_discount_amount = await this.page.inputValue(this.maximum_discount_amount_field);
    expect(get_maximum_discount_amount).toBe('60000');

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe('1000000');

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe('7')

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyEditProductVoucherWithDiscountByPercentageAndNoLimitDiscountPrice(new_voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${new_voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(new_voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_discount_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('By Percentage');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe('15');

    // Assert maximum discount price option radio button
    await expect(this.page.locator(this.maximum_discount_price_no_limit_active)).toBeVisible();

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe('150000');

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe('5');

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyEditProductVoucherWithDiscountByFixAmount(new_voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${new_voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(new_voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_discount_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('Fix Amount');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe('1000');

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe('1000000');

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe('2');

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

async VerifyEditProductVoucherWithDisplayVoucherEarly(new_voucher_name, voucher_code) {
    // Assert header
    await expect(this.page.locator(this.header_update_voucher_page)).toContainText('Update Voucher');

    // Assert voucher name
    await this.page.waitForSelector(`//input[@value="${new_voucher_name}"]`);
    const get_voucher_name_value = await this.page.inputValue(this.voucher_name_field);
    expect(get_voucher_name_value).toBe(new_voucher_name);

    // Assert voucher code
    const get_voucher_code_value = await this.page.inputValue(this.voucher_code_field);
    expect(get_voucher_code_value).toBe(voucher_code);

    // Assert reward type option radio button
    await expect(this.page.locator(this.reward_type_coins_cashback_active)).toBeVisible();

    // Assert discount type
    const get_discount_type = await this.page.textContent(this.discount_type);
    expect(get_discount_type).toBe('By Percentage');

    // Assert maximum discount amount
    const get_maximum_discount_amount = await this.page.inputValue(this.maximum_discount_amount_field);
    expect(get_maximum_discount_amount).toBe('30000');

    // Assert discount amount
    const get_discount_amount_value = await this.page.inputValue(this.discount_amount);
    expect(get_discount_amount_value).toBe('3');

    // Assert minimum basket price
    const get_minimum_basket_price_value = await this.page.inputValue(this.minimum_basket_price_field);
    expect(get_minimum_basket_price_value).toBe('1000000');

    // Assert usage quantity
    const get_usage_quantity_value = await this.page.inputValue(this.usage_quantity_field);
    expect(get_usage_quantity_value).toBe('2');

    // Click cancel for bact to the result voucher list
    await this.page.click(this.cancel_button);
    await this.page.click(this.popup_attention_confirm_button);
}

}

module.exports = {Voucher_EditVoucherPage};

