const { expect } = require("@playwright/test");
class PromotionWhatsappPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_LANDINGPAGE_URL'];
    // Breadcrumb
    this.breadcrumb_promosi_whatsapp = 'button:has-text("Promosi Whatsapp")';
    // Promosi Whatsapp Header (SAAS-4263)
    this.whatsapp_promosi_whatsapp_title = '[data-testid="whatsapp-header__text__title"]';
    this.whatsapp_kirim_promo_desc = '[data-testid="whatsapp-header__text__desc"]';
    this.whatsapp_kuota_nomor = '[data-testid="whatsapp-header__text__quota-value"]';
    this.whatsapp_kuota_kamu_habis_desc = '[data-testid="whatsapp-header__text__quota-empty-desc"]';
    this.whatsapp_kuota_kamu_habis_hint = '[data-testid="whatsapp-header__text__quota-empty-hint"]';
    this.whatsapp_hubungi_admin_melaka_desc = '[data-testid="whatsapp-header__text__contact-admin-desc"]';
    // TnC pop up
    this.whatsapp_tnc_title = '[data-testid="whatsapp-tnc__text__title"]';
    this.whatsapp_tnc_desc = '[data-testid="whatsapp-tnc__text__desc"]';
    this.whatsapp_tnc_button = '[data-testid="whatsapp-tnc__button__agree"]';
    // Penerima tab
    this.whatsapp_penerima_tab = '[data-testid="whatsapp-recipient__text__tab"]';
    this.whatsapp_tambah_penerima_button = '[data-testid="whatsapp-recipient__button__add"]';
    this.whatsapp_pilih_penerima_hint_icon = '[data-testid="whatsapp-recipient__icon__select-recipient-hint"]';
    this.whatsapp_pilih_penerima_hint_desc = '[data-testid="whatsapp-recipient__text__select-recipient-desc"]';
    this.whatsapp_daftar_penerima_text = '[data-testid="whatsapp-recipient__text__select-recipient-list"]';
    this.whatsapp_total_label_value = '[data-testid="whatsapp-recipient__text__total-label-recipient-value]';
    this.whatsapp_pilih_semua_checkbox = '[data-testid="whatsapp-recipient__checkbox__select-all-recipient]';
    this.whatsapp_pilih_semua_title = '[data-testid="whatsapp-recipient__text__select-all-recipient]';
    this.whatsapp_penerima_card_checkbox = '[data-testid="whatsapp-recipient__checkbox__recipient-card]';
    this.whatsapp_penerima_card_title = '[data-testid="whatsapp-recipient__title__recipient-card]';
    this.whatsapp_penerima_card_value = '[data-testid="whatsapp-recipient__text__recipient-card]';
    this.whatsapp_penerima_card_lihat = '[data-testid="whatsapp-recipient__button__recipient-card]';
    this.whatsapp_penerima_label_terpilih_text = '[data-testid="whatsapp-recipient__text__recipient-selected-label]';
    this.whatsapp_penerima_label_terpilih_value = '[data-testid="whatsapp-recipient__text__recipient-selected-value]';
    this.whatsapp_penerima_broadcast_button = '[data-testid="whatsapp-recipient__button__recipient-selected-broadcast]';
    this.whatsapp_penerima_belum_ada_penerima_icon = '[data-testid="whatsapp-recipient__icon__recipient-empty-state]';
    this.whatsapp_penerima_belum_ada_penerima_desc = '[data-testid="whatsapp-recipient__text__recipient-empty-state]';
}

}
module.exports = {PromotionWhatsappPage};