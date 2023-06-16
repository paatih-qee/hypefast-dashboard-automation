const { expect } = require("@playwright/test");

class MelakaCatalogPromotionBuyerPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.promotion_melaka_catalog_buyer_discount_info_text= '[data-testid="buyer-catalog-melaka-promotion__text__discount-info"]';
    this.promotion_melaka_catalog_buyer_see_discount_button= '[data-testid="buyer-catalog-melaka-promotion__button__see-discount"]';
    this.promotion_melaka_catalog_buyer_store_name_text= '[data-testid="buyer-catalog-melaka-promotion__text__store_name"]';
    this.promotion_melaka_catalog_buyer_catalog_name_text= '[data-testid="buyer-catalog-melaka-promotion__text__catalog_name"]';
    this.promotion_melaka_catalog_buyer_counter_total_product_text= '[data-testid="buyer-catalog-melaka-promotion__text__counter-product-total"]';
    this.promotion_melaka_catalog_buyer_minimum_order_info_text= '[data-testid="buyer-catalog-melaka-promotion__text__minimum-order-info"]';
    this.promotion_melaka_catalog_buyer_list_product_name_text= '[data-testid="buyer-catalog-melaka-promotion__text__list_product-name"]';
    this.promotion_melaka_catalog_buyer_list_product_price_text= '[data-testid="buyer-catalog-melaka-promotion__text__list_product-name"]';
    this.promotion_melaka_catalog_buyer_list_empty_stock_label_text= '[data-testid="buyer-catalog-melaka-promotion__text__list_empty-stock-label"]';
    this.promotion_melaka_catalog_buyer_list_almost_out_of_stock_label_text= '[data-testid="buyer-catalog-melaka-promotion__text__list_almost-out-of-stock-label"]';
    this.promotion_melaka_catalog_buyer_list_plus_button= '[data-testid="buyer-catalog-melaka-promotion__button__list-plus"]';
    this.promotion_melaka_catalog_buyer_list_minus_button= '[data-testid="buyer-catalog-melaka-promotion__button__list-minus"]';
    this.promotion_melaka_catalog_buyer_list_total_quantity_text= '[data-testid="buyer-catalog-melaka-promotion__button__total-quantity"]';
    this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text= '[data-testid="buyer-catalog-melaka-promotion__text__list-counter-total-product-selected"]';
    this.promotion_melaka_catalog_buyer_total_price_text= '[data-testid="buyer-catalog-melaka-promotion__text__total-price"]';
    this.promotion_melaka_catalog_buyer_checkout_button= '[data-testid="buyer-catalog-melaka-promotion__button__checkout"]';
    this.promotion_melaka_catalog_buyer_strike_price_text= '[data-testid="buyer-catalog-melaka-promotion__text__strike-price"]';
    this.promotion_melaka_catalog_buyer_image= '[data-testid="buyer-catalog-melaka-promotion__image__-image-product"]';
}

}
module.exports = {MelakaCatalogPromotionBuyerPage};
