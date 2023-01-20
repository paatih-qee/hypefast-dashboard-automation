const { expect } = require("@playwright/test");
const {LandingPage} = require('./LandingPage');
const dateFormater = require('./../../helper/dateFormater');

class EventsDetailsPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
    this.header = new LandingPage(this.page);
    // link back to webinar
    this.link_back_to_webinar = 'text="Kembali ke Daftar Webinar"';
    this.detail_event_page_title = '[data-testid="details-event__text__page-title"]';
    // snackbar
    this.success_participate_snackbar = '[data-testid="details-event__snackbar__success-participate"]'
    // details events
    this.details_events_banner_img = '[data-testid="details-event__img__banner"]';
    this.details_events_gratis_labels = '[data-testid="details-event__label__label-free"]';
    this.details_events_title = '[data-testid="details-event__text__title"]';
    this.details_events_description_title = '[data-testid="details-event__text__description__title"]';
    this.details_events_description = '[data-testid="details-event__text__description"]';
    this.details_events_location_title = '[data-testid="details-event__text__location__title"]';
    this.details_events_zoom_link = '[data-testid="details-event__text__zoom-link"]';
    this.details_events_datetime_title = '[data-testid="details-event__text__datetime__title"]';
    this.details_events_date = '[data-testid="details-event__text__date"]';
    this.details_events_time = '[data-testid="details-event__text__time"]';
    this.details_events_add_to_calendar_button = '[data-testid="details-event__button__add-to-calendar"]';
    this.details_events_daftar_webinar_button = '[data-testid="details-event__button__register-webinar"]';
    this.details_events_share_via_whatsapp_button = '//a[contains(@href,"http://wa.me/?text=Yuk%2C%20")]/button'
    this.details_events_share_via_email_button = '//a[contains(@href,"mailto:?subject=Yuk%2C%20Ikuti%20Webinar%20Menarik%20dari%20Melaka%21&body=")]/button';
    this.details_events_already_participate = '[data-testid="details-event__label__already-participate"]';
    // past events labels
    this.details_events_telah_berakhir = '[data-testid="details-event__label__event-has-ended"]';
    // popup login form
    this.popup_login_page_description = '[data-testid="event_detail_login_popup__text__login-popup-description"]';
    this.popup_login_title_text = '[data-testid="event_detail_login_popup__text__title"]';
    this.popup_login_email_text_field = '[data-testid="event_detail_login_popup__field__email"]';
    this.popup_login_email_error_message = '[data-testid="event_detail_login_popup__field__email__error"]';
    this.popup_login_kata_sandi_text_field = '[data-testid="event_detail_login_popup__field__password"]';
    this.popup_login_kata_sandi_error_message = '[data-testid="event_detail_login_popup__field__password__error"]';
    this.popup_login_kata_sandi_eye_icon = '[data-testid="event_detail_login_popup__icon__eye-password"]';
    this.popup_login_forgot_password_text_link = '[data-testid="event_detail_login_popup__link__forgot-password"]';
    this.popup_login_button = '[data-testid="event_detail_login_popup__button__login"]';
    this.popup_login_register_text_link = '[data-testid="event_detail_login_popup__link__register"] > button > span';
    // popup register form
    this.popup_register_page_description = '[data-testid="event_detail_register_popup__text__register-popup-description"]';
    this.popup_register_title_text = '[data-testid="event_detail_login_popup__text__title"]';
    this.popup_register_nama_text_field = '[data-testid="event_detail_register_popup__text-field__name"]';
    this.popup_register_nama_error_message = '[data-testid="event_detail_register_popup__text-field__name__error"]';
    this.popup_register_email_text_field = '[data-testid="event_detail_register_popup__text-field__email"]';
    this.popup_register_email_error_message = '[data-testid="event_detail_register_popup__text-field__email__error"]';
    this.popup_register_nomor_telepon_text_field = '[data-testid="event_detail_register_popup__text-field__phone-number"]';
    this.popup_register_nomor_telepon_error_message = '[data-testid="event_detail_register_popup__text-field__phone-number__error"]';
    this.popup_register_kata_sandi_text_field = '[data-testid="event_detail_register_popup__text-field__password"]';
    this.popup_register_kata_sandi_eye_icon= '[data-testid="event_detail_register_popup__icon__eye-password"]';
    this.popup_register_kata_sandi_error_message = '[data-testid="event_detail_register_popup__text-field__password__error"]';
    this.popup_register_konfirmasi_kata_sandi_text_field = '[data-testid="event_detail_register_popup__text-field__confirm-password"]';
    this.popup_register_konfirmasi_kata_sandi_eye_icon= '[data-testid="event_detail_register_popup__icon__eye-confirm-password"]';
    this.popup_register_konfirmasi_kata_sandi_error_message = '[data-testid="event_detail_register_popup__text-field__confirm-password__error"]';
    this.popup_register_daftar_sekarang_button = '[data-testid="event_detail_register_popup__button__sign-up"]';
    this.popup_register_syarat_dan_ketentuan_link = '[data-testid="event_detail_register_popup__text-link__tnc"]';
    this.popup_register_masuk_link = '[data-testid="event_detail_register_popup__text-link__login"]';
    // popup success register webinar
    this.popup_success_participate_close_icon = '[data-testid="success-participate__close"]';
    this.popup_success_participate_title = 'span[data-testid="success-participate"] >> nth=0';
    this.popup_success_participate_content = 'span[data-testid="success-participate"] >> nth=1';
    this.popup_success_participate_see_details_button = 'button[data-testid="success-participate"]';
}

async goToEventDetailsListsPage(id) {
    const pageUrl = this.url + '/detail-webinar' + id;
    await this.page.goto(pageUrl);
}

async validateEventDetailsPageTitle(newPage){
    this.page = newPage === 'Guest' ? this.page : newPage
    await expect(this.page.locator(this.link_back_to_webinar)).toBeVisible();
    // await expect(this.page.locator(this.detail_event_page_title)).toBeVisible(); https://hypefast-it.atlassian.net/browse/SAAS-1688
}

async validateEventDetailsAsGuest(data_events){
    // validate header
    await this.header.validateHeader();
    // validate as non participant
    await this.validateEventDetailsAsNonParticipant('Guest', data_events);
}

async validateEventDetailsAsLoginUserNonParticipant(newPage, data_events){
    this.page = newPage === 'Guest' ? this.page : newPage
    // validate header
    // await this.header.validateNoHeader(); https://hypefast-it.atlassian.net/browse/SAAS-1688
    // validate as non participant
    await this.validateEventDetailsAsNonParticipant(newPage, data_events);
}

async validateEventDetailsAsNonParticipant(newPage, data_events){
    this.page = newPage === 'Guest' ? this.page : newPage
    // setup date format
    var start_time = dateFormater.formatTime(data_events.start_time);
    var end_time = dateFormater.formatTime(data_events.end_time);
    var date = dateFormater.formatDate(data_events.start_time);
    var time = start_time + ' - ' + end_time;
    // validate header and page title
    await this.page.waitForSelector(this.link_back_to_webinar);
    await expect(this.page.locator(this.link_back_to_webinar)).toBeVisible();
    // validate event details
    await expect(this.page.locator(this.details_events_banner_img)).toBeVisible();
    await expect(this.page.locator(this.details_events_gratis_labels)).toHaveText('GRATIS');
    await expect(this.page.locator(this.details_events_title)).toHaveText(data_events.title);
    await expect(this.page.locator(this.details_events_description_title)).toHaveText('Tentang Webinar');
    await expect(this.page.locator(this.details_events_description)).toHaveText(data_events.description);
    await expect(this.page.locator(this.details_events_location_title)).toHaveText('Lokasi');
    await expect(this.page.locator(this.details_events_zoom_link)).toHaveText('Link: Link diberikan setelah mendaftar webinar');
    await expect(this.page.locator(this.details_events_datetime_title)).toHaveText('Tanggal & Waktu');
    await expect(this.page.locator(this.details_events_date)).toHaveText(date);
    await expect(this.page.locator(this.details_events_time)).toHaveText(time);
    const calendar = await this.page.locator(this.details_events_add_to_calendar_button).isVisible();
    await expect(calendar).toBeFalsy();
    await expect(this.page.locator(this.details_events_daftar_webinar_button)).toBeEnabled();
    await expect(this.page.locator(this.details_events_share_via_whatsapp_button)).toBeEnabled();
    await expect(this.page.locator(this.details_events_share_via_email_button)).toBeEnabled();
}

async validateEventDetailsAsParticipant(newPage, data_events){
    this.page = newPage === 'Guest' ? this.page : newPage
    // setup date format
    var start_time = dateFormater.formatTime(data_events.start_time);
    var end_time = dateFormater.formatTime(data_events.end_time);
    var date = dateFormater.formatDate(data_events.start_time);
    var time = start_time + ' - ' + end_time;
    // validate header and page title
    await this.validateEventDetailsPageTitle(newPage);
    // validate event details
    await expect(this.page.locator(this.details_events_banner_img)).toBeVisible();
    await expect(this.page.locator(this.details_events_gratis_labels)).toHaveText('GRATIS');
    await expect(this.page.locator(this.details_events_title)).toHaveText(data_events.title);
    await expect(this.page.locator(this.details_events_description_title)).toHaveText('Tentang Webinar');
    await expect(this.page.locator(this.details_events_description)).toHaveText(data_events.description);
    await expect(this.page.locator(this.details_events_location_title)).toHaveText('Lokasi');
    await expect(this.page.locator(this.details_events_zoom_link)).toHaveText('Link: ' + data_events.link);
    await expect(this.page.locator(this.details_events_datetime_title)).toHaveText('Tanggal & Waktu');
    await expect(this.page.locator(this.details_events_date)).toHaveText(date);
    await expect(this.page.locator(this.details_events_time)).toHaveText(time);
    await expect(this.page.locator(this.details_events_add_to_calendar_button)).toBeEnabled();
    await expect(this.page.locator(this.details_events_already_participate)).toHaveText('Anda sudah terdaftar di Webinar ini');
    await expect(this.page.locator(this.details_events_share_via_whatsapp_button)).toBeEnabled();
    await expect(this.page.locator(this.details_events_share_via_email_button)).toBeEnabled();
}

async validateSuccessParticipatePopupAndSeeDetails(newPage){
    this.page = newPage === 'Guest' ? this.page : newPage
    await this.page.waitForSelector(this.popup_success_participate_title);
    const title = 'Pendaftaran webinar berhasil!';
    const content = 'Selamat! Kamu telah terdaftar sebagai peserta. Informasi webinar telah kami kirim ke alamat email Kamu.';
    await expect(this.page.locator(this.popup_success_participate_title)).toHaveText(title);
    await expect(this.page.locator(this.popup_success_participate_content)).toHaveText(content);
    await expect(this.page.locator(this.popup_success_participate_see_details_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_success_participate_close_icon)).toBeVisible();
    // click see details
    await this.clickSeeDetailsAsParticipant(newPage);
}

async clickDaftarWebinar(newPage){
    this.page = newPage === 'Guest' ? this.page : newPage
    await this.page.waitForSelector(this.details_events_daftar_webinar_button);
    await this.page.click(this.details_events_daftar_webinar_button);
}

async clickSeeDetailsAsParticipant(newPage){
    this.page = newPage === 'Guest' ? this.page : newPage
    await this.page.click(this.popup_success_participate_see_details_button);
}

async clickShareViaWhatsapp(newPage){
    this.page = newPage === 'Guest' ? this.page : newPage;
    const [newTab] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.details_events_share_via_whatsapp_button)
    ]);
    const url = await newTab.url();
    expect(url).toContain("https://api.whatsapp.com/send/?text=Yuk%2C+gabung+ke+webinar+menarik+dari+Melaka.App");
}

async clickShareViaEmail(newPage){
    this.page = newPage === 'Guest' ? this.page : newPage;
    await this.page.click(this.details_events_share_via_email_button);
}

async clickAddToCalendar(newPage){
    this.page = newPage === 'Guest' ? this.page : newPage;
    const [newTab] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.details_events_add_to_calendar_button)
    ]);
    const url = await newTab.url();
    expect(url).toContain("https://accounts.google.com/");
}

async validateSnackbarSuccessParticipating(newPage){
    this.page = newPage === 'Guest' ? this.page : newPage
    await this.page.waitForTimeout(5000);
    await this.page.waitForSelector(this.success_participate_snackbar);
    await expect(this.page.locator(this.success_participate_snackbar)).toHaveText('Hore! Pendaftaran ke Webinar ini berhasil.');
}

async validateLoginPopup(){
    await this.page.waitForSelector(this.popup_login_title_text);
    await expect(this.page.locator(this.popup_login_title_text)).toHaveText('Login');
}

async validateRegisterPopup(){
    await this.page.waitForSelector(this.popup_register_title_text);
    await expect(this.page.locator(this.popup_register_title_text)).toHaveText('Daftar Akun');
}

async loginWithValidCredentials(email, password) {
    await this.validateLoginPopup();
    await this.page.click(this.popup_login_email_text_field);
    await this.page.fill(this.popup_login_email_text_field, await email);
    await this.page.click(this.popup_login_kata_sandi_text_field);
    await this.page.fill(this.popup_login_kata_sandi_text_field, await password);
    await this.page.click(this.popup_login_button);
    const cookies = await this.page.context().cookies();
    await expect(this.page).toHaveURL(/.*\//);
}

async failedLoginWithInvalidCredentials() {
    await this.validateLoginPopup();
    // assert invalid email and password
    await this.page.fill(this.popup_login_email_text_field, "invalid@mail.com");
    await this.page.fill(this.popup_login_kata_sandi_text_field, "inva");
    await this.page.click(this.popup_login_button);
    await expect(this.page.locator(this.popup_login_email_error_message)).toContainText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.popup_login_email_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.popup_login_kata_sandi_error_message)).toContainText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.popup_login_kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
}

async goToRegisterFromLoginPage() {
    await this.page.click(this.popup_login_register_text_link);
}

async registerToParticipatingEvents(user) {
    await this.validateLoginPopup();
    await this.goToRegisterFromLoginPage();
    await this.validateRegisterPopup();
    // fill registration form
    await this.page.click(this.popup_register_nama_text_field);
    await this.page.fill(this.popup_register_nama_text_field, await user.name);
    await this.page.click(this.popup_register_email_text_field);
    await this.page.fill(this.popup_register_email_text_field, await user.email);
    await this.page.click(this.popup_register_nomor_telepon_text_field);
    await this.page.fill(this.popup_register_nomor_telepon_text_field, await user.phone);
    await this.page.click(this.popup_register_kata_sandi_text_field);
    await this.page.fill(this.popup_register_kata_sandi_text_field, await user.password);
    await this.page.click(this.popup_register_konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.popup_register_konfirmasi_kata_sandi_text_field, await user.password);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.popup_register_daftar_sekarang_button);
}

async failedregisterToParticipatingEvents(user) {
    await this.validateLoginPopup();
    await this.goToRegisterFromLoginPage();
    await this.validateRegisterPopup();
    // fill registration form
    await this.page.click(this.popup_register_nama_text_field);
    console.log(await user.name);
    await this.page.fill(this.popup_register_nama_text_field, await user.name);
    await this.page.click(this.popup_register_email_text_field);
    await this.page.fill(this.popup_register_email_text_field, 'test_autoku@email.com');
    await this.page.click(this.popup_register_nomor_telepon_text_field);
    await this.page.fill(this.popup_register_nomor_telepon_text_field, await user.phone);
    await this.page.click(this.popup_register_kata_sandi_text_field);
    await this.page.fill(this.popup_register_kata_sandi_text_field, await user.password);
    await this.page.click(this.popup_register_konfirmasi_kata_sandi_text_field);
    await this.page.fill(this.popup_register_konfirmasi_kata_sandi_text_field, await user.password);
    await this.page.click(this.popup_register_daftar_sekarang_button);
    // await expect(this.page.locator(this.popup_register_email_error_message)).toContainText('Email sudah terdaftar.'); Defect
    // await expect(this.page.locator(this.popup_register_email_error_message)).toHaveAttribute('class', /text-red-R700/);
}

}
module.exports = {EventsDetailsPage};