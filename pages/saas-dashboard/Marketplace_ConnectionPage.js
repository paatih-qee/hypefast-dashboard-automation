const { expect } = require("@playwright/test");

class MarketplaceConnectionPage {
constructor(page) {
    this.page = page;
    // snackbar
    this.snackbar_positive = '[data-testid="marketplace-connection__snackbar__positive"]';
    this.snackbar_negative= '[data-testid="marketplace-connection__snackbar__negative"]';
    this.snackbar_message_text= '[data-testid="marketplace-connection__text__snackbar-message"]';
    // verification notification bar
    this.kirim_link_verifikasi_email_notification_bar_title = '[data-testid="marketplace-connection__text__notification-bar-title"]'
    this.kirim_link_verifikasi_email_notification_bar_subtitle = '[data-testid="marketplace-connection__text__notification-bar-subtitle"]'
    this.kirim_link_verifikasi_email_notification_bar_title = '[data-testid="marketplace-connection__link__notification-bar-link"]'
    // Koneksi toko online page
    this.marketplace_connection_title = '[data-testid="marketplace-connection__text__title"]';
    this.marketplace_connection_subtitle = '[data-testid="marketplace-connection__text__subtitle"]';
    this.add_new_marketplace_button = '[data-testid="marketplace-connection__button__add-new-marketplace]';
    // marketplace connection list section
    this.marketplace_connection_list_title = '[data-testid="marketplace-connection-list__text__title"]';
    this.marketplace_connection_list_total_marketplace = '[data-testid="marketplace-connection-list__text__total-marketplace"]';
    this.marketplace_connection_list_empty_marketplace_title = '[data-testid="marketplace-connection-list__text__empty-marketplace-info-title"]';
    this.marketplace_connection_list_empty_marketplace_subtitle = '[data-testid="marketplace-connection-list__text__empty-marketplace-info-subtitle"]';
    this.marketplace_connection_list_add_new_marketplace_button = '[data-testid="marketplace-connection-list__button__add-new-marketplace"]';
    // marketplace connection list header
    this.marketplace_connection_list_toko_online_header = '[data-testid="marketplace-connection-list__text__header-marketplace"]';
    this.marketplace_connection_list_toko_name_header = '[data-testid="marketplace-connection-list__text__header-marketplace-name"]';
    this.marketplace_connection_list_url_slug_header = '[data-testid="marketplace-connection-list__text__header-shop-url-slug"]';
    this.marketplace_connection_list_status_header = '[data-testid="marketplace-connection-list__text__header-status"]';
    this.marketplace_connection_list_action_header = '[data-testid="marketplace-connection-list__text__header-action"]';
    //  marketplace connection list
    this.marketplace_connection_list_toko_online = '[data-testid="marketplace-connection-list__text__marketplace"]';
    this.marketplace_connection_list_toko_name = '[data-testid="marketplace-connection-list__text__marketplace-name"]';
    this.marketplace_connection_list_url_slug = '[data-testid="marketplace-connection-list__text__shop-url-slug"]';
    this.marketplace_connection_list_copy_icon = '[data-testid="marketplace-connection-list__icon__copy-icon"]';
    this.marketplace_connection_list_status = '[data-testid="marketplace-connection-list__text__state"]';
    this.marketplace_connection_list_delete = '[data-testid="marketplace-connection-list__button__delete-action"]';
    // popup koneksikan toko online
    this.popup_marketplace_connection_title = '[data-testid="marketplace-connection-popup__text__title"]';
    this.popup_marketplace_connection_subtitle = '[data-testid="marketplace-connection-popup__text__subtitle"]';
    this.popup_marketplace_connection_toko_online_dropdown_label = '[data-testid="marketplace-connection-popup__text__marketplace-dropdown-label"]';
    this.popup_marketplace_connection_toko_online_dropdown = '[data-testid="marketplace-connection-popup__dropdown__marketplace-dropdown"]';
    this.popup_marketplace_connection_toko_online_dropdown_list_shopee = '[data-testid="marketplace-connection-popup__dropdown-list__shopee"]';
    this.popup_marketplace_connection_toko_online_dropdown_list_tokped = '[data-testid="marketplace-connection-popup__dropdown-list__tokopedia"]';
    this.popup_marketplace_connection_instruction_title = '[data-testid="marketplace-connection-popup__text__instruction-content]';
    this.popup_marketplace_connection_instruction_content = '[data-testid="marketplace-connection-popup__text__instruction-content"]';
    this.popup_marketplace_connection_label_shop_url = '[data-testid="marketplace-connection-popup__text__label-shop-url"]';
    this.popup_marketplace_connection_field_shop_url = '[data-testid="marketplace-connection-popup__field__shop-url"]';
    this.popup_marketplace_connection_field_error_text = '[data-testid="marketplace-connection-popup__field__shop-url__error"]';
    this.popup_marketplace_connection_warning_notification_bar = '[data-testid="marketplace-connection-popup__notification-bar__warning"]';
    this.popup_marketplace_connection_warning_notification_bar_title = '[data-testid="marketplace-connection-popup__text__warning-title"]';
    this.popup_marketplace_connection_warning_notification_bar_content = '[data-testid="marketplace-connection-popup__text__warning-content"]';
    this.popup_marketplace_connection_field_error_text = '[data-testid="marketplace-connection-popup__field__shop-url__error"]';
    this.popup_marketplace_connection_kembali_button= '[data-testid="marketplace-connection-popup__button__back]';
    this.popup_marketplace_connection_close_icon = '[data-testid="marketplace-connection-popup__icon__close]';
    this.popup_marketplace_connection_lanjutkan_button = '[data-testid="marketplace-connection-popup__button__continue-connection-process"]';
    // popup domain pernah terkoneksi
    this.popup_domain_already_connected_close_icon = '[data-testid="marketplace-connection-domain-popup__icon__domain-confirmation-close"]';
    this.popup_domain_already_connected_title = '[data-testid="marketplace-connection-domain-popup__text__domain-confirmation-title"]';
    this.popup_domain_already_connected_content = '[data-testid="marketplace-connection-domain-popup__text__domain-confirmation-content"]';
    this.popup_domain_already_connected_recheck_button = '[data-testid="marketplace-connection-domain-popup__button__recheck-domain"]';
    this.popup_domain_already_connected_cancel_button = '[data-testid="marketplace-connection-domain-popup__button__cancel-connection"]';
    // popup permintaan koneksi
    this.popup_connection_accepted_close_icon = '[data-testid="marketplace-connection-accepted-popup__icon__close"]';
    this.popup_connection_accepted_title = '[data-testid="marketplace-connection-accepted-popup__text__title"]';
    this.popup_connection_accepted_content = '[data-testid="marketplace-connection-accepted-popup__text__content"]';
    this.popup_connection_accepted_kembali_button = '[data-testid="marketplace-connection-accepted-popup__button__back"]';
    // hapus koneksi toko onlien
    this.popup_delete_connection_close_icon = '[data-testid="marketplace-connection-delete-popup__icon__close"]';
    this.popup_delete_connection_title = '[data-testid="marketplace-connection-delete-popup__text__title"]';
    this.popup_delete_connection_confirmation_message = '[data-testid="marketplace-connection-delete-popup__text__delete-confirmation-message"]';
    this.popup_delete_connection_hapus_button = '[data-testid="marketplace-connection-delete-popup__button__delete"]';
    this.popup_delete_connection_cancel_button = '[data-testid="marketplace-connection-delete-popup__button__cancel"]';
}

async verifyMarketplaceConnectionPage(){
    await this.page.waitForSelector(this.marketplace_connection_title);
    await expect(this.page.locator(this.marketplace_connection_title)).toHaveText('Koneksi Toko Online');
    await expect(this.page.locator(this.marketplace_connection_subtitle)).toHaveText('Toko online yang telah terkoneksi akan tampil disini.');
    await expect(this.page.locator(this.add_new_marketplace_button)).toBeVisible();
}

async verifyMarketplaceConnectionListHeader(){
    await expect(this.page.locator(this.marketplace_connection_list_toko_online_header)).toHaveText('Toko Online');
    await expect(this.page.locator(this.marketplace_connection_list_toko_name_header)).toHaveText('Toko');
    await expect(this.page.locator(this.marketplace_connection_list_url_slug_header)).toHaveText('URL Slug Toko');
    await expect(this.page.locator(this.marketplace_connection_list_status_header)).toHaveText('Status');
    await expect(this.page.locator(this.marketplace_connection_list_action_header)).toHaveText('Aksi');
}

async verifyNoMarketplaceConnected(){
    // verify marketplace connection page header
    await this.verifyMarketplaceConnectionPage();
    // verify marketplace connection list title
    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Toko Online');
    await expect(this.page.locator(this.marketplace_connection_list_total_marketplace)).toHaveText('0 toko online sudah terkoneksi.');
    // verify no data
    await expect(this.page.locator(this.marketplace_connection_list_empty_marketplace_title)).toHaveText('Belum ada toko online terkoneksi')
    await expect(this.page.locator(this.marketplace_connection_list_empty_marketplace_subtitle)).toHaveText('Koneksikan toko online untuk menampilkan produkmu.')
    await expect(this.page.locator(this.marketplace_connection_list_add_new_marketplace_button)).toBeVisible();
    await expect(this.page.locator(this.marketplace_connection_list_toko_online)).not.toBeVisible();
}

async verifyMarketplaceNotConnected(marketplace_name){
    const name = marketplace_name == 'Shopee' ? 'Tokopedia' : 'Shopee';
    // verify marketplace connection page header
    await this.verifyMarketplaceConnectionPage();
    // count total marketplaces in list
    const has_data = await this.page.locator(this.marketplace_connection_list_toko_name).isVisible();
    if (has_data == true){
        let total_list = await this.page.locator(this.marketplace_connection_list_toko_name).count();
        // verify marketplace connection list title
        await expect(total_list).toBeLessThanOrEqual(1);
        await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Toko Online');
        await expect(this.page.locator(this.marketplace_connection_list_total_marketplace)).toHaveText('1 toko online sudah terkoneksi.');
        await expect(this.page.locator(this.marketplace_connection_list_toko_online)).toHaveText(name);

    } else {
        await this.verifyNoMarketplaceConnected();
    }
}

async verifyVerificationNotifiactionBar(){
    await this.page.waitForSelector(this.kirim_link_verifikasi_email_notification_bar_title);
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar_title)).toHaveText('Kamu belum melakukan verifikasi email.');
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar_subtitle)).toHaveText('Cek email yang kamu daftarkan dan lakukan verifikasi agar dapat menambah koneksi toko online.');
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar_link)).toHaveText('KIRIM ULANG LINK VERIFIKASI');
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar_link)).toBeEnabled();
}

async verifyMarketplaceConnectedforUnverifiedUser(){
    // verify verification notification bar
    await this.verifyVerificationNotifiactionBar();
    // verify marketplace connection page header
    await this.verifyMarketplaceConnectionPage();
    await expect(this.page.locator(this.add_new_marketplace_button)).toBeDisabled();
    await this.page.hover(this.add_new_marketplace_button);
    await expect(this.page.locator(this.add_new_marketplace_button)).toHaveText('Lakukan verifikasi akun Melaka untuk menambah toko online.');
    // verify marketplace connection list title
    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Toko Online');
    await expect(this.page.locator(this.marketplace_connection_list_total_marketplace)).toHaveText('0 toko online sudah terkoneksi.');
    // verify no data
    await expect(this.page.locator(this.marketplace_connection_list_empty_marketplace_title)).toHaveText('Belum ada toko online terkoneksi')
    await expect(this.page.locator(this.marketplace_connection_list_empty_marketplace_subtitle)).toHaveText('Koneksikan toko online untuk menampilkan produkmu.')
    await expect(this.page.locator(this.marketplace_connection_list_add_new_marketplace_button)).toBeDisabled();
    await expect(this.page.locator(this.marketplace_connection_list_toko_online)).not.toBeVisible();
    await this.page.hover(this.marketplace_connection_list_add_new_marketplace_button);
    await expect(this.page.locator(this.marketplace_connection_list_add_new_marketplace_button)).toHaveText('Lakukan verifikasi akun Melaka untuk menambah toko online.');
}

async clickAddNewConnection(){
    await this.page.waitForSelector(this.add_new_marketplace_button);
    await this.page.click(this.add_new_marketplace_button);
}

async clickAddNewConnectionFromBody(){
    await this.page.waitForSelector(this.marketplace_connection_list_add_new_marketplace_button);
    await this.page.click(this.marketplace_connection_list_add_new_marketplace_button);
}

async getMarketplaceList(){
    let marketplace_list = [];
    let total_list = await this.page.locator(this.marketplace_connection_list_toko_name).count();
    // get product name in list
    for (let i = 0; i < total_list; i++)  {
        marketplace_list.push(await this.page.locator(this.marketplace_connection_list_toko_name).nth(i).textContent());
    }
    return marketplace_list
}

async verifyListMarketplaceConnected(...marketplaces){
    // count total marketplaces in list
    let marketplace_list = await this.getMarketplaceList();
    let total_list = marketplace_list.count();
    // get marketplace list
    let total_connected = (total_list).toString();
    // verify marketplace connection list title
    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Toko Online');
    await expect(this.page.locator(this.marketplace_connection_list_total_marketplace)).toHaveText(total_connected+' toko online sudah terkoneksi.');
    // verify marketplace connection page header
    await this.verifyMarketplaceConnectionListHeader();
    // verify marketplace lists
    for (let i = 0; i < marketplace_list.length; x++)  {
        let index = marketplace_list.indexOf(await marketplaces[i].name);
        await expect(this.page.locator(this.marketplace_connection_list_toko_online).nth(index)).toHaveText(await marketplaces[i].name);
        await expect(this.page.locator(this.marketplace_connection_list_toko_name).nth(index)).toHaveText(await marketplaces[i].shop_name);
        await expect(this.page.locator(this.marketplace_connection_list_url_slug).nth(index)).toHaveText(await marketplaces[i].url);
        await expect(this.page.locator(this.marketplace_connection_list_copy_icon).nth(index)).toBeEnabled();
        await expect(this.page.locator(this.marketplace_connection_list_status).nth(index)).toHaveText('Terkoneksi');
        await expect(this.page.locator(this.marketplace_connection_list_delete).nth(index)).toBeEnabled();
    }
}

async verifyTokopediaStatusInProcess(shop_name,url){
    // count total marketplaces in list
    let marketplaces = await this.page.locator(this.marketplace_connection_list_toko_name);
    let total_list = marketplaces.count();
    let total_connected = (total_list - 1).toString();
    let index = marketplaces.indexOf('Tokopedia');
    // verify marketplace connection list title
    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Toko Online');
    await expect(this.page.locator(this.marketplace_connection_list_total_marketplace)).toHaveText(total_connected+' toko online sudah terkoneksi.');
    // verify marketplace connection page header
    await this.verifyMarketplaceConnectionListHeader();
    // verify tokopedia in process
    await expect(this.page.locator(this.marketplace_connection_list_toko_online).nth(index)).toHaveText('Tokopedia');
    await expect(this.page.locator(this.marketplace_connection_list_toko_name).nth(index)).toHaveText(shop_name);
    await expect(this.page.locator(this.marketplace_connection_list_url_slug).nth(index)).toHaveText(url);
    await expect(this.page.locator(this.marketplace_connection_list_copy_icon).nth(index)).toBeEnabled();
    await expect(this.page.locator(this.marketplace_connection_list_status).nth(index)).toHaveText('Dalam Proses');
    await expect(this.page.locator(this.marketplace_connection_list_delete).nth(index)).toBeDisabled();
}

// popup add connection page
async verifyFirstDisplayAddConnectionPopup(){
    await this.page.waitForSelector(this.popup_marketplace_connection_title);
    await expect(this.page.locator(this.popup_marketplace_connection_title)).toHaveText('Koneksi Toko Online');
    await expect(this.page.locator(this.popup_marketplace_connection_subtitle)).toHaveText('Toko online apa yang mau kamu koneksikan?');
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown)).toBeVisible();
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
}

async selectTokopediaChannel(){
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown_list_tokped);
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown)).toContainText('Tokopedia');
}

async selectShopeeChannel(){
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown_list_shopee);
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown)).toContainText('Shopee');
}

async verifyBothTokopediaAndShopeeOptionEnableToBeAdded(){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_list_shopee)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_list_tokped)).toBeEnabled();
}

async verifyOnlyTokopediaOptionEnableToBeAdd(){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_list_shopee)).toBeDisabled();
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_list_tokped)).toBeEnabled();
}

async verifyOnlyShopeeOptionEnableToBeAdd(){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_list_shopee)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_list_tokped)).toBeDisabled();
}

async verifyNoMarketplaceOptionEnableToBeAdd(){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_list_shopee)).toBeDisabled();
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_list_tokped)).toBeDisabled();
}

async verifyAddTokopediaInstruction(){
    const instruction = `1. Pilih Tokopedia sebagai Toko Online
     2. Tambahkan akun Tokopedia dengan mengisi domain toko. Contoh: https://tokopedia.com/tokosaya, ini merupakan domain tokonya.
     3. Setelah berhasil, tunggu Email konfirmasi dari Tokopedia dan lakukan konfirmasi.`
    // verify instruction
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_title)).toHaveText('Instruksi Koneksi Tokopedia');
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_content)).toHaveText(instruction);
}

async verifyShopeeTokopediaInstruction(){
    const instruction = `1. Pilih Shopee sebagai Toko Online
    2. Pilih “Lanjutkan Proses Koneksi.”
    3. Kamu akan diarahkan ke halaman Shopee, harap Login dan lakukan proses Otorisasi dari Shopee.
    4. Koneksi selesai.`
    // verify instruction
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_title)).toHaveText('Instruksi Koneksi Shopee');
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_content)).toHaveText(instruction);
}

async verifyAddTokopediaWarningNotificationBar(){
    const warning_content = `Pastikan toko Tokopedia yang kamu pilih adalah Power Merchant
    atau Official Store, serta tidak terkoneksi dengan omnichannel lain.`
    // verify warning
    await expect(this.page.locator(this.popup_marketplace_connection_warning_notification_bar)).toBeVisible();
    await expect(this.page.locator(this.popup_marketplace_connection_warning_notification_bar_title)).toHaveText('Catatan penting!');
    await expect(this.page.locator(this.popup_marketplace_connection_warning_notification_bar_content)).toHaveText(warning_content);
}

async verifyDomainConfirmationPopup(){
    const popup_content = `Harap pastikan domain toko Tokopedia-mu belum pernah dikoneksikan di akun Melaka sebelumnya.`
    // verify warning
    await expect(this.page.locator(this.popup_domain_already_connected_close_icon)).toBeVisible();
    await expect(this.page.locator(this.popup_domain_already_connected_title)).toHaveText('Domain toko sudah pernah terkoneksi!');
    await expect(this.page.locator(this.popup_domain_already_connected_content)).toHaveText(popup_content);
    await expect(this.page.locator(this.popup_domain_already_connected_recheck_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_domain_already_connected_cancel_button)).toBeEnabled();
}

async addValidTokopediaConnection(url){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.selectTokopediaChannel();
    await this.verifyAddTokopediaInstruction();
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // add valid url
    await expect(this.page.locator(this.popup_marketplace_connection_label_shop_url)).toHaveText('Domain Toko Tokopedia');
    await this.page.fill(this.popup_marketplace_connection_field_shop_url, url);
    await this.page.locator(this.popup_marketplace_connection_field_shop_url).press('Enter');
    // validate warning message
    await this.verifyAddTokopediaWarningNotificationBar();
    // validate button enable
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // click lanjutkan button
    // await this.page.click(this.popup_marketplace_connection_lanjutkan_button);
}

async validateTokopediaRequestConfirmationPopup(){
    const popup_content = `Permintaan koneksi sedang diproses. Silakan lakukan konfirmasi melalui email toko terdaftar yang dikirim oleh Tokopedia dalam 1x24 jam.`
    // verify warning
    await expect(this.page.locator(this.popup_connection_accepted_close_icon)).toBeVisible();
    await expect(this.page.locator(this.popup_connection_accepted_title)).toHaveText('Domain toko sudah pernah terkoneksi!');
    await expect(this.page.locator(this.popup_connection_accepted_content)).toHaveText(popup_content);
    await expect(this.page.locator(this.popup_connection_accepted_kembali_button)).toBeEnabled();
    // back to marketplace connection page
    await this.page.click(this.popup_connection_accepted_kembali_button);
    await this.verifyMarketplaceConnectionPage();
    await this.verifyTokopediaStatusInProcess();
}

async cancelAddValidTokopediaConnection(url){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.selectTokopediaChannel();
    await this.verifyAddTokopediaInstruction();
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // add valid url
    await expect(this.page.locator(this.popup_marketplace_connection_label_shop_url)).toHaveText('Domain Toko Tokopedia');
    await this.page.fill(this.popup_marketplace_connection_field_shop_url, url);
    await this.page.locator(this.popup_marketplace_connection_field_shop_url).press('Enter');
    // validate warning message
    await this.verifyAddTokopediaWarningNotificationBar();
    // validate button enable
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // click kembali button
    await this.page.click(this.popup_marketplace_connection_kembali_button);
    // back to marketplace connection page
    await this.verifyMarketplaceConnectionPage();
}

async addIncorrectURLTokopediaConnection(){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.selectTokopediaChannel();
    await this.verifyAddTokopediaInstruction();
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // add incorrect url
    await expect(this.page.locator(this.popup_marketplace_connection_label_shop_url)).toHaveText('Domain Toko Tokopedia');
    // blank url
    await this.page.fill(this.popup_marketplace_connection_field_shop_url, '');
    await this.page.locator(this.popup_marketplace_connection_field_shop_url).press('Enter');
    await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).toHaveText('Wajib diisi.');
    await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).toHaveAttribute('class', /text-red-R700/);
    // invalid url
    await this.page.fill(this.popup_marketplace_connection_field_shop_url, 'domaintokopanjanglebihdari30karakterini');
    await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).toHaveText('Domain maks. 30 karakter, boleh terdiri dari a-z, 0-9, tanda minus (-), dan underscore (_).');
    await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).toHaveAttribute('class', /text-grey-R700/);
    await this.page.locator(this.popup_marketplace_connection_field_shop_url).press('Enter');
    await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).toHaveText('Domain maks. 30 karakter, boleh terdiri dari a-z, 0-9, tanda minus (-), dan underscore (_).');
    await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).toHaveAttribute('class', /text-red-R700/);
    // validate warning message
    await this.verifyAddTokopediaWarningNotificationBar();
    // validate button still disable
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // click kembali button
    await this.page.click(this.popup_marketplace_connection_kembali_button);
    // back to marketplace connection page
    await this.verifyMarketplaceConnectionPage();
}

async addAndRecheckAlreadyUsedURLTokopediaConnection(){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.selectTokopediaChannel();
    await this.verifyAddTokopediaInstruction();
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // add already used url
    await expect(this.page.locator(this.popup_marketplace_connection_label_shop_url)).toHaveText('Domain Toko Tokopedia');
    await this.page.fill(this.popup_marketplace_connection_field_shop_url, 'tokousedbyother');
    await this.page.locator(this.popup_marketplace_connection_field_shop_url).press('Enter');
    // validate warning message
    await this.verifyAddTokopediaWarningNotificationBar();
    // validate button still disable
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // click lanjutkan button
    await this.page.click(this.popup_marketplace_connection_lanjutkan_button);
    // validate domain confirmation popup
    await this.verifyDomainConfirmationPopup();
    // recheck domain url
    await this.page.click(this.popup_domain_already_connected_recheck_button);
    // back to marketplace connection popup
    await this.page.waitForSelector(this.popup_marketplace_connection_field_shop_url);
    await expect(this.page.locator(this.popup_marketplace_connection_field_shop_url)).toHaveText('https://tokopedia.com/tokousedbyother')
    await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).toHaveText('Pastikan domain belum pernah terkoneksi sebelumnya.');
    await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).toHaveAttribute('class', /text-red-R700/);
}

async addAndCancelAlreadyUsedURLTokopediaConnection(){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.selectTokopediaChannel();
    await this.verifyAddTokopediaInstruction();
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // add already used url
    await expect(this.page.locator(this.popup_marketplace_connection_label_shop_url)).toHaveText('Domain Toko Tokopedia');
    await this.page.fill(this.popup_marketplace_connection_field_shop_url, 'tokousedbyother');
    await this.page.locator(this.popup_marketplace_connection_field_shop_url).press('Enter');
    // validate warning message
    await this.verifyAddTokopediaWarningNotificationBar();
    // validate button still disable
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // click lanjutkan button
    await this.page.click(this.popup_marketplace_connection_lanjutkan_button);
    // validate domain confirmation popup
    await this.verifyDomainConfirmationPopup();
    // cancel to connect marketplace
    await this.page.click(this.popup_domain_already_connected_cancel_button);
    // back to marketplace connection page
    await this.verifyMarketplaceConnectionPage();
}

async addShopeeConnection(){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.selectShopeeChannel();
    await this.verifyAddShopeeInstruction();
    // validate button enable
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // click lanjutkan button
    await this.page.click(this.popup_marketplace_connection_lanjutkan_button);
}

async verifyAddShopeeFailed(){
    await expect(this.page.locator(this.snackbar_message_text)).toHaveText('Koneksi gagal, toko sudah terkoneksi oleh akun Melaka lainnya.');
    await this.verifyMarketplaceNotConnected('Shopee');
}

async verifyAddShopeeFailedAlreadyUsed(){
    await expect(this.page.locator(this.snackbar_message_text)).toHaveText('Koneksi gagal, toko sudah terkoneksi oleh akun Melaka lainnya.');
    await this.verifyMarketplaceNotConnected('Shopee');
}

async verifyAddShopeeSuccess(marketplace){
    await expect(this.page.locator(this.snackbar_message_text)).toHaveText('Shopee berhasil terkoneksi!');
    await this.verifyListMarketplaceConnected(marketplace);
}

async cancelAddShopeeConnection(){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.selectShopeeChannel();
    await this.verifyAddShopeeInstruction();
    // validate button enable
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // click kembali button
    await this.page.click(this.popup_marketplace_connection_kembali_button);
}

async cancelAddShopeeConnectionCloseIcon(){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.selectShopeeChannel();
    await this.verifyAddShopeeInstruction();
    // validate button enable
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // click kembali button
    await this.page.click(this.popup_marketplace_connection_close_icon);
}

async deleteConnection(marketplace){
    // count total marketplaces in list
    let marketplace_list = await this.getMarketplaceList();
    let total_list = marketplace_list.count();
    let total_connected = (total_list).toString();
    // verify marketplace connection list title
    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Toko Online');
    await expect(this.page.locator(this.marketplace_connection_list_total_marketplace)).toHaveText(total_connected+' toko online sudah terkoneksi.');
    let index = marketplace_list.indexOf(await marketplace.name);
    await this.page.click(this.marketplace_connection_list_delete).nth(index);
    // validate pop up delete
    await this.validatePopUpDelete();
}

async clickHapusOnPopUpDelete(){
    await this.page.click(this.popup_delete_connection_hapus_button);
}

async validateDeleteSuccess(marketplace){
    await expect(this.page.locator(this.snackbar_message_text)).toHaveText('Toko online berhasil dihapus!');
    await this.verifyMarketplaceNotConnected(marketplace.name);
}

async validateDeleteFailedCommon(marketplace){
    await expect(this.page.locator(this.snackbar_message_text)).toHaveText('Toko online gagal dihapus!');
    // validate data is not deleted
    let index = marketplace_list.indexOf(await marketplace.name);
    await expect(this.page.locator(this.marketplace_connection_list_toko_online).nth(index)).toHaveText(marketplace.name);
    await expect(this.page.locator(this.marketplace_connection_list_toko_name).nth(index)).toHaveText(marketplace.shop_name);
    await expect(this.page.locator(this.marketplace_connection_list_url_slug).nth(index)).toHaveText(marketplace.url);
    await expect(this.page.locator(this.marketplace_connection_list_copy_icon).nth(index)).toBeEnabled();
    await expect(this.page.locator(this.marketplace_connection_list_status).nth(index)).toHaveText('Terkoneksi');
    await expect(this.page.locator(this.marketplace_connection_list_delete).nth(index)).toBeEnabled();
}

async validateDeleteFailedActivePromotion(marketplace){
    await expect(this.page.locator(this.snackbar_message_text)).toHaveText('Tidak dapat menghapus toko online dengan produk yang sedang terdaftar dalam promosi.');
    // validate data is not deleted
    let index = marketplace_list.indexOf(await marketplace.name);
    await expect(this.page.locator(this.marketplace_connection_list_toko_online).nth(index)).toHaveText(marketplace.name);
    await expect(this.page.locator(this.marketplace_connection_list_toko_name).nth(index)).toHaveText(marketplace.shop_name);
    await expect(this.page.locator(this.marketplace_connection_list_url_slug).nth(index)).toHaveText(marketplace.url);
    await expect(this.page.locator(this.marketplace_connection_list_copy_icon).nth(index)).toBeEnabled();
    await expect(this.page.locator(this.marketplace_connection_list_status).nth(index)).toHaveText('Terkoneksi');
    await expect(this.page.locator(this.marketplace_connection_list_delete).nth(index)).toBeEnabled();
}

async validateCancelDelete(marketplace){
    let marketplace_list = await this.getMarketplaceList();;
    let total_list = marketplace_list.count();
    let total_connected = (total_list).toString();
    // verify marketplace connection list title
    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Toko Online');
    await expect(this.page.locator(this.marketplace_connection_list_total_marketplace)).toHaveText(total_connected+' toko online sudah terkoneksi.');
    let index = marketplace_list.indexOf(await marketplace.name);
    await this.page.click(this.marketplace_connection_list_delete).nth(index);
    //validate delete popup
    await this.validatePopUpDelete();
    await this.page.click(this.popup_delete_connection_cancel_button);
    await this.page.click(this.marketplace_connection_list_delete).nth(index);
    await expect(this.page.locator(this.popup_delete_connection_cancel_button)).toBeEnabled()
    await this.page.click(this.popup_delete_connection_close_icon);
}

async validatePopUpDelete(){
    await expect(this.page.locator(this.popup_delete_connection_confirmation_message)).toHaveText('Pastikan produk toko online terpilih tidak termasuk dalam promosi apapun, harap diingat juga bahwa seluruh data produk dan stok akan terhapus juga dan tidak dapat dikembalikan lagi ke pengaturan awal, tetap lanjut hapus?');
    await expect(this.page.locator(this.popup_delete_connection_hapus_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_delete_connection_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_delete_connection_close_icon)).toBeEnabled();
}

}

module.exports = {MarketplaceConnectionPage};