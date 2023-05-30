const { expect } = require("@playwright/test");
class PromotionWhatsapp_PromotionPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_LANDINGPAGE_URL'];
    // Breadcrumb
    this.breadcrumb_promosi_whatsapp = 'button:has-text("Promosi Whatsapp")';
    // Promosi Tab (SAAS-4267)
    this.whatsapp_promosi_tab = '[data-testid="whatsapp-promotion__text__tab"]';
    // Laporan (SAAS-4267)
    this.whatsapp_laporan_icon = '[data-testid="whatsapp-report__icon__icon"]';
    this.whatsapp_laporan_title = '[data-testid="whatsapp-report__text__title"]';
    this.whatsapp_laporan_pengaturan = '[data-testid="whatsapp-report__button__setting"]';
    this.whatsapp_laporan_desc_icon = '[data-testid="whatsapp-report__icon__desc"]';
    this.whatsapp_laporan_desc_text = '[data-testid="whatsapp-report__text__desc"]';
    // Riwayat Broadcast (SAAS-4267)
    this.whatsapp_riwayat_broadcast_icon = '[data-testid="whatsapp-history__icon__icon"]';
    this.whatsapp_riwayat_broadcast_title = '[data-testid="whatsapp-history__text__title"]';
    this.whatsapp_riwayat_broadcast_card_title = '[data-testid="whatsapp-history-card__text__title"]';
    this.whatsapp_riwayat_broadcast_card_datetime = '[data-testid="whatsapp-history-card__text__datetime"]';
    this.whatsapp_riwayat_broadcast_card_status = '[data-testid="whatsapp-history-card__text__status"]'; // example : Dalam Proses or Selesai
    this.whatsapp_riwayat_broadcast_card_detail_button = '[data-testid="whatsapp-history-card__button__detail"]';
    this.whatsapp_riwayat_broadcast_card_template_title = '[data-testid="whatsapp-history-card__text__template-title"]';
    this.whatsapp_riwayat_broadcast_card_template_desc = '[data-testid="whatsapp-history-card__text__template-desc"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_penerima_title = '[data-testid="whatsapp-history-card__text__recipient-amount-title"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_penerima_value = '[data-testid="whatsapp-history-card__text__recipient-amount-value"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_pesan_terkirim_title = '[data-testid="whatsapp-history-card__text__sent-message-title"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_pesan_terkirim_value = '[data-testid="whatsapp-history-card__text__sent-message-value"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_pesan_diterim_title = '[data-testid="whatsapp-history-card__text__accepted-message-title"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_pesan_diterima_value = '[data-testid="whatsapp-history-card__text__accepted-message-value"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_link_dibuka_title = '[data-testid="whatsapp-history-card__text__opened-link-title"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_link_dibuka_value = '[data-testid="whatsapp-history-card__text__opened-link-value"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_pesan_dibaca_title = '[data-testid="whatsapp-history-card__text__read-message-title"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_pesan_dibaca_value = '[data-testid="whatsapp-history-card__text__read-message-value"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_rasio_keberhasilan_title = '[data-testid="whatsapp-history-card__text__success-ratio-title"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_rasio_keberhasilan_value = '[data-testid="whatsapp-history-card__text__success-ratio-value"]';
    // Empty State Laporan dan Riwayat Broadcast (SAAS-4267)
    this.whatsapp_riwayat_broadcast_laporan_empty_image = '[data-testid="whatsapp-history__image__empty-report"]';
    this.whatsapp_riwayat_broadcast_laporan_empty_title = '[data-testid="whatsapp-history__text__empty-report"]';
    this.whatsapp_riwayat_broadcast_riwayat_empty_image = '[data-testid="whatsapp-history__image__empty-history"]';
    this.whatsapp_riwayat_broadcast_riwayat_empty_title = '[data-testid="whatsapp-history__text__empty-history"]';
}

}
module.exports = {PromotionWhatsapp_PromotionPage};