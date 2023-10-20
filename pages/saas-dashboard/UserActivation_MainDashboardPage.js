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
        this.operation_metrics_order = '[data-testid = "main-dashboard__text__order-metric-title"]';
        this.perlu_diproses_title = '[data-testid = "main-dashboard__text__perlu-diproses-title"]';
        this.perlu_diproses_value = '[data-testid = "main-dashboard__text__perlu-diproses-value"]';
        this.perlu_diproses_button = '[data-testid = "main-dashboard__button__perlu-diproses-button"]';
        this.siap_dikirim_title = '[data-testid = "main-dashboard__text__siap-dikirim-title"]';
        this.siap_dikirim_value = '[data-testid = "main-dashboard__text__siap-dikirim-value"]';
        this.siap_dikirim_button = '[data-testid = "main-dashboard__button__siap-dikirim-button"]';
        this.butuh_resolusi_title = '[data-testid = "main-dashboard__text__butuh-resolusi-title"]';
        this.butuh_resolusi_value = '[data-testid = "main-dashboard__text__butuh-resolusi-value"]';
        this.butuh_resolusi_button = '[data-testid = "main-dashboard__button__butuh-resolusi-button"]';
        this.operation_metrics_produk = '[data-testid = "main-dashboard__text__produk-metric-title"]';
        this.hampir_habis_title = '[data-testid = "main-dashboard__text__hampir-habis-title"]';
        this.hampir_habis_value = '[data-testid = "main-dashboard__text__hampir-habis-value"]';
        this.hampir_habis_button = '[data-testid = "main-dashboard__button__hampir-habis-button"]';
        this.stok_habis_title = '[data-testid = "main-dashboard__text__stok-habis-title"]';
        this.stok_habis_value = '[data-testid = "main-dashboard__text__stok-habis-value"]';
        this.stok_habis_button = '[data-testid = "main-dashboard__button__stok-habis-button"]';
        //informational banner
        this.info_banner_title = '[data-testid = "main-dashboard__text__informational-banner-title"]';
        //business overview metrics
        this.business_metrics_title = '[data-testid = "main-dashboard__text__business-metric-title"]';
        this.business_metrics_subtitle = '[data-testid = "main-dashboard__text__business-metric-subtitle"]';
        //total order
        this.total_order_title = '[data-testid = "main-dashboard__text__total-order-title"]';
        this.total_order_value = '[data-testid = "main-dashboard__text__total-order-value"]';
        this.total_order_button = '[data-testid = "main-dashboard__button__total-order-button"]';
        this.total_order_percentage = '[data-testid = "main-dashboard__text__total_order-percentage"]';
        this.total_order_lihat_detail = '[data-testid = "main-dashboard__link__total-order-lihat-detail"]';
        //total pemasukan
        this.total_order_perbandingan_30_hari = '[data-testid = "main-dashboard__text__total-order-perbandingan-30-hari"]';
        this.total_pemasukan_title = '[data-testid = "main-dashboard__text__total-pemasukan-title"]';
        this.total_pemasukan_value = '[data-testid = "main-dashboard__text__total-pemasukan-value"]';
        this.total_pemasukan_button = '[data-testid = "main-dashboard__button__total-pemasukan-button"]';
        this.total_pemasukan_percentage = '[data-testid = "main-dashboard__text__total-pemasukan-percentage"]';
        this.total_pemasukan_lihat_detail = '[data-testid = "main-dashboard__link__total-pemasukan-lihat-detail"]';
        this.total_pemasukan_perbandingan_30_hari = '[data-testid = "main-dashboard__text__total-pemasukan-perbandingan-30-hari"]';
        //total pelanggan
        this.total_pelanggan_title = '[data-testid = "main-dashboard__text__total-pelanggan-title"]';
        this.total_pelanggan_value = '[data-testid = "main-dashboard__text__total-pelanggan-value"]';
        this.total_pelanggan_button = '[data-testid = "main-dashboard__button__total-pelanggan-button"]';
        this.total_pelanggan_percentage = '[data-testid = "main-dashboard__text__total-pelanggan-percentage"]';
        this.total_pelanggan_lihat_detail = '[data-testid = "main-dashboard__link__total-pelanggan-lihat-detail"]';
        this.total_pelanggan_perbandingan_30_hari = '[data-testid = "main-dashboard__text__total-pelanggan-perbandingan-30-hari"]';
        // graph
        this.total_order_chart = '[data-testid = "main-dashboard__total-order-graph-chart"]';
        this.total_pemasukan_chart = '[data-testid = "main-dashboard__total-pemasukan-graph-chart"]';
        this.total_pelanggan_chart = '[data-testid = "main-dashboard__total-pelanggan-graph-chart"]';

    }
}
module.exports = {MainDashboardRevampPage};