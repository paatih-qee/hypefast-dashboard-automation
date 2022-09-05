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
    // edit discount
    this.nama_diskon_field= '[data-testid="detail-promotion__field__discount-name"]';
    // discount and voucher calendar
    this.waktu_mulai_label= '[data-testid="detail-promotion__text__start-time-label"]';
    this.waktu_mulai_value= '[data-testid="detail-promotion__text__start-time-value"]';
    this.waktu_berakhir_label= '[data-testid="detail-promotion__text__end-time-label"]';
    this.waktu_berakhir_value= '[data-testid="detail-promotion__text__end-time-value"]';
    this.waktu_tampil_label= '[data-testid="detail-promotion__text__display-label"]';
    this.waktu_tampil_value= '[data-testid="detail-promotion__text__display-value"]';
    // edit discount and voucher calendar
    this.waktu_mulai_field= '[data-testid="detail-promotion__field__start-time"]';
    this.waktu_berakhir_field= '[data-testid="detail-promotion__field__end-time"]';
    this.waktu_tampil_field= '[data-testid="detail-promotion__field__display-time"]';
    // voucher
    this.nama_voucher_label= '[data-testid="detail-promotion__text__voucher-name-label"]';
    this.nama_voucher_value= '[data-testid="detail-promotion__text__voucher-name-value"]';
    this.kode_voucher_label= '[data-testid="detail-promotion__text__voucher-code-label"]';
    this.kode_voucher_value= '[data-testid="detail-promotion__text__voucher-code-value"]';
    this.pengaturan_tampilan_voucher_label= '[data-testid="detail-promotion__text__voucher-display-settings-label"]';
    this.pengaturan_tampilan_voucher_value= '[data-testid="detail-promotion__text__voucher-display-settings-value"]';
    // voucher - pengaturan reward
    this.tipe_voucher_label= '[data-testid="detail-promotion__text__voucher-type-label"]';
    this.tipe_voucher_value= '[data-testid="detail-promotion__text__voucher-type-value"]';
    this.tipe_reward_label= '[data-testid="detail-promotion__text__reward-type-label"]';
    this.tipe_reward_value= '[data-testid="detail-promotion__text__reward-type-value"]';
    this.presentase_discount_label= '[data-testid="detail-promotion__text__discount-percentage-label"]';
    this.presentase_discount_value= '[data-testid="detail-promotion__text__discount-percentage-value"]';
    this.nominal_discount_label= '[data-testid="detail-promotion__text__discount-nominal-label"]';
    this.nominal_discount_value= '[data-testid="detail-promotion__text__discount-nominal-value"]';
    this.maksimal_jumlah_discount_label= '[data-testid="detail-promotion__text__maximum-discount-label"]';
    this.maksimal_jumlah_discount_value= '[data-testid="detail-promotion__text__maximum-discount-value"]';
    this.minimal_pembelian_label= '[data-testid="detail-promotion__text__minimum-purchase-label"]';
    this.minimal_pembelian_value= '[data-testid="detail-promotion__text__minimum-purchase-value"]';
    this.kuota_maksimal_voucher_label= '[data-testid="detail-promotion__text__maximum-quota-label"]';
    this.kuota_maksimal_voucher_value= '[data-testid="detail-promotion__text__maximum-quota-value"]';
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

async viewDetailPromotionDiscount() {
}
async viewDetailPromotionVoucherDiscountPercentage() {
}
async viewDetailPromotionVoucherDiscountNominal() {
}
async viewDetailPromotionVoucherCashback() {
}

}

module.exports = {DetailPromotion_LaporanPage};