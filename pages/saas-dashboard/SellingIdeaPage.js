const { expect } = require("@playwright/test");
const {LandingPage} = require('./LandingPage');

class SellingIdeaPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
    this.header = new LandingPage(this.page);
    // page title
    this.selling_idea_image = '[data-testid="selling-ideas__img__title"]:visible';
    this.selling_idea_page_title = '[data-testid="selling-ideas__text__title"]:visible';
    // topic list drawer
    this.selling_idea_topic_popup_title = '[data-testid="selling-ideas-topic-popup__text__title"]';
    this.selling_idea_topic_popup_close = '[data-testid="selling-ideas-topic-popup__icon__close"]';
    this.selling_idea_topic_popup_categories = '[data-testid="selling-ideas-topic-popup__text__categories]';
    this.selling_idea_topic_popup_pilih_button = '[data-testid="selling-ideas-topic-popup__button__select"]';
    // -- topic card list
    this.selling_idea_topic_popup_topic_card = '[data-testid="selling-ideas-topic-popup__button__topic-card"]';
    this.selling_idea_topic_popup_topic_title = '[data-testid="selling-ideas-topic-popup__text__topic-title"]';
    this.selling_idea_topic_popup_topic_image = '[data-testid="selling-ideas-topic-popup__image__topic-image"]';
    this.selling_idea_topic_popup_topic_label = '[data-testid="selling-ideas-topic-popup__label__topic-label"]';
    // input form
    // -- topic component
    this.selling_idea_topic_title = '[data-testid="selling-ideas__text__choose-topic"]';
    this.selling_idea_topic_image = '[data-testid="selling-ideas__link__change-topic"]';
    this.selling_idea_topic_title = '[data-testid="selling-ideas__text__topic-title"]';
    this.selling_idea_topic_image = '[data-testid="selling-ideas__image__topic-image"]';
    this.selling_idea_topic_label = '[data-testid="selling-ideas__label__topic-label"]';
    // -- tone dropdown
    this.selling_idea_tone_dropdown = '[data-testid="selling-ideas__dropdown__tone"]';
    this.selling_idea_tone_bersahabat = '[data-testid="selling-ideas__dropdown-list__tone__bersahabat"]';
    this.selling_idea_tone_mewah = '[data-testid="selling-ideas__dropdown-list__tone__mewah"]';
    this.selling_idea_tone_santai = '[data-testid="selling-ideas__dropdown-list__tone__santai"]';
    this.selling_idea_tone_professional = '[data-testid="selling-ideas__dropdown-list__tone__professional"]';
    this.selling_idea_tone_berani = '[data-testid="selling-ideas__dropdown-list__tone__berani"]';
    this.selling_idea_tone_lucu = '[data-testid="selling-ideas__dropdown-list__tone__lucu"]';
    this.selling_idea_tone_persuasif= '[data-testid="selling-ideas__dropdown-list__tone__persuasif"]';
    this.selling_idea_tone_keren = '[data-testid="selling-ideas__dropdown-list__tone__keren"]';
    this.selling_idea_tone_cerdas = '[data-testid="selling-ideas__dropdown-list__tone__cerdas"]';
    // -- info tambahan field
    this.selling_idea_additional_info_field = '[data-testid="selling-ideas__field__additional-info"]';
    this.selling_idea_additional_info_title= '[data-testid="selling-ideas__text__additional-info"]';
    this.selling_idea_additional_info_icon_toolip= '[data-testid="selling-ideas__field__additional-info__tooltip"]';
    this.selling_idea_additional_info_icon_toolip= '[data-testid="selling-ideas__field__additional-info__tooltip__message"]';
    this.selling_idea_additional_info_helper_text = '[data-testid="selling-ideas__text__additional-info__helper-text"]';
    this.selling_idea_additional_info_char_counter = '[data-testid="selling-ideas__text__additional-info__char-counter"]';
    // -- button cari ide
    this.selling_idea_cari_ide_button = '[data-testid="selling-ideas__button__search-idea"]';
    // -- processing cari ide
    this.selling_idea_loading_process = '[data-testid="selling-ideas__spinner__process-inquiry"]';
    // tnc
    this.selling_idea_tnc_popup_title = '[data-testid="selling-ideas-tnc-popup__text__title"]';
    this.selling_idea_tnc_popup_close = '[data-testid="selling-ideas-tnc-popup__icon__close"]';
    this.selling_idea_tnc_popup_content = '[data-testid="selling-ideas-tnc-popup__text__content"]';
    this.selling_idea_tnc_popup_button = '[data-testid="selling-ideas-tnc-popup__button__agree_and_continue"]';
    // result section
    this.selling_idea_result_title = '[data-testid="selling-ideas-result__text__title"]';
    // -- result
    this.selling_idea_result_text = '[data-testid="selling-ideas-result__text__result"]';
    this.selling_idea_result_placeholder = '[data-testid="selling-ideas-result__text__placeholder-result]';
    this.selling_idea_result_copy_button = '[data-testid="selling-ideas-result__button__copy"]';
    // -- guest login suggestion text
    this.selling_idea_result_login_suggestion_text = '[data-testid="selling-ideas-result__text__login-suggestion]';
    // -- quota
    this.selling_idea_result_remaining_quota_text = '[data-testid="selling-ideas-result__text__remaining_quota]';
    // -- error
    this.selling_idea_result_error_icon = '[data-testid="selling-ideas-result__icon__error';
    this.selling_idea_result_error_message = '[data-testid="selling-ideas-result__text__error_message]';
    // -- insufficient quota (red text)
    this.selling_idea_result_insufficient_quota_error = '[data-testid="selling-ideas-result__text__insufficient_error';
    // -- discalimer text link
    this.selling_idea_result_disclaimer_link = '[data-testid="selling-ideas-result__link__disclaimer"]';
    // disclaimer
    this.selling_idea_disclaimer_popup_title = '[data-testid="selling-ideas-disclaimer-popup__text__title"]';
    this.selling_idea_disclaimer_popup_content = '[data-testid="selling-ideas-disclaimer-popup__text__content"]';
    this.selling_idea_disclaimer_popup_button = '[data-testid="selling-ideas-disclaimer-popup__button__close]';
}

}
module.exports = {SellingIdeaPage};