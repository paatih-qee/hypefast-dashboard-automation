const { expect } = require("@playwright/test");
const {LandingPage} = require('./LandingPage');
const dateFormater = require('./../../helper/dateFormater');

class EventsListPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DISCOVER_URL'];
    this.header = new LandingPage(this.page);
    // page title and tab
    this.event_list_page_title = '[data-testid="event-list__text__title"]';
    this.new_event_tab = '[data-testid="event-list__tab__new-event"]';
    this.past_event_tab = '[data-testid="event-list__tab__past-event"]';
    // no events created
    this.no_event_list_title = '[data-testid="event-list__text__no-events__title"]';
    this.no_event_list_subtitle = '[data-testid="event-list__text__no-events__subtitle"]';
    // events list
    this.events_banner_img = '[data-testid="event-list__img__banner"]';
    this.events_date = '[data-testid="event-list__text__date"]';
    this.events_time = '[data-testid="event-list__text__time"]';
    this.events_title = '[data-testid="event-list__text__title"]';
    this.events_zoom_link = '[data-testid="event-list__text__zoom-link"]';
    this.events_gratis_labels = '[data-testid="event-list__label__label-free"]';
    this.events_see_details_button = '[data-testid="event-list__button__see-details"]';
    // loading spinner
    this.loading_spinner = '[data-testid="event-list__tab__new-event"]';
}

async goToEventListsPage() {
    const pageUrl = this.url + '/daftar-webinar';
    await this.page.goto(pageUrl);
}

async validateEventListPageAsLoginUser(){
    await expect(this.page.locator(this.event_list_page_title).nth(0)).toHaveText('Webinar Kami');
    await expect(this.page.locator(this.new_event_tab)).toHaveText('Baru');
}

async validateEventListPageAsGuest(newTab = 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await expect(this.page.locator(this.event_list_page_title).nth(0)).toHaveText('Webinar Kami');
    await expect(this.page.locator(this.new_event_tab)).toHaveText('Baru');
    await this.header.validateHeaderAsGuest();
}

async validateOngoingEventsList(newPage, data_events){
    this.page = newPage !== 'Guest' ? newPage : this.page

    var total_events = data_events.length;
    for (let i = 0; i < total_events; i++) {
        var date = dateFormater.formatDate(data_events[i].start_time);
        var time = dateFormater.formatTime(data_events[i].start_time);
        await expect(this.page.locator(this.events_banner_img).nth(i)).toBeVisible();
        await expect(this.page.locator(this.events_date).nth(i)).toHaveText(date);
        await expect(this.page.locator(this.events_time).nth(i)).toHaveText(time + "WIB");
        await expect(this.page.locator(this.events_title).nth(i)).toHaveText(data_events[i].title);
        await expect(this.page.locator(this.events_zoom_link).nth(i)).toHaveText('Zoom link');
        await expect(this.page.locator(this.events_gratis_labels).nth(i)).toHaveText('GRATIS');
        await expect(this.page.locator(this.events_see_details_button).nth(i)).toBeVisible();
    }
}

async validateNoOngoingEventsList(newTab= 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    // this.page = newPage === 'Guest' ? this.page : newPage
    await expect(this.page.locator(this.no_event_list_title)).toHaveText('Tidak ada event');
    await expect(this.page.locator(this.no_event_list_subtitle)).toHaveText('Silakan kembali lagi nanti.');
}

async clickLihatWebinar(newPage, events_title){
    this.page = newPage === 'Guest' ? this.page : newPage

    var events_list = await this.getEventsList(newPage);
    var index = events_list.indexOf(await events_title);
    index = index - 1
    await this.page.waitForTimeout(2000);
    await this.page.click(this.events_see_details_button+">> nth="+index.toString());
}

async getEventsList(newPage){
    this.page = newPage === 'Guest' ? this.page : newPage

    var events_list = [];
    await this.page.locator(this.events_title).first().waitFor();
    var total_list = await this.page.locator(this.events_title).count();
    // get product name in list
    for (let i = 0; i < total_list; i++)  {
        events_list.push(await this.page.locator(this.events_title).nth(i).textContent());
    }
    return events_list
}

}
module.exports = {EventsListPage};