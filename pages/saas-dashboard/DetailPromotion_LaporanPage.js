const { expect } = require("@playwright/test");

class DetailPromotion_LaporanPage {

constructor(page) {
    this.page = page;
    this.detail_promotion_title = '[data-testid="detail-promotion__text__title"]';
    this.tab_laporan = '[data-testid="detail-promotion__tab"]';
    this.tab_produk_dalam_promosi = '[data-testid="detail-promotion__tab"]';
    this.section_rincian_dasar_title = '[data-testid="detail-promotion__text__basic-info-title"]';
    this.snackbar_positive = '[data-testid="detail-promotion__snackbar__positive]';
    this.snackbar_negative = '[data-testid="detail-promotion__snackbar__negative"]';
    this.snackbar_content_txt = '[data-testid="detail-promotion__text__snackbar-content"]';
    // tab laporan
    // section rincian dasar
    this.edit_btn = '[data-testid="detail-promotion-report-tab__button__edit"]';
    this.simpan_btn = '[data-testid="detail-promotion-report-tab__button__save"]';
    this.reset_btn = '[data-testid="detail-promotion_report_tab__button__reset"]';
    this.toko_online_label = '[data-testid="detail-promotion__text__marketplace__label"]';
    this.toko_online_value = '[data-testid="detail-promotion__text__marketplace__value"]';
    this.tipe_promosi_label = '[data-testid="detail-promotion__text__promotion-type__label"]';
    this.tipe_promosi_value = '[data-testid="detail-promotion__text__promotion-type__value"]';
    this.status_promosi_label = '[data-testid="detail-promotion__text__promotion-status__label"]';
    this.status_promosi_value = '[data-testid="detail-promotion__text__promotion-status__value"]';
    // discount
    this.nama_diskon_label= '[data-testid="detail-promotion__text__voucher-name__label"]';
    this.nama_diskon_value= '[data-testid="detail-promotion__text__voucher-name__value"]';
    // discount and voucher calendar
    this.waktu_mulai_label= '[data-testid="detail-promotion__text__start-time__label"]';
    this.waktu_mulai_value= '[data-testid="detail-promotion__text__start-time__value"]';
    this.waktu_berakhir_label= '[data-testid="detail-promotion__text__end-time__label"]';
    this.waktu_berakhir_value= '[data-testid="detail-promotion__text__end-time__value"]';
    this.waktu_tampil_label= '[data-testid="detail-promotion__text__display-start-time__label"]';
    this.waktu_tampil_value= '[data-testid="detail-promotion__text__display-start-time__value"]';
    // voucher
    this.nama_voucher_label= '[data-testid="detail-promotion__text__voucher-name__label"]';
    this.nama_voucher_value= '[data-testid="detail-promotion__text__voucher-name__value"]';
    this.kode_voucher_label= '[data-testid="detail-promotion__text__voucher-code__label"]';
    this.kode_voucher_value= '[data-testid="detail-promotion__text__voucher-code__value"]';
    this.pengaturan_tampilan_voucher_label= '[data-testid="detail-promotion__text__voucher-display-settings__label"]';
    this.pengaturan_tampilan_voucher_value= '[data-testid="detail-promotion__text__voucher-display-settings__value"]';
    this.pengaturan_tampilan_voucher_value_shopee_live= '[data-testid="detail-promotion__text__voucher-display-settings-value-shopee-live"]';
    this.pengaturan_tampilan_voucher_value_shopee_feed= '[data-testid="detail-promotion__text__voucher-display-settings-value-shopee-feed"]';
    this.pengaturan_tampilan_voucher_tooltip_icon= '[data-testid="detail-promotion__text__voucher-display-settings__tooltip"]';
    this.pengaturan_tampilan_voucher_tooltip_text= '[data-testid="detail-promotion__text__voucher-display-settings__tooltip__message"]';
    this.pengaturan_tampilan_voucher_tooltip_icon_shopee_live= '[data-testid="detail-promotion__tooltip-icon__voucher-display-settings-tooltip-shopee-live"]';
    this.pengaturan_tampilan_voucher_tooltip_text_shopee_live= '[data-testid="detail-promotion__tooltip-text__voucher-display-settings-tooltip-shopee-live"]';
    this.pengaturan_tampilan_voucher_tooltip_icon_shopee_feed= '[data-testid="detail-promotion__tooltip-icon__voucher-display-settings-tooltip-shopee-feed"]';
    this.pengaturan_tampilan_voucher_tooltip_text_shopee_feed= '[data-testid="detail-promotion__tooltip-text__voucher-display-settings-tooltip-shopee-feed"]';
    // voucher - pengaturan reward
    this.tipe_voucher_label= '[data-testid="detail-promotion__text__voucher-type__label"]';
    this.tipe_voucher_value= '[data-testid="detail-promotion__text__voucher-type__value"]';
    this.tipe_reward_label= '[data-testid="detail-promotion__text__reward-type__label"]';
    this.tipe_reward_value= '[data-testid="detail-promotion__text__reward-type__value"]';
    this.presentase_discount_label= '[data-testid="detail-promotion__text__discount-percentage__label"]';
    this.presentase_discount_value= '[data-testid="detail-promotion__text__discount-percentage__value"]';
    this.nominal_discount_label= '[data-testid="detail-promotion__text__discount-nominal__label"]';
    this.nominal_discount_value= '[data-testid="detail-promotion__text__discount-nominal__value"]';
    this.presentase_cashback_label= '[data-testid="detail-promotion__text__cashback-percentage__label"]';
    this.presentase_cashback_value= '[data-testid="detail-promotion__text__cashback-percentage__value"]';
    this.maksimal_jumlah_discount_label= '[data-testid="detail-promotion__text__maximum-discount__label"]';
    this.maksimal_jumlah_discount_value= '[data-testid="detail-promotion__text__maximum-discount__value"]';
    this.minimal_pembelian_label= '[data-testid="detail-promotion__text__minimum-purchase__label"]';
    this.minimal_pembelian_value= '[data-testid="detail-promotion__text__minimum-purchase__value"]';
    this.kuota_maksimal_voucher_label= '[data-testid="detail-promotion__text__maximum-quota__label"]';
    this.kuota_maksimal_voucher_value= '[data-testid="detail-promotion__text__maximum-quota__value"]';
    // edit discount
    this.nama_diskon_field= '[data-testid="detail-promotion__field__discount-name"]';
    // edit discount and voucher calendar
    this.waktu_mulai_field= '[data-testid="detail-promotion__field__start-time"]';
    this.waktu_berakhir_field= '[data-testid="detail-promotion__field__end-time"]';
    this.waktu_tampil_field= '[data-testid="detail-promotion__field__display-time"]';
    // edit voucher rincian dasar
    this.nama_voucher_label= '[data-testid="detail-promotion__text__voucher-name__label"]';
    this.pengaturan_tampilan_voucher_dropdown = '[data-testid="detail-promotion__dropdown__voucher-display-settings"]';
    this.pengaturan_tampilan_voucher_umum_option = '[data-testid="detail-promotion__dropdown-list__general-display"]';
    this.pengaturan_tampilan_voucher_privat_option = '[data-testid="detail-promotion__dropdown-list__private-display"]';
    this.pengaturan_tampilan_voucher_channel_spesifik_option = '[data-testid="detail-promotion__dropdown-list__channel-display"]';
    this.pengaturan_tampilan_voucher_shopee_live_checkbox = '[data-testid="detail-promotion__checkbox__shopee-live"]';
    this.pengaturan_tampilan_voucher_shopee_feed_checkbox = '[data-testid="detail-promotion__checkbox__shopee-feed"]';
    // edit voucher - pengaturan reward
    this.tipe_reward_dropdown= '[data-testid="detail-promotion__dropdown__reward-type"]';
    this.tipe_reward_persentase_option = '[data-testid="detail-promotion__dropdown-list__percentage-reward-type"]';
    this.tipe_reward_jumlah_pasti_option= '[data-testid="detail-promotion__text__fix-amount-reward-type"]';
    this.presentase_discount_field= '[data-testid="detail-promotion__field__discount-percentage"]';
    this.nominal_discount_field= '[data-testid="detail-promotion__field__discount-nominal"]';
    this.maksimal_jumlah_discount_field= '[data-testid="detail-promotion__field__maximum-discount"]';
    this.minimal_pembelian_field= '[data-testid="detail-promotion__field__minimum-purchase"]';
    this.kuota_maksimal_voucher_field= '[data-testid="detail-promotion__field__maximum-quota"]';
    // popup terapkan perubahan
    this.popup_terapkan_perubahan_title_text = '[data-testid="save-changes-popup__text__title"]';
    this.popup_terapkan_perubahan_content_text = '[data-testid="save-changes-popup__text__content"]';
    this.popup_terapkan_perubahan_terapkan_button = '[data-testid="save-changes-popup__button__save-changes"]';
    this.popup_terapkan_perubahan_batalkan_button = '[data-testid="save-changes-popup__button__cancel"]';
    // popup batalkan perubahan
    this.popup_batalkan_perubahan_title_text = '[data-testid="cancel-changes-popup__text__title"]';
    this.popup_batalkan_perubahan_content_text = '[data-testid="cancel-changes-popup__text__content"]';
    this.popup_batalkan_perubahan_batalkan_perubahan_button = '[data-testid="cancel-changes-popup__button__cancel-changes"]';
    this.popup_batalkan_perubahan_batal_button = '[data-testid="cancel-changes-popup__button__cancel"]';
    // section ikhtisar (need confirm will be dynamic or not)
    this.ikhtisar_section_title =  '[data-testid="detail-promotion-ikhtisar__text__title"]';
    this.metric_card_ikhtisar_title = '[data-testid="detail-promotion-ikhtisar__text__title-metric"]';
    this.metric_card_ikhtisar_value = '[data-testid="detail-promotion-ikhtisar__text__value-metric"]';
    this.metric_card_ikhtisar_tooltip_icon = '[data-testid="detail-promotion-ikhtisar__icon__tooltip-metric"]';
    this.metric_card_ikhtisar_tooltip_content = '[data-testid="detail-promotion-ikhtisar__text__tooltip-metric"]';
    // need to make sure can edit the metric or not if its on detail promotion
    // this.metric_card_ikhtisar_action_button = '[data-testid="detail-promotion-ikhtisar__button__action-metric"]';
    // this.metric_card_ikhtisar_action_ubah_metrik = '[data-testid="detail-promotion-ikhtisar__button__change-metric"]';
    // this.metric_card_ikhtisar_action_hapus_metrik = '[data-testid="detail-promotion-ikhtisar__button__delete-metric"]';
    // section grafik
    this.grafik_section_title = '[data-testid="detail-promotion-graphic__text__title"]';
    this.grafik_section_subtitle = '[data-testid="detail-promotion-graphic__text__subtitle"]';
    this.grafik_metric_1_title = '[data-testid="detail-promotion-graphic__text__title-metric-1"]';
    this.grafik_metric_2_tille = '[data-testid="detail-promotion-graphic__text__title-metric-2"]';
    this.grafik_metric_1_line_chart = '[data-testid="detail-promotion-graphic__line-chart__metric-1"]';
    this.grafik_metric_2_line_chart = '[data-testid="detail-promotion-graphic__line-chart__metric-2"]';
    this.grafik_no_data_title = '[data-testid="detail-promotion-graphic__text__no-data-title"]';
    this.grafik_no_data_subtille = '[data-testid="detail-promotion-graphic__text__no-data-subtitle"]';
    // left y axis
    this.left_y_axis_title = '[data-testid="detail-promotion-graphic__text__left-y-axis-title]';
    this.left_y_axis_number_1 = '[data-testid="detail-promotion-graphic__text__left-y-axis-number-1';
    this.left_y_axis_number_2 = '[data-testid="detail-promotion-graphic__text__left-y-axis-number-2';
    this.left_y_axis_number_3 = '[data-testid="detail-promotion-graphic__text__left-y-axis-number-3';
    this.left_y_axis_number_4 = '[data-testid="detail-promotion-graphic__text__left-y-axis-number-4';
    this.left_y_axis_number_5 = '[data-testid="detail-promotion-graphic__text__left-y-axis-number-5';
    this.left_y_axis_number_6 = '[data-testid="detail-promotion-graphic__text__left-y-axis-number-6';
    // right y axis
    this.right_y_axis_title = '[data-testid="detail-promotion-graphic__text__right-y-axis-title"]';
    this.right_y_axis_number_1 = '[data-testid="detail-promotion-graphic__text__right-y-axis-number-1';
    this.right_y_axis_number_2 = '[data-testid="detail-promotion-graphic__text__right-y-axis-number-2';
    this.right_y_axis_number_3 = '[data-testid="detail-promotion-graphic__text__right-y-axis-number-3';
    this.right_y_axis_number_4 = '[data-testid="detail-promotion-graphic__text__right-y-axis-number-4';
    this.right_y_axis_number_5 = '[data-testid="detail-promotion-graphic__text__right-y-axis-number-5';
    this.right_y_axis_number_6 = '[data-testid="detail-promotion-graphic__text__right-y-axis-number-6';
    // x axis (need confirm will be dynamic or not)
    this.x_axis_number = '[data-testid="detail-promotion-graphic__text__x-axis-number';
    // tooltip apex date (need confirm will be dynamic or not)
    this.apex_tooltip_date_value = '[data-testid="detail-promotion-graphic__text__apex_tooltip_date_value';
    // tooltip apex metric 1 (need confirm will be dynamic or not)
    this.apex_tooltip_metric1_value = '[data-testid="detail-promotion-graphic__text__apex-tooltip-metric1-value';
    // tooltip apex metric 2 (need confirm will be dynamic or not)
    this.apex_tooltip_metric2_value = '[data-testid="detail-promotion-graphic__text__apex-tooltip-metric2-value';
}

// --- View Detail Promotion --- //
async verifyDetailPromotionPageFromLihatDetail() {
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.detail_promotion_title)).toContainText("Detail Promosi");
    await expect(this.page.locator(this.tab_laporan+">> nth=0")).toContainText("Laporan");
    await expect(this.page.locator(this.tab_produk_dalam_promosi+">> nth=1")).toContainText("Produk Dalam Promosi");
    await expect(this.page.locator(this.section_rincian_dasar_title)).toContainText("Rincian Dasar");
    // await expect(this.page.locator(this.this.edit_btn)).toBeVisible(); #deprioritized after mvp released
}

async verifyDetailPromotionPageFromEditAction() {
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.detail_promotion_title)).toContainText("Detail Promosi");
    await expect(this.page.locator(this.tab_laporan+">> nth=0")).toContainText("Laporan");
    await expect(this.page.locator(this.tab_produk_dalam_promosi+">> nth=1")).toContainText("Produk Dalam Promosi");
    await expect(this.page.locator(this.section_rincian_dasar_title)).toContainText("Rincian Dasar");
    await expect(this.page.locator(this.reset_btn)).toBeVisible();
    await expect(this.page.locator(this.simpan_btn)).toBeVisible();
}

async viewDetailPromotionDiscount(promotion_data) {
    // verify detail promotion page
    await this.verifyDetailPromotionPageFromLihatDetail();
    // verify detail discount
    await expect(this.page.locator(this.toko_online_label)).toContainText("Toko Online");
    await expect(this.page.locator(this.toko_online_value)).toContainText(await promotion_data.marketplace_name);
    await expect(this.page.locator(this.tipe_promosi_label)).toContainText("Tipe Promosi");
    await expect(this.page.locator(this.tipe_promosi_value)).toContainText("Diskon");
    await expect(this.page.locator(this.status_promosi_label)).toContainText("Status Promosi");
    await expect(this.page.locator(this.status_promosi_value)).toContainText(await promotion_data.promotion_status);
    await expect(this.page.locator(this.nama_diskon_label)).toContainText("Nama Diskon");
    await expect(this.page.locator(this.nama_diskon_value)).toContainText(await promotion_data.promotion_name);
    await expect(this.page.locator(this.waktu_mulai_label)).toContainText("Waktu Mulai");
    //await expect(this.page.locator(this.waktu_mulai_value)).toContainText(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_label)).toContainText("Waktu Berakhir");
    //await expect(this.page.locator(this.waktu_berakhir_value)).toContainText(await promotion_data.promotion_end_time);
}

async newViewDetailPromotionVoucherBasicInfo(promotion_data) {
    // Rincian Dasar - row 1 (Toko Online, Tipe Promosi, Status Promosi)
    await expect(this.page.locator(this.toko_online_label)).toContainText("Toko Online");
    await expect(this.page.locator(this.toko_online_value)).toContainText(await promotion_data.marketplace_name);
    await expect(this.page.locator(this.tipe_promosi_label)).toContainText("Tipe Promosi");
    await expect(this.page.locator(this.tipe_promosi_value)).toContainText(await promotion_data.promotion_type);
    await expect(this.page.locator(this.status_promosi_label)).toContainText("Status Promosi");
    await expect(this.page.locator(this.status_promosi_value)).toContainText(await promotion_data.promotion_status);
    // Rincian Dasar - row 2 (Nama Voucher, Kode Voucher, Pengaturan Tampilan)
    await expect(this.page.locator(this.nama_voucher_label)).toContainText("Nama Voucher");
    await expect(this.page.locator(this.nama_voucher_value)).toContainText(await promotion_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_label)).toContainText("Kode Voucher");
    await expect(this.page.locator(this.kode_voucher_value)).toContainText(await promotion_data.voucher_code);
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_label)).toContainText("Pengaturan Tampilan Voucher");
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_value)).toContainText(await promotion_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-1365
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_value)).toContainText(await promotion_data.displayVoucherSetting);
    await this.checkTooltip(await promotion_data.displayVoucherSetting);
    // Rincian Dasar - row 3 (Waktu Mulai, Waktu Berakhir, Waktu Tampil)
    await expect(this.page.locator(this.waktu_mulai_label)).toContainText("Waktu Mulai");
    await expect(this.page.locator(this.waktu_mulai_value)).toContainText(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_label)).toContainText("Waktu Berakhir");
    await expect(this.page.locator(this.waktu_berakhir_value)).toContainText(await promotion_data.promotion_end_time);
}

async newViewDetailVoucherDiscountPercentage(promotion_data){
    // verify detail promotion page
    await this.verifyDetailPromotionPageFromLihatDetail();
    // verify detail promotion voucher (Voucher Toko | Voucher Produk)
    await this.newViewDetailPromotionVoucherBasicInfo(await promotion_data);
    // Pengaturan Reward - row 1 (Tipe Diskon, Tipe Reward, Presentase Diskon)
    await expect(this.page.locator(this.tipe_voucher_label)).toContainText("Tipe Voucher");
    await expect(this.page.locator(this.tipe_voucher_value)).toContainText(await promotion_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_label)).toContainText("Tipe Reward");
    await expect(this.page.locator(this.tipe_reward_value)).toContainText(await promotion_data.reward_type);
    await expect(this.page.locator(this.presentase_discount_label)).toContainText("Persentase Diskon");
    await expect(this.page.locator(this.presentase_discount_value)).toContainText(await promotion_data.discount_amount + '%');
    // Pengaturan Reward - row 2 (Maksimal Jumlah Diskon, Minimum Pembelian, Kuota Maksimal Voucher)
    await expect(this.page.locator(this.maksimal_jumlah_discount_label)).toContainText("Maksimal Jumlah Diskon");
    await expect(this.page.locator(this.maksimal_jumlah_discount_value)).toContainText(await promotion_data.maximum_discount_price);
    await expect(this.page.locator(this.minimal_pembelian_label)).toContainText("Minimum Pembelian");
    await expect(this.page.locator(this.minimal_pembelian_value)).toContainText(await promotion_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_voucher_label)).toContainText("Kuota Maksimal Voucher");
    await expect(this.page.locator(this.kuota_maksimal_voucher_value)).toContainText(await promotion_data.usage_quantity);
    // Rincian Dasar - row 3 (Waktu Mulai, Waktu Berakhir, Waktu Tampil)
    await expect(this.page.locator(this.waktu_mulai_label)).toContainText("Waktu Mulai");
    await expect(this.page.locator(this.waktu_mulai_value)).toContainText(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_label)).toContainText("Waktu Berakhir");
    await expect(this.page.locator(this.waktu_berakhir_value)).toContainText(await promotion_data.promotion_end_time);
    await expect(this.page.locator(this.waktu_tampil_label)).not.toBeVisible();
    await expect(this.page.locator(this.waktu_tampil_value)).not.toBeVisible();
}

async viewDetailPromotionVoucherBasicInfo(promotion_data) {
    // Rincian Dasar - row 1 (Toko Online, Tipe Promosi, Status Promosi)
    await expect(this.page.locator(this.toko_online_label)).toContainText("Toko Online");
    await expect(this.page.locator(this.toko_online_value)).toContainText(await promotion_data.marketplace_name);
    await expect(this.page.locator(this.tipe_promosi_label)).toContainText("Tipe Promosi");
    await expect(this.page.locator(this.tipe_promosi_value)).toContainText(await promotion_data.promotion_type);
    await expect(this.page.locator(this.status_promosi_label)).toContainText("Status Promosi");
    await expect(this.page.locator(this.status_promosi_value)).toContainText(await promotion_data.promotion_status);
    // Rincian Dasar - row 2 (Nama Voucher, Kode Voucher, Pengaturan Tampilan)
    await expect(this.page.locator(this.nama_voucher_label)).toContainText("Nama Voucher");
    await expect(this.page.locator(this.nama_voucher_value)).toContainText(await promotion_data.promotion_name);
    await expect(this.page.locator(this.kode_voucher_label)).toContainText("Kode Voucher");
    // await expect(this.page.locator(this.kode_voucher_value)).toContainText(await promotion_data.voucher_code); // Bug https://hypefast-it.atlassian.net/browse/SAAS-3960
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_label)).toContainText("Pengaturan Tampilan Voucher");
    // await expect(this.page.locator(this.pengaturan_tampilan_voucher_value)).toContainText(await promotion_data.displayVoucherSetting); #https://hypefast-it.atlassian.net/browse/SAAS-1365
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_value)).toContainText(await promotion_data.displayVoucherSetting);
    await this.checkTooltip(await promotion_data.displayVoucherSetting);
    // Rincian Dasar - row 3 (Waktu Mulai, Waktu Berakhir, Waktu Tampil)
    await expect(this.page.locator(this.waktu_mulai_label)).toContainText("Waktu Mulai");
    await expect(this.page.locator(this.waktu_mulai_value)).toContainText(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_label)).toContainText("Waktu Berakhir");
    await expect(this.page.locator(this.waktu_berakhir_value)).toContainText(await promotion_data.promotion_end_time);
}

async viewDetailVoucherDiscountPercentage(promotion_data){
    // verify detail promotion page
    await this.verifyDetailPromotionPageFromLihatDetail();
    // verify detail promotion voucher (Voucher Toko | Voucher Produk)
    await this.viewDetailPromotionVoucherBasicInfo(await promotion_data);
    // Pengaturan Reward - row 1 (Tipe Diskon, Tipe Reward, Presentase Diskon)
    await expect(this.page.locator(this.tipe_voucher_label)).toContainText("Tipe Voucher");
    await expect(this.page.locator(this.tipe_voucher_value)).toContainText(await promotion_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_label)).toContainText("Tipe Reward");
    await expect(this.page.locator(this.tipe_reward_value)).toContainText(await promotion_data.reward_type);
    await expect(this.page.locator(this.presentase_discount_label)).toContainText("Persentase Diskon");
    await expect(this.page.locator(this.presentase_discount_value)).toContainText(await promotion_data.discount_amount + '%');
    // Pengaturan Reward - row 2 (Maksimal Jumlah Diskon, Minimum Pembelian, Kuota Maksimal Voucher)
    await expect(this.page.locator(this.maksimal_jumlah_discount_label)).toContainText("Maksimal Jumlah Diskon");
    await expect(this.page.locator(this.maksimal_jumlah_discount_value)).toContainText(await promotion_data.maximum_discount_price);
    await expect(this.page.locator(this.minimal_pembelian_label)).toContainText("Minimum Pembelian");
    await expect(this.page.locator(this.minimal_pembelian_value)).toContainText(await promotion_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_voucher_label)).toContainText("Kuota Maksimal Voucher");
    await expect(this.page.locator(this.kuota_maksimal_voucher_value)).toContainText(await promotion_data.usage_quantity);
    // Rincian Dasar - row 3 (Waktu Mulai, Waktu Berakhir, Waktu Tampil)
    await expect(this.page.locator(this.waktu_mulai_label)).toContainText("Waktu Mulai");
    await expect(this.page.locator(this.waktu_mulai_value)).toContainText(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_label)).toContainText("Waktu Berakhir");
    await expect(this.page.locator(this.waktu_berakhir_value)).toContainText(await promotion_data.promotion_end_time);
    await expect(this.page.locator(this.waktu_tampil_label)).not.toBeVisible();
    await expect(this.page.locator(this.waktu_tampil_value)).not.toBeVisible();
}

async viewDetailPromotionVoucherDiscountFixAmount(promotion_data){
    // verify detail promotion page
    await this.verifyDetailPromotionPageFromLihatDetail();
    // verify detail promotion voucher (Voucher Toko | Voucher Produk)
    await this.viewDetailPromotionVoucherBasicInfo(await promotion_data);
    // Pengaturan Reward - row 1 (Tipe Diskon, Tipe Reward, Presentase Diskon)
    await expect(this.page.locator(this.tipe_voucher_label)).toContainText("Tipe Voucher");
    await expect(this.page.locator(this.tipe_voucher_value)).toContainText(await promotion_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_label)).toContainText("Tipe Reward");
    // await expect(this.page.locator(this.tipe_reward_value)).toContainText(await promotion_data.reward_type); #https://hypefast-it.atlassian.net/browse/SAAS-997
    await expect(this.page.locator(this.nominal_discount_label)).toContainText("Nominal Reward");
    await expect(this.page.locator(this.nominal_discount_value)).toContainText(await promotion_data.nominal_reward);
    // Pengaturan Reward - row 2 (Minimum Pembelian, Kuota Maksimal Voucher)
    await expect(this.page.locator(this.minimal_pembelian_label)).toContainText("Minimum Pembelian");
    await expect(this.page.locator(this.minimal_pembelian_value)).toContainText(await promotion_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_voucher_label)).toContainText("Kuota Maksimal Voucher");
    await expect(this.page.locator(this.kuota_maksimal_voucher_value)).toContainText(await promotion_data.usage_quantity);
    // Rincian Dasar - row 3 (Waktu Mulai, Waktu Berakhir, Waktu Tampil)
    await expect(this.page.locator(this.waktu_mulai_label)).toContainText("Waktu Mulai");
    await expect(this.page.locator(this.waktu_mulai_value)).toContainText(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_label)).toContainText("Waktu Berakhir");
    await expect(this.page.locator(this.waktu_berakhir_value)).toContainText(await promotion_data.promotion_end_time);
    await expect(this.page.locator(this.waktu_tampil_label)).not.toBeVisible();
    await expect(this.page.locator(this.waktu_tampil_value)).not.toBeVisible();
}

async viewDetailPromotionVoucherCashback(promotion_data){
    // verify detail promotion page
    await this.verifyDetailPromotionPageFromLihatDetail();
    // verify detail promotion voucher (Voucher Toko | Voucher Produk)
    await this.viewDetailPromotionVoucherBasicInfo(await promotion_data);
    // Pengaturan Reward - row 1 (Nama Voucher, Kode Voucher, Pengaturan Tampilan)
    await expect(this.page.locator(this.tipe_voucher_label)).toContainText("Tipe Voucher");
    await expect(this.page.locator(this.tipe_voucher_value)).toContainText(await promotion_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_label)).toContainText("Tipe Reward");
    await expect(this.page.locator(this.tipe_reward_value)).toContainText(await promotion_data.reward_type);
    await expect(this.page.locator(this.presentase_cashback_label)).toContainText("Cashback Koin");
    await expect(this.page.locator(this.presentase_cashback_value)).toContainText(await promotion_data.discount_amount + '%');
    // Pengaturan Reward - row 2 (Waktu Mulai, Waktu Berakhir, Waktu Tampil)
    await expect(this.page.locator(this.maksimal_jumlah_discount_label)).toContainText("Maksimal Jumlah Diskon");
    await expect(this.page.locator(this.maksimal_jumlah_discount_value)).toContainText(await promotion_data.maximum_discount_price);
    await expect(this.page.locator(this.minimal_pembelian_label)).toContainText("Minimum Pembelian");
    await expect(this.page.locator(this.minimal_pembelian_value)).toContainText(await promotion_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_voucher_label)).toContainText("Kuota Maksimal Voucher");
    await expect(this.page.locator(this.kuota_maksimal_voucher_value)).toContainText(await promotion_data.usage_quantity);
    // Rincian Dasar - row 3 (Waktu Mulai, Waktu Berakhir, Waktu Tampil)
    await expect(this.page.locator(this.waktu_mulai_label)).toContainText("Waktu Mulai");
    await expect(this.page.locator(this.waktu_mulai_value)).toContainText(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_label)).toContainText("Waktu Berakhir");
    await expect(this.page.locator(this.waktu_berakhir_value)).toContainText(await promotion_data.promotion_end_time);
    await expect(this.page.locator(this.waktu_tampil_label)).not.toBeVisible();
    await expect(this.page.locator(this.waktu_tampil_value)).not.toBeVisible();
}

async viewDetailPromotionVoucherWithDisplayVoucherEarly(promotion_data){
    // verify detail promotion page
    await this.verifyDetailPromotionPageFromLihatDetail();
    // verify detail promotion voucher (Voucher Toko | Voucher Produk)
    await this.viewDetailPromotionVoucherBasicInfo(await promotion_data);
    // Pengaturan Reward - row 1 (Tipe Diskon, Tipe Reward, Presentase Diskon)
    await expect(this.page.locator(this.tipe_voucher_label)).toContainText("Tipe Voucher");
    await expect(this.page.locator(this.tipe_voucher_value)).toContainText(await promotion_data.voucher_type);
    await expect(this.page.locator(this.tipe_reward_label)).toContainText("Tipe Reward");
    // await expect(this.page.locator(this.tipe_reward_value)).toContainText(await promotion_data.reward_type); #https://hypefast-it.atlassian.net/browse/SAAS-997
    await expect(this.page.locator(this.nominal_discount_label)).toContainText("Nominal Reward");
    await expect(this.page.locator(this.nominal_discount_value)).toContainText(await promotion_data.nominal_reward);
    // Pengaturan Reward - row 2 (Minimum Pembelian, Kuota Maksimal Voucher)
    await expect(this.page.locator(this.minimal_pembelian_label)).toContainText("Minimum Pembelian");
    await expect(this.page.locator(this.minimal_pembelian_value)).toContainText(await promotion_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_voucher_label)).toContainText("Kuota Maksimal Voucher");
    await expect(this.page.locator(this.kuota_maksimal_voucher_value)).toContainText(await promotion_data.usage_quantity);
    // Rincian Dasar - row 3 (Waktu Mulai, Waktu Berakhir, Waktu Tampil)
    await expect(this.page.locator(this.waktu_mulai_label)).toContainText("Waktu Mulai");
    await expect(this.page.locator(this.waktu_mulai_value)).toContainText(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_label)).toContainText("Waktu Berakhir");
    // await expect(this.page.locator(this.waktu_berakhir_value)).toContainText(await promotion_data.promotion_end_time);
    await expect(this.page.locator(this.waktu_tampil_label)).toContainText("Waktu Tampil Voucher");
    await expect(this.page.locator(this.waktu_tampil_value)).toContainText(await promotion_data.promotion_display_voucher_early);
}

async checkTooltip(displayVoucherSetting){
    let tooltip_umum = "Voucher ditampilkan untuk semua pengunjung tokomu."
    let tooltip_private = "Voucher tidak ditampilkan di toko, hanya dibagikan melalui kode voucher."
    switch (displayVoucherSetting) {
        case 'Umum':
            await this.page.click(this.pengaturan_tampilan_voucher_tooltip_icon);
            await expect(this.page.locator(this.pengaturan_tampilan_voucher_tooltip_text)).toContainText(tooltip_umum);
            break;
        case 'Privat':
            await this.page.click(this.pengaturan_tampilan_voucher_tooltip_icon);
            // await expect(this.page.locator(this.pengaturan_tampilan_voucher_tooltip_text)).toContainText(tooltip_private); https://hypefast-it.atlassian.net/browse/SAAS-1127
            break;
        case 'Channel Spesifik':
            await this.checkShopeeChannel();
    }
}

async checkShopeeChannel(){
    //confirm object
    channel = await promotion_data.shopee_channel
    if (channel.length == 2){
        await expect(this.page.locator(this.this.pengaturan_tampilan_voucher_tooltip_text_shopee_live)).toContainText('Shopee Live');
        await expect(this.page.locator(this.this.pengaturan_tampilan_voucher_tooltip_text_shopee_feed)).toContainText('Shopee Feed');
        await this.checkTooltipShopeeLiveAndFeed();
    } else if (channel == 'Shopee Live'){
        await expect(this.page.locator(this.this.pengaturan_tampilan_voucher_tooltip_text_shopee_live)).toContainText('Shopee Live');
        await expect(this.page.locator(this.this.pengaturan_tampilan_voucher_tooltip_text_shopee_feed)).not.toBeVisible();
        await this.checkTooltipShopeeLive();
    } else if (channel == 'Shopee Feed'){
        await expect(this.page.locator(this.this.pengaturan_tampilan_voucher_tooltip_text_shopee_live)).not.toBeVisible();
        await expect(this.page.locator(this.this.pengaturan_tampilan_voucher_tooltip_text_shopee_feed)).toContainText('Shopee Feed');
        await this.checkTooltipShopeeFeed();
    }
}

async checkTooltipShopeeLiveAndFeed(){
    let tooltip_shopee_live = "Kamu dapat menampilkan voucher ini ketika streaming di Shopee Live"
    let tooltip_shopee_feed = "Kamu dapat memilih untuk menampilkan voucher saat meng-upload video."
    await this.page.click(this.pengaturan_tampilan_voucher_tooltip_icon_shopee_live);
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_tooltip_text_shopee_live)).toContainText(tooltip_shopee_live);
    await this.page.click(this.pengaturan_tampilan_voucher_tooltip_icon_shopee_feed);
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_tooltip_text_shopee_feed)).toContainText(tooltip_shopee_feed);
}

async checkTooltipShopeeLive(){
    let tooltip_shopee_live = "Kamu dapat menampilkan voucher ini ketika streaming di Shopee Live"
    await this.page.click(this.pengaturan_tampilan_voucher_tooltip_icon_shopee_live);
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_tooltip_text_shopee_live)).toContainText(tooltip_shopee_live);
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_value_shopee_feed)).not.toBeVisible();
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_tooltip_icon_shopee_feed)).not.toBeVisible();
}

async checkTooltipShopeeFeed(){
    let tooltip_shopee_feed = "Kamu dapat memilih untuk menampilkan voucher saat meng-upload video."
    await this.page.click(this.pengaturan_tampilan_voucher_tooltip_icon_shopee_feed);
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_tooltip_text_shopee_feed)).toContainText(tooltip_shopee_feed);
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_value_shopee_live)).not.toBeVisible();
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_tooltip_icon_shopee_live)).not.toBeVisible();
}

// --- Ikhtisar And Grapic -- //
async validateNoIkhtisarData(){
    // ikhtisar
    await expect(this.page.locator(this.ikhtisar_section_title)).toHaveText('Ikhtisar');
    // metric card 1
    await expect(this.page.locator(this.metric_card_ikhtisar_title).nth(0)).toHaveText('Pengeluaran Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value).nth(0)).toHaveText('IDR -');
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon).nth(0)).toBeVisible();
    await this.page.hover(this.metric_card_ikhtisar_tooltip_icon + ">> nth=0");
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content).nth(0)).toHaveText('Total diskon atau cashback dari seluruh pesanan.');
    // metric card 2
    await expect(this.page.locator(this.metric_card_ikhtisar_title).nth(1)).toHaveText('Penghasilan Dari Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value).nth(1)).toHaveText('IDR -');
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon).nth(1)).toBeVisible();
    await this.page.hover(this.metric_card_ikhtisar_tooltip_icon + ">> nth=1");
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content).nth(1)).toHaveText('Total pesanan yang menggunakan promosi, diluar biaya pengiriman.');
    // metric card 3
    await expect(this.page.locator(this.metric_card_ikhtisar_title).nth(2)).toHaveText('Jumlah Pembeli Dari Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value).nth(2)).toHaveText('-');
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon).nth(2)).toBeVisible();
    await this.page.hover(this.metric_card_ikhtisar_tooltip_icon + ">> nth=2");
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content).nth(2)).toHaveText('Total pembeli yang melakukan pembelian dengan promosi');
    // metric card 4
    await expect(this.page.locator(this.metric_card_ikhtisar_title).nth(3)).toHaveText('Jumlah Pesanan Dari Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value).nth(3)).toHaveText('-');
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon).nth(3)).toBeVisible();
    await this.page.hover(this.metric_card_ikhtisar_tooltip_icon + ">> nth=3");
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content).nth(3)).toHaveText('Total pemesanan dari pembelian yang menggunakan promosi.');
    // metric card 5
    await expect(this.page.locator(this.metric_card_ikhtisar_title).nth(4)).toHaveText('Jumlah Pesanan Total');
    await expect(this.page.locator(this.metric_card_ikhtisar_value).nth(4)).toHaveText('-');
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon).nth(4)).toBeVisible();
    await this.page.hover(this.metric_card_ikhtisar_tooltip_icon + ">> nth=4");
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content).nth(4)).toHaveText('Total dari seluruh pesanan, dengan dan tanpa promosi.');
    // metric card 6
    await expect(this.page.locator(this.metric_card_ikhtisar_title).nth(5)).toHaveText('Penghasilan Total');
    await expect(this.page.locator(this.metric_card_ikhtisar_value).nth(5)).toHaveText('IDR -');
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon).nth(5)).toBeVisible();
    await this.page.hover(this.metric_card_ikhtisar_tooltip_icon + ">> nth=5");
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content).nth(5)).toHaveText('Total dari seluruh penghasilan, dengan dan tanpa promosi.');
}

async validateNoGraphicData(){
    // grafik
    await expect(this.page.locator(this.grafik_section_title)).toHaveText('Grafik Laporan');
    await expect(this.page.locator(this.grafik_section_subtitle)).toHaveText('Kamu dapat memilih maks. 2 metrik untuk ditampilkan dan dibandingkan di grafik berikut.');
    // active metric
    await expect(this.page.locator(this.grafik_metric_1_title)).toHaveText('Pengeluaran Promosi');
    await expect(this.page.locator(this.grafik_metric_2_title)).toHaveText('Penghasilan Dari Promosi');
    // left y axis
    await expect(this.page.locator(this.left_y_axis_title)).toHaveText('Pengeluaran Promosi (IDR)');
    await expect(this.page.locator(this.left_y_axis_number_6)).toBeVisible();
    await expect(this.page.locator(this.left_y_axis_number_5)).toBeVisible();
    await expect(this.page.locator(this.left_y_axis_number_4)).toBeVisible();
    await expect(this.page.locator(this.left_y_axis_number_3)).toBeVisible();
    await expect(this.page.locator(this.left_y_axis_number_2)).toBeVisible();
    await expect(this.page.locator(this.left_y_axis_number_1)).toBeVisible();
    // right y axis
    await expect(this.page.locator(this.right_y_axis_title)).toHaveText('Penghasilan Dari Promosi (IDR)');
    // will fill the value later after discussion
    await expect(this.page.locator(this.right_y_axis_number_6)).toBeVisible();
    await expect(this.page.locator(this.right_y_axis_number_5)).toBeVisible();
    await expect(this.page.locator(this.right_y_axis_number_4)).toBeVisible();
    await expect(this.page.locator(this.right_y_axis_number_3)).toBeVisible();
    await expect(this.page.locator(this.right_y_axis_number_2)).toBeVisible();
    await expect(this.page.locator(this.right_y_axis_number_1)).toBeVisible();
    // x axis
    await expect(this.page.locator(this.x_axis_number)).toBeVisible();
    // validate no data
    await expect(this.page.locator(this.grafik_metric_1_line_chart)).not.toBeVisible();
    await expect(this.page.locator(this.grafik_metric_2_line_chart)).not.toBeVisible();
    await expect(this.page.locator(this.grafik_no_data_title)).toHaveText('Tidak ada data');
    await expect(this.page.locator(this.grafik_no_data_subtitle)).toHaveText('Buat dan jalankan promosi baru untuk menampilkan data.');
}

async validateZeroIkhtisarData(){
    // ikhtisar
    await expect(this.page.locator(this.ikhtisar_section_title)).toHaveText('Ikhtisar');
    // metric card 1
    await expect(this.page.locator(this.metric_card_ikhtisar_title).nth(0)).toHaveText('Pengeluaran Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value).nth(0)).toHaveText('IDR 0');
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon).nth(0)).toBeVisible();
    await this.page.hover(this.metric_card_ikhtisar_tooltip_icon + ">> nth=0");
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content).nth(0)).toHaveText('Total diskon atau cashback dari seluruh pesanan.');
    // metric card 2
    await expect(this.page.locator(this.metric_card_ikhtisar_title).nth(1)).toHaveText('Penghasilan Dari Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value).nth(1)).toHaveText('IDR 0');
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon).nth(1)).toBeVisible();
    await this.page.hover(this.metric_card_ikhtisar_tooltip_icon + ">> nth=1");
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content).nth(1)).toHaveText('Total pesanan yang menggunakan promosi, diluar biaya pengiriman.');
    // metric card 3
    await expect(this.page.locator(this.metric_card_ikhtisar_title).nth(2)).toHaveText('Jumlah Pembeli Dari Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value).nth(2)).toHaveText('0');
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon).nth(2)).toBeVisible();
    await this.page.hover(this.metric_card_ikhtisar_tooltip_icon + ">> nth=2");
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content).nth(2)).toHaveText('Total pembeli yang melakukan pembelian dengan promosi');
    // metric card 4
    await expect(this.page.locator(this.metric_card_ikhtisar_title).nth(3)).toHaveText('Jumlah Pesanan Dari Promosi');
    await expect(this.page.locator(this.metric_card_ikhtisar_value).nth(3)).toHaveText('0');
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon).nth(3)).toBeVisible();
    await this.page.hover(this.metric_card_ikhtisar_tooltip_icon + ">> nth=3");
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content).nth(3)).toHaveText('Total pemesanan dari pembelian yang menggunakan promosi.');
    // metric card 5
    await expect(this.page.locator(this.metric_card_ikhtisar_title).nth(4)).toHaveText('Jumlah Pesanan Total');
    await expect(this.page.locator(this.metric_card_ikhtisar_value).nth(4)).toHaveText('0');
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon).nth(4)).toBeVisible();
    await this.page.hover(this.metric_card_ikhtisar_tooltip_icon + ">> nth=4");
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content).nth(4)).toHaveText('Total dari seluruh pesanan, dengan dan tanpa promosi.');
    // metric card 6
    await expect(this.page.locator(this.metric_card_ikhtisar_title).nth(5)).toHaveText('Penghasilan Total');
    await expect(this.page.locator(this.metric_card_ikhtisar_value).nth(5)).toHaveText('IDR 0');
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_icon).nth(5)).toBeVisible();
    await this.page.hover(this.metric_card_ikhtisar_tooltip_icon + ">> nth=5");
    await expect(this.page.locator(this.metric_card_ikhtisar_tooltip_content).nth(5)).toHaveText('Total dari seluruh penghasilan, dengan dan tanpa promosi.');
}

async validateZeroGraphicData(){
    // grafik
    await expect(this.page.locator(this.grafik_section_title)).toHaveText('Grafik Laporan');
    await expect(this.page.locator(this.grafik_section_subtitle)).toHaveText('Kamu dapat memilih maks. 2 metrik untuk ditampilkan dan dibandingkan di grafik berikut.');
    // active metric
    await expect(this.page.locator(this.grafik_metric_1_title)).toHaveText('Pengeluaran Promosi');
    await expect(this.page.locator(this.grafik_metric_2_title)).toHaveText('Penghasilan Dari Promosi');
    // left y axis
    await expect(this.page.locator(this.left_y_axis_title)).toHaveText('Pengeluaran Promosi (IDR)');
    await expect(this.page.locator(this.left_y_axis_number_6)).toBeVisible();
    await expect(this.page.locator(this.left_y_axis_number_5)).toBeVisible();
    await expect(this.page.locator(this.left_y_axis_number_4)).toBeVisible();
    await expect(this.page.locator(this.left_y_axis_number_3)).toBeVisible();
    await expect(this.page.locator(this.left_y_axis_number_2)).toBeVisible();
    await expect(this.page.locator(this.left_y_axis_number_1)).toBeVisible();
    // right y axis
    await expect(this.page.locator(this.right_y_axis_title)).toHaveText('Penghasilan Dari Promosi (IDR)');
    // will fill the value later after discussion
    await expect(this.page.locator(this.right_y_axis_number_6)).toBeVisible();
    await expect(this.page.locator(this.right_y_axis_number_5)).toBeVisible();
    await expect(this.page.locator(this.right_y_axis_number_4)).toBeVisible();
    await expect(this.page.locator(this.right_y_axis_number_3)).toBeVisible();
    await expect(this.page.locator(this.right_y_axis_number_2)).toBeVisible();
    await expect(this.page.locator(this.right_y_axis_number_1)).toBeVisible();
    // x axis
    await expect(this.page.locator(this.x_axis_number)).toBeVisible();
    await this.page.hover(this.x_axis_number + ">> nth=0");
    await expect(this.page.locator(this.apex_tooltip_date_value)).toBeVisible();
    await expect(this.page.locator(this.apex_tooltip_metric1_value)).toHaveText('Pengeluaran Promosi: IDR 0');
    await expect(this.page.locator(this.apex_tooltip_metric2_value)).toHaveText('Penghasilan Dari Promosi: IDR 0');
    // validate no data
    await expect(this.page.locator(this.grafik_metric_1_line_chart)).toBeVisible();
    await expect(this.page.locator(this.grafik_metric_2_line_chart)).toBeVisible();
    await expect(this.page.locator(this.grafik_no_data_title)).not.toBeVisible();
    await expect(this.page.locator(this.grafik_no_data_subtitle)).not.toBeVisible();
}

async validateSpecifikIkhtisarData(...metrics_data){
    // ikhtisar
    await expect(this.page.locator(this.ikhtisar_section_title)).toHaveText('Ikhtisar');
    metrics = countIkhtisarCard();
    // metrics card
    for (var i = 0; i < metrics_data.length(); i++) {
        let index = metrics.indexOf(metrics_data[i].metric_name);
        await expect(this.page.locator(this.metric_card_ikhtisar_title).nth(index)).toHaveText(metrics_data[i].metric_name);
        await expect(this.page.locator(this.metric_card_ikhtisar_value).nth(index)).toHaveText(metrics_data[i].metric_value);
    }
}

async validateSpecifikGraphicData(metric1,metric2){
    // grafik
    await expect(this.page.locator(this.grafik_section_title)).toHaveText('Grafik Laporan');
    await expect(this.page.locator(this.grafik_section_subtitle)).toHaveText('Kamu dapat memilih maks. 2 metrik untuk ditampilkan dan dibandingkan di grafik berikut.');
    // active metric
    await expect(this.page.locator(this.grafik_metric_1_title)).toHaveText(metric1);
    await expect(this.page.locator(this.grafik_metric_2_title)).toHaveText(metric2);
    // left y axis
    await expect(this.page.locator(this.left_y_axis_title)).toContainText(metric1);
    await expect(this.page.locator(this.left_y_axis_number_6)).toBeVisible();
    await expect(this.page.locator(this.left_y_axis_number_5)).toBeVisible();
    await expect(this.page.locator(this.left_y_axis_number_4)).toBeVisible();
    await expect(this.page.locator(this.left_y_axis_number_3)).toBeVisible();
    await expect(this.page.locator(this.left_y_axis_number_2)).toBeVisible();
    await expect(this.page.locator(this.left_y_axis_number_1)).toBeVisible();
    // right y axis
    await expect(this.page.locator(this.right_y_axis_title)).toContainText(metric2);
    // will fill the value later after discussion
    await expect(this.page.locator(this.right_y_axis_number_6)).toBeVisible();
    await expect(this.page.locator(this.right_y_axis_number_5)).toBeVisible();
    await expect(this.page.locator(this.right_y_axis_number_4)).toBeVisible();
    await expect(this.page.locator(this.right_y_axis_number_3)).toBeVisible();
    await expect(this.page.locator(this.right_y_axis_number_2)).toBeVisible();
    await expect(this.page.locator(this.right_y_axis_number_1)).toBeVisible();
    // x axis
    let x_axis = countXmetricNumber();
    for (var i = 0; i < x_axis.length(); i++) {
        await expect(this.page.locator(this.x_axis_number).nth(i)).toBeVisible();
        await this.page.hover(this.x_axis_number + ">> nth="+i);
        await expect(this.page.locator(this.apex_tooltip_date_value)).toHaveText(x_axis[i]);
        await expect(this.page.locator(this.apex_tooltip_metric1_value)).not.toHaveText('Pengeluaran Promosi: -');
        await expect(this.page.locator(this.apex_tooltip_metric2_value)).not.toHaveText('Penghasilan Dari Promosi: -');
    }
}

async countXmetricNumber(){
    let datetime = [];
    let x_axis = await this.page.locator(this.x_axis_number).count();
    for (var i = 0; i < x_axis; i++) {
        // will fill the value later after discussion
        let axis_number = this.page.textContent(this.x_axis_number + ">> nth="+i);
        numbers.push(axis_number);
    }
    return datetime
}

async countIkhtisarCard(){
    let metrics = [];
    let counter = await this.page.locator(this.metric_card_ikhtisar_title).count();
    for (var i = 0; i < counter; i++) {
        // will fill the value later after discussion
        let metric_title = this.page.textContent(this.metric_card_ikhtisar_title + ">> nth="+i);
        metrics.push(metric_title);
    }
    return metrics
}
// --- Edit Promotion --- //
}

module.exports = {DetailPromotion_LaporanPage};