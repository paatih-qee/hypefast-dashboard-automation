const { expect } = require("@playwright/test");
const dateFormater = require('../../helper/dateFormater');

class PriceMonitoring_KeywordDetailsPage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    // Pantau Harga Page
    // -- page title
    this.breadcrum_price_monitoring = '[data-testid="price-monitoring__text__breadcrumb"]';
    this.price_monitoring_keyword_details_page_title = '[data-testid="price-monitoring-details__text__title"]';
    // -- period filter
    this.filter_period = '[data-testid="price-monitoring-details__icon__filter"]';
    this.filter_period_title = '[data-testid="price-monitoring-details__text__filter-title"]';
    this.filter_period_value = '[data-testid="price-monitoring-details__text__filter-value"]';
    // -- keyword information
    this.keyword_title = '[data-testid="price-monitoring-details__text__keyword-title"]';
    this.keyword_value = '[data-testid="price-monitoring-details__text__keyword-value"]';
    this.keyword_monitoring_latest_update = '[data-testid="price-monitoring-details__text__latest-updates"]';
    this.keywords_rules_price_title = '[data-testid="price-monitoring-details__text__price-rules-title"]';
    this.keywords_rules_price_value = '[data-testid="price-monitoring-details__text__price-rules-values"]';
    this.keywords_rules_discount_title = '[data-testid="price-monitoring-details__text__discount-rules-title"]';
    this.keywords_rules_discount_value = '[data-testid="price-monitoring-details__text__discount-rules-values"]';
    // -- graphics
    this.graph_price_axis_title = '[data-testid="price-monitoring-details__text__graph_price_title"]';
    this.graph_discount_axis_title = '[data-testid="price-monitoring-details__text__graph_discount_title"]';
    this.graph_chart = '[data-testid="price-monitoring-details__graph-chart"]';
    this.graph_avg_price_legend = '[data-testid="price-monitoring-details__text__avg_price_legend"]';
    this.graph_avg_discount_legend = '[data-testid="price-monitoring-details__text__avg_discount_legend"]';
    // -- monitoring data calculation
    this.volume_sales_estimation_title = '[data-testid="price-monitoring-details__text__vol-sales-title"]';
    this.volume_sales_estimation_value = '[data-testid="price-monitoring-details__text__vol-sales-values"]';
    this.sold_goods_estimation_title = '[data-testid="price-monitoring-details__text__sold-goods-title"]';
    this.sold_goods_estimation_value = '[data-testid="price-monitoring-details__text__sold-goods-values"]';
    this.avg_prices_title = '[data-testid="price-monitoring-details__text__sold-goods-title"]';
    this.avg_prices_value = '[data-testid="price-monitoring-details__text__sold-goods-values"]';
    this.avg_discount_title = '[data-testid="price-monitoring-details__text__sold-goods-title"]';
    this.avg_discount_value = '[data-testid="price-monitoring-details__text__sold-goods-values"]';
    // -- alerted product section
    this.alerted_product_section_icon= '[data-testid="price-monitoring-details__icon__alerted-product-section"]';
    this.alerted_product_section_title= '[data-testid="price-monitoring-details__text__alerted-product-section"]';
    // -- alerted products (using index)
    this.alerted_product_text_link = '[data-testid="price-monitoring-details__link__alerted_product"]';
    this.detail_alerted_product_icon = '[data-testid="price-monitoring-details__icon__details-alerted_product"]';
    this.alerted_product_price_title = '[data-testid="price-monitoring-details__text__products-price-title"]';
    this.alerted_product_price_value = '[data-testid="price-monitoring-details__text__products-price-values"]';
    this.alerted_product_discount_title = '[data-testid="price-monitoring-details__text__product-discount-title"]';
    this.alerted_product_discount_value = '[data-testid="price-monitoring-details__text__product-discount-values"]';
    this.alerted_product_latest_updates = '[data-testid="price-monitoring-details__text__latest-updates"]';
    this.exclude_alerted_product = '[data-testid="price-monitoring-details__text__product-discount-values"]';
    this.visit_channel_alerted_product = '[data-testid="price-monitoring-details__text__latest-updates"]';
    // -- pagination
    this.next_page = '[data-testid="price-monitoring-details__next-page"]';
    this.prev_page = '[data-testid="price-monitoring-details__prev-page"]';
}
}

module.exports = { PriceMonitoring_KeywordDetailsPage };