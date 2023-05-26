const { expect } = require("@playwright/test");
const dateFormater = require('./../../helper/dateFormater');

class PriceMonitoringPage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    // Pantau Harga Page
    // -- page title
    this.breadcrum_price_monitoring = '[data-testid="price-monitoring__text__breadcrumb"]';
    this.price_monitoring_page_title = '[data-testid="price-monitoring__text__title"]';
    this.price_monitoring_description = '[data-testid="price-monitoring__text__subtitle"]';
    // -- add keyword button
    this.add_keyword_button = '[data-testid="price-monitoring__button-add-keyword"]';
    // -- keyword list section
    this.keyword_list_icon= '[data-testid="price-monitoring__icon__keyword-list"]';
    this.keyword_list_title= '[data-testid="price-monitoring__text__keyword-list-title"]';
    // -- keyword list no keyword
    this.no_keyword_list_image= '[data-testid="price-monitoring-keyword__no-data-image"]';
    this.no_keyword_list_info= '[data-testid="price-monitoring-keyword__no-data-description"]';
    // -- keyword list subscribtion plan notification bar
    this.subscribtion_notif_bar_user_type = '[data-testid="price-monitoring-subscription__tier"]';
    this.subscribtion_notif_bar_keyword_quota = '[data-testid="price-monitoring-subscription__keyword-limit"]';
    this.subscribtion_notif_bar_contact_admin = '[data-testid="price-monitoring-subscription__cta"]';
    this.subscribtion_notif_bar_expiry_date = '[data-testid="price-monitoring-subscription__expiry-date"]';
    // -- keyword list search bar
    this.search_field = '[data-testid="price-monitoring__field__search"]';
    // -- keywords list result section (using index)
    this.keywords_text_link = '[data-testid="price-monitoring-keyword__name"]';
    this.see_detail_keywords_link = '[data-testid="price-monitoring-keyword__button__see-detail"]';
    this.keywords_rules_price_title = '[data-testid="price-monitoring__text__price-rules-title"]';
    this.keywords_rules_price_value = '[data-testid="price-monitoring-keyword__price"]';
    this.keywords_rules_discount_title = '[data-testid="price-monitoring__text__discount-rules-title"]';
    this.keywords_rules_discount_value = '[data-testid="price-monitoring-keyword__discount"]';
    this.keywords_rules_frequency_title = '[data-testid="price-monitoring__text__freq-rules-title"]';
    this.keywords_rules_frequency_value = '[data-testid="price-monitoring-keyword__frequency"]';
    this.keywords_rules_channel_title = '[data-testid="price-monitoring__text__channel-rules-title"]';
    this.keywords_rules_channel_icon_shopee_value = '[data-testid="price-monitoring-keyword__channel-shopee"]';
    this.keywords_rules_channel_icon_tokopedia_value = '[data-testid="price-monitoring-keyword__channel-tokopedia"]';
    this.keywords_status = '[data-testid="price-monitoring__text__monitoring-status"]';
    this.keywords_latest_updates = '[data-testid="price-monitoring-keyword__last-update"]';
    this.keywords_expired = '[data-testid="price-monitoring-keyword__keyword-expired"]';
    this.delete_keywords_button = '[data-testid="price-monitoring-keyword__button__delete"]';
    // -- keywords list result section (using index) when no result
    this.keywords_no_result_info = '[data-testid="price-monitoring-keyword__keyword-no-data"]';
}
}

module.exports = { PriceMonitoringPage };