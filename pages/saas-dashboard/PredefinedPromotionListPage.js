const { expect } = require("@playwright/test");
const dateFormater = require('../../helper/dateFormater');

class PredefinedPromotionListPage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Predefined Promotion list
    this.predefined_promotion_list_title_page = '[data-testid="melaka-promo__text__page-title"]';
    this.predefined_promotion_list_create_promo_button = '[data-testid="store-promo-page__button__create-promo"]';
    this.predefined_promotion_list_promotion_name = '[data-testid="melaka-promo-table__text__title"]';
    this.predefined_promotion_list_promotion_created_date_label = '[data-testid="melaka-promo-table__text__created-date-label"]';
    this.predefined_promotion_list_promotion_created_date_value = '[data-testid="melaka-promo-table__text__created-date"]';
    this.predefined_promotion_list_promotion_location = '[data-testid="melaka-promo-table__text__available-channel"]';
    this.predefined_promotion_list_promotion_location_catalog_name = '[data-testid="melaka-promo-table__text__created-date-available-catalog"]';
    this.predefined_promotion_list_promotion_rule = '[data-testid="melaka-promo-table__text__promo-rule-type"]';
    this.predefined_promotion_list_promotion_promo_requirement = '[data-testid="melaka-promo-table__text__promo-requirement"]';
    this.predefined_promotion_list_promotion_discount_tier_type = '[data-testid="melaka-promo-table__text__tier-type"]';
    this.predefined_promotion_list_promotion_total_order_count = '[data-testid="melaka-promo-table__text__orders-count"]';
}

async clickAddNewPromotion() {
    // Click add new promotion button
    await this.page.click(this.predefined_promotion_list_create_promo_button, {timeout:20000});
}

}


module.exports = { PredefinedPromotionListPage };
