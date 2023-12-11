const { expect } = require('@playwright/test');

class ShopMonitoringDetailPage {
  constructor(page) {
    this.page = page;
    this.env = process.env.ENV;

    // Component of Shop Insight / Monitoring Details

    // 'Atur Kata Kunci' Add - Shop Detail
    const aturKataKunci_testID = 'shop-insight-detail-keyword';
    this.shop_detail_keyword_label = `[data-testid="${aturKataKunci_testID}__label"]`; //Kata Kunci
    this.shop_detail_keyword_addButton = `[data-testid="${aturKataKunci_testID}__button__add-keyword"]`;
    this.shop_detail_keyword_editButton = `[data-testid="${aturKataKunci_testID}__button__edit-keyword"]`;
    this.shop_detail_keyword_value = `[data-testid="${aturKataKunci_testID}__value__keyword"]`;

    //  // 'Atur Kata Kunci' Form - Shop Detail
    const aturKataKunciModal_testId = 'shop-insight-detail-keyword-modal';
    this.shop_detail_keyword_modal_title = `[data-testid="${aturKataKunciModal_testId}__title"]`; // Atur Kata Kunci
    this.shop_detail_keyword_modal_description = `[data-testid="${aturKataKunciModal_testId}__text__description"]`;
    this.shop_detail_keyword_modal_input = `[data-testid="${aturKataKunciModal_testId}__input__keyword"]`;
    this.shop_detail_keyword_modal_error = `[data-testid="${aturKataKunciModal_testId}__error"]`;
    this.shop_detail_keyword_simpan_button = `[data-testid="${aturKataKunciModal_testId}__button__confirm"]`;
    this.shop_detail_keyword_kembali_button = `[data-testid="${aturKataKunciModal_testId}__button__cancel"]`;
    this.shop_detail_keyword_snackBar = `[data-testid="${aturKataKunciModal_testId}__add_button"]`;

    // Sync Update Info & Button - (Dummy TestId)
    this.shop_detail_sync_latest_update = '[data-testid="shop-insight-detail-sync__latest__update"]';
    this.shop_detail_sync_button_update = '[data-testid="shop-insight-detail-sync__button__update"]';
    this.shop_detail_sync_tooltip_info = '[data-testid="shop-insight-detail-sync__tooltip__info"]';

    // Selected Shop Card - Shop Detail
    this.shop_detail_card_name = '[data-testid="shop-insight-detail__text__shop-name"]';
    this.shop_detail_card_url = '[data-testid="shop-insight-detail__text__shop-url"]';
    this.shop_detail_card_button_see_shop = '[data-testid="shop-insight-detail__button__shop-link"]';
    this.shop_detail_card_button_change_shop = '[data-testid="shop-insight-detail__button__change-shop"]';

    // Dropdown for Change Shop - (Dummy TestId)
    this.shop_detail_change_shop_dropdown = `[data-testid="shop-insight-detail__change__shop__dropdown"]`;

    // Selected Shop Detail Overview - Shop Detail
    this.shop_detail_overview_rating_label = '[data-testid="shop-insight-detail__overview__overview__label__rating"]';
    this.shop_detail_overview_rating_value = '[data-testid="shop-insight-detail__overview__overview__value__rating"]';
    this.shop_detail_overview_price_label = '[data-testid="shop-insight-detail__overview__overview__label__price"]';
    this.shop_detail_overview_price_value = '[data-testid="shop-insight-detail__overview__overview__value__price"]';
    this.shop_detail_overview_discount_label = '[data-testid="shop-insight-detail__overview__overview__label__discount-range"]';
    this.shop_detail_overview_discount_value = '[data-testid="shop-insight-detail__overview__overview__value__discount-range"]';
    this.shop_detail_overview_product_label = '[data-testid="shop-insight-detail__overview__overview__label__total-product"]';
    this.shop_detail_overview_product_value = '[data-testid="shop-insight-detail__overview__overview__value__total-product"]';
    this.shop_detail_overview_average_value_label = '[data-testid="shop-insight-detail__overview__overview__label__avarage-value"]';
    this.shop_detail_overview_average_value_value = '[data-testid="shop-insight-detail__overview__overview__value__avarage-value"]';
    this.shop_detail_overview_average_rating_label = '[data-testid="shop-insight-detail__overview__overview__label__average-rating"]';
    this.shop_detail_overview_average_rating_value = '[data-testid="shop-insight-detail__overview__overview__value__average-rating"]';
    this.shop_detail_overview_revenue_label = '[data-testid="shop-insight-detail__overview__overview__label__revenue-range"]';
    this.shop_detail_overview_revenue_value = '[data-testid="shop-insight-detail__overview__overview__value__revenue-range"]';
    this.shop_detail_overview_transaction_range_label = '[data-testid="shop-insight-detail__overview__overview__label__transaction-range"]';
    this.shop_detail_overview_transaction_range_value = '[data-testid="shop-insight-detail__overview__overview__value__transaction-range"]';
    this.shop_detail_overview_created_label = '[data-testid="shop-insight-detail__overview__overview__label__created"]';
    this.shop_detail_overview_created_value = '[data-testid="shop-insight-detail__overview__overview__value__created"]';
    this.shop_detail_overview_location_label = '[data-testid="shop-insight-detail__overview__overview__label__location"]';
    this.shop_detail_overview_location_value = '[data-testid="shop-insight-detail__overview__overview__value__location"]';

    // Donut Card - Shop Detail (https://hypefast-it.atlassian.net/wiki/spaces/EN/pages/292618950/TSD+Marketplace+Shop+Monitoring+WEB#Analysis-Shop-SelectedShopDonutCard)
    this.shop_detail_donut_chart_title = '[data-testid="shop-insight-detail__donut-chart__title"]';
    this.shop_detail_donut_chart_description = '[data-testid="shop-insight-detail__donut-chart__text__description"]';
    this.shop_detail_donut_chart_category = `[data-testid="shop-insight-detail__donut-chart__label__catagory__"]`;

    // Graph Card - Shop Detail (https://hypefast-it.atlassian.net/wiki/spaces/EN/pages/292618950/TSD+Marketplace+Shop+Monitoring+WEB#Analysis-Shop-SelectedShopGraphCard)
    this.shop_detail_graph_category = `[data-testid="shop-insight-detail__graph__label__category__"]`;

    // Dropdown 'Kategori' - (Dummy TestId)
    this.shop_detail_page_category = `[data-testid="shop-insight-detail__category"]`;

    // Shop Transaction Table - Shop Detail
    this.shop_detail_transaction_table_sales_price_range = '[data-testid="shop-insight-detail__transaction-table__label__sales-price-range"]';
    this.shop_detail_transaction_table_median_product_price = '[data-testid="shop-insight-detail__transaction-table__label__median-product-price"]';
    this.shop_detail_transaction_table_percentage_discount_range = '[data-testid="shop-insight-detail__transaction-table__label__percentage-discount-range"]';
    this.shop_detail_transaction_table_revenue_range = '[data-testid="shop-insight-detail__transaction-table__label__revenue-range"]';
    this.shop_detail_transaction_table_average_revenue = '[data-testid="shop-insight-detail__transaction-table__label__average-revenue"]';
    this.shop_detail_transaction_table_total_transaction_range = '[data-testid="shop-insight-detail__transaction-table__label__total-transaction-range"]';
    this.shop_detail_transaction_table_average_total_transaction = '[data-testid="shop-insight-detail__transaction-table__label__average-total-transaction"]';
    this.shop_detail_transaction_table_total_product = '[data-testid="shop-insight-detail__transaction-table__label__total-product"]';
    this.shop_detail_transaction_table_average_total_value = '[data-testid="shop-insight-detail__transaction-table__label__average-total-value"]';
    this.shop_detail_transaction_table_value = `[data-testid="shop-insight-detail__transaction-table__value"]`;

    // Export Button - (Dummy TestId)
    this.shop_detail_export_button = `[data-testid="shop-insight-detail__export__button"]`;

    // Shop Product Table Header - Shop Detail
    const productTable_testId = 'shop-insight-detail__product-list';
    this.shop_detail_product_table_product_summary = `[data-testid="${productTable_testId}__header__product-summary"]`;
    this.shop_detail_product_table_original_price = `[data-testid="${productTable_testId}__header__original-price"]`;
    this.shop_detail_product_table_sales_price = `[data-testid="${productTable_testId}__header__sales-price"]`;
    this.shop_detail_product_table_product_sold = `[data-testid="${productTable_testId}__header__product-sold"]`;
    this.shop_detail_product_table_estimate_revenue = `[data-testid="${productTable_testId}__header__estimated-revenue"]`;

    // Shop Product Table Detail - Shop Detail (https://hypefast-it.atlassian.net/wiki/spaces/EN/pages/292618950/TSD+Marketplace+Shop+Monitoring+WEB#Analysis-Shop-SelectedShopProductItem)
    let detailProduct_testId = `shop-insight-detail__product`;
    this.shop_detail_product_rating = `[data-testid="${detailProduct_testId}__text__rating"]`;
    this.shop_detail_product_product_name = `[data-testid="${detailProduct_testId}__text__product-name"]`;
    this.shop_detail_product_product_createdAt = `[data-testid="${detailProduct_testId}__text__created-at"`;
    this.shop_detail_product_product_variant = `[data-testid="${detailProduct_testId}__text__total-variant"`;
    this.shop_detail_product_product_original_price = `[data-testid="${detailProduct_testId}__text__original-price"`;
    this.shop_detail_product_product_sales_price = `[data-testid="${detailProduct_testId}__text__sales-price"`;
    this.shop_detail_product_product_product_sold = `[data-testid="${detailProduct_testId}__text__product-sold"`;
    this.shop_detail_product_product_estimated_revenue = `[data-testid="${detailProduct_testId}__text__estimated-revenue"`;
    this.shop_detail_product_product_product_detail = `[data-testid="${detailProduct_testId}__button__product-detail"`;

    // Dropdown 'Data per Halaman' - (Dummy TestId)
    this.shop_detail_page_show_data = `[data-testid="shop-insight-detail__page__show__data"]`;

    // Pagination - (Dummy TestId)
    this.shop_detail_pagination = `[data-testid="shop-insight-detail__pagination"]`;

    // Empty Shop Category - Shop Detail
    this.shop_detail_empty_category_title = '[data-testid="shop-insight-detail__empty-category__title"]';
    this.shop_detail_empty_category_description = '[data-testid="shop-insight-detail__empty-category__text__description"]';
  }
}

module.exports = { ShopMonitoringDetailPage };
