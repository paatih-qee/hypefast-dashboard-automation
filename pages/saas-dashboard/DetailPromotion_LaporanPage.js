const { expect } = require("@playwright/test");

class DetailPromotion_LaporanPage {

constructor(page) {
    this.page = page;
    this.detail_promotion_title = '[data-testid="detail-promotion__text__title"]';
    this.tab_laporan = '[data-testid="detail-promotion-tab__laporan"]';
    this.tab_produk_dalam_promosi = '[data-testid="detail-promotion__tab__product-under-promotion"]';
    this.section_rincian_dasar_title = '[data-testid="detail-promotion__text__basic-info-title"]';
    this.snackbar_positive = '[data-testid="detail-promotion__snackbar__positive]';
    this.snackbar_negative = '[data-testid="detail-promotion__snackbar__negative"]';
    this.snackbar_content_txt = '[data-testid="detail-promotion__text__snackbar-content"]';
    // tab laporan
    // section rincian dasar
    this.edit_btn = '[data-testid="detail-promotion-report-tab__button__edit"]';
    this.simpan_btn = '[data-testid="detail-promotion-report-tab__button__save"]';
    this.reset_btn = '[data-testid="detail-promotion_report_tab__button__reset"]';
    this.toko_online_label = '[data-testid="detail-promotion__text__marketplace-label"]';
    this.toko_online_value = '[data-testid="detail-promotion__text__marketplace-value"]';
    this.tipe_promosi_label = '[data-testid="detail-promotion__text__promotion-type-label"]';
    this.tipe_promosi_value = '[data-testid="detail-promotion__text__promotion-type-value"]';
    this.status_promosi_label = '[data-testid="detail-promotion__text__promotion-status-label"]';
    this.status_promosi_value = '[data-testid="detail-promotion__text__promotion-status-value"]';
    // discount
    this.nama_diskon_label= '[data-testid="detail-promotion__text__discount-name-label"]';
    this.nama_diskon_value= '[data-testid="detail-promotion__text__discount-name-value"]';
    // discount and voucher calendar
    this.waktu_mulai_label= '[data-testid="detail-promotion__text__start-time-label"]';
    this.waktu_mulai_value= '[data-testid="detail-promotion__text__start-time-value"]';
    this.waktu_berakhir_label= '[data-testid="detail-promotion__text__end-time-label"]';
    this.waktu_berakhir_value= '[data-testid="detail-promotion__text__end-time-value"]';
    this.waktu_tampil_label= '[data-testid="detail-promotion__text__display-label"]';
    this.waktu_tampil_value= '[data-testid="detail-promotion__text__display-value"]';
    // voucher
    this.nama_voucher_label= '[data-testid="detail-promotion__text__voucher-name-label"]';
    this.nama_voucher_value= '[data-testid="detail-promotion__text__voucher-name-value"]';
    this.kode_voucher_label= '[data-testid="detail-promotion__text__voucher-code-label"]';
    this.kode_voucher_value= '[data-testid="detail-promotion__text__voucher-code-value"]';
    this.pengaturan_tampilan_voucher_label= '[data-testid="detail-promotion__text__voucher-display-settings-label"]';
    this.pengaturan_tampilan_voucher_value= '[data-testid="detail-promotion__text__voucher-display-settings-value"]';
    this.pengaturan_tampilan_voucher_value_shopee_live= '[data-testid="detail-promotion__text__voucher-display-settings-value-shopee-live"]';
    this.pengaturan_tampilan_voucher_value_shopee_feed= '[data-testid="detail-promotion__text__voucher-display-settings-value-shopee-feed"]';
    this.pengaturan_tampilan_voucher_tooltip_icon= '[data-testid="detail-promotion__tooltip-icon__voucher-display-settings-tooltip"]';
    this.pengaturan_tampilan_voucher_tooltip_text= '[data-testid="detail-promotion__tooltip-text__voucher-display-settings-tooltip"]';
    this.pengaturan_tampilan_voucher_tooltip_icon_shopee_live= '[data-testid="detail-promotion__tooltip-icon__voucher-display-settings-tooltip-shopee-live"]';
    this.pengaturan_tampilan_voucher_tooltip_text_shopee_live= '[data-testid="detail-promotion__tooltip-text__voucher-display-settings-tooltip-shopee-live"]';
    this.pengaturan_tampilan_voucher_tooltip_icon_shopee_feed= '[data-testid="detail-promotion__tooltip-icon__voucher-display-settings-tooltip-shopee-feed"]';
    this.pengaturan_tampilan_voucher_tooltip_text_shopee_feed= '[data-testid="detail-promotion__tooltip-text__voucher-display-settings-tooltip-shopee-feed"]';
    // voucher - pengaturan reward
    this.tipe_voucher_label= '[data-testid="detail-promotion__text__voucher-type-label"]';
    this.tipe_voucher_value= '[data-testid="detail-promotion__text__voucher-type-value"]';
    this.tipe_reward_label= '[data-testid="detail-promotion__text__reward-type-label"]';
    this.tipe_reward_value= '[data-testid="detail-promotion__text__reward-type-value"]';
    this.presentase_discount_label= '[data-testid="detail-promotion__text__discount-percentage-label"]';
    this.presentase_discount_value= '[data-testid="detail-promotion__text__discount-percentage-value"]';
    this.nominal_discount_label= '[data-testid="detail-promotion__text__discount-nominal-label"]';
    this.nominal_discount_value= '[data-testid="detail-promotion__text__discount-nominal-value"]';
    this.presentase_cashback_label= '[data-testid="detail-promotion__text__cashback-percentage-value"]';
    this.presentase_cashback_value= '[data-testid="detail-promotion__text__cashback-percentage-value"]';
    this.maksimal_jumlah_discount_label= '[data-testid="detail-promotion__text__maximum-discount-label"]';
    this.maksimal_jumlah_discount_value= '[data-testid="detail-promotion__text__maximum-discount-value"]';
    this.minimal_pembelian_label= '[data-testid="detail-promotion__text__minimum-purchase-label"]';
    this.minimal_pembelian_value= '[data-testid="detail-promotion__text__minimum-purchase-value"]';
    this.kuota_maksimal_voucher_label= '[data-testid="detail-promotion__text__maximum-quota-label"]';
    this.kuota_maksimal_voucher_value= '[data-testid="detail-promotion__text__maximum-quota-value"]';
    // edit discount
    this.nama_diskon_field= '[data-testid="detail-promotion__field__discount-name"]';
    // edit discount and voucher calendar
    this.waktu_mulai_field= '[data-testid="detail-promotion__field__start-time"]';
    this.waktu_berakhir_field= '[data-testid="detail-promotion__field__end-time"]';
    this.waktu_tampil_field= '[data-testid="detail-promotion__field__display-time"]';
    // edit voucher rincian dasar
    this.nama_voucher_label= '[data-testid="detail-promotion__text__voucher-name-label"]';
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
    // section ikhtisar
    // section grafik
}

// --- View Detail Promotion --- //
async verifyDetailPromotionPageFromLihatDetail() {
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.detail_promotion_title)).toContainText("Detail Promosi");
    await expect(this.page.locator(this.tab_laporan)).toContainText("Laporan");
    await expect(this.page.locator(this.tab_produk_dalam_promosi)).toContainText("Produk Dalam Promosi");
    await expect(this.page.locator(this.section_rincian_dasar_title)).toContainText("Rincian Dasar");
    await expect(this.page.locator(this.this.edit_btn)).toBeVisible();
}

async verifyDetailPromotionPageFromEditAction() {
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.detail_promotion_title)).toContainText("Detail Promosi");
    await expect(this.page.locator(this.tab_laporan)).toContainText("Laporan");
    await expect(this.page.locator(this.tab_produk_dalam_promosi)).toContainText("Produk Dalam Promosi");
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
    await expect(this.page.locator(this.status_promosi_value)).toContainText(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_label)).toContainText("Waktu Berakhir");
    await expect(this.page.locator(this.status_promosi_value)).toContainText(await promotion_data.promotion_end_time);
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
    await expect(this.page.locator(this.kode_voucher_value)).toContainText(await promotion_data.voucher_code);
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_label)).toContainText("Pengaturan Tampilan Voucher");
    await expect(this.page.locator(this.pengaturan_tampilan_voucher_value)).toContainText(await promotion_data.displayVoucherSetting);
    await this.checkTooltip(await promotion_data.displayVoucherSetting);
    // Rincian Dasar - row 3 (Waktu Mulai, Waktu Berakhir, Waktu Tampil)
    await expect(this.page.locator(this.waktu_mulai_label)).toContainText("Waktu Mulai");
    await expect(this.page.locator(this.waktu_mulai_value)).toContainText(await promotion_data.promotion_start_time);
    await expect(this.page.locator(this.waktu_berakhir_label)).toContainText("Waktu Berakhir");
    await expect(this.page.locator(this.waktu_berakhir_value)).toContainText(await promotion_data.promotion_end_time);
    await expect(this.page.locator(this.waktu_tampil_label)).toContainText("Waktu Tampil Voucher");
    await expect(this.page.locator(this.waktu_tampil_value)).toContainText(await promotion_data.promotion_display_voucher_early);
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
    await expect(this.page.locator(this.tipe_reward_value)).toContainText(await promotion_data.reward_type);
    await expect(this.page.locator(this.nominal_discount_label)).toContainText("Nominal Diskon");
    await expect(this.page.locator(this.nominal_discount_value)).toContainText(await promotion_data.nominal_reward);
    // Pengaturan Reward - row 2 (Minimum Pembelian, Kuota Maksimal Voucher)
    await expect(this.page.locator(this.minimal_pembelian_label)).toContainText("Minimum Pembelian");
    await expect(this.page.locator(this.minimal_pembelian_value)).toContainText(await promotion_data.minimum_basket_price);
    await expect(this.page.locator(this.kuota_maksimal_voucher_label)).toContainText("Kuota Maksimal Voucher");
    await expect(this.page.locator(this.kuota_maksimal_voucher_value)).toContainText(await promotion_data.usage_quantity);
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
}

async checkTooltip(displayVoucherSetting){
    let tooltip_umum = "Voucher ditampilkan untuk semua pengunjung tokomu."
    let tooltip_private = "Voucher tidak ditampilkan di toko, hanya dibagikan melalui kode voucher."
    switch (displayVoucherSetting) {
        case 'Umum':
            await this.page.click(this.pengaturan_tampilan_voucher_tooltip_icon);
            await expect(this.page.locator(this.pengaturan_tampilan_voucher_tooltip_icon)).toContainText(tooltip_umum);
            break;
        case 'Privat':
            await this.page.click(this.pengaturan_tampilan_voucher_tooltip_icon);
            await expect(this.page.locator(this.pengaturan_tampilan_voucher_tooltip_icon)).toContainText(tooltip_private);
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
// --- Edit Promotion --- //
}

module.exports = {DetailPromotion_LaporanPage};