const { expect } = require("@playwright/test");
const {LandingPage} = require('./LandingPage');
const topics = require("../../helper/topicListIndex");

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
    this.selling_idea_topic_popup_categories = '[data-testid="selling-ideas-topic-popup__text__categories"]';
    this.selling_idea_topic_popup_pilih_button = '[data-testid="selling-ideas-topic-popup__button__select"]';
    // -- topic card list
    this.selling_idea_topic_popup_topic_card = '[data-testid="selling-ideas-topic-popup__topic-card"]';
    this.selling_idea_topic_popup_topic_title = '[data-testid="selling-ideas-topic-popup-topic-popup__text__title"]';
    this.selling_idea_topic_popup_topic_image = '[data-testid="selling-ideas-topic-popup__image__topic-image"]';
    this.selling_idea_topic_popup_topic_label = '[data-testid="selling-ideas-topic-popup__label__topic-label"]';
    // input form
    // -- topic component
    this.selling_idea_topic_choose_topic = '[data-testid="selling-ideas__text__choose-topic"]';
    this.selling_idea_topic_change_topic = 'span[data-testid="selling-ideas__link__change-topic"]';
    this.selling_idea_topic_title = '[data-testid="selling-ideas__text__topic-title"]';
    this.selling_idea_topic_icon = '[data-testid="selling-ideas__image__topic-icon"]';
    this.selling_idea_topic_image = '[data-testid="selling-ideas__image__topic-image"]';
    this.selling_idea_topic_label = '[data-testid="selling-ideas__label__topic-label"]';
    // -- tone dropdown
    // this.selling_idea_tone_dropdown = '[data-testid="selling-ideas__dropdown__tone"]';
    this.selling_idea_tone_dropdown = '[data-testid="selling-ideas__dropdown__tone"]:visible'
    // this.selling_idea_tone_bersahabat = '[data-testid="selling-ideas__dropdown-list__tone__bersahabat"]';
    // this.selling_idea_tone_mewah = '[data-testid="selling-ideas__dropdown-list__tone__mewah"]';
    // this.selling_idea_tone_santai = '[data-testid="selling-ideas__dropdown-list__tone__santai"]';
    // this.selling_idea_tone_professional = '[data-testid="selling-ideas__dropdown-list__tone__professional"]';
    // this.selling_idea_tone_berani = '[data-testid="selling-ideas__dropdown-list__tone__berani"]';
    // this.selling_idea_tone_lucu = '[data-testid="selling-ideas__dropdown-list__tone__lucu"]';
    // this.selling_idea_tone_persuasif= '[data-testid="selling-ideas__dropdown-list__tone__persuasif"]';
    // this.selling_idea_tone_keren = '[data-testid="selling-ideas__dropdown-list__tone__keren"]';
    // this.selling_idea_tone_cerdas = '[data-testid="selling-ideas__dropdown-list__tone__cerdas"]';
    this.selling_idea_tone_title = 'text=Pilih Nada Bahasa';
    this.selling_idea_tone_bersahabat = 'text=Bersahabat';
    this.selling_idea_tone_mewah = 'text=Mewah';
    this.selling_idea_tone_santai = 'text=Santai';
    this.selling_idea_tone_professional = 'text=Professional';
    this.selling_idea_tone_berani = 'text=Berani';
    this.selling_idea_tone_lucu = 'text=Lucu';
    this.selling_idea_tone_persuasif= 'text=Persuasif';
    this.selling_idea_tone_keren = 'text=Keren';
    this.selling_idea_tone_cerdas = 'text=Cerdas';
    // -- info tambahan field
    this.selling_idea_additional_info_field = '[data-testid="selling-ideas__field__additional-info"]';
    this.selling_idea_additional_info_placeholder = '[data-testid="selling-ideas__field__additional-info__placeholder"]';
    this.selling_idea_additional_info_title= '[data-testid="selling-ideas__text__additional-info"]';
    this.selling_idea_additional_info_toolip_icon= '[data-testid="selling-ideas__field__additional-info__tooltip"]';
    this.selling_idea_additional_info_toolip_message= '[data-testid="selling-ideas__field__additional-info__tooltip__message"]';
    this.selling_idea_additional_info_helper_text = '[data-testid="selling-ideas__text__additional-info__helper-text"]';
    this.selling_idea_additional_info_char_counter = '[data-testid="selling-ideas__text__additional-info__char-counter"]';
    // -- button cari ide
    this.selling_idea_cari_ide_button = '[data-testid="selling-ideas__button__search-idea"]';
    // -- processing cari ide
    //this.selling_idea_loading_process = '[data-testid="selling-ideas__spinner__process-inquiry"]';
    this.selling_idea_loading_process = '.animate-spin';
    this.selling_idea_loading_image = '[data-testid="selling-ideas__spinner__loading-inquiry"]';
    this.selling_idea_loading_text = '[data-testid="selling-ideas__spinner__loading-inquiry"] ~ span';
    // tnc
    this.selling_idea_tnc_popup_title = '[data-testid="selling-ideas-tnc-popup__text__title"]';
    this.selling_idea_tnc_popup_close = '[data-testid="selling-ideas-tnc-popupicon__close"]';
    this.selling_idea_tnc_popup_content = '[data-testid="selling-ideas-tnc-popup__text__content"]';
    this.selling_idea_tnc_popup_link = '[data-testid="selling-ideas-tnc-popup__text__content-link"]';
    this.selling_idea_tnc_popup_button = '[data-testid="selling-ideas-tnc-popup__button__agree_and_continue"]';
    // result section
    this.selling_idea_result_title = '[data-testid="selling-ideas-result__text__title"]';
    // -- result
    this.selling_idea_result_text = '[data-testid="selling-ideas-result__text__result"]';
    this.selling_idea_result_placeholder = '[data-testid="selling-ideas-result__text__placeholder-result"]';
    this.selling_idea_result_copy_button = '[data-testid="selling-ideas-result__button__copy"]';
    this.selling_idea_result_copy_snackbar_positive = '[data-testid="selling-ideas__snackbar__positive"]';
    // -- guest login suggestion text
    this.selling_idea_result_login_suggestion_text = '[data-testid="selling-ideas-result__text__login-suggestion"]';
    // -- quota
    this.selling_idea_result_remaining_quota_text = '[data-testid="selling-ideas-result__text__remaining_quota"]';
    // -- error
    this.selling_idea_result_error_icon = '[data-testid="selling-ideas-result__icon__error"]';
    this.selling_idea_result_error_message = '[data-testid="selling-ideas-result__text__error_message"]';
    // -- start exploration
    this.selling_idea_result_start_explore_button = '[data-testid="selling-ideas-result__button_explore"]';
    // -- insufficient quota (red text)
    this.selling_idea_result_insufficient_quota_error = '[data-testid="selling-ideas-result__text__insufficient_error"]';
    // -- discalimer text link
    this.selling_idea_result_disclaimer_link = '[data-testid="selling-ideas-result__link__disclaimer"]';
    // disclaimer
    this.selling_idea_disclaimer_title = '[data-testid="selling-ideas-result__text__disclaimer"]';
    this.selling_idea_disclaimer_icon = '[data-testid="selling-ideas-result__icon__disclaimer"]';
    this.selling_idea_disclaimer_popup_title = 'text=Asal data berasal';
    this.selling_idea_disclaimer_popup_content = 'text=Semua data diolah oleh Artificial Intelligence dan berasal dari internet sampai dengan tahun 2021.';
    this.selling_idea_disclaimer_popup_button= 'text=Asal data berasal';
    this.hamburger_menu = '[data-testid="home__icon__hamburger-menu"]'
}

async validateNgideJualanTitle(newTab = 'No New Tab') {
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    await this.page.waitForTimeout(1000);
    const mobileview = await this.page.locator(this.hamburger_menu).isVisible();
    if (mobileview) {
        await expect(this.page.locator(this.selling_idea_image)).toBeVisible();
        await expect(this.page.locator(this.selling_idea_page_title)).toBeVisible();
    }
}

async validateShowingTopicPopup(newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await this.page.waitForSelector(this.selling_idea_topic_popup_title);
    await expect(this.page).toHaveURL(/.*\/selling-ideas/);
    await expect(this.page.locator(this.selling_idea_topic_popup_title)).toHaveText('Pilih Topik Buat Jualan Kamu!');

    var topic_lists = await topics.topicIndex();
    for (var i = 0; i < topic_lists.size; i++){
        await expect(this.page.locator(this.selling_idea_topic_popup_topic_card).nth(i)).toBeVisible();
        await expect(this.page.locator(this.selling_idea_topic_popup_topic_title).nth(i)).toHaveText(topic_lists.get(i+1));
        await expect(this.page.locator(this.selling_idea_topic_popup_topic_label).nth(i)).toBeVisible();
        await expect(this.page.locator(this.selling_idea_topic_popup_topic_image).nth(i)).toBeVisible();
    }

    var categories_lists = await topics.categoriesIndex();
    for (var i = 0; i < categories_lists.size; i++){
        await expect(this.page.locator(this.selling_idea_topic_popup_categories).nth(i)).toHaveText(categories_lists.get(i+1));
    }
}

async selectTopic(topic, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    var topic_lists = await topics.topicIndex();
    var key = Array.from(topic_lists.keys()).find(k => topic_lists.get(k) === topic);
    var index = key - 1;

    await expect(this.page.locator(this.selling_idea_topic_popup_topic_card).nth(index)).toBeVisible();
    await expect(this.page.locator(this.selling_idea_topic_popup_topic_title).nth(index)).toHaveText(topic_lists.get(key));
    await expect(this.page.locator(this.selling_idea_topic_popup_topic_label).nth(index)).toBeVisible();
    await expect(this.page.locator(this.selling_idea_topic_popup_topic_image).nth(index)).toBeVisible();

    await this.page.click(this.selling_idea_topic_popup_topic_card + `>> nth=${index}`);

    const desktop = await this.page.locator(this.selling_idea_topic_popup_pilih_button).isVisible();
    if (desktop) {
        await expect(this.page.locator(this.selling_idea_topic_popup_close)).toBeVisible();
        await this.page.click(this.selling_idea_topic_popup_pilih_button);
    }
}

async validateTopicSelected(topic, categories, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    var categories_lists = await topics.topicCategoriesIndex();
    var topic_lists = await topics.topicIndex();
    var key_topic = Array.from(topic_lists.keys()).find(k => topic_lists.get(k) === topic);
    var key_cat = Array.from(categories_lists.keys()).find(j => categories_lists.get(j) === categories);

    await this.validateNgideJualanTitle(newTab);
    await expect(this.page.locator(this.selling_idea_topic_change_topic)).toHaveText('Ide Lain');
    //await expect(this.page.locator(this.selling_idea_topic_change_topic)).toBeVisible();
    await this.validateChangeTopicLink('enabled', newTab);
    await expect(this.page.locator(this.selling_idea_topic_title)).toHaveText(topic_lists.get(key_topic));
    await expect(this.page.locator(this.selling_idea_topic_popup_topic_image)).toBeVisible();
    // Defect https://hypefast-it.atlassian.net/browse/SAAS-3216
    await expect(this.page.locator(this.selling_idea_topic_label)).toHaveText(categories_lists.get(key_cat));
}

async validateChangeTopicLink(actionability, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    if ( actionability === 'enabled'){
        await expect(this.page.locator(this.selling_idea_topic_change_topic)).toBeEnabled();
    } else if ( actionability === 'disabled' ){
        await expect(this.page.locator(this.selling_idea_topic_change_topic)).toBeDisabled();
    } else {
        throw Error('Please choose option between "enabled" and "disabled"');
    }
}

async changeTopic(newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    await this.validateChangeTopicLink('enabled', newTab);
    await this.page.click(this.selling_idea_topic_change_topic);
}

async validateToneSelected(tone, actionability, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    await this.page.waitForSelector(this.selling_idea_tone_dropdown);
    await expect(this.page.locator(`button:has-text("${tone}")`)).toHaveText(tone);
    await expect(this.page.locator(this.selling_idea_tone_title)).toBeVisible();

    if ( actionability === 'enabled'){
        await expect(this.page.locator(this.selling_idea_tone_dropdown)).toBeEnabled();
    } else if ( actionability === 'disabled' ){
        await expect(this.page.locator(this.selling_idea_tone_dropdown)).toBeDisabled();
    } else {
        throw Error('Please choose option between "enabled" and "disabled"');
    }
}

async changeTone(tone, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    await this.page.waitForSelector(this.selling_idea_tone_dropdown);
    await this.page.click(this.selling_idea_tone_dropdown);
    await this.mapToneOption(tone, newTab);
    await expect(this.page.locator(this.selling_idea_tone_dropdown)).toHaveText(tone);
    await expect(this.page.locator(this.selling_idea_tone_title)).toBeVisible();
}

async mapToneOption(tone, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    switch (tone) {
        case ('Bersahabat'):
            await this.page.click(this.selling_idea_tone_bersahabat);
            break;
        case ('Mewah'):
            await this.page.click(this.selling_idea_tone_mewah);
            break;
        case ('Santai'):
            await this.page.click(this.selling_idea_tone_santai);
            break;
        case ('Professional'):
            await this.page.click(this.selling_idea_tone_professional);
            break;
        case ('Berani'):
            await this.page.click(this.selling_idea_tone_berani);
            break;
        case ('Lucu'):
            await this.page.click(this.selling_idea_tone_lucu);
            break;
        case ('Persuasif'):
            await this.page.click(this.selling_idea_tone_persuasif);
            break;
        case ('Keren'):
            await this.page.click(this.selling_idea_tone_keren);
            break;
        case ('Cerdas'):
            await this.page.click(this.selling_idea_tone_cerdas);
            break;
        default:
            throw Error(`No ${tone} option in dropdown list`);
    }
}

async validateAdditionalInfoPlaceholder(topic, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    var topic_lists = await topics.topicIndex();
    var placeholder_lists = await topics.placeholderIndex();
    var key = Array.from(topic_lists.keys()).find(k => topic_lists.get(k) === topic);
    var placeholder = `Contoh: ${placeholder_lists.get(key)}`;
    await expect(this.page.locator(this.selling_idea_additional_info_field)).toHaveAttribute('placeholder', placeholder)
}

async inputAdditionalInfo(topic, inquiry, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    var topic_lists = await topics.topicIndex();
    var field_title_list = await topics.fieldTitleIndex();
    var key = Array.from(topic_lists.keys()).find(k => topic_lists.get(k) === topic);
    const title = field_title_list.get(key);

    await expect(this.page.locator(this.selling_idea_additional_info_title)).toHaveText(title);

    await this.page.click(this.selling_idea_additional_info_field);
    await this.page.fill(this.selling_idea_additional_info_field, inquiry);
    await this.validateHelperText(inquiry, newTab);
    await this.validateCounterText(inquiry, newTab);
    await this.validateSearchIdeasButton(inquiry, newTab);
}

async validateSearchIdeasButton(inquiry, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    var actionability = inquiry.length > 9 ? 'enabled' : 'disabled';

    if ( actionability === 'enabled'){
        await this.page.waitForTimeout(1000);
        await expect(this.page.locator(this.selling_idea_cari_ide_button)).toBeEnabled();
    } else if ( actionability === 'disabled' ){
        await expect(this.page.locator(this.selling_idea_cari_ide_button)).toBeDisabled();
    } else {
        throw Error('Please choose option between "enabled" and "disabled"');
    }
}

async clickSearchIdea(newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    await this.page.waitForSelector(this.selling_idea_cari_ide_button);
    await this.page.click(this.selling_idea_cari_ide_button);
}

async validateLoadingProcess(visibility, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    if ( visibility === 'visible'){
        await expect(this.page.locator(this.selling_idea_loading_process)).toBeVisible();
        await expect(this.page.locator(this.selling_idea_loading_process)).toHaveText('Lagi memproses idemu..');
        await expect(this.page.locator(this.selling_idea_cari_ide_button)).not.toBeVisible();
        await this.validateChangeTopicLink('disabled', newTab);
        // wait for answer
        await this.page.waitForTimeout(1000);
    } else if ( visibility === 'invisible' ){
        await expect(this.page.locator(this.selling_idea_loading_process)).not.toBeVisible();
    } else {
        throw Error('Please choose option between "visible" and "invisible"');
    }
}

async validateCounterText(inquiry, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    var total_char = inquiry.length < 240 ? inquiry.length : 240
    await expect(this.page.locator(this.selling_idea_additional_info_char_counter)).toHaveText(total_char+'/240')
}

async validateHelperText(inquiry, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    var visibility = inquiry.length > 9 ? 'invisible' : 'visible';

    if ( visibility === 'visible'){
        await expect(this.page.locator(this.selling_idea_additional_info_helper_text)).toBeVisible();
        await expect(this.page.locator(this.selling_idea_additional_info_helper_text)).toHaveText('Tulis lebih banyak untuk hasil terbaik');
    } else if ( visibility === 'invisible' ){
        await expect(this.page.locator(this.selling_idea_additional_info_helper_text)).not.toBeVisible();
    } else {
        throw Error('Inquiry is invalid');
    }
}

async validateInputAdditionalDisabled(newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    await this.page.waitForSelector(this.selling_idea_additional_info_field);
    await expect(this.page.locator(this.selling_idea_additional_info_field)).toBeDisabled();
}

async validateTooltipAdditionalInfo(newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    const content = 'Coba juga untuk masukan informasi seperti nama brand/produk, keunikan/kelebihan produknya, target pasar, dan promosi (jika ada)';

    await this.page.hover(this.selling_idea_additional_info_toolip_icon);
    await expect(this.page.locator(this.selling_idea_additional_info_toolip_message)).toHaveText(content);
}

async validateTNCPopup(newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    const title = 'Syarat dan Ketentuan';
    const url = process.env[this.env+'_SAAS_LANDINGPAGE_URL']

    await expect(this.page.locator(this.selling_idea_tnc_popup_title )).toHaveText(title);
    await expect(this.page.locator(this.selling_idea_tnc_popup_content).nth(0)).toHaveText('Saya telah membaca dan sepakat untuk terikat dengan');
    await expect(this.page.locator(this.selling_idea_tnc_popup_content).nth(1)).toHaveText('dan');
    await expect(this.page.locator(this.selling_idea_tnc_popup_content).nth(2)).toHaveText('melaka.app');
    await expect(this.page.locator(this.selling_idea_tnc_popup_link).nth(0)).toHaveText('Syarat & Ketentuan');
    await expect(this.page.locator(this.selling_idea_tnc_popup_link).nth(1)).toHaveText('Kebijakan Privasi');
    await expect(this.page.locator(this.selling_idea_tnc_popup_content + " ~ a").nth(0)).toHaveAttribute('href',`${url}/term-condition`);
    await expect(this.page.locator(this.selling_idea_tnc_popup_content + " ~ a").nth(1)).toHaveAttribute('href',`${url}/privacy-policy`);
    await expect(this.page.locator(this.selling_idea_tnc_popup_button)).toBeEnabled();
}

async agreeTNCAndContinueInquiry(){
    await this.page.click(this.selling_idea_tnc_popup_button);
}

async openTNCLink(){
    await this.page.click(this.selling_idea_tnc_popup_content + " ~ a >>nth=0");
    const newPage = await this.page.context().waitForEvent('page');
    await expect(newPage).toHaveURL(/.*\/term-condition/);
}

async openPolicyLink(){
    await this.page.click(this.selling_idea_tnc_popup_content + " ~ a >>nth=1");
    const newPage = await this.page.context().waitForEvent('page');
    await expect(newPage).toHaveURL(/.*\/privacy-policy/);
}

async validateAndCloseDisclaimerPopup(newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    const title = 'Asal data berasal';
    const content = 'Semua data diolah oleh Artificial Intelligence dan berasal dari internet sampai dengan tahun 2021.';

    await expect(this.page.locator(this.selling_idea_disclaimer_title)).toBeVisible()
    await expect(this.page.locator(this.selling_idea_disclaimer_icon)).toBeVisible();
    await this.page.click(this.selling_idea_disclaimer_icon);
    await expect(this.page.locator(this.selling_idea_disclaimer_popup_title)).toHaveText(title);
    await expect(this.page.locator(this.selling_idea_disclaimer_popup_content)).toHaveText(content);
    await this.page.click(`button:has-text("Tutup")`);
}

async validateResultSectionBeforeSubmitInquiry(user, topic, quota, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    var max_quota = process.env.MAX_QUOTA_SELLING_IDEAS
    console.log(user)

    await expect(this.page.locator(this.selling_idea_result_title)).toHaveText(topic);
    await expect(this.page.locator(this.selling_idea_result_placeholder)).toHaveText('Isi info produk diatas');
    if (user === 'Guest') {
        await expect(this.page.locator(this.selling_idea_result_login_suggestion_text)).toHaveText('Masuk ke akunmu untuk mencari ide terbaik lainnya.');
    } else if (user === 'Guest-Defect') {
        max_quota = 1
        await expect(this.page.locator(this.selling_idea_result_remaining_quota_text)).toHaveText(`Sisa kuota cari ide jualan: ${quota} dari ${max_quota}`);
    } else {
        await expect(this.page.locator(this.selling_idea_result_remaining_quota_text)).toHaveText(`Sisa kuota cari ide jualan: ${quota} dari ${max_quota}`);
    }
}

async validateResultAfterSubmitInquiry(user, topic, quota, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    await expect(this.page.locator(this.selling_idea_result_title)).toHaveText(topic);
    await expect(this.page.locator(this.selling_idea_result_text)).toBeVisible();
    if (user === 'Guest') {
        await expect(this.page.locator(this.selling_idea_result_login_suggestion_text)).toHaveText('Masuk ke akunmu untuk mencari ide terbaik lainnya.');
    } else {
        await expect(this.page.locator(this.selling_idea_result_remaining_quota_text)).toHaveText(`Sisa kuota cari ide jualan: ${quota} dari ${max_quota}`);
    }

}

async validateErrorQuotaInsufficient(user, topic, quota, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    let guest_message = 'Sisa kuota cari ide jualan telah habis. Masuk ke akunmu untuk mulai mencari ide jualan atau mulai eksplorasi Melaka.';
    let non_guest_message = 'Kamu sudah menggunakan kuota ngide 4 kali, Silakan coba lagi besok atau Kamu bisa eksplorasi ke menu Melaka lainnya loh! ';

    await expect(this.page.locator(this.selling_idea_result_title)).toHaveText(topic);
    if (user === 'Guest') {
        await expect(this.page.locator(this.selling_idea_result_insufficient_quota_error)).toHaveText(guest_message);
    } else {
        await expect(this.page.locator(this.selling_idea_result_remaining_quota_text)).toHaveText(quota);
        await expect(this.page.locator(this.selling_idea_result_insufficient_quota_error)).toHaveText(non_guest_message);
    }
    await expect(this.page.locator(this.selling_idea_result_start_explore_button)).toBeVisible();
}

async validateCopyAnswer(newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    await this.page.click(this.selling_idea_result_copy_button);
    await this.page.waitForSelector(this.selling_idea_result_copy_snackbar_positive);
    await expect(this.page.locator(this.selling_idea_result_copy_snackbar_positive)).toHaveText('Jawaban berhasil disalin!');
}

async validateErrorResult(topic, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    const improvement = process.env[this.env+'_NEW_SELLING_IDEA_FLAG']
    if (improvement == 'TRUE'){
        await this.validateNewErrorResult();
    } else {
        await this.page.waitForSelector(this.selling_idea_result_error_icon);
        await expect(this.page.locator(this.selling_idea_result_title)).toHaveText(topic);
        await expect(this.page.locator(this.selling_idea_result_error_icon)).toBeVisible();
        await expect(this.page.locator(this.selling_idea_result_error_message)).toHaveText('Terjadi kesalahan, silakan coba lagi.');
    }
}

async validateNewErrorResult(topic, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    await this.page.waitForSelector(this.selling_idea_result_error_icon);
    await expect(this.page.locator(this.selling_idea_result_title)).toHaveText(topic);
    await expect(this.page.locator(this.selling_idea_result_error_icon)).toBeVisible();
    await expect(this.page.locator(this.selling_idea_result_error_message)).toHaveText('Oops, ide belum ketemu. Silakan coba lagi!');
}

async clickExplorationButton(user, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await this.page.waitForSelector(this.selling_idea_result_start_explore_button);
    await this.page.click(this.selling_idea_result_start_explore_button);

    if (user === 'Guest') {
        await expect(this.page).toHaveURL(process.env[this.env+'_SAAS_LANDINGPAGE_URL']);
        // expect login popup
    } else {
        await expect(this.page).toHaveURL(this.url);
    }
}

async validateRandomPlaceholder(topic, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    var topic_lists = await topics.topicIndex();
    var placeholder_lists = await topics.placeholderIndex();
    var key = Array.from(topic_lists.keys()).find(k => topic_lists.get(k) === topic);
    var placeholders = placeholder_lists.get(key);

    for (let x = 0; x < 3 ; x++)  {
        try {
            const is_visible_placeholder = await this.page.locator(this.selling_idea_additional_info_field).isVisible();
            if ( is_visible_placeholder ){
                // Get the value of the "placeholder" attribute
                const placeholderValue = await this.page.locator(this.selling_idea_additional_info_field).getAttribute('placeholder');
                expect(placeholders).toContain(placeholderValue);
                await this.page.waitForTimeout(3000); // text change every 3s
            }
          } catch (error) {
            console.log("Field Not Visible");
            break;
          }
    }
}

async validateRandomLoadingText(newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    var loadingText = await topics.loadingTextIndex();

    for (let x = 0; x < 10 ; x++)  {
        try {
            const not_visible_loading_text = await this.page.locator(this.selling_idea_loading_text).isVisible();
            if ( not_visible_loading_text ){
                var loadingTextShown = await this.page.textContent(this.selling_idea_loading_text);
                var loadingTextValidation= loadingText.has(loadingTextShown);
                await expect(loadingTextValidation).toBeTruthy();
                await this.page.waitForTimeout(3000); // text change every 3s
            }
          } catch (error) {
            console.log("Already Got Answer or Timeout");
            break;
          }
    }
}

async validateNewLoadingProcess(visibility, newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    if ( visibility === 'visible'){
        await this.page.waitForSelector(this.selling_idea_loading_image);
        await expect(this.page.locator(this.selling_idea_loading_image)).toBeVisible();
        await expect(this.page.locator(this.selling_idea_loading_text)).toBeVisible();
        await expect(this.page.locator(this.selling_idea_cari_ide_button)).not.toBeVisible();
        await this.validateRandomLoadingText(newTab);
    } else if ( visibility === 'invisible' ){
        await expect(this.page.locator(this.selling_idea_loading_image)).not.toBeVisible();
        await expect(this.page.locator(this.selling_idea_loading_text)).not.toBeVisible();
    } else {
        throw Error('Please choose option between "visible" and "invisible"');
    }
}

async validateAllPlaceholder(newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    var topic_lists = await topics.topicIndex();
    var topic_categories_lists = await topics.topicCategoriesIndex();
    var field_title_list = await topics.fieldTitleIndex();
    for (var i = 0; i < topic_lists.size; i++){
        let topic = topic_lists.get(i+1);
        let category = topic_categories_lists.get(i+1);
        let title = field_title_list.get(i+1);
        await this.changeTopic(newTab);
        await this.selectTopic(topic, newTab);
        await this.validateTopicSelected(topic, category, newTab);
        await expect(this.page.locator(this.selling_idea_additional_info_title)).toHaveText(title);
        await this.validateRandomPlaceholder(topic, newTab);
    }
}
}
module.exports = {SellingIdeaPage};