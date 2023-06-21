const { expect } = require("@playwright/test");
class CustomerAnalysis_ImportPage {
constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
    // page title
    this.customer_analysis_import_page_title = '[data-testid="customer-analysis_import__title"]';
    // import section title
    this.customer_analysis_import_section_title = '[data-testid="customer-analysis_import__section__title"]';
    this.customer_analysis_import_section_subtitle = '[data-testid="customer-analysis_import__section__subtitle"]';
    // chips marketplace option
    this.chips_tokopedia = '[data-testid="customer-analysis_import__tokopedia__chips"]';
    this.chips_shopee = '[data-testid="customer-analysis_import__shopee__chips"]';
    this.chips_tiktok = '[data-testid="customer-analysis_import__tiktok__chips"]';
    this.chips_melaka_market = '[data-testid="customer-analysis_import__melaka-market__chips"]';
    this.chips_shopify = '[data-testid="customer-analysis_import__shopify__chips"]';
    this.chips_offline = '[data-testid="customer-analysis_import__offline__chips"]';
    // instructions get file template
    this.get_template_instructions_tokopedia = '[data-testid="customer-analysis_import__tokopedia__instructions"]';
    this.get_template_instructions_shopee = '[data-testid="customer-analysis_import__shopee__instructions"]';
    this.get_template_instructions_tiktok = '[data-testid="customer-analysis_import__tiktok__instructions"]';
    this.get_template_instructions_melaka_market = '[data-testid="customer-analysis_import__melaka-market__instructions"]';
    this.get_template_instructions_shopify = '[data-testid="customer-analysis_import__shopify__instructions"]';
    this.get_template_instructions_offline = '[data-testid="customer-analysis_import__offline__instructions"]';
    this.download_template_offline = '[data-testid="customer-analysis_import__download__button"]';
    // import order data section
    this.import_section_title = '[data-testid="customer-analysis_import__import-order__title"]';
    this.import_section_content = '[data-testid="customer-analysis_import__import-order__content"]';
    this.upload_button = '[data-testid="customer-analysis_import__upload__button"]';
    this.filename_text = '[data-testid="customer-analysis_import__filename__text"]';
    // --- warning notification bar
    this.import_keywords_warning__notification_bar='[data-testid="customer-analysis_import__warning-notification-bar"]';
    this.import_keywords_warning__notification_bar_title ='[data-testid="customer-analysis_import__warning-notification-bar__title"]';
    this.import_keywords_warning__notification_bar_content ='[data-testid="customer-analysis_import__warning-notification-bar__content"]';
    // Buttons
    this.submit_button = '[data-testid="customer-analysis_import__button__submit"]';
    this.cancel_button = '[data-testid="customer-analysis_import__button__cancel"]';
    // Snackbars
    this.success_snackbar = '[data-testid="customer-analysis_import__snackbar__success"]';
    this.failed_snackbar = '[data-testid="customer-analysis_import__snackbar__failed"]';
}
}
module.exports = {CustomerAnalysis_ImportPage};
