const { expect } = require("@playwright/test");

class MelakaCatalogPromotionBuyerPaymentPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.promotion_melaka_catalog_buyer_payment_order_header = '[data-testid="catalog-melaka-promotion_buyer_payment__text__header"]';
    this.promotion_melaka_catalog_buyer_payment_order_success_notification_title = '[data-testid="catalog-melaka-promotion_buyer_payment__text__success-order-notification-title"]';
    this.promotion_melaka_catalog_buyer_payment_order_success_notification_description = '[data-testid="catalog-melaka-promotion_buyer_payment__text__success-order-notification-description"]';
    this.promotion_melaka_catalog_buyer_payment_order_id_label = '[data-testid="catalog-melaka-promotion_buyer_payment__text__order-id-label"]';
    this.promotion_melaka_catalog_buyer_payment_order_id_value = '[data-testid="catalog-melaka-promotion_buyer_payment__text__order-id-value"]';
    this.promotion_melaka_catalog_buyer_payment_order_id_copy_button = '[data-testid="catalog-melaka-promotion_buyer_payment__button__order-id-copy"]';
    this.promotion_melaka_catalog_buyer_payment_total_payment_label = '[data-testid="catalog-melaka-promotion_buyer_payment__text__total-payment-label"]';
    this.promotion_melaka_catalog_buyer_payment_total_payment_value = '[data-testid="catalog-melaka-promotion_buyer_payment__text__total-payment-value"]';
    this.promotion_melaka_catalog_buyer_payment_contact_seller_whatsapp_info = '[data-testid="catalog-melaka-promotion_buyer_payment__text__contact-seller-whatsapp-info"]';
    this.promotion_melaka_catalog_buyer_payment_contact_seller_whatsapp_link = '[data-testid="catalog-melaka-promotion_buyer_payment__link__contact-seller-whatsapp-link"]';
    this.promotion_melaka_catalog_buyer_payment_contact_cs_link = '[data-testid="catalog-melaka-promotion_buyer_payment__link__contact-cs-link"]';
    this.promotion_melaka_catalog_buyer_payment_paynow_info = '[data-testid="catalog-melaka-promotion_buyer_payment__text__paynow-info"]';
    this.promotion_melaka_catalog_buyer_payment_paynow_see_more_detail_link = '[data-testid="catalog-melaka-promotion_buyer_payment__link__paynow-see-more-detail"]';
    this.promotion_melaka_catalog_buyer_payment_paylater_info = '[data-testid="catalog-melaka-promotion_buyer_payment__text__paylater-info"]';
    this.promotion_melaka_catalog_buyer_payment_paylater_see_more_detail_link = '[data-testid="catalog-melaka-promotion_buyer_payment__link__paylater-see-more-detail"]';
}

async validateTitlePaymentPage() {
    // Validate title payment page
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_payment_order_header)).toHaveText('Pembayaran');
}

async validateSuccessOrderInfo() {
    // Validate success order info
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_checkout_recipient_name_field,{timeout:10000});
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_recipient_name_field)).toHaveText('Pesanan sudah diterima!');
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_payment_order_success_notification_description)).toHaveText('Harap tunggu untuk informasi pembayaran yang akan kami kirimkan melalui Whatsapp.');
}

async getOrderId(OrderId) {
    // Assert order id label
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_payment_order_id_value,{timeout:20000});
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_payment_order_id_label)).toHaveText('ID Pesanan');
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_payment_order_id_value)).toBeVisible();
    // Get order id
    OrderId.order_id = await this.page.textContent(this.promotion_melaka_catalog_buyer_payment_order_id_value);
}

async validateTotalPayment(get_total_payment_int, ...products) {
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

    var get_total_payment_str = await this.page.textContent(this.promotion_melaka_catalog_buyer_payment_total_payment_value);
    var get_total_payment_str = get_total_payment_str.replace('Rp', '')
    // Convert subtotal product price from string to integer
    var get_total_payment_int = get_total_payment_str.replace(/[^\w\s]/gi, '');
    // Compare the subtotal of product price after multiplying the quantity and price per product
    if (total_product_prices_x_qty != get_total_payment_int) {
        throw "Total payment on checkout page ("+total_product_prices_x_qty+") not match with total payment ("+get_total_payment_int+") on buyer catalog payment page";
    }
}

async clickContactSellerWhatsappLink(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_payment_contact_seller_whatsapp_link);
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.promotion_melaka_catalog_buyer_payment_contact_seller_whatsapp_link)
      ]);
    await expect(page2).toHaveURL(/.api.whatsapp.com/);
    await page2.close();
}

async clickContactCsWhatsappLink(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_payment_contact_cs_link);
    const [page3] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.promotion_melaka_catalog_buyer_payment_contact_cs_link)
      ]);
    await expect(page3).toHaveURL('https://api.whatsapp.com/send/?phone=6287777760336&text&type=phone_number&app_absent=0');
    await page3.close();
}

async clickContactCsWhatsappLinkForpayNowDetail(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_payment_paynow_see_more_detail_link);
    const [page3] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.promotion_melaka_catalog_buyer_payment_paynow_see_more_detail_link)
      ]);
    await expect(page3).toHaveURL('https://api.whatsapp.com/send/?phone=6287777760336&text=Saya+ingin+tahu+lebih+lanjut+mengenai+pembayaran+VA%2FBank+Transfer&type=phone_number&app_absent=0');
    await page3.close();
}

async clickContactCsWhatsappLinkForpaylaterDetail(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_payment_paylater_see_more_detail_link);
    const [page4] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.promotion_melaka_catalog_buyer_payment_paylater_see_more_detail_link)
      ]);
    await expect(page4).toHaveURL('https://api.whatsapp.com/send/?phone=6287777760336&text=Saya+ingin+tahu+lebih+lanjut+mengenai+pembayaran+PayLater&type=phone_number&app_absent=0');
    await page4.close();
}

}
module.exports = {MelakaCatalogPromotionBuyerPaymentPage};
