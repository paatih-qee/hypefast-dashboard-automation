const { expect } = require("@playwright/test");
const {RandomChar} = require("../../helper/randomizer_user_saas");
class PromotionWhatsappPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_LANDINGPAGE_URL'];
    // Breadcrumb
    this.breadcrumb_promosi_whatsapp = '[data-testid="breadcrumbs"]';
    // Marketplace connection
    this.goto_mp_connection_image = '[data-testid="no-connection-popup__image"]';
    this.goto_mp_connection_button = '[data-testid="no-connection-popup__button__primary"]';
    this.no_marketplace_popup_title = '[data-testid="no-connection-popup__text__title"]';
    this.no_marketplace_popup_content = '[data-testid="no-connection-popup__text__desc"]';
    // Promosi Whatsapp Header (SAAS-4263)
    this.whatsapp_promosi_whatsapp_title = '(//*[@data-testid="whatsapp-header__text__title"])[1]';
    this.whatsapp_kirim_promo_desc = '[data-testid="whatsapp-header__text__desc"]';
    this.whatsapp_kuota_nomor = '[data-testid="whatsapp-header__text__quota-value"]';
    this.whatsapp_kuota_kamu_habis_desc = '[data-testid="whatsapp-header__quota-empty__content"]';
    this.whatsapp_kuota_kamu_habis_hint = '[data-testid="whatsapp-header__text__title"]';
    this.whatsapp_hubungi_admin_melaka_desc = '[data-testid="whatsapp-header__text__contact-admin-desc"]';
    // TnC pop up
    this.whatsapp_tnc_title = '[data-testid="whatsapp-tnc__text__title"]';
    this.whatsapp_tnc_desc = '(//*[@data-testid="whatsapp-tnc__text__desc"])[1]';
    this.whatsapp_tnc_desc_disclaimer = '(//*[@data-testid="whatsapp-tnc__text__desc"])[2]';
    this.whatsapp_tnc_button = '[data-testid="whatsapp-tnc__button__agree"]';
    // Penerima tab
    this.whatsapp_penerima_tab = '[data-testid="whatsapp-broadcast__text__tab"]:nth-child(1)';
    this.whatsapp_tambah_penerima_button = '[data-testid="whatsapp-recipient__button__add"]';
    this.whatsapp_pilih_penerima_hint_icon = '[data-testid="whatsapp-recipient__select-recipient__icon"]';
    this.whatsapp_pilih_penerima_hint_desc = '[data-testid="whatsapp-recipient__select-recipient__content"]';
    this.whatsapp_daftar_penerima_text = '[data-testid="whatsapp-recipient__text__select-recipient-list"]';
    this.whatsapp_total_label_value = '[data-testid="whatsapp-recipient__text__total-label-recipient-value"]';
    this.whatsapp_pilih_semua_checkbox = '[data-testid="whatsapp-recipient__checkbox__select-all-recipient"]';
    this.whatsapp_pilih_semua_title = '[data-testid="whatsapp-recipient__text__select-all-recipient"]';
    this.whatsapp_penerima_card_checkbox = '(//*[@data-testid="whatsapp-recipient____recipient-checkbox"])[1]';
    this.whatsapp_penerima_card_checkbox_dynamic = '(//*[@data-testid="whatsapp-recipient____recipient-checkbox"])';
    this.whatsapp_penerima_card_title = '(//*[@data-testid="whatsapp-recipient____recipient-label"])[1]/preceding-sibling::*';
    this.whatsapp_penerima_card_value = '(//*[@data-testid="whatsapp-recipient____recipient-label"])[1]';
    this.whatsapp_penerima_card_value_dynamic = '(//*[@data-testid="whatsapp-recipient____recipient-label"])';
    this.whatsapp_penerima_card_lihat = '(//*[data-testid="whatsapp-recipient__button__recipient-card"])[1]';
    this.whatsapp_penerima_label_terpilih_text = '[data-testid="whatsapp-recipient__text__recipient-selected-label"]';
    this.whatsapp_penerima_label_terpilih_value = '[data-testid="whatsapp-recipient__text__recipient-selected-value"]';
    this.whatsapp_penerima_total_penerima_text = '[data-testid="whatsapp-recipient__text__recipient-total-label"]';
    this.whatsapp_penerima_total_penerima_value = '[data-testid="whatsapp-recipient__text__recipient-total-value"]';
    this.whatsapp_penerima_broadcast_button = '[data-testid="whatsapp-recipient__button__recipient-selected-broadcast"]';
    this.whatsapp_penerima_belum_ada_penerima_icon = '[data-testid="whatsapp-recipient____image__empty-state"]';
    this.whatsapp_penerima_belum_ada_penerima_desc = '[data-testid="whatsapp-recipient____description__empty-state"]';
    this.whatsapp_penerima_label_lihat_button = '(//*[@data-testid="whatsapp-recipient____button__recipient-card"])';
    this.whatsapp_daftar_penerima_label_value = '(//*[@data-testid="whatsapp-recipient____recipient-checkbox__text"])';
    this.whatsapp_penerima_label_selected_dyanmic = '/parent::label/preceding-sibling::*[contains(@data-testid,"recipient-checkbox")]';
    // Promosi tab
    this.whatsapp_promosi_tab = '[data-testid="whatsapp-broadcast__text__tab"]:nth-child(2)';
    // Notification Snackbar
    this.whatsapp_success_notif = '[data-testid="broadcast__snackbar__success__message"]';
    this.whatsapp_success_notif_dynamic = '(//*[data-testid="broadcast__snackbar__success__message"])';
    this.whatsapp_failed_notif = '[data-testid="broadcast__snackbar__failed__message"]';
    // Daftar Penerima (SAAS-4414)
    this.whatsapp_daftar_penerima_title = '[data-testid="whatsapp-recipient-list-popup__text__title"]';
    this.whatsapp_daftar_penerima_close_icon = '[data-testid="whatsapp-recipient-list-popup__icon__close"]';
    this.whatsapp_daftar_penerima_label = '[data-testid="whatsapp-recipient-list-popup__text__label-name"]';
    this.whatsapp_daftar_penerima_delete_button = '[data-testid="whatsapp-recipient-list-popup__button__delete"]';
    this.whatsapp_daftar_penerima_header = '[data-testid="whatsapp-recipient-list-popup__text__recipient-list-header"]';
    this.whatsapp_daftar_penerima_total = '[data-testid="whatsapp-recipient-list-popup__text__recipient-list-total"]';
    this.whatsapp_daftar_penerima_name = '(//*[@data-testid="whatsapp-recipient-list-popup__text__recipient-name"])';
    this.whatsapp_daftar_penerima_number = '(//*[@data-testid="whatsapp-recipient-list-popup__text__recipient-number"])';
    this.whatsapp_daftar_penerima_shared = '(//*[@data-testid="whatsapp-recipient-list-popup__text__recipient-shared"])';
    this.whatsapp_daftar_penerima_hapus_title = '[data-testid="whatsapp-bulk-delete__text__title"]';
    this.whatsapp_daftar_penerima_pilih_kategori = '[data-testid="whatsapp-bulk-delete__text__select-option-header"]';
    this.whatsapp_daftar_penerima_used_checkbox = '[data-testid="whatsapp-bulk-delete__checkbox__select-used-by-other"]';
    this.whatsapp_daftar_penerima_used_text = '[data-testid="whatsapp-bulk-delete__checkbox__select-used-by-other__text"]';
    this.whatsapp_daftar_penerima_delete_checkbox = '[data-testid="whatsapp-bulk-delete__checkbox__select-all"]';
    this.whatsapp_daftar_penerima_delete_text = '[data-testid="whatsapp-bulk-delete__checkbox__select-all__text"]';
    this.whatsapp_daftar_penerima_delete_now = '[data-testid="whatsapp-bulk-delete__button__delete-now"]';
    this.whatsapp_daftar_penerima_delete_cancel = '[data-testid="whatsapp-bulk-delete__button__cancel"]';
    // Pagination Daftar Penerima (SAAS-4415)
    this.whatsapp_penerima_page_current = '[data-testid="whatsapp-recipient-list-popup__index"]';
    this.whatsapp_penerima_page_arrow_left = '[data-testid="whatsapp-recipient-list-popup__arrow__previous"]';
    this.whatsapp_penerima_page_arrow_right = '[data-testid="whatsapp-recipient-list-popup__arrow__next"]';
}

async validateDisclaimerPromosiWhatsapp(visibility='visible') {
    const title = 'Disclaimer';
    const content = 'Fitur promosi whatsapp ini hanya menonjolkan aspek marketing atau pemasaran. Pengguna dengan ini menyatakan bahwa Pengguna akan menanggung sendiri serta membebaskan (Kami atau PT Melaka Commerce Technologies) dari segala risiko yang mungkin timbul dari penggunaan fitur marketing atau pemasaran melalui whatsapp.'
    const disclaimer ='*Disclaimer hanya muncul sekali';

    await this.page.waitForTimeout(1000);

    if (visibility === 'visible') {
        // Validate disclaimer popup
        await this.page.waitForSelector(this.whatsapp_tnc_title);
        await expect(this.page.locator(this.whatsapp_tnc_title)).toHaveText(title);
        await expect(this.page.locator(this.whatsapp_tnc_desc)).toHaveText(content);
        await expect(this.page.locator(this.whatsapp_tnc_desc_disclaimer)).toHaveText(disclaimer);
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

async validateRecipientSharedWithOtherState(state, phone) {
    if (state) {
        await expect(this.page.locator(this.whatsapp_daftar_penerima_number)).toHaveText(phone);
        await expect(this.page.locator(this.whatsapp_daftar_penerima_shared)).toHaveText('Nomor ini digunakan oleh pengguna lainnya');
    } else {
        await expect(this.page.locator(this.whatsapp_daftar_penerima_shared)).not.toBeVisible();
    }
}

async validateRecipientListPage(label, total, name, phone) {
    await expect(this.page.locator(this.whatsapp_daftar_penerima_title)).toHaveText('Daftar Penerima');
    await expect(this.page.locator(this.whatsapp_daftar_penerima_close_icon)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_daftar_penerima_label)).toHaveText(label);
    await expect(this.page.locator(this.whatsapp_daftar_penerima_delete_button)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_daftar_penerima_header)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_daftar_penerima_total)).toHaveText('Total: ' + total);

    for (let amount = 1; amount <= total; amount++) {
        await expect(this.page.locator(this.whatsapp_daftar_penerima_name + '['+amount+']')).toHaveText(name);
        await expect(this.page.locator(this.whatsapp_daftar_penerima_number + '['+amount+']')).toHaveText(phone);
    }
}

async clickAgreeDisclaimerPromosiWhatsapp() {
    try{
        await this.page.waitForSelector(this.whatsapp_tnc_button,{timeout:5000});
        const whatsappTncPopupVisible = await this.page.locator(this.whatsapp_tnc_button).isVisible();
        if (whatsappTncPopupVisible) {
            await this.page.waitForSelector(this.whatsapp_tnc_button,{timeout:2000});
            // Click agree button
            await this.page.click(this.whatsapp_tnc_button);
        }
    } catch (error) {
        console.log("No whatsapp tnc popup");
    }
    
}

async clickDeleteOnDaftarPenerima() {
    await this.page.click(this.whatsapp_daftar_penerima_delete_button, {timeout:5000});
}

async clickCloseOnDaftarPenerima() {
    await this.page.click(this.whatsapp_daftar_penerima_close_icon, {timeout:5000});
}

async validateDeleteRecipientPopup() {
    await expect(this.page.locator(this.whatsapp_daftar_penerima_hapus_title)).toHaveText('Hapus Daftar Penerima', {timeout:5000});
    await expect(this.page.locator(this.whatsapp_daftar_penerima_pilih_kategori)).toHaveText('Pilih kategori nomor untuk dihapus.');
    await expect(this.page.locator(this.whatsapp_daftar_penerima_used_checkbox)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_daftar_penerima_used_text)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_daftar_penerima_delete_checkbox)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_daftar_penerima_delete_text)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_daftar_penerima_delete_now)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_daftar_penerima_delete_cancel)).toBeVisible();
}

async deleteNowAllRecipient() {
    await this.page.click(this.whatsapp_daftar_penerima_delete_checkbox, {timeout:3000});
    await this.page.click(this.whatsapp_daftar_penerima_delete_now, {timeout:3000});
}

async deleteButCancelAllRecipient() {
    await this.page.click(this.whatsapp_daftar_penerima_delete_checkbox, {timeout:3000});
    await this.page.click(this.whatsapp_daftar_penerima_delete_cancel, {timeout:3000});
}

async validateSuccessDeleteRecipientNotif(label) {
    await expect(this.page.locator(this.whatsapp_success_notif)).toHaveText('Hapus seluruh daftar penerima & label ' + label +  ' berhasil!', {timeout:5000});
}

async validateRecipientLabelNotExist(label) {
    await expect(this.page.locator(this.whatsapp_penerima_card_value_dynamic + "/preceding-sibling::*/span[text()='"+label+"']")).not.toBeVisible();
}

async validateRecipientLabelExist(label) {
    await expect(this.page.locator(this.whatsapp_penerima_card_value_dynamic + "/preceding-sibling::*/span[text()='"+label+"']")).toBeVisible({timeout:5000});
}

async validateMarketplaceConnection() {
    const title = 'Koneksikan Toko Onlinemu Sekarang';
    const content = 'Koneksikan Toko Online Kamu dan langsung broadcast promomu.';

    await this.page.waitForTimeout(1000);
    await this.page.waitForSelector(this.no_marketplace_popup_title);
    await expect(this.page.locator(this.goto_mp_connection_image)).toBeVisible();
    await expect(this.page.locator(this.no_marketplace_popup_title)).toHaveText(title);
    await expect(this.page.locator(this.no_marketplace_popup_content)).toHaveText(content);
    await expect(this.page.locator(this.goto_mp_connection_button)).toBeEnabled();
}

async clickMarketplaceConnectionButton() {
    await this.page.click(this.goto_mp_connection_button);
    // await expect(this.page).toHaveURL(/.\/account\/marketplace-connections/)
    await expect(this.page).toHaveURL(/.\/marketplace-connections/)
}

async validatePromosiWhatsappHeader() {
    await expect(this.page.locator(this.breadcrumb_promosi_whatsapp+">> nth=0")).toHaveText("Promosi Saya");

    let flag = process.env[this.env+'_NEW_SIDE_MENU'];
    if (flag === 'TRUE'){
        // top of page
        await expect(this.page.locator(this.breadcrumb_promosi_whatsapp+">> nth=1")).toHaveText("Broadcast via Whatsapp");
    } else {
        // top of page
        await expect(this.page.locator(this.breadcrumb_promosi_whatsapp+">> nth=1")).toHaveText("Promosi Whatsapp");
    }

    await expect(this.page.locator(this.whatsapp_kirim_promo_desc)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_promosi_whatsapp_title)).toBeVisible();

    // Validate if showing quota exist or empty
    if (await this.page.locator(this.whatsapp_kuota_nomor).isVisible()) {
        await expect(this.page.locator(this.whatsapp_kuota_nomor)).toBeVisible({timeout:5000});
    } else {
        await this.page.waitForTimeout(1000);
        await expect(this.page.locator(this.whatsapp_kuota_kamu_habis_desc)).toBeVisible({timeout:10000});
    }
}

async remainingQuota() {
    let wa_quota = await this.page.textContent(this.whatsapp_kuota_nomor, {timeout:5000});
    wa_quota =  wa_quota.replace(/\D+/g, '');
    return wa_quota;
}

async expectReducedWhatsappQuota() {
    let wa_quota = await this.page.textContent(this.whatsapp_kuota_nomor, {timeout:5000});
    wa_quota =  wa_quota.replace(/\D+/g, '');
    let recipient_amount = await this.page.textContent(this.whatsapp_penerima_card_value, {timeout:5000});
    recipient_amount = recipient_amount.replace(/\D+/g, '');
    return wa_quota - recipient_amount;
}

async amountRecipient(label) {
    let amount_recipient = "//*[text()='"+label+"']/ancestor::*[contains(@class,'border')]/descendant::*[contains(@data-testid,'recipient-label')]";
    let stringValue = await this.page.textContent(amount_recipient, {timeout:5000});
    return stringValue.replace(/\D+/g, '');
}

async validateReducedWhatsappQuota(after_reduced) {
    // Need to wait 10 seconds for reduced whatsapp quota number to change
    await this.page.waitForTimeout(10000);
    await expect(this.page.locator(this.whatsapp_kuota_nomor)).toHaveText('Kuota ' + after_reduced + ' nomor', {timeout:1000});
}

async validatePromosiWhatsappPage() {
    await this.validatePromosiWhatsappHeader();
    await expect(this.page.locator(this.whatsapp_penerima_tab)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_promosi_tab)).toBeVisible();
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
}

async clickPromotionTab() {
    await this.page.click(this.whatsapp_promosi_tab, {timeout:5000});
}
async clickTambahPenerimaButton() {
    await this.page.click(this.whatsapp_tambah_penerima_button, {timeout:5000});
}

async selectAllRecipient(amountLabel, amountRecipient) {
    await this.page.click(this.whatsapp_pilih_semua_checkbox, {timeout:5000});
}
async validateSelectedLabelRecipient(label) {
    await expect(this.page.locator(this.whatsapp_penerima_label_terpilih_value)).toHaveText(label, {timeout:5000});
}

async validateSelectedLabelAndRecipientTotal(label, recipient) {
    await expect(this.page.locator(this.whatsapp_penerima_label_terpilih_value)).toHaveText(label, {timeout:5000});
    await expect(this.page.locator(this.whatsapp_penerima_total_penerima_value)).toHaveText(recipient);
}

async selectTotalLabelRecipientToBroadcast(amount) {
    await this.page.waitForTimeout(1000);

    while (amount > 0) {
        await this.page.click(this.whatsapp_penerima_card_checkbox_dynamic + '['+amount+']', {timeout:5000});
        amount--;
    }
}

async selectTotalRecipientToBroadcast(amount) {
    await this.page.waitForTimeout(1000);

    while (amount > 0) {
        await this.page.click(this.whatsapp_penerima_card_checkbox_dynamic + '['+amount+']', {timeout:1000});
        amount--;
    }
}

async validateWhatsappQuotaState(state) {
    if (state) {
        await expect(this.page.locator(this.whatsapp_kuota_nomor)).toContainText(/Kuota\s\d{1,4}\snomor/);
    } else {
        await expect(this.page.locator(this.whatsapp_kuota_kamu_habis_desc)).toHaveText('Kuota Kamu habis, harap hubungi Admin Melaka untuk mengisi kuota kembali. Melaka: Penyedia Solusi Bisnis Resmi WhatsAppHubungi Admin Melaka', {timeout:5000});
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
            await expect(this.page.locator(this.whatsapp_penerima_card_checkbox_dynamic + '['+amount+']')).toBeEnabled({timeout:1000});
        } else {
            await expect(this.page.locator(this.whatsapp_penerima_card_checkbox_dynamic + '['+amount+']')).toBeDisabled({timeout:1000});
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

async validateSaveBroadcastSetting(state) {
    if (state) {
        await expect(this.page.locator(this.whatsapp_success_notif)).toHaveText('Pengaturan promosi berhasil disimpan!', {timeout:5000});
    } else {
        await expect(this.page.locator(this.whatsapp_failed_notif)).toHaveText('Pengaturan gagal disimpan, silakan coba lagi!', {timeout:5000});
    }
}

async getTotalLabel() {
    let stringValue = await this.page.textContent(this.whatsapp_total_label_value, {timeout:5000});
    return stringValue.replace(/\D+/g, '');
}

async clickLihatLabel(index) {
    await this.page.locator(this.whatsapp_penerima_label_lihat_button + '['+index+']', {timeout:5000}).click();
}

async lihatCertainLabel(label) {
    await this.page.waitForTimeout(5000);

    let certain_label = "//*[text()='"+label+"']/ancestor::*[contains(@class,'border')]/descendant::*[contains(@data-testid,'button__recipient')]";
    for (let a = await this.getTotalLabel(); a > 0 && !await this.page.locator(certain_label).isVisible(); a--) {
        await this.listRecipientClickArrow('right', {timeout:3000});
    }

    await this.page.locator(certain_label, {timeout:5000}).click();
}

async selectCertainLabel(label) {
    await this.page.locator('//*[contains(text(), "'+label+'")]' + this.whatsapp_penerima_label_selected_dyanmic, {timeout:5000}).click();
}

async getNamaLabel(index) {
    return await this.page.textContent(this.whatsapp_daftar_penerima_label_value + '['+index+']', {timeout: 5000});
}

async getNumberDaftarPenerima(index) {
    let stringValue = await this.page.textContent(this.whatsapp_penerima_card_value_dynamic + '['+index+']', {timeout:5000});
    return stringValue.replace(/\D+/g, '');
}

async getTotalPenerima() {
    let stringValue = await this.page.textContent(this.whatsapp_daftar_penerima_total, {timeout:5000});
    return stringValue.replace(/\D+/g, '');
}

async validateRecipientListElements(label, amount) {
    await expect(this.page.locator(this.whatsapp_daftar_penerima_title)).toBeVisible({timeout:5000});
    await expect(this.page.locator(this.whatsapp_daftar_penerima_close_icon)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_daftar_penerima_label)).toBeVisible();
    // await expect(this.page.locator(this.whatsapp_daftar_penerima_delete_button)).toBeVisible(); for release 3
    await expect(this.page.locator(this.whatsapp_daftar_penerima_header)).toBeVisible();
    await expect(this.page.locator(this.whatsapp_daftar_penerima_total)).toBeVisible();
    await expect(await this.page.textContent(this.whatsapp_daftar_penerima_label)).toEqual(label);
    await expect(await this.getTotalPenerima()).toEqual(amount);

    for (let a = 0; amount > a; amount--) {
        await expect(this.page.locator(this.whatsapp_daftar_penerima_name + '['+amount+']')).toBeVisible({timeout:1000});
        await expect(this.page.locator(this.whatsapp_daftar_penerima_number + '['+amount+']')).toBeVisible;
    }
}

async validateListRecipientCurrentPage(currentPage) {
    await expect(this.page.locator(this.whatsapp_penerima_page_current + ' span:visible')).toHaveText(currentPage);
}

async validateListRecipientArrowState(direction, state) {
    if (state.toLowerCase() === 'enabled') {
        if (direction.toLowerCase() === 'left') {
            await expect(this.page.locator(this.whatsapp_penerima_page_arrow_left)).toBeEnabled();
        } else {
            await expect(this.page.locator(this.whatsapp_penerima_page_arrow_right)).toBeEnabled();
        }
    } else {
        if (direction.toLowerCase() === 'left') {
            await expect(this.page.locator(this.whatsapp_penerima_page_arrow_left)).toBeDisabled();
        } else {
            await expect(this.page.locator(this.whatsapp_penerima_page_arrow_right)).toBeDisabled();
        }
    }
}

async listRecipientClickArrow(direction) {
    if (direction.toLowerCase() === 'left') {
        await this.page.click(this.whatsapp_penerima_page_arrow_left, {timeout:1000});
    } else {
        await this.page.click(this.whatsapp_penerima_page_arrow_right, {timeout:1000});
    }
}

}
module.exports = {PromotionWhatsappPage};