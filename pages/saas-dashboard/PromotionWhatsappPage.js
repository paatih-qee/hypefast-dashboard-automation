const { expect } = require("@playwright/test");
const {RandomChar} = require("../../helper/randomizer_user_saas");
const {promotion} = require("../../pages/saas-dashboard/PromotionWhatsapp_PromotionPage");
class PromotionWhatsappPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_LANDINGPAGE_URL'];
    // Breadcrumb
    this.breadcrumb_promosi_whatsapp = 'button:has-text("Promosi Whatsapp")';
    // Marketplace connection
    this.goto_mp_connection_button = '[data-testid="no-connection-popup__button__goto-mp-connection"]';
    this.no_marketplace_popup_title = '[data-testid="no-connection-popup__text__title"]';
    this.no_marketplace_popup_content = '[data-testid="no-connection-popup__text__content"]';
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
    this.whatsapp_penerima_total_penerima_text = '[data-testid="whatsapp-recipient__text__recipient-total-label]';
    this.whatsapp_penerima_total_penerima_value = '[data-testid="whatsapp-recipient__text__recipient-total-value]';
    this.whatsapp_penerima_broadcast_button = '[data-testid="whatsapp-recipient__button__recipient-selected-broadcast]';
    this.whatsapp_penerima_belum_ada_penerima_icon = '[data-testid="whatsapp-recipient__icon__recipient-empty-state]';
    this.whatsapp_penerima_belum_ada_penerima_desc = '[data-testid="whatsapp-recipient__text__recipient-empty-state]';
    // Notification Snackbar
    this.whatsapp_success_notif = '[data-testid="broadcast__snackbar__success]';
    this.whatsapp_failed_notif = '[data-testid="broadcast__snackbar__failed]';
}

async validateDisclaimerPromosiWhatsapp(visibility='visible') {
    const title = 'Disclaimer';
    const content = 'Fitur promosi whatsapp ini hanya menonjolkan aspek marketing atau pemasaran. Pengguna dengan ini menyatakan bahwa Pengguna akan menanggung sendiri serta membebaskan (Kami atau PT Melaka Commerce Technologies) dari segala risiko yang mungkin timbul dari penggunaan fitur marketing atau pemasaran melalui whatsapp.'
    const hint ='*Disclaimer hanya muncul sekali';

    await this.page.waitForTimeout(1000);

    if (visibility === 'visible') {
        // Validate disclaimer popup
        await this.page.waitForSelector(this.whatsapp_tnc_title);
        await expect(this.page.locator(this.whatsapp_tnc_title)).toHaveText(title);
        await expect(this.page.locator(this.whatsapp_tnc_desc)).toHaveText(content);
        await expect(this.page.locator(this.whatsapp_tnc_button)).toBeEnabled();
    } else if (visibility === 'not visible'){
        await expect(this.page.locator(this.whatsapp_tnc_title)).not.toBeVisible();
        await expect(this.page.locator(this.whatsapp_tnc_title)).not.toBeVisible();
        await expect(this.page.locator(this.whatsapp_tnc_desc)).not.toBeVisible();
        await expect(this.page.locator(this.whatsapp_tnc_button)).not.toBeVisible();
    } else {
        console.error('wrong params, it should be "visible" or "not visible"');
    }
}

async validateMarketplaceConnection() {
    const title = 'Koneksikan Toko Onlinemu Sekarang';
    const content = 'Koneksikan Toko Online Kamu dan langsung broadcast promomu.';

    await this.page.waitForTimeout(1000);
    await this.page.waitForSelector(this.no_marketplace_popup_title);
    await expect(this.page.locator(this.no_marketplace_popup_title)).toHaveText(title);
    await expect(this.page.locator(this.no_marketplace_popup_content)).toHaveText(content);
    await expect(this.page.locator(this.goto_mp_connection_button)).toBeEnabled();

    this.goto_mp_connection_button = '[data-testid="no-connection-popup__button__goto-mp-connection"]';
    this.no_marketplace_popup_title = '[data-testid="no-connection-popup__text__title"]';
    this.no_marketplace_popup_content = '[data-testid="no-connection-popup__text__content"]';
}

async clickMarketplaceConnectionButton() {
    await this.page.click(this.goto_mp_connection_button);
    await expect(this.page).toHaveURL(/.\/account\/marketplace-connections/)
}

async validatePromosiWhatsappHeader() {
    await expect(this.page.locator(this.breadcrumb_promosi_whatsapp)).toBeVisible({timeout:5000});
    await expect(this.page.locator(this.whatsapp_kirim_promo_desc)).toBeVisible({timeout:5000});
    await expect(this.page.locator(this.whatsapp_promosi_whatsapp_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_kuota_nomor)).toBeVisible();
}

async validatePromosiWhatsappPage() {
    await this.validatePromosiWhatsappHeader();
    await expect(this.page.locator(this.breadcrumb_promosi_whatsapp)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_penerima_tab)).toBeVisible();
    await expect(this.page.locator(promotion.whatsapp_promosi_tab)).toBeVisible();
}

async validateTabPenerimaEmptyState() {
    const content = 'Belum ada daftar penerima. Buat daftar penerima promosimu.';

    await expect(this.page.locator(this.whatsapp_penerima_belum_ada_penerima_icon)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_penerima_belum_ada_penerima_desc)).toHaveText(content);
    await expect(this.page.locator(this.whatsapp_penerima_label_terpilih_value)).toHaveText('0');
    await expect(this.page.locator(this.whatsapp_penerima_total_penerima_value)).toHaveText('0')
}

async validateTabPenerimaNonEmptyState() {
    await expect(this.page.locator(this.whatsapp_penerima_tab)).toBeVisible({timeout:5000});
    await expect(this.page.locator(this.whatsapp_tambah_penerima_button)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_pilih_penerima_hint_icon)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_pilih_penerima_hint_desc)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_daftar_penerima_text)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_penerima_total_penerima_text)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_penerima_total_penerima_value)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_pilih_semua_checkbox)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_pilih_semua_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_penerima_card_checkbox)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_penerima_card_title)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_penerima_card_value)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_penerima_card_lihat)).toBeVisible();
}

async clickPromotionTab() {
    await this.page.click(this.whatsapp_penerima_tab, {timeout:5000});
}
async clickTambahPenerimaButton() {
    await this.page.click(this.whatsapp_tambah_penerima_button, {timeout:5000});
}

async selectAllRecipient(amountLabel, amountRecipient) {
    await this.page.click(this.whatsapp_pilih_semua_checkbox, {timeout:5000});
}

async validateSelectedLabelAndRecipientTotal(label, recipient) {
    await expect(this.page.locator(this.whatsapp_penerima_label_terpilih_value)).toHaveText(label, {timeout:5000});
    await expect(this.page.locator(this.whatsapp_penerima_total_penerima_value)).toHaveText(recipient);

}

async selectTotalRecipientToBroadcast(amount) {
    await this.page.waitForTimeout(1000);

    while (amount > 0) {
        await this.page.click(this.whatsapp_pilih_semua_checkbox + `:nth-child("${amount - 1}"`)
        amount--;
    }
}

async validateWhatsappQuotaState(state) {
    if (state) {
        await expect(this.page.locator(this.whatsapp_kuota_nomor)).toContainText(/Kuota\s\d{1,4}\snomor/);
    } else {
        await expect(this.page.locator(this.whatsapp_kuota_nomor)).toHaveText('Kuota Habis');
    }
}

async validateSelectAllRecipientCheckbox(state) {
    if (state) {
        await expect(this.page.locator(this.whatsapp_pilih_semua_checkbox)).toBeEnabled({timeout:3000});
    } else {
        await expect(this.page.locator(this.whatsapp_pilih_semua_checkbox)).toBeDisabled({timeout:3000});
    }
}

async validatePerCardRecipientCheckbox(state, amount) {
    while (amount > 0) {
        if (state) {
            await expect(this.page.locator(this.whatsapp_penerima_card_checkbox)).toBeEnabled({timeout:1000});
        } else {
            await expect(this.page.locator(this.whatsapp_penerima_card_checkbox)).toBeDisabled({timeout:1000});
        }
        amount--;
    }
}

async clickSelectRecipientForBroadcast() {
    await this.page.click(this.whatsapp_penerima_broadcast_button, {timeout:3000});
}

async validateSendBroadcastToRecipient(state) {
    if (state) {
        await expect(this.page.locator(this.whatsapp_success_notif)).toHaveText('Broadcast berhasil dibuat!', {timeout:5000});
    } else {
        await expect(this.page.locator(this.whatsapp_failed_notif)).toHaveText('Broadcast gagal dibuat. Silakan coba lagi!', {timeout:5000});
    }
}

}
module.exports = {PromotionWhatsappPage};