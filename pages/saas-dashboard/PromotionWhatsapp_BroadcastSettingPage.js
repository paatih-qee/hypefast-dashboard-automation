const { expect } = require("@playwright/test");
class PromotionWhatsapp_BroadcastSettingPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_LANDINGPAGE_URL'];

    // SAAS-4258
    // Pengaturan Broadcast Title
    this.whatsapp_broadcast_setting_pengaturan = '[data-testid="whatsapp-setting__text__title"]'
    // Nomor Yang Dapat Dihubungi
    this.whatsapp_broadcast_setting_nomor_title = '[data-testid="whatsapp-setting__text__number-title"]';
    this.whatsapp_broadcast_setting_nomor_value = '[data-testid="whatsapp-setting__field__number-value"]';
    this.whatsapp_broadcast_setting_nomor_desc = '[data-testid="whatsapp-setting__field__number-desc"]';
    // Waktu Broadcast
    this.whatsapp_broadcast_setting_waktu_title = '[data-testid="whatsapp-setting__text__time-title"]';
    this.whatsapp_broadcast_setting_waktu_instan_radio = '[data-testid="whatsapp-setting__radio-button__instant-option"]';
    this.whatsapp_broadcast_setting_waktu_pilih_radio = '[data-testid="whatsapp-setting__radio-button__choose-option"]';
    this.whatsapp_broadcast_setting_waktu_pilih_field = '[data-testid="whatsapp-setting__field__choose-option"]';
    this.whatsapp_broadcast_setting_waktu_pilih_hanya = '[data-testid="whatsapp-setting__text__choose-option"]';
    // Template Pesan
    this.whatsapp_broadcast_setting_template_title = '[data-testid="whatsapp-setting__text__template-title"]';
    this.whatsapp_broadcast_setting_template_option = '[data-testid="whatsapp-setting__radio-button__template-option"]';
    this.whatsapp_broadcast_setting_template_desc = '[data-testid="whatsapp-setting__text__template-desc"]';
    // Simpan Batal Button
    this.whatsapp_broadcast_setting_simpan_button = '[data-testid="whatsapp-setting__button__save"]';
    this.whatsapp_broadcast_setting_simpan_button = '[data-testid="whatsapp-setting__button__cancel"]';
}

}
module.exports = {PromotionWhatsapp_BroadcastSettingPage};