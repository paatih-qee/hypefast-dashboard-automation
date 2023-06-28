const { expect } = require("@playwright/test");
class PromotionWhatsapp_PromotionPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_LANDINGPAGE_URL'];
    // Breadcrumb
    this.breadcrumb_promosi_whatsapp = 'button:has-text("Promosi Whatsapp")';
    // Promosi Tab (SAAS-4267)
    this.whatsapp_promosi_tab = '//*[@data-testid="__tab"]/*[text()="Promosi"]';
    // Insight (SAAS-4267) (SAAS-4268)
    this.whatsapp_laporan_icon = '[data-testid="whatsapp-report__icon__icon"]';
    this.whatsapp_laporan_title = '[data-testid="whatsapp-report__text__title"]';
    this.whatsapp_laporan_pengaturan = '[data-testid="whatsapp-report__button__setting"]';
    this.whatsapp_laporan_desc_icon = '[data-testid="whatsapp-report__icon__desc"]';
    this.whatsapp_laporan_desc_text = '[data-testid="whatsapp-report__text__desc"]';
    // Riwayat Broadcast (SAAS-4267)
    this.whatsapp_riwayat_broadcast_icon = '[data-testid="whatsapp-history__icon__icon"]';
    this.whatsapp_riwayat_broadcast_title = '[data-testid="whatsapp-history__text__title"]';
    this.whatsapp_riwayat_broadcast_card_title = '(//*[@data-testid="whatsapp-history-card__text__title"])[1]';
    this.whatsapp_riwayat_broadcast_card_datetime = '(//*[@data-testid="whatsapp-history-card__text__datetime"])[1]';
    this.whatsapp_riwayat_broadcast_card_status = '(//*[@data-testid="whatsapp-history-card__text__status"])[1]'; // example : Dalam Proses or Selesai
    this.whatsapp_riwayat_broadcast_card_detail_button = '(//*[@data-testid="whatsapp-history-card__button__detail"])[1]';
    this.whatsapp_riwayat_broadcast_card_template_title = '[data-testid="whatsapp-history-card__text__template-title"]';
    this.whatsapp_riwayat_broadcast_card_template_desc = '[data-testid="whatsapp-history-card__text__template-desc"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_penerima_title = '[data-testid="whatsapp-history-card__text__recipient-amount-title"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_penerima_value = '[data-testid="whatsapp-history-card__text__recipient-amount-value"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_pesan_terkirim_title = '[data-testid="whatsapp-history-card__text__sent-message-title"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_pesan_terkirim_value = '[data-testid="whatsapp-history-card__text__sent-message-value"]';
    this.whatsapp_riwayat_broadcast_card_jumlah_pesan_diterima_title = '[data-testid="whatsapp-history-card__text__accepted-message-title"]';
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
    this.whatsapp_riwayat_broadcast_riwayat_empty_image = '[data-testid="whatsapp-history__empty-history__image__empty-state"]';
    this.whatsapp_riwayat_broadcast_riwayat_empty_title = '[data-testid="whatsapp-history__empty-history__description__empty-state"]';
    // Success Notif Pengaturan Promosi berhasil disimpan (SAAS-4261)
    this.whatsapp_success_notif = '[data-testid="broadcast__snackbar__success]';
    this.whatsapp_failed_notif = '[data-testid="broadcast__snackbar__failed]';
}

async validatePromotionInsight() {
    await expect(this.page.locator(this.whatsapp_laporan_icon)).toBeVisible({timeout:3000});
    await expect(this.page.locator(this.whatsapp_laporan_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_laporan_pengaturan)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_laporan_desc_icon)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_laporan_desc_text)).toBeVisible();
}

async validatePromotionHistoryEmptyState() {
    // await expect(this.page.locator(this.whatsapp_riwayat_broadcast_laporan_empty_image)).toBeVisible({timeout:3000}); for release 2
    // await expect(this.page.locator(this.whatsapp_riwayat_broadcast_laporan_empty_title)).toBeVisible(); for release 2
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_riwayat_empty_image)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_riwayat_empty_title)).toBeVisible();
}

async validatePromotionHistoryCollapsed() {
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_icon)).toBeVisible({timeout:3000});
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_card_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_card_datetime)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_card_status)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_card_detail_button)).toBeVisible();
}

async clickDetailBroadcastHistory() {
    await this.page.click(this.whatsapp_riwayat_broadcast_card_detail_button, {timeout:3000});
}

async validatePromotionHistoryExpanded() {
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_card_template_title)).toBeVisible({timeout:3000});
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_card_template_desc)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_card_jumlah_penerima_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_card_jumlah_penerima_value)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_card_jumlah_pesan_terkirim_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_card_jumlah_pesan_terkirim_value)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_card_jumlah_pesan_diterima_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_riwayat_broadcast_card_jumlah_pesan_diterima_value)).toBeVisible();
}

}
module.exports = {PromotionWhatsapp_PromotionPage};