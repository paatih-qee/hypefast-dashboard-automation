const { expect } = require("@playwright/test");
const { HomePage } = require("./HomePage");

class MarketplaceConnectionPage {
constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.home = new HomePage(this.page);
    // snackbar
    this.snackbar_positive = '[data-testid="marketplace-connection__snackbar__positive"]';
    this.snackbar_negative= '[data-testid="marketplace-connection__snackbar__negative"]';
    this.snackbar_message_text= '[data-testid="marketplace-connection__text__snackbar-message"]';
    // verification notification bar
    this.kirim_link_verifikasi_email_notification_bar_title = '[data-testid="marketplace-connection__notification-bar__title"]'
    this.kirim_link_verifikasi_email_notification_bar_subtitle = '[data-testid="marketplace-connection__notification-bar__content"]'
    this.kirim_link_verifikasi_email_notification_bar_link = '[data-testid="marketplace-connection__notification-bar__link"]'
    // Koneksi toko online page
    this.marketplace_connection_title = '[data-testid="marketplace-connection__text__title"]';
    this.marketplace_connection_subtitle = '[data-testid="marketplace-connection__text__subtitle"]';
    this.add_new_marketplace_button = '[data-testid="marketplace-connection__button__add-new-marketplace"]:visible';
    this.add_new_marketplace_tooltip= '[id="headlessui-popover-panel-\\:r7\\:"]';
    // marketplace connection list section
    this.marketplace_connection_list_title = '[data-testid="marketplace-connection-list__text__title"]:visible';
    this.marketplace_connection_list_total_marketplace = '[data-testid="marketplace-connection-list__text__total-marketplace"]:visible';
    this.marketplace_connection_list_empty_marketplace_title = '[data-testid="marketplace-connection-list__text__empty-marketplace-info-title"]:visible';
    this.marketplace_connection_list_empty_marketplace_subtitle = '[data-testid="marketplace-connection-list__text__empty-marketplace-info-subtitle"]:visible';
    this.marketplace_connection_list_add_new_marketplace_button = '[data-testid="marketplace-connection-list__button__add-new-marketplace"]:visible';
    // marketplace connection list header
    this.marketplace_connection_list_toko_online_header = '[data-testid="marketplace-connection-list__text__header-marketplace"]:visible';
    this.marketplace_connection_list_toko_name_header = '[data-testid="marketplace-connection-list__text__header-marketplace-name"]:visible';
    this.marketplace_connection_list_url_slug_header = '[data-testid="marketplace-connection-list__text__header-shop-url-slug"]:visible';
    this.marketplace_connection_list_status_header = '[data-testid="marketplace-connection-list__text__header-status"]:visible';
    this.marketplace_connection_list_action_header = '[data-testid="marketplace-connection-list__text__header-action"]:visible';
    //  marketplace connection list
    this.marketplace_connection_list_toko_online = '[data-testid="marketplace-connection-list__text__marketplace"]:visible';
    this.marketplace_connection_list_toko_name = '[data-testid="marketplace-connection-list__text__marketplace-name"]:visible';
    this.marketplace_connection_list_toko_name_first_index = '(//*[@data-testid="marketplace-connection-list__text__marketplace-name"])[1]'
    this.marketplace_connection_list_url_slug = '[data-testid="marketplace-connection-list__text__shop-url-slug"]:visible';
    this.marketplace_connection_list_copy_icon = '/ancestor::*[contains(@data-testid,"marketplace-connection-list")]/following-sibling::*[contains(@data-testid,"copy")]/descendant::button'
    this.marketplace_connection_list_status = '[data-testid="marketplace-connection-list__text__state"]:visible';
    this.marketplace_connection_list_action = '/ancestor::*[contains(@data-testid,"marketplace-connection-list")]/following-sibling::*[contains(@data-testid,"button__action")]/descendant::button';
    this.marketplace_connection_list_delete = '//*[@data-testid="marketplace-connection-list__text__delete"]/descendant::*[text()="Hapus"]';
    this.marketplace_connection_list_reconnect = '//*[@data-testid="marketplace-connection-list__text__reconnect"]/descendant::*[text()="Koneksi Ulang"]';
    this.marketplace_connection_list_warning_icon = '[data-testid="marketplace-connection-list__icon__warning-icon"]:visible';
    this.marketplace_connection_list_expired = '//*[contains(@data-testid,"marketplace-connection")]/following::*[text()="Kedaluwarsa"]'
    // popup koneksikan toko online
    this.popup_marketplace_connection_title = '[data-testid="marketplace-connection-popup__text__title"]';
    this.popup_marketplace_connection_subtitle = '[data-testid="marketplace-connection-popup__text__subtitle"]';
    this.popup_marketplace_connection_toko_online_dropdown_label = '[data-testid="marketplace-connection-popup__text__marketplace-dropdown-label"]';
    this.popup_marketplace_connection_toko_online_dropdown = '[data-testid="marketplace-connection-popup__dropdown__marketplace-dropdown"]';
    this.popup_marketplace_connection_toko_online_dropdown_list_shopee = '[data-testid="marketplace-connection-popup__dropdown-list__shopee"]';
    this.popup_marketplace_connection_toko_online_dropdown_list_tokped = '[data-testid="marketplace-connection-popup__dropdown-list__tokopedia"]';
    this.popup_marketplace_connection_toko_online_dropdown_list_tiktok = '[data-testid="marketplace-connection-popup__dropdown-list__tiktok"]';
    this.popup_marketplace_connection_instruction_title = '[data-testid="marketplace-connection-popup__text__instruction-title"]';
    this.popup_marketplace_connection_instruction_content = '[data-testid="marketplace-connection-popup__text__instruction-content"] > ul > li';
    this.popup_marketplace_connection_instruction_content_tiktok_1 = '//*[contains(text(), "Pilih TikTok Shop sebagai Toko Online")]';
    this.popup_marketplace_connection_instruction_content_tiktok_2 = '//*[contains(text(), "Pilih “Lanjutkan Proses Koneksi.”")]';
    this.popup_marketplace_connection_instruction_content_tiktok_3 = '//*[contains(text(), "Kamu akan diarahkan ke halaman TikTok Shop, harap Login dan ikuti proses dari TikTok Shop.")]';
    this.popup_marketplace_connection_instruction_content_tiktok_4 = '//*[contains(text(), "Koneksi selesai")]';
    this.popup_marketplace_connection_label_shop_url = 'text=URL Toko Tokopedia';
    this.popup_marketplace_connection_field_shop_url = '[data-testid="marketplace-connection-popup__field__shop-url"]';
    this.popup_marketplace_connection_field_error_text = '[data-testid="marketplace-connection-popup__field__shop-url__error"]';
    this.popup_marketplace_connection_warning_notification_bar = '[data-testid="marketplace-connection-popup__notification-bar__warning"]';
    this.popup_marketplace_connection_warning_notification_bar_title = '[data-testid="marketplace-connection-popup__notification-bar__warning__title"]';
    this.popup_marketplace_connection_warning_notification_bar_content = '[data-testid="marketplace-connection-popup__notification-bar__warning__content"]';
    this.popup_marketplace_connection_info_notification_bar_content= '[data-testid="marketplace-connection-popup__notification-bar__info__content"]';
    this.popup_marketplace_connection_field_error_text = '[data-testid="marketplace-connection-popup__field__shop-url__error"]';
    this.popup_marketplace_connection_kembali_button= '[data-testid="marketplace-connection-popup__button__back"]';
    this.popup_marketplace_connection_close_icon = '[data-testid="marketplace-connection-popup__close"]';
    this.popup_marketplace_connection_lanjutkan_button = '[data-testid="marketplace-connection-popup__button__continue-connection-process"]';
    // popup domain pernah terkoneksi
    this.popup_domain_already_connected_close_icon = '[data-testid="marketplace-connection-confirmation-popup__icon__close"]';
    this.popup_domain_already_connected_title = '[data-testid="marketplace-connection-confirmation-popup__text__title"]';
    this.popup_domain_already_connected_content = '[data-testid="marketplace-connection-confirmation-popup__text__content"]';
    this.popup_domain_already_connected_recheck_button = '[data-testid="marketplace-connection-confirmation-popup__button__recheck-domain"]';
    this.popup_domain_already_connected_cancel_button = '[test-id="marketplace-connection-confirmation-popup__button__cancel"]';
    // popup permintaan koneksi
    this.popup_connection_accepted_close_icon = '[data-testid="marketplace-connection-confirmation-popup__icon__close"]';
    this.popup_connection_accepted_title = '[data-testid="marketplace-connection-confirmation-popup__text__title"]';
    this.popup_connection_accepted_content = '[data-testid="marketplace-connection-confirmation-popup__text__content"]';
    this.popup_connection_accepted_kembali_button = '[data-testid="marketplace-connection-confirmation-popup__button__back"]';
    // hapus koneksi toko online
    this.popup_delete_connection_close_icon = '[data-testid="marketplace-connection-delete-popup__icon____close"]';
    this.popup_delete_connection_title = '[data-testid="marketplace-connection-delete-popup__text__title"]';
    this.popup_delete_connection_confirmation_message = '[data-testid="marketplace-connection-delete-popup__delete-confirmation-message"]';
    this.popup_delete_connection_hapus_button = '[data-testid="marketplace-connection-delete-popup__button__delete"]';
    this.popup_delete_connection_cancel_button = '[data-testid="marketplace-connection-delete-popup__button__cancel"]';
    this.popup_delete_connection_tiktok_connected_title = '[data-testid="marketplace-connection-delete-tiktok-connected-popup__text__title"]';
    this.popup_delete_connection_tiktok_connected_close_icon = '[data-testid="marketplace-connection-delete-tiktok-connected-popup__close"]';
    this.popup_delete_connection_tiktok_connected_notification_bar_tooltip_icon = '[data-testid="marketplace-connection-delete-tiktok-connected-popup__notification-bar__icon"]';
    this.popup_delete_connection_tiktok_connected_notification_bar_title = '[data-testid="marketplace-connection-delete-tiktok-connected-popup__notification-bar__title"]';
    this.popup_delete_connection_content_tiktok_connected_notification_bar = '[data-testid="marketplace-connection-delete-tiktok-connected-popup__notification-bar__content"]';
    this.popup_delete_connection_confirmation_message_tiktok_connected = '[data-testid="marketplace-connection-delete-tiktok-connected-popup__confirmation__message"]';
    this.popup_delete_connection_arahkan_button_tiktok_connected = '[data-testid="marketplace-connection-delete-tiktok-connected-popup__button__arahkan"]';
    this.popup_delete_connection_batalkan_button_tiktok_connected = '[data-testid="marketplace-connection-delete-tiktok-connected-popup__button__batalkan"]';
    // Melaka market connection banner
    this.melaka_market_banner_image = '[data-testid="melaka-market-banner__image__banner-img"]';
    this.melaka_market_banner_title = '[data-testid="melaka-market-banner__text__title"]';
    this.melaka_market_banner_description = '[data-testid="melaka-market-banner__text__description"]';
    this.melaka_market_banner_web_link = '[data-testid="melaka-market-banner__text-link__melaka-market"]';
    this.melaka_market_banner_request_link = '[data-testid="melaka-market-banner__text-link__request-connection"]';
    // Melaka market connection list
    this.melaka_market_connection_icon = '[data-testid="melaka-market-connection__icon__melaka-market"]';
    this.melaka_market_connection_title = '[data-testid="melaka-market-connection__text__melaka-market"]';
    this.melaka_market_connection_status = '[data-testid="melaka-market-connection__text__status"]';
    this.melaka_market_connection_remove_connection = '[data-testid="melaka-market-connection__icon__remove-connection"]';
    this.melaka_market_connection_brand_name_title = '[data-testid="melaka-market-connection__text__brand-name__label"]';
    this.melaka_market_connection_brand_name_value = '[data-testid="melaka-market-connection__text__brand-name__value"]';
    this.melaka_market_connection_see_marketplace = '[data-testid="melaka-market-connection__text__see-marketplace"]';
    // popup confirmation remove connection melaka market
    this.melaka_market_remove_connection_popup_title = '[data-testid="melaka-market-remove-connection-popup__text__title"]';
    this.melaka_market_remove_connection_popup_desc = '[data-testid="melaka-market-remove-connection-popup__text__description"]';
    this.melaka_market_remove_connection_popup_ask_admin = '[data-testid="melaka-market-remove-connection-popup__button__primary"]';
    this.melaka_market_remove_connection_popup_cancel= '[data-testid="melaka-market-remove-connection-popup__button__secondary"]';

    // placeholder for new automation schema
    // revamp multi connection marketplace
    // tokopedia connection section
    this.tokopedia_main_shop = '[data-testid="marketplace-connection__text__tokopedia-main-shop"]';
    this.tokopedia_second_shop = '[data-testid="marketplace-connection__text__tokopedia-second-shop"]';
    this.tokopedia_third_shop = '[data-testid="marketplace-connection__text__tokopedia-third-shop"]';
    // shopee connection marketplace
    this.shopee_main_shop = '[data-testid="marketplace-connection__text__shopee-main-shop"]';
    this.shopee_second_shop = '[data-testid="marketplace-connection__text__shopee-second-shop"]';
    this.shopee_third_shop = '[data-testid="marketplace-connection__text__shopee-third-shop"]';
    /**
     * add test id from previous code (that still used)
     * to make easier to cleanup
     *
     * create new test cases and using new label for story that impacted by new changes
     *
     */
    // list
    this.total_tiktok_connected = '[data-testid="marketplace-connection-list__total-connection__tiktok"]';
    this.max_tiktok_connected = '[data-testid="marketplace-connection-list__max-quota__tiktok"]';
    this.total_tokopedia_connected = '[data-testid="marketplace-connection-list__total-connection__tokopedia"]';
    this.max_tokopedia_connected = '[data-testid="marketplace-connection-list__max-quota__tokopedia"]';
    this.total_shopee_connected = '[data-testid="marketplace-connection-list__total-connection__shopee"]';
    this.max_shopee_connected = '[data-testid="marketplace-connection-list__max-quota__shopee"]';
    // Table Header
    this.connection_list_header = '[data-testid="marketplace-connection-list__text__header-marketplace"]';
    this.connection_list_header_shop_url = '[data-testid="marketplace-connection-list__text__header-shop-url-slug"]';
    this.connection_list_header_status = '[data-testid="marketplace-connection-list__text__header-status]"';
    this.connection_list_header_action = '[data-testid="marketplace-connection-list__text__header-action"]';
    //Table Body shopee
    this.connection_list_shopee_shop_name = '[data-testid="marketplace-connection-list__text__shopee_shop-name"]';
    this.connection_list_shopee_connected_date = '[data-testid="marketplace-connection-list__text__shopee_connected-date"]:visible';
    this.connection_list_shopee_mp_label = '[data-testid="marketplace-connection-list__text__shopee_marketplace-label"]';
    this.connection_list_shopee_expired_connection = '[data-testid="marketplace-connection-list__label__shopee_expired-connection"]';
    this.connection_list_shopee_primary = '[data-testid="marketplace-connection-list__label__shopee_primary-shop"]';
    this.connection_list_shopee_icon = '[data-testid="marketplace-connection-list__icon__shopee"]';
    this.connection_list_shopee_mp_status = '[data-testid="marketplace-connection-list__text__shopee_marketplace-status"]';
    this.connection_list_shopee_url = '[data-testid="marketplace-connection-list__text__shopee_shop-url-slug"]';
    this.connection_list_shopee_copy_url = '[data-testid="marketplace-connection-list__button__shopee_copy-url"]';
    this.connection_list_shopee_delete = '[data-testid="marketplace-connection-list__button__shopee_delete-connection"]:visible';
    this.connection_list_shopee_reconnect_mp = '[data-testid="marketplace-connection-list__button__shopee_reconnect-marketplace"]';
    //Table Body tokopedia
    this.connection_list_tokopedia_shop_name = '[data-testid="marketplace-connection-list__text__tokopedia_shop-name"]';
    this.connection_list_tokopedia_connected_date = '[data-testid="marketplace-connection-list__text__tokopedia_connected-date"]:visible';
    this.connection_list_tokopedia_mp_label = '[data-testid="marketplace-connection-popup__field__shop-label"]';
    this.connection_list_tokopedia_expired_connection = '[data-testid="marketplace-connection-list__label_tokopedia_expired-connection"]';
    this.connection_list_tokopedia_primary = '[data-testid="marketplace-connection-list__label__tokopedia_primary-shop"]';
    this.connection_list_tokopedia_icon = '[data-testid="marketplace-connection-list__icon__tokopedia"]';
    this.connection_list_tokopedia_mp_status = '[data-testid="marketplace-connection-list__text__tokopedia_marketplace-status"]';
    this.connection_list_tokopedia_url = '[data-testid="marketplace-connection-list__text__tokopedia_shop-url-slug"]';
    this.connection_list_tokopedia_copy_url = '[data-testid="marketplace-connection-list__button__tokopedia_copy-url"]';
    this.connection_list_tokopedia_delete = '[data-testid="marketplace-connection-list__button__tokopedia_delete-connection"]:visible';
    this.connection_list_tokopedia_reconnect_mp = '[data-testid="marketplace-connection-list__button__tokopedia_reconnect-marketplace"]';
    // table body tiktok
    this.connection_list_tiktok_shop_name = '[data-testid="marketplace-connection-list__text__tiktok_shop-name"]';
    this.connection_list_tiktok_connected_date = '[data-testid="marketplace-connection-list__text__tiktok_connected-date"]:visible';
    this.connection_list_tiktok_mp_label = '[data-testid="marketplace-connection-list__text__tiktok_marketplace-label"]';
    this.connection_list_tiktok_expired_connection = '[data-testid="marketplace-connection-list__label__tiktok_expired-connection"]';
    this.connection_list_tiktok_primary = '[data-testid="marketplace-connection-list__label__tiktok_primary-shop"]';
    this.connection_list_tiktok_icon = '[data-testid="marketplace-connection-list__icon__tiktok"]';
    this.connection_list_tiktok_mp_status = '[data-testid="marketplace-connection-list__text__tiktok_marketplace-status"]';
    this.connection_list_tiktok_url = '[data-testid="marketplace-connection-list__text__tiktok_shop-url-slug"]';
    this.connection_list_tiktok_copy_url = '[data-testid="marketplace-connection-list__button__tiktok_copy-url"]';
    this.connection_list_tiktok_delete = '[data-testid="marketplace-connection-list__button__tiktok_delete-connection"]:visible';
    this.connection_list_tiktok_reconnect_mp = '[data-testid="marketplace-connection-list__button__tiktok_reconnect-marketplace"]:visible';
    // add connection
    this.select_shopee_quota = '[data-testid="marketplace-connection-popuptext__shopee_and_quota-number"]';
    this.select_tokopedia_quota = '[data-testid="marketplace-connection-popuptext__tokopedia_and_quota-number"]';
    this.select_tiktok_quota = '[data-testid="marketplace-connection-popuptext__tiktok_and_quota-number"]';
    this.contact_admin_no_quota = '[data-testid="marketplace-connection-popuptext__contact-admin-desc"]';
    this.contact_admin_textlink = '[data-testid="marketplace-connection-popuptext__contact-admin-desc"]>span';
    // when having no connection new components
    this.koneksi_toko_online_title = '[data-testid = "marketplace-connection__text__title"]';
    this.koneksi_toko_online_subtitle = '[data-testid = "marketplace-connection__text__subtitle"]';
    this.pilih_toko_online_title = '[data-testid = "marketplace-connection__text__pilih-toko-online-title"]';
    this.pilih_toko_online_subtitle = '[data-testid = "marketplace-connection__text__pilih-toko-online-subtitle"]';
    this.select_shopee_to_connect_button = '[data-testid = "marketplace-option__img__shopee-icon"]';
    this.select_tokopedia_to_connect_button = '[data-testid = "marketplace-option__img__tokopedia-icon"]';
    this.select_tiktok_to_connect_button = '[data-testid = "marketplace-option__img__tiktok-icon"]';
    this.select_shopify_to_connect_button = '[data-testid = "marketplace-option__img__shopify-icon"]';
    this.select_blibli_to_connect_button = '[data-testid = "marketplace-option__img__income-icon"]';
    this.select_lazada_to_connect_button = '[data-testid = "marketplace-option__img__lazada-icon"]';
    this.cs_melaka_link = '[data-testid = "marketplace-connection__link__cs-melaka"]';
    this.add_chat_connection_button = '[data-testid="marketplace-connection-list__button__shopee_connect-marketplace"]';
    this.select_shop_container = '[data-testid="marketplace-option__div__marketplace-icon-container"]';
}

async verifyMarketplaceConnectionPage(){
    await this.page.waitForSelector(this.marketplace_connection_title);
    await expect(this.page.locator(this.marketplace_connection_title)).toHaveText('Koneksi Marketplace');
    await expect(this.page.locator(this.marketplace_connection_subtitle)).toHaveText('Toko online yang telah terkoneksi akan tampil disini.');
    try {
        await expect(this.page.locator(this.add_new_marketplace_button)).toBeVisible();
        console.log("read button on web format");
    } catch (err) {
        await expect(this.page.locator(this.marketplace_connection_list_add_new_marketplace_button)).toBeVisible();
        console.log("read button on phone format");
    }
    await expect(this.page).toHaveURL(/.*\/marketplace-connections/);
}

async verifyMarketplaceConnectionListHeader(){
    await expect(this.page.locator(this.marketplace_connection_list_toko_online_header)).toHaveText('Toko Online');
    //await expect(this.page.locator(this.marketplace_connection_list_toko_name_header)).toHaveText('Toko');
    await expect(this.page.locator(this.marketplace_connection_list_url_slug_header)).toHaveText('URL Slug Toko');
    await expect(this.page.locator(this.marketplace_connection_list_status_header+">> nth=0")).toHaveText('Status Manajemen Toko');
    await expect(this.page.locator(this.marketplace_connection_list_status_header+">> nth=1")).toHaveText('Status Manajemen Chat');
    await expect(this.page.locator(this.marketplace_connection_list_action_header)).toHaveText('Aksi');
}

async verifyNoMarketplaceConnected(){
    // verify marketplace connection page header
    await this.verifyMarketplaceConnectionPage();
    // verify marketplace connection list title
    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Marketplace');
    await expect(this.page.locator(this.marketplace_connection_list_total_marketplace)).toHaveText('0 toko online sudah terkoneksi');
    // verify no data
    await expect(this.page.locator(this.marketplace_connection_list_empty_marketplace_title)).toHaveText('Belum ada toko online terkoneksi')
    await expect(this.page.locator(this.marketplace_connection_list_empty_marketplace_subtitle)).toHaveText('Koneksikan toko online untuk menampilkan produkmu.')
    await expect(this.page.locator(this.marketplace_connection_list_toko_online)).not.toBeVisible();
}

async verifyMarketplaceConnectOrNot(state, marketplace_name){
    // verify marketplace connection page header
    if(state === 'connected'){
        await this.verifyMarketplaceConnectionPage();
    }
    else if(state === 'unconnected'){
        await this.validateWhenHaveNoConnectionPage();
    }
    await this.page.waitForTimeout(2000);
    // count total marketplaces in list
    const has_data = await this.page.locator(this.marketplace_connection_list_toko_name_first_index).isVisible();
    if (has_data === true){
        const total_list = await this.page.locator(this.marketplace_connection_list_toko_name).count();
        // verify marketplace connection list title
        await expect(total_list).toBeLessThanOrEqual(1);
        await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Marketplace');
        if (state === 'connected'){
            await expect(this.page.locator(this.marketplace_connection_list_toko_online)).toHaveText(marketplace_name, {ignoreCase: true, timeout:10000});
        } else if (state  === 'unconnected'){
            await expect(this.page.locator(this.marketplace_connection_list_toko_online)).not.toHaveText(marketplace_name, {ignoreCase: true, timeout:10000});
        } else {
            throw Error('Use only connected or unconnected')
        }
    } else {
        await this.validateWhenHaveNoConnectionPage();
    }
}

async verifyVerificationNotifiactionBar(){
    await this.page.waitForSelector(this.kirim_link_verifikasi_email_notification_bar_title);
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar_title)).toHaveText('Kamu belum melakukan verifikasi email.');
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar_subtitle)).toHaveText('Cek email-mu untuk melakukan verifikasi email agar kamu dapat menggunakan Melaka dengan maksimal.');
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar_link)).toHaveText('Kirim ulang link verifikasi');
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar_link)).toHaveAttribute('class', /uppercase/)
    await expect(this.page.locator(this.kirim_link_verifikasi_email_notification_bar_link)).toBeEnabled();
}

async verifyMarketplaceConnectedforUnverifiedUser(){
    // verify marketplace connection page header
    await this.verifyMarketplaceConnectionPage();
    // verify button is disabled
    await this.page.waitForSelector(this.add_new_marketplace_button, {timeout:10000});
    await this.page.waitForTimeout(1000);
    //await expect(this.page.locator(this.add_new_marketplace_button)).toHaveAttribute('disabled');
    var hasDisabledAttribute = await this.page.$eval('[data-testid="marketplace-connection__button__add-new-marketplace"]', element => element.hasAttribute('disabled'));
    expect(hasDisabledAttribute).toBe(true);
    hasDisabledAttribute = await this.page.$eval('[data-testid="marketplace-connection-list__button__add-new-marketplace"]', element => element.hasAttribute('disabled'));
    expect(hasDisabledAttribute).toBe(true);
    //await this.page.click(this.add_new_marketplace_button);
    //await expect(this.page.locator(this.add_new_marketplace_tooltip)).toHaveText('Lakukan verifikasi akun Melaka untuk menambah toko online.');
    // verify marketplace connection list title
    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Marketplace');
    await expect(this.page.locator(this.marketplace_connection_list_total_marketplace)).toHaveText('0 toko online sudah terkoneksi');
    // verify no data
    await expect(this.page.locator(this.marketplace_connection_list_empty_marketplace_title)).toHaveText('Belum ada toko online terkoneksi')
    await expect(this.page.locator(this.marketplace_connection_list_empty_marketplace_subtitle)).toHaveText('Koneksikan toko online untuk menampilkan produkmu.');
    // await expect(this.page.locator(this.marketplace_connection_list_add_new_marketplace_buttonn)).toBeDisabled();
    await expect(this.page.locator(this.marketplace_connection_list_toko_online)).not.toBeVisible();
    // verify verification notification bar
    await this.verifyVerificationNotifiactionBar();
}

async clickAddNewConnection(){
    await this.page.waitForSelector(this.add_new_marketplace_button);
    await this.page.click(this.add_new_marketplace_button);
}

async clickAddNewConnectionFromBody(){
    await this.page.waitForSelector(this.marketplace_connection_list_add_new_marketplace_button);
    await this.page.click(this.marketplace_connection_list_add_new_marketplace_button);
}

/*async getMarketplaceList(){
    let marketplace_list = [];
    await this.page.waitForTimeout(1000)
    await this.page.locator(this.marketplace_connection_list_toko_online).first().waitFor();
    let total_list = await this.page.locator(this.marketplace_connection_list_toko_online).count();
    // get product name in list
    for (let i = 0; i < total_list; i++)  {
        marketplace_list.push(await this.page.locator(this.marketplace_connection_list_toko_online).nth(i).textContent());
    }
    return marketplace_list
}*/

async getMarketplaceList(){
    let flag = process.env[this.env+'_MULTI_CONNECTION'];
    if (flag === 'TRUE'){
        await this.getTokopediapedList();
        await this.getShopeeList();
        await this.getTiktokList();
    } else {
        let marketplace_list = [];
        await this.page.waitForTimeout(1000);
        await this.page.locator(this.marketplace_connection_list_toko_online).first().waitFor();
        let total_list = await this.page.locator(this.marketplace_connection_list_toko_online).count();
        // get product name in list
        for (let i = 0; i < total_list; i++)  {
            marketplace_list.push(await this.page.locator(this.marketplace_connection_list_toko_online).nth(i).textContent());
        }
        return marketplace_list
    }
}

async getTokopediapedList(){
    await this.page.waitForTimeout(1000);
    let tokped_list = [];
    try {
        await this.page.locator(this.connection_list_tokopedia_icon).first().waitFor();
        let total_tokped = await this.page.locator(this.connection_list_tokopedia_shop_name).count();
        console.log("tokopedia = "+total_tokped);
        for (let i = 0; i < total_tokped; i++)  {
            tokped_list.push(await this.page.locator(this.connection_list_tokopedia_shop_name).nth(i).textContent());
        }
        return tokped_list
    } catch (err) {
        console.log("tokopedia =0");
        await expect(this.page.locator(this.total_tokopedia_connected)).toHaveText('0');
    }
}

async getShopeeList(){
    await this.page.waitForTimeout(1000);
    let shopee_list = [];
    try {
        await this.page.locator(this.connection_list_shopee_icon).first().waitFor();
        let total_shopee = await this.page.locator(this.connection_list_shopee_shop_name).count();
        console.log("shopee = "+total_shopee);
        for (let j = 0; j < total_shopee; j++)  {
            shopee_list.push(await this.page.locator(this.connection_list_shopee_shop_name).nth(j).textContent());
        }
        return shopee_list
    } catch (err) {
        console.log("tokopedia =0");
        await expect(this.page.locator(this.total_shopee_connected)).toHaveText('0');
    }
}

async getTiktokList(){
    await this.page.waitForTimeout(1000);
    let tiktok_list = [];

    try {
        await this.page.locator(this.connection_list_tiktok_icon).first().waitFor();
        let total_tiktok = await this.page.locator(this.connection_list_tiktok_shop_name).count();
        console.log("tiktok = "+total_tiktok);
        for (let k = 0; k < total_tiktok; k++)  {
            tiktok_list.push(await this.page.locator(this.connection_list_tiktok_shop_name).nth(k).textContent());
        }
        return tiktok_list
    } catch (err) {
        console.log("tokopedia =0");
        await expect(this.page.locator(this.total_tiktok_connected)).toHaveText('0');
    }
}

async verifyListMarketplaceConnected(...marketplaces){
    // count total marketplaces in list
    let marketplace_list = await this.getMarketplaceList();
    let total_list = marketplace_list.length;
    // get marketplace list
    let total_connected = (total_list).toString();
    // verify marketplace connection list title
    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Marketplace');
    // verify marketplace connection page header
    await this.verifyMarketplaceConnectionListHeader();
    // verify marketplace lists
    let index = 0;
    for (let i = 0; i < marketplace_list.length; i++) {
        index = marketplace_list.indexOf(await marketplaces[i].name);
        if (marketplaces[i].name.toLowerCase().includes('tiktok')) {
            await expect(this.page.locator(this.marketplace_connection_list_url_slug).nth(index)).toHaveText('-');
            await expect(this.page.locator(`//*[text()='${marketplaces[i].name}']` + this.marketplace_connection_list_copy_icon)).not.toBeVisible();
        } else {
            await expect(this.page.locator(this.marketplace_connection_list_url_slug).nth(index)).toHaveText(await marketplaces[i].url);
            await expect(this.page.locator(`//*[text()='${marketplaces[i].name}']` + this.marketplace_connection_list_copy_icon)).toBeEnabled();
        }
        await expect(this.page.locator(this.marketplace_connection_list_toko_online).nth(index)).toHaveText(await marketplaces[i].name);
        await expect(this.page.locator(this.marketplace_connection_list_toko_name).nth(index)).toHaveText(await marketplaces[i].shop_name);
        await expect(this.page.locator(`//*[text()='${marketplaces[i].name}']` + this.marketplace_connection_list_action)).toBeVisible();

        // Example for const tokopedia = {name:'Tokopedia', shop_name:'SellerAPI-SaaS Staging', url:'/sellerapi-saasstaging'};
        // there is no connection_state (null), so consider the connection_state is connected
        if (marketplaces[i].connection_state == null || marketplaces[i].connection_state.toLowerCase() === 'connected') {
            await expect(this.page.locator(this.marketplace_connection_list_status).nth(index)).toHaveText('Terkoneksi');
        } else if (marketplaces[i].connection_state.toLowerCase() === 'expired') {
            await expect(this.page.locator(this.marketplace_connection_list_status).nth(index)).toHaveText('Koneksi Kedaluwarsa');
            await expect(this.page.locator(this.marketplace_connection_list_warning_icon).nth(index)).toBeVisible();
        } else {
            throw Error("Valid connection_state values are : don't input connection_state key and value (become null), value of connected or value of expired");
        }
    }
}

async verifyTokopediaStatusInProcess(shop_name,url){
    // count total marketplaces in list
    let marketplaces = await this.page.locator(this.marketplace_connection_list_toko_name);
    let total_list = marketplaces.count();
    let total_connected = (total_list - 1).toString();
    let index = marketplaces.indexOf('Tokopedia');
    // verify marketplace connection list title
    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Marketplace');
    await expect(this.page.locator(this.marketplace_connection_list_total_marketplace)).toHaveText(total_connected+' toko online sudah terkoneksi');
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
    await expect(this.page.locator(this.popup_marketplace_connection_title)).toHaveText('Koneksikan Marketplace Kamu');
    await expect(this.page.locator(this.popup_marketplace_connection_subtitle)).toHaveText('Toko online apa yang mau kamu koneksikan?');
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown)).toBeVisible();
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
}

async verifyFirstDisplayAddConnectionPopupHaveNoConnection(){
    await this.page.waitForSelector(this.popup_marketplace_connection_title);
    await expect(this.page.locator(this.popup_marketplace_connection_title)).toHaveText('Koneksikan Marketplace Kamu');
    await expect(this.page.locator(this.popup_marketplace_connection_subtitle)).toHaveText('Toko online apa yang mau kamu koneksikan?');
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown)).toBeVisible();
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
}

async selectTokopediaChannel(){
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown_list_tokped);
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_label)).toContainText('Tokopedia');
}

async selectShopeeChannel(){
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown_list_shopee);
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_label)).toContainText('Shopee');
}

async selectTiktokChannel(){
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown_list_tiktok);
    await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_label)).toContainText('TikTok Shop');
}

async verifyMarketplaceConnectionEnableToBeAdded(state, ...marketplaces) {
    if (state === 'connected'){
        await this.verifyFirstDisplayAddConnectionPopup();
    }
    else if (state === 'unconnected'){
        await this.verifyFirstDisplayAddConnectionPopupHaveNoConnection();
    }
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    for (let i = 0; i < marketplaces.length; i++) {
        switch (marketplaces[i].toLowerCase()) {
            case 'tokopedia':
                await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_list_tokped)).toBeEnabled();
                break
            case 'shopee':
                await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_list_shopee)).toBeEnabled();
                break
            case 'tiktok shop':
                await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_list_tiktok)).toBeEnabled();
                break
            default:
                throw('Error, use only : tokopedia, shopee or tiktok shop');
        }
    }
}

 async verifyMarketplaceConnectionDisableToBeAdded(...marketplaces) {
     await this.verifyFirstDisplayAddConnectionPopup();
     await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
     for (let i = 0; i < marketplaces.length; i++) {
         switch (marketplaces[i].toLowerCase()) {
             case 'tokopedia':
                 await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_list_tokped)).toBeDisabled({timeout:10000});
                 break
             case 'shopee':
                 await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_list_shopee)).toBeDisabled({timeout:10000});
                 break
             case 'tiktok shop':
                 await expect(this.page.locator(this.popup_marketplace_connection_toko_online_dropdown_list_tiktok)).toBeDisabled({timeout:10000});
                 break
             default:
                 throw('Error, use only : tokopedia, shopee or tiktok shop');
         }
     }
}

async verifyAddTokopediaInstruction(){
    const instruction1 = `Pilih Tokopedia sebagai Toko Online`
    const instruction2 = `Tambahkan akun Tokopedia dengan mengisi domain toko. Contoh: https://tokopedia.com/tokosaya, ini merupakan domain tokonya.`
    const instruction3 = `Setelah berhasil, tunggu Email konfirmasi dari Tokopedia dan lakukan konfirmasi.`
    // verify instruction
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_title)).toHaveText('Instruksi Koneksi Tokopedia');
    await this.page.click(this.popup_marketplace_connection_instruction_title);
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_content).nth(0)).toHaveText(instruction1);
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_content).nth(1)).toHaveText(instruction2);
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_content).nth(2)).toHaveText(instruction3);
}

async verifyAddShopeeInstruction(){
    const instruction1 = `Pilih Shopee sebagai Toko Online`
    const instruction2 = `Pilih “Lanjutkan Proses Koneksi.”`
    const instruction3 = `Kamu akan diarahkan ke halaman Shopee, harap Login dan lakukan proses Otorisasi dari Shopee.`
    const instruction4 = `Koneksi selesai.`
    // verify instruction
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_title)).toHaveText('Instruksi Koneksi Shopee');
    await this.page.click(this.popup_marketplace_connection_instruction_title);
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_content).nth(0)).toHaveText(instruction1);
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_content).nth(1)).toHaveText(instruction2);
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_content).nth(2)).toHaveText(instruction3);
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_content).nth(3)).toHaveText(instruction4);
}

async verifyAddTiktokInstruction(){
    const instruction1 = `Pilih TikTok Shop sebagai Toko Online`
    const instruction2 = `Pilih “Lanjutkan Proses Koneksi.”`
    const instruction3 = `Kamu akan diarahkan ke halaman TikTok Shop, harap Login dan ikuti proses dari TikTok Shop.`
    const instruction4 = `Koneksi selesai.`
    const instruction5 = `Disarankan untuk mengisi durasi koneksi paling lama (1 tahun).`
    // verify instruction
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_title)).toHaveText('Instruksi Koneksi TikTok Shop');
    await this.page.click(this.popup_marketplace_connection_instruction_title);
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_content_tiktok_1)).toBeVisible();
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_content_tiktok_2)).toBeVisible();
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_content_tiktok_3)).toBeVisible();
    await expect(this.page.locator(this.popup_marketplace_connection_instruction_content_tiktok_4)).toBeVisible();
    await expect(this.page.locator(this.popup_marketplace_connection_info_notification_bar_content)).toHaveText(instruction5);
}

async verifyAddTokopediaWarningNotificationBar(){
    const warning_content = `Pastikan toko Tokopedia yang kamu pilih adalah Power Merchant  atau Official Store, serta tidak terkoneksi dengan omnichannel lain.Proses sinkronisasi akan mengambil data pesanan, chat dan inventaris, dan tidak memasukkan data promosi seperti diskon dan voucher dari marketplace.`
    // verify warning
    await expect(this.page.locator(this.popup_marketplace_connection_warning_notification_bar)).toBeVisible();
    await expect(this.page.locator(this.popup_marketplace_connection_warning_notification_bar_title)).toHaveText('Catatan penting!');
    await expect(this.page.locator(this.popup_marketplace_connection_warning_notification_bar_content)).toHaveText(warning_content);
}

async verifyDomainConfirmationPopup(){
    const popup_content = `Harap pastikan domain toko Tokopedia-mu belum pernah dikoneksikan di akun Melaka sebelumnya.`
    // verify warning
    await this.page.waitForSelector(this.popup_domain_already_connected_title);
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
    await this.page.click(this.popup_marketplace_connection_title);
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
    await this.page.waitForTimeout(3000);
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
    await expect(this.page.locator(this.popup_marketplace_connection_label_shop_url)).toHaveText('URL Toko Tokopedia');
    await this.page.fill(this.popup_marketplace_connection_field_shop_url, url);
    await this.page.locator(this.popup_marketplace_connection_field_shop_url).press('Enter');
    await this.page.click(this.popup_marketplace_connection_title);
    // validate warning message
    await this.verifyAddTokopediaWarningNotificationBar();
    // validate button enable
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).not.toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // click kembali button
    await this.page.click(this.popup_marketplace_connection_kembali_button);
    // back to marketplace connection page
    await this.validateWhenHaveNoConnectionPage();
}

async addIncorrectURLTokopediaConnection(){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.selectTokopediaChannel();
    await this.verifyAddTokopediaInstruction();
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // add incorrect url
    await expect(this.page.locator(this.popup_marketplace_connection_label_shop_url)).toHaveText('URL Toko Tokopedia');
    await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).toHaveText('Domain maks. 30 karakter, boleh terdiri dari a-z, 0-9, tanda minus (-), dan underscore (_).');
    await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).not.toHaveAttribute('class', /text-grey-R700/);
    // blank url
    await this.page.fill(this.popup_marketplace_connection_field_shop_url, '');
    await this.page.locator(this.popup_marketplace_connection_field_shop_url).press('Enter');
    await this.page.click(this.popup_marketplace_connection_title);
    await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).toHaveText('Wajib diisi.');
    await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).toHaveAttribute('class', /text-red-R700/);
    // invalid url
    await this.page.fill(this.popup_marketplace_connection_field_shop_url, 'domaintokopanjanglebihdari30karakterini');
    await this.page.locator(this.popup_marketplace_connection_field_shop_url).press('Enter');
    await this.page.click(this.popup_marketplace_connection_title);
    await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).toHaveText('Maks. 30 karakter.');
    await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).toHaveAttribute('class', /text-red-R700/);
    // validate warning message
    await this.verifyAddTokopediaWarningNotificationBar();
    // validate button still disable
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // click kembali button
    await this.page.click(this.popup_marketplace_connection_kembali_button);
    // back to marketplace connection page
    await this.validateWhenHaveNoConnectionPage();
}

async addAndRecheckAlreadyUsedURLTokopediaConnection(shop_url){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.selectTokopediaChannel();
    await this.verifyAddTokopediaInstruction();
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // add already used url
    await expect(this.page.locator(this.popup_marketplace_connection_label_shop_url)).toHaveText('URL Toko Tokopedia');
    await this.page.fill(this.popup_marketplace_connection_field_shop_url, shop_url);
    await this.page.locator(this.popup_marketplace_connection_field_shop_url).press('Enter');
    await this.page.click(this.popup_marketplace_connection_title);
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
    let url = await this.page.inputValue(this.popup_marketplace_connection_field_shop_url);
    await expect(url).toEqual('sellerapi-saasstaging')
    // defect
    // await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).toHaveText('Pastikan domain belum pernah terkoneksi sebelumnya.');
    // await expect(this.page.locator(this.popup_marketplace_connection_field_error_text)).toHaveAttribute('class', /text-red-R700/);
}

async addAndCancelAlreadyUsedURLTokopediaConnection(shop_url){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.selectTokopediaChannel();
    await this.verifyAddTokopediaInstruction();
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // add already used url
    await expect(this.page.locator(this.popup_marketplace_connection_label_shop_url)).toHaveText('URL Toko Tokopedia');
    await this.page.fill(this.popup_marketplace_connection_field_shop_url, shop_url);
    await this.page.locator(this.popup_marketplace_connection_field_shop_url).press('Enter');
    await this.page.click(this.popup_marketplace_connection_title);
    // validate warning message
    await this.verifyAddTokopediaWarningNotificationBar();
    await this.page.fill(this.connection_list_tokopedia_mp_label, 'label test');
    await this.page.click(this.popup_marketplace_connection_field_shop_url);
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
    await this.verifyMarketplaceConnectOrNot('unconnected', 'Shopee');
}

async verifyAddShopeeFailedAlreadyUsed(){
    await expect(this.page.locator(this.snackbar_message_text)).toHaveText('Koneksi gagal, toko sudah terkoneksi oleh akun Melaka lainnya.');
    await this.verifyMarketplaceConnectOrNot('unconnected', 'Shopee');
}

async verifyAddShopeeSuccess(marketplace){
    await expect(this.page.locator(this.snackbar_message_text)).toHaveText('Shopee berhasil terkoneksi!');
    await this.verifyListMarketplaceConnected(marketplace);
}

async cancelAddShopeeConnection(){
    await this.verifyFirstDisplayAddConnectionPopupHaveNoConnection();
    await this.selectShopeeChannel();
    await this.verifyAddShopeeInstruction();
    // validate button enable
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // click kembali button
    await this.page.click(this.popup_marketplace_connection_kembali_button);
}

async cancelAddShopeeConnectionCloseIcon(){
    await this.verifyFirstDisplayAddConnectionPopupHaveNoConnection();
    await this.selectShopeeChannel();
    await this.verifyAddShopeeInstruction();
    // validate button enable
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();
    // click kembali button
    await this.page.click(this.popup_marketplace_connection_kembali_button);
}
async addTiktokConnection(tiktok_connection){
    if(tiktok_connection === 'connected'){
        await this.verifyFirstDisplayAddConnectionPopup();
        await this.selectTiktokChannel();
        await this.verifyAddTiktokInstruction();
    }
    else if (tiktok_connection === 'unconnected'){
        await this.verifyFirstDisplayAddConnectionPopupHaveNoConnection();
        await this.verifyAddTiktokInstruction();
    }

    // validate button kembali enable
    await expect(this.page.locator(this.popup_marketplace_connection_kembali_button)).toBeEnabled();

    // validate button lanjutkan
    // if connected means disabled, if unconnected means enabled then click lanjutkan
    if (tiktok_connection === 'connected') {
        await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeDisabled();
    } else if (tiktok_connection === 'unconnected') {
        await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeEnabled();
        await this.page.click(this.popup_marketplace_connection_lanjutkan_button);
    } else {
        throw Error("Error because doesn't input marketplace connection of connected or unconnected");
    }
}

async validateAddTiktokConnectionUntilTiktokAuthorize() {
    await expect(this.page).toHaveURL(/.services.tiktokshop.com\/open\/authorize?/, {timeout: 5000});
}

async clickHapusOnPopUpDelete(){
    await this.page.click(this.popup_delete_connection_hapus_button);
}

async validateDeleteSuccess(marketplace){
    await expect(this.page.locator(this.snackbar_message_text)).toHaveText('Toko online berhasil dihapus!');
    await this.verifyMarketplaceConnectOrNot('unconnected', marketplace.name);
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

async validateTotalConnectedStores() {
    let flag = process.env[this.env+'_MULTI_CONNECTION'];
    if (flag === 'TRUE'){
        await this.getTokopediapedList();
        await this.getShopeeList();
        await this.getTiktokList();
    } else {
        let marketplace_list = await this.getMarketplaceList();
        let total_connected = marketplace_list.length.toString();

        // If there are expired marketplaces, the total connected marketplaces should be subtracted with expired marketplaces
        if (await this.page.locator(this.marketplace_connection_list_expired).isVisible()) {
            let total_expired = await this.page.locator(this.marketplace_connection_list_expired).count();
            await expect(this.page.locator(this.marketplace_connection_list_total_marketplace)).toHaveText(total_connected - total_expired + ' toko online sudah terkoneksi');
        } else {
            await expect(this.page.locator(this.marketplace_connection_list_total_marketplace)).toHaveText(total_connected + ' toko online sudah terkoneksi');
        }
    }
}

async connectionDeletion(marketplace, action) {
    // Verify marketplace connection list title
    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Marketplace');

    // Click button of Aksi then Hapus
    // await this.page.click(`//*[text()='${marketplace.name}']` + this.marketplace_connection_list_action);
    // await this.page.click(this.marketplace_connection_list_delete);
    switch (marketplace.toLowerCase()) {
        case 'tokopedia':
            await this.page.click(this.connection_list_tokopedia_delete);
            break
        case 'shopee':
            await this.page.click(this.connection_list_shopee_delete);
            break
        case 'tiktok shop':
            await this.page.click(this.connection_list_tiktok_delete);
            break
        default:
            throw('Error, use only : tokopedia, shopee or tiktok shop');
    }
    await this.validatePopUpDelete();
    // Tiktok show same pop up deletion with Tokopedia and Shopee, if Tiktok account is expired
    if (action.toLowerCase() === 'batalkan') {
        // Validate Batalkan button is work then should validate Daftar Toko Online Page is visible
        await this.page.click(this.popup_delete_connection_cancel_button);
        await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Marketplace');
    } else if (action.toLowerCase() === 'hapus') {
        await this.page.click(this.popup_delete_connection_hapus_button);
    } else {
        throw('Error, please only use : batalkan or hapus');
    }
}

async connectionSplitDeletion(marketplace, action) {
    // Verify marketplace connection list title
    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Marketplace');

    // Click button of Aksi then Hapus
    // await this.page.click(`//*[text()='${marketplace.name}']` + this.marketplace_connection_list_action);
    // await this.page.click(this.marketplace_connection_list_delete);
    switch (marketplace.toLowerCase()) {
        case 'tokopedia':
            await this.page.click(this.connection_list_tokopedia_delete);
            break
        case 'shopee':
            await this.page.click(this.connection_list_shopee_delete);
            break
        case 'tiktok shop':
            await this.page.click(this.connection_list_tiktok_delete);
            break
        default:
            throw('Error, use only : tokopedia, shopee or tiktok shop');
    }
    await this.validateSplitPopUpDelete();
    // Tiktok show same pop up deletion with Tokopedia and Shopee, if Tiktok account is expired
    if (action.toLowerCase() === 'batalkan') {
        // Validate Batalkan button is work then should validate Daftar Toko Online Page is visible
        await this.page.click(this.popup_delete_connection_cancel_button);
        await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Marketplace');
    } else if (action.toLowerCase() === 'hapus') {
        await this.page.click(this.popup_delete_connection_hapus_button);
    } else {
        throw('Error, please only use : batalkan or hapus');
    }
}


async connectionDeletionTiktokConnected(marketplace, action) {
    //let marketplace_list = await this.getMarketplaceList();
    //let index = marketplace_list.indexOf(await marketplace.name);

    // Verify marketplace connection list title
    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Marketplace');

    //await this.page.click(`//*[text()='${marketplace.name}']` + this.marketplace_connection_list_action);
    await this.page.click(this.connection_list_tiktok_delete);
    await this.validatePopUpDelete();

    if (action.toLowerCase() === 'arahkan ke tiktok shop seller center') {
        await this.page.click(this.popup_delete_connection_hapus_button);
        await this.page.click(this.popup_delete_connection_arahkan_button_tiktok_connected);
        await expect(this.page).toHaveURL(/.*seller-id.tokopedia.com\/account*/, {timeout:10000});
    } else if (action.toLowerCase() === 'batalkan') {
        await this.page.click(this.popup_delete_connection_cancel_button);
        await expect(this.page.locator(this.connection_list_tiktok_shop_name)).toBeVisible();
    } else if (action.toLowerCase() === 'close x icon') {
        await this.page.click(this.popup_delete_connection_close_icon);
        await expect(this.page.locator(this.connection_list_tiktok_shop_name)).toBeVisible();
    } else {
        throw Error('Please input : Close X Icon, Arahkan ke TikTok Shop Seller Center or Batalkan for Hapus koneksi TikTok Shop');
    }
}

async connectionDeletionUnverified(marketplace) {
    // Verify marketplace Action button is visible but disabled
    await expect(this.page.locator(this.connection_list_tiktok_delete)).toBeVisible();
    await expect(this.page.locator(this.connection_list_tiktok_delete)).not.toBeEnabled();
}

async validatePopUpDelete() {
    await expect(this.page.locator(this.popup_delete_connection_title)).toHaveText('Hapus toko online?',{timeout:5000});
    await expect(this.page.locator(this.popup_delete_connection_confirmation_message)).toHaveText('Pastikan produk toko online terpilih tidak termasuk dalam promosi apapun. Harap diingat juga bahwa seluruh data produk dan stok akan terhapus juga dan tidak dapat dikembalikan lagi ke pengaturan awal, tetap lanjut hapus?');
    await expect(this.page.locator(this.popup_delete_connection_hapus_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_delete_connection_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_delete_connection_close_icon)).toBeEnabled();
}

async validateSplitPopUpDelete() {
    await expect(this.page.locator(this.popup_delete_connection_hapus_button)).not.toBeEnabled();
    await expect(this.page.locator(this.popup_delete_connection_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_delete_connection_close_icon)).toBeEnabled();
}

async validatePopUpDeleteTiktokExpired() {
    await expect(this.page.locator(this.popup_delete_connection_tiktok_connected_title)).toHaveText('Hapus koneksi TikTok Shop?');
    await expect(this.page.locator(this.popup_delete_connection_tiktok_connected_close_icon)).toBeEnabled();
    await expect(this.page.locator(this.popup_delete_connection_tiktok_connected_notification_bar_tooltip_icon)).toBeVisible();
    await expect(this.page.locator(this.popup_delete_connection_tiktok_connected_notification_bar_title)).toHaveText('Update status TikTok Shop membutuhkan waktu');
    await expect(this.page.locator(this.popup_delete_connection_content_tiktok_connected_notification_bar)).toHaveText("Jika kamu masih melihat koneksi TikTok meskipun sudah diputuskan dari TikTok Shop Seller Center, harap tunggu sejenak hingga status koneksi diupdate menjadi 'Kedaluwarsa'.");
    await expect(this.page.locator(this.popup_delete_connection_confirmation_message_tiktok_connected)).toHaveText('Untuk memutuskan koneksi, perlu melakukannya secara manual melalui TikTok Shop Seller Center.');
    await expect(this.page.locator(this.popup_delete_connection_arahkan_button_tiktok_connected)).toBeEnabled();
    await expect(this.page.locator(this.popup_delete_connection_batalkan_button_tiktok_connected)).toBeEnabled();
}

async reconnectExpiredConnectionUntilMarketplaceLandingpage(...marketplace) {
    // Click button of Aksi then Reconnect
    for (let i = 0; i < marketplace.length; i++) {
        // await this.page.click(`//*[text()='${marketplace[i].name}']` + this.marketplace_connection_list_action);
        await this.page.click(this.connection_list_tiktok_reconnect_mp, {timeout:10000});
        if (marketplace[i].name.toString().toLowerCase() === 'tiktok shop') {
            await this.validateAddTiktokConnectionUntilTiktokAuthorize();
        }
    }
}

async verifyBannerMelakaMarketIsNotExist(){
    await expect(this.page.locator(this.melaka_market_banner_image)).not.toBeVisible();
    await expect(this.page.locator(this.melaka_market_banner_title)).not.toBeVisible();
    await expect(this.page.locator(this.melaka_market_banner_description)).not.toBeVisible();
    await expect(this.page.locator(this.melaka_market_banner_web_link)).not.toBeVisible();
    await expect(this.page.locator(this.melaka_market_banner_request_link)).not.toBeVisible();
}

async verifyBannerMelakaMarketIsExist(){
    await this.page.waitForSelector(this.melaka_market_banner_title);
    await expect(this.page.locator(this.melaka_market_banner_image)).toBeVisible();
    await expect(this.page.locator(this.melaka_market_banner_title)).toHaveText('Melaka Market');
    await expect(this.page.locator(this.melaka_market_banner_description)).toHaveText('Tingkatkan penjualan brand-mu dengan meraih lebih banyak reseller di Melaka Market.');
    await expect(this.page.locator(this.melaka_market_banner_web_link)).toHaveText('Lihat Situs Melaka Market');
    await expect(this.page.locator(this.melaka_market_banner_request_link)).toHaveText('Berminat? Tanya-tanya dulu, yuk!');
}

async askAboutMelakaMarketConnection(){
    const wa_url = `https://api.whatsapp.com/send/?phone=6287777760336&text=Saya+tertarik+untuk+menjual+produk+di+Melaka+Market.&type=phone_number&app_absent=0`
    await this.page.click(this.melaka_market_banner_request_link);
    await expect(this.page).toHaveURL(wa_url);
}

async seeMelakaMarketFromBanner(){
    await this.page.click(this.melaka_market_banner_web_link);
    await expect(this.page).toHaveURL(/.*\/hypefast-development-store.myshopify.com/);
}

async validateMelakaMarketIsConnected(brand_name){
    await this.page.waitForSelector(this.melaka_market_connection_title);
    await expect(this.page.locator(this.melaka_market_connection_icon)).toBeVisible();
    await expect(this.page.locator(this.melaka_market_connection_title)).toHaveText('Melaka Market');
    await expect(this.page.locator(this.melaka_market_connection_status)).toHaveText('Terkoneksi');
    //validate css
    await expect(this.page.locator(this.melaka_market_connection_remove_connection)).toBeVisible();
    await expect(this.page.locator(this.melaka_market_connection_brand_name_title)).toHaveText('Toko/Brand');
    await expect(this.page.locator(this.melaka_market_connection_brand_name_value)).toHaveText(brand_name);
    await expect(this.page.locator(this.melaka_market_connection_see_marketplace)).toHaveText('Lihat Toko');
}

async seeMelakaMarketWhenConnected(){
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.melaka_market_connection_see_marketplace)
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/.*\/hypefast-development-store.myshopify.com/);
}

async clickDeleteMelakaMarketConnection(){
    await this.page.waitForSelector(this.melaka_market_connection_remove_connection);
    await this.page.click(this.melaka_market_connection_remove_connection);
}

async validateDeleteMelakaMarketConnectionPopup(){
    await this.page.waitForSelector(this.melaka_market_remove_connection_popup_title);
    await expect(this.page.locator(this.melaka_market_remove_connection_popup_title)).toHaveText('Batalkan koneksi dengan Melaka Market?');
    await expect(this.page.locator(this.melaka_market_remove_connection_popup_desc)).toHaveText('Kamu dapat menghubungi Admin Melaka untuk melakukan penghapusan koneksi.');
    await expect(this.page.locator(this.melaka_market_remove_connection_popup_ask_admin)).toBeEnabled()
    await expect(this.page.locator(this.melaka_market_remove_connection_popup_cancel)).toBeEnabled()
    await expect(this.page.locator(this.melaka_market_remove_connection_popup_ask_admin)).toHaveText('Hubungi Admin')
    await expect(this.page.locator(this.melaka_market_remove_connection_popup_cancel)).toHaveText('Kembali')
}

async cancelDeleteMelakaMarketConnection(){
    await this.page.click(this.melaka_market_remove_connection_popup_cancel);
}

async askAdminToDeleteMelakaMarketConnection(){
    await this.page.click(this.melaka_market_remove_connection_popup_ask_admin);
    await expect(this.page).toHaveURL(/.*\/api\.whatsapp\.com\/send\/\?phone=6287777760336/);
}

async validateFiveShopeeShop(){
    await this.page.waitForSelector(this.marketplace_connection_list_title);
    await expect(this.page.locator(this.total_shopee_connected)).toHaveText('5');
    await expect(this.page.locator(this.max_shopee_connected)).toHaveText('5');
    await this.getShopeeList();
    let total_shopee = await this.page.locator(this.connection_list_shopee_shop_name).count();
    const shopee = total_shopee.toString();
    await expect(this.page.locator(this.total_shopee_connected)).toHaveText(await shopee);
}

async validateFiveTokopediaShop(){
    await this.page.waitForSelector(this.marketplace_connection_list_title);
    await expect(this.page.locator(this.total_tokopedia_connected)).toHaveText('5');
    await expect(this.page.locator(this.max_tokopedia_connected)).toHaveText('5');
    let total_tokped = await this.page.locator(this.connection_list_tokopedia_shop_name).count();
    const tokped = total_tokped.toString();
    await expect(this.page.locator(this.total_tokopedia_connected)).toHaveText(await tokped);
}

async validateFiveTiktokShop(){
    await this.page.waitForSelector(this.marketplace_connection_list_title);
    await expect(this.page.locator(this.total_tiktok_connected)).toHaveText('5');
    await expect(this.page.locator(this.max_tiktok_connected)).toHaveText('5');
    let total_tiktok = await this.page.locator(this.connection_list_tiktok_shop_name).count();
    const tiktok = total_tiktok.toString();
    await expect(this.page.locator(this.total_tiktok_connected)).toHaveText(await tiktok);
}

async validateZeroShopeeShop(){
    await this.page.waitForSelector(this.marketplace_connection_list_title);
    await expect(this.page.locator(this.total_shopee_connected)).toHaveText('0');
    await expect(this.page.locator(this.max_shopee_connected)).toHaveText('5');
}

async validateZeroTokopediaShop(){
    await expect(this.page.locator(this.total_tokopedia_connected)).toHaveText('0');
    await expect(this.page.locator(this.max_tokopedia_connected)).toHaveText('5');
}

async validateZeroTiktokShop(){
    await expect(this.page.locator(this.total_tiktok_connected)).toHaveText('0');
    await expect(this.page.locator(this.max_tiktok_connected)).toHaveText('5');
}

async validateEmptyConnection(){
    await expect(this.page.locator(this.total_tokopedia_connected)).toHaveText('0');
    await expect(this.page.locator(this.max_tokopedia_connected)).toHaveText('5');
    await expect(this.page.locator(this.total_shopee_connected)).toHaveText('0');
    await expect(this.page.locator(this.max_shopee_connected)).toHaveText('5');
    await expect(this.page.locator(this.total_tiktok_connected)).toHaveText('0');
    await expect(this.page.locator(this.max_tiktok_connected)).toHaveText('5');
    await expect(this.page.locator(this.marketplace_connection_list_empty_marketplace_title)).toHaveText('Belum ada toko online terkoneksi');
    await expect(this.page.locator(this.marketplace_connection_list_empty_marketplace_subtitle)).toHaveText('Koneksikan toko online untuk menampilkan produkmu.');
    await expect(this.page.locator(this.marketplace_connection_list_total_marketplace)).toHaveText('0 toko online sudah terkoneksi');
}

async noShopeeQuota(){
    await this.getShopeeList();
    let total_shopee = await this.page.locator(this.connection_list_shopee_shop_name).count();
    const shopee = total_shopee.toString();
    await this.clickAddNewConnection();
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    await expect(this.page.locator(this.select_shopee_quota)).toBeDisabled();
    await expect(this.page.locator(this.select_shopee_quota)).toHaveText('Shopee ('+await shopee+'/5)');
    await expect(this.page.locator(this.contact_admin_no_quota)).toHaveText('Ingin tambah? Hubungi CS Melaka di +6287777760336');
}

async noTokopediaQuota(){
    await this.getTokopediapedList();
    let total_tokopedia = await this.page.locator(this.connection_list_tokopedia_shop_name).count();
    const tokopedia = total_tokopedia.toString();
    await this.clickAddNewConnection();
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    await expect(this.page.locator(this.select_tokopedia_quota)).toBeDisabled();
    await expect(this.page.locator(this.select_tokopedia_quota)).toHaveText('Tokopedia ('+await tokopedia+'/5)');
    await expect(this.page.locator(this.contact_admin_no_quota)).toHaveText('Ingin tambah? Hubungi CS Melaka di +6287777760336');
}

async noTiktokQuota(){
    await this.getTiktokList();
    let total_tiktok = await this.page.locator(this.connection_list_tiktok_shop_name).count();
    const tiktok = total_tiktok.toString();
    await this.clickAddNewConnection();
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    await expect(this.page.locator(this.select_tiktok_quota)).toBeDisabled();
    await expect(this.page.locator(this.select_tiktok_quota)).toHaveText('TikTok Shop ('+await tiktok+'/5)');
    await expect(this.page.locator(this.contact_admin_no_quota)).toHaveText('Ingin tambah? Hubungi CS Melaka di +6287777760336');
}

async validateTokopediaLabel(){
    await this.verifyFirstDisplayAddConnectionPopup();
    await this.selectTokopediaChannel();
    await this.verifyAddTokopediaInstruction();
    await this.page.fill(this.popup_marketplace_connection_field_shop_url, 'testurl');
    await this.page.fill(this.connection_list_tokopedia_mp_label, 'label test');
    await this.page.click(this.popup_marketplace_connection_field_shop_url);
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeEnabled();
    await this.page.fill(this.connection_list_tokopedia_mp_label, '');
    await this.page.click(this.popup_marketplace_connection_field_shop_url);
    await expect(this.page.locator(this.popup_marketplace_connection_lanjutkan_button)).toBeDisabled();
}

async validateShopeeMainShop(){
    await expect(this.page.locator(this.connection_list_shopee_primary)).toBeVisible();
    await expect(this.page.locator(this.connection_list_shopee_primary)).toHaveText('Toko Utama yang Dihubungkan');
}

async validateTokopediaMainShop(){
    await expect(this.page.locator(this.connection_list_tokopedia_primary)).toBeVisible();
    await expect(this.page.locator(this.connection_list_tokopedia_primary)).toHaveText('Toko Utama yang Dihubungkan');
}

async validateTiktokMainShop(){
    await expect(this.page.locator(this.connection_list_tiktok_primary)).toBeVisible();
    await expect(this.page.locator(this.connection_list_tiktok_primary)).toHaveText('Toko Utama yang Dihubungkan');
}

async validateOmniMainShop(){
    await this.validateShopeeMainShop();
    await this.validateTokopediaMainShop();
    await this.validateTiktokMainShop();
}

async validateShopeeExpired(){
    await this.verifyMarketplaceConnectionPage();
    await this.getShopeeList();
    let total_shopee = await this.page.locator(this.connection_list_shopee_shop_name).count();
    const shopee = total_shopee.toString();
    // validate there are expired
    await expect(this.page.locator(this.connection_list_shopee_mp_status).nth(1)).toHaveText('Kedaluwarsa');
    await expect(this.page.locator(this.connection_list_shopee_expired_connection)).toHaveText('Toko ini perlu koneksi ulang ke marketplace.');
    await this.clickAddNewConnection();
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    await expect(this.page.locator(this.select_shopee_quota)).toHaveText('Shopee ('+await shopee+'/5)');
}

async validateTiktokExpired(){
    await this.verifyMarketplaceConnectionPage();
    await this.getTiktokList();
    let total_tiktok = await this.page.locator(this.connection_list_tiktok_shop_name).count();
    const tiktok = total_tiktok.toString();
    // validate there are expired
    await expect(this.page.locator(this.connection_list_tiktok_mp_status).nth(1)).toHaveText('Kedaluwarsa');
    await expect(this.page.locator(this.connection_list_tiktok_expired_connection)).toHaveText('Toko ini perlu koneksi ulang ke marketplace.');
    await this.clickAddNewConnection();
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    await expect(this.page.locator(this.select_tiktok_quota)).toHaveText('TikTok Shop ('+await tiktok+'/5)');
}

async validateTokpedCount(){
    await this.verifyMarketplaceConnectionPage();
    await this.getTokopediapedList();
    let total_tokopedia = await this.page.locator(this.connection_list_tokopedia_shop_name).count();
    const tokopedia = total_tokopedia.toString();
    // validate there are expired
    await this.clickAddNewConnection();
    await this.page.click(this.popup_marketplace_connection_toko_online_dropdown);
    await expect(this.page.locator(this.select_tokopedia_quota)).toHaveText('Tokopedia ('+await tokopedia+'/5)');
}

async verifyTokopediaShop(...tokopedia){
    // count total marketplaces in list
    let tokped_list = await this.getTokopediapedList();
    let total_tokped = tokped_list.length;

    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Marketplace');
    // verify marketplace connection page header
    await this.verifyMarketplaceConnectionListHeader();
    // verify marketplace lists
    let index = 0;
    for (let i = 0; i < total_tokped.length; i++) {
        index = tokped_list.indexOf(await tokopedia[i].name);
        await expect(this.page.locator(this.connection_list_tokopedia_shop_name).nth(index)).toHaveText(await tokopedia[i].shop_name);
        await expect(this.page.locator(this.connection_list_tokopedia_delete)).toBeVisible();
    }
}

async verifyShopeeShop(...shopee){
    // count total marketplaces in list
    let shopee_list = await this.getShopeeList();
    let total_shopee = shopee_list.length;

    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Marketplace');
    // verify marketplace connection page header
    await this.verifyMarketplaceConnectionListHeader();
    // verify marketplace lists
    let index = 0;
    for (let i = 0; i < total_shopee.length; i++) {
        index = shopee_list.indexOf(await shopee[i].name);
        await expect(this.page.locator(this.connection_list_shopee_shop_name).nth(index)).toHaveText(await shopee[i].shop_name);
        await expect(this.page.locator(this.connection_list_shopee_delete)).toBeVisible();
    }
}

async verifyTiktokShop(...tiktok){
    // count total marketplaces in list
    let tiktok_list = await this.getTiktokList();
    let total_tiktok = tiktok_list.length;

    await expect(this.page.locator(this.marketplace_connection_list_title)).toHaveText('Daftar Marketplace');
    // verify marketplace connection page header
    await this.verifyMarketplaceConnectionListHeader();
    // verify marketplace lists
    let index = 0;
    for (let i = 0; i < total_tiktok.length; i++) {
        index = tiktok_list.indexOf(await shopee[i].name);
        await expect(this.page.locator(this.connection_list_shopee_shop_name).nth(index)).toHaveText(await shopee[i].shop_name);
        await expect(this.page.locator(this.connection_list_shopee_delete)).toBeVisible();
    }
}

async validateWhenHaveNoConnectionPage(){
    await expect(this.page.locator(this.koneksi_toko_online_title, {timeout:20000})).toHaveText('Koneksi Marketplace');
    await expect(this.page.locator(this.koneksi_toko_online_subtitle, {timeout:20000})).toHaveText('Toko online yang telah terkoneksi akan tampil disini.');
    await expect(this.page.locator(this.pilih_toko_online_title, {timeout:20000})).toHaveText('Pilih toko online yang mau Kamu koneksikan');
    await expect(this.page.locator(this.pilih_toko_online_subtitle, {timeout:20000})).toHaveText('Kamu bisa menambahkan hingga 5 toko online dalam 1 marketplace');
    await expect(this.page.locator(this.select_shopee_to_connect_button, {timeout:20000})).toBeVisible();
    await expect(this.page.locator(this.select_tokopedia_to_connect_button, {timeout:20000})).toBeVisible();
    await expect(this.page.locator(this.select_tiktok_to_connect_button, {timeout:20000})).toBeVisible();
    await expect(this.page.locator(this.select_shopify_to_connect_button, {timeout:20000})).toBeVisible();
    await expect(this.page.locator(this.select_blibli_to_connect_button, {timeout:20000})).toBeVisible();
    await expect(this.page.locator(this.select_lazada_to_connect_button, {timeout:20000})).toBeVisible();
}

async selectShopeeToConnect(){
    await expect(this.page.locator(this.select_shopee_to_connect_button)).toBeVisible();
    await this.page.click(this.select_shopee_to_connect_button);
}

async selectTokopediaToConnect(){
    await expect(this.page.locator(this.select_tokopedia_to_connect_button)).toBeVisible();
    await this.page.click(this.select_tokopedia_to_connect_button);
}

async selectTiktokToConnect(){
    await expect(this.page.locator(this.select_tiktok_to_connect_button)).toBeVisible();
    await this.page.click(this.select_tiktok_to_connect_button);
}

async validateAllButtonAreDisabled(){
    await expect(this.page.locator(this.add_new_marketplace_button)).toBeDisabled();
    await expect(this.page.locator(this.connection_list_tokopedia_delete)).toBeDisabled();
    await expect(this.page.locator(this.connection_list_shopee_delete)).toBeDisabled();
    await expect(this.page.locator(this.connection_list_tokopedia_delete)).toBeDisabled();
    await expect(this.page.locator(this.connection_list_tiktok_delete)).toBeDisabled();
}
    
async validateOnlyShopConnected(shopee){
    await expect(this.page.locator(this.connection_list_shopee_shop_name)).toHaveText(await shopee.shop_name);
    // validate shopee shopee shop connected
    await expect(this.page.locator(this.connection_list_shopee_mp_status)).toHaveText('Terkoneksi');
    await expect(this.page.locator(this.add_chat_connection_button)).toBeVisible();
}

async validateOnlyChatConnected(shopee){
    await expect(this.page.locator(this.connection_list_shopee_shop_name)).toHaveText(await shopee.shop_name);
    // validate shopee shopee shop connected
    await expect(this.page.locator(this.connection_list_shopee_mp_status)).toHaveText('Terkoneksi');
    await expect(this.page.locator(this.add_chat_connection_button)).toBeVisible();
}

async validateEmptyStateAllButtonsAreDisabled(){
    await expect(this.page.locator(this.select_shop_container).nth(0)).toHaveClass(/cursor-not-allowed opacity-40/);
    await expect(this.page.locator(this.select_shop_container).nth(1)).toHaveClass(/cursor-not-allowed opacity-40/);
    await expect(this.page.locator(this.select_shop_container).nth(2)).toHaveClass(/cursor-not-allowed opacity-40/);
}

async validateUnverifiedMPConnectionPage(newTab= 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await this.home.checkNotificationReminder();
}

async validateStatusTokopediaMarketplaceAndChatConnection(index, status) {
    await expect(this.page.locator(this.connection_list_tokopedia_mp_status+`>> nth=${index}`)).toHaveText(status);
}

async validateThereIsNoTokopediaMarketplaceConnection() {
    await expect(this.page.locator(this.connection_list_tokopedia_mp_status)).not.toBeVisible();
}


}

module.exports = {MarketplaceConnectionPage};