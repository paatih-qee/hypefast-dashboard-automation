const { expect } = require("@playwright/test");

class CustomerAnalysisPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
    // no data
    this.no_data_image = '[data-testid="segmentations__no-data__image"]';
    this.no_data_text = '[data-testid="segmentations__no-data__text"]';
    this.import_order_data_button = '[data-testid="segmentations__no-data__import__button"]';
    this.tambah_toko_online_button = '[data-testid="segmentations__button__add-marketplace-connection"]';
    // notification bar
    this.notification_seller_academy_text = '[data-testid="segmentations__text__notification-message"]';
    this.notification_seller_academy_text_link = '[data-testid="segmentations__text-link__to-seller-academy"]';
    // segmentation section
    this.segmentation_section_title = '[data-testid="segmentations__title"]';
    // segmentation card BRAVE
    // -- header
    this.brave_segmentation_icon = '[data-testid="segmentations__highest_paying_customers__icon"]';
    this.brave_segmentation_name = '[data-testid="segmentations__highest_paying_customers__name"]';
    this.brave_segmentation_percentage_bar = '[data-testid="segmentations__highest_paying_customers__percentage-bar"]';
    this.brave_segmentation_percentage_value = '[data-testid="segmentations__highest_paying_customers__percentage-value"]';
    // -- content
    this.brave_segmentation_content_total_customer_label = '[data-testid="segmentations__highest_paying_customers__total-customer__label"]';
    this.brave_segmentation_content_total_customer_value = '[data-testid="segmentations__highest_paying_customers__total-customer__value"]';
    this.brave_segmentation_content_avg_trx_label = '[data-testid="segmentations__highest_paying_customers__avg-transaction__label"]';
    this.brave_segmentation_content_avg_trx_value = '[data-testid="segmentations__highest_paying_customers__avg-transaction__value"]';
    this.brave_segmentation_content_avg_spending_label = '[data-testid="segmentations__highest_paying_customers__avg-spending__label"]';
    this.brave_segmentation_content_avg_spending_value = '[data-testid="segmentations__highest_paying_customers__avg-spending__value"]';
    // -- tips box
    this.brave_segmentation_tips = '[data-testid="segmentations__highest_paying_customers__tips"]';
    this.brave_segmentation_tips_icon = '[data-testid="segmentations__highest_paying_customers__tips__icon"]';
    this.brave_segmentation_tips_title = '[data-testid="segmentations__highest_paying_customers__tips__title"]';
    this.brave_segmentation_tips_content = '[data-testid="segmentations__highest_paying_customers__tips__content"]';
    // link
    this.brave_segmentation_create_promotion_link = '[data-testid="segmentations__highest_paying_customers__create-promotion-link"]';
    // segmentation card LOYAL
    // -- header
    this.loyal_segmentation_icon = '[data-testid="segmentations__loyal_customers__icon"]';
    this.loyal_segmentation_name = '[data-testid="segmentations__loyal_customers__name"]';
    this.loyal_segmentation_percentage_bar = '[data-testid="segmentations__loyal_customers__percentage-bar"]';
    this.loyal_segmentation_percentage_value = '[data-testid="segmentations__loyal_customers__percentage-value"]';
    // -- content
    this.loyal_segmentation_content_total_customer_label = '[data-testid="segmentations__loyal_customers__total-customer__label"]';
    this.loyal_segmentation_content_total_customer_value = '[data-testid="segmentations__loyal_customers__total-customer__value"]';
    this.loyal_segmentation_content_avg_trx_label = '[data-testid="segmentations__loyal_customers__avg-transaction__label"]';
    this.loyal_segmentation_content_avg_trx_value = '[data-testid="segmentations__loyal_customers__avg-transaction__value"]';
    this.loyal_segmentation_content_avg_spending_label = '[data-testid="segmentations__loyal_customers__avg-spending__label"]';
    this.loyal_segmentation_content_avg_spending_value = '[data-testid="segmentations__loyal_customers__avg-spending__value"]';
    // -- tips box
    this.loyal_segmentation_tips = '[data-testid="segmentations__loyal_customers__tips"]';
    this.loyal_segmentation_tips_icon = '[data-testid="segmentations__loyal_customers__tips__icon"]';
    this.loyal_segmentation_tips_title = '[data-testid="segmentations__loyal_customers__tips__title"]';
    this.loyal_segmentation_tips_content = '[data-testid="segmentations__loyal_customers__tips__content"]';
    // link
    this.loyal_segmentation_create_promotion_link = '[data-testid="segmentations__loyal_customers__create-promotion-link"]';
    // segmentation card STALE
    // -- header
    this.stale_segmentation_icon = '[data-testid="segmentations__great_past_customers__icon"]';
    this.stale_segmentation_name = '[data-testid="segmentations__great_past_customers__name"]';
    this.stale_segmentation_percentage_bar = '[data-testid="segmentations__great_past_customers__percentage-bar"]';
    this.stale_segmentation_percentage_value = '[data-testid="segmentations__great_past_customers__percentage-value"]';
    // -- content
    this.stale_segmentation_content_total_customer_label = '[data-testid="segmentations__great_past_customers__total-customer__label"]';
    this.stale_segmentation_content_total_customer_value = '[data-testid="segmentations__great_past_customers__total-customer__value"]';
    this.stale_segmentation_content_avg_trx_label = '[data-testid="segmentations__great_past_customers__avg-transaction__label"]';
    this.stale_segmentation_content_avg_trx_value = '[data-testid="segmentations__great_past_customers__avg-transaction__value"]';
    this.stale_segmentation_content_avg_spending_label = '[data-testid="segmentations__great_past_customers__avg-spending__label"]';
    this.stale_segmentation_content_avg_spending_value = '[data-testid="segmentations__great_past_customers__avg-spending__value"]';
    // -- tips box
    this.stale_segmentation_tips = '[data-testid="segmentations__great_past_customers__tips"]';
    this.stale_segmentation_tips_icon = '[data-testid="segmentations__great_past_customers__tips__icon"]';
    this.stale_segmentation_tips_title = '[data-testid="segmentations__great_past_customers__tips__title"]';
    this.stale_segmentation_tips_content = '[data-testid="segmentations__great_past_customers__tips__content"]';
    // link
    this.stale_segmentation_create_promotion_link = '[data-testid="segmentations__great_past_customers__create-promotion-link"]';
    // segmentation card NEW
    // -- header
    this.new_segmentation_icon = '[data-testid="segmentations__new_customers__icon"]';
    this.new_segmentation_name = '[data-testid="segmentations__new_customers__name"]';
    this.new_segmentation_percentage_bar = '[data-testid="segmentations__new_customers__percentage-bar"]';
    this.new_segmentation_percentage_value = '[data-testid="segmentations__new_customers__percentage-value"]';
    // -- content
    this.new_segmentation_content_total_customer_label = '[data-testid="segmentations__new_customers__total-customer__label"]';
    this.new_segmentation_content_total_customer_value = '[data-testid="segmentations__new_customers__total-customer__value"]';
    this.new_segmentation_content_avg_trx_label = '[data-testid="segmentations__new_customers__avg-transaction__label"]';
    this.new_segmentation_content_avg_trx_value = '[data-testid="segmentations__new_customers__avg-transaction__value"]';
    this.new_segmentation_content_avg_spending_label = '[data-testid="segmentations__new_customers__avg-spending__label"]';
    this.new_segmentation_content_avg_spending_value = '[data-testid="segmentations__new_customers__avg-spending__value"]';
    // -- tips box
    this.new_segmentation_tips = '[data-testid="segmentations__new_customers__tips"]';
    this.new_segmentation_tips_icon = '[data-testid="segmentations__new_customers__tips__icon"]';
    this.new_segmentation_tips_title = '[data-testid="segmentations__new_customers__tips__title"]';
    this.new_segmentation_tips_content = '[data-testid="segmentations__new_customers__tips__content"]';
    // link
    this.new_segmentation_create_promotion_link = '[data-testid="segmentations__new_customers__create-promotion-link"]';
    // segmentation card ROUTINE
    // -- header
    this.routine_segmentation_icon = '[data-testid="segmentations__routine_customers__icon"]';
    this.routine_segmentation_name = '[data-testid="segmentations__routine_customers__name"]';
    this.routine_segmentation_percentage_bar = '[data-testid="segmentations__routine_customers__percentage-bar"]';
    this.routine_segmentation_percentage_value = '[data-testid="segmentations__routine_customers__percentage-value"]';
    // -- content
    this.routine_segmentation_content_total_customer_label = '[data-testid="segmentations__routine_customers__total-customer__label"]';
    this.routine_segmentation_content_total_customer_value = '[data-testid="segmentations__routine_customers__total-customer__value"]';
    this.routine_segmentation_content_avg_trx_label = '[data-testid="segmentations__routine_customers__avg-transaction__label"]';
    this.routine_segmentation_content_avg_trx_value = '[data-testid="segmentations__routine_customers__avg-transaction__value"]';
    this.routine_segmentation_content_avg_spending_label = '[data-testid="segmentations__routine_customers__avg-spending__label"]';
    this.routine_segmentation_content_avg_spending_value = '[data-testid="segmentations__routine_customers__avg-spending__value"]';
    // -- tips box
    this.routine_segmentation_tips = '[data-testid="segmentations__routine_customers__tips"]';
    this.routine_segmentation_tips_icon = '[data-testid="segmentations__routine_customers__tips__icon"]';
    this.routine_segmentation_tips_title = '[data-testid="segmentations__routine_customers__tips__title"]';
    this.routine_segmentation_tips_content = '[data-testid="segmentations__routine_customers__tips__content"]';
    // link
    this.routine_segmentation_create_promotion_link = '[data-testid="segmentations__routine_customers__create-promotion-link"]';
    // segmentation card BEST
    // -- header
    this.best_segmentation_icon = '[data-testid="segmentations__best_customers__icon"]';
    this.best_segmentation_name = '[data-testid="segmentations__best_customers__name"]';
    this.best_segmentation_percentage_bar = '[data-testid="segmentations__best_customers__percentage-bar"]';
    this.best_segmentation_percentage_value = '[data-testid="segmentations__best_customers__percentage-value"]';
    // -- content
    this.best_segmentation_content_total_customer_label = '[data-testid="segmentations__best_customers__total-customer__label"]';
    this.best_segmentation_content_total_customer_value = '[data-testid="segmentations__best_customers__total-customer__value"]';
    this.best_segmentation_content_avg_trx_label = '[data-testid="segmentations__best_customers__avg-transaction__label"]';
    this.best_segmentation_content_avg_trx_value = '[data-testid="segmentations__best_customers__avg-transaction__value"]';
    this.best_segmentation_content_avg_spending_label = '[data-testid="segmentations__best_customers__avg-spending__label"]';
    this.best_segmentation_content_avg_spending_value = '[data-testid="segmentations__best_customers__avg-spending__value"]';
    // -- tips box
    this.best_segmentation_tips = '[data-testid="segmentations__best_customers__tips"]';
    this.best_segmentation_tips_icon = '[data-testid="segmentations__best_customers__tips__icon"]';
    this.best_segmentation_tips_title = '[data-testid="segmentations__best_customers__tips__title"]';
    this.best_segmentation_tips_content = '[data-testid="segmentations__best_customers__tips__content"]';
    // link
    this.best_segmentation_create_promotion_link = '[data-testid="segmentations__best_customers__create-promotion-link"]';
    //  segmentation footer
    this.segmentation_latest_updates = '[data-testid="segmentations__latest_updates"]';
}
}

module.exports = {CustomerAnalysisPage};