const { expect } = require("@playwright/test");

class MelakaCatalogBuyerShippingInfoPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.catalog_buyer_delivery_info_header = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__header"]';
    this.catalog_buyer_step_delivery_info = '[data-testid="__confirmation-stepper__step-1"]'
    this.catalog_buyer_step_shipping = '[data-testid="__confirmation-stepper__step-2"]'
    this.catalog_buyer_delivery_info_active_step = '[data-testid="catalog-buyer-delivery-info__active-step__text"]';
    // delivery info
    this.catalog_buyer_shipping_info_contact_email_label = '[data-testid="catalog-buyer-shipping-info__recipient-email__label"]';
    this.catalog_buyer_shipping_info_recipient_email_info = '[data-testid="catalog-buyer-shipping-info__recipient-email__text"]';
    this.catalog_buyer_shipping_info_recipient_email_edit_button= '[data-testid="catalog-buyer-shipping-info__edit-recipient-email__button"]';
    this.catalog_buyer_shipping_info_shipping_address_label = '[data-testid="catalog-buyer-shipping-info__recipient-address_label"]';
    this.catalog_buyer_shipping_info_shipping_address_info = '[data-testid="catalog-buyer-shipping-info__recipient-address__text"]';
    // this.catalog_buyer_shipping_info_shipping_address_edit_button= '[data-testid="catalog-buyer-shipping-info__edit-recipient-address__button"]';
    this.catalog_buyer_shipping_info_edit_delivery_info_button = 'svg.cursor-pointer';
    // shipping options
    this.catalog_buyer_shipping_info_shipping_options_section_title = '[data-testid="catalog-buyer-shipping-info__shipping-options__section-title"]';
    this.catalog_buyer_shipping_info_list_couriers_radio_button = '[data-testid="catalog-buyer-shipping-info__couriers__radio-button"]';
    this.catalog_buyer_shipping_info_list_courier_name_text = '[data-testid="catalog-buyer-shipping-info__couriers-name__text"]';
    this.catalog_buyer_shipping_info_list_courier_delivery_estimation_text = '[data-testid="catalog-buyer-shipping-info__couriers-delivery_estimation__text"]';
    this.catalog_buyer_shipping_info_list_courier_price_text = '[data-testid="catalog-buyer-shipping-info__couriers-prices__text"]';
    // order details info
    this.catalog_buyer_shipping_info_order_details_section_title = '[data-testid="catalog-buyer-shipping-info__order-details__section-title"]';
    this.catalog_buyer_shipping_info_list_product_name_text = '[data-testid="catalog-buyer-shipping-info__products-name__text"]';
    this.catalog_buyer_shipping_info_list_product_price_text = '[data-testid="catalog-buyer-shipping-info__products-price__text"]';
    this.catalog_buyer_shipping_info_list_product_quantity_text = '[data-testid="catalog-buyer-shipping-info__products-quantity__text"]';
    this.catalog_buyer_shipping_info_list_product_subtotal_text = '[data-testid="catalog-buyer-shipping-info__products-subtotal__text"]';
    this.catalog_buyer_shipping_info_see_more_products_link = '[data-testid="catalog-buyer-shipping-info__see-more-products__text-link"]';
    this.catalog_buyer_shipping_info_order_subtotal_text = '[data-testid="catalog-buyer-shipping-info__order-subtotal__text"]';
    this.catalog_buyer_shipping_info_order_shipping_fee_text = '[data-testid="catalog-buyer-shipping-info__order-shipping-fee__text]';
    this.catalog_buyer_shipping_info_order_discount_text = '[data-testid="catalog-buyer-shipping-info__order-discount__text]';
    this.catalog_buyer_shipping_info_order_service_fee_text = '[data-testid="catalog-buyer-shipping-info__order-service-fee__text]';
    this.catalog_buyer_shipping_info_order_total_payment_text = '[data-testid="catalog-buyer-shipping-info__order-total-payment__text"]';
    // disclaimer checkbox
    this.catalog_buyer_shipping_info_tnc_text_link = '[data-testid="catalog-buyer-shipping-info__tnc__text-link"]';
    this.catalog_buyer_shipping_info_disclaimer_checkbox = '[data-testid="catalog-buyer-shipping-info__disclaimer__text"]';
    this.catalog_buyer_shipping_info_disclaimer_checkbox = '[data-testid="catalog-buyer-shipping-info__disclaimer__checkbox"]';
    // button
    this.catalog_buyer_shipping_info_powered_by_melaka_text_image = '[data-testid="catalog-buyer-shipping-info__powered-by-melaka"]';
    this.catalog_buyer_shipping_info_pay_now_button = '[data-testid="__button__checkout"]';
}

async validateDefaultShippingPageHeader(){
    await this.page.waitForSelector(this.catalog_buyer_delivery_info_header)
    await expect(this.page.locator(this.catalog_buyer_delivery_info_header)).toHaveText('Konfirmasi Pesanan');
    await expect(this.page.locator(this.catalog_buyer_step_delivery_info + ' span').nth(1)).toHaveText('Informasi Pesanan');
    await expect(this.page.locator(this.catalog_buyer_step_delivery_info + ' span').nth(0)).toHaveAttribute('class', /bg-green-700/);
    await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(2)).toHaveText('Pengiriman');
    await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(1)).toHaveText('2');
    await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(0)).toHaveAttribute('class', /bg-blue-B700/);
    await expect(this.page.locator(this.catalog_buyer_shipping_info_pay_now_button)).toBeDisabled();
}

async validateDeliveyInfoSection(){
    await expect(this.page.getByRole('heading', { name: 'Informasi' })).toHaveText('Informasi')
}

async validateShippingMethodSection(){
    await expect(this.page.getByRole('heading', { name: 'Metode Pengiriman' })).toHaveText('Metode Pengiriman')
}

async validateDeliveryInfoValue(email, address){
    await expect(this.page.getByText('Hubungi')).toBeVisible();
    await expect(this.page.getByText(email)).toBeVisible()
    await expect(this.page.locator(this.catalog_buyer_shipping_info_edit_delivery_info_button).nth(0)).toBeVisible();
    await expect(this.page.getByText('Dikirim ke')).toBeVisible();
    await expect(this.page.getByText(address)).toBeVisible();
    await expect(this.page.locator(this.catalog_buyer_shipping_info_edit_delivery_info_button).nth(1)).toBeVisible()
}

async selectShippingMethod(option){
    await this.page.getByLabel(option).click();
    await expect(this.page.locator(`label[for="${option}"] span`).nth(1)).toHaveText(option)
    await expect(this.page.locator(`label[for="${option}"] span`).nth(2)).toContainText('Rp')
    await expect(this.page.locator(`label[for="${option}"] span`).nth(3)).toContainText('Perkiraan')
}

async clickDisclaimerChecbox(){
    await this.page.getByLabel('Syarat dan Ketentuan').check();
}

async validateShippingFee(option){
    const shipping_fee = await this.page.locator(`label[for="${option}"] span`).nth(2).textContent();
    console.log(shipping_fee)
    await expect(this.page.getByText('Ongkos Kirim'+shipping_fee)).toBeVisible();
}

async validatePayNowButton(usability){
    if (usability==='Enabled'){
        await expect(this.page.locator(this.catalog_buyer_shipping_info_pay_now_button)).toBeEnabled();
    } else if (usability==='Disabled'){
        await expect(this.page.locator(this.catalog_buyer_shipping_info_pay_now_button)).toBeDisabled();
    } else {
        console.error('invalid input')
    }
}

async clickPayNowButton(){
    await this.page.locator(this.catalog_buyer_shipping_info_pay_now_button).click();
}

async validateXenditPageLoaded(){
    await Promise.all([
        this.page.waitForNavigation({timeout:30000}),
        this.page.waitForLoadState('domcontentloaded',{timeout:30000})
    ]);
    // Check if the new URL starts with xendit url
    if (this.page.url().startsWith('https://checkout-staging.xendit.co/v2/')) {
        console.log(`Navigated to: ${this.page.url()}`);
    } else {
        console.error(`Unexpected URL: ${this.page.url()}`);
    }
}

}

module.exports = {MelakaCatalogBuyerShippingInfoPage};