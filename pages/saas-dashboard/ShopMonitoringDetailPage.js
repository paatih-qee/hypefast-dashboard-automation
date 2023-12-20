const { expect } = require('@playwright/test');

class ShopMonitoringDetailPage {
  constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env + '_SAAS_DASHBOARD_URL'];

    this.breadcrumbs = '[data-testid="breadcrumbs"]';

    // Notfound Page
    this.shop_detail_page_not_found_title = '[data-testid="landing__text__404-title"]';
    this.shop_detail_page_not_found_description = '[data-testid="landing__text__404-description"]';

    // 'Atur Kata Kunci' Add (new) - Shop Detail
    const aturKataKunci_testID = 'shop-insight-detail-keyword';
    this.shop_detail_keyword_label = `[data-testid="${aturKataKunci_testID}__label"]`; //Kata Kunci
    this.shop_detail_keyword_addButton = `[data-testid="${aturKataKunci_testID}__button__add-keyword"]`;

    // 'Atur Kata Kunci' Add (already have data) - Shop Detail
    this.shop_detail_keyword_editButton = `[data-testid="${aturKataKunci_testID}__button__edit-keyword"]`;
    this.shop_detail_keyword_value = `[data-testid="${aturKataKunci_testID}__value__keyword"]`;

    // 'Atur Kata Kunci' Modal - Shop Detail
    const aturKataKunciModal_testId = 'shop-insight-detail-keyword-modal';
    this.shop_detail_keyword_modal_title = `[data-testid="${aturKataKunciModal_testId}__title"]`; // Atur Kata Kunci
    this.shop_detail_keyword_modal_description = `[data-testid="${aturKataKunciModal_testId}__text__description"]`;
    this.shop_detail_keyword_modal_input = `[data-testid="${aturKataKunciModal_testId}__input__keyword"]`;
    this.shop_detail_keyword_modal_error = `[data-testid="${aturKataKunciModal_testId}__error"]`;
    this.shop_detail_keyword_simpan_button = `[data-testid="${aturKataKunciModal_testId}__button__confirm"]`;
    this.shop_detail_keyword_kembali_button = `[data-testid="${aturKataKunciModal_testId}__button__cancel"]`;
    this.shop_detail_keyword_snackBar = `[data-testid="${aturKataKunciModal_testId}__add_button"]`; //dummy
    this.shop_detail_keyword_clear_text = `[data-testid="${aturKataKunciModal_testId}__remove"]`; //dummy

    // Sync Update Info & Button - (Dummy TestId)
    this.shop_detail_sync_latest_update = '[data-testid="shop-insight-detail-sync__latest__update"]';
    this.shop_detail_sync_button_update = '[data-testid="shop-insight-detail-sync__button__update"]';
    this.shop_detail_sync_tooltip_info = '[data-testid="shop-insight-detail-sync__tooltip__info"]';

    // Selected Shop Card - Shop Detail
    this.shop_detail_card_name = '[data-testid="shop-insight-detail__text__shop-name"]';
    this.shop_detail_card_url = '[data-testid="shop-insight-detail__text__shop-url"]';
    this.shop_detail_card_button_see_shop = '[data-testid="shop-insight-detail__button__shop-link"]';
    this.shop_detail_card_button_change_shop = '[data-testid="shop-insight-detail__button__change-shop"]';

    // Change Shop - (Dummy TestId)
    this.shop_detail_change_shop_modal_title = `[data-testid="shop-insight-detail__change__shop__dropdown"]`;
    this.shop_detail_change_shop_modal_desc = `[data-testid="shop-insight-detail__change__shop__dropdown"]`;
    this.shop_detail_change_shop_form = `[data-testid="shop-insight-detail__change__shop__dropdown"]`;
    this.shop_detail_change_shop_dropdown = `[data-testid="shop-insight-detail__change__shop__dropdown"]`;
    this.shop_detail_change_shop_list = `[data-testid="shop-insight-detail__change__shop__dropdown"]`;
    this.shop_detail_change_shop_pilih = `[data-testid="shop-insight-detail__change__shop__dropdown"]`;
    this.shop_detail_change_shop_kembali = `[data-testid="shop-insight-detail__change__shop__dropdown"]`;

    // Selected Shop Detail Overview - Shop Detail
    this.shop_detail_overview_rating_label = '[data-testid="shop-insight-detail__overview__label__rating"]';
    this.shop_detail_overview_rating_value = '[data-testid="shop-insight-detail__overview__value__rating"]';
    this.shop_detail_overview_price_label = '[data-testid="shop-insight-detail__overview__label__price"]';
    this.shop_detail_overview_price_value = '[data-testid="shop-insight-detail__overview__value__price"]';
    this.shop_detail_overview_discount_label = '[data-testid="shop-insight-detail__overview__label__discount-range"]';
    this.shop_detail_overview_discount_value = '[data-testid="shop-insight-detail__overview__value__discount-range"]';
    this.shop_detail_overview_product_label = '[data-testid="shop-insight-detail__overview__label__total-product"]';
    this.shop_detail_overview_product_value = '[data-testid="shop-insight-detail__overview__value__total-product"]';
    // this.shop_detail_overview_average_value_label = '[data-testid="shop-insight-detail__overview__label__avarage-value"]';
    // this.shop_detail_overview_average_value_value = '[data-testid="shop-insight-detail__overview__value__avarage-value"]';
    this.shop_detail_overview_average_rating_label = '[data-testid="shop-insight-detail__overview__label__average-rating"]';
    this.shop_detail_overview_average_rating_value = '[data-testid="shop-insight-detail__overview__value__average-rating"]';
    this.shop_detail_overview_revenue_label = '[data-testid="shop-insight-detail__overview__label__revenue-range"]';
    this.shop_detail_overview_revenue_value = '[data-testid="shop-insight-detail__overview__value__revenue-range"]';
    this.shop_detail_overview_transaction_range_label = '[data-testid="shop-insight-detail__overview__label__transaction-range"]';
    this.shop_detail_overview_transaction_range_value = '[data-testid="shop-insight-detail__overview__value__transaction-range"]';
    this.shop_detail_overview_created_label = '[data-testid="shop-insight-detail__overview__label__created"]';
    this.shop_detail_overview_created_value = '[data-testid="shop-insight-detail__overview__value__created"]';
    this.shop_detail_overview_location_label = '[data-testid="shop-insight-detail__overview__label__location"]';
    this.shop_detail_overview_location_value = '[data-testid="shop-insight-detail__overview__value__location"]';

    // Donut Card - Shop Detail (https://hypefast-it.atlassian.net/wiki/spaces/EN/pages/292618950/TSD+Marketplace+Shop+Monitoring+WEB#Analysis-Shop-SelectedShopDonutCard)
    this.shop_detail_donut_chart_title = '[data-testid="shop-insight-detail__donut-chart__title"]';
    this.shop_detail_donut_chart_description = '[data-testid="shop-insight-detail__donut-chart__text__description"]';
    this.shop_detail_donut_chart_category = `[data-testid="shop-insight-detail__donut-chart__label__catagory__"]`;

    // Graph Card - Shop Detail (https://hypefast-it.atlassian.net/wiki/spaces/EN/pages/292618950/TSD+Marketplace+Shop+Monitoring+WEB#Analysis-Shop-SelectedShopGraphCard)
    this.shop_detail_graph_category = `[data-testid="shop-insight-detail__graph__label__category__"]`;

    // Dropdown 'Kategori' (dummy)
    this.shop_detail_page_category_text = `[data-testid="shop-insight-detail__dropdown__category"]`;
    this.shop_detail_page_detail_transaction_text = `[data-testid="shop-insight-detail__title__category-transaction-detail"]`;
    this.shop_detail_page_detail_product_text = `[data-testid="shop-insight-detail__title__category-product-detail"]`;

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
    this.shop_detail_transaction_table_header = `[data-testid="shop-insight-detail__transaction-table__header"]`;

    // Export Button
    this.shop_detail_export_button = `[data-testid="shop-insight-detail__button__export-products"]`;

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

    // Pagination (dummy)
    this.stock_menampilkan_pagination_title = '[data-testid="shop-insight-detail__text__title"]';
    this.stock_dropdown_pagination_value = '[data-testid="shop-insight-detail__dropdown__data-per-page-filter"]';
    this.stock_per_halaman_pagination_title = '[data-testid="shop-insight-detail-per-page__text__title"]';
    this.stock_range_pagination_value = '//*[@data-testid="shop-insight-detail__arrow__previous"]/parent::*/preceding-sibling::*'; // example 1 - 50
    this.stock_left_arrow_pagination_icon = '[data-testid="shop-insight-detail__arrow__previous"]';
    this.stock_current_pagination_index = '[data-testid="shop-insight-detail__index"]';
    this.stock_right_arrow_pagination_icon = '[data-testid="shop-insight-detail__arrow__next"]';
    this.stock_last_page = '//*[@data-testid="shop-insight-detail__arrow__previous"]/following::*[@data-testid="shop-insight-detail__index"][last()]';

    // Banner Request Daily Schedular Update - (Dummy TestId)
    this.shop_detail_schedular_request_title = '[data-testid="shop-insight-detail-schedular-request__title"]';
    this.shop_detail_schedular_request_content = '[data-testid="shop-insight-detail-schedular-request__content"]';
    this.shop_detail_schedular_request_button = '[data-testid="shop-insight-detail-schedular__button__request"]';

    // Empty Shop Category - Shop Detail
    this.shop_detail_empty_category_title = '[data-testid="shop-insight-detail__empty-category__title"]';
    this.shop_detail_empty_category_description = '[data-testid="shop-insight-detail__empty-category__text__description"]';

    // Shop Detail
    this.shop_detail_title = '[data-testid="shop-insight-detail__title"]';
  }

  // <------------------------------------ Verify Section Start ---------------------------------------->

  async verifyBreadcrumb() {
    await this.page.waitForSelector(this.shop_detail_title);
    await this.page.waitForSelector(this.breadcrumbs);
    await expect(this.page.locator(`${this.breadcrumbs} >> nth=${0}`)).toBeVisible();
    await expect(this.page.locator(`${this.breadcrumbs} >> nth=${1}`)).toBeVisible();
    await expect(this.page.locator(`${this.breadcrumbs} >> nth=${0}`)).toHaveText('Pantau Toko');
    await expect(this.page.locator(`${this.breadcrumbs} >> nth=${1}`)).toHaveText('Detail Toko');
    console.log('already see breadcrumb');
  }

  async verifySelectedShopCard(shopName, shopUrl) {
    await this.page.waitForSelector(this.shop_detail_card_name);
    await expect(this.page.locator(this.shop_detail_card_name)).toHaveText(shopName);
    await expect(this.page.locator(this.shop_detail_card_url)).toHaveText(shopUrl);
    await expect(this.page.locator(this.shop_detail_card_button_see_shop)).toBeEnabled();
    await expect(this.page.locator(this.shop_detail_card_button_change_shop)).toBeEnabled();
  }

  async verifySelectedShopOverview(value) {
    await this.page.waitForSelector(this.shop_detail_overview_rating_label);
    // Label
    await expect(this.page.locator(this.shop_detail_overview_rating_label)).toHaveText('Rating Toko:');
    await expect(this.page.locator(this.shop_detail_overview_price_label)).toHaveText('Rentang Harga:');
    await expect(this.page.locator(this.shop_detail_overview_discount_label)).toHaveText('Rentang Diskon:');
    await expect(this.page.locator(this.shop_detail_overview_product_label)).toHaveText('Total Produk:');
    // await expect(this.page.locator(this.shop_detail_overview_average_value_label)).toHaveText('Rata-Rata Penilaian Produk:');
    await expect(this.page.locator(this.shop_detail_overview_average_rating_label)).toHaveText('Rata-Rata Rating Produk:');
    await expect(this.page.locator(this.shop_detail_overview_revenue_label)).toHaveText('Rentang Pendapatan:');
    await expect(this.page.locator(this.shop_detail_overview_transaction_range_label)).toHaveText('Rentang Jumlah Transaksi:');
    await expect(this.page.locator(this.shop_detail_overview_created_label)).toHaveText('Dibuka Sejak:');
    await expect(this.page.locator(this.shop_detail_overview_location_label)).toHaveText('Lokasi:');

    if (value === undefined) {
      // verify semua valuenya "-"
      await expect(this.page.locator(this.shop_detail_overview_rating_value)).toHaveText('-');
      await expect(this.page.locator(this.shop_detail_overview_price_value)).toHaveText('-');
      await expect(this.page.locator(this.shop_detail_overview_discount_value)).toHaveText('-');
      await expect(this.page.locator(this.shop_detail_overview_product_value)).toHaveText('-');
      // await expect(this.page.locator(this.shop_detail_overview_average_value_value)).toHaveText('-');
      await expect(this.page.locator(this.shop_detail_overview_average_rating_value)).toHaveText('-');
      await expect(this.page.locator(this.shop_detail_overview_revenue_value)).toHaveText('-');
      await expect(this.page.locator(this.shop_detail_overview_transaction_range_value)).toHaveText('-');
      await expect(this.page.locator(this.shop_detail_overview_created_value)).toHaveText('-');
      await expect(this.page.locator(this.shop_detail_overview_location_value)).toHaveText('-');
    } else if (value == 'Tokped') {
      await expect(this.page.locator(this.shop_detail_overview_rating_value)).toHaveText('-');
      await expect(this.page.locator(this.shop_detail_overview_price_value)).toContainText('Rp');
      await expect(this.page.locator(this.shop_detail_overview_discount_value)).toContainText('%');
      // await expect(this.page.locator(this.shop_detail_overview_average_value_value)).toContainText('4,7');
      await expect(this.page.locator(this.shop_detail_overview_revenue_value)).toContainText('Rp');
    } else {
      await expect(this.page.locator(this.shop_detail_overview_rating_value)).toContainText('.');
      await expect(this.page.locator(this.shop_detail_overview_price_value)).toContainText('Rp');
      await expect(this.page.locator(this.shop_detail_overview_discount_value)).toContainText('%');
      // await expect(this.page.locator(this.shop_detail_overview_average_value_value)).toContainText('4,7');
      await expect(this.page.locator(this.shop_detail_overview_revenue_value)).toContainText('Rp');
    }
    console.log('already verify shop detail overview');
  }

  async verifySetKeywordsFirst() {
    await this.page.waitForSelector(this.shop_detail_keyword_label);
    await expect(this.page.locator(this.shop_detail_keyword_label)).toHaveText('Kata Kunci');
    await expect(this.page.locator(this.shop_detail_keyword_addButton)).toHaveText('Atur Kata Kunci');
    await expect(this.page.locator(this.shop_detail_keyword_addButton)).toBeEnabled();
    console.log('already verify empty set keywords');
  }

  async verifySetKeywordsProcessing() {
    await expect(this.page.locator(this.shop_detail_card_button_change_shop)).toBeDisabled();
    console.log('already verify set keyword is processing');
    await this.page.waitForTimeout(5000);
  }

  async verifySetKeywordsValue(value) {
    await this.page.waitForSelector(this.shop_detail_keyword_label);
    await expect(this.page.locator(this.shop_detail_keyword_editButton)).toBeEnabled();
    await expect(this.page.locator(this.shop_detail_keyword_value)).toBeEnabled();
    await expect(this.page.locator(this.shop_detail_keyword_value)).toHaveText(value);
    console.log('successfuly add keyword');
  }

  async verifySetKeywordsModal() {
    await this.page.waitForSelector(this.shop_detail_keyword_modal_title);
    await expect(this.page.locator(this.shop_detail_keyword_modal_title)).toHaveText('Atur Kata Kunci');
    await expect(this.page.locator(this.shop_detail_keyword_modal_description)).toHaveText('Gunakan kata kunci untuk mendapatkan data pantauan yang lebih spesifik.');
    await expect(this.page.locator(this.shop_detail_keyword_modal_input)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_keyword_simpan_button)).toBeEnabled();
    await expect(this.page.locator(this.shop_detail_keyword_kembali_button)).toBeEnabled();
    await expect(this.page.locator(this.shop_detail_keyword_simpan_button)).toHaveText('Simpan Pengaturan');
    await expect(this.page.locator(this.shop_detail_keyword_kembali_button)).toHaveText('Kembali');
    console.log('already verify modal of set keywords');
  }

  async verifyFailedSetKeywordModal() {
    await this.page.waitForSelector(this.shop_detail_keyword_modal_error);
    await expect(this.page.locator(this.shop_detail_keyword_modal_error)).toBeVisible();
  }

  async verifySnackbarSetKeyword(value) {
    await this.page.waitForSelector(this.shop_detail_keyword_snackBar);
    await expect(this.page.locator(this.shop_detail_keyword_snackBar)).toBeVisible();
    if (value == 'Gagal') {
      await expect(this.page.locator(this.shop_detail_keyword_modal_error)).toHaveText(`${value} update data sesuai kata kunci yang kamu tentukan.`);
    } else if (value == 'Berhasil') {
      await expect(this.page.locator(this.shop_detail_keyword_modal_error)).toHaveText(`${value} update data sesuai kata kunci yang kamu tentukan!`);
    }
    console.log('already verify snackbar ' + value);
  }

  async verifySyncEnabled() {
    await this.page.waitForSelector(this.shop_detail_sync_latest_update);
    await expect(this.page.locator(this.shop_detail_sync_latest_update)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_sync_button_update)).toBeEnabled();
    console.log('already verify sync is enabled');
  }

  async verifySyncTooltipDisabled() {
    await expect(this.page.locator(this.shop_detail_sync_button_update)).toBeDisabled();
    await this.page.hover(this.shop_detail_sync_button_update);
    await expect(this.page.locator(this.shop_detail_sync_tooltip_info)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_sync_tooltip_info)).toHaveText('Mohon tunggu 5-10 menit.');
    console.log('already verify tooltip when sync is disabled');
  }

  async verifyShopDetailPageNotFound() {
    await this.page.waitForSelector(this.shop_detail_page_not_found_title, { timeout: 10000 });
    await expect(this.page.locator(this.shop_detail_page_not_found_title)).toHaveText('Halaman tidak ditemukan.');
    // Assert page not found description on catalog buyer header
    await expect(this.page.locator(this.shop_detail_page_not_found_description)).toHaveText('Maaf, sepertinya halaman yang kamu cari sudah dihapus atau tidak tersedia.');
    console.log('already verify shop detail is not found');
  }

  async verifyMarketplaceUrl(expectedText) {
    const [newPage] = await Promise.all([
      this.page.waitForEvent('popup'), // Jika membuka tab baru
    ]);
    const newPageUrl = await newPage.url();
    await this.page.waitForTimeout(5000);
    expect(newPageUrl.includes(expectedText)).toBe(true);
    console.log('already verify this page have same url');
  }

  async verifyBannerRequestSchedular() {
    await this.page.waitForSelector(this.shop_detail_schedular_request_content, { timeout: 10000 });
    await expect(this.page.locator(this.shop_detail_schedular_request_content)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_schedular_request_button)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_schedular_request_content)).toHaveText('Saat ini, update data hanya bisa dilakukan mingguan, apa kamu perlu update harian?');
    await expect(this.page.locator(this.shop_detail_schedular_request_button)).toHaveText('Saya Perlu Update Harian');
  }

  async verifyBannerRequestClicked() {
    await this.page.waitForSelector(this.shop_detail_schedular_request_button, { timeout: 10000 });
    await expect(this.page.locator(this.shop_detail_schedular_request_button)).toBeDisabled();
  }

  async verifySyncTooltipSuccess() {
    await expect(this.page.locator(this.shop_detail_sync_button_update)).toBeDisabled();
    await this.page.hover(this.shop_detail_sync_button_update);
    await expect(this.page.locator(this.shop_detail_sync_tooltip_info)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_sync_tooltip_info)).toContainText('Harap tunggu hingga');
    console.log('already verify tooltip "Harap tunggu"');
  }

  async verifySyncLatestUpdate(status) {
    await this.page.waitForSelector(this.shop_detail_sync_latest_update);
    await expect(this.page.locator(this.shop_detail_sync_latest_update)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_sync_latest_update)).toContainText(status);
    console.log('already verify latest update sync is ' + status);
  }

  // <------------------------------------ Verify Section End ---------------------------------------->

  // <------------------------------------ Validate Section Start ---------------------------------------->

  // <------------------------------------ Validate Section End ---------------------------------------->

  // <------------------------------------ CRUD Section Start ---------------------------------------->

  async changeToAnotherShop() {
    await this.page.waitForSelector(this.shop_detail_card_button_change_shop);
    await expect(this.page.locator(this.shop_detail_card_button_change_shop)).toBeEnabled();
    await this.page.click(this.shop_detail_card_button_change_shop);
  }

  async verifyChangeShopModal() {
    await this.page.waitForSelector(this.shop_detail_change_shop_modal_title);
    await expect(this.page.locator(this.shop_detail_change_shop_modal_title)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_change_shop_modal_desc)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_change_shop_dropdown)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_change_shop_list)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_change_shop_modal_title)).toHaveText('Ubah Toko');
    await expect(this.page.locator(this.shop_detail_change_shop_modal_desc)).toHaveText('Dari toko yang telah kamu tambahkan, pilih yang mana yang mau kamu tampilkan datanya:');
  }

  async verifyDonutChart() {
    await this.page.waitForSelector(this.shop_detail_donut_chart_title);
    await expect(this.page.locator(this.shop_detail_donut_chart_title)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_donut_chart_description)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_donut_chart_category)).toBeVisible();
  }

  async verifyGraphChart() {
    await this.page.waitForSelector(this.shop_detail_graph_category);
    await expect(this.page.locator(this.shop_detail_graph_category)).toBeVisible();
  }

  async clickAnotherShop() {
    this.page.click(this.shop_detail_change_shop_dropdown);
    this.page.click(`${this.shop_detail_change_shop_list}:nth(1)`);
  }

  async clickPilihOrKembali(choice) {
    if (choice == 'Pilih') {
      await expect(this.page.locator(this.shop_detail_change_shop_pilih)).toBeEnabled();
      this.page.click(this.shop_detail_change_shop_pilih);
    } else if ((choice = 'Kembali')) {
      await expect(this.page.locator(this.shop_detail_change_shop_kembali)).toBeEnabled();
      this.page.click(this.shop_detail_change_shop_kembali);
    } else {
      console.log('error:' + choice);
    }
  }

  // async validateScraping(url) {
  //   let getDataShop = await this.getListShopOnChangeShop();
  //   let index = getDataShop.indexOf(url);
  //   if (index !== -1) {
  //     return index;
  //   } else {
  //     return console.log('index out of expected:' + indexUrl);
  //   }
  // }

  // async getListShopOnChangeShop() {
  //   let listShop = [];
  //   try {
  //     await this.page.locator(this.shop_detail_change_shop_list).first().waitFor();
  //     let shopNumber = await this.page.locator(this.shop_detail_change_shop_list).count();
  //     for (let i = 0; i < shopNumber; i++) {
  //       listShop.push(await this.page.locator(this.shop_detail_change_shop_list).nth(i).textContent());
  //     }
  //   } catch (error) {
  //     console.error('Error during getScrapingDetailTransaction:', error);
  //   }
  //   return listShop;
  // }

  async verifyAfterChangeShop(name) {
    await this.page.waitForSelector(this.shop_detail_card_name);
    await expect(this.page.locator(this.shop_detail_card_name)).toHaveText(name);
  }

  async verifyDisabledChangeShopButton() {
    await this.page.waitForSelector(this.shop_detail_card_button_change_shop);
    await expect(this.page.locator(this.shop_detail_card_button_change_shop)).toBeDisabled();
  }

  async simpanSetKeyword(setKeywordValue) {
    await this.page.click(this.shop_detail_keyword_modal_input);
    await this.page.fill(this.shop_detail_keyword_modal_input, setKeywordValue);
    await this.page.click(this.shop_detail_keyword_simpan_button);
    console.log('successfuly fill keyword');
  }

  async cancelSetKeyword() {
    await this.page.click(this.shop_detail_keyword_kembali_button);
    console.log('clicked cancel set keyword');
  }

  async clearSetKeyword() {
    await this.page.click(this.shop_detail_keyword_clear_text);
  }

  async clickSyncButton() {
    await this.page.click(this.shop_detail_sync_button_update);
    console.log('click sync button');
  }

  async clickAddKeyword() {
    await this.page.click(this.shop_detail_keyword_addButton);
    console.log('clicked add keyword');
  }

  async clickEditKeyword() {
    await expect(this.page.locator(this.shop_detail_keyword_editButton)).toBeEnabled();
    await this.page.click(this.shop_detail_keyword_editButton);
  }

  async clickUrlShopDetails() {
    await this.page.click(this.shop_detail_card_button_see_shop);
    console.log('shop url already clicked');
  }

  async goToListByPantauTokoBreadcrumb() {
    await this.page.waitForSelector(this.breadcrumbs);
    await this.page.click(`${this.breadcrumbs} >> nth=${0}`);
    console.log('goto shop list by breadcrumb');
  }

  async goToURL(url) {
    if (url) {
      const pageUrl = `${this.url}/shop-monitoring/${url}`;
      await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 5000 });
      console.log('successfuly goto url');
    } else {
      console.error('URL parameter is not defined or empty.');
    }
  }

  async clickRequestSchedular() {
    await this.page.click(this.shop_detail_schedular_request_button);
  }

  async verifySync() {
    await this.page.click(this.shop_detail_schedular_request_button);
  }
  async verifyTextCategory(text) {
    await this.page.waitForSelector(this.shop_detail_page_category_text);
    await expect(this.page.locator(`${this.shop_detail_page_category_text}`)).toBeVisible();
    await expect(this.page.locator(`${this.shop_detail_page_category_text}`)).toHaveText(text);
  }

  async changeCategorytype() {
    await expect(this.page.locator(this.shop_detail_page_category_text)).toBeVisible();
    await this.page.click(this.shop_detail_page_category_text);
    await expect(this.page.locator(`${this.shop_detail_page_category_list}:nth(0)`)).toBeVisible();
    await this.page.click(`${this.shop_detail_page_category_list}:nth(0)`);
  }

  async verifyWithoutCategory() {
    await this.page.waitForSelector(this.shop_detail_empty_category_title);
    await expect(this.page.locator(shop_detail_empty_category_title)).toBeVisible();
    await expect(this.page.locator(shop_detail_empty_category_description)).toBeVisible();
  }
  async verifyDetailTransaction(status) {
    if ('Loading' == status) {
      await this.page.waitForSelector(this.shop_detail_transaction_table_sales_price_range);
      await expect(this.page.locator(this.shop_detail_transaction_table_sales_price_range)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_median_product_price)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_percentage_discount_range)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_revenue_range)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_average_revenue)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_total_transaction_range)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_average_total_transaction)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_total_product)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_average_total_value)).toBeVisible();
    } else if ('Berhasil' == status) {
      await this.page.waitForSelector(this.shop_detail_transaction_table_sales_price_range);
      await expect(this.page.locator(this.shop_detail_transaction_table_sales_price_range)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_median_product_price)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_percentage_discount_range)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_revenue_range)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_average_revenue)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_total_transaction_range)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_average_total_transaction)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_total_product)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_transaction_table_average_total_value)).toBeVisible();
      await expect(this.page.locator(`${this.shop_detail_transaction_table_value}:nth(0)`)).toBeVisible();
    } else {
      console.log('out of type status');
    }
  }

  async verifyProductList(status) {
    if ('Loading' == status) {
      await this.page.waitForSelector(this.shop_detail_product_table_product_summary);
      await expect(this.page.locator(this.shop_detail_product_table_product_summary)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_product_table_original_price)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_product_table_sales_price)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_product_table_product_sold)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_product_table_estimate_revenue)).toBeVisible();
    } else if ('Berhasil' == status) {
      await this.page.waitForSelector(this.shop_detail_product_table_product_summary);
      await expect(this.page.locator(this.shop_detail_product_table_product_summary)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_product_table_original_price)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_product_table_sales_price)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_product_table_product_sold)).toBeVisible();
      await expect(this.page.locator(this.shop_detail_product_table_estimate_revenue)).toBeVisible();
    } else {
      console.log('out of type status');
    }
  }

  async verifyValueProductList() {
    await this.page.waitForSelector(this.shop_detail_product_rating);
    await expect(this.page.locator(this.shop_detail_product_rating)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_product_product_name)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_product_product_createdAt)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_product_product_variant)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_product_product_original_price)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_product_product_sales_price)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_product_product_product_sold)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_product_product_estimated_revenue)).toBeVisible();
    await expect(this.page.locator(this.shop_detail_product_product_product_detail)).toBeVisible();
  }

  async clickProductListRow() {
    await this.page.hover(this.shop_detail_product_rating);
    await this.page.click(this.shop_detail_product_rating);
  }
  async clickProductListIcon() {
    await this.page.hover(this.shop_detail_product_product_product_detail);
    await this.page.click(this.shop_detail_product_product_product_detail);
  }

  // <------------------------------------ CRUD Section End ---------------------------------------->

  // <------------------------------------ Pagination Start ---------------------------------------->
  async validateDisplayProductPerPage(product, range) {
    await expect(this.page.locator(this.stock_dropdown_pagination_value)).toContainText(product, { timeout: 5000 });
    await expect(this.page.locator(this.stock_range_pagination_value)).toHaveText(range, { timeout: 5000 });
  }

  async changeDisplayProductPerPage(product) {
    await this.page.locator(this.stock_dropdown_pagination_value).selectOption(product, { timeout: 5000 });
  }

  async validateLeftArrowPageIsDisabled() {
    await expect(this.page.locator(this.stock_left_arrow_pagination_icon)).toBeDisabled();
  }

  async validateLeftArrowPageIsEnabled() {
    await expect(this.page.locator(this.stock_left_arrow_pagination_icon)).toBeEnabled();
  }

  async validateRightArrowPageIsDisabled() {
    await expect(this.page.locator(this.stock_right_arrow_pagination_icon)).toBeDisabled();
  }

  async validateRightArrowPageIsEnabled() {
    await expect(this.page.locator(this.stock_right_arrow_pagination_icon)).toBeEnabled();
  }

  async selectCertainPage(page) {
    await this.page.locator(this.stock_current_pagination_index + ' span:has-text("' + page + '") >> visible = true').click({ timeout: 5000 });
  }
  async selectLastPage() {
    await this.page.locator(this.stock_last_page).click({ timeout: 5000 });
  }

  // <------------------------------------ Pagination End ---------------------------------------->
}

module.exports = { ShopMonitoringDetailPage };
