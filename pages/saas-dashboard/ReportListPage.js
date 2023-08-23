const { expect } = require("@playwright/test");
const dateFormater = require('./../../helper/dateFormater');

class ReportListPage {

    constructor(page) {
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
        // Report list page
        this.breadcrum_report_list = 'button:has-text("Daftar Laporan")';
        this.breadcrum_report_list_new = 'button:has-text("Laporan Toko")';
        // -- page title
        this.report_list_title= '[data-testid="report-list__title"]';
        this.report_list_subtile = '[data-testid="report-list__subtitle"]';
        this.report_list_icon_tooltip = '[data-testid="report-list__tooltip__icon"]';
        this.report_list_tooltip_message = '[data-testid="report-list__tooltip__message"]';
        // report categories section
        this.report_categories_title = '[data-testid="reports-list__category-section__title"]';
        this.download_history_button = '[data-testid="reports-list__download-history__button"]';
        // -- category label
        this.keuangan_category_icon = '[data-testid="reports-list__finance__icon"]';
        this.penjualan_category_icon = '[data-testid="reports-list__sales__icon"]';
        this.persediaan_category_icon = '[data-testid="reports-list__stock__icon"]';
        this.keuangan_category_label = '[data-testid="reports-list__finance__label"]';
        this.penjualan_category_label = '[data-testid="reports-list__sales__label"]';
        this.persediaan_category_label = '[data-testid="reports-list__stock__label"]';
        // -- download report pnl
        this.pnl_report_title = '[data-testid="reports-list__report-income_statement__title"]';
        this.download_pnl_report_button = '[data-testid="reports-list__report-income_statement__button"]';
        this.pnl_report_subtitle = '[data-testid="reports-list__report-income_statement__desc"]';
        // -- download report journal
        this.journal_report_title = '[data-testid="reports-list__report-accounting_journal__title"]';
        this.download_journal_report_button = '[data-testid="reports-list__report-accounting_journal__button"]';
        this.journal_report_subtitle = '[data-testid="reports-list__report-accounting_journal__desc"]';
        // -- download report sales
        this.sales_report_title = '[data-testid="reports-list__report-sales_report__title"]';
        this.download_sales_report_button = '[data-testid="reports-list__report-sales_report__button"]';
        this.sales_report_subtitle = '[data-testid="reports-list__report-sales_report__desc"]';
        // -- download report sales per item
        this.sales_per_item_report_title = '[data-testid="reports-list__report-sales_report_per_item__title"]';
        this.download_sales_per_item_report_button = '[data-testid="reports-list__report-sales_report_per_item__button"]';
        this.sales_per_item_report_subtitle = '[data-testid="reports-list__report-sales_report_per_item__desc"]';
        // -- download report stock
        this.stock_report_title = '[data-testid="reports-list__report-inventory_report__title"]';
        this.download_stock_report_button = '[data-testid="reports-list__report-inventory_report__button"]';
        this.stock_report_subtitle = '[data-testid="reports-list__report-inventory_report__desc"]';
        // -- download report stock age
        this.stock_age_report_title = '[data-testid="reports-list__report-stock_age__title"]';
        this.download_stock_age_report_button = '[data-testid="reports-list__report-stock_age__button"]';
        this.stock_age_report_subtitle = '[data-testid="reports-list__report-stock_age__desc"]';
        // Popup
        // -- popup download report
        this.popup_download_report_title= '[data-testid="popup-download-report__text__title"]';
        // -- category info section
        this.popup_download_category_section_title = '[data-testid="popup-download-report__category-section__title"]';
        this.popup_download_category_section_icon = '[data-testid="popup-download-report__category-section__icon"]';
        this.popup_download_category_section_label = '[data-testid="popup-download-report__category-section__label"]';
        this.popup_download_category_section_report_name = '[data-testid="popup-download-report__category-section__report-name"]';
        this.popup_download_category_section_report_desc = '[data-testid="popup-download-report__category-section__report-desc"]';
        // -- period section
        this.popup_download_period_title = '[data-testid="popup-download-report__period__title"]';
        this.popup_download_period_last_7days = '[data-testid="popup-download-report__period__week__radio-button"]';
        this.popup_download_period_last_30days = '[data-testid="popup-download-report__period__month__radio-button"]';
        this.popup_download_period_choose_period = '[data-testid="popup-download-report__period__custom__radio-button"]';
        this.popup_download_period_waktu_mulai = '[data-testid="popup-download-report__start-time__datepicker"]';
        this.popup_download_period_waktu_berakhir = '[data-testid="popup-download-report__end-time__datepicker"]';
        this.popup_download_period_stock_date = '[data-testid="popup-download-report__period-date__text"]';
        this.popup_download_error_message= '[data-testid="popup-download-report__period__error"]';
        // -- choose file extention section
        this.popup_download_extention_title = '[data-testid="popup-download-report__extention__title"]';
        this.popup_download_extention_last_csv_radio = '[data-testid="popup-download-report__extention__csv__radio-button"]';
        this.popup_download_extention_last_xlsx_radio = '[data-testid="popup-download-report__extention__xlsx__radio-button"]';
        // -- button
        this.popup_download_back_button = '[data-testid="popup-download-report__button__secondary"]';
        this.popup_download_download_button = '[data-testid="popup-download-report__button__primary"]';
        // snackbar
        this.download_snackbar_success = '[data-testid="popup-download-report_snackbar__information__message"]';
        this.download_snackbar_failed = '[data-testid="report-list__snackbar__failed"]';
    }

    async validateReportListPageTitle(){
        let flag = process.env[this.env+'_NEW_SIDE_MENU'];
        if (flag === 'TRUE'){
            // top of page
            await this.page.waitForSelector(this.breadcrum_report_list_new);
            await expect(this.page.locator(this.report_list_title)).toHaveText('Laporan Toko');
        } else {
            // top of page
            await this.page.waitForSelector(this.breadcrum_report_list);
            await expect(this.page.locator(this.report_list_title)).toHaveText('Laporan');
        }
        await expect(this.page.locator(this.report_list_subtile)).toHaveText('Laporan mengenai bisnismu yang dapat kamu download');
        await expect(this.page.locator(this.report_list_icon_tooltip)).toBeVisible();
    }

    async validateAllCategories(){
        await this.page.waitForSelector(this.report_categories_title)
        // category section title
        await expect(this.page.locator(this.report_categories_title)).toHaveText('Kategori dan Jenis Laporan');
        await expect(this.page.locator(this.download_history_button)).toHaveText('Lihat Riwayat Download');
        await expect(this.page.locator(this.download_history_button)).toBeVisible();
        // -- category label
        await expect(this.page.locator(this.keuangan_category_label)).toHaveText('Keuangan');
        await expect(this.page.locator(this.penjualan_category_label)).toHaveText('Penjualan');
        await expect(this.page.locator(this.persediaan_category_label)).toHaveText('Persediaan');
        // -- download report pnl
        await expect(this.page.locator(this.pnl_report_title)).toHaveText('Laporan Laba Rugi');
        await expect(this.page.locator(this.download_pnl_report_button)).toBeVisible();
        await expect(this.page.locator(this.pnl_report_subtitle)).toHaveText('Laporan pendapatan dan pengeluaran.');
        // -- download report journal
        await expect(this.page.locator(this.journal_report_title)).toHaveText('Jurnal Akuntansi');
        await expect(this.page.locator(this.download_journal_report_button)).toBeVisible();
        await expect(this.page.locator(this.journal_report_subtitle)).toHaveText('Daftar transaksi finansial.');
        // -- download report sales
        await expect(this.page.locator(this.sales_report_title)).toHaveText('Laporan Penjualan');
        await expect(this.page.locator(this.download_sales_report_button)).toBeVisible();
        await expect(this.page.locator(this.sales_report_subtitle)).toHaveText('Daftar penjualan dari semua marketplace.');
        // -- download report sales per item
        await expect(this.page.locator(this.sales_per_item_report_title)).toHaveText('Laporan Penjualan per Barang');
        await expect(this.page.locator(this.download_sales_per_item_report_button)).toBeVisible();
        await expect(this.page.locator(this.sales_per_item_report_subtitle)).toHaveText('Daftar penjualan per barang dari semua marketplace.');
        // -- download report stock
        await expect(this.page.locator(this.stock_report_title)).toHaveText('Laporan Persediaan');
        await expect(this.page.locator(this.download_stock_report_button)).toBeVisible();
        await expect(this.page.locator(this.stock_report_subtitle)).toHaveText('Persediaan barang di Melaka.');
        // -- download report stock age
        await expect(this.page.locator(this.stock_age_report_title)).toHaveText('Umur Stok');
        await expect(this.page.locator(this.download_stock_age_report_button)).toBeVisible();
        await expect(this.page.locator(this.stock_age_report_subtitle)).toHaveText('Laporan umur stok.');
    }

    async clickLihatRiwayatDownloadButton(){
        await this.page.waitForSelector(this.download_history_button,{timeout:10000});
        await this.page.click(this.download_history_button);
    }

    async clickDownloadPNLReportButton(){
        await expect(this.page.locator(this.pnl_report_title)).toHaveText('Laporan Laba Rugi');
        await expect(this.page.locator(this.pnl_report_subtitle)).toHaveText('Laporan pendapatan dan pengeluaran.');
        await this.page.click(this.download_pnl_report_button);
    }

    async clickDownloadJournalReportButton(){
        await expect(this.page.locator(this.journal_report_title)).toHaveText('Jurnal Akuntansi');
        await expect(this.page.locator(this.journal_report_subtitle)).toHaveText('Daftar transaksi finansial.');
        await this.page.click(this.download_journal_report_button);
    }

    async clickDownloadSalesReportButton(){
        await expect(this.page.locator(this.sales_report_title)).toHaveText('Laporan Penjualan');
        await expect(this.page.locator(this.sales_report_subtitle)).toHaveText('Daftar penjualan dari semua marketplace.');
        await this.page.click(this.download_sales_report_button);
    }

    async clickDownloadSalesPerItemReportButton(){
        await expect(this.page.locator(this.sales_per_item_report_title)).toHaveText('Laporan Penjualan per Barang');
        await expect(this.page.locator(this.sales_per_item_report_subtitle)).toHaveText('Daftar penjualan per barang dari semua marketplace.');
        await this.page.click(this.download_sales_per_item_report_button);
    }

    async clickDownloadStockReportButton(){
        await expect(this.page.locator(this.stock_report_title)).toHaveText('Laporan Persediaan');
        await expect(this.page.locator(this.stock_report_subtitle)).toHaveText('Persediaan barang di Melaka.');
        await this.page.click(this.download_stock_report_button);
    }

    async clickDownloadStockAgeReportButton(){
        await expect(this.page.locator(this.stock_age_report_title)).toHaveText('Umur Stok');
        await expect(this.page.locator(this.stock_age_report_subtitle)).toHaveText('Laporan umur stok.');
        await this.page.click(this.download_stock_age_report_button);
    }

    async validateDownloadPopup(report){
        // validate popup download report
        await this.page.waitForSelector(this.popup_download_report_title);
        await expect(this.page.locator(this.popup_download_report_title)).toHaveText('Download Laporan');
        // -- category info section
        await expect(this.page.locator(this.popup_download_category_section_title)).toHaveText('Kamu akan men-download laporan berikut ini:');
        await expect(this.page.locator(this.popup_download_category_section_icon)).toBeVisible();
        switch (report) {
            case ('sales'):
                await expect(this.page.locator(this.popup_download_category_section_label)).toHaveText('Penjualan');
                await expect(this.page.locator(this.popup_download_category_section_report_name)).toHaveText('Laporan Penjualan');
                await expect(this.page.locator(this.popup_download_category_section_report_desc)).toHaveText('Daftar penjualan dari semua marketplace.');
                break;
            case ('sales per item'):
                await expect(this.page.locator(this.popup_download_category_section_label)).toHaveText('Penjualan');
                await expect(this.page.locator(this.popup_download_category_section_report_name)).toHaveText('Laporan Penjualan per Barang');
                await expect(this.page.locator(this.popup_download_category_section_report_desc)).toHaveText('Daftar penjualan per barang dari semua marketplace.');
                break;
            case ('stock'):
                await expect(this.page.locator(this.popup_download_category_section_label)).toHaveText('Persediaan');
                await expect(this.page.locator(this.popup_download_category_section_report_name)).toHaveText('Laporan Persediaan');
                await expect(this.page.locator(this.popup_download_category_section_report_desc)).toHaveText('Persediaan barang di Melaka.');
                break;
            case ('stock age'):
                await expect(this.page.locator(this.popup_download_category_section_label)).toHaveText('Persediaan');
                await expect(this.page.locator(this.popup_download_category_section_report_name)).toHaveText('Umur Stok');
                await expect(this.page.locator(this.popup_download_category_section_report_desc)).toHaveText('Laporan umur stok.');
                break;
            default:
                throw Error('Please input : sales, sales per item, stock, or stock age');
        }
        await expect(this.page.locator(this.popup_download_back_button)).toBeEnabled();
        await expect(this.page.locator(this.popup_download_download_button)).toBeEnabled();
    }

    async chooseFileExtentionFormat(file_format){
        // choose file extention section
        await this.page.waitForSelector(this.popup_download_extention_title);
        await expect(this.page.locator(this.popup_download_extention_title)).toHaveText('Pilih format file yang mau di-download:');
        if (file_format === '.csv'){
            await this.page.click(this.popup_download_extention_last_csv_radio);
        } else if (file_format === '.xlsx'){
            await this.page.click(this.popup_download_extention_last_csv_radio);
            await this.page.click(this.popup_download_extention_last_xlsx_radio);
        } else {
            throw Error('Only available for .csv or .xlsx');
        }
    }

    async choosePeriodFilter(period, start_date='', end_date=''){
        // choose file extention section
        await this.page.waitForSelector(this.popup_download_period_title);
        await expect(this.page.locator(this.popup_download_period_title)).toHaveText('Pilih periode tanggal laporan:');
        switch (period) {
            case ('7 hari terakhir'):
                await this.page.click(this.popup_download_period_last_7days);
                break;
            case ('30 hari terakhir'):
                await this.page.click(this.popup_download_period_last_30days);
                break;
            case ('Certain Period'):
                await this.page.click(this.popup_download_period_choose_period);
                await this.page.waitForSelector(this.popup_download_period_waktu_mulai);
                await this.page.fill(this.popup_download_period_waktu_mulai, start_date);
                await this.page.fill(this.popup_download_period_waktu_berakhir, end_date);
                break;
            default:
                throw Error('Please input : 7 Hari Terakhir, 30 Hari Terakhir, or Certain Period');
        }
    }

    async validateStockDate(){
        const today = new Date();
        const year = today.getFullYear();
        const month = dateFormater.getCurrentMonth();
        const day = String(today.getDate()).padStart(2, '0');
        let formattedDate = `${day} ${month} ${year}`;
        await expect(this.page.locator(this.popup_download_period_stock_date)).toHaveText(formattedDate);
    }

    async clickDownloadButtonOnPopup(){
        await expect(this.page.locator(this.popup_download_download_button)).toBeEnabled();
        await this.page.click(this.popup_download_download_button);
    }

    async clickCancelButtonOnPopup(){
        await this.page.click(this.popup_download_back_button);
    }

    async validateSnackbarSuccess(){
        await this.page.waitForSelector(this.download_snackbar_success, {timeout: 15000});
        await expect(this.page.locator(this.download_snackbar_success)).toHaveText('Berhasil download laporan!');
    }

    async validateSnackbarFailed(){
        await this.page.waitForSelector(this.download_snackbar_failed, {timeout: 15000});
        await expect(this.page.locator(this.download_snackbar_failed)).toHaveText('Gagal download laporan!');
    }

    async validateErrorNoData() {
        await this.page.waitForSelector(this.popup_download_error_message);
        await expect(this.page.locator(this.popup_download_error_message)).toHaveText('Data tidak tersedia di periode yang dipilih.');
    }
}
module.exports = {ReportListPage};