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
    this.manajemen_inventory_menu = '[data-testid="home__menu__inventory"]:visible';
    this.daftar_produk_submenu = '[data-testid="home__submenu__product-list"]:visible';
    this.chat_dengan_pembeli_menu = '[data-testid="home__menu__chat-with-buyer"]:visible';
    this.landing_page_menu = '[data-testid="home__menu__chat-with-buyer"]:visible';
    this.infografis_pembeli_menu = '[data-testid="home__menu__demographics"]:visible'
    this.daftar_webinar_menu = '[data-testid="home__menu__events-list"]:visible'
    this.pusat_bantuan_menu = '[data-testid="home__menu__help-center"]:visible'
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
    this.metric_card_ikhtisar_tooltip_icon = '[data-testid="main-dashboard-ikhtisar__metrics__tooltip]';
    this.metric_card_ikhtisar_tooltip_content = '[data-testid="main-dashboard-ikhtisar__metrics__tooltip_message"]';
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
    this.grafik_metric_1_cari_metrik_field_error = '[data-testid="main-dashboard-graphic__field__search-metric-1__error"]';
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
    this.grafik_metric_2_cari_metrik_field_error = '[data-testid="main-dashboard-graphic__field__search-metric-2__error"]';
    this.grafik_metric_2_pengeluaran_promosi_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__promotion-cost-metric-2"]';
    this.grafik_metric_2_penghasilan_dari_promosi_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__income-from-promotion-metric-2"]';
    this.grafik_metric_2_jumlah_pembeli_dari_promosi_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__total-buyer-from-promotion-metric-2"]';
    this.grafik_metric_2_jumlah_pembeli_total_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__total-buyer-metric-2"]';
    this.grafik_metric_2_jumlah_pesanan_dari_promosi_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__order-from-promotion-metric-2"]';
    this.grafik_metric_2_jumlah_pesanan_total_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__total-order-metric-2"]';
    this.grafik_metric_2_penghasilan_total_dropdown_list = '[data-testid="main-dashboard-graphic__dropdown-list__total-income-metric-2"]';
    // line chart
    this.grafik_metric_1_line_chart = '[data-testid="main-dashboard-graphic__line-chart__metric-1"]';
    this.grafik_metric_2_line_chart = '[data-testid="main-dashboard-graphic__line-chart__metric-2"]';
    this.grafik_no_data_title = '[data-testid="main-dashboard-graphic__text__no-data-title"]';
    this.grafik_no_data_subtitle = '[data-testid="main-dashboard-graphic__text__no-data-subtitle"]';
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
    this.popup_setting_metric_card_tambahkan_metric_button = '[data-testid="main-dashboard-popup-change-metric__button__add-metric"]';
    this.popup_setting_metric_card_ubah_metric_button = '[data-testid="main-dashboard-popup-change-metric__button__choose-and-update"]';
    this.kirim_link_verifikasi_email_notification_bar = '[data-testid="main-dashboard__text__notification-bar"]'
    this.snackbar_success_update_metric = '[data-testid="main-dashboard__text__notification-bar-success-update"]'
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
    await this.page.waitForTimeout(2000);
    await this.page.dblclick(this.keluar_from_akunku_menu);
}

async verifySuccessLogin() {
    await expect(this.page.locator(this.akunku_menu)).toBeVisible();
}

async validateUnverifiedUserAccess(){
    await expect(this.page.locator(this.akunku_menu)).toBeVisible();
    await expect(this.page.locator(this.promosi_saya_menu)).not.toBeVisible();
    await expect(this.page.locator(this.manajemen_inventory_menu)).not.toBeVisible();
    await expect(this.page.locator(this.infografis_pembeli_menu)).not.toBeVisible();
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

async verifySnackbarEmailVerificationIsDisplayed() {
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar)).toBeVisible();
}

async checkMobileView() {
    const mobileview = await this.page.locator(this.hamburger_menu).isVisible();
    if (mobileview) {
        await this.page.click(this.hamburger_menu);
    }
}

async checkFilterOnMobile() {
    const filterMobile = await this.page.locator(this.filter_button_mobile).isVisible();
    if (filterMobile) {
        await this.page.click(this.filter_button_mobile);
    }
}

async verifyDefaultFilterMainDashboard() {
    // Mobile filter check
    await this.checkFilterOnMobile();
    // Assert toko online default value
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveText('Semua');
    // Assert tipe promosi default value
    await expect(this.page.locator(this.tipe_promosi_dropdown)).toHaveText('Semua');
    // Assert start time default value
    const start_date = await this.setDate(-15);
    await expect(this.page.locator(this.waktu_mulai_datepicker)).toHaveText(start_date);
    // Assert end time default value
    const end_date = await this.setDate(0);
    await expect(this.page.locator(this.waktu_berakhir_datepicker)).toHaveText(end_date);
    // Assert Hapus filter and Terapkan button
    await expect(this.page.locator(this.hapus_filter_button)).toBeEnabled();
    await expect(this.page.locator(this.terapkan_filter_button)).toBeEnabled();
    // Assert last update time
    await expect(this.page.locator(this.last_update_datetime)).toBeVisible();
}

async goToHomepage() {
    // Check mobile view
    await this.checkMobileView();
    // Go to promosi saya
    await this.page.click(this.home_menu);
}

async verifyDefaultIkhtisarMainDashboard() {
    // Assert title ikhtisar section
    await expect(this.page.locator(this.ikhtisar_section_title)).toHaveText('Ikhtisar');
    // Assert subtitle ikhtisar section
    await expect(this.page.locator(this.ikhtisar_section_subtitle)).toHaveText('Kamu dapat memilih maks. 6 metrik untuk ditampilkan dalam ikhtisar.');
    // Assert first section default
    await expect(this.page.locator(this.metric_card_ikhtisar_title+">> nth=0")).toHaveText('Pengeluaran Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value+">> nth=0")).toBeVisible();
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon+">> nth=0")).toBeVisible();
    await this.page.click(this.metric_card_ikhtisar_tooltip_icon+">> nth=0");
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content+">> nth=0")).toHaveText('Total diskon atau cashback dari seluruh pesanan.');
    await this.page.click(this.metric_card_ikhtisar_action_button+">> nth=0");
    await expect(this.page.locator(this.metric_card_ikhtisar_action_ubah_metrik+">> nth=0")).toBeVisible();
    await expect(this.page.locator(this.metric_card_ikhtisar_action_hapus_metrik+">> nth=0")).not.toBeVisible();
    // Assert second section default
    await expect(this.page.locator(this.metric_card_ikhtisar_title+">> nth=1")).toHaveText('Penghasilan Dari Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value+">> nth=1")).toBeVisible();
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon+">> nth=1")).toBeVisible();
    await this.page.click(this.metric_card_ikhtisar_tooltip_icon+">> nth=1");
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content+">> nth=1")).toHaveText('Total pesanan yang menggunakan promosi, diluar biaya pengiriman.');
    await this.page.click(this.metric_card_ikhtisar_action_button+">> nth=1");
    await expect(this.page.locator(this.metric_card_ikhtisar_action_ubah_metrik+">> nth=1")).toBeVisible();
    await expect(this.page.locator(this.metric_card_ikhtisar_action_hapus_metrik+">> nth=1")).not.toBeVisible();
    // Assert third section default
    await expect(this.page.locator(this.atur_metrik_iktisar_button+">> nth=1")).toBeVisible();
}

async verifyDefaultGrafikMainDashboard() {
    // Assert title ikhtisar section
    await expect(this.page.locator(this.grafik_section_title)).toHaveText('Grafik Laporan');
    // Assert subtitle ikhtisar section
    await expect(this.page.locator(this.grafik_section_subtitle)).toHaveText('Kamu dapat memilih maks. 6 metrik untuk ditampilkan dalam ikhtisar.');
    // Assert first grafik metrics section default
    await expect(this.page.locator(this.grafik_metric_1_dropdown)).toHaveText('Pengeluaran Promosi');
    await expect(this.page.locator(this.left_y_axis_title)).toHaveText('Pengeluaran Promosi (IDR)');
    await expect(this.page.locator(this.left_y_axis_number_1)).toHaveText('0');
    await expect(this.page.locator(this.left_y_axis_number_2)).toHaveText('20.000 k');
    await expect(this.page.locator(this.left_y_axis_number_3)).toHaveText('40.000 k');
    await expect(this.page.locator(this.left_y_axis_number_4)).toHaveText('60.000 k');
    await expect(this.page.locator(this.left_y_axis_number_5)).toHaveText('80.000 k');
    await expect(this.page.locator(this.left_y_axis_number_6)).toHaveText('100.000 k');
    // Assert second grafik metrics section default
    await expect(this.page.locator(this.grafik_metric_2_dropdown)).toHaveText('Penghasilan Dari Promosi');
    await expect(this.page.locator(this.right_y_axis_title)).toHaveText('Penghasilan Dari Promosi (IDR)');
    await expect(this.page.locator(this.right_y_axis_number_1)).toHaveText('0');
    await expect(this.page.locator(this.right_y_axis_number_2)).toHaveText('20.000 k');
    await expect(this.page.locator(this.right_y_axis_number_3)).toHaveText('40.000 k');
    await expect(this.page.locator(this.right_y_axis_number_4)).toHaveText('60.000 k');
    await expect(this.page.locator(this.right_y_axis_number_5)).toHaveText('80.000 k');
    await expect(this.page.locator(this.right_y_axis_number_6)).toHaveText('100.000 k');
}

async verifyIkhtisarAndGrafikMainDashboardWithoutConnectMarketplace() {
    await this.verifyDefaultFilterMainDashboard();
    // Assert Ikhtisar metrics default value
    await expect(this.page.locator(this.metric_card_ikhtisar_title+">> nth=0")).toHaveText('Pengeluaran Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value+">> nth=0")).toHaveText('IDR -');
    // Assert second section default
    await expect(this.page.locator(this.metric_card_ikhtisar_title+">> nth=1")).toHaveText('Penghasilan Dari Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value+">> nth=1")).toHaveText('IDR -');
    // Assert first grafik metrics section default
    await expect(this.page.locator(this.grafik_metric_1_dropdown)).toHaveText('Pengeluaran Promosi');
    await expect(this.page.locator(this.left_y_axis_title)).toHaveText('Pengeluaran Promosi (IDR)');
    // Assert second grafik metrics section default
    await expect(this.page.locator(this.grafik_metric_2_dropdown)).toHaveText('Penghasilan Dari Promosi');
    await expect(this.page.locator(this.right_y_axis_title)).toHaveText('Penghasilan Dari Promosi (IDR)');
    // Assert grafik value
    await expect(this.page.locator(this.grafik_no_data_title)).toHaveText('Tidak ada data');
    await expect(this.page.locator(this.grafik_no_data_subtitle)).toHaveText('Buat dan jalankan promosi baru untuk menampilkan data.');
}

async verifyIkhtisarAndGrafikMainDashboardWithConnectMarketplaceNoOrderDataTrx() {
    await this.verifyDefaultFilterMainDashboard();
    // Assert Ikhtisar metrics default value
    await expect(this.page.locator(this.metric_card_ikhtisar_title+">> nth=0")).toHaveText('Pengeluaran Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value+">> nth=0")).toHaveText('IDR 0');
    await expect(this.page.locator(this.metric_card_ikhtisar_value+">> nth=0")).toHaveText('IDR -');
    // Assert second section default
    await expect(this.page.locator(this.metric_card_ikhtisar_title+">> nth=1")).toHaveText('Penghasilan Dari Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value+">> nth=1")).toHaveText('IDR 0');
    await expect(this.page.locator(this.metric_card_ikhtisar_value+">> nth=1")).toHaveText('IDR -');
    // Assert first grafik metrics section default
    await expect(this.page.locator(this.grafik_metric_1_dropdown)).toHaveText('Pengeluaran Promosi');
    await expect(this.page.locator(this.left_y_axis_title)).toHaveText('Pengeluaran Promosi (IDR)');
    // Assert second grafik metrics section default
    await expect(this.page.locator(this.grafik_metric_2_dropdown)).toHaveText('Penghasilan Dari Promosi');
    await expect(this.page.locator(this.right_y_axis_title)).toHaveText('Penghasilan Dari Promosi (IDR)');
    // Assert grafik value
    await expect(this.page.locator(this.grafik_metric_1_line_chart)).toBeVisible();
    await expect(this.page.locator(this.grafik_metric_2_line_chart)).toBeVisible();
}

async verifyIkhtisarAndGrafikMainDashboardWithConnectMarketplaceThereIsOrderData() {
    await this.verifyDefaultFilterMainDashboard();
    // Assert Ikhtisar metrics default value
    await expect(this.page.locator(this.metric_card_ikhtisar_title+">> nth=0")).toHaveText('Pengeluaran Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value+">> nth=0")).not.toHaveText('IDR 0');
    await expect(this.page.locator(this.metric_card_ikhtisar_value+">> nth=0")).not.toHaveText('IDR -');
    // Assert second section default
    await expect(this.page.locator(this.metric_card_ikhtisar_title+">> nth=1")).toHaveText('Penghasilan Dari Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value+">> nth=1")).not.toHaveText('IDR 0');
    await expect(this.page.locator(this.metric_card_ikhtisar_value+">> nth=1")).not.toHaveText('IDR -');
    // Assert first grafik metrics section default
    await expect(this.page.locator(this.grafik_metric_1_dropdown)).toHaveText('Pengeluaran Promosi');
    await expect(this.page.locator(this.left_y_axis_title)).toHaveText('Pengeluaran Promosi (IDR)');
    // Assert second grafik metrics section default
    await expect(this.page.locator(this.grafik_metric_2_dropdown)).toHaveText('Penghasilan Dari Promosi');
    await expect(this.page.locator(this.right_y_axis_title)).toHaveText('Penghasilan Dari Promosi (IDR)');
    // Assert grafik value
    await expect(this.page.locator(this.grafik_metric_1_line_chart)).toBeVisible();
    await expect(this.page.locator(this.grafik_metric_2_line_chart)).toBeVisible();
}

async filterBasedOnOnlineShop(online_shop) {
    await this.checkFilterOnMobile();
    await this.page.click(this.toko_online_dropdown);
    if (online_shop == 'Shopee'){
        await this.page.click(this.toko_online_shopee_dropdown_list);
    } else if (online_shop == 'Tokopedia'){
        await this.page.click(this.toko_online_tokopedia_dropdown_list);
    }
}

async verifyFilterBasedOnOnlineShop(online_shop) {
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveText(online_shop);
}

async filterBasedOnPromotionType(promotion_type) {
    await this.checkFilterOnMobile();
    await this.page.click(this.tipe_promosi_dropdown);
    if (promotion_type == 'Voucher Toko'){
        await this.page.click(this.tipe_promosi_voucher_toko_dropdownlist);
    } else if (promotion_type == 'Voucher Produk'){
        await this.page.click(this.tipe_promosi_voucher_produk_dropdownlist);
    } else if (promotion_type == 'Diskon'){
        await this.page.click(this.tipe_promosi_diskon_dropdownlist);
    }
}

async verifyFilterBasedOnPromotionType(promotion_type) {
    await expect(this.page.locator(this.tipe_promosi_dropdown)).toHaveText(promotion_type);
}

async clickTerapkanButton() {
    await this.page.click(this.terapkan_filter_button);
}

async resetFilter() {
    await this.page.click(this.hapus_filter_button);
}

async verifyAfterResetFilter() {
    await expect(this.page.locator(this.toko_online_dropdown)).toHaveText('Semua');
    await expect(this.page.locator(this.tipe_promosi_dropdown)).toHaveText('Semua');
    await expect(this.page.locator(this.waktu_mulai_datepicker)).toHaveText(await this.setDate(-15));
    await expect(this.page.locator(this.waktu_berakhir_datepicker)).toHaveText(await this.setDate(0));
}

async filterBasedOnDatePeriodAndVerifyPeriodDate(start, end) {
    // Set date period
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDate(start));
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDate(end));
    await this.clickTerapkanButton();
    // Verify date period
    await expect(this.page.locator(this.waktu_mulai_datepicker)).toHaveText(await this.setDate(start));
    await expect(this.page.locator(this.waktu_berakhir_datepicker)).toHaveText(await this.setDate(end));
}

async addIkhtisarMetrics() {
    await this.page.click(this.atur_metrik_iktisar_button);
    // Select 4 metrics
    for (let i = 0; i < 5; x++)  {
        await this.page.click(this.popup_change_metric_card_unset_title).nth(index);
    }
    await this.page.click(this.popup_setting_metric_card_tambahkan_metric_button);
}

async metric() {
    let metric_list = [];
    let total_metric_list = await this.page.locator(this.metric_card_ikhtisar_title).count();
    // get product name in list
    for (let i = 0; i < total_metric_list; i++)  {
        metric_list.push(await this.page.locator(this.metric_card_ikhtisar_title).nth(i).textContent());
    }
    return metric_list
}

async verifyTooltipDescription(...metrics) {
    // count total metrics in list
    let metrics_list = await this.metric();
    let total_metric_list = metrics_list.count();
    // Assert title and subtitle ikhtisar section
    await expect(this.page.locator(this.ikhtisar_section_title)).toHaveText('Ikhtisar');
    await expect(this.page.locator(this.ikhtisar_section_subtitle)).toHaveText('Kamu dapat memilih maks. 6 metrik untuk ditampilkan dalam ikhtisar.');
    // verify marketplace lists
    for (let i = 0; i < total_metric_list.length; x++)  {
        let index = total_metric_list.indexOf(await metrics[i].name);
        await expect(this.page.locator(this.metric_card_ikhtisar_title).nth(index)).toHaveText(await metrics[i].name);
        await this.page.click(this.metric_card_ikhtisar_tooltip_icon).nth(index);
        await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content).nth(index)).toHaveText(await metrics[i].description);
    }
}

async verifyDeleteButtonNotShowingWhenMetricsTotalIsTwo() {
    // Verify total default metrics
    get_total_ikhtisar_metrics = await this.page.locator(this.ikhtisar_section_title).count();
    expect(get_total_ikhtisar_metrics).toEqual(2)
    // Verify Delete button not showing
    for (let i = 0; i < get_total_ikhtisar_metrics; x++)  {
        await this.page.click(this.metric_card_ikhtisar_action_button).nth(i);
        await expect(this.page.locator(this.metric_card_ikhtisar_action_ubah_metrik)).toBeVisible();
        await expect(this.page.locator(this.metric_card_ikhtisar_action_hapus_metrik)).not.toBeVisible();
    }
}

async verifyTotalMaximumMetricCard() {
    // Verify total maximum metrics
    get_total_ikhtisar_metrics = await this.page.locator(this.ikhtisar_section_title).count();
    expect(get_total_ikhtisar_metrics).toEqual(6)
}

async verifyDeleteButtonShowing() {
    // Verify total default metrics
    get_total_ikhtisar_metrics = await this.page.locator(this.ikhtisar_section_title).count();
    expect(get_total_ikhtisar_metrics).toEqual(6)
    // Verify Delete button not showing
    for (let i = 0; i < get_total_ikhtisar_metrics; x++)  {
        await this.page.click(this.metric_card_ikhtisar_action_button).nth(i);
        await expect(this.page.locator(this.metric_card_ikhtisar_action_ubah_metrik)).toBeVisible();
        await expect(this.page.locator(this.metric_card_ikhtisar_action_hapus_metrik)).toBeVisible();
    }
}

async deleteMetrics() {
    // Verify total default metrics
    get_total_ikhtisar_metrics = await this.page.locator(this.ikhtisar_section_title).count();
    expect(get_total_ikhtisar_metrics).toEqual(6)
    // Delete metrics
    for (let i = 0; i < 4; x++)  {
        await this.page.click(this.metric_card_ikhtisar_action_button).nth(i);
        await this.page.click(this.metric_card_ikhtisar_action_hapus_metrik).nth(i);
    }
    // Verify total metrics after delete metrics is 2
    get_total_ikhtisar_metrics_after_delete = await this.page.locator(this.ikhtisar_section_title).count();
    expect(get_total_ikhtisar_metrics_after_delete).toEqual(2)
}

async EditIhtisarMetric() {
    await this.page.click(this.metric_card_ikhtisar_action_button+">> nth=0");
    await this.page.click(this.metric_card_ikhtisar_action_ubah_metrik+">> nth=0");
    // choose and get the data unselected first metrics on popup
    get_first_metrics_data_title = await this.page.textContent(this.popup_change_metric_card_unset_title+">> nth=0");
    get_first_metrics_data_description = await this.page.textContent(this.popup_change_metric_card_unset_description+">> nth=0");
    await this.page.click(this.popup_change_metric_card_unset_title+">> nth=0");
    // Click choose and update button
    await this.page.click(this.popup_setting_metric_card_ubah_metric_button);
    await expect(this.page.locator(this.snackbar_success_update_metric)).toBeVisible();
    // Verify first ikhtisar card already updated
    await expect(this.page.locator(this.metric_card_ikhtisar_title+">> nth=0")).toHaveText(get_first_metrics_data_title);
}

async searchInvalidMetricNameOnGrafikLaporanSection() {
    await this.page.click(this.grafik_metric_1_dropdown);
    await this.page.fill(this.grafik_metric_1_cari_metrik_field, 'asasasasasa');
    await expect(this.page.locator(this.grafik_metric_1_cari_metrik_field_error)).toHaveText('Keyword yang dipilih tidak ada! Silakan pilih keyword yang tersedia');
}

async editMetricsAndVerifyTheTitleMetrics() {
    // Change metrics 1
    await this.page.click(this.grafik_metric_1_dropdown);
    await this.page.click(this.grafik_metric_1_penghasilan_total_dropdown_list);
    // Verify metrics and title metrics 1
    await expect(this.page.locator(this.grafik_metric_1_dropdown)).toHaveText('Penghasilan Total');

    // Change metrics 2
    await this.page.click(this.grafik_metric_2_dropdown);
    await this.page.click(this.grafik_metric_2_jumlah_pembeli_total_dropdown_list);
    // Verify metrics and title metrics 1
    await expect(this.page.locator(this.grafik_metric_2_dropdown)).toHaveText('Jumlah Total Pembeli');
}

async verifyLearnPromotionLink() {
    await expect(this.page.locator(this.ingin_tahu_lebih_banyak_promosi_notification_bar_text)).toBeVisible();
    await this.page.click(this.ingin_tahu_lebih_banyak_promosi_klik_disini_link);
    await expect(this.page).toHaveURL(/.*\/learn-promotion/);
}

async customerInfographicMenuHidden() {
    await expect(this.page.locator(this.infografis_pembeli_menu)).not.toBeVisible();
}

async clickCustomerInfographicMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to promosi saya
    await this.page.click(this.infografis_pembeli_menu);
    await this.page.waitForTimeout(2000);
}

async clickDaftarWebinarMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to promosi saya
    await this.page.click(this.daftar_webinar_menu);
}

async clickPusatBantuanMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to promosi saya
    await this.page.click(this.pusat_bantuan_menu);
}

async setDate(date) {
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun","Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const start_date = new Date();
    start_date.setDate(start_date.getDate() - date);
    const dd = String(start_date.getDate()).padStart(1, '0');
    const mm = String(start_date.getMonth() + 1).padStart(1, '0');
    const month_name = monthNames[start_date.getMonth()];
    const yyyy = start_date.getFullYear();
    const set_date = `${dd} ${month_name} ${yyyy}`;
    return set_date
}

async goToProductList() {
    // Check mobile view
    await this.checkMobileView();
    // Go to promosi saya
    await this.page.click(this.manajemen_inventory_menu);
}

}

module.exports = {HomePage};