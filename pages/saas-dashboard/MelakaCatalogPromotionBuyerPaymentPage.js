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

}
module.exports = {MelakaCatalogPromotionBuyerPaymentPage};
