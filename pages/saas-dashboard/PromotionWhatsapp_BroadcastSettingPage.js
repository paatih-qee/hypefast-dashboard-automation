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
    this.whatsapp_broadcast_setting_nomor_desc = '[data-testid="whatsapp-setting__field__number-value__error"]';
    // Waktu Broadcast
    this.whatsapp_broadcast_setting_waktu_title = '[data-testid="whatsapp-setting__text__time-title"]';
    this.whatsapp_broadcast_setting_waktu_instan_radio = '[data-testid="whatsapp-setting__radio-button__instant-option"]';
    this.whatsapp_broadcast_setting_waktu_pilih_radio = '[data-testid="whatsapp-setting__radio-button__choose-option"]';
    this.whatsapp_broadcast_setting_waktu_pilih_field = '[data-testid="whatsapp-setting__field__choose-option"]';
    this.whatsapp_broadcast_setting_waktu_pilih_hanya = '[data-testid="whatsapp-setting__text__choose-option__error"]';
    // Template Pesan
    this.whatsapp_broadcast_setting_template_title = '[data-testid="whatsapp-setting__text__template-title"]';
    this.whatsapp_broadcast_setting_template_option = '(//*[@data-testid="whatsapp-setting__radio-button__template-option"])';
    this.whatsapp_broadcast_setting_template_desc = '(//*[@data-testid="whatsapp-setting__text__template-desc"])';
    // Simpan Batal Button
    this.whatsapp_broadcast_setting_simpan_button = '[data-testid="whatsapp-setting__button__save"]';
    this.whatsapp_broadcast_setting_batal_button = '[data-testid="whatsapp-setting__button__cancel"]';
}

async validatePengaturanBroadcastPage() {
    await expect(this.page.locator(this.whatsapp_broadcast_setting_pengaturan)).toHaveText('Pengaturan Broadcast', {timeout:5000});
    // await expect(this.page.locator(this.whatsapp_broadcast_setting_nomor_title)).toHaveText('Nomor Yang Dapat Dihubungi'); release 3
    // await expect(this.page.locator(this.whatsapp_broadcast_setting_nomor_value)).toBeVisible(); release 3
    // await expect(this.page.locator(this.whatsapp_broadcast_setting_nomor_desc)).toBeVisible(); release 3
    await expect(this.page.locator(this.whatsapp_broadcast_setting_template_title)).toHaveText('Template Pesan');
    await expect(this.page.locator(this.whatsapp_broadcast_setting_template_option + '[1]')).toBeVisible();
    await expect(this.page.locator(this.whatsapp_broadcast_setting_template_desc + '[1]')).toBeVisible();
}

async validatePengaturanBroadcastSimpanBatalState() {
    await expect(this.page.locator(this.whatsapp_broadcast_setting_simpan_button)).toBeEnabled({timeout:5000});
    await expect(this.page.locator(this.whatsapp_broadcast_setting_batal_button)).toBeEnabled();
}

async inputNomorBroadcast(number) {
    await this.page.fill(this.whatsapp_broadcast_setting_nomor_value, number, {timeout:5000});
}

async selectPengaturanBroadcastTemplate(template) {
    await this.page.locator(this.whatsapp_broadcast_setting_template_option + '/following-sibling::*/descendant::*[text()="'+template+'"]').click();
}

async validateBroadcastNumberEmpty() {
    await expect(this.page.locator(this.whatsapp_broadcast_setting_nomor_value, {timeout:3000})).toBeEmpty();
}

async validateBroadcastNumberNonEmpty(phone) {
    await expect(this.page.locator(this.whatsapp_broadcast_setting_nomor_value, {timeout:3000})).toHaveText(phone);
}

async validateSelectedPengaturanBrodcastTemplate(template) {
    await expect(this.page.locator('//*[text()="' + template+'"]' + '/parent::*/preceding-sibling::*[contains(@class,"checked")]', {timeout:3000}).isChecked()).toBeTruthy();
}

async selectPengaturanBroadcastSimpan(template) {
    await this.page.locator(this.whatsapp_broadcast_setting_simpan_button, {timeout:3000}).click();
}

async selectPengaturanBroadcastBatal(template) {
    await this.page.locator(this.whatsapp_broadcast_setting_batal_button, {timeout:3000}).click();
}

}
module.exports = {PromotionWhatsapp_BroadcastSettingPage};