const { expect } = require("@playwright/test");

class CustomerAnalysis_SegmentationPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
    // no data
    this.no_data_image = '[data-testid="segmentations__no-data__image"]';
    this.no_data_text = '[data-testid="segmentations__no-data__text"]';
    this.import_order_data_button = '[data-testid="segmentations__no-data__import__button"]';
    this.add_marketplace_button = '[data-testid="segmentations__button__add-marketplace-connection"]';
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
    // -- no data
    this.brave_segmentation_content_no_data_title = '[data-testid="segmentations__highest_paying_customers__no-data__tittle"]';
    this.brave_segmentation_content_no_data_subtitle = '[data-testid="segmentations__highest_paying_customers__no-data__subtitle"]';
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
    // -- no data
    this.loyal_segmentation_content_no_data_title = '[data-testid="segmentations__loyal_customers__no-data__tittle"]';
    this.loyal_segmentation_content_no_data_subtitle = '[data-testid="segmentations__loyal_customers__no-data__subtitle"]';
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
    // -- no data
    this.stale_segmentation_content_no_data_title = '[data-testid="segmentations__great_past_customers__no-data__tittle"]';
    this.stale_segmentation_content_no_data_subtitle = '[data-testid="segmentations__great_past_customers__no-data__subtitle"]';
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
    // -- no data
    this.new_segmentation_content_no_data_title = '[data-testid="segmentations__new_customers__no-data__tittle"]';
    this.new_segmentation_content_no_data_subtitle = '[data-testid="segmentations__new_customers__no-data__subtitle"]';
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
    // -- no data
    this.routine_segmentation_content_no_data_title = '[data-testid="segmentations__routine_customers__no-data__tittle"]';
    this.routine_segmentation_content_no_data_subtitle = '[data-testid="segmentations__routine_customers__no-data__subtitle"]';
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
    // -- no data
    this.best_segmentation_content_no_data_title = '[data-testid="segmentations__best_customers__no-data__tittle"]';
    this.best_segmentation_content_no_data_subtitle = '[data-testid="segmentations__best_customers__no-data__subtitle"]';
    // -- tips box
    this.best_segmentation_tips = '[data-testid="segmentations__best_customers__tips"]';
    this.best_segmentation_tips_icon = '[data-testid="segmentations__best_customers__tips__icon"]';
    this.best_segmentation_tips_title = '[data-testid="segmentations__best_customers__tips__title"]';
    this.best_segmentation_tips_content = '[data-testid="segmentations__best_customers__tips__content"]';
    // link
    this.best_segmentation_create_promotion_link = '[data-testid="segmentations__best_customers__create-promotion-link"]';
    // segmentation card ORDINARY
    // -- header
    this.regular_segmentation_icon = '[data-testid="segmentations__regular_customers__icon"]';
    this.regular_segmentation_name = '[data-testid="segmentations__regular_customers__name"]';
    this.regular_segmentation_percentage_bar = '[data-testid="segmentations__regular_customers__percentage-bar"]';
    this.regular_segmentation_percentage_value = '[data-testid="segmentations__regular_customers__percentage-value"]';
    // -- content
    this.regular_segmentation_content_total_customer_label = '[data-testid="segmentations__regular_customers__total-customer__label"]';
    this.regular_segmentation_content_total_customer_value = '[data-testid="segmentations__regular_customers__total-customer__value"]';
    this.regular_segmentation_content_avg_trx_label = '[data-testid="segmentations__regular_customers__avg-transaction__label"]';
    this.regular_segmentation_content_avg_trx_value = '[data-testid="segmentations__regular_customers__avg-transaction__value"]';
    this.regular_segmentation_content_avg_spending_label = '[data-testid="segmentations__regular_customers__avg-spending__label"]';
    this.regular_segmentation_content_avg_spending_value = '[data-testid="segmentations__regular_customers__avg-spending__value"]';
    // -- no data
    this.regular_segmentation_content_no_data_title = '[data-testid="segmentations__regular_customers__no-data__tittle"]';
    this.regular_segmentation_content_no_data_subtitle = '[data-testid="segmentations__regular_customers__no-data__subtitle"]';
    // -- tips box
    this.regular_segmentation_tips = '[data-testid="segmentations__regular_customers__tips"]';
    this.regular_segmentation_tips_icon = '[data-testid="segmentations__regular_customers__tips__icon"]';
    this.regular_segmentation_tips_title = '[data-testid="segmentations__regular_customers__tips__title"]';
    this.regular_segmentation_tips_content = '[data-testid="segmentations__regular_customers__tips__content"]';
    // link
    this.regular_segmentation_create_promotion_link = '[data-testid="segmentations__regular_customers__create-promotion-link"]';
    //  segmentation footer
    this.segmentation_latest_updates = '[data-testid="segmentations__latest_updates"]';
}

async validateCustomerSegmentation(data){
    await this.validateBestCustomerSegmentationData(data.best);
    await this.validateLoyalCustomerSegmentationData(data.loyal);
    await this.validateBraveCustomerSegmentationData(data.brave);
    await this.validateRoutineCustomerSegmentationData(data.routine);
    await this.validateNewCustomerSegmentationData(data.new);
    await this.validateStaleCustomerSegmentationData(data.stale);
    await this.validateRegularSegmentationData(data.regular);
}

async validateNoCustomerSegmentationData(){
    await this.validateNoDataForBestCustomerSegmentation();
    await this.validateNoDataForLoyalCustomerSegmentation();
    await this.validateNoDataForBraveCustomerSegmentation();
    await this.validateNoDataForRoutineCustomerSegmentation();
    await this.validateNoDataForNewCustomerSegmentation();
    await this.validateNoDataForStaleCustomerSegmentation();
    await this.validateNoDataForRegularSegmentation();
}

async validateBestCustomerSegmentationHeader(){
    // header pelanggan terbaik
    await this.page.waitForSelector(this.best_segmentation_name);
    await expect(this.page.locator(this.best_segmentation_icon)).toBeVisible();
    await expect(this.page.locator(this.best_segmentation_name)).toHaveText('Pelanggan Terbaik');
    await expect(this.page.locator(this.best_segmentation_percentage_bar)).toBeVisible();
    await expect(this.page.locator(this.best_segmentation_percentage_value)).toBeVisible();
}

async validateLoyalCustomerSegmentationHeader(){
    // header pelanggan setia
    await this.page.waitForSelector(this.loyal_segmentation_name);
    await expect(this.page.locator(this.loyal_segmentation_icon)).toBeVisible();
    await expect(this.page.locator(this.loyal_segmentation_name)).toHaveText('Pelanggan Setia');
    await expect(this.page.locator(this.loyal_segmentation_percentage_bar)).toBeVisible();
    await expect(this.page.locator(this.loyal_segmentation_percentage_value)).toBeVisible();
}

async validateBraveCustomerSegmentationHeader(){
    // header pelanggan terbaik
    await this.page.waitForSelector(this.brave_segmentation_name);
    await expect(this.page.locator(this.brave_segmentation_icon)).toBeVisible();
    await expect(this.page.locator(this.brave_segmentation_name)).toHaveText('Berani Bayar Mahal');
    await expect(this.page.locator(this.brave_segmentation_percentage_bar)).toBeVisible();
    await expect(this.page.locator(this.brave_segmentation_percentage_value)).toBeVisible();
}

async validateRoutineCustomerSegmentationHeader(){
    // header rutin belanja
    await this.page.waitForSelector(this.routine_segmentation_name);
    await expect(this.page.locator(this.routine_segmentation_icon)).toBeVisible();
    await expect(this.page.locator(this.routine_segmentation_name)).toHaveText('Rutin Berbelanja');
    await expect(this.page.locator(this.routine_segmentation_percentage_bar)).toBeVisible();
    await expect(this.page.locator(this.routine_segmentation_percentage_value)).toBeVisible();
}

async validateNewCustomerSegmentationHeader(){
    // header pelanggan terbaru
    await this.page.waitForSelector(this.new_segmentation_name);
    await expect(this.page.locator(this.new_segmentation_icon)).toBeVisible();
    await expect(this.page.locator(this.new_segmentation_name)).toHaveText('Pelanggan Baru');
    await expect(this.page.locator(this.new_segmentation_percentage_bar)).toBeVisible();
    await expect(this.page.locator(this.new_segmentation_percentage_value)).toBeVisible();
}

async validateStaleCustomerSegmentationHeader(){
    // header pelanggan lama tak transaksi
    await this.page.waitForSelector(this.stale_segmentation_name);
    await expect(this.page.locator(this.stale_segmentation_icon)).toBeVisible();
    await expect(this.page.locator(this.stale_segmentation_name)).toHaveText('Lama Tak Bertransaksi');
    await expect(this.page.locator(this.stale_segmentation_percentage_bar)).toBeVisible();
    await expect(this.page.locator(this.stale_segmentation_percentage_value)).toBeVisible();
}

async validateRegularCustomerSegmentationHeader(){
    // header pelanggan terbaik
    await this.page.waitForSelector(this.regular_segmentation_name);
    await expect(this.page.locator(this.regular_segmentation_icon)).toBeVisible();
    await expect(this.page.locator(this.regular_segmentation_name)).toHaveText('Pembeli Biasa');
    await expect(this.page.locator(this.regular_segmentation_percentage_bar)).toBeVisible();
    await expect(this.page.locator(this.regular_segmentation_percentage_value)).toBeVisible();
}

// pelanggan terbaik
async validateBestCustomerSegmentationData(data){
    // -- header
    await this.validateBestCustomerSegmentationHeader();
    await expect(this.page.locator(this.best_segmentation_percentage_value)).toHaveText(data.percentage);
    // -- content
    await this.page.waitForSelector(this.best_segmentation_content_total_customer_label);
    await expect(this.page.locator(this.best_segmentation_content_total_customer_label)).toHaveText('Jumlah Pelanggan');
    await expect(this.page.locator(this.best_segmentation_content_total_customer_value)).toHaveText(data.total_order);
    await expect(this.page.locator(this.best_segmentation_content_avg_trx_label)).toHaveText('Rata-rata Transaksi per bulan');
    await expect(this.page.locator(this.best_segmentation_content_avg_trx_value)).toHaveText(data.avg_trx);
    await expect(this.page.locator(this.best_segmentation_content_avg_spending_label)).toHaveText('Rata-rata Uang Dikeluarkan');
    await expect(this.page.locator(this.best_segmentation_content_avg_spending_value)).toHaveText(data.avg_spending);
    // -- tips box
    await this.validateBestCustomerTipsSegmentationData();
    // link
    await expect(this.page.locator(this.best_segmentation_create_promotion_link)).toBeVisible();
}

// pelanggan setia
async validateLoyalCustomerSegmentationData(data){
    // -- header
    await this.validateLoyalCustomerSegmentationHeader();
    await expect(this.page.locator(this.loyal_segmentation_percentage_value)).toHaveText(data.percentage);
    // -- content
    await this.page.waitForSelector(this.loyal_segmentation_content_total_customer_label);
    await expect(this.page.locator(this.loyal_segmentation_content_total_customer_label)).toHaveText('Jumlah Pelanggan');
    await expect(this.page.locator(this.loyal_segmentation_content_total_customer_value)).toHaveText(data.total_order);
    await expect(this.page.locator(this.loyal_segmentation_content_avg_trx_label)).toHaveText('Rata-rata Transaksi per bulan');
    await expect(this.page.locator(this.loyal_segmentation_content_avg_trx_value)).toHaveText(data.avg_trx);
    await expect(this.page.locator(this.loyal_segmentation_content_avg_spending_label)).toHaveText('Rata-rata Uang Dikeluarkan');
    await expect(this.page.locator(this.loyal_segmentation_content_avg_spending_value)).toHaveText(data.avg_spending);
    // -- tips box
    await this.validateLoyalCustomerTipsSegmentationData();
    // link
    await expect(this.page.locator(this.loyal_segmentation_create_promotion_link)).toBeVisible();
}

// pelanggan berani bayar mahal
async validateBraveCustomerSegmentationData(data){
    // -- header
    await this.validateBraveCustomerSegmentationHeader();
    await expect(this.page.locator(this.brave_segmentation_percentage_value)).toHaveText(data.percentage);
    // -- content
    await this.page.waitForSelector(this.brave_segmentation_content_total_customer_label);
    await expect(this.page.locator(this.brave_segmentation_content_total_customer_label)).toHaveText('Jumlah Pelanggan');
    await expect(this.page.locator(this.brave_segmentation_content_total_customer_value)).toHaveText(data.total_order);
    await expect(this.page.locator(this.brave_segmentation_content_avg_trx_label)).toHaveText('Rata-rata Transaksi per bulan');
    await expect(this.page.locator(this.brave_segmentation_content_avg_trx_value)).toHaveText(data.avg_trx);
    await expect(this.page.locator(this.brave_segmentation_content_avg_spending_label)).toHaveText('Rata-rata Uang Dikeluarkan');
    await expect(this.page.locator(this.brave_segmentation_content_avg_spending_value)).toHaveText(data.avg_spending);
    // -- tips box
    await this.validateBraveCustomerTipsSegmentationData();
    // link
    await expect(this.page.locator(this.brave_segmentation_create_promotion_link)).toBeVisible();
}

// pelanggan rutin belanja
async validateRoutineCustomerSegmentationData(data){
    // -- header
    await this.validateRoutineCustomerSegmentationHeader();
    await expect(this.page.locator(this.routine_segmentation_percentage_value)).toHaveText(data.percentage);
    // -- content
    await this.page.waitForSelector(this.routine_segmentation_content_total_customer_label);
    await expect(this.page.locator(this.routine_segmentation_content_total_customer_label)).toHaveText('Jumlah Pelanggan');
    await expect(this.page.locator(this.routine_segmentation_content_total_customer_value)).toHaveText(data.total_order);
    await expect(this.page.locator(this.routine_segmentation_content_avg_trx_label)).toHaveText('Rata-rata Transaksi per bulan');
    await expect(this.page.locator(this.routine_segmentation_content_avg_trx_value)).toHaveText(data.avg_trx);
    await expect(this.page.locator(this.routine_segmentation_content_avg_spending_label)).toHaveText('Rata-rata Uang Dikeluarkan');
    await expect(this.page.locator(this.routine_segmentation_content_avg_spending_value)).toHaveText(data.avg_spending);
    // -- tips box
    await this.validateRoutineCustomerTipsSegmentationData();
    // link
    await expect(this.page.locator(this.routine_segmentation_create_promotion_link)).toBeVisible();
}

// pelanggan baru
async validateNewCustomerSegmentationData(data){
    // -- header
    await this.validateNewCustomerSegmentationHeader();
    await expect(this.page.locator(this.new_segmentation_percentage_value)).toHaveText(data.percentage);
    // -- content
    await this.page.waitForSelector(this.new_segmentation_content_total_customer_label);
    await expect(this.page.locator(this.new_segmentation_content_total_customer_label)).toHaveText('Jumlah Pelanggan');
    await expect(this.page.locator(this.new_segmentation_content_total_customer_value)).toHaveText(data.total_order);
    await expect(this.page.locator(this.new_segmentation_content_avg_trx_label)).toHaveText('Rata-rata Transaksi per bulan');
    await expect(this.page.locator(this.new_segmentation_content_avg_trx_value)).toHaveText(data.avg_trx);
    await expect(this.page.locator(this.new_segmentation_content_avg_spending_label)).toHaveText('Rata-rata Uang Dikeluarkan');
    await expect(this.page.locator(this.new_segmentation_content_avg_spending_value)).toHaveText(data.avg_spending);
    // -- tips box
    await this.validateNewCustomerTipsSegmentationData();
    // link
    await expect(this.page.locator(this.new_segmentation_create_promotion_link)).toBeVisible();
}

// pelanggan lama tak transaksi
async validateStaleCustomerSegmentationData(data){
    // -- header
    await this.validateStaleCustomerSegmentationHeader();
    await expect(this.page.locator(this.stale_segmentation_percentage_value)).toHaveText(data.percentage);
    // -- content
    await this.page.waitForSelector(this.stale_segmentation_content_total_customer_label);
    await expect(this.page.locator(this.stale_segmentation_content_total_customer_label)).toHaveText('Jumlah Pelanggan');
    await expect(this.page.locator(this.stale_segmentation_content_total_customer_value)).toHaveText(data.total_order);
    await expect(this.page.locator(this.stale_segmentation_content_avg_trx_label)).toHaveText('Rata-rata Transaksi per bulan');
    await expect(this.page.locator(this.stale_segmentation_content_avg_trx_value)).toHaveText(data.avg_trx);
    await expect(this.page.locator(this.stale_segmentation_content_avg_spending_label)).toHaveText('Rata-rata Uang Dikeluarkan');
    await expect(this.page.locator(this.stale_segmentation_content_avg_spending_value)).toHaveText(data.avg_spending);
    // -- tips box
    await this.validateStaleCustomerTipsSegmentationData();
    // link
    await expect(this.page.locator(this.stale_segmentation_create_promotion_link)).toBeVisible();
}

// pelanggan biasa
async validateRegularSegmentationData(data){
    // -- header
    await this.validateRegularCustomerSegmentationHeader();
    await expect(this.page.locator(this.regular_segmentation_percentage_value)).toHaveText(data.percentage);
    // -- content
    await this.page.waitForSelector(this.regular_segmentation_content_total_customer_label);
    await expect(this.page.locator(this.regular_segmentation_content_total_customer_label)).toHaveText('Jumlah Pelanggan');
    await expect(this.page.locator(this.regular_segmentation_content_total_customer_value)).toHaveText(data.total_order);
    await expect(this.page.locator(this.regular_segmentation_content_avg_trx_label)).toHaveText('Rata-rata Transaksi per bulan');
    await expect(this.page.locator(this.regular_segmentation_content_avg_trx_value)).toHaveText(data.avg_trx);
    await expect(this.page.locator(this.regular_segmentation_content_avg_spending_label)).toHaveText('Rata-rata Uang Dikeluarkan');
    await expect(this.page.locator(this.regular_segmentation_content_avg_spending_value)).toHaveText(data.avg_spending);
    // -- tips box
    await this.validateRegularCustomerTipsSegmentationData();
    // link
    await expect(this.page.locator(this.regular_segmentation_create_promotion_link)).toBeVisible();
}

// Tips pelanggan terbaik
async validateBestCustomerTipsSegmentationData(){
    const content = ''
    // -- tips box
    await this.page.waitForSelector(this.best_segmentation_tips);
    await expect(this.page.locator(this.best_segmentation_tips_icon)).toBeVisible();
    await expect(this.page.locator(this.best_segmentation_tips_title)).toHaveText('Info tambahan:');
    await expect(this.page.locator(this.best_segmentation_tips_content)).toHaveText(content);
}

// Tips pelanggan setia
async validateLoyalCustomerTipsSegmentationData(){
    const content = ''
    // -- tips box
    await this.page.waitForSelector(this.loyal_segmentation_tips);
    await expect(this.page.locator(this.loyal_segmentation_tips_icon)).toBeVisible();
    await expect(this.page.locator(this.loyal_segmentation_tips_title)).toHaveText('Info tambahan:');
    await expect(this.page.locator(this.loyal_segmentation_tips_content)).toHaveText(content);
}

// Tips pelanggan berani bayar mahal
async validateBraveCustomerTipsSegmentationData(){
    const content = ''
    // -- tips box
    await this.page.waitForSelector(this.brave_segmentation_tips);
    await expect(this.page.locator(this.brave_segmentation_tips_icon)).toBeVisible();
    await expect(this.page.locator(this.brave_segmentation_tips_title)).toHaveText('Info tambahan:');
    await expect(this.page.locator(this.brave_segmentation_tips_content)).toHaveText(content);
}

// Tips pelanggan rutin transaksi
async validateRoutineCustomerTipsSegmentationData(){
    const content = ''
    // -- tips box
    await this.page.waitForSelector(this.routine_segmentation_tips);
    await expect(this.page.locator(this.routine_segmentation_tips_icon)).toBeVisible();
    await expect(this.page.locator(this.routine_segmentation_tips_title)).toHaveText('Info tambahan:');
    await expect(this.page.locator(this.routine_segmentation_tips_content)).toHaveText(content);
}

// Tips pelanggan baru
async validateNewCustomerTipsSegmentationData(){
    const content = ''
    // -- tips box
    await this.page.waitForSelector(this.new_segmentation_tips);
    await expect(this.page.locator(this.new_segmentation_tips_icon)).toBeVisible();
    await expect(this.page.locator(this.new_segmentation_tips_title)).toHaveText('Info tambahan:');
    await expect(this.page.locator(this.new_segmentation_tips_content)).toHaveText(content);
}

// Tips pelanggan lama tidak transaksi
async validateStaleCustomerTipsSegmentationData(){
    const content = ''
    // -- tips box
    await this.page.waitForSelector(this.stale_segmentation_tips);
    await expect(this.page.locator(this.stale_segmentation_tips_icon)).toBeVisible();
    await expect(this.page.locator(this.stale_segmentation_tips_title)).toHaveText('Info tambahan:');
    await expect(this.page.locator(this.stale_segmentation_tips_content)).toHaveText(content);
}

// Tips pelanggan biasa
async validateRegularCustomerTipsSegmentationData(){
    const content = ''
    // -- tips box
    await this.page.waitForSelector(this.regular_segmentation_tips);
    await expect(this.page.locator(this.regular_segmentation_tips_icon)).toBeVisible();
    await expect(this.page.locator(this.regular_segmentation_tips_title)).toHaveText('Info tambahan:');
    await expect(this.page.locator(this.regular_segmentation_tips_content)).toHaveText(content);
}

// pelanggan terbaik
async validateNoDataForBestCustomerSegmentation(){
    // -- header
    await this.validateBestCustomerSegmentationHeader();
    await expect(this.page.locator(this.best_segmentation_percentage_value)).toHaveText('0');
    // -- content
    await this.page.waitForSelector(this.best_segmentation_content_no_data_title);
    // -- no data
    await expect(this.page.locator(this.best_segmentation_content_no_data_title)).toHaveText('Tidak ada data');
    await expect(this.page.locator(this.best_segmentation_content_no_data_subtitle )).toHaveText('Belum ada pelangganmu yang masuk kategori ini.');
}

// NO DATA pelanggan terbaik
async validateNoDataForBestCustomerSegmentation(){
    // -- header
    await this.validateBestCustomerSegmentationHeader();
    await expect(this.page.locator(this.best_segmentation_percentage_value)).toHaveText('0');
    // -- content
    await this.page.waitForSelector(this.best_segmentation_content_no_data_title);
    // -- no data
    await expect(this.page.locator(this.best_segmentation_content_no_data_title)).toHaveText('Tidak ada data');
    await expect(this.page.locator(this.best_segmentation_content_no_data_subtitle )).toHaveText('Belum ada pelangganmu yang masuk kategori ini.');
}

// NO DATA pelanggan setia
async validateNoDataForLoyalCustomerSegmentation(){
    // -- header
    await this.validateLoyalCustomerSegmentationHeader();
    await expect(this.page.locator(this.loyal_segmentation_percentage_value)).toHaveText('0');
    // -- content
    await this.page.waitForSelector(this.loyal_segmentation_content_no_data_title);
    // -- no data
    await expect(this.page.locator(this.loyal_segmentation_content_no_data_title)).toHaveText('Tidak ada data');
    await expect(this.page.locator(this.loyal_segmentation_content_no_data_subtitle )).toHaveText('Belum ada pelangganmu yang masuk kategori ini.');
}

// NO DATA pelanggan berani bayar mahal
async validateNoDataForBraveCustomerSegmentation(){
    // -- header
    await this.validateBraveCustomerSegmentationHeader();
    await expect(this.page.locator(this.brave_segmentation_percentage_value)).toHaveText('0');
    // -- content
    await this.page.waitForSelector(this.brave_segmentation_content_no_data_title);
    // -- no data
    await expect(this.page.locator(this.brave_segmentation_content_no_data_title)).toHaveText('Tidak ada data');
    await expect(this.page.locator(this.brave_segmentation_content_no_data_subtitle )).toHaveText('Belum ada pelangganmu yang masuk kategori ini.');
}

// NO DATA pelanggan rutin transaksi
async validateNoDataForRoutineCustomerSegmentation(){
    // -- header
    await this.validateRoutineCustomerSegmentationHeader();
    await expect(this.page.locator(this.routine_segmentation_percentage_value)).toHaveText('0');
    // -- content
    await this.page.waitForSelector(this.routine_segmentation_content_no_data_title);
    // -- no data
    await expect(this.page.locator(this.routine_segmentation_content_no_data_title)).toHaveText('Tidak ada data');
    await expect(this.page.locator(this.routine_segmentation_content_no_data_subtitle )).toHaveText('Belum ada pelangganmu yang masuk kategori ini.');
}

// NO DATA pelanggan baru
async validateNoDataForNewCustomerSegmentation(){
    // -- header
    await this.validateNewCustomerSegmentationHeader();
    await expect(this.page.locator(this.new_segmentation_percentage_value)).toHaveText('0');
    // -- content
    await this.page.waitForSelector(this.new_segmentation_content_no_data_title);
    // -- no data
    await expect(this.page.locator(this.new_segmentation_content_no_data_title)).toHaveText('Tidak ada data');
    await expect(this.page.locator(this.new_segmentation_content_no_data_subtitle )).toHaveText('Belum ada pelangganmu yang masuk kategori ini.');
}

// NO DATA pelanggan baru
async validateNoDataForStaleCustomerSegmentation(){
    // -- header
    await this.validateStaleCustomerSegmentationHeader();
    await expect(this.page.locator(this.stale_segmentation_percentage_value)).toHaveText('0');
    // -- content
    await this.page.waitForSelector(this.stale_segmentation_content_no_data_title);
    // -- no data
    await expect(this.page.locator(this.stale_segmentation_content_no_data_title)).toHaveText('Tidak ada data');
    await expect(this.page.locator(this.stale_segmentation_content_no_data_subtitle )).toHaveText('Belum ada pelangganmu yang masuk kategori ini.');
}

// NO DATA pelanggan biasa
async validateNoDataForRegularCustomerSegmentation(){
    // -- header
    await this.validateRegularCustomerSegmentationHeader();
    await expect(this.page.locator(this.regular_segmentation_percentage_value)).toHaveText('0');
    // -- content
    await this.page.waitForSelector(this.regular_segmentation_content_no_data_title);
    // -- no data
    await expect(this.page.locator(this.regular_segmentation_content_no_data_title)).toHaveText('Tidak ada data');
    await expect(this.page.locator(this.regular_segmentation_content_no_data_subtitle )).toHaveText('Belum ada pelangganmu yang masuk kategori ini.');
}

async validateNoCustomerData(){
    await this.page.waitForSelector(this.add_marketplace_button);
    await expect(this.page.locator(this.no_data_image)).toBeVisible();
    await expect(this.page.locator(this.no_data_text)).toHaveText('Belum ada data order, mulai berjualan atau impor data order dari toko online Kamu.');
    await expect(this.page.locator(this.add_marketplace_button)).toHaveText('Koneksi Toko Online');
    await expect(this.page.locator(this.import_order_data_button + ' span')).toHaveText('Impor Data Order')
    await expect(this.page.locator(this.add_marketplace_button)).toBeEnabled();
    await expect(this.page.locator(this.import_order_data_button)).toBeEnabled();
}

async verifySegmentationLearnMoreLink() {
    // Verify learn more link on customer segmentations page
    await this.page.waitForSelector(this.notification_seller_academy_text_link);
    await expect(this.page.locator(this.notification_seller_academy_text)).toHaveText("Segmentasi pelanggan yang diolah dari data transaksi pembelimu.");
    await expect(this.page.locator(this.notification_seller_academy_text_link)).toBeVisible();
    await expect(this.page.locator(this.notification_seller_academy_text_link)).toHaveText("BACA LEBIH LANJUT");
}

async AccessSegmentationLearnMoreTextLink() {
    // Verify learn more link on customer segmentations page
    const link = 'https://help.melaka.app/';
    await this.verifySegmentationLearnMoreLink()
    await this.page.click(this.notification_seller_academy_text_link);
    await expect(this.page).toHaveURL(link,{timeout:10000});
}

}

module.exports = {CustomerAnalysis_SegmentationPage};