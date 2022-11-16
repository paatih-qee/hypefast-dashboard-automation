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
    this.link_back_to_webinar = '[data-testid="details-event__text-link__back-to-webinar"]';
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
    this.details_events_share_via_whatsapp_button = '[data-testid="details-event__button__register-webinar"]';
    this.details_events_share_via_email_button = '[data-testid="details-event__button__register-webinar"]';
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
    this.popup_login_register_text_link = '[data-testid="event_detail_login_popup__link__register"]';
    // popup register form
    this.popup_register_page_description = '[data-testid="event_detail_register_popup__text__register-popup-description"]';
    this.popup_register_title_text = '[data-testid="event_detail_register_popup__text__title"]';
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
    this.popup_success_participate_close_icon = '[data-testid="success-participate-popup__icon__close"]';
    this.popup_success_participate_title = '[data-testid="success-participate-popup__text__title"]';
    this.popup_success_participate_content = '[data-testid="success-participate-popup__text__content"]';
    this.popup_success_participate_kembali_button = '[data-testid="success-participate-popup__button__back"]';
}

async goToEventDetailsListsPage(id) {
    const pageUrl = this.url + '/detail-webinar' + id;
    await this.page.goto(pageUrl);
}

async validateEventDetailsPageTitle(){
    await expect(this.page.locator(this.link_back_to_webinar)).toBeVisible();
    await expect(this.page.locator(this.detail_event_page_title)).toBeVisible();
}

async validateEventDetailsAsGuest(data_events){
    // validate header
    await this.header.validateHeader();
    // validate as non participant
    await this.page.validateEventDetailsAsNonParticipant(data_events);
}

async validateEventDetailsAsNonParticipant(data_events){
    // setup date format
    var start_time = dateFormater.formatTime(data_events.start_time);
    var end_time = dateFormater.formatTime(data_events.end_time);
    var date = dateFormater.formatDate(data_events.start_time);
    var time = start_time + ' - ' + end_time;
    // validate header and page title
    await this.page.validateEventDetailsPageTitle();
    // validate event details
    await expect(this.page.locator(this.details_events_banner_img)).toBeVisible();
    await expect(this.page.locator(this.details_events_gratis_labels)).toHaveText('GRATIS');
    await expect(this.page.locator(this.details_events_title)).toHaveText(data_events.title);
    await expect(this.page.locator(this.details_events_description_title)).toHaveText('Tentang Webinar');
    await expect(this.page.locator(this.details_events_description)).toHaveText(data_events.description);
    await expect(this.page.locator(this.details_events_location_title)).toHaveText('Lokasi');
    await expect(this.page.locator(this.details_events_zoom_link)).toHaveText('Zoom Link: Link diberikan setelah mendaftar webinar');
    await expect(this.page.locator(this.details_events_datetime_title)).toHaveText('Tanggal & Waktu');
    await expect(this.page.locator(this.details_events_date)).toHaveText(date);
    await expect(this.page.locator(this.details_events_time)).toHaveText(time);
    await expect(this.page.locator(this.details_events_add_to_calendar_button)).not.toBeVisible();
    await expect(this.page.locator(this.details_events_daftar_webinar_button)).toBeEnabled();
    await expect(this.page.locator(this.details_events_share_via_whatsapp_button)).toBeEnabled();
    await expect(this.page.locator(this.details_events_share_via_email_button)).toBeEnabled();
}

async validateEventDetailsAsParticipant(data_events){
    // setup date format
    var start_time = dateFormater.formatTime(data_events.start_time);
    var end_time = dateFormater.formatTime(data_events.end_time);
    var date = dateFormater.formatDate(data_events.start_time);
    var time = start_time + ' - ' + end_time;
    // validate header and page title
    await this.page.validateEventDetailsPageTitle();
    // validate event details
    await expect(this.page.locator(this.details_events_banner_img)).toBeVisible();
    await expect(this.page.locator(this.details_events_gratis_labels)).toHaveText('GRATIS');
    await expect(this.page.locator(this.details_events_title)).toHaveText(data_events.title);
    await expect(this.page.locator(this.details_events_description_title)).toHaveText('Tentang Webinar');
    await expect(this.page.locator(this.details_events_description)).toHaveText(data_events.description);
    await expect(this.page.locator(this.details_events_location_title)).toHaveText('Lokasi');
    await expect(this.page.locator(this.details_events_zoom_link)).toHaveText('Zoom Link: ' + data_events.link);
    await expect(this.page.locator(this.details_events_datetime_title)).toHaveText('Tanggal & Waktu');
    await expect(this.page.locator(this.details_events_date)).toHaveText(date);
    await expect(this.page.locator(this.details_events_time)).toHaveText(time);
    await expect(this.page.locator(this.details_events_add_to_calendar_button)).toBeEnabled();
    await expect(this.page.locator(this.details_events_already_participate)).toHaveText('Anda sudah terdaftar di Webinar ini');
    await expect(this.page.locator(this.details_events_share_via_whatsapp_button)).toBeEnabled();
    await expect(this.page.locator(this.details_events_share_via_email_button)).toBeEnabled();
}

async clickDaftarWebinar(){
    await this.page.click(this.details_events_daftar_webinar_button);
}

async clickShareViaWhatsapp(){
    await this.page.click(this.details_events_share_via_whatsapp_button);
    await expect(this.page).toHaveURL(/.*\/whatsapp/);
}

async clickShareViaEmail(){
    await this.page.click(this.details_events_share_via_email_button);
    await expect(this.page).toHaveURL(/.*\/email/);
}

async clickAddToCalendar(){
    await this.page.click(this.details_events_add_to_calendar_button);
    await expect(this.page).toHaveURL(/.*\/calendar/);
}

async validateSnackbarSuccessParticipating(){
    await this.page.waitForTimeout(3000);
    await this.page.waitForSelector(this.success_participate_snackbar);
    await expect(this.page.locator(this.success_participate_snackbar)).toHaveText('Hore! Pendaftaran ke Webinar ini berhasil.');
}

async validateLoginPopup(){
    await this.page.waitForSelector(this.popup_login_title_text);
    await expect(this.page.locator(this.popup_login_title_text)).toHaveText('Login');
}

async validateRegisterPopup(){
    await this.page.waitForSelector(this.popup_register_title_text);
    await expect(this.page.locator(this.popup_register_title_text)).toHaveText('Register');
}

async loginWithValidCredentials(email, password) {
    await this.page.validateLoginPopup();
    await this.page.click(this.popup_login_email_text_field);
    await this.page.fill(this.popup_login_email_text_field, await email);
    await this.page.click(this.popup_login_kata_sandi_text_field);
    await this.page.fill(this.popup_login_kata_sandi_text_field, await password);
    await this.page.click(this.popup_login_button);
    const cookies = await this.page.context().cookies();
    await expect(this.page).toHaveURL(/.*\//);
}

async failedLoginWithInvalidCredentials() {
    // assert invalid email and password
    await this.page.fill(this.popup_login_email_text_field, "invalid@mail.com");
    await this.page.fill(this.popup_login_kata_sandi_text_field, "inva");
    await this.page.click(this.popup_login_login_button);
    await expect(this.page.locator(this.popup_login_email_error_message)).toContainText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.popup_login_email_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.popup_login_kata_sandi_error_message)).toContainText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.popup_login_kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
}

async goToRegisterFromLoginPage() {
    await this.page.click(this.popup_login_register_text_link);
    await expect(this.page).toHaveURL(/.*\/register/);
}

async registerToParticipatingEvents(user) {
    await this.page.validateLoginPopup();
    await this.page.goToRegisterFromLoginPage();
    await this.page.validateRegisterPopup();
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
    await this.page.click(this.popup_register_daftar_sekarang_button);
}

async failedregisterToParticipatingEvents(user) {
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
    await expect(this.page.locator(this.popup_register_email_error_message)).toContainText('Email sudah terdaftar.');
    await expect(this.page.locator(this.popup_register_email_error_message)).toHaveAttribute('class', /text-red-R700/);
}

}
module.exports = {EventsDetailsPage};