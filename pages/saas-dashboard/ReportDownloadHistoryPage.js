const { expect } = require("@playwright/test");
const dateFormater = require('./../../helper/dateFormater');

class ReportDownloadHistoryPage {

    constructor(page) {
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
        // Download Report History page
        this.breadcrum_report_download_history = 'button:has-text("Riwayat Download Laporan")';
        // -- page title
        this.report_download_history_title= '[data-testid="report-download-history__title"]';
        this.report_download_history_subtile = '[data-testid="report-download-history__subtitle"]';
        // no data
        this.image_no_data = '[data-testid="report-download-history__image__empty-state"]';
        this.no_data_section_title = '[data-testid="report-download-history__title__empty-state"]';
        this.no_data_section_description = '[data-testid="report-download-history__description__empty-state"]';
        // table
        // -- header
        this.header_category = '[data-testid="report-download-history__category__header"]';
        this.header_report_name = '[data-testid="report-download-history__report-name__header"]';
        this.header_download_time = '[data-testid="report-download-history__download-time__header"]';
        // -- value
        this.category_label = '[data-testid="report-download-history__category__label"]:visible';
        this.report_name = '[data-testid="report-download-history__report-name__text"]:visible';
        this.report_period = '[data-testid="report-download-history__report-period__text"]:visible';
        this.download_time = '[data-testid="report-download-history__download-time__text"]:visible';
        // pagination
        this.data_per_page_filter = '[data-testid="report_download_history__dropdown__data-per-page-filter"]';
        // this.data_per_page_10 = '[data-testid="report_download_history__dropdown__data-per-page-filter"]>option[value="10"]';
        // this.data_per_page_20 = '[data-testid="report_download_history__dropdown__data-per-page-filter"]>option[value="20"]';
        // this.data_per_page_50 = '[data-testid="report_download_history__dropdown__data-per-page-filter"]>option[value="50"]';
        // this.data_per_page_100 = '[data-testid="report_download_history__dropdown__data-per-page-filter"]>option[value="100"]';
        this.product_list_previous_page = '[data-testid="report_download_history__icon__previous-page]';
        this.product_list_next_page = '[data-testid="report_download_history__icon__next-page]';
    }

    async validateDownloadHistoryPageTitle(){
        // top of page
        await this.page.waitForSelector(this.breadcrum_report_download_history);
        await expect(this.page.locator(this.report_download_history_title)).toHaveText('Riwayat Download Laporan');
        await expect(this.page.locator(this.report_download_history_subtile)).toHaveText('Informasi riwayat download dalam 3 bulan terakhir.');
    }

    async validateEmptyDownloadHistory(){
        await this.page.waitForSelector(this.image_no_data);
        await expect(this.page.locator(this.no_data_section_title)).toHaveText('Belum ada laporan di-download');
        await expect(this.page.locator(this.no_data_section_description)).toHaveText('Laporan yang kamu download akan ditampilkan disini.');
    }

    async validateDownloadHistoryHasData(){
        // -- header
        await this.page.waitForSelector(this.header_category);
        await expect(this.page.locator(this.header_category)).toHaveText('Kategori Laporan');
        await expect(this.page.locator(this.header_report_name)).toHaveText('Nama Laporan');
        await expect(this.page.locator(this.header_download_time)).toHaveText('Waktu Export/Download');
        // row value
        await expect(this.page.locator(this.category_label).nth(0)).toBeVisible();
        await expect(this.page.locator(this.report_name).nth(0)).toBeVisible();
        await expect(this.page.locator(this.report_period).nth(0)).toBeVisible();
        await expect(this.page.locator(this.download_time).nth(0)).toBeVisible();
    }

    async validateLatestDownloadHistory(data){
        const date = new Date();
        const currentHours = date.getHours();
        const currentMinutes = date.getMinutes();
        let today = dateFormater.formatDateWith3DigitMonth(date);
        let today_range = today + " - " + today
        let day7Ago = dateFormater.formatDateWith3DigitMonth(dateFormater.generateDateAgo(6));
        let day30Ago = dateFormater.formatDateWith3DigitMonth(dateFormater.generateDateAgo(29));
        let day7Ago_range = `${day7Ago} - ${today}`
        let day30Ago_range = `${day30Ago} - ${today}`
        let today_time = `${today} - ${currentHours.toString().padStart(2, '0')}.${currentMinutes.toString().padStart(2, '0')}`;
        let period = data.period

        switch (data.period) {
            case ('today'):
                period = today_range
                break;
            case ('7 hari terakhir'):
                period = day7Ago_range
                break;
            case ('30 hari terakhir'):
                period = day30Ago_range
                break;
            default:
                break
        }

        await this.page.waitForSelector(this.header_category);
        await expect(this.page.locator(this.header_category)).toHaveText('Kategori Laporan');
        await expect(this.page.locator(this.header_report_name)).toHaveText('Nama Laporan');
        await expect(this.page.locator(this.header_download_time)).toHaveText('Waktu Export/Download');
        // row value
        await expect(this.page.locator(this.category_label).nth(0)).toHaveText(data.category)
        await expect(this.page.locator(this.report_name).nth(0)).toHaveText(data.report_name)
        await expect(this.page.locator(this.report_period).nth(0)).toHaveText(period)
        await expect(this.page.locator(this.download_time).nth(0)).toHaveText(today_time)
    }
}
module.exports = {ReportDownloadHistoryPage};