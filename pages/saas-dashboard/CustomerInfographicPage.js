const { expect } = require("@playwright/test");

class CustomerInfographicPage {

constructor(page) {
    this.page = page;
    // page title
    this.infografis_pelanggan_page_title = '[data-testid="customer-infographic__text__title"]';
    // notification bar
    this.notification_seller_academy_text = '[data-testid="customer-infographic__text__notification-message"]';
    this.notification_seller_academy_text_link = '[data-testid="customer-infographic__text-link__to-seller-academy';
    // transaction period date filter
    this.waktu_mulai_datepicker = '[data-testid="customer-infographic__datepicker__start-time"]';
    this.waktu_berakhir_datepicker = '[data-testid="customer-infographic__datepicker__end-time"]';
    this.terapkan_filter_button = '[data-testid="customer-infographic__button__apply"]';
    // select marketplace checkbox
    this.shopee_checkbox = '[data-testid="customer-infographic__checkbox__shopee"]';
    this.tokopedia_checkbox = '[data-testid="customer-infographic__checkbox__tokopedia"]';
    // placeholder text when no data
    this.no_data_placeholder_heading_text = '[data-testid="customer-infographic__text__no-data-placeholder-heading-text"]';
    this.no_data_placeholder_normal_text = '[data-testid="customer-infographic__text__no-data-placeholder-normal-text"]';
    this.tambah_toko_online_button = '[data-testid="customer-infographic__button__add-marketplace-connection"]';
    // popup marketplace connection
    this.popup_marketplace_connection_close_icon = '[data-testid="marketplace-connection-popup__icon__close"]';
    this.popup_marketplace_connection_title = '[data-testid="marketplace-connection-popup__text__title"]';
    this.popup_marketplace_connection_content = '[data-testid="marketplace-connection-popup__text__content"]';
    this.popup_marketplace_connection_kembali_button = '[data-testid="marketplace-connection-popup__button__back"]';
    this.popup_marketplace_connection_koneksikan_toko_button = '[data-testid="marketplace-connection-popup__button__connect-marketplace"]';
    // --  infographic section  -- //
    // customer location section
    this.lokasi_pelanggan_title = '[data-testid="customer-infographic__text__customer-location-title"]';
    this.lokasi_pelanggan_subtitle = '[data-testid="customer-infographic__text__customer-location-subtitle"]';
    this.province_list_text = '[data-testid="customer-infographic__text__province-name"]';
    this.province_number_of_order_text = '[data-testid="customer-infographic__text__province-number-of-order"]';
    this.city_list_text = '[data-testid="customer-infographic__text__city-name"]';
    this.city_number_of_order_text = '[data-testid="customer-infographic__text__city-number-of-order"]';
    this.city_number_of_order_map_chart_tooltip = '[data-testid="customer-infographic__map-chart__city-number-of-order-tooltip__message"]';
    this.lokasi_list_empty_data_placeholder_title = '[data-testid="customer-infographic__text__customer-location-empty-data__title"]';
    this.lokasi_list_empty_data_placeholder_desc ='[data-testid="customer-infographic__text__customer-location-empty-data__description"]';
    // customer location maps area
    this.aceh_maps_area = '[data-testid="customer-infographic__maps__aceh"]';
    this.aceh_maps_bubble = '[data-testid="customer-infographic__bubble__aceh"]';
    this.bali_maps_area = '[data-testid="customer-infographic__maps__bali"]';
    this.bali_maps_bubble = '[data-testid="customer-infographic__bubble__bali"]';
    this.bangka_belitung_maps_area = '[data-testid="customer-infographic__maps__bangka-belitung"]';
    this.bangka_belitung_maps_bubble = '[data-testid="customer-infographic__bubble__bangka-belitung"]';
    this.banten_maps_area = '[data-testid="customer-infographic__maps__banten"]';
    this.banten_maps_bubble = '[data-testid="customer-infographic__bubble__banten"]';
    this.bengkulu_maps_area = '[data-testid="customer-infographic__maps__bengkulu"]';
    this.bengkulu_maps_bubble = '[data-testid="customer-infographic__bubble__bengkulu"]';
    this.gorontalo_maps_area = '[data-testid="customer-infographic__maps__gorontalo"]';
    this.gorontalo_maps_bubble = '[data-testid="customer-infographic__bubble__gorontalo"]';
    this.irian_jaya_barat_maps_area = '[data-testid="customer-infographic__maps__irian-jaya-barat"]';
    this.irian_jaya_barat_maps_bubble = '[data-testid="customer-infographic__bubble__irian-jaya-barat"]';
    this.jakarta_raya_maps_area = '[data-testid="customer-infographic__maps__jakarta-raya"]';
    this.jakarta_raya_maps_bubble = '[data-testid="customer-infographic__bubble__jakarta-raya"]';
    this.jambi_maps_area = '[data-testid="customer-infographic__maps__jambi"]';
    this.jambi_maps_bubble = '[data-testid="customer-infographic__bubble__jambi"]';
    this.jawa_barat_maps_area = '[data-testid="customer-infographic__maps__jawa-barat"]';
    this.jawa_barat_maps_bubble = '[data-testid="customer-infographic__bubble__jawa-barat"]';
    this.jawa_tengah_maps_area = '[data-testid="customer-infographic__maps__jawa-tengah"]';
    this.jawa_tengah_maps_bubble = '[data-testid="customer-infographic__bubble__jawa-tengah"]';
    this.jawa_timur_maps_area = '[data-testid="customer-infographic__maps__jawa-timur"]';
    this.jawa_timur_maps_bubble = '[data-testid="customer-infographic__bubble__jawa-timur"]';
    this.kalimantan_barat_maps_area = '[data-testid="customer-infographic__maps__kalimantan-barat"]';
    this.kalimantan_barat_maps_bubble = '[data-testid="customer-infographic__bubble__kalimantan-barat"]';
    this.kalimantan_selatan_maps_area = '[data-testid="customer-infographic__maps__kalimantan-selatan"]';
    this.kalimantan_selatan_maps_bubble = '[data-testid="customer-infographic__bubble__kalimantan-selatan"]';
    this.kalimantan_tengah_maps_area = '[data-testid="customer-infographic__maps__kalimantan-tengah"]';
    this.kalimantan_tengah_maps_bubble = '[data-testid="customer-infographic__bubble__kalimantan-tengah"]';
    this.kalimantan_timur_maps_area = '[data-testid="customer-infographic__maps__kalimantan-timur"]';
    this.kalimantan_timur_maps_bubble = '[data-testid="customer-infographic__bubble__kalimantan-timur"]';
    this.kalimantan_utara_maps_area = '[data-testid="customer-infographic__maps__kalimantan-utara"]';
    this.kalimantan_utara_maps_bubble = '[data-testid="customer-infographic__bubble__kalimantan-utara"]';
    this.kepulauan_riau_maps_area = '[data-testid="customer-infographic__maps__kepulauan-riau"]';
    this.kepulauan_riau_maps_bubble = '[data-testid="customer-infographic__bubble__kepulauan-riau"]';
    this.lampung_maps_area = '[data-testid="customer-infographic__maps__lampung"]';
    this.lampung_maps_bubble = '[data-testid="customer-infographic__bubble__lampung"]';
    this.maluku_utara_maps_area = '[data-testid="customer-infographic__maps__maluku-utara"]';
    this.maluku_utara_maps_bubble = '[data-testid="customer-infographic__bubble__maluku-utara"]';
    this.maluku_maps_area = '[data-testid="customer-infographic__maps__maluku"]';
    this.maluku_maps_bubble = '[data-testid="customer-infographic__bubble__maluku"]';
    this.nusa_tenggara_barat_maps_area = '[data-testid="customer-infographic__maps__nusa-tenggara-barat"]';
    this.nusa_tenggara_barat_maps_bubble = '[data-testid="customer-infographic__bubble__nusa-tenggara-barat"]';
    this.nusa_tenggara_timur_maps_area = '[data-testid="customer-infographic__maps__nusa-tenggara-timur"]';
    this.nusa_tenggara_timur_maps_bubble = '[data-testid="customer-infographic__bubble__nusa-tenggara-timur"]';
    this.papua_maps_area = '[data-testid="customer-infographic__maps__papua"]';
    this.papua_maps_bubble = '[data-testid="customer-infographic__bubble__papua"]';
    this.riau_maps_area = '[data-testid="customer-infographic__maps__riau"]';
    this.riau_maps_bubble = '[data-testid="customer-infographic__bubble__riau"]';
    this.sulawesi_barat_maps_area = '[data-testid="customer-infographic__maps__sulawesi-barat"]';
    this.sulawesi_barat_maps_bubble = '[data-testid="customer-infographic__bubble__sulawesi-barat"]';
    this.sulawesi_selatan_maps_area = '[data-testid="customer-infographic__maps__sulawesi-selatan"]';
    this.sulawesi_selatan_maps_bubble = '[data-testid="customer-infographic__bubble__sulawesi-selatan"]';
    this.sulawesi_tengah_maps_area = '[data-testid="customer-infographic__maps__sulawesi-tengah"]';
    this.sulawesi_tengah_maps_bubble = '[data-testid="customer-infographic__bubble__sulawesi-tengah"]';
    this.sulawesi_tenggara_maps_area = '[data-testid="customer-infographic__maps__sulawesi-tenggara"]';
    this.sulawesi_tenggara_maps_bubble = '[data-testid="customer-infographic__bubble__sulawesi-tenggara"]';
    this.sulawesi_utara_maps_area = '[data-testid="customer-infographic__maps__sulawesi-utara"]';
    this.sulawesi_utara_maps_bubble = '[data-testid="customer-infographic__bubble__sulawesi-utara"]';
    this.sumatra_barat_maps_area = '[data-testid="customer-infographic__maps__sumatera-barat"]';
    this.sumatra_barat_maps_bubble = '[data-testid="customer-infographic__bubble__sumatera-barat"]';
    this.sumatra_selatan_maps_area = '[data-testid="customer-infographic__maps__sumatera-selatan"]';
    this.sumatra_selatan_maps_bubble = '[data-testid="customer-infographic__bubble__sumatera-selatan"]';
    this.sumatra_utara_maps_area = '[data-testid="customer-infographic__maps__sumatera-utara"]';
    this.sumatra_utara_maps_bubble = '[data-testid="customer-infographic__bubble__sumatera-utara"]';
    this.yogyakarta_maps_area = '[data-testid="customer-infographic__maps__yogyakarta"]';
    this.yogyakarta_maps_bubble = '[data-testid="customer-infographic__bubble__yogyakarta"]';
    // customer average order value (AOV) section
    this.aov_title = '[data-testid="customer-infographic__text__aov-title"]';
    this.aov_subtitle = '[data-testid="customer-infographic__text__aov-subtitle"]';
    this.aov_amount_text = '[data-testid="customer-infographic__text__aov-amount"]';
    this.aov_per_trx_text = '[data-testid="customer-infographic__text__rate"]';
    this.aov_empty_data_placeholder_title = '[data-testid="customer-infographic__text__aov-empty-data__title"]';
    this.aov_empty_data_placeholder_desc ='[data-testid="customer-infographic__text__aov-empty-data__description"]';
    // customer gender section
    this.gender_title = '[data-testid="customer-infographic__text__gender-title"]';
    this.gender_subtitle = '[data-testid="customer-infographic__text__gender-subtitle"]';
    this.gender_pie_chart = '[data-testid="customer-infographic__pie-chart__pie-slice';
    this.gender_pie_chart_value = '[data-testid="customer-infographic__pie-chart__pie-label';
    this.gender_pie_chart_label = '[data-testid="customer-infographic__pie-chart__pie-legend';
    this.gender_empty_data_placeholder_title = '[data-testid="customer-infographic__text__gender-empty-data__title"]';
    this.gender_empty_data_placeholder_desc ='[data-testid="customer-infographic__text__gender-empty-data__description"]';
    // customer order frequency section
    this.order_frequency_title = '[data-testid="customer-infographic__text__order-frequency-title"]';
    this.order_frequency_subtitle = '[data-testid="customer-infographic__text__order-frequency-subtitle"]';
    this.order_frequency_bar_chart = '[data-testid="customer-infographic__bar-chart__bar';
    this.order_frequency_bar_chart_value = '[data-testid="customer-infographic__bar-chart__label';
    this.order_frequency_bar_chart_x_label = '[data-testid="customer-infographic__bar-chart__x-label';
    this.order_frequency_empty_data_placeholder_title = '[data-testid="customer-infographic__text__order-frequency-empty-data__title"]';
    this.order_frequency_empty_data_placeholder_desc ='[data-testid="customer-infographic__text__order-frequency-empty-data__description"]';
    // fotter information note section
    this.notes_total_transaction_text = '[data-testid="customer-infographic__text__notes-total-transaction"]';
    this.notes_updated_date_text = '[data-testid="customer-infographic__text__notes-updated-date"]';
}
}

module.exports = {CustomerInfographicPage};