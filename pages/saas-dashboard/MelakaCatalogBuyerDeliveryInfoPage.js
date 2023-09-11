const { expect } = require("@playwright/test");

class MelakaCatalogBuyerDeliveryInfoPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.catalog_buyer_delivery_info_header = '[data-testid="catalog-buyer-delivery-info__header__text"]';
    this.catalog_buyer_delivery_info_active_step = '[data-testid="catalog-buyer-delivery-info__active-step__text"]';
    // recipients info
    this.catalog_buyer_delivery_info_recipient_name_field = '[data-testid="catalog-buyer-delivery-info__recipient-name__field"]';
    this.catalog_buyer_delivery_info_recipient_name_error= '[data-testid="catalog-buyer-delivery-info__recipient-name__error"]';
    this.catalog_buyer_delivery_info_recipient_phone_number_field = '[data-testid="catalog-buyer-delivery-info__recipient-phone-number__field"]';
    this.catalog_buyer_delivery_info_recipient_phone_number_error= '[data-testid="catalog-buyer-delivery-info__recipient-phone-number__error"]';
    this.catalog_buyer_delivery_info_recipient_email_field = '[data-testid="catalog-buyer-delivery-info__recipient-email__field"]';
    this.catalog_buyer_delivery_info_recipient_email_error= '[data-testid="catalog-buyer-delivery-info__recipient-email__error"]';
    // address info
    this.catalog_buyer_delivery_info_recipient_address_text_area = '[data-testid="catalog-buyer-delivery-info__recipient-address__text-area"]';
    this.catalog_buyer_delivery_info_recipient_address_error= '[data-testid="catalog-buyer-delivery-info__recipient-address__error"]';
    this.catalog_buyer_delivery_info_recipient_province_dropdown = '[data-testid="catalog-buyer-delivery-info__recipient-province__dropdown"]';
    this.catalog_buyer_delivery_info_search_province_field = '[data-testid="catalog-buyer-delivery-info__recipient-province__search__field"]';
    this.catalog_buyer_delivery_info_search_province_list_result_text = '[data-testid="catalog-buyer-delivery-info__recipient-province__result__text"]';
    this.catalog_buyer_delivery_info_recipient_city_dropdown = '[data-testid="catalog-buyer-delivery-info__recipient-city__dropdown"]';
    this.catalog_buyer_delivery_info_search_city_field = '[data-testid="catalog-buyer-delivery-info__recipient-city__search__field"]';
    this.catalog_buyer_delivery_info_search_city_list_result_text = '[data-testid="catalog-buyer-delivery-info__recipient-city__result__text"]';
    this.catalog_buyer_delivery_info_recipient_subdistric_dropdown = '[data-testid="catalog-buyer-delivery-info__recipient-subdistric__dropdown"]';
    this.catalog_buyer_delivery_info_search_subdistric_field = '[data-testid="catalog-buyer-delivery-info__recipient-subdistric__search__field"]';
    this.catalog_buyer_delivery_info_search_subdistric_list_result_text = '[data-testid="catalog-buyer-delivery-info__recipient-subdistric__result__text"]';
    this.catalog_buyer_delivery_info_recipient_zipcode_dropdown = '[data-testid="catalog-buyer-delivery-info__recipient-zipcode__dropdown"]';
    this.catalog_buyer_delivery_info_search_zipcode_field = '[data-testid="catalog-buyer-delivery-info__recipient-zipcode__search__field"]';
    this.catalog_buyer_delivery_info_search_zipcode_list_result_text = '[data-testid="catalog-buyer-delivery-info__recipient-zipcode__result__text"]';
    // order details info
    this.catalog_buyer_delivery_info_order_details_section_title = '[data-testid="catalog-buyer-delivery-info__order-details__section-title"]';
    this.catalog_buyer_delivery_info_list_product_name_text = '[data-testid="catalog-buyer-delivery-info__products-name__text"]';
    this.catalog_buyer_delivery_info_list_product_price_text = '[data-testid="catalog-buyer-delivery-info__products-price__text"]';
    this.catalog_buyer_delivery_info_list_product_quantity_text = '[data-testid="catalog-buyer-delivery-info__products-quantity__text"]';
    this.catalog_buyer_delivery_info_list_product_subtotal_text = '[data-testid="catalog-buyer-delivery-info__products-subtotal__text"]';
    this.catalog_buyer_delivery_info_see_more_products_link = '[data-testid="catalog-buyer-delivery-info__see-more-products__text-link"]';
    this.catalog_buyer_delivery_info_order_subtotal_text = '[data-testid="catalog-buyer-delivery-info__order-subtotal__text"]';
    this.catalog_buyer_delivery_info_order_shipping_fee_text = '[data-testid="catalog-buyer-delivery-info__order-shipping-fee__text]';
    this.catalog_buyer_delivery_info_order_discount_text = '[data-testid="catalog-buyer-delivery-info__order-discount__text]';
    this.catalog_buyer_delivery_info_order_service_fee_text = '[data-testid="catalog-buyer-delivery-info__order-service-fee__text]';
    this.catalog_buyer_delivery_info_order_total_payment_text = '[data-testid="catalog-buyer-delivery-info__order-total-payment__text"]';
    // button
    this.catalog_buyer_delivery_info_powered_by_melaka_text_image = '[data-testid="catalog-buyer-delivery-info__powered-by-melaka"]';
    this.catalog_buyer_delivery_info_continue_button = '[data-testid="catalog-buyer-delivery-info__continue__button"]';
}
}

module.exports = {MelakaCatalogBuyerDeliveryInfoPage};