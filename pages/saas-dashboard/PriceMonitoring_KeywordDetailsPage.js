const { expect } = require("@playwright/test");
const dateFormater = require('../../helper/dateFormater');

class PriceMonitoring_KeywordDetailsPage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    // Pantau Kata Kunci Page
    // -- page title
    this.breadcrum_price_monitoring = '[data-testid="breadcrumbs"]';
    this.price_monitoring_keyword_details_page_title = '[data-testid="price-monitoring-details__text__title"]';
    // -- period filter
    this.filter_period = '[data-testid="price-monitoring-details__icon__filter"]';
    this.filter_period_title = '[data-testid="price-monitoring-details__text__filter-title"]';
    this.filter_period_value = '[data-testid="price-monitoring-details__text__filter-value"]';
    // -- period filter popup
    this.filter_popup_title = 'text="Filter Periode Terpilih"';
    this.filter_popup_subtitle = 'text="Tentukan periode tanggal"';
    this.filter_popup_start_date = 'text="Pilih tanggal mulai"';
    this.filter_popup_end_date = 'text="Pilih tanggal selesai"';
    this.filter_popup_button_terapkan = 'button:has-text("Terapkan")';
    // marketplace filter
    this.shopee_checkbox = '#Shopee-checkbox';
    this.tokopedia_checkbox = '#Tokopedia-checkbox';
    this.shopee_checkbox_label = '[for="Shopee-checkbox"] span';
    this.tokopedia_checkbox_label = '[for="Tokopedia-checkbox"] span';
    // -- keyword information
    this.keyword_title = '[data-testid="price-monitoring-details__text__keyword_label"]';
    this.keyword_value = '[data-testid="price-monitoring-details__text__keyword_value"]';
    this.keyword_monitoring_latest_update = '[data-testid="price-monitoring-details__text__latest-updates"]';
    this.keywords_rules_price_title = '[data-testid="price-monitoring-details__text__price-rules__label"]';
    this.keywords_rules_price_value = '[data-testid="price-monitoring-details__text__price-rules__value"]';
    this.keywords_rules_discount_title = '[data-testid="price-monitoring-details__text__discount-rules__label"]';
    this.keywords_rules_discount_value = '[data-testid="price-monitoring-details__text__discount-rules__value"]';
    // -- graphics
    this.graph_price_axis_title = '[data-testid="price-monitoring-details__text__left-y-axis-title"]';
    this.graph_discount_axis_title = '[data-testid="price-monitoring-details__text__right-y-axis-title"]';
    this.graph_chart = '[data-testid="price-monitoring-details__graph-chart"]';
    this.graph_x_axis = 'g.apexcharts-xaxis tspan'
    this.graph_avg_price_legend = '[data-testid="price-monitoring-details__text__avg_price_legend"]';
    this.graph_avg_discount_legend = '[data-testid="price-monitoring-details__text__avg_discount_legend"]';
    // -- monitoring data calculation
    this.volume_sales_estimation_title = '[data-testid="price-monitoring-details__text__vol-sales__label"]';
    this.volume_sales_estimation_value = '[data-testid="price-monitoring-details__text__vol-sales__value"]';
    this.sold_goods_estimation_title = '[data-testid="price-monitoring-details__text__sold-goods__label"]';
    this.sold_goods_estimation_value = '[data-testid="price-monitoring-details__text__sold-goods__value"]';
    this.avg_prices_title = '[data-testid="price-monitoring-details__text__avg_prices__label"]';
    this.avg_prices_value = '[data-testid="price-monitoring-details__text__avg_prices__value"]';
    this.avg_discount_title = '[data-testid="price-monitoring-details__text__avg_discount__label"]';
    this.avg_discount_value = '[data-testid="price-monitoring-details__text__avg_discount__value"]';
    // -- alerted product section
    this.alerted_product_section_icon= '[data-testid="price-monitoring-details__icon__alerted-product-section"]';
    this.alerted_product_section_title= '[data-testid="price-monitoring-details__text__alerted-product-section"]';
    // -- alerted products (using index)
    this.alerted_product_name = '[data-testid="price-monitoring-alert-product__product-name"]';
    this.alerted_product_link = '[data-testid="price-monitoring-alert-product__button__visit-product"]'
    this.detail_alerted_shopee_icon = '[data-testid="price-monitoring-alert-product__product-channel-shopee"]';
    this.detail_alerted_tokopedia_icon = '[data-testid="price-monitoring-alert-product__product-channel-tokopedia"]';
    this.alerted_product_price_title = '[data-testid="price-monitoring-alert-product__sales-price__label"]';
    this.alerted_product_price_value = '[data-testid="price-monitoring-alert-product__sales-price__value"]';
    this.alerted_product_discount_title = '[data-testid="price-monitoring-alert-product__discount-percentage__label"]';
    this.alerted_product_discount_value = '[data-testid="price-monitoring-alert-product__discount-percentage__value"]';
    this.alerted_product_latest_updates = '[data-testid="price-monitoring-alert-product__created-at"]';
    this.exclude_alerted_product = '[data-testid="price-monitoring-alert-product__button__ignore-product"]';
    this.visit_channel_alerted_product = '[data-testid="price-monitoring-alert-product__button__visit-store"]';
    // -- pagination
    this.next_page = '[data-testid="price-monitoring-details__next-page"]';
    this.prev_page = '[data-testid="price-monitoring-details__prev-page"]';
    // price monitoring improvement
}

async validateKeywordDetailsPageDefault(){
    // top of page
    // -- page title
    await this.page.waitForSelector(this.price_monitoring_keyword_details_page_title);
    await expect(this.page.locator(this.breadcrum_price_monitoring).nth(0)).toHaveText('Pantau Kata Kunci');
    await expect(this.page.locator(this.breadcrum_price_monitoring).nth(1)).toHaveText('Detail Keyword');
    await expect(this.page.locator(this.price_monitoring_keyword_details_page_title)).toHaveText('Detail Keyword');
    await expect(this.page.locator(this.filter_period)).toBeVisible();
    await expect(this.page.locator(this.filter_period_title)).toHaveText('Periode tanggal:');
    await expect(this.page.locator(this.filter_period_value)).toBeVisible();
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
    // -- graphics
    await expect(this.page.locator(this.graph_price_axis_title)).toHaveText('Harga');
    await expect(this.page.locator(this.graph_discount_axis_title)).toHaveText('Diskon');
    await expect(this.page.locator(this.graph_chart)).toBeVisible();
    await expect(this.page.locator(this.graph_avg_price_legend+' div')).toHaveAttribute('class',/bg-green-G700/);
    await expect(this.page.locator(this.graph_avg_discount_legend+' div')).toHaveAttribute('class',/bg-purple-P700/);
    await expect(this.page.locator(this.graph_avg_price_legend+' span')).toHaveText('Rata-rata Harga Jual');
    await expect(this.page.locator(this.graph_avg_discount_legend+' span')).toHaveText('Rata-rata Diskon');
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
    // Find Index -> This index assignment only used for user dummy
    let index = data.channel === 'tokopedia' ? 0 : 1
    const xpath_shopee = `//div[@class="grid gap-2"][${index+1}]//span[@data-testid="price-monitoring-alert-product__product-name"]/preceding::div[@data-testid="price-monitoring-alert-product__product-channel-shopee"]`
    const xpath_tokopedia = `//div[@class="grid gap-2"][${index+1}]//span[@data-testid="price-monitoring-alert-product__product-name"]/preceding::div[@data-testid="price-monitoring-alert-product__product-channel-tokopedia"]`
    // -- alerted product section
    await this.page.waitForSelector(this.alerted_product_section_title);
    await expect(this.page.locator(this.alerted_product_section_icon)).toBeVisible();
    await expect(this.page.locator(this.alerted_product_section_title)).toHaveText('Daftar Produk Yang Melanggar');
    // -- alerted products first list
    await expect(this.page.locator(this.alerted_product_name).nth(index)).toHaveText(data.product_name);
    // if else condition
    switch (data.channel){
        case ('shopee'):
            await expect(this.page.locator(xpath_shopee)).toBeVisible();
            break;
        case ('tokopedia'):
            await expect(this.page.locator(xpath_tokopedia)).toBeVisible();
            break;
        default:
            throw Error('Please input : shopee or tokopedia');
        }
    // rules
    await expect(this.page.locator(this.alerted_product_price_title).nth(index)).toHaveText('Harga Jual');
    await expect(this.page.locator(this.alerted_product_price_value).nth(index)).toHaveText(data.product_price);
    await expect(this.page.locator(this.alerted_product_discount_title).nth(index)).toHaveText('Diskon');
    await expect(this.page.locator(this.alerted_product_discount_value).nth(index)).toHaveText(data.product_discount);
    // get latest update
    let last_updated = await this.page.locator(this.alerted_product_latest_updates).nth(index).textContent();
    last_updated = last_updated.replace('Update terakhir ', '');
    await expect(this.page.locator(this.alerted_product_latest_updates).nth(index)).toHaveText(last_updated);
    // footer button
    await expect(this.page.locator(this.exclude_alerted_product).nth(index)).toHaveText('Abaikan');
    await expect(this.page.locator(this.exclude_alerted_product).nth(index)).toBeEnabled();
    await expect(this.page.locator(this.visit_channel_alerted_product).nth(index)).toHaveText('Kunjungi Toko');
    await expect(this.page.locator(this.visit_channel_alerted_product).nth(index)).toBeEnabled();
}

async clickAlertedProductName(channel, url){
    // Find Index -> This index assignment only used for user dummy
    let index = channel === 'tokopedia' ? 0 : 1
    console.log(this.alerted_product_name + '>> nth='+index)
    await this.page.click(this.alerted_product_name + '>> nth='+index);
    // expected redirection
    const newPage = await this.page.context().waitForEvent('page');
    await expect(newPage).toHaveURL(url);
}

async clickKunjungiToko(channel, url){
    // Find Index -> This index assignment only used for user dummy
    let index = channel === 'tokopedia' ? 0 : 1
    await this.page.click(this.visit_channel_alerted_product + '>> nth='+index);
    // expected redirection
    const newPage = await this.page.context().waitForEvent('page');
    await expect(newPage).toHaveURL(url);
}

async filterPeriod(start_date, end_date, range){
    await this.page.click(this.filter_period);
    await this.page.waitForSelector(this.filter_popup_title);
    await this.page.fill(this.filter_popup_start_date, start_date);
    await this.page.fill(this.filter_popup_end_date, end_date);
    await this.page.locator(this.filter_popup_button_terapkan).click();
    await this.page.waitForSelector(this.filter_period);
    await expect(this.page.locator(this.filter_period_value)).toHaveText(range)
}

async validateCheckboxNotChecked(checkbox){
    let isSelected = false;
    switch (checkbox.toLowerCase()) {
        case 'shopee':
            isSelected = await this.page.locator(this.shopee_checkbox).isChecked();
            if (isSelected) {
                await this.page.locator(this.shopee_checkbox).uncheck();
            }
            break;
        case 'tokopedia':
            isSelected = await this.page.locator(this.tokopedia_checkbox).isChecked();
            if (isSelected) {
                await this.page.locator(this.tokopedia_checkbox).uncheck();
            }
            break;
    }
}

async filterByMarketplace(marketplace){
    // uncheck all for precondition
    await this.validateCheckboxNotChecked('shopee');
    await this.validateCheckboxNotChecked('tokopedia');
    switch (marketplace.toLowerCase()) {
        case 'shopee & tokopedia':
            await this.page.click(this.shopee_checkbox);
            await this.page.click(this.tokopedia_checkbox);
            await this.page.waitForTimeout(5000);
            break;
        case 'shopee':
            await this.page.click(this.shopee_checkbox);
            await this.page.waitForTimeout(5000);
            break;
        case 'tokopedia':
            await this.page.click(this.tokopedia_checkbox);
            await this.page.waitForTimeout(5000);
            break;
        case ('no marketplace'):
            console.log('already unchecked all');
            break;
    }
}

async validateAllAlertedProductFilteredByMarketplace(channel){
    const xpath_shopee = `//div[@class="grid gap-2"][1]//span[@data-testid="price-monitoring-alert-product__product-name"]/preceding::div[@data-testid="price-monitoring-alert-product__product-channel-shopee"]`
    const xpath_tokopedia = `//div[@class="grid gap-2"][1]//span[@data-testid="price-monitoring-alert-product__product-name"]/preceding::div[@data-testid="price-monitoring-alert-product__product-channel-tokopedia"]`
    switch (channel){
        case ('shopee & tokopedia'):
            await expect(this.page.locator(xpath_shopee)).toBeVisible();
            await expect(this.page.locator(xpath_tokopedia)).toBeVisible();
            break;
        case ('shopee'):
            await expect(this.page.locator(xpath_shopee)).toBeVisible();
            await expect(this.page.locator(xpath_tokopedia)).not.toBeVisible();
            break;
        case ('tokopedia'):
            await expect(this.page.locator(xpath_tokopedia)).toBeVisible();
            await expect(this.page.locator(xpath_shopee)).not.toBeVisible();
            break;
        case ('no marketplace'):
            await expect(this.page.locator(xpath_shopee)).not.toBeVisible();
            await expect(this.page.locator(xpath_tokopedia)).not.toBeVisible();
            break;
        default:
            throw Error('Wrong input');
        }
}

async validateActiveMarketplace(channel){
    await this.page.click(this.filter_period);
}

async validateGraphDateRange(value){
    let total_range = await this.page.locator(this.graph_x_axis).count();
    for (let i = 0; i < total_range; i++)  {
        await expect(this.page.locator(this.graph_x_axis).nth(i)).toHaveText(value[i]);
    }
}

async excludeAlertedProduct(){
    await this.page.click(this.exclude_alerted_product);
    // TO DO expected product excluded
}
}

module.exports = { PriceMonitoring_KeywordDetailsPage };