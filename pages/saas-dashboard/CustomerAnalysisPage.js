const { expect } = require("@playwright/test");

class CustomerAnalysisPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
    // page title
    this.customer_analysis_page_title = '[data-testid="customer-analysis__title"]';
    this.customer_demography_tab = '[data-testid="customer-analysis__tab"] >> nth=0';
    this.customer_segmentation_tab = '[data-testid="customer-analysis__tab"] >> nth=1';
    this.import_order_data_button = '[data-testid="customer-analysis__import__button"]';
    // notification bar --> if shared component
    this.notification_seller_academy_text = '[data-testid="customer-analysis__text__notification-message"]';
    this.notification_seller_academy_text_link = '[data-testid="customer-analysis__text-link__to-seller-academy"]';
    // when no data --> if shared component
    this.no_data_image = '[data-testid="customer-analysis__no-data__image"]';
    this.no_data_text = '[data-testid="customer-analysis__no-data__text"]';
    this.import_order_data_button = '[data-testid="customer-analysis__no-data__import__button"]';
    this.tambah_toko_online_button = '[data-testid="customer-analysis__button__add-marketplace-connection"]';
    // Snackbars
    this.success_snackbar = '[data-testid="customer-analysis__snackbar__success"]';
    this.failed_snackbar = '[data-testid="customer-analysis__snackbar__failed"]';
}

async verifyHeaderCustomerInfographicPage() {
    // Verify title header on customer analysis page
    await expect(this.page.locator(this.customer_analysis_page_title)).toHaveText("Analisis Pelanggan");
}

async clickCustomerSegmentationTab(){
    await this.page.click(this.customer_segmentation_tab);
}

async clickCustomerDemographicTab(){
    await this.page.click(this.customer_demography_tab);
}

}

module.exports = {CustomerAnalysisPage};