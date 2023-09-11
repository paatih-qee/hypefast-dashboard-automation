const { expect } = require("@playwright/test");

class MelakaCatalogBuyerShippingInfoPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.catalog_buyer_shipping_info_header = '[data-testid="catalog-buyer-shipping-info__header__text"]';
    this.catalog_buyer_shipping_info_active_step = '[data-testid="catalog-buyer-shipping-info__active-step__text"]';
    // delivery info
    this.catalog_buyer_shipping_info_contact_email_label = '[data-testid="catalog-buyer-shipping-info__recipient-email__label"]';
    this.catalog_buyer_shipping_info_recipient_email_info = '[data-testid="catalog-buyer-shipping-info__recipient-email__text"]';
    this.catalog_buyer_shipping_info_recipient_email_edit_button= '[data-testid="catalog-buyer-shipping-info__edit-recipient-email__button"]';
    this.catalog_buyer_shipping_info_shipping_address_label = '[data-testid="catalog-buyer-shipping-info__recipient-address_label"]';
    this.catalog_buyer_shipping_info_shipping_address_info = '[data-testid="catalog-buyer-shipping-info__recipient-address__text"]';
    this.catalog_buyer_shipping_info_shipping_address_edit_button= '[data-testid="catalog-buyer-shipping-info__edit-recipient-address__button"]';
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
    this.catalog_buyer_shipping_info_pay_now_button = '[data-testid="catalog-buyer-shipping-info__pay-now__button"]';
}
}

module.exports = {MelakaCatalogBuyerShippingInfoPage};