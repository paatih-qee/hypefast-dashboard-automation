const { expect } = require('@playwright/test');
const { randomOneValue } = require('../../helper/randomValues');
const { AccountingJournalPage } = require('./AccountingJournalPage');

class HomePage {
  constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env + '_SAAS_DASHBOARD_URL'];
    //locators
    this.avatar = '[data-testid="home__menu__my-account"] > span:visible';
    // mobile view
    this.hamburger_menu = '[data-testid="home__icon__hamburger-menu"]';
    // -- sidebar menu -- //
    this.home_menu = '[data-testid="home__menu__home"]:visible';
    this.promosi_saya_menu = '[data-testid="home__menu__promotion"]:visible';
    this.promosi_toko_online_menu = '[data-testid="home__menu__promotion-marketplace"]:visible';
    this.promosi_toko_online_submenu = '[data-testid="home__submenu__promotion-marketplace"]:visible';
    //this.manajemen_inventory_menu = '[data-testid="home__menu__inventory"]:visible';
    this.manajemen_inventory_product_list_submenu = '[data-testid="home__submenu__inventory_product_list"]:visible';
    this.manajemen_inventory_product_mapping_submenu = '[data-testid="home__submenu__inventory_product_mapping"]:visible';
    this.manajemen_inventory_menu = '[data-testid="home__menu__inventory"]:visible';
    this.manajemen_inventory_stock_submenu = '[data-testid="home__submenu__inventory_stocks"]:visible';
    this.daftar_produk_submenu = '[data-testid="home__submenu__product-list"]:visible';
    this.chat_dengan_pembeli_menu = '[data-testid="home__menu__chat-with-buyer"]:visible';
    this.landing_page_menu = '[data-testid="home__menu__chat-with-buyer"]:visible';
    this.infografis_pembeli_menu = '[data-testid="home__menu__demographics"]:visible';
    // --- revamp --- //
    this.customer_analysis_menu = '[data-testid="home__menu__analysis"]:visible';
    this.customer_analysis_submenu = '[data-testid="home__submenu__analysis"]:visible';
    // -------------- //
    this.daftar_webinar_menu = '[data-testid="home__menu__events"]:visible';
    this.pusat_bantuan_menu = '[data-testid="home__menu__help-center"]:visible';
    this.my_order_menu = '[data-testid="home__menu__order"]:visible';
    this.order_submenu = '[data-testid="home__menu__order-list"]:visible';
    this.kasir_submenu = '[data-id="home__menu__order-cashier"]:visible';
    this.selling_idea_menu = '[data-testid="home__menu__selling-ideas"]:visible';
    this.koneksi_toko_online_menu = '[data-testid="home__menu__marketplace-connection"]:visible';
    this.journal_indicator_menu = '[data-testid="journal__icon__indicator-menu"]:visible';
    this.journal_indicator_hamburger = '[data-testid="journal__icon__indicator-hamburger"]:visible';
    this.price_monitoring_menu = '[data-testid="home__menu__price__monitoring"]:visible';
    this.price_monitoring_submenu = '[data-testid="home__submenu__price__monitoring"]:visible';
    this.shop_monitoring_menu = '[data-testid="home__menu__shop-monitoring"]:visible';
    this.shop_monitoring_submenu = '[data-testid="home__submenu__shop-monitoring"]:visible';
    this.promotion_whatsapp_menu = '[data-testid="home__menu__promotion-whatsapp"]:visible';
    this.promotion_whatsapp_submenu = '[data-testid="home__submenu__promotion-whatsapp"]:visible';
    this.promotion_whatsapp_menu_baru = '//*[@data-testid="home__menu__promotion-whatsapp"]/descendant::*[text()="Baru"]';
    this.promotion_whatsapp_submenu_baru = '//*[@data-testid="home__submenu__promotion-whatsapp"]/descendant::*[text()="Baru"]';
    this.melaka_catalog_promotion_menu = '[data-testid="home__menu__promotion-catalog"]:visible';
    this.melaka_catalog_promotion_submenu = '[data-testid="home__submenu__promotion-catalog"]:visible';
    this.laporan_menu = '[data-testid="home__menu__reports"]:visible';
    this.report_list_submenu = '[data-testid="home__submenu__reports_list"]:visible';
    this.download_history_submenu = '[data-testid="home__submenu__reports_history"]:visible';
    this.my_balance_menu = '[data-testid="home__menu__payment"]:visible';
    this.my_store_menu = '[data-testid="home__menu__store"]:visible';
    this.salesperson_submenu = '[data-testid="home__menu__store-salesperson"]:visible';
    this.piutang_submenu = '[data-testid="home__menu__store-term-of-payment"]:visible';
    this.melaka_catalog_submenu = '[data-testid="home__menu__store-catalog"]:visible';
    this.promosi_melaka_submenu = '[data-id="home__menu__promotion-melaka"]';
    this.loyalty_poin_submenu = '[data-id="home__menu__promotion-loyalty-point"]';
    // -- akunku menu -- //
    this.akunku_menu = '[data-testid="home__menu__my-account"]:visible';
    this.edit_profile_from_akunku_menu = '[data-testid="home__dropdown-menu__edit-profile"]';
    this.koneksi_toko_online_from_akunku_menu = '[data-testid="home__dropdown-menu__marketplace-connection"]';
    this.keluar_from_akunku_menu = '[data-testid="home__dropdown-menu__keluar"]';
    this.ke_landingpage_from_akunku_menu = '[data-testid="home__dropdown-menu__landing-page"]';
    // -- Laporan page filter -- //
    this.laporan_title = '[data-testid="main-dashboard__text__title"]';
    this.laporan_subtitle = '[data-testid="main-dashboard__text__subtitle"]';
    // -- Onboarding Mission -- //
    this.welcome_title = '[data-testid="mission__text__welcome"]';
    this.mission_title = '[data-testid="mission__text__title"]';
    this.icon_mission_verification = '[data-testid="mission__icon__verification-incomplete"]';
    this.icon_mission_connection = '[data-testid="mission__icon__connection-incomplete"]';
    this.icon_mission_catalog = '[data-testid="mission__icon__catalog-incomplete"]';
    this.icon_complete_verification = '[data-testid="mission__icon__verification-complete"]';
    this.icon_complete_connection = '[data-testid="mission__icon__connection-complete"]';
    this.icon_complete_catalog = '[data-testid="mission__icon__catalog-complete"]';
    this.mission_verification_title = '[data-testid="mission__verification__title"]';
    this.mission_verification_desc = '[data-testid="mission__verification__desc"]';
    this.mission_verification_button = '[data-testid="mission__button__verification"]';
    this.mission_connection_title = '[data-testid="mission__text__connection__title"]';
    this.mission_connection_desc = '[data-testid="mission__text__connection__desc"]';
    this.mission_connection_button = '[data-testid="mission__button__connection"]';
    this.finish_mission_text = '[data-testid="mission__text__finish-mission"]';
    this.finish_mission_button = '[data-testid="mission__button__finish-mission"]';
    this.success_sent_verification_link_snackbar = '[data-testid="home__snackbar__link-sent"]';
    this.mission_catalog_button = '[data-testid="mission__button__catalog"]';
    this.mission_catalog_title = '[data-testid="mission__catalog__title"]';
    this.mission_catalog_desc = '[data-testid="mission__catalog__desc"]';
    // filter
    this.filter_button_mobile = '[data-testid="main-dashboard__button__filter"]';
    this.toko_online_dropdown = '[data-testid="main-dashboard__dropdown__marketplace"]>button>span';
    this.toko_online_semua_dropdown_list = '//*[@data-testid="main-dashboard__dropdown__marketplace"]/descendant::*[text()="Semua"][1]';
    this.toko_online_shopee_dropdown_list = '[data-testid="main-dashboard__dropdownlist__shopee"]';
    this.toko_online_tokopedia_dropdown_list = '[data-testid="main-dashboard__dropdownlist__tokopedia"]';
    this.toko_online_tiktok_dropdown_list = '[data-testid="main-dashboard__dropdownlist__tiktok"]';
    this.toko_online_semua_dropdown_selected = '//*[@data-testid="main-dashboard__dropdown__marketplace"]/descendant::*[text()="Semua"][2]';
    this.toko_online_shopee_dropdown_selected = '//*[@data-testid="main-dashboard__dropdown__marketplace"]/descendant::*[text()="Shopee"]';
    this.toko_online_tokopedia_dropdown_selected = '//*[@data-testid="main-dashboard__dropdown__marketplace"]/descendant::*[text()="Tokopedia"]';
    this.toko_online_tiktok_dropdown_selected = '//*[@data-testid="main-dashboard__dropdown__marketplace"]/descendant::*[text()="TikTok Shop"]';
    this.toko_online_dropdown_selected = '[data-testid="main-dashboard__dropdown__marketplace"]>button>span>div>span';
    this.tipe_promosi_dropdown = '[data-testid="main-dashboard__dropdown__main-dashboard-type"]>button>span';
    this.tipe_promosi_semua_dropdownlist = '//*[contains(@id, "listbox-option")]/descendant::*[text()="Semua"]';
    this.tipe_promosi_diskon_dropdownlist = '[data-testid="main-dashboard__dropdownlist__discount"]';
    this.tipe_promosi_voucher_toko_dropdownlist = '[data-testid="main-dashboard__dropdownlist__shop-voucher"]';
    this.tipe_promosi_voucher_produk_dropdownlist = '[data-testid="main-dashboard__dropdownlist__product-voucher"]';
    this.waktu_mulai_datepicker = '[data-testid="main-dashboard__datepicker__start-time"]';
    this.waktu_berakhir_datepicker = '[data-testid="main-dashboard__datepicker__end-time"]';
    this.hapus_filter_button = '[data-testid="main-dashboard__button__delete-filter"]>span';
    this.terapkan_filter_button = '[data-testid="main-dashboard__text__apply"]';
    this.last_update_datetime = '[data-testid="main-dashboard__text__last-update-datetime"]';
    // -- section ikhtisar -- //
    this.ikhtisar_section_title = '[data-testid="main-dashboard-ikhtisar__text__title"]';
    this.ikhtisar_section_subtitle = '[data-testid="main-dashboard-ikhtisar__text__subtitle"]';
    this.metric_card_ikhtisar_title = '[data-testid="main-dashboard-ikhtisar__text__title-metric"]';
    this.metric_card_ikhtisar_value = '[data-testid="main-dashboard-ikhtisar__text__value-metric"]';
    this.metric_card_ikhtisar_tooltip_icon = '[data-testid="main-dashboard-ikhtisar__tooltip"]';
    this.metric_card_ikhtisar_tooltip_content = '[data-testid="main-dashboard-ikhtisar__tooltip__message"]';
    this.metric_card_ikhtisar_action_button = '[data-testid="main-dashboard-ikhtisar__button__action-metric"]:nth-child(2)';
    this.metric_card_ikhtisar_action_ubah_metrik = '[data-testid="main-dashboard-ikhtisar__button__change-metric"]';
    this.metric_card_ikhtisar_action_hapus_metrik = '[data-testid="main-dashboard-ikhtisar__button__delete-metric"]';
    this.atur_metrik_iktisar_button = '[data-testid="main-dashboard-ikhtisar__button__set-metric"]';
    // this.ingin_tahu_lebih_banyak_promosi_notification_bar_text = '[data-testid="main-dashboard-ikhtisar__text__notificatin-bar"]';
    // this.ingin_tahu_lebih_banyak_promosi_klik_disini_link= '[data-testid="main-dashboard-ikhtisar__link-text__click-here"]';
    this.ingin_tahu_lebih_banyak_promosi_notification_bar_text = 'text="Ingin tahu lebih banyak tentang jenis-jenis promosi? Yuk,"';
    this.ingin_tahu_lebih_banyak_promosi_klik_disini_link = '//a[@class="text-button"]';
    // -- section grafik -- //
    this.grafik_section_title = '[data-testid="main-dashboard-graphic__text__title"]';
    this.grafik_section_subtitle = '[data-testid="main-dashboard-graphic__text__subtitle"]';
    // dropdown list metric
    this.grafik_metric_dropdown = '[data-testid="main-dashboard-graphic__dropdown__metric"]>span';
    this.grafik_metric_cari_metrik_field = '[data-testid="main-dashboard-graphic__field__search-metric-1"]';
    this.grafik_metric_cari_metrik_field_error = '[data-testid="main-dashboard-graphic__field__search-metric-1__error"]';
    this.grafik_metric_dropdown_list_name = '[data-testid="main-dashboard-graphic__dropdown-list__index"]>div>div>span:nth-child(1)';
    this.grafik_cari_metrik_field = '[data-testid="main-dashboard-graphic__field__search-metric"]';
    this.grafik_metric_cari_field_error = 'text="Keyword yang dipilih tidak ada! Silakan pilih keyword yang tersedia."';
    // line chart
    this.grafik_metric_1_line_chart = '[data-testid="main-dashboard-graphic__line-chart__metric-1"]';
    this.grafik_metric_2_line_chart = '[data-testid="main-dashboard-graphic__line-chart__metric-2"]';
    this.grafik_no_data_title = '[data-testid="main-dashboard-graphic__text__no-data-title"]';
    this.grafik_no_data_subtitle = '[data-testid="main-dashboard-graphic__text__no-data-subtitle"]';
    // left y axis
    this.left_y_axis_title = '[data-testid="main-dashboard-graphic__text__left-y-axis-title"]';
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
    // this.popup_change_metric_card_unset_title = '[data-testid="main-dashboard-popup-change-metric__text__unset-metric-cards-title"]';
    // this.popup_change_metric_card_unset_description = '[data-testid="main-dashboard-popup-change-metric__text__unset-metric-cards-description"]';
    this.popup_change_metric_card_unset_title = '//div[@class="flex w-full items-center justify-between"]//span';
    this.popup_change_metric_card_select_title = '//*[text()="Atur Metrik"]/parent::*/following::*';
    this.popup_change_metric_card_unset_description = '[data-testid="main-dashboard-popup-change-metric__text__unset-metric-cards-description"]';
    // metric cards has been selected
    this.popup_change_metric_card_already_set_title = '[data-testid="main-dashboard-popup-change-metric__text__already-set-metric-cards-title"]';
    this.popup_change_metric_card_already_set_description = '[data-testid="main-dashboard-popup-change-metric__text__already-set-metric-cards-description"]';
    // metric cards popup button
    this.popup_change_metric_card_kembali_button = '[data-testid="main-dashboard-popup-change-metric__button__back"]';
    this.popup_change_metric_card_terapkan_button = '[data-testid="main-dashboard-popup-change-metric__button__apply"]';
    // this.popup_setting_metric_card_tambahkan_metric_button = '[data-testid="main-dashboard-popup-change-metric__button__add-metric"]';
    this.popup_setting_metric_card_tambahkan_metric_button = 'text="Tambahkan Metrik"';
    // this.popup_setting_metric_card_ubah_metric_button = '[data-testid="main-dashboard-popup-change-metric__button__choose-and-update"]';
    this.popup_setting_metric_card_ubah_metric_button = 'text="Pilih dan Ubah"';
    this.kirim_link_verifikasi_email_notification_bar = '[data-testid="main-dashboard__text__notification-bar"]';
    this.snackbar_success_update_metric = '[data-testid="main-dashboard-ikhtisar__text__notification-bar-success-update"]';
    this.snackbar_success_add_metric = '[data-testid="main-dashboard-ikhtisar__text__notification-bar-success-add"]';
    this.snackbar_success_delete_metric = '[data-testid="main-dashboard-ikhtisar__text__notification-bar-success-delete"]';
    // Popup Unverified Popup
    this.popup_unverified_notification_title = '[data-testid="unverified-popup__text__title"]';
    this.popup_unverified_notification_content = '[data-testid="unverified-popup__text__content"]';
    this.popup_unverified_notification_kembali_button = '[data-testid="unverified-popup__button__back_to_beranda"]';
    this.popup_unverified_notification_resend_link_button = '[data-testid="unverified-popup__button__resend_link"]';
    // Popup Unverified Popup Sent
    this.popup_verified_link_sent_title = '[data-testid="verification-link-sent-popup__text__title"]';
    this.popup_verified_link_sent_content = '[data-testid="verification-link-sent-popup__text__content"]';
    this.popup_verified_link_sent_kembali_button = '[data-testid="verification-link-sent-popup__button__back_to_beranda"]';
    // Notification Marketplace expired
    this.notification_expired_marketplace_icon = '[data-testid="notification__expired__marketplace__icon"]';
    this.notification_expired_marketplace_title = '[data-testid="notification__expired__marketplace__title"]';
    this.notification_expired_marketplace_content = '[data-testid="notification__expired__marketplace__content"]';
    this.notification_expired_marketplace_link = '[data-testid="notification__expired__marketplace__link"]';
    // Breadcrumb
    this.breadcrumb_manajemen_inventori_link = '//*[@data-testid="breadcrumbs" and text()="Manajemen Inventori"]';
    this.breadcrumb_produk_stok_link = '//*[@data-testid="breadcrumbs" and text()="Produk & Stok"]';
    this.breadcrumb_daftar_produk_link = '//*[@data-testid="breadcrumbs" and text()="Daftar Produk"]';
    // inn app notification
    this.bell_notification_icon = '[data-testid="inapp-notification__icon__bell"]';
    this.bell_unread_counter = '[data-testid="inapp-notification__icon__bell-unread"]';
    this.notification_list_header = '[data-testid="inapp-notification-list__text__header"]:visible';
    this.notification_list_unread_togle = '[data-testid="inapp-notification-list__togle__unread"]';
    this.notification_list_message = '[data-testid="inapp-notification-list__text__message"]';
    this.notification_message_title = '[data-testid="inapp-notification-list__text__message-title"]';
    this.notification_message_body = '[data-testid="inapp-notification-list__text__message-body"]';
    this.notification_message_time = '[data-testid="inapp-notification-list__text__message-time"]';
    this.notification_list_empty = '[data-testid="inapp-notification-list__text__empty-notification"]';
    // push notification
    this.one_signal_cancel = '[id="onesignal-slidedown-cancel-button"]';
    // financing banner
    this.finance_banner_close = '[data-testid="__close"]';
    this.finance_banner_contact_cs = '[data-testid="dashboard-financing-modal__button__primary"]';
    this.finance_banner_close_mobile = '[data-testid="dashboard-financing-modal__button__secondary"]';
    // chat menu
    this.kelola_chat_menu = '[data-testid="home__menu__chat"]';
    // inapp chat
    this.inapp_chat_notif = '[data-testid="inapp-chat-notification__button__open-notification"]';
    this.inapp_chat_header = '[data-testid="inapp-chat-notification__text__header"]';
    this.inapp_chat_no_chat_connection = '[data-testid="inapp-chat-notification__text__empty-chat-connection"]';
    this.inapp_chat_no_new_chat = '[data-testid="inapp-chat-notification__text__empty-connection"]';
    
    // khusus pos page karena udah beda url 
    this.order_menu = '[data-id="home__menu__order-list"]';
    this.kasir_menu = '[data-id="home__menu__kasir"]';
    // ini masih di dashboard
    this.kasir_menu_dahboard = '[data-id="home__menu__order-cashier"]';
    this.order_menu_dashboard = '[data-testid="home__menu__store"]';

    // virtual bundling sub menu
    this.virtual_bundling_menu_dashboard = '[data-testid="home__submenu__inventory_virtual_bundling"]';

    // product collection  sub menu menu
    this.product_collection_menu = '[data-testid="home__submenu__inventory_product_collections"]';

    // voucher menu under promosi saya
    this.voucher_menu = '[data-id="home__submenu__promotion-voucher"]';

    // promosi melaka
    this.promosi_melaka_menu = '[data-testid="home__menu__promotion-melaka"]';

    // pengaturan menu
    this.pengaturan_menu = '[data-testid="home__menu__settings"]';
    this.persetujuan_pesanan_submenu = '[data-testid="home__submenu__settings-approvals"]';

    this.organization_name_label = '[data-testid="organization-label__text__organization-name"]';
    this.branch_name_label = '[data-testid="organization-label__text__branch-name"]';
  }

  async userGoToProductSubMenu(){
    await this.page.waitForTimeout(1000);
    await this.page.click(this.manajemen_inventory_product_list_submenu);
    await this.page.waitForTimeout(1000);
    
  }

  async userGoToPromosiMelakaMenu(){
    await this.page.waitForTimeout(1000);
    await this.page.click(this.promosi_saya_menu);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.promosi_melaka_menu);
  }

  async clickEditProfileMenu() {
    // Click akunku menu
    await this.page.waitForTimeout(5000);
    await this.page.click(this.akunku_menu);
    // Click edit profil menu
    await this.page.click(this.edit_profile_from_akunku_menu);
    await this.page.waitForTimeout(1000);
  }

  async clickKoneksiTokoOnlineMenu() {
    // Click koneksi toko online menu
    await this.checkMobileView();
    await this.page.waitForSelector(this.koneksi_toko_online_menu);
    await this.page.click(this.koneksi_toko_online_menu);
  }

  async goToMelakaCatalogPromotionMenu() {
    let flag = process.env[this.env + '_NEW_SIDE_MENU'];
    if (flag === 'TRUE') {
      // Click melaka catalog promotion sub menu
      await this.page.locator(this.melaka_catalog_promotion_submenu).click();
    } else {
      // Click melaka catalog promotion sub menu
      await this.page.locator(this.melaka_catalog_promotion_menu).click();
    }
  }

  async goToVoucherMenuDashboard(voucher_menu_url) {
        await this.page.waitForTimeout(1000); 
        console.log('Voucher url = '+voucher_menu_url.url)
        await this.page.goto(voucher_menu_url.url, {timeout:60000});
        await this.page.waitForTimeout(1000); 
    
        console.log(`----------- Successfully open Voucher Menu URL-------------`);
    }
    
  async clickGoToLandingPage() {
    // Click akunku menu
    await this.page.click(this.akunku_menu);
    // Click go to landingpage
    await this.page.click(this.ke_landingpage_from_akunku_menu);
  }

  async clickKeluarMenu() {
    // Click akunku menu
    var counter = parseInt(process.env['LOGOUT_LOOP']);
    await this.page.click(this.akunku_menu);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.keluar_from_akunku_menu);
    await this.page.waitForTimeout(1000);
    for (let x = 0; x < counter; x++) {
      try {
        const not_visible_myaccount = await this.page.locator(this.akunku_menu).isVisible();
        if (x % 2 && not_visible_myaccount) {
          await this.page.click(this.keluar_from_akunku_menu);
          await this.page.waitForTimeout(1000);
        }
      } catch (error) {
        console.log('Already Logout');
        break;
      }
    }
  }

  async verifySuccessLogin() {
    await expect(this.page.locator(this.akunku_menu)).toBeVisible();
  }

  async verifyAvatar(name) {
    const fullName = name.split(' ');
    const initials = fullName.shift().charAt(0).toUpperCase() + fullName.pop().charAt(0).toUpperCase();
    const avatar = await this.page.locator(this.avatar).first().textContent();
    await expect(avatar).toEqual(initials);
    
  }

  async goToMyPromotionMenu(newTab = 'No New Tab') {
    this.page = newTab !== 'No New Tab' ? newTab : this.page;
    // Check mobile view
    await this.checkMobileView();
    // Go to promosi saya
    await this.page.waitForSelector(this.promosi_saya_menu);
    await this.page.click(this.promosi_saya_menu);
  }

  async goToPromotionOnlineStoreMenu() {
    let flag = process.env[this.env + '_NEW_SIDE_MENU'];

    if (flag === 'TRUE') {
      let promosi_toko_online_submenu_visible = await this.page.locator(this.promosi_toko_online_submenu).isVisible();
      if (!promosi_toko_online_submenu_visible) {
        // Check mobile view
        await this.checkMobileView();
        // Go to promosi saya
        await this.page.waitForSelector(this.promosi_saya_menu);
        await this.page.click(this.promosi_saya_menu);
      }
      // Go to promosi toko online sub menu
      await this.page.click(this.promosi_toko_online_submenu);
    } else {
      let promosi_toko_online_menu_visible = await this.page.locator(this.promosi_toko_online_menu).isVisible();

      if (!promosi_toko_online_menu_visible) {
        // Check mobile view
        await this.checkMobileView();
        // Go to promosi saya
        await this.page.waitForSelector(this.promosi_saya_menu);
        await this.page.click(this.promosi_saya_menu);
      }

      // Go to promosi toko online menu
      await this.page.click(this.promosi_toko_online_menu);
    }
  }

  async goToPromotionWhatsappMenu() {
    let flag = process.env[this.env + '_NEW_SIDE_MENU'];
    if (flag === 'TRUE') {
      // Go to promosi whatsapp sub menu
      await this.page.click(this.promotion_whatsapp_submenu);
    } else {
      // Go to promosi whatsapp menu
      await this.page.click(this.promotion_whatsapp_menu);
    }
  }

  async verifySnackbarEmailVerificationIsDisplayed() {
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar)).toBeVisible();
  }

  async checkMobileView() {
    await this.page.waitForTimeout(5000);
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
    await expect.soft(this.page.locator(this.toko_online_dropdown + '>> nth=0')).toHaveText('Semua'); // Defect https://hypefast-it.atlassian.net/browse/SAAS-3151
    // Assert tipe promosi default value
    await expect(this.page.locator(this.tipe_promosi_dropdown + '>> nth=0')).toHaveText('Semua');
    // Assert start time default value
    let set_start_date = await this.setDate(-14, '00:00');
    const get_start_time = await this.page.inputValue(this.waktu_mulai_datepicker);
    await expect(get_start_time).toBe(set_start_date);
    // Assert end time default value
    let set_end_date = await this.setDate(0, '23:59');
    const get_promotion_end_time = await this.page.inputValue(this.waktu_berakhir_datepicker);
    await expect(get_promotion_end_time).toBe(set_end_date);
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
    await expect(this.page.locator(this.ikhtisar_section_title)).toHaveText('Ikhtisar', { timeout: 5000 });
    // Assert subtitle ikhtisar section
    await expect(this.page.locator(this.ikhtisar_section_subtitle)).toHaveText('Kamu dapat memilih maks. 6 metrik untuk ditampilkan dalam ikhtisar.');
    // Assert first section default
    await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=0')).toHaveText('Pengeluaran Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=0')).toBeVisible();
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon + '>> nth=0')).toBeVisible();
    // Assert description tooltip first metrics
    await this.page.click(this.metric_card_ikhtisar_tooltip_icon + '>> nth=0');
    await this.page.waitForTimeout(1000);
    // await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content+">> nth=0")).toHaveText('Total diskon atau cashback dari seluruh pesanan.');
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content)).toHaveText('Total diskon atau cashback dari seluruh pesanan.');
    // Assert action ubah metrics visible first metrics
    await this.page.click(this.metric_card_ikhtisar_action_button + '>> nth=0');
    await expect(this.page.locator(this.metric_card_ikhtisar_action_ubah_metrik)).toBeVisible();
    await expect(this.page.locator(this.metric_card_ikhtisar_action_hapus_metrik)).not.toBeVisible();
    // Assert second section default
    await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=1')).toHaveText('Penghasilan Dari Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=1')).toBeVisible();
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon + '>> nth=1')).toBeVisible();
    // Assert description tooltip second metrics
    await this.page.click(this.metric_card_ikhtisar_tooltip_icon + '>> nth=1');
    await this.page.waitForTimeout(1000);
    // await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content+">> nth=1")).toHaveText('Total pesanan yang menggunakan promosi, diluar biaya pengiriman.');
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content)).toHaveText('Total pesanan yang menggunakan promosi, diluar biaya pengiriman.');
    // Assert action ubah metrics visible second metrics
    await this.page.click(this.metric_card_ikhtisar_action_button + '>> nth=1');
    await expect(this.page.locator(this.metric_card_ikhtisar_action_ubah_metrik)).toBeVisible();
    await expect(this.page.locator(this.metric_card_ikhtisar_action_hapus_metrik)).not.toBeVisible();
    // Assert third section default
    await expect(this.page.locator(this.atur_metrik_iktisar_button)).toBeVisible();
  }

  async verifyDefaultGrafikMainDashboard() {
    // Assert title ikhtisar section
    await expect(this.page.locator(this.grafik_section_title)).toHaveText('Grafik Laporan');
    // Assert subtitle ikhtisar section
    await expect(this.page.locator(this.grafik_section_subtitle)).toHaveText('Kamu dapat memilih maks. 2 metrik untuk ditampilkan dan dibandingkan di grafik berikut.');
    // Assert first grafik metrics section default
    await expect(this.page.locator(this.grafik_metric_dropdown + '>>nth=0')).toHaveText('Pengeluaran Promosi');
    // await expect(this.page.locator(this.left_y_axis_title)).toHaveText('Pengeluaran Promosi (Rp)'); #https://hypefast-it.atlassian.net/browse/SAAS-1772
    // Assert second grafik metrics section default
    await expect(this.page.locator(this.grafik_metric_dropdown + '>>nth=1')).toHaveText('Penghasilan Dari Promosi');
    // await expect(this.page.locator(this.right_y_axis_title)).toHaveText('Penghasilan Dari Promosi (Rp)'); #https://hypefast-it.atlassian.net/browse/SAAS-1772
  }

  async verifyIkhtisarAndGrafikMainDashboardWithoutConnectMarketplace() {
    // Assert Ikhtisar metrics default value
    await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=0')).toHaveText('Pengeluaran Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=0')).toHaveText('-');
    // Assert second section default
    await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=1')).toHaveText('Penghasilan Dari Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=1')).toHaveText('-');
    // Assert first grafik metrics section default
    await expect(this.page.locator(this.grafik_metric_dropdown + '>> nth=0')).toHaveText('Pengeluaran Promosi');
    // await expect(this.page.locator(this.left_y_axis_title)).toHaveText('Pengeluaran Promosi (Rp)');  #https://hypefast-it.atlassian.net/browse/SAAS-1772
    // Assert second grafik metrics section default
    await expect(this.page.locator(this.grafik_metric_dropdown + '>> nth=1')).toHaveText('Penghasilan Dari Promosi');
    // await expect(this.page.locator(this.right_y_axis_title)).toHaveText('Penghasilan Dari Promosi (Rp)');  #https://hypefast-it.atlassian.net/browse/SAAS-1772
    // Assert grafik value
    // await expect(this.page.locator(this.grafik_no_data_title)).toHaveText('Belum Terkoneksi Dengan Marketplace'); #https://hypefast-it.atlassian.net/browse/SAAS-1506
    // await expect(this.page.locator(this.grafik_no_data_subtitle)).toHaveText('Silakan lakukan koneksi ke toko marketplace kamu di koneksi toko.'); #https://hypefast-it.atlassian.net/browse/SAAS-1506
  }

  async verifyIkhtisarAndGrafikMainDashboardWithConnectMarketplaceNoOrderDataTrx() {
    // Assert Ikhtisar metrics default value
    await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=0')).toHaveText('Pengeluaran Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=0')).toHaveText('-');
    // Assert second section default
    await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=1')).toHaveText('Penghasilan Dari Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=1')).toHaveText('-');
    // Assert first grafik metrics section default
    await expect(this.page.locator(this.grafik_metric_dropdown + '>> nth=0')).toHaveText('Pengeluaran Promosi');
    // await expect(this.page.locator(this.left_y_axis_title)).toHaveText('Pengeluaran Promosi (Rp)');  #https://hypefast-it.atlassian.net/browse/SAAS-1772
    // Assert second grafik metrics section default
    await expect(this.page.locator(this.grafik_metric_dropdown + '>> nth=1')).toHaveText('Penghasilan Dari Promosi');
    // await expect(this.page.locator(this.right_y_axis_title)).toHaveText('Penghasilan Dari Promosi (Rp)');  #https://hypefast-it.atlassian.net/browse/SAAS-1772
    // Assert grafik value
    await expect(this.page.locator(this.grafik_no_data_title)).toHaveText('Tidak ada data');
    await expect(this.page.locator(this.grafik_no_data_subtitle)).toHaveText('Buat dan jalankan promosi baru untuk menampilkan data.');
  }

  async validateIkhtisarHavePromotionOrder(...metrics) {
    for (let i = 0; i < metrics.length; i++) {
      switch (metrics[i].toLowerCase()) {
        case 'pengeluaran promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=0')).toHaveText('Pengeluaran Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=0')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_COST']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=0')).not.toHaveText('-');
          break;
        case 'penghasilan dari promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=1')).toHaveText('Penghasilan Dari Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=1')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_INCOME']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=1')).not.toHaveText('-');
          break;
        case 'jumlah pembeli dari promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=2')).toHaveText('Jumlah Pembeli Dari Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=2')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_BUYER']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=2')).not.toHaveText('-');
          break;
        case 'jumlah pesanan dari promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=3')).toHaveText('Jumlah Pesanan Dari Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=3')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_ORDER']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=3')).not.toHaveText('-');
          break;
        case 'jumlah pesanan total':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=4')).toHaveText('Jumlah Pesanan Total');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=4')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_TOTAL_ORDER']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=4')).not.toHaveText('-');
          break;
        case 'jumlah pembeli total':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=5')).toHaveText('Jumlah Pembeli Total');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=5')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_TOTAL_BUYER']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=5')).not.toHaveText('-');
          break;
        case 'penghasilan total':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=6')).toHaveText('Penghasilan Total');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=6')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_TOTAL_INCOME']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=6')).not.toHaveText('-');
          break;
        default:
          throw Error('Use Pengeluaran Promosi, Penghasilan Dari Promosi, Jumlah Pembeli Dari Promosi, Jumlah Pesanan Dari Promosi, Jumlah Pesanan Total, Jumlah Pembeli Total or Penghasilan Total');
      }
    }
  }

  async validateIkhtisarHavePromotionOrderFromTokopedia(...metrics) {
    for (let i = 0; i < metrics.length; i++) {
      switch (metrics[i].toLowerCase()) {
        case 'pengeluaran promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=0')).toHaveText('Pengeluaran Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=0')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_COST_TOKOPEDIA']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=0')).not.toHaveText('-');
          break;
        case 'penghasilan dari promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=1')).toHaveText('Penghasilan Dari Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=1')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_INCOME_TOKOPEDIA']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=1')).not.toHaveText('-');
          break;
        case 'jumlah pembeli dari promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=2')).toHaveText('Jumlah Pembeli Dari Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=2')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_BUYER_TOKOPEDIA']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=2')).not.toHaveText('-');
          break;
        case 'jumlah pesanan dari promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=3')).toHaveText('Jumlah Pesanan Dari Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=3')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_ORDER_TOKOPEDIA']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=3')).not.toHaveText('-');
          break;
        case 'jumlah pesanan total':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=4')).toHaveText('Jumlah Pesanan Total');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=4')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_TOTAL_ORDER_TOKOPEDIA']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=4')).not.toHaveText('-');
          break;
        case 'jumlah pembeli total':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=5')).toHaveText('Jumlah Pembeli Total');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=5')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_TOTAL_BUYER_TOKOPEDIA']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=5')).not.toHaveText('-');
          break;
        case 'penghasilan total':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=6')).toHaveText('Penghasilan Total');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=6')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_TOTAL_INCOME_TOKOPEDIA']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=6')).not.toHaveText('-');
          break;
        default:
          throw Error('Use Pengeluaran Promosi, Penghasilan Dari Promosi, Jumlah Pembeli Dari Promosi, Jumlah Pesanan Dari Promosi, Jumlah Pesanan Total, Jumlah Pembeli Total or Penghasilan Total');
      }
    }
  }

  async validateIkhtisarHavePromotionOrderFromTiktok(...metrics) {
    for (let i = 0; i < metrics.length; i++) {
      switch (metrics[i].toLowerCase()) {
        case 'pengeluaran promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=0')).toHaveText('Pengeluaran Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=0')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_COST_TIKTOK']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=0')).not.toHaveText('-');
          break;
        case 'penghasilan dari promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=1')).toHaveText('Penghasilan Dari Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=1')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_INCOME_TIKTOK']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=1')).not.toHaveText('-');
          break;
        case 'jumlah pembeli dari promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=2')).toHaveText('Jumlah Pembeli Dari Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=2')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_BUYER_TIKTOK']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=2')).not.toHaveText('-');
          break;
        case 'jumlah pesanan dari promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=3')).toHaveText('Jumlah Pesanan Dari Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=3')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_ORDER_TIKTOK']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=3')).not.toHaveText('-');
          break;
        case 'jumlah pesanan total':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=4')).toHaveText('Jumlah Pesanan Total');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=4')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_TOTAL_ORDER_TIKTOK']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=4')).not.toHaveText('-');
          break;
        case 'jumlah pembeli total':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=5')).toHaveText('Jumlah Pembeli Total');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=5')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_TOTAL_BUYER_TIKTOK']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=5')).not.toHaveText('-');
          break;
        case 'penghasilan total':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=6')).toHaveText('Penghasilan Total');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=6')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_TOTAL_INCOME_TIKTOK']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=6')).not.toHaveText('-');
          break;
        default:
          throw Error('Use Pengeluaran Promosi, Penghasilan Dari Promosi, Jumlah Pembeli Dari Promosi, Jumlah Pesanan Dari Promosi, Jumlah Pesanan Total, Jumlah Pembeli Total or Penghasilan Total');
      }
    }
  }

  async validateIkhtisarHavePromotionOrderFromTiktokExpired(...metrics) {
    for (let i = 0; i < metrics.length; i++) {
      switch (metrics[i].toLowerCase()) {
        case 'pengeluaran promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=0')).toHaveText('Pengeluaran Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=0')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_COST_TIKTOK_EXPIRED']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=0')).not.toHaveText('-');
          break;
        case 'penghasilan dari promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=1')).toHaveText('Penghasilan Dari Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=1')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_INCOME_TIKTOK_EXPIRED']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=1')).not.toHaveText('-');
          break;
        case 'jumlah pembeli dari promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=2')).toHaveText('Jumlah Pembeli Dari Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=2')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_BUYER_TIKTOK_EXPIRED']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=2')).not.toHaveText('-');
          break;
        case 'jumlah pesanan dari promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=3')).toHaveText('Jumlah Pesanan Dari Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=3')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_PROMOTION_ORDER_TIKTOK_EXPIRED']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=3')).not.toHaveText('-');
          break;
        case 'jumlah pesanan total':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=4')).toHaveText('Jumlah Pesanan Total');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=4')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_TOTAL_ORDER_TIKTOK_EXPIRED']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=4')).not.toHaveText('-');
          break;
        case 'jumlah pembeli total':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=5')).toHaveText('Jumlah Pembeli Total');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=5')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_TOTAL_BUYER_TIKTOK_EXPIRED']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=5')).not.toHaveText('-');
          break;
        case 'penghasilan total':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=6')).toHaveText('Penghasilan Total');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=6')).toHaveText(process.env[this.env + '_MAIN_DASHBOARD_TOTAL_INCOME_TIKTOK_EXPIRED']);
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=6')).not.toHaveText('-');
          break;
        default:
          throw Error('Use Pengeluaran Promosi, Penghasilan Dari Promosi, Jumlah Pembeli Dari Promosi, Jumlah Pesanan Dari Promosi, Jumlah Pesanan Total, Jumlah Pembeli Total or Penghasilan Total');
      }
    }
  }

  async validateIkhtisarNoPromotionOrderOrUnconnected(...metrics) {
    for (let i = 0; i < metrics.length; i++) {
      switch (metrics[i].toLowerCase()) {
        case 'pengeluaran promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=0')).toHaveText('Pengeluaran Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=0')).toHaveText('-');
          break;
        case 'penghasilan dari promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=1')).toHaveText('Penghasilan Dari Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=1')).toHaveText('-');
          break;
        case 'jumlah pembeli dari promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=2')).toHaveText('Jumlah Pembeli Dari Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=2')).toHaveText('-');
          break;
        case 'jumlah pesanan dari promosi':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=3')).toHaveText('Jumlah Pesanan Dari Promosi');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=3')).toHaveText('-');
          break;
        case 'jumlah pesanan total':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=4')).toHaveText('Jumlah Pesanan Total');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=4')).toHaveText('-');
          break;
        case 'jumlah pembeli total':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=5')).toHaveText('Jumlah Pembeli Total');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=5')).toHaveText('-');
          break;
        case 'penghasilan total':
          await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=6')).toHaveText('Penghasilan Total');
          await expect(this.page.locator(this.metric_card_ikhtisar_value + '>> nth=6')).toHaveText('-');
          break;
        default:
          throw Error('Use Pengeluaran Promosi, Penghasilan Dari Promosi, Jumlah Pembeli Dari Promosi, Jumlah Pesanan Dari Promosi, Jumlah Pesanan Total, Jumlah Pembeli Total or Penghasilan Total');
      }
    }
  }

  async inputStartEndDateHaveOrder() {
    await this.page.fill(this.waktu_mulai_datepicker, process.env[this.env + '_MAIN_DASHBOARD_START_DATE']);
    await this.page.fill(this.waktu_berakhir_datepicker, process.env[this.env + '_MAIN_DASHBOARD_END_DATE']);
    await this.clickTerapkanButton();
  }

  async inputStartEndDateHaveOrderNotEnv(startDate, endDate) {
    await this.page.fill(this.waktu_mulai_datepicker, startDate);
    await this.page.fill(this.waktu_berakhir_datepicker, endDate);
    await this.clickTerapkanButton();
  }

  async filterBasedOnOnlineShop(online_shop) {
    await this.checkFilterOnMobile();
    await this.page.click(this.toko_online_dropdown);
    switch (online_shop.toLowerCase()) {
      case 'semua':
        await this.page.click(this.toko_online_semua_dropdown_list);
        break;
      case 'shopee':
        await this.page.click(this.toko_online_tokopedia_dropdown_list);
        await this.page.click(this.toko_online_tiktok_dropdown_list);
        break;
      case 'tokopedia':
        await this.page.click(this.toko_online_shopee_dropdown_list);
        await this.page.click(this.toko_online_tiktok_dropdown_list);
        break;
      case 'tiktok':
        await this.page.click(this.toko_online_tokopedia_dropdown_list);
        await this.page.click(this.toko_online_shopee_dropdown_list);
        break;
      default:
        throw Error('Use Semua, Shopee, Tokopedia or Tiktok for Main Dashboard Toko Online filter');
    }
  }

  async verifyFilterBasedOnOnlineShop(online_shop) {
    await this.page.click(this.toko_online_dropdown);
    switch (online_shop.toLowerCase()) {
      case 'semua':
        await expect(this.page.locator(this.toko_online_semua_dropdown_list)).toBeTruthy();
        await expect(this.page.locator(this.toko_online_semua_dropdown_selected)).toHaveText('Semua');
        break;
      case 'shopee':
        await expect(this.toko_online_shopee_dropdown_list).toBeTruthy();
        await expect(this.page.locator(this.toko_online_shopee_dropdown_selected)).toHaveText('Shopee');
        break;
      case 'tokopedia':
        await expect(this.toko_online_tokopedia_dropdown_list).toBeTruthy();
        await expect(this.page.locator(this.toko_online_tokopedia_dropdown_selected)).toHaveText('Tokopedia');
        break;
      case 'tiktok':
        await expect(this.toko_online_tiktok_dropdown_list).toBeTruthy();
        await expect(this.page.locator(this.toko_online_tiktok_dropdown_selected)).toHaveText('TikTok Shop');
        break;
      default:
        throw Error('Use Shopee, Tokopedia or Tiktok for Main Dashboard Toko Online filter');
    }
  }

  async filterBasedOnPromotionType(promotion_type) {
    await this.checkFilterOnMobile();
    await this.page.click(this.tipe_promosi_dropdown);
    switch (promotion_type.toLowerCase()) {
      case 'voucher toko':
        await this.page.click(this.tipe_promosi_voucher_produk_dropdownlist);
        await this.page.click(this.tipe_promosi_diskon_dropdownlist);
        break;
      case 'voucher produk':
        await this.page.click(this.tipe_promosi_voucher_toko_dropdownlist);
        await this.page.click(this.tipe_promosi_diskon_dropdownlist);
        break;
      case 'diskon':
        await this.page.click(this.tipe_promosi_voucher_toko_dropdownlist);
        await this.page.click(this.tipe_promosi_voucher_produk_dropdownlist);
        break;
      case 'diskon & voucher toko':
        await this.page.click(this.tipe_promosi_voucher_produk_dropdownlist);
        break;
      case 'voucher toko & voucher produk':
        await this.page.click(this.tipe_promosi_diskon_dropdownlist);
        break;
      case 'diskon & voucher produk':
        await this.page.click(this.tipe_promosi_voucher_toko_dropdownlist);
        break;
      case 'semua':
        await this.page.click(this.tipe_promosi_semua_dropdownlist);
        break;
      default:
        throw Error('Use Semua, Voucher Produk, Voucher Toko or Diskon for Main Dashboard Tipe Promosi filter');
    }
  }

  async verifyFilterBasedOnPromotionType(promotion_type, promotion_counts) {
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.tipe_promosi_dropdown + '>> nth=0')).toHaveText(promotion_counts);
    await this.page.click(this.toko_online_dropdown);
    switch (promotion_type) {
      case 'Voucher Toko':
        expect(this.tipe_promosi_voucher_toko_dropdownlist).toBeTruthy();
        break;
      case 'Voucher Produk':
        expect(this.tipe_promosi_voucher_produk_dropdownlist).toBeTruthy();
        break;
      case 'Diskon':
        expect(this.tipe_promosi_diskon_dropdownlist).toBeTruthy();
        break;
      case 'Diskon & Voucher Toko':
        expect(this.tipe_promosi_diskon_dropdownlist).toBeTruthy();
        expect(this.tipe_promosi_voucher_toko_dropdownlist).toBeTruthy();
        break;
      case 'Diskon & Voucher Produk':
        expect(this.tipe_promosi_diskon_dropdownlist).toBeTruthy();
        expect(this.tipe_promosi_voucher_produk_dropdownlist).toBeTruthy();
        break;
      case 'Voucher Toko & Voucher Produk':
        expect(this.tipe_promosi_voucher_toko_dropdownlist).toBeTruthy();
        expect(this.tipe_promosi_voucher_produk_dropdownlist).toBeTruthy();
        break;
      case 'Semua':
        expect(this.tipe_promosi_voucher_toko_dropdownlist).toBeTruthy();
        expect(this.tipe_promosi_voucher_produk_dropdownlist).toBeTruthy();
        expect(this.tipe_promosi_diskon_dropdownlist).toBeTruthy();
        break;
      default:
        throw Error('Use Semua, Voucher Produk, Voucher Toko or Diskon for Main Dashboard Tipe Promosi filter');
    }
  }

  async clickTerapkanButton() {
    await this.page.click(this.terapkan_filter_button);
    await this.page.waitForTimeout(3000);
  }

  async resetFilter() {
    await this.page.click(this.hapus_filter_button);
  }

  async filterBasedOnDatePeriodAndVerifyPeriodDate(start, end) {
    // Set date period
    await this.page.fill(this.waktu_mulai_datepicker, await this.setDate(start, '00:00'));
    await this.page.fill(this.waktu_berakhir_datepicker, await this.setDate(end, '23:59'));
    await this.clickTerapkanButton();
    // Verify date period
    const get_start_time_value = await this.page.inputValue(this.waktu_mulai_datepicker);
    const get_end_time_value = await this.page.inputValue(this.waktu_berakhir_datepicker);
    expect(get_start_time_value).toBe(await this.setDate(start, '00:00'));
    expect(get_end_time_value).toBe(await this.setDate(end, '23:59'));
  }

  async addIkhtisarMetrics(...metrics) {
    await this.page.click(this.atur_metrik_iktisar_button);
    for (let i = 0; i < metrics.length; i++) {
      if (await this.page.locator(this.popup_change_metric_card_select_title + `[contains(text(),"${metrics[i]}")]`).isVisible()) {
        await this.page.click(this.popup_change_metric_card_select_title + `[contains(text(),"${metrics[i]}")]`);
      }
    }
    await this.page.click(this.popup_setting_metric_card_tambahkan_metric_button);

    // Verify success add metrics snackbar appeared
    await expect(this.page.locator(this.snackbar_success_add_metric)).toBeVisible();
  }

  async metric() {
    let metric_list = [];
    let total_metric_list = await this.page.locator(this.metric_card_ikhtisar_title).count();
    // get product name in list
    for (let i = 0; i < total_metric_list; i++) {
      metric_list.push(await this.page.locator(this.metric_card_ikhtisar_title).nth(i).textContent());
    }
    return metric_list;
  }

  async verifyTooltipDescription(...metrics) {
    // Assert title and subtitle ikhtisar section
    await expect(this.page.locator(this.ikhtisar_section_title)).toHaveText('Ikhtisar');
    await expect(this.page.locator(this.ikhtisar_section_subtitle)).toHaveText('Kamu dapat memilih maks. 6 metrik untuk ditampilkan dalam ikhtisar.');
    // verify marketplace lists
    for (let i = 0; i < metrics.length; i++) {
      await expect(this.page.locator(this.metric_card_ikhtisar_title).nth(i)).toHaveText(await metrics[i].name);
      await this.page.click(this.metric_card_ikhtisar_tooltip_icon + `>> nth=${i}`);
      await this.page.waitForTimeout(1000);
      await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content)).toHaveText(await metrics[i].description);
    }
  }

  async verifyDeleteButtonNotShowingWhenMetricsTotalIsTwo() {
    // Verify total default metrics
    await this.page.locator(this.metric_card_ikhtisar_title).first().waitFor();
    const get_total_ikhtisar_metrics = await this.page.locator(this.metric_card_ikhtisar_title).count();
    expect(get_total_ikhtisar_metrics).toEqual(2);
    // Verify Delete button not showing
    for (let i = 0; i < get_total_ikhtisar_metrics; i++) {
      await this.page.click(this.metric_card_ikhtisar_action_button + `>> nth=${i}`);
      await this.page.waitForTimeout(1000);
      await expect(this.page.locator(this.metric_card_ikhtisar_action_ubah_metrik)).toBeVisible();
      await expect(this.page.locator(this.metric_card_ikhtisar_action_hapus_metrik)).not.toBeVisible();
    }
  }

  async verifyTotalMaximumMetricCard() {
    // Verify total maximum metrics
    await this.page.locator(this.metric_card_ikhtisar_title).first().waitFor();
    expect(await this.page.locator(this.metric_card_ikhtisar_title).count()).toEqual(6);
  }

  async verifyDeleteButtonShowing() {
    // Verify total default metrics
    const get_total_ikhtisar_metrics = await this.page.locator(this.metric_card_ikhtisar_title).count();
    expect(get_total_ikhtisar_metrics).toEqual(6);
    // Verify Delete button not showing
    for (let i = 0; i < get_total_ikhtisar_metrics; i++) {
      await this.page.click(this.metric_card_ikhtisar_action_button + `>> nth=${i}`);
      await this.page.waitForTimeout(1000);
      await expect(this.page.locator(this.metric_card_ikhtisar_action_ubah_metrik)).toBeVisible();
      await expect(this.page.locator(this.metric_card_ikhtisar_action_hapus_metrik)).toBeVisible();
    }
  }

  async deleteMetrics() {
    // Verify total default metrics
    await this.page.locator(this.metric_card_ikhtisar_title).first().waitFor();
    expect(await this.page.locator(this.metric_card_ikhtisar_title).count()).toEqual(6);
    // Delete metrics
    for (let i = 0; i < 4; i++) {
      await this.page.click(this.metric_card_ikhtisar_action_button);
      await this.page.click(this.metric_card_ikhtisar_action_hapus_metrik);
      // Assert snackbar success deleted
      await expect(this.page.locator(this.snackbar_success_delete_metric + `>> nth=${i}`)).toBeVisible();
    }
    // Verify total metrics after delete metrics is 2
    await this.page.locator(this.metric_card_ikhtisar_title).first().waitFor();
    expect(await this.page.locator(this.metric_card_ikhtisar_title).count()).toEqual(2);
    // Assert delete button should be not showing
    await this.page.click(this.metric_card_ikhtisar_action_button + '>> nth=1');
    await expect(this.page.locator(this.metric_card_ikhtisar_action_ubah_metrik)).toBeVisible();
    await expect(this.page.locator(this.metric_card_ikhtisar_action_hapus_metrik)).not.toBeVisible();
  }

  async EditIhtisarMetric() {
    await this.page.click(this.metric_card_ikhtisar_action_button + '>> nth=1');
    await this.page.click(this.metric_card_ikhtisar_action_ubah_metrik);
    // choose and get the data unselected first metrics on popup
    const get_first_metrics_data_title = await this.page.textContent(this.popup_change_metric_card_unset_title + '>> nth=1');
    console.log(get_first_metrics_data_title);
    await this.page.click(this.popup_change_metric_card_unset_title + '>> nth=1');
    // Click choose and update button
    await this.page.click(this.popup_setting_metric_card_ubah_metric_button);
    // Assert snackbar success update metrics
    await expect(this.page.locator(this.snackbar_success_update_metric)).toBeVisible();
    // Verify first ikhtisar card already updated
    await expect(this.page.locator(this.metric_card_ikhtisar_title + '>> nth=1')).toHaveText(get_first_metrics_data_title);
  }

  async searchInvalidMetricNameOnGrafikLaporanSection() {
    await this.page.click(this.grafik_metric_dropdown + '>> nth=0');
    await this.page.fill(this.grafik_cari_metrik_field, 'asasasasasa');
    await expect(this.page.locator(this.grafik_metric_cari_field_error)).toBeVisible();
  }

  async editMetricsAndVerifyTheTitleMetrics() {
    // Change metrics 1
    await this.page.click(this.grafik_metric_dropdown + '>> nth=0');
    const grafik_metric_name_left = await this.page.textContent(this.grafik_metric_dropdown_list_name + '>> nth=3');
    await this.page.click(this.grafik_metric_dropdown_list_name + '>> nth=3');
    // Verify metrics and title metrics 1
    await expect(this.page.locator(this.grafik_metric_dropdown + '>> nth=0')).toHaveText(grafik_metric_name_left);
    await expect(this.page.locator(this.left_y_axis_title)).toHaveText(grafik_metric_name_left);
    // Change metrics 2
    await this.page.click(this.grafik_metric_dropdown + '>> nth=1');
    const grafik_metric_name_right = await this.page.textContent(this.grafik_metric_dropdown_list_name + '>> nth=4');
    await this.page.click(this.grafik_metric_dropdown_list_name + '>> nth=4');
    // Verify metrics and title metrics 1
    await expect(this.page.locator(this.grafik_metric_dropdown + '>> nth=1')).toHaveText(grafik_metric_name_right);
    await expect(this.page.locator(this.right_y_axis_title)).toHaveText(grafik_metric_name_right);
  }

  async verifyLearnPromotionLink() {
    await expect(this.page.locator(this.ingin_tahu_lebih_banyak_promosi_notification_bar_text)).toBeVisible();
    const [page1] = await Promise.all([this.page.waitForEvent('popup'), this.page.click(this.ingin_tahu_lebih_banyak_promosi_klik_disini_link)]);
    await expect(page1).toHaveURL(/.*\/academy.melaka.app/);
  }

  async clickCustomerAnalysisMenu() {
    // Check mobile view
    await this.checkMobileView();
    let flag = process.env[this.env + '_NEW_SIDE_MENU'];
    if (flag === 'TRUE') {
      if (!(await this.page.locator(this.customer_analysis_submenu).isVisible())) {
        // Go to analisis pelanggan
        await this.page.click(this.customer_analysis_menu);
      }
      await this.page.click(this.customer_analysis_submenu);
    } else {
      // Go to analisis pelanggan
      await this.page.locator(this.customer_analysis_menu).click();
    }
    await this.page.waitForTimeout(2000);
  }

  async clickDaftarWebinarMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to promosi saya
    await this.page.waitForTimeout(2000);
    await this.page.click(this.daftar_webinar_menu);
    return await this.page.context().waitForEvent('page');
  }

  async clickPusatBantuanMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to promosi saya
    await this.page.click(this.pusat_bantuan_menu);
  }

  async setDate(date, hours) {
    const start_date = new Date();
    start_date.setDate(start_date.getDate() + date);
    const dd = String(start_date.getDate()).padStart(2, '0');
    const mm = String(start_date.getMonth() + 1).padStart(2, '0');
    const yyyy = start_date.getFullYear();
    const set_date = `${yyyy}-${mm}-${dd}T${hours}`;
    return set_date;
  }

  async goToInventoryManagementMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Open parent Management Inventory
    await this.page.locator(this.manajemen_inventory_menu).click();
  }

  async goToMappingProductLiveSubmenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to pemetaan produk (live)
    await this.page.locator(this.manajemen_inventory_product_mapping_submenu).click();
    await expect(this.page).toHaveURL(/.*\/inventory\/master-product-data/, { timeout: 10000 });
  }

  async goToProductListSubmenu() {
    // Check mobile view
    try {
      await expect(this.page.locator(this.manajemen_inventory_product_list_submenu)).toBeVisible({ timeout: 5000 });
    } catch (error) {
      await this.checkMobileView();
      console.log('mobile view');
    }
    // Go to pemetaan produk (live)
    await this.page.waitForSelector(this.manajemen_inventory_product_list_submenu);
    await this.page.locator(this.manajemen_inventory_product_list_submenu).click();
    try {
      await expect(this.page).toHaveURL(/.*\/inventory\/products/, { timeout: 10000 });
      console.log('URL valid');
    } catch (error) {
      let flag = process.env[this.env + '_NEW_SIDE_MENU'];
      if (flag === 'TRUE') {
        await expect(this.page.locator(this.breadcrumb_produk_stok_link)).toBeVisible({ timeout: 5000 });
      } else {
        await expect(this.page.locator(this.breadcrumb_manajemen_inventori_link)).toBeVisible({ timeout: 5000 });
      }
      await expect(this.page.locator(this.breadcrumb_daftar_produk_link)).toBeVisible();
      console.log('URL not valid');
    }
    let flag = process.env[this.env + '_NEW_SIDE_MENU'];
    if (flag === 'TRUE') {
      await expect(this.page.locator(this.breadcrumb_produk_stok_link)).toBeVisible({ timeout: 5000 });
    } else {
      await expect(this.page.locator(this.breadcrumb_manajemen_inventori_link)).toBeVisible({ timeout: 5000 });
    }
    await expect(this.page.locator(this.breadcrumb_daftar_produk_link)).toBeVisible();
  }

  async goToStockSubmenu() {
    // Open parent Management Inventory
    await this.page.locator(this.manajemen_inventory_stock_submenu).click();
  }

  async goToDaftarProdukSubmenu() {
    // Check mobile view
    await this.checkMobileView();
    // Expand produk & stok
    await this.page.locator(this.manajemen_inventory_menu).click({ timeout: 5000 });
    // Open daftar produk
    await this.page.waitForSelector(this.manajemen_inventory_product_list_submenu);
    await this.page.locator(this.manajemen_inventory_product_list_submenu).click({ timeout: 5000 });
    await expect(this.page).toHaveURL(/.*\/inventory\/products/, { timeout: 5000 });
    await expect(this.page.locator(this.breadcrumb_produk_stok_link)).toBeVisible({ timeout: 5000 });
  }

  async goToPemetaanProdukSubmenu() {
    // Check mobile view
    await this.checkMobileView();
    // Expand produk & stok
    await this.page.locator(this.manajemen_inventory_menu).click({ timeout: 5000 });
    // Go to pemetaan produk (live)
    await this.page.locator(this.manajemen_inventory_product_mapping_submenu).click({ timeout: 5000 });
    await expect(this.page).toHaveURL(/.*\/inventory\/master-product-data/, { timeout: 5000 });
  }

  async goToMyOrderMenu() {
    let pos_flag = process.env[this.env + '_POS_MENU'];

    // Check mobile view
    await this.checkMobileView();
    // Go to my order
    if (pos_flag === 'TRUE') {
      await this.page.click(this.my_order_menu);
      await this.page.click(this.order_submenu);
    } else {
      await this.page.click(this.my_order_menu);
    }
  }

  async gotoMyOrderSubmenu() {
    await this.page.click(this.order_submenu);
  }

  async goToCashierMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to cashier page
    await this.page.waitForSelector(this.my_store_menu);
    await this.page.click(this.my_store_menu);
    await this.page.click(this.kasir_submenu);
    
  }

  async clickCashierMenuAndCloseTokoSayaMenu(){
    // Check mobile view
    await this.checkMobileView();
    // Go to cashier page
    await this.page.waitForSelector(this.my_store_menu);
    await this.page.click(this.my_store_menu);
    await this.page.click(this.kasir_submenu);
    // adjust sidebar not automatically closed
    await this.page.click(this.my_store_menu);
  }

  async goToMelakaPromotionSubMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to cashier page
    await this.page.click(this.promosi_saya_menu);
    await this.page.click(this.promosi_melaka_submenu);
  }

  async goToMelakaLoyaltyPointSubMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to melaka loytalty point page
    await this.page.click(this.promosi_saya_menu);
    await this.page.click(this.loyalty_poin_submenu);
  }

  async seeUnverifiedPopupNotification() {
    const title = 'Verifikasi Akun Kamu';
    const content = 'Untuk mengakses halaman ini, harap lakukan verifikasi akunmu terlebih dahulu melalui email yang kamu daftarkan di Melaka.';
    await this.page.waitForSelector(this.popup_unverified_notification_title);
    await expect(this.page.locator(this.popup_unverified_notification_title)).toBeVisible();
    await expect(this.page.locator(this.popup_unverified_notification_content)).toBeVisible();
    await expect(this.page.locator(this.popup_unverified_notification_title)).toHaveText(title);
    await expect(this.page.locator(this.popup_unverified_notification_content)).toHaveText(content);
    await expect(this.page.locator(this.popup_unverified_notification_kembali_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_unverified_notification_resend_link_button)).toBeEnabled();
  }

  async backToBerandaFromUnverifiedPopupNotification() {
    // Back to beranda
    const mobileview = await this.page.locator(this.popup_unverified_notification_kembali_button).isVisible();
    if (mobileview) {
      await this.page.locator(this.popup_unverified_notification_kembali_button).click();
      await expect(this.page).toHaveURL(process.env[this.env + '_SAAS_DASHBOARD_URL'] + '/');
    } else {
      await this.page.locator(this.home_menu).click();
      await expect(this.page).toHaveURL(process.env[this.env + '_SAAS_DASHBOARD_URL'] + '/');
    }
  }

  async resendLinkVerificationFromUnverifiedPopupNotification() {
    const title = 'Link Sudah Terkirim';
    const content = 'Cek email-mu dan lakukan verifikasi akun melalui email yang telah dikirimkan oleh Melaka.';
    await this.page.locator(this.popup_unverified_notification_resend_link_button).click();
    await this.page.waitForSelector(this.popup_verified_link_sent_title);
    await this.page.waitForTimeout(2000);
    // Verify popup resend link
    await expect(this.page.locator(this.popup_verified_link_sent_title)).toBeVisible();
    await expect(this.page.locator(this.popup_verified_link_sent_content)).toBeVisible();
    await expect(this.page.locator(this.popup_verified_link_sent_title)).toHaveText(title);
    await expect(this.page.locator(this.popup_verified_link_sent_content)).toHaveText(content);
    // Back to beranda
    const mobileview = await this.page.locator(this.popup_verified_link_sent_kembali_button).isVisible();
    if (mobileview) {
      await this.page.locator(this.popup_verified_link_sent_kembali_button).click();
      await expect(this.page).toHaveURL(process.env[this.env + '_SAAS_DASHBOARD_URL'] + '/');
    }
  }

  async HomePageCheck() {
    await expect(this.page.locator(this.home_menu)).toBeVisible();
    await expect(this.page.locator(this.promosi_saya_menu)).toBeVisible();
    await expect(this.page.locator(this.manajemen_inventory_menu)).toBeVisible();
  }

  async hitDirectMyOrderUrl() {
    const orderUrl = this.url + '/my-order';
    await this.page.goto(orderUrl);
  }

  async hitCatalogMelakaPageUrl() {
    const melakaCatalogPageUrl = this.url + '/promotion/catalog';
    await this.page.goto(melakaCatalogPageUrl);
  }

  async hitCreateCatalogMelakaPageUrl() {
    const createMelakaCatalogPageUrl = this.url + '/promotion/catalog/create';
    await this.page.goto(createMelakaCatalogPageUrl);
  }

  async hitLoyaltyPointDetailPageUrl() {
    const LoyaltyPointPageUrl = this.url + '/loyalty-point';
    await this.page.goto(LoyaltyPointPageUrl);
  }

  async hitLoyaltyPointCreatePageUrl() {
    const createLoyaltyPointPageUrl = this.url + '/loyalty-point/setting';
    await this.page.goto(createLoyaltyPointPageUrl);
  }

  async #validateExpiredMarketplaceNotificationBar(marketplace) {
    // Using # as mark for private method
    await expect(this.page.locator(this.notification_expired_marketplace_icon)).toBeVisible({ timeout: 5000 });
    await expect(this.page.locator(this.notification_expired_marketplace_content)).toHaveText('Koneksi Tiktok Hypetest013 kedaluwarsa! Mohon periksa kembali toko online-mu.');
    await expect(this.page.locator(this.notification_expired_marketplace_link)).toHaveText('LIHAT KONEKSI TOKO ONLINE');

    if (marketplace.toLowerCase() === 'tiktok') {
      await expect(this.page.locator(this.notification_expired_marketplace_title)).toHaveText('Koneksi Toko Kedaluwarsa');
    }
  }

  async #selectExpiredMarketplaceConnectionFromMenus(menus, marketplace) {
    switch (menus) {
      case 'Beranda':
        await this.page.locator(this.home_menu).click();
        await this.#validateExpiredMarketplaceNotificationBar(marketplace);
        break;
      case 'Demografis Pembeli':
        var flag = process.env[this.env + '_CUST_ANALYSIS_FLAG'];
        if (flag === 'TRUE') {
          await this.page.click(this.customer_analysis_menu);
        } else {
          await this.page.click(this.infografis_pembeli_menu);
        }
        await this.#validateExpiredMarketplaceNotificationBar(marketplace);
        break;
      case 'Promosi Saya':
        await this.page.locator(this.promosi_saya_menu).click();
        await this.#validateExpiredMarketplaceNotificationBar(marketplace);
        break;
      case 'Daftar Produk':
        await this.page.waitForSelector(this.manajemen_inventory_menu);
        await this.page.locator(this.manajemen_inventory_menu).click({ timeout: 3000 });
        await this.page.locator(this.manajemen_inventory_product_list_submenu).click();
        await this.#validateExpiredMarketplaceNotificationBar(marketplace);
        break;
      case 'Pemetaan Produk (Live)':
        if (!this.page.locator(this.manajemen_inventory_menu).isVisible()) {
          await this.page.locator(this.manajemen_inventory_menu).click();
        }
        await this.page.locator(this.manajemen_inventory_product_mapping_submenu).click();
        await this.#validateExpiredMarketplaceNotificationBar(marketplace);
        break;
      case 'Daftar Webinar':
        const [webinarPage] = await Promise.all([this.page.waitForEvent('popup'), await this.page.locator(this.daftar_webinar_menu).click()]);
        await webinarPage.waitForLoadState();
        await expect(webinarPage).toHaveURL(/.*\/events/, { timeout: 5000 });
        await expect(webinarPage.locator(this.notification_expired_marketplace_icon)).not.toBeVisible();
        await expect(webinarPage.locator(this.notification_expired_marketplace_title)).not.toBeVisible();
        await expect(webinarPage.locator(this.notification_expired_marketplace_content)).not.toBeVisible();
        await expect(webinarPage.locator(this.notification_expired_marketplace_link)).not.toBeVisible();
        await webinarPage.close();
        break;
      case 'Ngide Jualan':
        const [ideaPage] = await Promise.all([this.page.waitForEvent('popup', { timeout: 10000 }), await this.page.locator(this.selling_idea_menu).click()]);
        await ideaPage.waitForLoadState();
        await expect(ideaPage).toHaveURL(/.*\/selling-ideas/, { timeout: 5000 });
        await expect(ideaPage.locator(this.notification_expired_marketplace_icon)).not.toBeVisible();
        await expect(ideaPage.locator(this.notification_expired_marketplace_title)).not.toBeVisible();
        await expect(ideaPage.locator(this.notification_expired_marketplace_content)).not.toBeVisible();
        await expect(ideaPage.locator(this.notification_expired_marketplace_link)).not.toBeVisible();
        await ideaPage.close();
        break;
    }
  }

  async validateExpiredMarketplaceNotificationFromMenu(menus, marketplace) {
    if (Array.isArray(menus)) {
      for (let i = 0; i < menus.length; i++) {
        await this.#selectExpiredMarketplaceConnectionFromMenus(menus[i], marketplace);
      }
    } else {
      await this.#selectExpiredMarketplaceConnectionFromMenus(menus, marketplace);
    }
  }

  async reconnectExpiredMarketplaceFromRandomMenu(menus, marketplace) {
    let menu = randomOneValue(menus);
    await this.validateExpiredMarketplaceNotificationFromMenu(menu, marketplace);
    await this.page.locator(this.notification_expired_marketplace_link).click();
  }

  async goToSellingIdeasMenu() {
    // Go to promosi saya
    await this.page.waitForSelector(this.selling_idea_menu);
    await this.page.click(this.selling_idea_menu);
    return await this.page.context().waitForEvent('page');
  }

  async validateVerificationMission(status) {
    await this.page.waitForSelector(this.welcome_title);
    await expect(this.page.locator(this.welcome_title)).toHaveText('Selamat Datang!');
    await expect(this.page.locator(this.mission_title)).toHaveText('Lakukan 2 misi ini untuk memaksimalkan pengalamanmu di Melaka:');
    await expect(this.page.locator(this.mission_verification_title)).toHaveText('Verifikasi Akunmu');

    if (status === 'complete') {
      await expect(this.page.locator(this.icon_complete_verification)).toBeVisible();
      await expect(this.page.locator(this.icon_mission_verification)).not.toBeVisible();
      await expect(this.page.locator(this.mission_verification_desc)).toHaveText('Akun sudah terverifikasi!');
      await expect(this.page.locator(this.mission_verification_button)).toHaveText('Misi Selesai');
      await expect(this.page.locator(this.mission_verification_button)).toBeDisabled();
    } else if (status === 'incomplete') {
      await expect(this.page.locator(this.icon_complete_verification)).not.toBeVisible();
      await expect(this.page.locator(this.icon_mission_verification)).toBeVisible();
      await expect(this.page.locator(this.mission_verification_desc)).toHaveText('Silahkan verifikasi akun agar bisa menggunakan fitur-fitur di Melaka.');
      await expect(this.page.locator(this.mission_verification_button)).toHaveText('Kirim Link Verifikasi');
      await expect(this.page.locator(this.mission_verification_button)).toBeEnabled();
    } else {
      console.error('only two option for verification status, complete or incomplete');
    }
  }

  async validateConnectionMission(status) {
    await this.page.waitForSelector(this.welcome_title);
    await expect(this.page.locator(this.welcome_title)).toHaveText('Selamat Datang!');
    await expect(this.page.locator(this.mission_title)).toHaveText('Lakukan 2 misi ini untuk memaksimalkan pengalamanmu di Melaka:');
    await expect(this.page.locator(this.mission_connection_title)).toHaveText('Koneksikan Toko Online-mu');

    if (status === 'complete') {
      await expect(this.page.locator(this.icon_complete_connection)).toBeVisible();
      await expect(this.page.locator(this.icon_mission_connection)).not.toBeVisible();
      await expect(this.page.locator(this.mission_connection_desc)).toHaveText('Yay, kamu sudah berhasil mengkoneksikan toko online-mu!');
      await expect(this.page.locator(this.mission_connection_button)).toHaveText('Misi Selesai');
      await expect(this.page.locator(this.mission_connection_button)).toBeDisabled();
    } else if (status === 'incomplete') {
      await expect(this.page.locator(this.icon_complete_connection)).not.toBeVisible();
      await expect(this.page.locator(this.icon_mission_connection)).toBeVisible();
      await expect(this.page.locator(this.mission_connection_desc)).toHaveText('Tanpa koneksi toko online, Melaka tidak dapat memperoleh dan menampilkan data-data penting terkait dengan toko milikmu.');
      await expect(this.page.locator(this.mission_connection_button)).toHaveText('Koneksikan Sekarang');
      await expect(this.page.locator(this.mission_connection_button)).toBeEnabled();
    } else if (status === 'all incomplete') {
      await expect(this.page.locator(this.icon_complete_connection)).not.toBeVisible();
      await expect(this.page.locator(this.icon_mission_connection)).toBeVisible();
      await expect(this.page.locator(this.mission_connection_desc)).toHaveText('Tanpa koneksi toko online, Melaka tidak dapat memperoleh dan menampilkan data-data penting terkait dengan toko milikmu.');
      await expect(this.page.locator(this.mission_connection_button)).toHaveText('Perlu Verifikasi Akun');
      await expect(this.page.locator(this.mission_connection_button)).toBeDisabled();
    } else {
      console.error('only 3 option for verification status. complete, incomplete or all incomplete');
    }
  }

  async validateCatalogMission(status) {
    if (status === 'complete') {
      await expect(this.page.locator(this.icon_complete_catalog)).toBeVisible();
      await expect(this.page.locator(this.icon_mission_catalog)).not.toBeVisible();
      await expect(this.page.locator(this.mission_catalog_title)).toHaveText('Buat Promosi Katalog');
      await expect(this.page.locator(this.mission_catalog_desc)).toHaveText('Kamu sudah berhasil membuat promosi katalog pertama!');
      await expect(this.page.locator(this.mission_catalog_button)).toHaveText('Misi Selesai');
      await expect(this.page.locator(this.mission_catalog_button)).toBeDisabled();
    } else if (status === 'incomplete') {
      await expect(this.page.locator(this.icon_complete_catalog)).not.toBeVisible();
      await expect(this.page.locator(this.icon_mission_catalog)).toBeVisible();
      await expect(this.page.locator(this.mission_catalog_title)).toHaveText('Buat Promosi Katalog');
      await expect(this.page.locator(this.mission_catalog_desc)).toHaveText('Buat katalog berisi produk-produkmu yang dapat kamu promosikan sekaligus.');
      await expect(this.page.locator(this.mission_catalog_button)).toHaveText('Buat Sekarang');
      await expect(this.page.locator(this.mission_catalog_button)).toBeEnabled();
    } else if (status === 'all incomplete') {
      await expect(this.page.locator(this.icon_complete_catalog)).not.toBeVisible();
      await expect(this.page.locator(this.icon_mission_catalog)).toBeVisible();
      await expect(this.page.locator(this.mission_catalog_title)).toHaveText('Buat Promosi Katalog');
      await expect(this.page.locator(this.mission_catalog_desc)).toHaveText('Buat katalog berisi produk-produkmu yang dapat kamu promosikan sekaligus.');
      await expect(this.page.locator(this.mission_catalog_button)).toHaveText('Perlu Verifikasi Akun');
      await expect(this.page.locator(this.mission_catalog_button)).toBeDisabled();
    } else {
      console.error('only 3 option for verification status. complete, incomplete or all incomplete');
    }
  }

  async clickSendLinkVerification() {
    await this.page.click(this.mission_verification_button);
  }

  async clickConnectionMarketplaceNow() {
    await this.page.click(this.mission_connection_button);
  }

  async validateFinishMission() {
    const message = 'Selamat kamu sudah menyelesaikan misi, klik misi selesai untuk menutup misi!';

    await expect(this.page.locator(this.finish_mission_text)).toHaveText(message);
    await expect(this.page.locator(this.finish_mission_button)).toHaveText('Selesaikan Misi');
    await expect(this.page.locator(this.finish_mission_button)).toBeEnabled();
  }

  async validateUnfinishMission() {
    await expect(this.page.locator(this.finish_mission_text)).not.toBeVisible();
    await expect(this.page.locator(this.finish_mission_button)).not.toBeVisible();
  }

  async clickCreateCatalogNow() {
    await this.page.click(this.mission_catalog_button);
  }

  async closeMission() {
    await this.page.click(this.finish_mission_button);
  }

  async validateNoMissionSection() {
    await expect(this.page.locator(this.welcome_title)).not.toBeVisible();
    await expect(this.page.locator(this.mission_title)).not.toBeVisible();
    await expect(this.page.locator(this.icon_complete_verification)).not.toBeVisible();
    await expect(this.page.locator(this.icon_mission_verification)).not.toBeVisible();
    await expect(this.page.locator(this.mission_verification_title)).not.toBeVisible();
    await expect(this.page.locator(this.mission_verification_desc)).not.toBeVisible();
    await expect(this.page.locator(this.mission_verification_button)).not.toBeVisible();
    await expect(this.page.locator(this.icon_complete_connection)).not.toBeVisible();
    await expect(this.page.locator(this.icon_mission_connection)).not.toBeVisible();
    await expect(this.page.locator(this.mission_connection_title)).not.toBeVisible();
    await expect(this.page.locator(this.mission_connection_desc)).not.toBeVisible();
    await expect(this.page.locator(this.mission_connection_button)).not.toBeVisible();
    await expect(this.page.locator(this.finish_mission_text)).not.toBeVisible();
    await expect(this.page.locator(this.finish_mission_button)).not.toBeVisible();
  }

  async verifyNotificationBarEmailVerificationNotDisplayed() {
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar)).not.toBeVisible();
  }

  async validateSnackbarEmailVerificationSent() {
    const message = 'Link verifikasi sudah terkirim! Harap cek email untuk melakukan verifikasi.';
    await this.page.waitForSelector(this.success_sent_verification_link_snackbar);
    await expect(this.page.locator(this.success_sent_verification_link_snackbar)).toHaveText(message);
  }

  async verifyNewMenuIndicator() {
    // verify new menu indicatior
    await this.page.waitForTimeout(5000);
    const mobileview = await this.page.locator(this.hamburger_menu).isVisible();
    if (mobileview) {
      await expect(this.page.locator(this.journal_indicator_hamburger)).toBeVisible();
      await this.page.click(this.hamburger_menu);
      await this.page.click(this.customer_analysis_menu);
      await expect(this.page.locator(this.journal_indicator_menu)).toHaveText('Baru');
    } else {
      await expect(this.page.locator(this.journal_indicator_menu)).toBeVisible();
      await this.page.click(this.customer_analysis_menu);
      await this.page.hover(this.journal_indicator_menu);
      await expect(this.page.locator(this.journal_indicator_menu)).toHaveText('Baru');
    }
  }

  async verifyNoNewMenuIndicator() {
    // verify no new menu indicatior
    await this.page.waitForTimeout(1000);
    const mobileview = await this.page.locator(this.hamburger_menu).isVisible();
    if (mobileview) {
      await expect(this.page.locator(this.journal_indicator_hamburger)).not.toBeVisible();
      await this.page.click(this.hamburger_menu);
      await expect(this.page.locator(this.journal_indicator_menu)).not.toBeVisible();
    } else {
      await expect(this.page.locator(this.journal_indicator_menu)).not.toBeVisible();
      await this.page.hover(this.journal_indicator_menu);
      await expect(this.page.locator(this.journal_indicator_menu)).not.toBeVisible();
    }
  }

  async goToPriceMonitoringMenu() {
    // Check mobile view
    await this.checkMobileView();
    let flag = process.env[this.env + '_NEW_SIDE_MENU'];
    if (flag === 'TRUE') {
      // Go to analisis pelanggan
      if (!(await this.page.locator(this.price_monitoring_submenu).isVisible())) {
        await this.page.click(this.customer_analysis_menu);
      }
      await this.page.click(this.price_monitoring_submenu);
    } else {
      // Go to price monitoring
      await this.page.click(this.price_monitoring_menu);
    }
  }

  async goToShopMonitoringMenu() {
    // Check mobile view
    await this.checkMobileView();
    let flag = process.env[this.env + '_NEW_SIDE_MENU'];
    if (flag === 'TRUE') {
      // Go to analisis pelanggan
      if (!(await this.page.locator(this.shop_monitoring_submenu).isVisible())) {
        await this.page.click(this.customer_analysis_menu);
      }
      await this.page.click(this.shop_monitoring_submenu);
    } else {
      // Go to price monitoring
      await this.page.click(this.shop_monitoring_menu);
    }
  }

  async validateNoUnreadBellNotif() {
    await expect(this.page.locator(this.bell_notification_icon)).toBeVisible();
    await expect(this.page.locator(this.bell_unread_counter)).not.toBeVisible();
  }

  async validateOneUnreadBellAfterNewNotif() {
    await expect(this.page.locator(this.bell_notification_icon)).toBeVisible();
    await expect(this.page.locator(this.bell_unread_counter)).toBeVisible();
    // if user have 1 unread notif it will show 1
    await expect(this.page.locator(this.bell_unread_counter)).toHaveText('1');
  }

  async validateMaxUnreadBellNotif() {
    await expect(this.page.locator(this.bell_notification_icon)).toBeVisible();
    await expect(this.page.locator(this.bell_unread_counter)).toBeVisible();
    // if user have max unread notif it will show 99
    await expect(this.page.locator(this.bell_unread_counter)).toHaveText('99+');
  }

  async validateMaxUnreadBellAfterNewNotif() {
    await expect(this.page.locator(this.bell_notification_icon)).toBeVisible();
    await expect(this.page.locator(this.bell_unread_counter)).toBeVisible();
    await this.page.waitForTimeout(5000);
    await this.page.reload();
    try {
      await this.page.waitForTimeout(5000);
      await this.page.reload();
      // if user have max unread notif it will show 99
      await expect(this.page.locator(this.bell_unread_counter)).toHaveText('99+');
    } catch (error) {
      console.log('extra waiting time for notif');
      await this.page.reload();
      // if user have max unread notif it will show 99
      await expect(this.page.locator(this.bell_unread_counter)).toHaveText('99+');
    }
  }

  async validateIniatalTotalUnreadBellNotif(unread) {
    await expect(this.page.locator(this.bell_notification_icon)).toBeVisible();
    await expect(this.page.locator(this.bell_unread_counter)).toBeVisible();
    // get total unread notif
    unread.initial_value = await this.page.textContent(this.bell_unread_counter);
  }

  async validateTotalUnreadBellAfterNewNotif(unread) {
    await expect(this.page.locator(this.bell_notification_icon)).toBeVisible();
    await expect(this.page.locator(this.bell_unread_counter)).toBeVisible();
    await this.page.waitForTimeout(5000);
    // get total unread after new notif
    const curr_unread = parseInt(await unread.initial_value) + 1;
    await this.page.reload();
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.bell_unread_counter)).toHaveText(curr_unread.toString());
  }

  async validateTotalUnreadBellAfterClickNotif(unread) {
    await expect(this.page.locator(this.bell_notification_icon)).toBeVisible();
    await expect(this.page.locator(this.bell_unread_counter)).toBeVisible();
    // get total unread after click notif
    const curr_unread = parseInt(await unread.initial_value) - 1;
    await expect(this.page.locator(this.bell_unread_counter)).toHaveText(curr_unread.toString());
  }

  async clickBellNoNotification() {
    await this.page.click(this.bell_notification_icon);
    await this.page.locator(this.notification_list_header).first().waitFor();
    await expect(this.page.locator(this.notification_list_header)).toHaveText('Notifikasi');
    await expect(this.page.locator(this.notification_list_empty)).toHaveText('Tidak ada notifikasi');
  }

  async clickBellNotification() {
    await this.checkNotificationReminder();
    await this.page.click(this.bell_notification_icon);
    await this.page.locator(this.notification_list_header).first().waitFor();
    await expect(this.page.locator(this.notification_list_header)).toHaveText('Notifikasi');
    await expect(this.page.locator(this.notification_list_message).nth(0)).toBeVisible();
  }

  async validateContentNotification(notification) {
    await expect(this.page.locator(this.notification_message_title).nth(0)).toHaveText(await notification.title);
    await expect(this.page.locator(this.notification_message_body).nth(0)).toHaveText(await notification.body);
  }

  async clickFirstNotification() {
    await this.page.click(this.notification_list_message);
    // validate notification list is closed
    await expect(this.page.locator(this.notification_list_message).nth(0)).not.toBeVisible({ timeout: 10000 });
  }

  async checkNotificationReminder() {
    try {
      await this.page.waitForSelector(this.akunku_menu, { timeout: 15000 });
    } catch (error) {
      await this.page.waitForTimeout(3000);
      console.log('home page not loaded more than 15000ms');
    }
    try {
      await this.page.waitForSelector(this.one_signal_cancel, { timeout: 10000 });
      const oneSignalReminder = await this.page.locator(this.one_signal_cancel).isVisible();
      if (oneSignalReminder) {
        await this.page.click(this.one_signal_cancel);
      }
    } catch (error) {
      console.log('no pushup notif popup displayed');
    }
  }

  async checkFinancingBannerAndClose() {
    try {
      await this.page.waitForSelector(this.finance_banner_contact_cs, { timeout: 10000 });
      const bannerVisible = await this.page.locator(this.finance_banner_close).isVisible();
      const mobileview = await this.page.locator(this.finance_banner_close_mobile).isVisible();
      if (mobileview) {
        await this.page.click(this.finance_banner_close_mobile);
        console.log('mobile finance banner');
      } else if (bannerVisible) {
        await this.page.click(this.finance_banner_close);
        console.log('desktop finance promotion banner');
      }
    } catch (error) {
      console.log('no finance promotion banner');
    }
  }

  async goToListReportMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to salesperson Menu
    await this.page.waitForSelector(this.customer_analysis_menu);
    await this.page.click(this.customer_analysis_menu);
    await this.page.waitForSelector(this.report_list_submenu);
    await this.page.click(this.report_list_submenu);
    //await this.page.click(this.customer_analysis_menu);
  }

  async goToDownloadHistoryMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to List Report Menu
    let collapse = this.page.locator('[data-testid="home__menu__reports"] .rotate-0').isVisible();
    if (await collapse) {
      await this.page.click(this.laporan_menu);
    }
    await this.page.waitForSelector(this.download_history_submenu);
    await this.page.click(this.download_history_submenu);
  }

  async goToMyBalanceMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to My Balance Menu
    try {
      await this.page.waitForSelector(this.my_balance_menu);
      await this.page.click(this.my_balance_menu);
    } catch (error) {
      console.log('will reload, menu not loaded:', error);
      await this.page.reload();
      await this.page.waitForSelector(this.my_balance_menu, { timeout: 10000 });
      await this.page.click(this.my_balance_menu);
    }
  }

  async goToSalespersonMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to salesperson Menu
    await this.page.waitForSelector(this.my_store_menu);
    await this.page.click(this.my_store_menu);
    await this.page.waitForSelector(this.salesperson_submenu);
    await this.page.click(this.salesperson_submenu);
    await this.page.click(this.my_store_menu);
  }

  async goToTermOfPaymentMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to salesperson Menu
    await this.page.waitForSelector(this.my_store_menu);
    await this.page.click(this.my_store_menu);
    await this.page.waitForSelector(this.piutang_submenu);
    await this.page.click(this.piutang_submenu);
  }

  async goToMelakaCatalogMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to salesperson Menu
    await this.page.waitForSelector(this.my_store_menu);
    await this.page.click(this.my_store_menu);
    await this.page.waitForSelector(this.melaka_catalog_submenu);
    await this.page.click(this.melaka_catalog_submenu);
    await this.page.click(this.my_store_menu);
  }

  async refreshPage() {
    await this.page.reload();
  }

  async validateSubAccountDontHaveGrantAccessLoyaltyPoint() {
    // Loyalty point sub menu is hidden
    await this.page.click(this.promosi_saya_menu, { timeout: 10000 });
    await expect(this.page.locator(this.loyalty_poin_submenu)).not.toBeVisible();
  }

  async validateManagerRoleAccessMenu() {
    await expect(this.page.locator(this.home_menu)).toBeVisible();
    await expect(this.page.locator(this.my_balance_menu)).toBeVisible();
    await expect(this.page.locator(this.my_store_menu)).toBeVisible();
    await this.page.click(this.my_store_menu, { timeout: 10000 });
    await expect(this.page.locator(this.kasir_submenu)).toBeVisible();
    await expect(this.page.locator(this.melaka_catalog_submenu)).toBeVisible();
    await expect(this.page.locator(this.my_order_menu)).toBeVisible();
    await expect(this.page.locator(this.manajemen_inventory_menu)).toBeVisible();
    await this.page.click(this.manajemen_inventory_menu), { timeout: 10000 };
    await expect(this.page.locator(this.manajemen_inventory_product_list_submenu)).toBeVisible();
    await expect(this.page.locator(this.manajemen_inventory_stock_submenu)).toBeVisible();
    await expect(this.page.locator(this.customer_analysis_menu)).toBeVisible();
    await this.page.click(this.customer_analysis_menu, { timeout: 10000 });
    await expect(this.page.locator(this.report_list_submenu)).toBeVisible();
    await expect(this.page.locator(this.customer_analysis_submenu)).toBeVisible();
    //await expect(this.page.locator(this.price_monitoring_submenu)).toBeVisible();
    await expect(this.page.locator(this.promosi_saya_menu)).toBeVisible();
    await this.page.click(this.promosi_saya_menu, { timeout: 10000 });
    //await expect(this.page.locator(this.promotion_whatsapp_submenu)).toBeVisible();
    //await expect(this.page.locator(this.promosi_toko_online_submenu)).toBeVisible();
    await expect(this.page.locator(this.koneksi_toko_online_menu)).toBeVisible();
  }

  async validateSalesRoleAccessMenu() {
    await expect(this.page.locator(this.home_menu)).toBeVisible();
    await expect(this.page.locator(this.my_balance_menu)).not.toBeVisible();
    await expect(this.page.locator(this.my_store_menu)).toBeVisible();
    await this.page.click(this.my_store_menu, { timeout: 10000 });
    await expect(this.page.locator(this.kasir_submenu)).toBeVisible();
    await expect(this.page.locator(this.melaka_catalog_submenu)).toBeVisible();
    await expect(this.page.locator(this.my_order_menu)).not.toBeVisible();
    await expect(this.page.locator(this.manajemen_inventory_menu)).not.toBeVisible();
    await expect(this.page.locator(this.manajemen_inventory_product_list_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.manajemen_inventory_stock_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.customer_analysis_menu)).toBeVisible();
    await this.page.click(this.customer_analysis_menu, { timeout: 10000 });
    await expect(this.page.locator(this.report_list_submenu)).toBeVisible();
    await expect(this.page.locator(this.customer_analysis_submenu)).toBeVisible();
    //await expect(this.page.locator(this.price_monitoring_submenu)).toBeVisible();
    await expect(this.page.locator(this.promosi_saya_menu)).not.toBeVisible();
    //await expect(this.page.locator(this.promotion_whatsapp_submenu)).not.toBeVisible();
    //await expect(this.page.locator(this.promosi_toko_online_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.koneksi_toko_online_menu)).not.toBeVisible();
    await this.page.click(this.my_store_menu, { timeout: 10000 });
    await this.page.click(this.customer_analysis_menu, { timeout: 10000 });
  }

  async validateWarehouseRoleAccessMenu() {
    await expect(this.page.locator(this.home_menu)).toBeVisible();
    await expect(this.page.locator(this.my_balance_menu)).not.toBeVisible();
    await expect(this.page.locator(this.my_store_menu)).not.toBeVisible();
    await expect(this.page.locator(this.kasir_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.melaka_catalog_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.my_order_menu)).toBeVisible();
    await this.page.click(this.manajemen_inventory_menu), { timeout: 10000 };
    await expect(this.page.locator(this.manajemen_inventory_product_list_submenu)).toBeVisible();
    await expect(this.page.locator(this.manajemen_inventory_stock_submenu)).toBeVisible();
    await this.page.click(this.customer_analysis_menu, { timeout: 10000 });
    await expect(this.page.locator(this.customer_analysis_submenu)).not.toBeVisible();
    //await expect(this.page.locator(this.price_monitoring_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.promosi_saya_menu)).not.toBeVisible();
    await expect(this.page.locator(this.report_list_submenu)).toBeVisible();
    await expect(this.page.locator(this.promosi_saya_menu)).not.toBeVisible();
    //await expect(this.page.locator(this.promotion_whatsapp_submenu)).not.toBeVisible();
    //await expect(this.page.locator(this.promosi_toko_online_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.koneksi_toko_online_menu)).not.toBeVisible();
    await this.page.click(this.manajemen_inventory_menu), { timeout: 10000 };
    await this.page.click(this.customer_analysis_menu, { timeout: 10000 });
  }

  async validateMarketingRoleAccessMenu() {
    await expect(this.page.locator(this.home_menu)).not.toBeVisible();
    await expect(this.page.locator(this.my_balance_menu)).not.toBeVisible();
    await expect(this.page.locator(this.my_store_menu)).toBeVisible();
    await this.page.click(this.my_store_menu, { timeout: 10000 });
    await expect(this.page.locator(this.kasir_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.melaka_catalog_submenu)).toBeVisible();
    await expect(this.page.locator(this.my_order_menu)).not.toBeVisible();
    await expect(this.page.locator(this.manajemen_inventory_menu)).not.toBeVisible();
    await expect(this.page.locator(this.manajemen_inventory_product_list_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.manajemen_inventory_stock_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.customer_analysis_menu)).toBeVisible();
    await this.page.click(this.customer_analysis_menu, { timeout: 10000 });
    await expect(this.page.locator(this.report_list_submenu)).toBeVisible();
    await expect(this.page.locator(this.customer_analysis_submenu)).toBeVisible();
   //await expect(this.page.locator(this.price_monitoring_submenu)).toBeVisible();
    await expect(this.page.locator(this.promosi_saya_menu)).toBeVisible();
    await this.page.click(this.promosi_saya_menu, { timeout: 10000 });
    //await expect(this.page.locator(this.promotion_whatsapp_submenu)).toBeVisible();
    //await expect(this.page.locator(this.promosi_toko_online_submenu)).toBeVisible();
    await expect(this.page.locator(this.koneksi_toko_online_menu)).not.toBeVisible();
    await this.page.click(this.my_store_menu, { timeout: 10000 });
    await this.page.click(this.customer_analysis_menu, { timeout: 10000 });
    await this.page.click(this.promosi_saya_menu, { timeout: 10000 });
  }

  async validateFinanceRoleAccessMenu() {
    await expect(this.page.locator(this.home_menu)).toBeVisible();
    await expect(this.page.locator(this.my_balance_menu)).toBeVisible();
    await expect(this.page.locator(this.my_store_menu)).toBeVisible();
    await expect(this.page.locator(this.kasir_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.melaka_catalog_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.my_order_menu)).not.toBeVisible();
    await this.page.click(this.customer_analysis_menu, { timeout: 10000 });
    await expect(this.page.locator(this.report_list_submenu)).toBeVisible();
    await expect(this.page.locator(this.customer_analysis_submenu)).not.toBeVisible();
    //await expect(this.page.locator(this.price_monitoring_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.promosi_saya_menu)).not.toBeVisible();
    //await expect(this.page.locator(this.promotion_whatsapp_submenu)).not.toBeVisible();
    //await expect(this.page.locator(this.promosi_toko_online_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.koneksi_toko_online_menu)).not.toBeVisible();
    await this.page.click(this.customer_analysis_menu, { timeout: 10000 });
  }

  async validateCashierRoleAccessMenu() {
    await expect(this.page.locator(this.home_menu)).not.toBeVisible();
    await expect(this.page.locator(this.my_balance_menu)).not.toBeVisible();
    await expect(this.page.locator(this.kasir_menu_dahboard)).toBeVisible();
    await this.page.click(this.order_menu_dashboard, { timeout: 10000 });
    //await expect(this.page.locator(this.kasir_submenu)).toBeVisible();
    await expect(this.page.locator(this.melaka_catalog_submenu)).not.toBeVisible();
    //await expect(this.page.locator(this.my_order_menu)).toBeVisible();
    await expect(this.page.locator(this.manajemen_inventory_menu)).not.toBeVisible();
    await expect(this.page.locator(this.manajemen_inventory_product_list_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.manajemen_inventory_stock_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.customer_analysis_menu)).not.toBeVisible();
    await expect(this.page.locator(this.report_list_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.customer_analysis_submenu)).not.toBeVisible();
    //await expect(this.page.locator(this.price_monitoring_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.promosi_saya_menu)).not.toBeVisible();
    //await expect(this.page.locator(this.promotion_whatsapp_submenu)).not.toBeVisible();
    // await expect(this.page.locator(this.promosi_toko_online_submenu)).not.toBeVisible();
    await expect(this.page.locator(this.koneksi_toko_online_menu)).not.toBeVisible();
    //await this.page.click(this.my_store_menu, { timeout: 10000 });
  }

  async goToBerandaURL() {
    const pageUrl = this.url + '/';
    await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
  }

  async goToSaldoSayaURL() {
    const pageUrl = this.url + '/payment';
    await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
  }

  async goToKasirURL() {
    const pageUrl = this.url + '/cashier';
    await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
  }

  async goToKatalogURL() {
    const pageUrl = this.url + '/catalog';
    await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
  }

  async goToOrderURL() {
    const pageUrl = this.url + '/order';
    await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
  }

  async goToProductURL() {
    const pageUrl = this.url + '/inventory/products';
    await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
  }

  async goToStockURL() {
    const pageUrl = this.url + '/inventory/stocks';
    await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
  }

  async goToLaporanTokoURL() {
    const pageUrl = this.url + '/reports/list';
    await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
  }

  async goToAnalisisPelangganURL() {
    const pageUrl = this.url + '/customer-analysis';
    await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
  }

  async goToPantauHargaURL() {
    const pageUrl = this.url + '/price-monitoring';
    await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
  }

  async goToBroadcastViaWhatsappURL() {
    const pageUrl = this.url + '/promotion/broadcast-campaign';
    await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
  }

  async goToKoneksiTokoOnlineURL() {
    const pageUrl = this.url + '/marketplace-connections';
    await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
  }

  async clickKelolaChatMenu() {
    // Check mobile view
    await this.checkMobileView();
    // Go to promosi saya
    await this.page.waitForTimeout(2000);
    await this.page.click(this.kelola_chat_menu);
    return await this.page.context().waitForEvent('page');
  }

  async validateInappChatNoChatConnection() {
    await this.page.click(this.inapp_chat_notif);
    await expect(this.page.locator(this.inapp_chat_header)).toHaveText('Notifikasi Chat');
    // validate no chat connection
    await expect(this.page.locator(this.inapp_chat_no_chat_connection)).toBeVisible();
    await expect(this.page.locator(this.inapp_chat_no_chat_connection)).toHaveText('Kamu belum memiliki koneksi chat. Untuk mendapatkan notifikasi chat koneksikan chat toko online Kamu.');
    await this.page.click(this.inapp_chat_notif);
  }

  async validateInappChatNoNotif() {
    await this.page.click(this.inapp_chat_notif);
    await expect(this.page.locator(this.inapp_chat_header)).toHaveText('Notifikasi Chat');
    // validate no chat connection
    await expect(this.page.locator(this.inapp_chat_no_new_chat)).toBeVisible();
    await expect(this.page.locator(this.inapp_chat_no_new_chat)).toHaveText('Tidak ada notifikasi');
    await this.page.click(this.inapp_chat_notif);
  }

  async validatePiutangAccessMenu(){
    await expect(this.page.locator(this.my_store_menu)).toBeVisible();
    await this.page.click(this.my_store_menu, { timeout: 10000 });
    await expect(this.page.locator(this.piutang_submenu)).toBeVisible();
    await this.page.click(this.piutang_submenu, { timeout: 10000 });
    await expect(this.page).toHaveURL(/.\/term-of-payment/);
  }

  async validateTimSalesAccessMenu(){
    await expect(this.page.locator(this.my_store_menu)).toBeVisible();
    await this.page.click(this.my_store_menu, { timeout: 10000 });
    await expect(this.page.locator(this.salesperson_submenu)).toBeVisible();
    await this.page.click(this.salesperson_submenu, { timeout: 10000 });
    await expect(this.page).toHaveURL(/.\/salesperson/);
  }

  async goToPiutangURL() {
    const pageUrl = this.url + '/term-of-payment';
    await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
  }

  async goToTimSalesURL() {
    const pageUrl = this.url + '/salesperson';
    await this.page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
  }

  async goToVirtualBundlingMenu() {
    await this.page.click(this.manajemen_inventory_menu, { timeout: 10000 });
    await this.page.click(this.virtual_bundling_menu_dashboard, { timeout: 10000 });
  }

  async goToProductCollection() {
    await this.page.reload();
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.manajemen_inventory_menu, { timeout: 10000 });
    await this.page.waitForTimeout(500); 
    await this.page.click(this.product_collection_menu, { timeout: 10000 });
  }

  async goToVoucherMenu() {
    await this.page.click(this.promosi_saya_menu, { timeout: 10000 });
    await this.page.click(this.voucher_menu, { timeout: 10000 });
  }

  async userGoToPOS(POS_url){
    await this.page.goto(POS_url.url);
    await this.page.waitForTimeout(3000);
}

  async goToPengaturanMenu(){
    await this.page.click(this.pengaturan_menu, { timeout: 10000 });
    console.log('Now in Pengaturan Menu');
  }

  async goToPersetujuanPesananSubmenu() {
    await this.page.click(this.persetujuan_pesanan_submenu, { timeout: 10000 });
    console.log('Now in Persetujuan Pesanan Submenu');
  }

  async goToMelakaCatalogMenuDashboard(melaka_catalog_menu_url) {
        await this.page.waitForTimeout(1000); 
        console.log('Melaka catalog url = '+melaka_catalog_menu_url.url)
        await this.page.goto(melaka_catalog_menu_url.url, {timeout:60000});
        await this.page.waitForTimeout(1000); 
    
        console.log(`----------- Successfully open Melaka Catalog Menu URL-------------`);
  }

  async verifyOrganizationNameOnHeader(organization_data){
    await expect(this.page.locator(this.organization_name_label)).toBeVisible();
    await expect(this.page.locator(this.organization_name_label)).toHaveText(organization_data.organization_name)
  }

  async verifyBranchNameOnHeader(organization_data){
    await expect(this.page.locator(this.branch_name_label)).toBeVisible();
    await expect(this.page.locator(this.branch_name_label)).toHaveText(organization_data.branch_name);
  }

  async goToTimSalesMenu() {
    // Go to tim sales Menu
    await this.page.waitForTimeout(2000);
    await this.page.waitForSelector(this.salesperson_submenu);
    await this.page.click(this.salesperson_submenu);
    await expect(this.page).toHaveURL(/.\/salesperson/);
    console.log('Open the Tim Sales Menu');
  }
}

module.exports = { HomePage };
