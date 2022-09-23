const { expect } = require("@playwright/test");

class HomePage {

constructor(page) {
    this.page = page;
    //locators
    this.avatar = '[data-testid="home__menu__my-account"] > span > span:visible';
    // mobile view
    this.hamburger_menu = '[data-testid="home__icon__hamburger-menu"]'
    // -- sidebar menu -- //
    this.home_menu = '[data-testid="home__menu__home"]:visible';
    this.promosi_saya_menu = '[data-testid="home__menu__promotion"]:visible';
    this.manajemen_inventory_menu = '[data-testid="home__menu__management-inventory"]:visible';
    this.chat_dengan_pembeli_menu = '[data-testid="home__menu__chat-with-buyer"]:visible';
    this.landing_page_menu = '[data-testid="home__menu__chat-with-buyer"]:visible';
    // -- akunku menu -- //
    this.akunku_menu = '[data-testid="home__menu__my-account"]:visible'
    this.edit_profile_from_akunku_menu = '[data-testid="home__dropdown-menu__edit-profile"]';
    this.koneksi_toko_online_from_akunku_menu = '[data-testid="home__dropdown-menu__marketplace-connection"]';
    this.keluar_from_akunku_menu = '[data-testid="home__dropdown-menu__keluar"]';

    // -- Laporan page filter -- //
    this.laporan_title = '[data-testid="main-dashboard__text__title"]';
    this.laporan_subtitle = '[data-testid="main-dashboard__text__subtitle"]';
    // filter
    this.filter_button_mobile = '[data-testid="main-dashboard__button__filter"]';
    this.toko_online_dropdown = '[data-testid="main-dashboard__dropdown__marketplace"]';
    this.toko_online_shopee_dropdown_list = '[data-testid="main-dashboard__dropdownlist__shopee"]';
    this.toko_online_tokopedia_dropdown_list = '[data-testid="main-dashboard__dropdownlist__tokopedia"]';
    this.tipe_promosi_dropdown = '[data-testid="main-dashboard__dropdown__main-dashboard-type"]';
    this.tipe_promosi_diskon_dropdownlist = '[data-testid="main-dashboard__dropdownlist__discount"]';
    this.tipe_promosi_voucher_toko_dropdownlist = '[data-testid="main-dashboard__dropdownlist__shop-vouche"]';
    this.tipe_promosi_voucher_produk_dropdownlist = '[data-testid="main-dashboard__dropdownlist__product-voucher"]';
    this.waktu_mulai_datepicker = '[data-testid="main-dashboard__datepicker__start-time"]';
    this.waktu_berakhir_datepicker = '[data-testid="main-dashboard__datepicker__end-time"]';
    this.hapus_filter_button = '[data-testid="main-dashboard__button__delete-filter"]';
    this.terapkan_filter_button = '[data-testid="main-dashboard__text__apply"]';
    this.last_update_datetime = '[data-testid="main-dashboard__text__last-update-datetime"]';
    // -- section ikhtisar -- //
    this.ikhtisar_section_title = '[data-testid="main-dashboard-ikhtisar__text__title"]';
    this.ikhtisar_section_subtitle = '[data-testid="main-dashboard-ikhtisar__text__subtitle"]';
    this.metric_card_ikhtisar_title = '[data-testid="main-dashboard-ikhtisar__text__title-metric"]';
    this.metric_card_ikhtisar_value = '[data-testid="main-dashboard-ikhtisar__text__value-metric"]';
    this.metric_card_ikhtisar_tooltip_icon = '[data-testid="main-dashboard-ikhtisar__icon__tooltip-metric"]';
    this.metric_card_ikhtisar_tooltip_content = '[data-testid="main-dashboard-ikhtisar__text__tooltip-metric"]';
    this.metric_card_ikhtisar_action_button = '[data-testid="main-dashboard-ikhtisar__button__action-metric"]';
    this.metric_card_ikhtisar_action_ubah_metrik = '[data-testid="main-dashboard-ikhtisar__button__change-metric"]';
    this.metric_card_ikhtisar_action_hapus_metrik = '[data-testid="main-dashboard-ikhtisar__button__delete-metric"]';
    this.atur_metrik_iktisar_button = '[data-testid="main-dashboard-ikhtisar__button__set-metric"]';
    this.ingin_tahu_lebih_banyak_promosi_notification_bar_text = '[data-testid="main-dashboard-ikhtisar__text__notificatin-bar"]';
    this.ingin_tahu_lebih_banyak_promosi_klik_disini_link= '[data-testid="main-dashboard-ikhtisar__link-text__click-here"]';
    // -- section grafik -- //
    this.grafik_section_title = '[data-testid="main-dashboard-graphic__text__title"]';
    this.grafik_section_subtitle = '[data-testid="main-dashboard-graphic__text__subtitle"]';
    // dropdown list metric 1
    this.grafik_metric_1_dropdown = '[data-testid="main-dashboard-graphic__dropdown__metric-1"]';
    this.grafik_metric_1_cari_metrik_field = '[data-testid="main-dashboard-graphic__field__search-metric-1"]';
    this.grafik_metric_1_pengeluaran_promosi_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__promotion-cost-metric-1"]';
    this.grafik_metric_1_penghasilan_dari_promosi_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__income-from-promotion-metric-1"]';
    this.grafik_metric_1_jumlah_pembeli_dari_promosi_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__total-buyer-from-promotion-metric-1"]';
    this.grafik_metric_1_jumlah_pembeli_total_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__total-buyer-metric-1"]';
    this.grafik_metric_1_jumlah_pesanan_dari_promosi_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__order-from-promotion-metric-1"]';
    this.grafik_metric_1_jumlah_pesanan_total_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__total-order-metric-1"]';
    this.grafik_metric_1_penghasilan_total_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__total-income-metric-1"]';
    // dropdown list metric 2
    this.grafik_metric_2_dropdown = '[data-testid="main-dashboard-graphic__dropdown__metric-2"]';
    this.grafik_metric_2_cari_metrik_field = '[data-testid="main-dashboard-graphic__field__search-metric-2"]';
    this.grafik_metric_2_pengeluaran_promosi_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__promotion-cost-metric-2"]';
    this.grafik_metric_2_penghasilan_dari_promosi_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__income-from-promotion-metric-2"]';
    this.grafik_metric_2_jumlah_pembeli_dari_promosi_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__total-buyer-from-promotion-metric-2"]';
    this.grafik_metric_2_jumlah_pembeli_total_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__total-buyer-metric-2"]';
    this.grafik_metric_2_jumlah_pesanan_dari_promosi_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__order-from-promotion-metric-2"]';
    this.grafik_metric_2_jumlah_pesanan_total_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__total-order-metric-2"]';
    this.grafik_metric_2_penghasilan_total_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__total-income-metric-2"]';
    // line chart
    this.grafik_metric_2_line_chart = '[data-testid="main-dashboard-graphic__line-chart__metric-1"]';
    this.grafik_metric_2_line_chart = '[data-testid="main-dashboard-graphic__line-chart__metric-2"]';
    this.grafik_no_data_title = '[data-testid="main-dashboard-graphic__text__no-data-title"]';
    this.grafik_no_data_subtille = '[data-testid="main-dashboard-graphic__text__no-data-subtitle"]';
    // left y axis
    this.left_y_axis_title = '[data-testid="main-dashboard-graphic__text__left-y-axis-title]';
    this.left_y_axis_number_1 = '[data-testid="main-dashboard-graphic__text__left-y-axis-number-1';
    this.left_y_axis_number_2 = '[data-testid="main-dashboard-graphic__text__left-y-axis-number-2';
    this.left_y_axis_number_3 = '[data-testid="main-dashboard-graphic__text__left-y-axis-number-3';
    this.left_y_axis_number_4 = '[data-testid="main-dashboard-graphic__text__left-y-axis-number-4';
    this.left_y_axis_number_5 = '[data-testid="main-dashboard-graphic__text__left-y-axis-number-5';
    this.left_y_axis_number_6 = '[data-testid="main-dashboard-graphic__text__left-y-axis-number-6';
    // right y axis
    this.right_y_axis_title = '[data-testid="main-dashboard-graphic__text__right-y-axis-title"]';
    this.right_y_axis_number_1 = '[data-testid="main-dashboard-graphic__text__right-y-axis-number-1';
    this.right_y_axis_number_2 = '[data-testid="main-dashboard-graphic__text__right-y-axis-number-2';
    this.right_y_axis_number_3 = '[data-testid="main-dashboard-graphic__text__right-y-axis-number-3';
    this.right_y_axis_number_4 = '[data-testid="main-dashboard-graphic__text__right-y-axis-number-4';
    this.right_y_axis_number_5 = '[data-testid="main-dashboard-graphic__text__right-y-axis-number-5';
    this.right_y_axis_number_6 = '[data-testid="main-dashboard-graphic__text__right-y-axis-number-6';
    // x axis
    this.x_axis_number = '[data-testid="main-dashboard-graphic__text__x-axis-number';
    // tooltip apex date
    this.apex_tooltip_date_value = '[data-testid="main-dashboard-graphic__text__apex_tooltip_date_value';
    // tooltip apex metric 1
    this.apex_tooltip_metric1_value = '[data-testid="main-dashboard-graphic__text__apex-tooltip-metric1-value';
    // tooltip apex metric 2
    this.apex_tooltip_metric2_value = '[data-testid="main-dashboard-graphic__text__apex-tooltip-metric2-value';
    // -- popup change ikhtisar metric -- //
    this.popup_change_metric_title = '[data-testid="main-dashboard-popup-change-metric__text__popup-title"]';
    this.popup_change_metric_unset_section_title = '[data-testid="main-dashboard-popup-change-metric__text__unset-metrics-section-title"]';
    this.popup_change_metric_selected_info_text = '[data-testid="main-dashboard-popup-change-metric__text__selected-info"]';
    this.popup_change_metric_seleted_counter = '[data-testid="main-dashboard-popup-change-metric__text__selected-counter"]';
    this.popup_change_metric_already_set_section_title = '[data-testid="main-dashboard-popup-change-metric__text__already-set-section-title]';
    this.popup_change_metric_already_set_expand_icon = '[data-testid="main-dashboard-popup-change-metric__icon__already-set-expand"]';
    // metric cards can be selected
    this.popup_change_metric_card_unset_title = '[data-testid="main-dashboard-popup-change-metric__text__unset-metric-cards-title"]';
    this.popup_change_metric_card_unset_description = '[data-testid="main-dashboard-popup-change-metric__text__unset-metric-cards-description"]';
    // metric cards has been selected
    this.popup_change_metric_card_already_set_title = '[data-testid="main-dashboard-popup-change-metric__text__already-set-metric-cards-title"]';
    this.popup_change_metric_card_already_set_description = '[data-testid="main-dashboard-popup-change-metric__text__already-set-metric-cards-description"]';
    // metric cards popup button
    this.popup_change_metric_card_kembali_button = '[data-testid="main-dashboard-popup-change-metric__button__back"]';
    this.popup_change_metric_card_terapkan_button = '[data-testid="main-dashboard-popup-change-metric__button__apply"]';
}

async clickEditProfileMenu() {
    // Click akunku menu
    await this.page.click(this.akunku_menu);
    // Click edit profil menu
    await this.page.click(this.edit_profile_from_akunku_menu);
}

async clickKoneksiTokoOnlineMenu() {
    // Click akunku menu
    await this.page.click(this.akunku_menu);
    // Click koneksi toko online menu
    await this.page.click(this.koneksi_toko_online_from_akunku_menu);
}

async clickKeluarMenu() {
    // Click akunku menu
    await this.page.click(this.akunku_menu);
    // Click keluar menu
    await this.page.waitForSelector(this.keluar_from_akunku_menu);
    await this.page.click(this.keluar_from_akunku_menu);
}

async verifySuccessLogin() {
    await expect(this.page.locator(this.akunku_menu)).toBeVisible();
}

async verifyAvatar(name) {
    const fullName  = name.split(' ');
    const initials = fullName.shift().charAt(0).toUpperCase() + fullName.pop().charAt(0).toUpperCase();
    const avatar = await this.page.locator(this.avatar).first().textContent();
    await expect(avatar).toEqual(initials);
}

async goToMyPromotionMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to promosi saya
    await this.page.click(this.promosi_saya_menu);
}

async checkMobileView() {
    const mobileview = await this.page.locator(this.hamburger_menu).isVisible();
    if (mobileview) {
        await this.page.click(this.hamburger_menu);
    }
}

}

module.exports = {HomePage};