const { expect } = require("@playwright/test");

class MelakaCatalogPromotionBuyerCheckoutPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.promotion_melaka_catalog_buyer_checkout_header = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__header"]';
    this.promotion_melaka_catalog_buyer_checkout_recipient_name_field = '[data-testid="catalog-melaka-promotion_buyer_checkout__field__recipient-name"]';
    this.promotion_melaka_catalog_buyer_checkout_recipient_phone_number_field = '[data-testid="catalog-melaka-promotion_buyer_checkout__field__recipient-name"]';
    this.promotion_melaka_catalog_buyer_checkout_recipient_address_text_area = '[data-testid="catalog-melaka-promotion_buyer_checkout__text-area__recipient-address"]';
    this.promotion_melaka_catalog_buyer_checkout_recipient_city_dropdown = '[data-testid="catalog-melaka-promotion_buyer_checkout__dropdown__recipient-city"]';
    this.promotion_melaka_catalog_buyer_checkout_search_city_field = '[data-testid="catalog-melaka-promotion_buyer_checkout__field__search-city"]';
    this.promotion_melaka_catalog_buyer_checkout_search_city_list_result_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__search-list-city-result"]';
    this.promotion_melaka_catalog_buyer_checkout_zip_code_field = '[data-testid="catalog-melaka-promotion_buyer_checkout__field__recipient-zip-code"]';
    this.promotion_melaka_catalog_buyer_checkout_notes_field = '[data-testid="catalog-melaka-promotion_buyer_checkout__field__recipient-notes"]';
    this.promotion_melaka_catalog_buyer_checkout_list_product_name_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__list-product-name"]';
    this.promotion_melaka_catalog_buyer_checkout_list_product_price_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__list-product-price"]';
    this.promotion_melaka_catalog_buyer_checkout_list_product_quantity_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__list-product-quantity"]';
    this.promotion_melaka_catalog_buyer_checkout_list_total_product_price_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__list-total-product-price"]';
    this.promotion_melaka_catalog_buyer_checkout_subtotal_product_price_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__subtotal-product-price"]';
    this.promotion_melaka_catalog_buyer_checkout_discount_price_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__discount-price"]';
    this.promotion_melaka_catalog_buyer_checkout_total_price_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__total-price"]';
    this.promotion_melaka_catalog_buyer_checkout_tnc_checkbox = '[data-testid="catalog-melaka-promotion_buyer_checkout__checkbox__tnc"]';
    this.promotion_melaka_catalog_buyer_checkout_tnc_hyperlink = '[data-testid="catalog-melaka-promotion_buyer_checkout__hyperlink__tnc"]';
    this.promotion_melaka_catalog_buyer_checkout_total_product_order_text = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__total-product-order"]';
    this.promotion_melaka_catalog_buyer_catalog_melaka_promotion_total_price_text= '[data-testid="buyer-catalog-melaka-promotion__text__total-price"]';
    this.promotion_melaka_catalog_buyer_checkout_order_now_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__button__order-now"]';
    this.promotion_melaka_catalog_buyer_checkout_order_back_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__button__back"]';
}



}
module.exports = {MelakaCatalogPromotionBuyerCheckoutPage};
