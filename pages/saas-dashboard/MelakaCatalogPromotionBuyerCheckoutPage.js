const { expect } = require("@playwright/test");

class MelakaCatalogPromotionBuyerCheckoutPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.promotion_melaka_catalog_buyer_checkout_header = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__header"]';
    this.promotion_melaka_catalog_buyer_checkout_recipient_name_field = '[data-testid="catalog-melaka-promotion_buyer_checkout__field__recipient-name"]';
    this.promotion_melaka_catalog_buyer_checkout_recipient_phone_number_field = '[data-testid="catalog-melaka-promotion_buyer_checkout__field__recipient-phone-number"]';
    this.promotion_melaka_catalog_buyer_checkout_recipient_address_text_area = '[data-testid="catalog-melaka-promotion_buyer_checkout__text-area__recipient-address"]';
    this.promotion_melaka_catalog_buyer_checkout_recipient_city_dropdown = '[data-testid="catalog-melaka-promotion_buyer_checkout__dropdown__recipient-city"]';
    this.promotion_melaka_catalog_buyer_checkout_search_city_field = '[data-testid="catalog-melaka-promotion_buyer_checkout__dropdown__recipient-city__search-input"]';
    this.promotion_melaka_catalog_buyer_checkout_search_city_list_result_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__dropdown__recipient-city__option"]';
    this.promotion_melaka_catalog_buyer_checkout_zip_code_field = '[data-testid="catalog-melaka-promotion_buyer_checkout__field__recipient-zip-code"]';
    this.promotion_melaka_catalog_buyer_checkout_notes_field = '[data-testid="catalog-melaka-promotion_buyer_checkout__field__recipient-notes"]';
    this.promotion_melaka_catalog_buyer_checkout_list_product_name_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__list-product-name"]';
    this.promotion_melaka_catalog_buyer_checkout_list_product_price_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__list-product-price"]';
    this.promotion_melaka_catalog_buyer_checkout_list_product_quantity_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__list-product-quantity"]';
    this.promotion_melaka_catalog_buyer_checkout_list_total_product_price_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__list-total-product-price"]';
    this.promotion_melaka_catalog_buyer_checkout_subtotal_product_price_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__subtotal-product-price"]';
    this.promotion_melaka_catalog_buyer_checkout_discount_price_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__discount-price"]';
    this.promotion_melaka_catalog_buyer_checkout_total_price_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__total-price"]';
    this.promotion_melaka_catalog_buyer_checkout_tnc_checkbox = '[id="TOS"]:visible';
    // this.promotion_melaka_catalog_buyer_checkout_tnc_hyperlink = '[data-testid="catalog-melaka-promotion_buyer_checkout__hyperlink__tnc"]';
    this.promotion_melaka_catalog_buyer_checkout_total_product_order_text = '[data-testid="buyer-catalog-melaka-promotion__text__list-counter-total-product-selected"]';
    this.promotion_melaka_catalog_buyer_catalog_melaka_promotion_total_price_text= '[data-testid="buyer-catalog-melaka-promotion__text__total-price"]';
    this.promotion_melaka_catalog_buyer_checkout_order_now_button = '[data-testid="buyer-catalog-melaka-promotion__button__order-now"]';
    this.promotion_melaka_catalog_buyer_checkout_order_back_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__button__back"]';
    this.promotion_melaka_catalog_buyer_checkout_close_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__button__primary"]';
    this.promotion_melaka_catalog_buyer_checkout_tnc_description = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__desc"]';
    this.promotion_melaka_catalog_buyer_checkout_recipient_phone_number_field_error = '[data-testid="catalog-melaka-promotion_buyer_checkout__field__recipient-phone-number__error"]';
    this.promotion_melaka_catalog_buyer_checkout_notes_field_error = '[data-testid="catalog-melaka-promotion_buyer_checkout__field__recipient-notes__error"]';
    this.promotion_melaka_catalog_buyer_checkout_recipient_name_field_error = '[data-testid="catalog-melaka-promotion_buyer_checkout__field__recipient-name__error"]';
    this.promotion_melaka_catalog_buyer_checkout_zip_code_field_error = '[data-testid="catalog-melaka-promotion_buyer_checkout__field__recipient-zip-code__error"]';
    this.promotion_melaka_catalog_buyer_checkout_tnc_hyperlink = 'text="Syarat dan Ketentuan"'
    

    this.button_confirm_payment_checkout_xendit = '[data-testid="simulate-button"]'
    this.va_id = '[data-testid="va-number"]'
    this.va_account_name = '[data-testid="va-account-name"]'
    //this.total_ammount = '[data-testid="catalog-melaka-promotion_buyer_checkout__total_payment"]'
    this.total_ammount = '[data-testid="total-due"]'
    this.order_id_xendit = 'xpath=//*[@id="root"]/main/aside/div/div/div[2]/ul/li[1]/p[2]'
}

async clickCOnfirmPayment(){
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.button_confirm_payment_checkout_xendit)
    await this.page.waitForTimeout(1000); 
    try {
        await Promise.all([
            this.page.waitForNavigation({timeout:60000}),
            this.page.waitForLoadState('domcontentloaded',{timeout:30000})
        ]);
        // Check if the new URL starts with xendit url
        if (this.page.url().startsWith('https://c.market.staging.melaka.io/order/')) {
            console.log(`Navigated to: ${this.page.url()}`);
        } else {
            console.error(`Unexpected URL: ${this.page.url()}`);
        }
    } catch (error) {
        // Check if the new URL starts with xendit url
        if (this.page.url().startsWith('https://c.market.staging.melaka.io/order/')) {
            console.log(`Navigated to: ${this.page.url()}`);
        } else {
            console.error(`Unexpected URL: ${this.page.url()}`);
        }
    }
}

async BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData){

    console.log("")
    console.log(" --------------- ada ada di step : BuyerValidatePriceInPaymentCheckoutConfirmation -----------------")

    await this.page.waitForTimeout(10000); 

    var total_ammount= await this.page.textContent(this.total_ammount);
    var total_ammount_int = parseInt(total_ammount.replace(/\D/g, ""));
    console.log('total pembayaran di xendit page : ' + total_ammount_int )

    expect(OrderData.total_price).toEqual(total_ammount_int);

    var va_id= await this.page.textContent(this.va_id);
    console.log('virtual account number  : ' + va_id )

    OrderData.va_number = va_id

    var order_id= await this.page.textContent(this.order_id_xendit);
    console.log('order id xendit  : ' + order_id )
    var order_id = order_id.replace(/.*nomor order\s*(\d+).*/, '$1');
    console.log('order id  : ' + order_id )
    OrderData.Order_id = order_id
}
async selsValidateOrderInSuccessPage(){

}
async selsGoToOrderList(OMS_url){

}

async validateTitleCheckoutPage() {
    // Assert title checkout page
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_header)).toHaveText('Konfirmasi Pesanan');
}

async inputRecipientName(recipient_name) {
    // Input recepient name
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_checkout_recipient_name_field,{timeout:10000});
    await this.page.fill(this.promotion_melaka_catalog_buyer_checkout_recipient_name_field, recipient_name);
}

async inputRecipientPhoneNumber(recipient_phone) {
    // Input recepient phone number
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_checkout_recipient_phone_number_field,{timeout:10000});
    await this.page.fill(this.promotion_melaka_catalog_buyer_checkout_recipient_phone_number_field, recipient_phone);
}

async inputRecipientAddress(recipient_address) {
    // Input recepient address
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_checkout_recipient_address_text_area,{timeout:10000});
    await this.page.fill(this.promotion_melaka_catalog_buyer_checkout_recipient_address_text_area, recipient_address);
}

async inputRecipientCity(recipient_city) {
    // Click dropdown city
    await this.page.click(this.promotion_melaka_catalog_buyer_checkout_recipient_city_dropdown);
    // Input recepient city
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_checkout_search_city_field,{timeout:10000});
    await this.page.fill(this.promotion_melaka_catalog_buyer_checkout_search_city_field, recipient_city);
    // Choose city on dropdown list
    await this.page.waitForSelector(`//span[contains(text(),"${recipient_city.toUpperCase()}")]`, {timeout:20000});
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_search_city_list_result_text)).toHaveText(recipient_city.toUpperCase());
    await this.page.click(this.promotion_melaka_catalog_buyer_checkout_search_city_list_result_text);
}

async inputRecipientZipCode(recipient_zip_code) {
    // Input recepient zip code
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_checkout_zip_code_field,{timeout:10000});
    await this.page.fill(this.promotion_melaka_catalog_buyer_checkout_zip_code_field, recipient_zip_code);
}

async inputNotes(notes) {
    // Input notes
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_checkout_notes_field,{timeout:10000});
    await this.page.fill(this.promotion_melaka_catalog_buyer_checkout_notes_field, notes);
}

async inputCatalogPromotionRecepientData(recipient_name, recepient_phone, recipient_address, recipient_city, recipient_zip_code) {
    await this.validateTitleCheckoutPage();
    await this.inputRecipientName(recipient_name);
    await this.inputRecipientPhoneNumber(recepient_phone);
    await this.inputRecipientAddress(recipient_address);
    await this.inputRecipientCity(recipient_city);
    await this.inputRecipientZipCode(recipient_zip_code);
}

async validateDetailProductDataOrderWithVariant(...products) {
    // get product name in list
    let product_variant_names = await this.getProductsVariantNameInList();
    // verify products
    for (let x = 0; x < products.length; x++)  {
        let index_product = product_variant_names.indexOf(await products[x].product_name+' - '+products[x].product_variant);
        // Assert data product (product name, price and quantity)
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_list_product_name_text).nth(index_product)).toHaveText(await products[x].product_name+' - '+products[x].product_variant);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_list_product_price_text).nth(index_product)).toHaveText(await products[x].product_price);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_list_product_quantity_text).nth(index_product)).toHaveText('x'+await products[x].quantity);
    }
}

async validateTotalProductPriceOrder(catalog_data, ...products) {
    var total_product_prices_x_qty = 0
    var product_prices_x_qty = [];

    for (let i = 0; i < products.length; i++)  {
        // Get product price
        var product_price_str = products[i].product_price.replace('Rp', '');
        var product_price_int = product_price_str.replace(/[^\w\s]/gi, '');
        // Get product quantity
        var product_total_int = products[i].quantity
        // Get the total of product price after multiplying the quantity
        product_prices_x_qty.push(parseInt(product_price_int * product_total_int));
    }

    // Get total order price
    for(var z = 0; z < product_prices_x_qty.length; z++){
        total_product_prices_x_qty += parseInt(product_prices_x_qty[z]);
    }
    var sub_total_product_price_expected = total_product_prices_x_qty.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");


    // Get subtotal product price
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_subtotal_product_price_text)).toHaveText('Rp '+sub_total_product_price_expected);

    const discountPrice = await this.page.locator(this.promotion_melaka_catalog_buyer_checkout_discount_price_text).isVisible();
    if (discountPrice) {
        // Assert total discount on checkout page
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_discount_price_text)).toHaveText('-Rp '+await catalog_data.total_discount);
        var get_subtotal_order_int = total_product_prices_x_qty - await catalog_data.total_discount.replace(/[^\w\s]/gi, '');
        var sub_total_product_price_expected = get_subtotal_order_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    // Compare the total of product price after multiplying the quantity and price per product
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_total_price_text)).toHaveText('Rp '+sub_total_product_price_expected);

    // Save total price
    catalog_data.total_payment = await this.page.textContent(this.promotion_melaka_catalog_buyer_checkout_total_price_text);
}

async getProductsVariantNameInList() {
    let product_variant_names = [];
    await this.page.locator(this.promotion_melaka_catalog_buyer_checkout_list_product_name_text).first().waitFor();
    let productsNumbers = await this.page.locator(this.promotion_melaka_catalog_buyer_checkout_list_product_name_text).count();
    // get product variant name in list
    for (let i = 0; i < productsNumbers; i++)  {
        product_variant_names.push(await this.page.locator(this.promotion_melaka_catalog_buyer_checkout_list_product_name_text).nth(i).textContent());
    }
    return product_variant_names
}

async validateCounterProductSelected(...products) {
    var qty = 0
    var total_product_order_qty = [];

    for (let i = 0; i < products.length; i++)  {
        // Get product quantity
        total_product_order_qty.push(products[i].quantity);
    }

    // Get total order price
    for(var z = 0; z < total_product_order_qty.length; z++){
        qty += parseInt(total_product_order_qty[z]);
    }
    // Validate total quantity order
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_total_product_order_text)).toHaveText(qty.toString());
}

async clickOrderNowButton() {
    // Checklist tnc checkbox
    await this.checklistTncCheckbox();
    // Click order now button
    await this.page.click(this.promotion_melaka_catalog_buyer_checkout_order_now_button);
}

async checklistTncCheckbox() {
    const tnc_description = 'Pengguna dengan ini menyatakan bahwa Pengguna dengan penuh kesadaran dan tanpa paksaan akan memberikan data Pengguna kepada kami (Kami atau PT Melaka Commerce Technologies) untuk diolah serta diteruskan kepada Penjual untuk mengoordinasikan pembayaran, memproses pesanan, dan mengoordinasikan pengembalian.'

    // Checklist tnc checkbox
    try {
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_checkout_tnc_checkbox,{timeout:20000});
        await this.page.click(this.promotion_melaka_catalog_buyer_checkout_tnc_checkbox);
    } catch (error) {
        console.log('Need to wait until checkbox showing and clickable')
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_checkout_tnc_checkbox,{timeout:30000});
        await this.page.click(this.promotion_melaka_catalog_buyer_checkout_tnc_checkbox);
    }
    // Validate tnc content description 
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_tnc_description)).toHaveText(tnc_description);
    // Click close button
    await this.page.click(this.promotion_melaka_catalog_buyer_checkout_close_button);
}

async checkValidationPhoneNumberMaxLengthvalue() {
    const recepient_phone_number_exceed_exceed_max_char = '08125566667366636'
    const recepient_phone_number_exceed_exceed_min_char = '0'

    await this.page.waitForTimeout(2000);
    // Input recipient phone number value exceed maximum length (17 char)
    await this.inputRecipientPhoneNumber(recepient_phone_number_exceed_exceed_max_char);
    // Assert value cannot input more than 14 char
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_recipient_phone_number_field_error)).toHaveText("Harap isi dengan maks. 14 digit.");
    // fill the blank recipient phone number field
    await this.inputRecipientPhoneNumber('');
    // Assert recipient phone number field can not be empty
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_recipient_phone_number_field_error)).toHaveText("Wajib diisi.");
    // Assert order now button should disable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_order_now_button)).toBeDisabled();
    // Input recipient name value exceed min length (1 char)
    await this.inputRecipientPhoneNumber(recepient_phone_number_exceed_exceed_min_char);
    // Assert value can input 1 char and error message not appeared
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_recipient_phone_number_field_error)).not.toBeVisible();
    // Assert order now button should enable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_order_now_button)).toBeEnabled();
}

async checkValidationNotesrMaxLengthvalue() {
    const recepient_notes_exceed_exceed_max_char = 'Maximum 200 character Maximum 200 character Maximum 200 character Maximum 200 character Maximum 200 character Maximum 200 character Maximum 200 character Maximum 200 character Maximum 200 character Max'
    const recepient_notes_exceed_exceed_min_char = 'M'

    await this.page.waitForTimeout(2000);
    // Input recipient notes value exceed maximum length (200 char)
    await this.inputNotes(recepient_notes_exceed_exceed_max_char);
    // Assert value cannot input more than 200 char
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_notes_field_error)).toHaveText("Harap isi dengan maks. 200 karakter.");
    // fill the blank recipient notes field
    await this.inputNotes('');
    // Assert order now button should enable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_order_now_button)).toBeEnabled();
    // Input recipient name value exceed min length (1 char)
    await this.inputNotes(recepient_notes_exceed_exceed_min_char);
    // Assert value can input 1 char and error message not appeared
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_notes_field_error)).not.toBeVisible();
    // Assert order now button should enable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_order_now_button)).toBeEnabled();
}

async checkValidationRecipientNameMinAndMaxLengthvalue() {
    const recipient_name_exceed_exceed_max_char = 'Andi James Sujana Abu Hardy Nur Hikmat Yusman Adhitama'
    const recipient_name_exceed_exceed_min_char = 'A'
    
    await this.page.waitForTimeout(2000);
    // Input recipient name value exceed maximum length (54 char)
    await this.inputRecipientName(recipient_name_exceed_exceed_max_char);
    // Assert value cannot input more than 50 char
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_recipient_name_field_error)).toHaveText("Harap isi dengan maks. 50 karakter.");
    // fill the blank recipient name field
    await this.inputRecipientName('');
    // Assert recipient name field can not be empty
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_recipient_name_field_error)).toHaveText("Wajib diisi.");
    // Assert order now button should disable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_order_now_button)).toBeDisabled();
    // Input recipient name value exceed min length (1 char)
    await this.inputRecipientName(recipient_name_exceed_exceed_min_char);
    // Assert value can input 1 char and error message not appeared
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_recipient_name_field_error)).not.toBeVisible();
    // Assert order now button should enable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_order_now_button)).toBeEnabled();
}

async checkValidationRecipientZipCodeMinAndMaxLengthvalue() {
    const recipient_zip_code_exceed_exceed_max_char = '1756112'
    const recipient_zip_code_exceed_exceed_min_char = '1'

    // Input recipient zip code value exceed maximum length (7 char)
    await this.inputRecipientZipCode(recipient_zip_code_exceed_exceed_max_char);
    // Assert value cannot input more than 6 char
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_zip_code_field_error)).toHaveText("Harap isi dengan maks. 6 digit.");
    // fill the blank recipient name field
    await this.inputRecipientZipCode('');
    // Assert recipient name field can not be empty
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_zip_code_field_error)).toHaveText("Wajib diisi.");
    // Assert order now button should disable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_order_now_button)).toBeDisabled();
    // Input recipient name value exceed min length (1 char)
    await this.inputRecipientZipCode(recipient_zip_code_exceed_exceed_min_char);
    // Assert value can input 1 char and error message not appeared
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_zip_code_field_error)).not.toBeVisible();
    // Assert order now button should enable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_order_now_button)).toBeEnabled();
}

async validateTncHyperlink() {
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_checkout_tnc_hyperlink);
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.promotion_melaka_catalog_buyer_checkout_tnc_hyperlink)
      ]);
    await expect(page2).toHaveURL(process.env[this.env+'_SAAS_LANDINGPAGE_URL']+'/term-condition');
    await page2.close();
}

}
module.exports = {MelakaCatalogPromotionBuyerCheckoutPage};
