const { expect } = require("@playwright/test");

class MarketplaceConnectionPage {
constructor(page) {
    this.page = page;
    // snackbar
    this.snackbar_positive = '[data-testid="marketplace-connection__snackbar__positive"]';
    this.snackbar_negative= '[data-testid="marketplace-connection__snackbar__negative"]';
    this.snackbar_message_text= '[data-testid="marketplace-connection__text__snackbar-message"]';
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
    // Koneksi toko online page
    this.marketplace_connection_header = '[data-testid="marketplace-connection__text__header"]';
    this.add_new_marketplace_button = '[data-testid="marketplace-connection__button__add-new-marketplace]';
    // marketplace connection list
    this.marketplace_connection_list_header = '[data-testid="marketplace-connection-list__text__header"]';
    this.marketplace_connection_list_total_marketplace = '[data-testid="marketplace-connection-list__text__total-marketplace"]';
    this.marketplace_connection_list_empty_marketplace_title = '[data-testid="marketplace-connection-list__text__empty-marketplace-info"]';
    this.marketplace_connection_list_empty_marketplace_body = '[data-testid="marketplace-connection-list__text__empty-marketplace-body-info"]';
    this.marketplace_connection_list_add_new_marketplace_button = '[data-testid="marketplace-connection-list__button__add-new-marketplace"]';
}
}

module.exports = {MarketplaceConnectionPage};