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
    this.page = newPage === 'No New Tab' ? this.page : newPage
    await expect(this.page.locator(this.link_back_to_webinar)).toBeVisible({timeout:15000});
    // await expect(this.page.locator(this.detail_event_page_title)).toBeVisible(); https://hypefast-it.atlassian.net/browse/SAAS-1688
}

async validateEventDetailsAsGuest(newPage,data_events){
    // validate header
    await this.header.validateHeaderAsGuest();
    // validate as non participant
    await this.validateEventDetailsAsNonParticipant(newPage, data_events);
}

async validateEventDetailsAsLoginUserNonParticipant(newPage, data_events){
    // this.page = newPage === 'Guest' ? this.page : newPage
    // validate header
    // await this.header.validateNoHeader(); https://hypefast-it.atlassian.net/browse/SAAS-1688
    // validate as non participant
    await this.validateEventDetailsAsNonParticipant(newPage, data_events);
}

async validateEventDetailsAsNonParticipant(newTab = 'No New Tab', data_events){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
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

async validateEventDetailsAsParticipant(newTab = 'No New Tab', data_events){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    // this.page = newPage === 'Guest' ? this.page : newPage
    // setup date format
    var start_time = dateFormater.formatTime(data_events.start_time);
    var end_time = dateFormater.formatTime(data_events.end_time);
    var date = dateFormater.formatDate(data_events.start_time);
    var time = start_time + ' - ' + end_time;
    // validate header and page title
    await this.validateEventDetailsPageTitle(newTab);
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

async validateSuccessParticipatePopupAndSeeDetails(newTab){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    // this.page = newPage === 'Guest' ? this.page : newPage
    await this.page.waitForSelector(this.popup_success_participate_title);
    const title = 'Pendaftaran webinar berhasil!';
    const content = 'Selamat! Kamu telah terdaftar sebagai peserta. Informasi webinar telah kami kirim ke alamat email Kamu.';
    await expect(this.page.locator(this.popup_success_participate_title)).toHaveText(title);
    await expect(this.page.locator(this.popup_success_participate_content)).toHaveText(content);
    await expect(this.page.locator(this.popup_success_participate_see_details_button)).toBeEnabled();
    // click see details
    await this.clickSeeDetailsAsParticipant(newTab);
}

async clickDaftarWebinar(newTab='No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await this.page.waitForSelector(this.details_events_daftar_webinar_button);
    await this.page.click(this.details_events_daftar_webinar_button);
}

async clickSeeDetailsAsParticipant(newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    await this.page.click(this.popup_success_participate_see_details_button);
    await this.page.waitForTimeout(2000);
}

async clickShareViaWhatsapp(newPage='No New Tab'){
    this.page = newPage !== 'No New Tab' ? newPage : this.page
    // this.page = newPage === 'Guest' ? this.page : newPage;
    const [newTab] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.details_events_share_via_whatsapp_button)
    ]);
    const url = await newTab.url();
    expect(url).toContain("https://api.whatsapp.com/send/?text=Yuk%2C+gabung+ke+webinar+menarik+dari+Melaka.App");
}

async clickShareViaEmail(newPage='No New Tab'){
    this.page = newPage !== 'No New Tab' ? newPage : this.page
    // this.page = newPage === 'Guest' ? this.page : newPage;
    await this.page.click(this.details_events_share_via_email_button);
}

async clickAddToCalendar(newPage='No New Tab'){
    this.page = newPage !== 'No New Tab' ? newPage : this.page
    // this.page = newPage === 'Guest' ? this.page : newPage;
    const [newTab] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.details_events_add_to_calendar_button)
    ]);
    const url = await newTab.url();
    try {
        expect(url).toContain("https://accounts.google.com/");
    } catch (err) {
        expect(url).toContain("https://workspace.google.com/products/calendar");
    }
}

async validateSnackbarSuccessParticipating(newPage='No New Tab'){
    this.page = newPage !== 'No New Tab' ? newPage : this.page
    // this.page = newPage === 'Guest' ? this.page : newPage
    await this.page.waitForTimeout(5000);
    await this.page.waitForSelector(this.success_participate_snackbar);
    await expect(this.page.locator(this.success_participate_snackbar)).toHaveText('Hore! Pendaftaran ke Webinar ini berhasil.');
}

}
module.exports = {EventsDetailsPage};