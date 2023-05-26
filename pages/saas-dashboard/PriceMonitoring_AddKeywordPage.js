const { expect } = require("@playwright/test");
const dateFormater = require('../../helper/dateFormater');

class PriceMonitoring_AddKeywordPage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    // Pantau Harga Page
    // --- Add keyword pages --- //
    this.breadcrum_price_monitoring = '[data-testid="price-monitoring__text__breadcrumb"]';
    // Import Forms
    this.price_monitoring_add_keyword_page_title = '[data-testid="price-monitoring-add-keyword__text__title"]';
    // --- download section
    this.download_template_section_title = '[data-testid="price-monitoring-add-keyword__text__download-section"]';
    this.download_template_button = '[data-testid="price-monitoring-add-keyword__button__download"]';
    this.download_template_inprogress_info = '[data-testid="price-monitoring-add-keyword__text__download_inprogress"]';
    // --- template instructions section
    this.template_instruction_section_title = '[data-testid="price-monitoring-add-keyword__text__instruction-section"]';
    this.template_instructions_collapse_expand_icon = '[data-testid="price-monitoring-add-keyword__button__template-instruction"]';
    this.template_instructions = '[data-testid="price-monitoring-add-keyword__list__template-instruction"]';
    this.template_instructions_filename = '[data-testid="price-monitoring-add-keyword__template-filename"]';
    // --- upload section
    this.upload_section_title = '[data-testid="price-monitoring-add-keyword__text__upload-sections"]';
    this.upload_button = '[data-testid="price-monitoring-add-keyword__button__upload"]';
    this.uplaod_file_input ='[data-testid="price-monitoring-add-keyword__file-input"]'
    this.upload_term_hint = '[data-testid="price-monitoring-add-keyword__text__upload-terms"]';
    // --- warning notification bar
    this.import_keywords_warning__notification_bar='[data-testid="price-monitoring-add-keyword__warning-notification-bar"]';
    this.import_keywords_warning__notification_bar_title ='[data-testid="price-monitoring-add-keyword__warning-notification-bar__title"]';
    this.import_keywords_warning__notification_bar_content ='[data-testid="price-monitoring-add-keyword__warning-notification-bar__content"]';
    // Buttons
    this.submit_button = '[data-testid="price-monitoring-add-keyword__button__submit"]';
    this.cancel_button = '[data-testid="price-monitoring-add-keyword__button__cancel"]';
    // Snackbars
    this.success_snackbar = '[data-testid="price-monitoring-add-keyword__snackbar__success"]';
    this.failed_snackbar = '[data-testid="price-monitoring-add-keyword__snackbar__failed"]';




price-monitoring-add-keyword__template-filename
price-monitoring-add-keyword__file-input
price-monitoring-add-keyword__button__upload
}
}

module.exports = { PriceMonitoring_AddKeywordPage };