const { expect } = require("@playwright/test");

class MelakaCatalogBuyerOrderTrackingPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.catalog_buyer_order_tracking_header = '[data-testid="catalog-buyer-order-tracking__header__text"]';
    // status headers
    this.catalog_buyer_order_tracking_order_status = '[data-testid="catalog-buyer-order-tracking__status__text"]';
    this.catalog_buyer_order_tracking_order_status_description = '[data-testid="catalog-buyer-order-tracking__status-description__text"]';
    // -- order ID
    this.catalog_buyer_order_tracking_order_id_title = '[data-testid="catalog-buyer-order-tracking__order-id__title__text"]';
    this.catalog_buyer_order_tracking_order_id_value = '[data-testid="catalog-buyer-order-tracking__order-id__value__text"]';
    this.catalog_buyer_order_tracking_order_id_copy_button = '[data-testid="catalog-buyer-order-tracking__order-id__copy__button"]';
    // -- Total Payment
    this.catalog_buyer_order_tracking_total_payment_title = '[data-testid="catalog-buyer-order-tracking__total-payment__title__text"]';
    this.catalog_buyer_order_tracking_total_payment_value = '[data-testid="catalog-buyer-order-tracking__total-payment__value__text"]';
    // -- Payment Status
    this.catalog_buyer_order_tracking_payment_status_title = '[data-testid="catalog-buyer-order-tracking__payment-status__title__text"]';
    this.catalog_buyer_order_tracking_payment_status_label = '[data-testid="catalog-buyer-order-tracking__payment-status__label"]';
    this.catalog_buyer_order_tracking_pay_button = '[data-testid="catalog-buyer-order-tracking__pay-now__button"]';
    // -- Sent to whatsapp
    this.catalog_buyer_order_tracking_sent_to_whatsapp_button = '[data-testid="catalog-buyer-order-tracking__sent-to-whatsapp__button"]';
    // -- Order tracking steps
    this.catalog_buyer_order_tracking_waiting_for_payment_steps = '[data-testid="catalog-buyer-order-tracking__waiting-for-payment__steps"]';
    this.catalog_buyer_order_tracking_waiting_for_shipment_steps = '[data-testid="catalog-buyer-order-tracking__waiting-for-shipment__steps"]';
    this.catalog_buyer_order_tracking_shipped_steps = '[data-testid="catalog-buyer-order-tracking__shipped__steps"]';
    this.catalog_buyer_order_tracking_delivered_steps = '[data-testid="catalog-buyer-order-tracking__delivered__steps"]';
    this.catalog_buyer_order_tracking_completed_steps = '[data-testid="catalog-buyer-order-tracking__completed__steps"]';
    this.catalog_buyer_order_tracking_waiting_for_payment_text = '[data-testid="catalog-buyer-order-tracking__waiting-for-payment__text"]';
    this.catalog_buyer_order_tracking_waiting_for_shipment_text = '[data-testid="catalog-buyer-order-tracking__waiting-for-shipment__text"]';
    this.catalog_buyer_order_tracking_shipped_text = '[data-testid="catalog-buyer-order-tracking__shipped__text"]';
    this.catalog_buyer_order_tracking_delivered_text = '[data-testid="catalog-buyer-order-tracking__delivered__text"]';
    this.catalog_buyer_order_tracking_completed_text = '[data-testid="catalog-buyer-order-tracking__completed__text"]';
    // button
    this.catalog_buyer_order_tracking_see_shipping_details_button = '[data-testid="catalog-buyer-order-tracking__shiping-details__button"]';
    this.catalog_buyer_order_tracking_see_accept_payment_button = '[data-testid="catalog-buyer-order-tracking__accept-payment__button"]';
    // product details
    this.catalog_buyer_order_tracking_order_details_section_title = '[data-testid="catalog-buyer-order-tracking__order-details__title"]';
    this.catalog_buyer_order_tracking_order_list_product_name_text = '[data-testid="catalog-buyer-order-tracking__products-name__text"]';
    this.catalog_buyer_order_tracking_order_list_product_price_text = '[data-testid="catalog-buyer-order-tracking__products-price__text"]';
    this.catalog_buyer_order_tracking_order_list_product_qty_text = '[data-testid="catalog-buyer-order-tracking__products-qty__text"]';
    this.catalog_buyer_order_tracking_order_total_product_text = '[data-testid="catalog-buyer-order-tracking__total-product__text"]';
    // chat CS or seller
    this.catalog_buyer_order_tracking_contact_seller_text = '[data-testid="catalog-buyer-order-tracking__contact-seller__text"]';
    this.catalog_buyer_order_tracking_contact_seller_link = '[data-testid="catalog-buyer-order-tracking__contact-seller__link"]';
    this.catalog_buyer_order_tracking_contact_cs_text = '[data-testid="catalog-buyer-order-tracking__contact-cs__text"]';
    this.catalog_buyer_order_tracking_contact_cs_link = '[data-testid="catalog-buyer-order-tracking__contact-cs__link"]';
    // cancel order button
    this.catalog_buyer_order_tracking_cancel_order_button = '[data-testid="catalog-buyer-order-tracking__cancel-order__button"]';
    // cancel order popup
    this.catalog_buyer_cancel_order_popup_title = '[data-testid="catalog-buyer-cancel-order-popup__title"]';
    this.catalog_buyer_cancel_order_popup_order_id_info = '[data-testid="catalog-buyer-cancel-order-popup__order-id-info__text"]';
    this.catalog_buyer_cancel_order_popup_cancel_description = '[data-testid="catalog-buyer-cancel-order-popup__cancel-description__text"]';
    this.catalog_buyer_cancel_order_popup_transfer_fee_info = '[data-testid="catalog-buyer-cancel-order-popup__transfer-fee__text"]';
    // -- cancel reasons sections
    this.catalog_buyer_cancel_order_popup_cancel_reason_title = '[data-testid="catalog-buyer-cancel-order-popup__cancel-reason__title"]';
    this.catalog_buyer_cancel_order_popup_cancel_reason_field = '[data-testid="catalog-buyer-cancel-order-popup__cancel-reason__field"]';
    // -- refund account sections
    this.catalog_buyer_cancel_order_popup_refund_account_title = '[data-testid="catalog-buyer-cancel-order-popup__refund-account__title"]';
    this.catalog_buyer_cancel_order_popup_refund_account_bank_dropdown = '[data-testid="catalog-buyer-cancel-order-popup__refund-account___bank__dropdown"]';
    this.catalog_buyer_cancel_order_popup_refund_account_bank_number_field = '[data-testid="catalog-buyer-cancel-order-popup__refund-account___bank-number__field"]';
    this.catalog_buyer_cancel_order_popup_refund_account_bank_name_field = '[data-testid="catalog-buyer-cancel-order-popup__refund-account___bank-name__field"]';
    // -- product details
    this.catalog_buyer_cancel_order_popup_list_product_section_title = '[data-testid="catalog-buyer-cancel-order-popup__order-details__title"]';
    this.catalog_buyer_cancel_order_popup_list_product_name_text = '[data-testid="catalog-buyer-cancel-order-popup__products-name__text"]';
    this.catalog_buyer_cancel_order_popup_list_product_varian_text = '[data-testid="catalog-buyer-cancel-order-popup__products-varian__text"]';
    this.catalog_buyer_cancel_order_popup_list_product_qty_text = '[data-testid="catalog-buyer-cancel-order-popup__products-qty__text"]';
    this.catalog_buyer_cancel_order_popup_list_product_subtotal_text = '[data-testid="catalog-buyer-cancel-order-popup__products-subtotal__text"]';
    this.catalog_buyer_cancel_order_popup_subtotal_title = '[data-testid="catalog-buyer-cancel-order-popup__subtotal__title"]';
    this.catalog_buyer_cancel_order_popup_subtotal_value = '[data-testid="catalog-buyer-cancel-order-popup__subtotal__value"]';
    this.catalog_buyer_cancel_order_popup_discount_title = '[data-testid="catalog-buyer-cancel-order-popup__discount__title"]';
    this.catalog_buyer_cancel_order_popup_discount_value = '[data-testid="catalog-buyer-cancel-order-popup__discount__value"]';
    this.catalog_buyer_cancel_order_popup_shipping_fee_title = '[data-testid="catalog-buyer-cancel-order-popup__shipping-fee__title"]';
    this.catalog_buyer_cancel_order_popup_shipping_fee_value = '[data-testid="catalog-buyer-cancel-order-popup__shipping-fee__value"]';
    this.catalog_buyer_cancel_order_popup_service_fee_title = '[data-testid="catalog-buyer-cancel-order-popup__service-fee__title"]';
    this.catalog_buyer_cancel_order_popup_service_fee_value = '[data-testid="catalog-buyer-cancel-order-popup__service-fee__value"]';
    this.catalog_buyer_cancel_order_popup_transfer_fee_title = '[data-testid="catalog-buyer-cancel-order-popup__transfer-fee__title"]';
    this.catalog_buyer_cancel_order_popup_transfer_fee_value = '[data-testid="catalog-buyer-cancel-order-popup__transfer-fee__value"]';
    this.catalog_buyer_cancel_order_popup_total_refund_title = '[data-testid="catalog-buyer-cancel-order-popup__total__title"]';
    this.catalog_buyer_cancel_order_popup_total_refund_value = '[data-testid="catalog-buyer-cancel-order-popup__total__value"]';
    // Total refund info
    this.catalog_buyer_cancel_order_popup_total_refund_label_text = '[data-testid="catalog-buyer-cancel-order-popup__total-refund__text"]';
    this.catalog_buyer_cancel_order_popup_total_refund_label_value = '[data-testid="catalog-buyer-cancel-order-popup__total-refund__value"]';
    // Footer text
    this.catalog_buyer_cancel_order_popup_footer_info_text = '[data-testid="catalog-buyer-cancel-order-popup__footer-info__text"]';
    // Buttons
    this.catalog_buyer_cancel_order_popup_back_button = '[data-testid="catalog-buyer-cancel-order-popup__back__button"]';
    this.catalog_buyer_cancel_order_popup_cancel_and_contact_seller_button = '[data-testid="catalog-buyer-cancel-order-popup__cancel-and-contact-seller__button"]';
    // popup accept order
    this.catalog_buyer_accept_order_popup_title = '[data-testid="catalog-buyer-accept-order-popup__title"]';
    this.catalog_buyer_accept_order_popup_description = '[data-testid="catalog-buyer-accept-order-popup__order-id-info__text"]';
    this.catalog_buyer_accept_order_popup_back_button = '[data-testid="catalog-buyer-accept-order-popup__back__button"]';
    this.catalog_buyer_accept_order_popup_accept_order_button = '[data-testid="catalog-buyer-accept-order-popup__accept-order__button"]';
}
}

module.exports = {MelakaCatalogBuyerOrderTrackingPage};