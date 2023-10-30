const { expect } = require("@playwright/test");

class MainDashboardRevampPage{

    constructor(page){
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
        // headers
        this.icon_profile = '[data-testid = "home__menu__my-account"]';
        this.to_landingpage = '[data-testid = "home__dropdown-menu__landing-page"]';
        this.logout = '[data-testid = "home__dropdown-menu__keluar"]';
        this.schedule_demo_button = '[data-testid="landing__button__schedule-demo"]';
        this.icon_inapp = '[data-testid = "inapp-notification__icon__bell"]';
        //operation metrics
        this.operation_metrics_title = '[data-testid = "main-dashboard__text__operation-metric-title"]';
        this.operation_metrics_order_subtitle = '[data-testid = "main-dashboard__text__order-metric-subtitle"]';
        this.operation_metrics_order_subtitle = '[data-testid = "main-dashboard__text__order-metric-subtitle"]';
        this.perlu_diproses_title = '[data-testid = "main-dashboard__text__perlu-diproses-title"]';
        this.perlu_diproses_value = '[data-testid = "main-dashboard__text__perlu-diproses-value"]';
        this.perlu_diproses_icon = '[data-testid = "main-dashboard__icon__perlu-diproses-icon"]';
        this.siap_dikirim_title = '[data-testid = "main-dashboard__text__siap-dikirim-title"]';
        this.siap_dikirim_value = '[data-testid = "main-dashboard__text__siap-dikirim-value"]';
        this.siap_dikirim_icon = '[data-testid = "main-dashboard__icon__siap-dikirim-icon"]';
        this.butuh_resolusi_title = '[data-testid = "main-dashboard__text__butuh-resolusi-title"]';
        this.butuh_resolusi_value = '[data-testid = "main-dashboard__text__butuh-resolusi-value"]';
        this.butuh_resolusi_icon = '[data-testid = "main-dashboard__icon__butuh-resolusi-icon"]';
        this.operation_metrics_produk_subtitle = '[data-testid = "main-dashboard__text__produk-metric-subtitle"]';
        this.hampir_habis_title = '[data-testid = "main-dashboard__text__hampir-habis-title"]';
        this.hampir_habis_value = '[data-testid = "main-dashboard__text__hampir-habis-value"]';
        this.hampir_habis_icon = '[data-testid = "main-dashboard__button__hampir-habis-icon"]';
        this.stok_habis_title = '[data-testid = "main-dashboard__text__stok-habis-title"]';
        this.stok_habis_value = '[data-testid = "main-dashboard__text__stok-habis-value"]';
        this.stok_habis_icon = '[data-testid = "main-dashboard__button__stok-habis-icon"]';
        //informational banner
        this.info_banner_title = '[data-testid = "main-dashboard__text__informational-banner-title"]';
        //business overview metrics
        this.business_metrics_title = '[data-testid = "main-dashboard__text__business-metric-title"]';
        this.business_metrics_subtitle = '[data-testid = "main-dashboard__text__business-metric-subtitle"]';
        //total order
        this.total_order_title = '[data-testid = "main-dashboard__text__total-order-title"]';
        this.total_order_value = '[data-testid = "main-dashboard__text__total-order-value"]';
        this.total_order_radio_button = '[data-testid = "main-dashboard__button__total-order-radio-button"]';
        this.total_order_percentage = '[data-testid = "main-dashboard__text__total_order-percentage"]';
        this.total_order_lihat_detail = '[data-testid = "main-dashboard__link__total-order-lihat-detail"]';
        this.total_order_perbandingan_30_hari = '[data-testid = "main-dashboard__text__total-order-perbandingan-30-hari"]';
        //total pemasukan
        this.total_pemasukan_title = '[data-testid = "main-dashboard__text__total-pemasukan-title"]';
        this.total_pemasukan_value = '[data-testid = "main-dashboard__text__total-pemasukan-value"]';
        this.total_pemasukan_radio_button = '[data-testid = "main-dashboard__button__total-pemasukan-radio-button"]';
        this.total_pemasukan_percentage = '[data-testid = "main-dashboard__text__total-pemasukan-percentage"]';
        this.total_pemasukan_lihat_detail = '[data-testid = "main-dashboard__link__total-pemasukan-lihat-detail"]';
        this.total_pemasukan_perbandingan_30_hari = '[data-testid = "main-dashboard__text__total-pemasukan-perbandingan-30-hari"]';
        //total pelanggan
        this.total_pelanggan_title = '[data-testid = "main-dashboard__text__total-pelanggan-title"]';
        this.total_pelanggan_value = '[data-testid = "main-dashboard__text__total-pelanggan-value"]';
        this.total_pelanggan_radio_button = '[data-testid = "main-dashboard__button__total-pelanggan-radio-button"]';
        this.total_pelanggan_percentage = '[data-testid = "main-dashboard__text__total-pelanggan-percentage"]';
        this.total_pelanggan_lihat_detail = '[data-testid = "main-dashboard__link__total-pelanggan-lihat-detail"]';
        this.total_pelanggan_perbandingan_30_hari = '[data-testid = "main-dashboard__text__total-pelanggan-perbandingan-30-hari"]';
        // graph
        this.total_order_chart = '[data-testid = "main-dashboard__total-order-graph-chart"]';
        this.total_pemasukan_chart = '[data-testid = "main-dashboard__total-pemasukan-graph-chart"]';
        this.total_pelanggan_chart = '[data-testid = "main-dashboard__total-pelanggan-graph-chart"]';
        this.business_overview_graph_no_data_text = '[data-testid = "main-dashboard__text__business-overview-graph-no-data"]';

    }

    async goToMainDashboardPage(){
        const pageUrl = this.url + '/';
        await this.page.goto(pageUrl,{waitUntil:"domcontentloaded", timeout:15000});
    }

    async validateOperationMetricsElements(){
        await expect(this.page.locator(this.operation_metrics_title)).toHaveText("Yang Perlu Kamu Lakukan");
        // order
        await expect(this.page.locator(this.operation_metrics_order_subtitle)).toHaveText("Order");
        // perlu diproses
        await expect(this.page.locator(this.perlu_diproses_title)).toHaveText("Perlu Diproses");
        await expect(this.page.locator(this.perlu_diproses_value)).toBeVisible();
        await expect(this.page.locator(this.perlu_diproses_icon)).toBeVisible();
        // siap dikirim
        await expect(this.page.locator(this.siap_dikirim_title)).toHaveText("Siap Dikirim");
        await expect(this.page.locator(this.siap_dikirim_value)).toBeVisible();
        await expect(this.page.locator(this.siap_dikirim_icon)).toBeVisible();
        // butuh resolusi
        await expect(this.page.locator(this.butuh_resolusi_title)).toHaveText("Butuh Resolusi");
        await expect(this.page.locator(this.butuh_resolusi_value)).toBeVisible();
        await expect(this.page.locator(this.butuh_resolusi_icon)).toBeVisible();
        // produk
        await expect(this.page.locator(this.operation_metrics_produk_subtitle)).toHaveText("Produk");
        // hampir habis
        await expect(this.page.locator(this.hampir_habis_title)).toHaveText("Hampir Habis");
        await expect(this.page.locator(this.hampir_habis_value)).toBeVisible();
        await expect(this.page.locator(this.hampir_habis_icon)).toBeVisible();
        // stok habis
        await expect(this.page.locator(this.stok_habis_title)).toHaveText("Stok Habis");
        await expect(this.page.locator(this.stok_habis_value)).toBeVisible();
        await expect(this.page.locator(this.stok_habis_icon)).toBeVisible();

    }

    async validateOperationMetricsNullValue(){
        // perlu diproses
        await expect(this.page.locator(this.perlu_diproses_title)).toHaveText("Perlu Diproses");
        await expect(this.page.locator(this.perlu_diproses_value)).toHaveText('0');
        // siap dikirim
        await expect(this.page.locator(this.siap_dikirim_title)).toHaveText("Siap Dikirim");
        await expect(this.page.locator(this.siap_dikirim_value)).toHaveText('0');
        // butuh resolusi
        await expect(this.page.locator(this.butuh_resolusi_title)).toHaveText("Butuh Resolusi");
        await expect(this.page.locator(this.butuh_resolusi_value)).toHaveText('0');
        // hampir habis
        await expect(this.page.locator(this.hampir_habis_title)).toHaveText("Hampir Habis");
        await expect(this.page.locator(this.hampir_habis_value)).toHaveText('-');
        // stok habis
        await expect(this.page.locator(this.stok_habis_title)).toHaveText("Stok Habis");
        await expect(this.page.locator(this.stok_habis_value)).toHaveText('-');
    }

    async validateBusinessOverviewElements() {
        await expect(this.page.locator(this.business_metrics_title)).toHaveText("Overview Business");
        await expect(this.page.locator(this.business_metrics_subtitle)).toHaveText("30 hari terakhir (Data dari semua toko online terhubung dan fitur - fitur di Melaka)");
        // total order
        await expect(this.page.locator(this.total_order_title)).toHaveText("Total Order");
        await expect(this.page.locator(this.total_order_value)).toBeVisible();
        await expect(this.page.locator(this.total_order_percentage)).toBeVisible();
        await expect(this.page.locator(this.total_order_lihat_detail)).toBeVisible();
        await expect(this.page.locator(this.total_order_perbandingan_30_hari)).toHaveText("Perbandingan dengan 30 hari sebelumnya");
        // total pemasukan
        await expect(this.page.locator(this.total_pemasukan_title)).toHaveText("Total Pemasukan");
        await expect(this.page.locator(this.total_pemasukan_value)).toBeVisible();
        await expect(this.page.locator(this.total_pemasukan_percentage)).toBeVisible();
        await expect(this.page.locator(this.total_pemasukan_lihat_detail)).toBeVisible();
        await expect(this.page.locator(this.total_pemasukan_perbandingan_30_hari)).toHaveText("Perbandingan dengan 30 hari sebelumnya");
        // total pelanggan
        await expect(this.page.locator(this.total_pelanggan_title)).toHaveText("Total Pelanggan");
        await expect(this.page.locator(this.total_pelanggan_value)).toBeVisible();
        await expect(this.page.locator(this.total_pelanggan_percentage)).toBeVisible();
        await expect(this.page.locator(this.total_pelanggan_lihat_detail)).toBeVisible();
        await expect(this.page.locator(this.total_pelanggan_perbandingan_30_hari)).toHaveText("Perbandingan dengan 30 hari sebelumnya");
    }

    async validateBusinessOverviewElementsNullValue() {
        // total order
        await expect(this.page.locator(this.total_order_title)).toHaveText("Total Order");
        await expect(this.page.locator(this.total_order_value)).toHaveText("0");
        // total pemasukan
        await expect(this.page.locator(this.total_pemasukan_title)).toHaveText("Total Pemasukan");
        await expect(this.page.locator(this.total_pemasukan_value)).toHaveText("0");
        // total pelanggan
        await expect(this.page.locator(this.total_pelanggan_title)).toHaveText("Total Pelanggan");
        await expect(this.page.locator(this.total_pelanggan_value)).toHaveText("0");
    }

    async clickPerluDiprosesIcon(){
        await this.page.click(this.perlu_diproses_icon);
        await this.page.waitForTimeout(2000);
    }

    async clickSiapDikirimIcon(){
        await this.page.click(this.siap_dikirim_icon);
        await this.page.waitForTimeout(2000);
    }

    async clickButuhResolusiIcon(){
        await this.page.click(this.butuh_resolusi_icon);
        await this.page.waitForTimeout(2000);
    }

    async clickHampirHabisIcon(){
        await this.page.click(this.hampir_habis_icon);
        await this.page.waitForTimeout(2000);
    }

    async clickStokHabisIcon(){
        await this.page.click(this.stok_habis_icon);
        await this.page.waitForTimeout(2000);
    }

    async clickLihatDetailTotalOrder() {
        await this.page.click(this.total_order_lihat_detail);
        await this.page.waitForTimeout(2000);
    }

    async clickLihatDetailTotalPemasukan() {
        await this.page.click(this.total_pemasukan_lihat_detail);
        await this.page.waitForTimeout(2000);
    }

    async clickLihatDetailTotalPelanggan() {
        await this.page.click(this.total_pelanggan_lihat_detail);
        await this.page.waitForTimeout(2000);
    }

    async clickTotalOrderRadioButton(){
        await this.page.click(this.total_order_radio_button);
        await this.page.waitForTimeout(2000);
    }

    async clickTotalPemasukanRadioButton(){
        await this.page.click(this.total_pemasukan_radio_button);
        await this.page.waitForTimeout(2000);
    }

    async clickTotalPelangganRadioButton(){
        await this.page.click(this.total_pelanggan_radio_button);
        await this.page.waitForTimeout(2000);
    }

    async validatePerluDiprosesRedirection(){
        await expect(this.page.locator(this.perlu_diproses_icon)).toBeVisible();
        await (this.page.click(this.perlu_diproses_icon));
        await Promise.all([
            this.page.waitForNavigation({timeout:30000}),
            this.page.waitForLoadState('domcontentloaded',{timeout:30000})
        ]);
        await expect(this.page).toHaveURL(this.url + '/order?status=waiting_3pl%2Cpaid%2Caccepted');
    }

    async validateSiapDikirimRedirection(){
        await expect(this.page.locator(this.siap_dikirim_icon)).toBeVisible();
        await (this.page.click(this.siap_dikirim_icon));
        await Promise.all([
            this.page.waitForNavigation({timeout:30000}),
            this.page.waitForLoadState('domcontentloaded',{timeout:30000})
        ]);
        await expect(this.page).toHaveURL(this.url + '/order?status=waiting_for_shipment%2Cshipping%2Cshipping_arrived%2Cshipping_arrived_to_be_pickup');
    }

    async validateButuhResolusiRedirection(){
        await expect(this.page.locator(this.butuh_resolusi_icon)).toBeVisible();
        await (this.page.click(this.butuh_resolusi_icon));
        await Promise.all([
            this.page.waitForNavigation({timeout:30000}),
            this.page.waitForLoadState('domcontentloaded',{timeout:30000})
        ]);
        await expect(this.page).toHaveURL(this.url + '/order?status=shipping_dispute%2Ccancelled_by_fraud%2Cfraud_review%2Creturn%2Crequest_cancel%2Crequest_return');
    }

    async validateHampirHabisRedirection(){
        await expect(this.page.locator(this.hampir_habis_icon)).toBeVisible();
        await (this.page.click(this.hampir_habis_icon));
        await Promise.all([
            this.page.waitForNavigation({timeout:30000}),
            this.page.waitForLoadState('domcontentloaded',{timeout:30000})
        ]);
        await expect(this.page).toHaveURL(this.url + '/inventory/stocks?sort=stock%2Casc');
    }

    async validateStokHabisRedirection(){
        await expect(this.page.locator(this.stok_habis_icon)).toBeVisible();
        await (this.page.click(this.stok_habis_icon));
        await Promise.all([
            this.page.waitForNavigation({timeout:30000}),
            this.page.waitForLoadState('domcontentloaded',{timeout:30000})
        ]);
        await expect(this.page).toHaveURL(this.url + '/inventory/stocks?sort=stock%2Casc');
    }

    async validateTotalOrderRedirection(){
        await expect(this.page.locator(this.total_order_lihat_detail)).toBeVisible();
        await (this.page.click(this.total_order_lihat_detail));
        await Promise.all([
            this.page.waitForNavigation({timeout:30000}),
            this.page.waitForLoadState('domcontentloaded',{timeout:30000})
        ]);
        await expect(this.page).toHaveURL(this.url + '/order');
    }

    async validateTotalPemasukanRedirection(){
        await expect(this.page.locator(this.total_pemasukan_lihat_detail)).toBeVisible();
        await (this.page.click(this.total_pemasukan_lihat_detail));
        await Promise.all([
            this.page.waitForNavigation({timeout:30000}),
            this.page.waitForLoadState('domcontentloaded',{timeout:30000})
        ]);
        await expect(this.page).toHaveURL(this.url + '/accounting');
    }

    async validateTotalPelangganRedirection(){
        await expect(this.page.locator(this.total_pelanggan_lihat_detail)).toBeVisible();
        await (this.page.click(this.total_pelanggan_lihat_detail));
        await Promise.all([
            this.page.waitForNavigation({timeout:30000}),
            this.page.waitForLoadState('domcontentloaded',{timeout:30000})
        ]);
        await expect(this.page).toHaveURL(this.url + '/customer-analysis');
    }

    async getPerluDiprosesValue(){
        await this.page.locator(this.perlu_diproses_value).toBeVisible();
        return await this.page.textContent(this.perlu_diproses_value);
    }

    async getSiapDikirimValue(){
        await this.page.locator(this.siap_dikirim_value).toBeVisible();
        return await this.page.textContent(this.siap_dikirim_value);
    }

    async getButuhResolusiValue(){
        await this.page.locator(this.butuh_resolusi_value).toBeVisible();
        return await this.page.textContent(this.butuh_resolusi_value);
    }

    async getTotalOrderValue(){
        await this.page.locator(this.total_order_value).toBeVisible();
        return await this.page.textContent(this.total_order_value);
    }

    async getTotalPemasukanValue(){
        await this.page.locator(this.total_pemasukan_value).toBeVisible();
        return await this.page.textContent(this.total_pemasukan_value);
    }

    async getTotalPelangganValue(){
        await this.page.locator(this.total_pelanggan_value).toBeVisible();
        return await this.page.textContent(this.total_pelanggan_value);
    }

    async validateOrderOperationMetricsValue(my_order_perlu_diproses_value, my_order_siap_dikirim_value, my_order_butuh_resolusi_value){
        let main_dashboard_perlu_diproses_value = this.getPerluDiprosesValue();
        let main_dashboard_siap_dikirim_value = this.getSiapDikirimValue();
        let main_dashboard_butuh_resolusi_value = this.getButuhResolusiValue();

        console.log("perlu diproses: " + main_dashboard_perlu_diproses_value);

        await expect(main_dashboard_perlu_diproses_value).toEqual(my_order_perlu_diproses_value);
        await expect(main_dashboard_siap_dikirim_value).toEqual(my_order_siap_dikirim_value);
        await expect(main_dashboard_butuh_resolusi_value).toEqual(my_order_butuh_resolusi_value);
    }

    async validateTotalOrderValue(my_order_finished_order_value){
        let total_order = this.getTotalOrderValue();
        await expect(total_order).toEqual(my_order_finished_order_value);
    }

    async validateTotalPemasukanValue(acc_journal_income_value){
        let total_pemasukan = this.getTotalPemasukanValue();
        await expect(total_pemasukan).toEqual(acc_journal_income_value);
    }

    async validateTotalPelangganValue(cust_analysis_total_cust_value){
        let total_pelanggan = this.getTotalPelangganValue();
        await expect(total_pelanggan).toEqual(cust_analysis_total_cust_value);
    }

    async validateTotalOrderGraphIsVisible(){
        await this.page.locator(this.total_order_chart).toBeVisible();
    }

    async validateTotalPemasukanGraphIsVisible(){
        await this.page.locator(this.total_pemasukan_chart).toBeVisible();
    }

    async validateTotalPelangganGraphIsVisible(){
        await this.page.locator(this.total_pemasukan_chart).toBeVisible();
    }

    async validateTotalOrderGraphIsNull(){
        await this.page.locator(this.total_order_chart).toBeHidden();
        await this.page.locator(this.business_overview_graph_no_data_text).toHaveText('Tidak ada data');
    }

    async validateTotalPemasukanGraphIsNull(){
        await this.page.locator(this.total_pemasukan_chart).toBeHidden();
        await this.page.locator(this.business_overview_graph_no_data_text).toHaveText('Tidak ada data');
    }

    async validateTotalPelangganGraphIsNull(){
        await this.page.locator(this.total_pelanggan_chart).toBeHidden();
        await this.page.locator(this.business_overview_graph_no_data_text).toHaveText('Tidak ada data');
    }
}
module.exports = {MainDashboardRevampPage};