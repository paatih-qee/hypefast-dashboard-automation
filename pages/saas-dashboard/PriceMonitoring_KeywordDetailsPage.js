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
    this.detail_alerted_shopee_icon = '[data-testid="price-monitoring-details__icon__channel-alerted_product"]';
    this.detail_alerted_tokopedia_icon = '[data-testid="price-monitoring-details__icon__channel-alerted_product"]';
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

async validateKeywordDetailsPageDefault(){
    // top of page
    // -- page title
    await this.page.waitForSelector(this.price_monitoring_add_keyword_page_title);
    await expect(this.page.locator(this.breadcrum_price_monitoring).nth(0)).toHaveText('Pantau Harga');
    await expect(this.page.locator(this.breadcrum_price_monitoring).nth(1)).toHaveText('Detail Keyword');
    await expect(this.page.locator(this.price_monitoring_keyword_details_page_title)).toHaveText('Detail Keyword');
    await expect(this.page.locator(this.filter_period)).toBeVisible();
    await expect(this.page.locator(this.filter_period_title)).toHaveText();
    await expect(this.page.locator(this.filter_period_value)).toBeVisible(); // will convert to default later
}

async validateKeywordDetailsInformation(data){
     // -- keyword information
    await this.page.waitForSelector(this.keyword_title);
    await expect(this.page.locator(this.keyword_title)).toHaveText('Keyword:');
    await expect(this.page.locator(this.keyword_value)).toHaveText(data.keyword);
    // get latest update
    let last_updated = await this.page.locator(this.keyword_monitoring_latest_update).nth(0).textContent();
    last_updated = last_updated.replace('Update terakhir ', '');
    await expect(this.page.locator(this.keyword_monitoring_latest_update).nth(0)).toHaveText('Update terakhir '+last_updated);
    // rules information
    await expect(this.page.locator(this.keywords_rules_price_title)).toHaveText('Aturan Harga');
    await expect(this.page.locator(this.keywords_rules_price_value)).toHaveText(data.price_rules);
    await expect(this.page.locator(this.keywords_rules_discount_title)).toHaveText('Aturan Diskon');
    await expect(this.page.locator(this.keywords_rules_discount_value)).toHaveText(data.discount_rules);
}

async validateKeywordDetailsGraph(){
    // TO DO
}

async validateKeywordDetailsSummaryCalculation(data){
    // -- monitoring data calculation
    await expect(this.page.locator(this.volume_sales_estimation_title)).toHaveText('Estimasi Volume Penjualan');
    await expect(this.page.locator(this.volume_sales_estimation_value)).toHaveText(data.sales_estimation);
    await expect(this.page.locator(this.sold_goods_estimation_title)).toHaveText('Estimasi Barang Terjual');
    await expect(this.page.locator( this.sold_goods_estimation_value)).toHaveText(data.sold_goods);
    await expect(this.page.locator(this.avg_prices_title)).toHaveText('Rata-rata Harga Jual');
    await expect(this.page.locator(this.avg_prices_value)).toHaveText(data.avg_prices);
    await expect(this.page.locator(this.avg_discount_title)).toHaveText('Rata-rata Diskon');
    await expect(this.page.locator(this.avg_discount_value)).toHaveText(data.avg_discount);
}

async validateAlertedProduct(data){
    // -- search product index
    let index = '' // TODO
    // -- alerted product section
    await expect(this.page.locator(this.alerted_product_section_icon).nth(index)).toBeVisible();
    await expect(this.page.locator(this.alerted_product_section_title).nth(index)).toHaveText('Daftar Produk Yang Melanggar');
    // -- alerted products (using index)
    await expect(this.page.locator(this.alerted_product_text_link).nth(index)).toHaveText(data.product_name);
    // if else condition
    switch (data.channel){
        case ('shopee'):
            await expect(this.page.locator(this.detail_alerted_shopee_icon)).toBeVisible();
            await expect(this.page.locator(this.detail_alerted_tokopedia_icon)).not.toBeVisible();
            break;
        case ('tokopedia'):
            await expect(this.page.locator(this.detail_alerted_tokopedia_icon)).toBeVisible();
            await expect(this.page.locator(this.detail_alerted_shopee_icon)).not.toBeVisible();
            break;
        }
    // rules
    await expect(this.page.locator(this.alerted_product_price_title).nth(index)).toHaveText('Harga jual');
    await expect(this.page.locator(this.alerted_product_price_value).nth(index)).toHaveText();
    await expect(this.page.locator(this.alerted_product_discount_title).nth(index)).toHaveText('Diskon');
    await expect(this.page.locator(this.alerted_product_discount_value).nth(index)).toHaveText();
    // get latest update
    let last_updated = await this.page.locator(this.alerted_product_latest_updates).nth(index).textContent();
    last_updated = last_updated.replace('Update terakhir ', '');
    await expect(this.page.locator(this.alerted_product_latest_updates).nth(index)).toHaveText('Update terakhir '+last_updated);
    // footer button
    await expect(this.page.locator(this.exclude_alerted_product).nth(index)).toHaveText('Abaikan');
    await expect(this.page.locator(this.exclude_alerted_product).nth(index)).toBeClickable();
    await expect(this.page.locator(this.visit_channel_alerted_product).nth(index)).toHaveText('Kunjungi Toko');
    await expect(this.page.locator(this.visit_channel_alerted_product).nth(index)).toBeClickable();
}

async clickAlertedProductName(){
    await this.page.click(this.alerted_product_text_link);
    // TO DO expected redirection
}

async clickKunjungiToko(){
    await this.page.click(this.visit_channel_alerted_product);
    // TO DO expected redirection
}

async excludeAlertedProduct(){
    await this.page.click(this.exclude_alerted_product);
    // TO DO expected product excluded
}
}

module.exports = { PriceMonitoring_KeywordDetailsPage };