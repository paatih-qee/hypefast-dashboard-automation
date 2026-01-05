const { expect } = require("@playwright/test");
const dateFormater = require('../../helper/dateFormater');

class PointOfSalesProductListPage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Product list
    this.cashier_product_list_plus_button = '[data-testid="order-cashier__button__list_plus"]';
    this.cashier_product_list_minus_button = '[data-testid="order-cashier__button__list_minus"]';
    this.cashier_product_list_total_quantity = '[data-testid="order-cashier__text__total-quantity"]';
    this.cashier_product_list_products_count_label = '[data-testid="order-cashier__text__products-count-label"]';
    this.cashier_product_list_search_field = '[data-testid="order-cashier__field__product-search"]';
    this.cashier_product_list_product_image = '[data-testid="order-cashier__image__image-product"]';
    this.cashier_product_list_product_name = '[data-testid="order-cashier__text__list_product-name"]';
    this.cashier_product_list_product_price = '[data-testid="order-cashier__text__list_product-price"]';
    this.cashier_product_list_total_product_counter = '[data-testid="order-cashier__text__total-product-quantity"]';
    this.cashier_product_list_total_order_price = '[data-testid="order-cashier__text__total-price"]';
    this.cashier_product_list_continue_button = '[data-testid="order-cashier__button__preview"]';
    this.cashier_product_list_no_data_icon = '[data-testid="order-cashier__no-data__icon"]';
    this.cashier_product_list_no_data_title = '[data-testid="order-cashier__no-data__title"]';
    this.cashier_product_list_no_data_description = '[data-testid="order-cashier__no-data__description"]';
    this.cashier_product_list_no_product_found_empty_state_title = '[data-testid="order-cashier__title__empty-state"]';
    this.cashier_product_list_no_product_found_empty_state_description = '[data-testid="order-cashier__description__empty-state"]';
    this.cashier_product_list_product_no_stock_label = '[data-testid="order-cashier__text__list_empty-stock-label"]';
    this.cashier_product_list_scan_button = '[data-testid="order-cashier__button__scan-button-entry-point"]';
    this.cashier_product_list_video_scan_camera = '[data-testid="order-cashier__video__scan-camera"]';
    this.cashier_product_list_video_scan_close_button = '[data-testid="order-cashier__button__scan-button-close-button"]:visible';
    // product list with set product discount
    this.cashier_product_list_set_discount = '[data-testid="order-cashier__button__add-discount"]';
    this.cashier_product_list_save_button = '[data-testid="order-cashier__button__save-draft"]';
    this.cashier_product_list_pay_now_button = '[data-testid="order-cashier__button__preview-continue"]';
    // Preview popup
    this.cashier_preview_title = '[data-testid="order-cashier__text__preview-title"]';
    this.cashier_preview_bulk_delete_button = '[data-testid="order-cashier__button__preview-delete-all-cart"]';
    this.cashier_preview_other_info_text = '[data-testid="order-cashier__text__preview-other-info"]';
    this.cashier_preview_product_name = '[data-testid="order-cashier__text__preview-cart-name"]';
    this.cashier_preview_quantity_counter = '[data-testid="order-cashier__text__preview-cart-quantity-counter"]';
    this.cashier_preview_product_price = '[data-testid="order-cashier__text__preview-cart-total-price"]';
    this.cashier_preview_single_delete_icon = '[data-testid="order-cashier__button__preview-cart-delete-item"]';
    this.cashier_preview_payment_method_label = '[data-testid="order-cashier__text__preview-payment-method-label"]';
    //this.cashier_preview_change_payment_method_button = '//*[@id="__next"]/div/div[3]/main/div/div[3]/div[1]/div[2]/div/div/div[3]/div/div[2]/div[1]/div[1]/button/div';
    this.cashier_preview_change_payment_method_button = '[data-testid="order-cashier__button__preview-select-payment-method"]';                                                  
    
    //this.cashier_preview_discount_create_discount_button = '[data-testid="__button__primary-action"]';
    this.cashier_preview_discount_create_discount_button = '[data-testid="undefined__button__update-discount"]';
    

    this.cashier_preview_discount_popup_close = '[data-testid="__close"]';
    this.cashier_preview_discount_fix_amount_radio_button = '[data-testid="cashier-discount-form__radio__preview-select-amount"]';
    this.cashier_preview_discount_percentage_radio_button = '[data-testid="cashier-discount-form__radio__preview-select-percentage"]';
    this.cashier_preview_fixed_amount_discount_field = '[data-testid="cashier-discount-form__field__preview-input-amount"]';
    this.cashier_preview_percentage_discount_field = '[data-testid="cashier-discount-form__field__preview-input-discount"]';
    this.cashier_preview_close_button = '[data-testid="order-cashier__button__preview-close-button"]';
    this.cashier_preview_additional_info = '[data-testid="order-cashier__text__preview-additional-info-label"]';
    this.cashier_preview_additional_info_button = '[data-testid="order-cashier__icon-button__preview-additional-info"]';
    this.cashier_preview_promo_discount = '[data-testid="order-cashier__text__preview-promo-discount-label"]';
    this.cashier_preview_promo_discount_button = '[data-testid="order-cashier__text__preview-promo-discount-label"]~button';
    this.cashier_preview_order_amount_label = '[data-testid="order-cashier-pricing__text__preview-total-price-label"]';
    this.cashier_preview_order_amount_value = '[data-testid="order-cashier-pricing__text__preview-total-price-amount"]';
    this.cashier_preview_order_amount_detail_button = '[data-testid="order-cashier-pricing__text__preview-total-price-amount"]~div';
    this.cashier_preview_continue_button = '[data-testid="order-cashier__button__preview-continue"]';
    this.cashier_preview_save_discount_button = '[data-testid="cashier-discount-form__button__submit-discount"]';
    this.cashier_preview_price_detail_close_button = '[data-testid="order-cashier-pricing__close"]';
    this.cashier_preview_promo_auto_applied_label = '[data-testid="order-cashier__text__preview-promo-applied-label"]'
    this.cashier_preview_promo_auto_applied_name = 'xpath=//h5[contains(@class, "body-b2")]';
    this.cashier_preview_promo_min_pembelian = '[data-testid="__text__promo-requirement"]'
    // Other info popup
    this.cashier_other_info_notes_label = '[data-testid="order-cashier__text__other-info-recipient-notes-label"]';
    this.cashier_other_info_notes_field = '[data-testid="order-cashier__field__other-info-note"]';
    this.cashier_other_info_recipient_label = '[data-testid="order-cashier__text__other-info-recipient-general"]';
    this.cashier_other_info_recipient_change_button = '[data-testid="order-cashier__button__other-info-change-recipient"]';
    this.cashier_add_recipient_popup_title = '[data-testid="order-cashier__text__add-recipient-modal-title"]';
    this.cashier_add_recipient_popup_information = '[data-testid="order-cashier__text__add-recipient-modal-message"]';
    this.cashier_add_recipient_form_title = '[data-testid="order-cashier__text__add-recipient-modal-form-title"]';
    this.cashier_other_info_recipient_name_general = '[data-testid="order-cashier__text__other-info-recipient-general"]';
    this.cashier_other_info_recipient_name_regular = '[data-testid="order-cashier__text__other-info-recipient-name"]';
    this.cashier_other_info_recipient_phone_number = '[data-testid="order-cashier__text__other-info-recipient-phone-number"]';
    this.cashier_other_info_recipient_save_button = '[data-testid="order-cashier__button__other-info-save"]';
    // Recipient popup
    this.cashier_add_recipient_search_field = '[data-testid="order-cashier__field__recipient-list-modal-search"]';
    this.cashier_add_recipient_general_recipient_list = '[data-testid="order-cashier__label__recipient-list-modal-recipient-general"]';
    this.cashier_add_recipient_regular_recipient_list = '[data-testid="order-cashier__text__recipient-list-modal-recipient-name"]';
    this.cashier_add_recipient_regular_recipient_phone_number_list = '[data-testid="order-cashier__text__recipient-list-modal-recipient-phone-number"]';
    this.cashier_add_recipient_add_new_button = '[data-testid="order-cashier__button__recipient-list-modal-add-new"]';
    this.cashier_add_recipient_name_field_label = '[data-testid="order-cashier__text__add-recipient-modal-name-label"]';
    this.cashier_add_recipient_name_field = '[data-testid="order-cashier__text__add-recipient-modal-name-label"] ~ div > div > input';
    this.cashier_add_recipient_name_field_error = '[data-testid="order-cashier__input__add-recipient-modal-name__error"]';
    this.cashier_add_recipient_phone_number_field_label = '[data-testid="order-cashier__text__add-recipient-modal-phone-number-label"]';
    this.cashier_add_recipient_phone_number_field = '[data-testid="order-cashier__input__add-recipient-modal-phone-number"]';
    this.cashier_add_recipient_phone_number_field_error = '[data-testid="order-cashier__input__add-recipient-modal-phone-number__error"]';
    this.cashier_add_recipient_email_field_label = '[data-testid="order-cashier__text__add-recipient-modal-email-label"]';
    this.cashier_add_recipient_email_field = '[data-testid="order-cashier__input__add-recipient-modal-email"]';
    this.cashier_add_recipient_email_field_error = '[data-testid="order-cashier__input__add-recipient-modal-email__error"]';
    this.cashier_add_recipient_address_field_label = '[data-testid="order-cashier__text__add-recipient-modal-address-label"]:nth-child(1)';
    this.cashier_add_recipient_address_field = '[data-testid="order-cashier__input__add-recipient-modal-address"]';
    this.cashier_add_recipient_address_field_error = '[data-testid="order-cashier__input__add-recipient-modal-address__error"]';
    this.cashier_add_recipient_city_dropdown = '[data-testid="order-cashier__dropdown__add-recipient-modal-city__selected-value"]';
    this.cashier_add_recipient_search_city_field = '[data-testid="order-cashier__dropdown__add-recipient-modal-city__search-input"]';
    this.cashier_add_recipient_search_city_list_result_text = '[data-testid="order-cashier__dropdown__add-recipient-modal-city__option"]';
    this.cashier_add_recipient_zip_code_field_label = '[data-testid="order-cashier__text__add-recipient-modal-zip-code-label"]';
    this.cashier_add_recipient_zip_code_field = '[data-testid="order-cashier__input__add-recipient-modal-zip-code"]';
    this.cashier_add_recipient_zip_code_field_error = '[data-testid="order-cashier__input__add-recipient-modal-zip-code__error"]';
    this.cashier_add_recipient_save_button = '[data-testid="order-cashier__button__add-recipient-modal-save"]';
    // point
    this.loyalty_point_list_customer_popup = '[data-testid="order-cashier__text__recipient-list-modal-recipient-accumulated-points"]';
    this.loyalty_point_list_informasi_tambahan_popup = '[data-testid="order-cashier__text__other-info-recipient-accumulated-points"]';
    // point di detail order
    this.loyalty_point_detail_order_value = '[data-testid="order-cashier__text__loyalty-point-label"]';
    //togle penggunaan loyalty
    this.togle_loyalty_point = '[data-testid="order-cashier__toggle__loyalty-point"]';

    // Choose payment method popup
    this.cashier_choose_payment_popup_title = '[data-testid="order-cashier__payment-select__text__modal-title"]';
    this.cashier_choose_payment_popup_choose_payment_title = '[data-testid="order-cashier__payment-select__text__input-title"]';
    this.cashier_choose_payment_popup_choose_payment_dropdown = '[data-testid="order-cashier__payment-select__select__payment-method"]';
    this.cashier_choose_payment_popup_payment_method_selected = '[data-testid="order-cashier__payment-select__text__selected-payment-method"]';
    this.cashier_choose_payment_popup_payment_reference_field = '[data-testid="order-cashier__payment-select__input__payment-reference"]';
    this.cashier_choose_payment_popup_payment_reference_warning_info_hint = '[data-testid="order-cashier__payment-select__text__reference-input-hint"]';
    this.cashier_choose_payment_popup_save_button = '[data-testid="order-cashier__payment-select__button__submit"]';

    this.cashier_choose_payment_popup_cash = '[data-testid="order-cashier__payment-select__option__payment-method"]:nth-child(2)';
    this.cashier_choose_payment_popup_e_wallet = '[data-testid="order-cashier__payment-select__option__payment-method"]:nth-child(1)';
    this.cashier_choose_payment_popup_invoice = '[data-testid="order-cashier__payment-select__option__payment-method"]:nth-child(3)';

    this.cashier_choose_payment_other_payment_qris = '[data-testid="order-cashier__button__other-payment-method-qris-qris"]';
    this.cashier_choose_payment_other_payment_ewallet_ovo = '[data-testid="order-cashier__button__other-payment-method-ewallet-ewallet_ovo"]';
    this.cashier_choose_payment_other_payment_ewallet_dana = '[data-testid="order-cashier__button__other-payment-method-ewallet-ewallet_dana"]';
    this.cashier_choose_payment_other_payment_ewallet_gopay = '[data-testid="order-cashier__button__other-payment-method-ewallet-ewallet_gopay"]';
    this.cashier_choose_payment_other_payment_ewallet_link_aja = '[data-testid="order-cashier__button__other-payment-method-ewallet-ewallet_linkaja"]';
    this.cashier_choose_payment_other_payment_ewallet_other = '[data-testid="order-cashier__button__other-payment-method-ewallet-ewallet_others"]';
    this.cashier_choose_payment_other_payment_bank_transfer_bca = '[data-testid="order-cashier__button__other-payment-method-card-or-bank-transfer-bca"]';
    this.cashier_choose_payment_other_payment_bank_transfer_bri = '[data-testid="order-cashier__button__other-payment-method-card-or-bank-transfer-bri"]';
    this.cashier_choose_payment_other_payment_bank_transfer_bni = '[data-testid="order-cashier__button__other-payment-method-card-or-bank-transfer-bni"]';
    this.cashier_choose_payment_other_payment_bank_transfer_mandiri = '[data-testid="order-cashier__button__other-payment-method-card-or-bank-transfer-mandiri"]';
    this.cashier_choose_payment_other_payment_bank_transfer_credit_card = '[data-testid="order-cashier__button__other-payment-method-card-or-bank-transfer-credit_card"]';
    this.cashier_choose_payment_close_button = '[data-testid="order-cashier__payment-select__button__close"]';
    this.cashier_choose_payment_due_date_datepicker = '[data-testid="order-cashier__payment-select__input_invoice-due-at"]';
    // Payment popup
    this.cashier_payment_popup_total_price = '[data-testid="order-cashier__payment-cash__text__total-price"]';
    this.cashier_payment_popup_total_amount_receive = '[data-testid="order-cashier__payment-cash__input__total-paid"]';
    this.cashier_payment_popup_exact_amount_button = '[data-testid="order-cashier__payment-cash__button__submit-payment-right-amount"]';
    this.cashier_payment_popup_submit_payment_button = '[data-testid="order-cashier__payment-cash__button__submit-payment"]';
    this.cashier_payment_popup_back_button = '[data-testid="order-cashier__payment-cash__button__back"]';
    this.cashier_payment_popup_key_zero_numpad = '[data-testid="order-cashier__payment-cash__numpad-key__0"]';
    this.cashier_payment_popup_key_one_numpad = '[data-testid="order-cashier__payment-cash__numpad-key__1"]';
    this.cashier_payment_popup_key_two_numpad = '[data-testid="order-cashier__payment-cash__numpad-key__2"]';
    this.cashier_payment_popup_key_three_numpad = '[data-testid="order-cashier__payment-cash__numpad-key__3"]';
    this.cashier_payment_popup_key_four_numpad = '[data-testid="order-cashier__payment-cash__numpad-key__4"]';
    this.cashier_payment_popup_key_five_numpad = '[data-testid="order-cashier__payment-cash__numpad-key__5"]';
    this.cashier_payment_popup_key_six_numpad = '[data-testid="order-cashier__payment-cash__numpad-key__6"]';
    this.cashier_payment_popup_key_seven_numpad = '[data-testid="order-cashier__payment-cash__numpad-key__7"]';
    this.cashier_payment_popup_key_eight_numpad = '[data-testid="order-cashier__payment-cash__numpad-key__8"]';
    this.cashier_payment_popup_key_nine_numpad = '[data-testid="order-cashier__payment-cash__numpad-key__9"]';
    this.cashier_payment_popup_key_triple_zero_numpad = '[data-testid="order-cashier__payment-cash__numpad-key__000"]';
    this.cashier_payment_popup_key_clear_numpad = '[data-testid="order-cashier__payment-cash__numpad-key__clear"]';
    this.cashier_payment_popup_key_delete_char_numpad = '[data-testid="order-cashier__payment-cash__numpad-key__delete-char"]';
    this.cashier_payment_popup_payment_changes_value = '[data-testid="order-cashier__payment-cash__text__payment-changes"]';
    // Transaction success popup
    this.cashier_transaction_sucess_popup_title = '[data-testid="order-cashier__text__order-success-title"]';
    this.cashier_transaction_sucess_total_product_ordered = '[data-testid="order-cashier__text__order-success-total-product"]';
    this.cashier_transaction_sucess_no_order_label = '[data-testid="order-cashier__text__order-success-no-order-label"]';
    this.cashier_transaction_sucess_no_order_value = '[data-testid="order-cashier__text__order-success-no-order-value"]';
    this.cashier_transaction_sucess_payment_status_label = '[data-testid="order-cashier__text__order-success-payment-status-label"]';
    this.cashier_transaction_sucess_payment_status_value = '[data-testid="order-cashier__text__order-success-payment-status-value"]';
    this.cashier_transaction_sucess_payment_due_date_label = '[data-testid="order-cashier__text__order-success-due-date-label"]';
    this.cashier_transaction_sucess_payment_due_date_value = '[data-testid="order-cashier__text__order-success-due-date-value"]';
    this.cashier_transaction_sucess_return_payment_label = '[data-testid="order-cashier__text__order-success-return-payment-label"]';
    this.cashier_transaction_sucess_return_payment_value = '[data-testid="order-cashier__text__order-success-return-payment-value"]';
    this.cashier_transaction_sucess_general_recipient = '[data-testid="order_cashier__text__order-success-default-recipient"]';
    this.cashier_transaction_sucess_regular_recipient_name = '[data-testid="order_cashier__text__order-success-recipient-name"]';
    this.cashier_transaction_sucess_regular_recipient_phone_number = '[data-testid="order_cashier__text__order-success-recipient-number"]';
    this.cashier_transaction_sucess_change_recipient_button = '[data-testid="order_cashier__button__order-success-change-recipient"]';
    this.cashier_transaction_sucess_recipient_info = '[data-testid="order_cashier__text__order-success-recipient-info"]';
    this.cashier_transaction_sucess_send_recipient_button = '[data-testid="order_cashier__button__order-success-send-receipt"]';
    this.cashier_transaction_sucess_create_new_order_button = '[data-testid="order_cashier__button__order-success-create-new-order"]';
    // Receipt order
    this.cashier_transaction_order_receipt_pos_logo = '[data-testid="order-receipt__icon__melaka-pos-logo"]';
    this.cashier_transaction_order_receipt_onboarding = '[data-testid="order-cashier__text__recipient-form-onboarding"]';
    this.cashier_transaction_order_receipt_order_no_label = '[data-testid="order-cashier__text__recipient-form-order-no-label"]';
    this.cashier_transaction_order_receipt_order_no_value = '[data-testid="order-cashier__text__recipient-form-order-no-value"]';
    this.cashier_transaction_order_receipt_customer_name_label = '[data-testid="order-cashier__text__recipient-form-recipient-name-label"]';
    this.cashier_transaction_order_receipt_customer_name_value = '[data-testid="order-cashier__text__recipient-form-recipient-name-value"]';
    this.cashier_transaction_order_receipt_phone_number_field = '[data-testid="order-cashier__field__recipient-form-phone-number"]';
    this.cashier_transaction_order_receipt_see_receipt_button = '[data-testid="order-cashier__button__recipient-form-submit"]';
    this.cashier_transaction_order_receipt_phone_number_field_error = '[data-testid="order-cashier__field__recipient-form-phone-number__error"]';
    // Receipt order content
    this.cashier_transaction_order_receipt_content_shop_name_title_text = '[data-testid="order-cashier__text__shop-name-title"]';
    this.cashier_transaction_order_receipt_content_shop_name_value = '[data-testid="order-cashier__text__shop-name-value"]';
    this.cashier_transaction_order_receipt_content_seller_phone_number = '[data-testid="order-cashier__text__shop-phone-number-value"]';
    this.cashier_transaction_order_receipt_content_order_no_label = '[data-testid="order-cashier__text__order-number-label"]';
    this.cashier_transaction_order_receipt_content_order_no_value = '[data-testid="order-cashier__text__order-number-value"]';
    this.cashier_transaction_order_receipt_content_recipient_label = '[data-testid="order-cashier__text__recipient-label"]';
    this.cashier_transaction_order_receipt_content_recipient_name_value = '[data-testid="order-cashier__text__recipient-name-value"]';
    this.cashier_transaction_order_receipt_content_recipient_phone_number_value = '[data-testid="order-cashier__text__recipient-phone-number-value"]';
    this.cashier_transaction_order_receipt_content_transaction_date_label = '[data-testid="order-cashier__text__payment-created-at-label"]';
    this.cashier_transaction_order_receipt_content_transaction_date_value = '[data-testid="order-cashier__text__payment-created-at-value"]';
    this.cashier_transaction_order_receipt_content_order_detail_section_title = '[data-testid="order-cashier__text__order-detail-section-title"]';
    this.cashier_transaction_order_receipt_content_product_variant_name = '[data-testid="order-cashier__text__item-name-label"]';
    this.cashier_transaction_order_receipt_content_product_quantity = '[data-testid="order-cashier__text__item-quantity"]';
    this.cashier_transaction_order_receipt_content_product_price = '[data-testid="order-cashier__text__item-price-value"]';
    this.cashier_transaction_order_receipt_content_notes_label = '[data-testid="order-cashier__text__note-label"]';
    this.cashier_transaction_order_receipt_content_notes_value = '[data-testid="order-cashier__text__note-value"]';
    this.cashier_transaction_order_receipt_content_adrress_label = '[data-testid="order-cashier__text__address-label"]';
    this.cashier_transaction_order_receipt_content_adrress_value = '[data-testid="order-cashier__text__address-full-address-value"]';
    this.cashier_transaction_order_receipt_content_zip_code_value = '[data-testid="order-cashier__text__address-zipcode-value"]';
    this.cashier_transaction_order_receipt_content_bill_detail_section_title = '[data-testid="order-cashier__text__bill-detai-section-title"]';
    this.cashier_transaction_order_receipt_content_total_bill_label = '[data-testid="order-cashier__text__total-bill-label"]';
    this.cashier_transaction_order_receipt_content_total_bill_value = '[data-testid="order-cashier__text__total-bill-value"]';
    this.cashier_transaction_order_receipt_content_discount_label = '[data-testid="order-cashier__text__discount-label"]';
    this.cashier_transaction_order_receipt_content_discount_value = '[data-testid="order-cashier__text__discount-value"]';
    this.cashier_transaction_order_receipt_content_shipping_fee_label = '[data-testid="order-cashier__text__shipping-fee-label"]';
    this.cashier_transaction_order_receipt_content_shipping_fee_value = '[data-testid="order-cashier__text__shipping-fee-value"]';
    this.cashier_transaction_order_receipt_content_grand_total_label = '[data-testid="order-cashier__text__grand-total-label"]';
    this.cashier_transaction_order_receipt_content_grand_total_value = '[data-testid="order-cashier__text__grand-total-value"]';
    this.cashier_transaction_order_receipt_content_payment_section_title = '[data-testid="order-cashier__text__payment-section-title"]';
    this.cashier_transaction_order_receipt_content_status_order_label = '[data-testid="order-cashier__text__status-label"]';
    this.cashier_transaction_order_receipt_content_status_order_value = '[data-testid="order-cashier__text__status-value"]';
    this.cashier_transaction_order_receipt_content_payment_method_label = '[data-testid="order-cashier__text__payment-section-title"]';
    this.cashier_transaction_order_receipt_content_payment_method_value = '[data-testid="order-cashier__text__payment-method-value"]';
    // POS Blanket
    this.cashier_pos_blanket_title = '[data-testid="order-cashier__text__download-popup-title"]';
    this.cashier_pos_blanket_description = '[data-testid="order-cashier__text__download-popup-description"]';
    this.cashier_pos_blanket_download_button = '[data-testid="order-cashier__button__download-popup-action"]';
    // Desktop product list
    this.desktop_cashier_product_list_product = '[data-testid="order-cashier__button__list_product"]';
    this.desktop_cashier_product_list_other_info_arrow = '[data-testid="order-cashier__button__preview-other-info"]';
    // Open cashier
    this.cashier_product_list_open_cashier_popup_title = '[data-testid="order-cashier__text__opening-session-title"]';
    this.cashier_product_list_open_cashier_popup_description = '[data-testid="order-cashier__text__opening-session-description"]';
    this.cashier_product_list_open_cashier_popup_info = '[data-testid="order-cashier__text__opening-session-field-info"]';
    this.cashier_product_list_open_cashier_popup_balance_input_field = '[data-testid="order-cashier__field__opening-session-balance-input"]';
    this.cashier_product_list_open_cashier_popup_save_and_open_cashier_button = '[data-testid="order-cashier__button__opening-session-submit"]';
    this.cashier_product_list_open_cashier_popup_success_open_cashier_snackbar = '[data-testid="cashier-order__notification__create-session-success__message"]';
    // Save draft popup
    this.cashier_draft_popup_title = '[data-testid="cashier__modal__draft-order__title"]';
    this.cashier_draft_popup_desc = '[data-testid="cashier__modal__draft-order__text__description"]';
    this.cashier_draft_popup_total_order_label = '[data-testid="cashier__modal__draft-order__order-total__label"]';
    this.cashier_draft_popup_total_product = '[data-testid="cashier__modal__draft-order__order-product__value"]';
    this.cashier_draft_popup_total_qty = '[data-testid="cashier__modal__draft-order__order-quantity__value"]';
    this.cashier_draft_popup_total_price = '[data-testid="cashier__modal__draft-order__order-price__value"]';
    this.cashier_draft_popup_draft_name = '[data-testid="cashier__modal__draft-order__input__order-name"]';
    this.cashier_draft_popup_draft_notes = '[data-testid="cashier__modal__draft-order__input__order-notes"]';
    this.cashier_draft_popup_save_button = '[data-testid="cashier__modal__draft-order__button__save"]';
    this.cashier_draft_popup_back_button = '[data-testid="cashier__modal__draft-order__button__back"]';
    // Set product discount popup
    this.cashier_discount_product_popup_title = '[data-testid="order-cashier__set-discount-modal__title"]';
    this.cashier_discount_product_popup_desc = '[data-testid="order-cashier__set-discount-modal__text__description"]';
    this.cashier_discount_product_popup_img = '[data-testid="order-cashier__set-discount-modal__image__product-variant"]';
    this.cashier_discount_product_popup_product_name = '[data-testid="order-cashier__set-discount-modal__text__product-variant"]';
    this.cashier_discount_product_popup_discount_label = '[data-testid="order-cashier__set-discount-modal__label__discount-type"]';
    this.cashier_discount_product_popup_nominal_radio = '[data-testid="order-cashier__set-discount-modal__radio__discount-price"]';
    this.cashier_discount_product_popup_percentage_radio = '[data-testid="order-cashier__set-discount-modal__radio__discount-percentage"]';
    this.cashier_discount_product_popup_discount_value = '[data-testid="order-cashier__set-discount-modal__input__discount-value"]';
    this.cashier_discount_product_popup_discount_notes = '[data-testid="order-cashier__set-discount-modal__input__notes"]';
    this.cashier_discount_product_popup_save = '[data-testid="order-cashier__set-discount-modal__button__save"]';
    this.cashier_discount_product_popup_back = '[data-testid="order-cashier__set-discount-modal__button__cancel"]';

    //total pembelian dekstop popuop
    this.total_pembelian_amount_total_belanja_popup = '[data-testid="order-cashier-pricing__text__preview-total-purchase-price-value"]';
    this.point_yang_ditukarkan_total_belanja_popup = '[data-testid="order-cashier-pricing__text__preview-redeem-point-amount"]';

// total point yang di pakai di page sucess create transaction
    this.point_yang_digunakan_sucess_transaction_popup = '[data-testid="order-cashier__text__order-success-point-redeemed-value"]';
// ke menu kasir
    this.kasir_menu = '[data-id="home__menu__kasir"]';

    this.order_menu = '[data-testid="home__menu__order-list"]';

    //poin yang di dapatkan di sucess page
    this.Poin_Yang_Didapatkan_sucess_Popup =  '[data-testid="order-cashier__text__order-success-point-accumulated-value"]';

    //tombol draft 
    this.simpanDraftButton = '[//*[@id="__next"]/div/div[3]/main/div/div[3]/div[1]/div[2]/div/div/div[3]/div/div[2]/div[2]/button[1]]';

    // menu draft
    this.draftOrderKasirMenu = '[data-testid="home__menu__draft-order"]';

    // menu kasir
    this.menuKasir = '[data-testid="home__menu__kasir"]';

    // close kasir
    this.tutupKasirButton = '[data-testid="order-cashier__button__close-cashier"]';
    this.totalUangDiKasir = '[data-testid="order-cashier__field__closing-session-balance"]';
    this.keteranganTutupKasir = '[data-testid="order-cashier__field__closing-session-desc"]';
    this.tombolConfirmTutupKasir = '[data-testid="order-cashier__button__closing-session-submit"]';
    this.buatorderbaru_TutupKasirPopup = '[data-testid="order-cashier__button__closing-preview-create-new-order"]';


    // popup draft kasir
    this.totalProductOrderPopupDraft = '[data-testid="cashier__modal__draft-order__order-product__value"]';
    this.totalBarangOrderPopupDraft = '[data-testid="cashier__modal__draft-order__order-quantity__value"]';
    this.totalPriceOrderPopupDraft = '[data-testid="cashier__modal__draft-order__order-price__value"]';
    this.namaOrderPopUpDraft = '[data-testid="cashier__modal__draft-order__input__order-name"]';
    this.catatanOrderPopupDraft = '[data-testid="cashier__modal__draft-order__input__order-notes"]';
    this.kembaliButtonPopupDraft = '[data-testid="cashier__modal__draft-order__button__cancel"]';
    this.simpanOrderPopupDraft = '[data-testid="cashier__modal__draft-order__button__save"]';
    this.errorMessageNamaOrderPopupDraft = '[data-testid="cashier__modal__draft-order__input__order-name__error"]';

    // discount per product
    this.addDiscountProduct = '[data-testid="order-cashier__button__add-discount"]';
    // pop up atur harga prodak diskon per prodak
    this.radioButtonDiskonNominal = '[data-testid="order-cashier__set-discount-modal__radio__discount-price"]';
    this.radioButtonDiskonPercentage = '[data-testid="order-cashier__set-discount-modal__radio__discount-percentage"]';
    this.aturDiskonField = '[data-testid="order-cashier__set-discount-modal__input__discount-value"]';
    this.catatanAturDiskonProdak = '[data-testid="order-cashier__set-discount-modal__input__notes"]';
    this.SimpanDiskonProdakButton = '[data-testid="order-cashier__set-discount-modal__button__save"]';
    this.KeluarFromPopupAturDiskonButton = '[data-testid="order-cashier__set-discount-modal__button__cancel"]';

    // diskon per prodak
    this.harga_coret_discount_perproduct = '[data-testid="order-cashier__text__preview-cart-discounted-price"]';
    this.harga_perprodak_after_diskon_perprodak = '[data-testid="order-cashier__text__preview-cart-price"]';

    // popup ganti pembeli informasi tambahan
    this.close_informasi_tambahan_popup = '[data-testid="order-cashier__button__other-info-modal-close"]';

    // popup diskon on the fly
    this.value_diskon_onthefly = '[data-testid="cashier-discount-label__text__discount-value"]';
    this.button_close_popup_onthefly = '[data-testid="__button__close"]'; 

    // diskon auto applly data
    this.discount_name_auto_apply_on_popup_promosi_diskon = '[data-testid="__text__promo-title"]';
    this.discount_value_auto_apply_on_popup_promosi_diskon = '[data-testid="__text__promo-calculated-amount"]';
    this.discount_name_onthefly_on_popup_promosi_diskon = '[data-testid="cashier-discount-label__text__discount-label"]';
    this.lihat_detail_promo_autoapply = '[data-testid="__button__promo-see-detail"]';
    this.detail_promo_autoapply= '[data-testid="__text__promo-calculated-amount"]';
    

    // popup total belanja terkait diskon onthefly dan auto apply
    this.list_dicount_value =  '[data-testid="order-cashier-pricing__text__preview-promo-amount"]';

    // klik prodak after search
    this.choose_product = '[data-testid="order-cashier__button__list_product"]';

    //klik button close popup total belanja 
    this.close_x_total_belanja_popup = '//*[@id="headlessui-dialog-:r5j:"]/div/div[2]/div[1]/button/svg';

    // qqt prodak di detail order
    this.qty_product_detail_order ='[data-testid="order-cashier__text__preview-cart-quantity-counter"]';

    // rounding up value in detail total belanja
    this.rounding_up_value = '[data-testid="order-cashier-pricing__text__preview-rounding-up-amount"]';

    // note discount onthefly
    this.note_discount_onthefly_popup = '[data-testid="cashier-discount-form__field__preview-input-notes"]';

    //tambah diskon onthefly
    this.add_onthefly_discount = '//*[@id="headlessui-dialog-:rmv:"]/div/div[2]/div[2]/div/form/div[2]/button'

    //value potongan harga in Promotion popup
    this.value_onthefly_in_popup_promotion = '[data-testid="__text__promo-calculated-amount"]';

    //kembali link popup promosi
    this.kembali_link_popup_Promotion = '[data-testid="undefined__button__close"]';

    // button + add qtt atc
    this.plush_button_add_qtt_list_product_atc = '[data-testid="order-cashier__button__preview-cart-plus"]';
    this.text_field_add_qtt_atc ='[data-testid="order-cashier__input__manual-update-quantity"]';

   // link promosi 
    this.link_promotion_discount_onthefly = '[data-testid="order-cashier__text__preview-promo-applied-label"]';
    //radio button promosi manual apply
    this.radio_button_manual_apply_promotion = '[data-testid="__radio__apply_manual_promo"]';
    // potongan diskon 
    this.amount_label_discount_promotion_onthefly = '[data-testid="__text__promo-calculated-amount"]';

    //voucher in promotion onthefly popup
    this.voucher_button_in_prmotion_and_discount_popup = '[data-testid="undefined__button__update-voucher"]';
    this.voucher_field = '[data-testid="__input__voucher-code__text-field"]';
    this.terapkan_button = '[data-testid="__button__validate-voucher"]';
    this.add_voucher_button = '[data-testid="__button__add-voucher"]';
    this.simpan_button = '[data-testid="__button__save"]';

    // promotion onthefly
    this.add_promotionr_button ='[data-testid="cashier-discount-form__button__add-discount"]';

    // popup promotion data
    this.list_promo_and_discount_data_in_popup_promosi = 'xpath=//*[@id="headlessui-dialog-:r3v:"]/div/div[2]/div[2]';

    // total belanja detail 
    this.total_pembelian_in_popup_total_belanja = '[data-testid="order-cashier-pricing__text__preview-total-purchase-price-value"]';
    this.promo_diskon_name = '[data-testid="order-cashier-pricing__text__preview-promo-title"]';
    this.promo_diskon_value = '[data-testid="order-cashier-pricing__text__preview-promo-amount"]';
    this.total_belanja_in_popup_total_belanja = '[data-testid="order-cashier-pricing__text__preview-total-price-amount"]';

// new componen for popup pemilihan pembayaran
    this.total_tagihan_pilih_pembayaran_popup = '[data-testid="cashier-split-payment__info__total__value"]'

    // new revamp 
    this.pilih_pembayaran_button = '[data-testid="order-cashier__button__preview-continue"]'
    this.total_pembayaran_in_popup_payment = '[data-testid="cashier-split-payment__info__total__value"]'
    this.total_pembayaran_debit = '[data-testid="cashier-split-payment__info__payment-method__value__debit"]'
    this.total_pembayaran_Kartu_kredit = '[data-testid="cashier-split-payment__info__payment-method__value__credit-card"]'
    this.total_pembayaran_tunai = '[data-testid="cashier-split-payment__info__payment-method__value__cash"]'
    this.total_pembayaran_qris = '[data-testid="cashier-split-payment__info__payment-method__value__qris"]'
    this.total_pembayaran_ewallet = '[data-testid="cashier-split-payment__info__payment-method__value__e-wallet"]'
    this.total_sisa_pembayaran = '[data-testid="cashier-split-payment__info__outstanding__value"]'


    // payment metode : 
    this.debit = '[data-testid="cashier-split-payment__button__debit"]'
    this.kartu_kredit = '[data-testid="cashier-split-payment__button__credit-card"]'
    this.tunai = '[data-testid="cashier-split-payment__button__cash"]'
    this.qris = '[data-testid="cashier-split-payment__button__qris"]'
    this.ewallet = '[data-testid="cashier-split-payment__button__e-wallet"]'


    this.credit_button = '[data-testid="cashier-split-payment__button__store-credit"]'
    this.reference_number_field = '[data-testid="cashier-split-payment__text-field__reference"]'

    this.kasir_total_value_in_popup_payment = '[data-testid="cashier-payment-method__total__value"]'
    this.nominal_input_field = '[data-testid="cashier-payment-method__text-field__amount-value"]'
    this.payment_note_field = '[data-testid="cashier-payment-method__text-field__notes-value"]'
    this.payment_simpan_button = '[data-testid="cashier-payment-method__button__submit-payment"]'
    this.sisa_tagihan = '[data-testid="cashier-payment-method__outstanding__value"]'
    

    this.selesaikan_transakci_button = '[data-testid="cashier-split-payment__button__submit"]'

    this.button_uang_pas = '[data-testid="cashier-payment-method__button__exact-amount"]'

    this.retur_credit_field_input = '[data-testid="cashier-split-payment__input__store-credit-code__text-field"]'
    this.terapkan_button_credit = '[data-testid="cashier-split-payment__button__validate-voucher"]'
    this.nominal_credit_popup_apply = '[data-testid="cashier-split-payment__text__amount"]'
    this.status_apply_credit = '[data-testid="cashier-split-payment__text__hint"]'
    this.button_selesai_apply_credit = '[data-testid="cashier-split-payment__button__save"]'

    this.credit_in_rincian_payment = '[data-testid="cashier-split-payment__info__payment-method__label__store-credit"]'
    this.credit_value_in_rincian_payment = '[data-testid="cashier-split-payment__info__payment-method__value__store-credit"]'
    this.cash_in_rincian_payment = '[data-testid="cashier-split-payment__info__payment-method__label__cash"]'
    this.account_menu = '[data-testid="home__menu__my-account"]'
    this.logout_button = '[data-testid="home__dropdown-menu__keluar"]'
    this.product_stock_value = '[data-testid="order-cashier__text__list_product-stock"]'
}



async cashierValidateTotalPembayarantUsingCreditAndTunai(split_payment_data, total_base_price_data_product, retur_data)
{
    var total_tagihan_pilih_pembayaran_popup = await this.page.textContent(this.total_tagihan_pilih_pembayaran_popup);
    var total_tagihan_pilih_pembayaran_popup_int = parseInt(total_tagihan_pilih_pembayaran_popup.replace(/\D/g, ""));
    console.log('total yang harus dibayarkan  = ' + total_tagihan_pilih_pembayaran_popup)
    expect(total_tagihan_pilih_pembayaran_popup_int).toEqual(total_base_price_data_product.total_payment)

    var credit_value_in_rincian_payment = await this.page.textContent(this.credit_value_in_rincian_payment);
    var credit_value_in_rincian_payment_int = parseInt(credit_value_in_rincian_payment.replace(/\D/g, ""));
    console.log('total credit yang di pakai  = ' + credit_value_in_rincian_payment)
    expect(credit_value_in_rincian_payment_int).toEqual(retur_data.total_value_retur)
    split_payment_data.Credit_retur = credit_value_in_rincian_payment_int

    var total_pembayaran_tunai = await this.page.textContent(this.total_pembayaran_tunai);
    var total_pembayaran_tunai_int = parseInt(total_pembayaran_tunai.replace(/\D/g, ""));
    console.log('total sisa yang di bayarkan pake cash  = ' + total_pembayaran_tunai)
    split_payment_data.Tunai = total_pembayaran_tunai_int


    var total_sisa_pembayaran = await this.page.textContent(this.total_sisa_pembayaran);
    var total_sisa_pembayaran_int = parseInt(total_sisa_pembayaran.replace(/\D/g, ""));
    console.log('sisa pembayaran = ' + total_sisa_pembayaran)
    
    var total_pembayaran = total_pembayaran_tunai_int+credit_value_in_rincian_payment_int
    expect(total_tagihan_pilih_pembayaran_popup_int).toEqual(total_pembayaran)

    var total_sisa = total_tagihan_pilih_pembayaran_popup_int-total_pembayaran
    expect(total_sisa_pembayaran_int).toEqual(total_sisa)

}
async cashierApplyCredit(){
    await this.page.click(this.button_selesai_apply_credit, {timeout:20000}) 
    await this.page.waitForTimeout(1000);
}

async cashierInputCredit(retur_data){
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.retur_credit_field_input, retur_data.retur_code, {timeout:50000});
    
    await this.page.click(this.terapkan_button_credit, {timeout:20000}) 
}

async cashierValiateCreditTerpasang(retur_data){
    var nominal_credit_popup_apply = await this.page.textContent(this.nominal_credit_popup_apply);
    var nominal_credit_popup_apply_int = parseInt(nominal_credit_popup_apply.replace(/\D/g, ""));
    console.log('total credit di popop apply  = ' + nominal_credit_popup_apply)
    expect(nominal_credit_popup_apply_int).toEqual(retur_data.total_value_retur)

    var status_apply_credit = await this.page.textContent(this.status_apply_credit);
    expect(status_apply_credit).toEqual('Kredit Toko terpasang!')

}

async cashierClickmasukNKodeKreditTokoButton()
{
    await this.page.click(this.credit_button, {timeout:20000}) 
}
async cashierValidateSinglePaymentUsingTunai(){
    var total_tagihan_pilih_pembayaran_popup = await this.page.textContent(this.total_tagihan_pilih_pembayaran_popup);
    var total_tagihan_pilih_pembayaran_popup_int = parseInt(total_tagihan_pilih_pembayaran_popup.replace(/\D/g, ""));
    console.log('total tagihan pilih pembayaran popup = ' + total_tagihan_pilih_pembayaran_popup)
    
    var total_pembayaran_tunai = await this.page.textContent(this.total_pembayaran_tunai);
    var total_pembayaran_tunai_int = parseInt(total_pembayaran_tunai.replace(/\D/g, ""));
    console.log('total yang di bayar pake cash popup = ' + total_pembayaran_tunai)

    var total_sisa_pembayaran = await this.page.textContent(this.total_sisa_pembayaran);
    var total_sisa_pembayaran_int = parseInt(total_sisa_pembayaran.replace(/\D/g, ""));
    console.log('total sisa bayaran = ' + total_sisa_pembayaran)

    expect(total_tagihan_pilih_pembayaran_popup_int).toEqual(total_pembayaran_tunai_int)

    var calculate_sisa = total_tagihan_pilih_pembayaran_popup_int - total_pembayaran_tunai_int

    expect(total_sisa_pembayaran_int).toEqual(calculate_sisa)

    
}


async cashierInputSinglePaymentTunaiUsingClickUangPasButton( ){
    await this.page.click(this.button_uang_pas, {timeout:20000})

    var nominal_input_field = await this.page.inputValue(this.nominal_input_field);
    var nominal_input_field_int = parseInt(nominal_input_field.replace(/\D/g, ""));
    console.log('pembayaran cash yang otomatis keisi = ' + nominal_input_field_int)
    
    var kasir_total_value_in_popup_payment = await this.page.textContent(this.kasir_total_value_in_popup_payment);
    var kasir_total_value_in_popup_payment_int = parseInt(kasir_total_value_in_popup_payment.replace(/\D/g, ""));
    console.log('pembayaran yang harus di bayar = ' + kasir_total_value_in_popup_payment_int)

    expect(nominal_input_field_int).toEqual(kasir_total_value_in_popup_payment_int)

    var sisa_tagihan = await this.page.textContent(this.sisa_tagihan);
    var sisa_tagihan_int = parseInt(sisa_tagihan.replace(/\D/g, ""));
    console.log('sisa pembayaran = ' + sisa_tagihan_int)

    var calculation_sisa_tagihan = nominal_input_field_int - kasir_total_value_in_popup_payment_int

    expect(calculation_sisa_tagihan).toEqual(sisa_tagihan_int)
}


async cashierValidatetotalPriceSingeProduct(total_base_price_data_product, base_price_data_product, product_qtt){
    
    var harga_perprodak_after_diskon_perprodak = await this.page.textContent(this.harga_perprodak_after_diskon_perprodak);
    var harga_perprodak_after_diskon_perprodak_int = parseInt(harga_perprodak_after_diskon_perprodak.replace(/\D/g, ""));
    console.log('harga per prodak di list ATC = ' + harga_perprodak_after_diskon_perprodak)
    base_price_data_product.base_price_product1 = harga_perprodak_after_diskon_perprodak_int

    console.log('qtt prodak = ' + product_qtt.product1)

    var total_price = product_qtt.product1 * harga_perprodak_after_diskon_perprodak_int
    console.log('kalkulasi total harga belanja  = ' + total_price)

    var cashier_preview_product_price = await this.page.textContent(this.cashier_preview_product_price);
    var cashier_preview_product_price_int = parseInt(cashier_preview_product_price.replace(/\D/g, ""));
    console.log('total harga per prodak di list ATC = ' + cashier_preview_product_price)

    var total_belanja_in_popup_total_belanja = await this.page.textContent(this.total_belanja_in_popup_total_belanja);
    var total_belanja_in_popup_total_belanja_int = parseInt(total_belanja_in_popup_total_belanja.replace(/\D/g, ""));
    console.log('total harga belanja  = ' + total_belanja_in_popup_total_belanja)


    expect(total_belanja_in_popup_total_belanja_int).toEqual(cashier_preview_product_price_int)
    expect(total_price).toEqual(total_belanja_in_popup_total_belanja_int)

    total_base_price_data_product.total_payment = total_belanja_in_popup_total_belanja_int
    console.log('total harga belanja set  = ' + total_belanja_in_popup_total_belanja_int)

}

async cashierValidatemultiPayment(payment_data){
    await this.page.waitForTimeout(1000);

    var total_tagihan_pilih_pembayaran_popup = await this.page.textContent(this.total_tagihan_pilih_pembayaran_popup);
    var total_tagihan_pilih_pembayaran_popup_int = parseInt(total_tagihan_pilih_pembayaran_popup.replace(/\D/g, ""));
    console.log('total tagihan di popup = ' + total_tagihan_pilih_pembayaran_popup_int)
    payment_data.total_payment = total_tagihan_pilih_pembayaran_popup_int

    var total_pembayaran_debit = await this.page.textContent(this.total_pembayaran_debit);
    var total_pembayaran_debit_int = parseInt(total_pembayaran_debit.replace(/\D/g, ""));
    console.log('yang udah di ayar oleh debit= ' + total_pembayaran_debit_int)

    var total_pembayaran_tunai = await this.page.textContent(this.total_pembayaran_tunai);
    var total_pembayaran_tunai_int = parseInt(total_pembayaran_tunai.replace(/\D/g, ""));
    console.log('yang udah di ayar oleh tunai= ' + total_pembayaran_tunai_int)

    var total_sisa_pembayaran = await this.page.textContent(this.total_sisa_pembayaran);
    var total_sisa_pembayaran_int = parseInt(total_sisa_pembayaran.replace(/\D/g, ""));
    console.log('yang udah di ayar oleh tunai= ' + total_sisa_pembayaran_int)
    

    var selisih = total_tagihan_pilih_pembayaran_popup_int - total_pembayaran_debit_int
    expect(selisih).toEqual(payment_data.sisa_pembayaran)

    
}

async cashierInputTheRestValueAmountFromTotalPaymentUsingClickUangPasButton(payment_data, total_base_price_data_product){
    await this.page.click(this.button_uang_pas, {timeout:20000})

    var nominal_input_field = await this.page.inputValue(this.nominal_input_field);
    var nominal_input_field_int = parseInt(nominal_input_field.replace(/\D/g, ""));
    console.log('pembayaran cash yang otomatis keisi = ' + nominal_input_field_int)
    
    var kasir_total_value_in_popup_payment = await this.page.textContent(this.kasir_total_value_in_popup_payment);
    var kasir_total_value_in_popup_payment_int = parseInt(kasir_total_value_in_popup_payment.replace(/\D/g, ""));
    console.log('pembayaran yang harus di bayar = ' + kasir_total_value_in_popup_payment_int)

    expect(nominal_input_field_int).toEqual(kasir_total_value_in_popup_payment_int)

    var sisa_tagihan = await this.page.textContent(this.sisa_tagihan);
    var sisa_tagihan_int = parseInt(sisa_tagihan.replace(/\D/g, ""));
    console.log('sisa pembayaran = ' + sisa_tagihan_int)

    var calculation_sisa_tagihan = nominal_input_field_int - kasir_total_value_in_popup_payment_int

    expect(calculation_sisa_tagihan).toEqual(sisa_tagihan_int)
    expect(payment_data.sisa_pembayaran).toEqual(nominal_input_field_int)
}

async cashierChooicePaymentUsingCash(){
    await this.page.click(this.tunai, {timeout:20000});
    await this.page.waitForTimeout(1000);
}

async cashierCheckSisaPembayaran(payment_data){
    await this.page.waitForTimeout(1000);

    var total_sisa_pembayaran = await this.page.textContent(this.total_sisa_pembayaran);
    var total_sisa_pembayarant_int = parseInt(total_sisa_pembayaran.replace(/\D/g, ""));
    console.log('sisa pembayaran di popup = ' + total_sisa_pembayarant_int)
    expect(total_sisa_pembayarant_int).toEqual(payment_data.sisa_pembayaran)

    
    var total_tagihan_pilih_pembayaran_popup = await this.page.textContent(this.total_tagihan_pilih_pembayaran_popup);
    var total_tagihan_pilih_pembayaran_popup_int = parseInt(total_tagihan_pilih_pembayaran_popup.replace(/\D/g, ""));
    console.log('total taihan di popup = ' + total_tagihan_pilih_pembayaran_popup_int)

    var total_pembayaran_debit = await this.page.textContent(this.total_pembayaran_debit);
    var total_pembayaran_debit_int = parseInt(total_pembayaran_debit.replace(/\D/g, ""));
    console.log('yang udah di ayar oleh debit= ' + total_pembayaran_debit_int)

    var selisih = total_tagihan_pilih_pembayaran_popup_int - total_pembayaran_debit_int
    expect(selisih).toEqual(payment_data.sisa_pembayaran)

    
}

async cashierClickSelesaikanTransaksi(){
    await this.page.waitForTimeout(1000);
    await this.page.click(this.selesaikan_transakci_button, {timeout:20000});
}

async cashierInputReference(payment_data){
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.reference_number_field, payment_data.reference, {timeout:50000});
}

async cashierValidateFinalPriceSinglePaymentUsingDebit(){
    var total_pembayaran_in_popup_payment = await this.page.textContent(this.total_pembayaran_in_popup_payment);
    var total_pembayaran_in_popup_payment_int = parseInt(total_pembayaran_in_popup_payment.replace(/\D/g, ""));
    console.log('total harga di popup pilih pembayaran = ' + total_pembayaran_in_popup_payment_int)

    var total_pembayaran_debit = await this.page.textContent(this.total_pembayaran_debit);
    var total_pembayaran_debit_int = parseInt(total_pembayaran_debit.replace(/\D/g, ""));
    console.log('total harga di popup pilih pembayaran debit = ' + total_pembayaran_debit_int)

    var total_sisa_pembayaran = await this.page.textContent(this.total_sisa_pembayaran);
    var total_sisa_pembayaran_int = parseInt(total_sisa_pembayaran.replace(/\D/g, ""));
    console.log('total sisa pembayaran = ' + total_sisa_pembayaran_int)


    var sisa_pembayaran_calculation_in_final_popup_payment = total_pembayaran_debit_int - total_pembayaran_in_popup_payment_int

    expect(total_pembayaran_in_popup_payment_int).toEqual(total_pembayaran_in_popup_payment_int)
    expect(sisa_pembayaran_calculation_in_final_popup_payment).toEqual(total_sisa_pembayaran_int)

}


async cashierInputValueAmountNotFullFromTotalPayment(payment_data, total_base_price_data_product){
    await this.page.waitForTimeout(1000);

    var kasir_total_value_in_popup_payment = await this.page.textContent(this.kasir_total_value_in_popup_payment);
    var kasir_total_value_in_popup_payment_int = parseInt(kasir_total_value_in_popup_payment.replace(/\D/g, ""));
    console.log('total harga di popup pembayaran input value  = ' + kasir_total_value_in_popup_payment_int)
    console.log('total harga di list setelah diskon dll = ' + total_base_price_data_product.total_payment)

    expect(kasir_total_value_in_popup_payment_int).toEqual(total_base_price_data_product.total_payment)
    await this.page.waitForTimeout(1000);

    var sisa_value = kasir_total_value_in_popup_payment_int - payment_data.first_amount
    console.log('sisa pembayran pertama = ' + sisa_value)

    await this.page.fill(this.nominal_input_field, payment_data.first_amount, {timeout:50000});

    var sisa_tagihan = await this.page.textContent(this.sisa_tagihan);
    var sisa_tagihan_int = parseInt(sisa_tagihan.replace(/\D/g, ""));
    console.log('sisa pembayaran = ' + sisa_tagihan_int)

    expect(sisa_value).toEqual(sisa_tagihan_int)

    payment_data.sisa_pembayaran = sisa_value
    payment_data.scond_amount = sisa_value

}
async cashierInputValueAmountSameWithTotalPayment(total_base_price_data_product){
    await this.page.waitForTimeout(1000);

    var kasir_total_value_in_popup_payment = await this.page.textContent(this.kasir_total_value_in_popup_payment);
    var kasir_total_value_in_popup_payment_int = parseInt(kasir_total_value_in_popup_payment.replace(/\D/g, ""));
    console.log('total harga di popup pembayaran input value  = ' + kasir_total_value_in_popup_payment_int)
    console.log('total harga di list setelah diskon dll = ' + total_base_price_data_product.total_payment)

    expect(kasir_total_value_in_popup_payment_int).toEqual(total_base_price_data_product.total_payment)
    await this.page.waitForTimeout(1000);
    kasir_total_value_in_popup_payment_int = kasir_total_value_in_popup_payment_int.toString();
    await this.page.fill(this.nominal_input_field, kasir_total_value_in_popup_payment_int, {timeout:50000});

    var sisa_tagihan = await this.page.textContent(this.sisa_tagihan);
    var sisa_tagihan_int = parseInt(sisa_tagihan.replace(/\D/g, ""));
    console.log('sisa pembayaran = ' + sisa_tagihan_int)

    var sisa_pembayaran_calculation = kasir_total_value_in_popup_payment_int - total_base_price_data_product.total_payment
    console.log('sisa pembayaran calculation = ' + sisa_pembayaran_calculation)

    expect(sisa_pembayaran_calculation).toEqual(sisa_tagihan_int)

}
async cashierClickSimpanButton(){
    await this.page.click(this.payment_simpan_button, {timeout:20000});

}

async cashierInputCatatanBank(payment_data){
    await this.page.fill(this.payment_note_field, payment_data.spesific_payment1, {timeout:50000});
}

async cashierChooicePaymentUsingDebit(){
    await this.page.click(this.debit, {timeout:20000});
}

async cashierClickPilihPembayaran(){
    await this.page.waitForTimeout(1000);
    await this.page.click(this.pilih_pembayaran_button, {timeout:20000});
    await this.page.waitForTimeout(1000);

}

async cashierValidateTotalPembayaranInPopupPilihPayment(total_base_price_data_product){
    var total_pembayaran_in_popup_payment = await this.page.textContent(this.total_pembayaran_in_popup_payment);
    var total_pembayaran_in_popup_payment_int = parseInt(total_pembayaran_in_popup_payment.replace(/\D/g, ""));
    console.log('total harga di popup pembayaran= ' + total_pembayaran_in_popup_payment_int)
    console.log('total harga di list setelah diskon dll = ' + total_base_price_data_product.total_payment)

    expect(total_pembayaran_in_popup_payment_int).toEqual(total_base_price_data_product.total_payment)

}

async cashierClickPilihPembayaranButton(){
    await this.page.waitForTimeout(1000);
    await this.page.click(this.cashier_preview_continue_button, {timeout:20000});
    await this.page.waitForTimeout(1000);
}

async cashierValidateTotalPembayaranInATC(atc_data){
    
    var cashier_preview_product_price1 = await this.page.textContent(this.cashier_preview_product_price+">> nth=0");
    var cashier_preview_product_price1_int = parseInt(cashier_preview_product_price1.replace(/\D/g, ""));
    console.log('harga prodak 1 = ' + cashier_preview_product_price1_int)
    console.log('di tambah')

    var cashier_preview_product_price2 = await this.page.textContent(this.cashier_preview_product_price+">> nth=1");
    var cashier_preview_product_price2_int = parseInt(cashier_preview_product_price2.replace(/\D/g, ""));
    console.log('harga prodak 2 = ' + cashier_preview_product_price2_int)
    console.log('sama dengan')

    var cashier_preview_order_amount_value = await this.page.textContent(this.cashier_preview_order_amount_value);
    var cashier_preview_order_amount_value_int = parseInt(cashier_preview_order_amount_value.replace(/\D/g, ""));
    console.log('total pembayaran = ' + cashier_preview_order_amount_value_int)

    var total_product = cashier_preview_product_price1_int + cashier_preview_product_price2_int
    expect(cashier_preview_order_amount_value_int).toEqual(total_product)

    atc_data.total_price = cashier_preview_order_amount_value_int
}

async CashierValidateTotalPembayaranInPopupPilihPembayaran(atc_data){
    var total_tagihan_pilih_pembayaran_popup = await this.page.textContent(this.total_tagihan_pilih_pembayaran_popup);
    var total_tagihan_pilih_pembayaran_popup_int = parseInt(total_tagihan_pilih_pembayaran_popup.replace(/\D/g, ""));

    expect(total_tagihan_pilih_pembayaran_popup_int).toEqual(atc_data.total_price)

}

async cashierGoToOrderList(){
    await this.page.waitForTimeout(2000);
    await this.page.click(this.order_menu, {timeout:20000}); 
    await this.page.waitForTimeout(1000);
}

async cashierSeeSuccessTransactionPopup(transaction_data, recipient_data){
    await this.page.waitForTimeout(5000);
    var cashier_transaction_sucess_no_order_value = await this.page.textContent(this.cashier_transaction_sucess_no_order_value);
    console.log(cashier_transaction_sucess_no_order_value)
    transaction_data.no_order = cashier_transaction_sucess_no_order_value;
    
    var cashier_transaction_sucess_payment_status_value = await this.page.textContent(this.cashier_transaction_sucess_payment_status_value);
    console.log(cashier_transaction_sucess_payment_status_value)
    transaction_data.payment_metode = cashier_transaction_sucess_payment_status_value;

    //Validate the transaction is for customer or not (pelanggan umum)
    if (await this.page.isVisible(this.cashier_transaction_sucess_regular_recipient_name)) {
        const recipient_name_in_popup_success = await this.page.textContent(this.cashier_transaction_sucess_regular_recipient_name);
        console.log('Customer name = ' + recipient_name_in_popup_success);
        expect(recipient_data.name).toEqual(recipient_name_in_popup_success);
    } else {
        var cashier_transaction_sucess_general_recipient = await this.page.textContent(this.cashier_transaction_sucess_general_recipient);
        console.log(cashier_transaction_sucess_general_recipient)
        transaction_data.recipient =  cashier_transaction_sucess_general_recipient
    }

    var cashier_transaction_sucess_total_product_ordered = await this.page.textContent(this.cashier_transaction_sucess_total_product_ordered);
    console.log(cashier_transaction_sucess_total_product_ordered)
    transaction_data.total_product_order =  cashier_transaction_sucess_total_product_ordered

    await this.page.click(this.cashier_transaction_sucess_create_new_order_button, {timeout:20000}); 
    await this.page.waitForTimeout(1000);    
}



async cashierbayarLangsung(){
    await this.page.waitForTimeout(1000);
    await this.page.click(this.cashier_product_list_pay_now_button, {timeout:20000}); 
    await this.page.waitForTimeout(3000);
}

async cashierValidateAutoPromotionApplied(promotion_create_data, promotion_data){
    await this.page.textContent(this.cashier_preview_promo_auto_applied_label);
    await this.page.click(this.cashier_preview_promo_auto_applied_label, {timeout:20000}); 

    await this.page.waitForTimeout(3000);
    
    var promotion_name = await this.page.textContent(this.cashier_preview_promo_auto_applied_name+">> nth=0");
    expect(promotion_name).toBe(promotion_data.name)

    var discount_value = await this.page.textContent(this.discount_value_auto_apply_on_popup_promosi_diskon+">> nth=0");
    var discount_value_int = discount_value.replace(/[^\d]/g, '')
    expect(discount_value_int).toBe(promotion_create_data.discount_value)

    var promotion_min_pembelian = await this.page.textContent(this.cashier_preview_promo_min_pembelian+">> nth=0");
    var promotion_min_pembelian_number = promotion_min_pembelian.replace(/[^\d]/g, '')
    expect(promotion_min_pembelian_number).toBe(promotion_create_data.min_nominal_order_schema)

}

async cashierClosePopupPromosi(){
    await this.page.waitForTimeout(1000);
    await this.page.click(this.cashier_preview_discount_popup_close, {timeout:20000}); 
    
}
async cashierValidateSingleTransactionTotalBelanjaInTotalBelanjaPopup(total_base_price_data_product, product_qtt){
    await this.page.waitForTimeout(3000);

    var cashier_preview_order_amount_value = await this.page.textContent(this.cashier_preview_order_amount_value);
    console.log(cashier_preview_order_amount_value)
    
    await this.page.click(this.cashier_preview_order_amount_value, {timeout:20000}); 

    await this.page.waitForTimeout(7000);

    var total_pembelian_in_popup_total_belanja = await this.page.textContent(this.total_pembelian_in_popup_total_belanja);
    var total_belanja_in_popup_total_belanja = await this.page.textContent(this.total_belanja_in_popup_total_belanja);

    var type_amount_1 = await this.page.textContent(this.promo_diskon_name+">> nth=0");
    var type_amount_2 = await this.page.textContent(this.promo_diskon_name+">> nth=1");
    var type_amount_3 = await this.page.textContent(this.promo_diskon_name+">> nth=2");
    var type_amount_4 = await this.page.textContent(this.promo_diskon_name+">> nth=3");
    var type_amount_5 = await this.page.textContent(this.promo_diskon_name+">> nth=4");
    var type_amount_6 = await this.page.textContent(this.promo_diskon_name+">> nth=5");

    var discount_amount_1 = await this.page.textContent(this.promo_diskon_value+">> nth=0");
    var discount_amount_2 = await this.page.textContent(this.promo_diskon_value+">> nth=1");
    var discount_amount_3 = await this.page.textContent(this.promo_diskon_value+">> nth=2");
    var discount_amount_4 = await this.page.textContent(this.promo_diskon_value+">> nth=3");
    var discount_amount_5 = await this.page.textContent(this.promo_diskon_value+">> nth=4");
    var discount_amount_6 = await this.page.textContent(this.promo_diskon_value+">> nth=5");

    console.log('--------------')
    console.log(total_pembelian_in_popup_total_belanja)


    console.log('1. ' + type_amount_1 + ' = ' + discount_amount_1)
    console.log('2. ' +type_amount_2 + ' = ' + discount_amount_2)
    console.log('3. ' +type_amount_3 + ' = ' + discount_amount_3)
    console.log('4. ' +type_amount_4 + ' = ' + discount_amount_4)
    console.log('5. ' +type_amount_5 + ' = ' + discount_amount_5)
    console.log('6. ' +type_amount_6 + ' = ' + discount_amount_6)

    console.log(total_belanja_in_popup_total_belanja)

    console.log('harga total di atc kasir  = ' + cashier_preview_order_amount_value + ' harga di popup detail belanja = ' + total_belanja_in_popup_total_belanja);
    if (total_belanja_in_popup_total_belanja !== cashier_preview_order_amount_value) {
        throw new Error(`Expected ${cashier_preview_order_amount_value} to equal ${cashier_preview_order_amount_value}`);
    }

    //calculation
    var total_pembelian_in_popup_total_belanja_int = parseInt(total_pembelian_in_popup_total_belanja.replace(/\D/g, ""));

    var discount_amount_1_int = parseInt(discount_amount_1.replace(/\D/g, ""));
    var discount_amount_2_int = parseInt(discount_amount_2.replace(/\D/g, ""));
    var discount_amount_3_int = parseInt(discount_amount_3.replace(/\D/g, ""));
    var discount_amount_4_int = parseInt(discount_amount_4.replace(/\D/g, ""));
    var discount_amount_5_int = parseInt(discount_amount_5.replace(/\D/g, ""));
    var discount_amount_6_int = parseInt(discount_amount_6.replace(/\D/g, ""));

    var total_belanja_in_popup_total_belanja = parseInt(total_belanja_in_popup_total_belanja.replace(/\D/g, ""));
    
    var calculation = total_pembelian_in_popup_total_belanja_int-discount_amount_1_int-discount_amount_2_int-discount_amount_3_int-discount_amount_4_int-discount_amount_5_int-discount_amount_6_int

    //harus sama
    console.log('hasil perhitungan harga total pembelian dikurang semua diskon dan voucher  = ' + calculation + ' harus sama dengan hyang di display di popup yaitu = ' + total_belanja_in_popup_total_belanja);
    if (calculation !== total_belanja_in_popup_total_belanja) {
        throw new Error(`Expected ${calculation} to equal ${total_belanja_in_popup_total_belanja}`);
      }

    //validate per value perdiskon
     // 1. z khusus POS DisVou Promosi Per Produk >> Z Khusus POS DisVou - Z Khusus POS DisVou: Diskon: Rp 100 , karena beli 7 harusnya - Rp 700 
     var z_khusus_POS_DisVou_Promosi_Per_Produk = product_qtt.product1 * '100';
     console.log('1 >> ' + z_khusus_POS_DisVou_Promosi_Per_Produk + ' harus sama dengan ' + discount_amount_1_int )
     if (z_khusus_POS_DisVou_Promosi_Per_Produk !== discount_amount_1_int) {
        throw new Error(`Expected ${z_khusus_POS_DisVou_Promosi_Per_Produk} to equal ${discount_amount_1_int}`);
      }

     // 2. promosi minimal pembelian auto apply >> 10%
     var min_pembelian_auto_base = (total_pembelian_in_popup_total_belanja_int - z_khusus_POS_DisVou_Promosi_Per_Produk)
     var min_pembelian_auto_final = ('10'/'100')*min_pembelian_auto_base
     console.log('2 >> ' + discount_amount_2_int + ' harus sama dengan ' + min_pembelian_auto_final )
     if (discount_amount_2_int !== min_pembelian_auto_final) {
         throw new Error(`Expected ${discount_amount_2_int} to equal ${min_pembelian_auto_final}`);
       }
    

    // 4 voucher NOMINALAUTO =  5000
    console.log('3 >> ' + discount_amount_3_int + ' harus sama dengan ' + '5000' )
    if (discount_amount_3_int !== 5000) {
        throw new Error(`Expected ${discount_amount_3_int} to equal ${'5000'}`);
      }

    // 5. voucher AUTOPERSEN max 10.000
    console.log('4 >> ' + discount_amount_4_int + ' harus sama dengan ' + '1000' )
    if (discount_amount_4_int !== 10000) {
        throw new Error(`Expected ${discount_amount_4_int} to equal ${'10000'}`);
      }

    //6. diskon 1 = 5 %
    var discount_1_base = total_pembelian_in_popup_total_belanja_int-discount_amount_1_int-discount_amount_2_int-discount_amount_3_int-discount_amount_4_int
    var discount_1_final = ('5'/'100')*discount_1_base
    let discount_1_final_Num = Math.floor(discount_1_final);

    console.log('5 >> ' + discount_1_final_Num + ' harus sama dengan ' + discount_amount_5_int )
    if (discount_1_final_Num !== discount_amount_5_int) {
        throw new Error(`Expected ${discount_1_final_Num} to equal ${discount_amount_5_int}`);
      }
    //7 . diskon  voucher NOMINALAUTO = 10000
    console.log('5 >> ' + discount_amount_6_int + ' harus sama dengan ' + '10000' )
    if (discount_amount_6_int !== 10000) {
        throw new Error(`Expected ${discount_amount_6_int} to equal ${'10000'}`);
      }


    await this.page.click(this.cashier_preview_price_detail_close_button, {timeout:20000}); 
}

async cashierValidateTotalBelanjaInTotalBelanjaPopup(total_base_price_data_product, product_qtt){
    await this.page.waitForTimeout(3000);

    var cashier_preview_order_amount_value = await this.page.textContent(this.cashier_preview_order_amount_value);
    total_base_price_data_product.cashier_preview_order_amount_value = cashier_preview_order_amount_value
    console.log(cashier_preview_order_amount_value)

    await this.page.click(this.cashier_preview_order_amount_value, {timeout:20000}); 

    await this.page.waitForTimeout(7000);

    var total_pembelian_in_popup_total_belanja = await this.page.textContent(this.total_pembelian_in_popup_total_belanja);
    var total_belanja_in_popup_total_belanja = await this.page.textContent(this.total_belanja_in_popup_total_belanja);

    var type_amount_1 = await this.page.textContent(this.promo_diskon_name+">> nth=0");
    var type_amount_2 = await this.page.textContent(this.promo_diskon_name+">> nth=1");
    var type_amount_3 = await this.page.textContent(this.promo_diskon_name+">> nth=2");
    var type_amount_4 = await this.page.textContent(this.promo_diskon_name+">> nth=3");
    var type_amount_5 = await this.page.textContent(this.promo_diskon_name+">> nth=4");
    var type_amount_6 = await this.page.textContent(this.promo_diskon_name+">> nth=5");
    var type_amount_7 = await this.page.textContent(this.promo_diskon_name+">> nth=6");

    var discount_amount_1 = await this.page.textContent(this.promo_diskon_value+">> nth=0");
    var discount_amount_2 = await this.page.textContent(this.promo_diskon_value+">> nth=1");
    var discount_amount_3 = await this.page.textContent(this.promo_diskon_value+">> nth=2");
    var discount_amount_4 = await this.page.textContent(this.promo_diskon_value+">> nth=3");
    var discount_amount_5 = await this.page.textContent(this.promo_diskon_value+">> nth=4");
    var discount_amount_6 = await this.page.textContent(this.promo_diskon_value+">> nth=5");
    var discount_amount_7 = await this.page.textContent(this.promo_diskon_value+">> nth=6");

    console.log('--------------')
    console.log(total_pembelian_in_popup_total_belanja)


    console.log('1. ' + type_amount_1 + ' = ' + discount_amount_1)
    console.log('2. ' +type_amount_2 + ' = ' + discount_amount_2)
    console.log('3. ' +type_amount_3 + ' = ' + discount_amount_3)
    console.log('4. ' +type_amount_4 + ' = ' + discount_amount_4)
    console.log('5. ' +type_amount_5 + ' = ' + discount_amount_5)
    console.log('6. ' +type_amount_6 + ' = ' + discount_amount_6)
    console.log('7. ' +type_amount_7 + ' = ' + discount_amount_7)

    console.log(total_belanja_in_popup_total_belanja)

    //calculation
    var total_pembelian_in_popup_total_belanja_int = parseInt(total_pembelian_in_popup_total_belanja.replace(/\D/g, ""));

    var discount_amount_1_int = parseInt(discount_amount_1.replace(/\D/g, ""));
    var discount_amount_2_int = parseInt(discount_amount_2.replace(/\D/g, ""));
    var discount_amount_3_int = parseInt(discount_amount_3.replace(/\D/g, ""));
    var discount_amount_4_int = parseInt(discount_amount_4.replace(/\D/g, ""));
    var discount_amount_5_int = parseInt(discount_amount_5.replace(/\D/g, ""));
    var discount_amount_6_int = parseInt(discount_amount_6.replace(/\D/g, ""));
    var discount_amount_7_int = parseInt(discount_amount_7.replace(/\D/g, ""));

    var total_belanja_in_popup_total_belanja = parseInt(total_belanja_in_popup_total_belanja.replace(/\D/g, ""));
    
    var calculation = total_pembelian_in_popup_total_belanja_int-discount_amount_1_int-discount_amount_2_int-discount_amount_3_int-discount_amount_4_int-discount_amount_5_int-discount_amount_6_int-discount_amount_7_int

    //harus sama
    console.log('hasil perhitungan harga total pembelian dikurang semua diskon dan voucher  = ' + calculation + ' harus sama dengan hyang di display di popup yaitu = ' + total_belanja_in_popup_total_belanja);

    total_base_price_data_product.total_payment = total_belanja_in_popup_total_belanja
    
    if (calculation !== total_belanja_in_popup_total_belanja) {
        throw new Error(`Expected ${calculation} to equal ${total_belanja_in_popup_total_belanja}`);
      }
    var total_base_price_product3_int = parseInt(total_base_price_data_product.total_base_price_product3.replace(/\D/g, ""));
    var rem_depan_lx_auto = ('10'/'100')*total_base_price_product3_int

    //validate per value perdiskon
     // 1. z khusus POS DisVou Promosi Per Produk >> Z Khusus POS DisVou - Z Khusus POS DisVou: Diskon: Rp 100 , karena beli 7 harusnya - Rp 700 
     var z_khusus_POS_DisVou_Promosi_Per_Produk = product_qtt.product1 * '100';
     console.log('1 >> ' + z_khusus_POS_DisVou_Promosi_Per_Produk + ' harus sama dengan ' + discount_amount_1_int )
     if (z_khusus_POS_DisVou_Promosi_Per_Produk !== discount_amount_1_int) {
        //throw new Error(`Expected ${z_khusus_POS_DisVou_Promosi_Per_Produk} to equal ${discount_amount_1_int}`);
        console.log(discount_amount_1_int + '  vs  '  + z_khusus_POS_DisVou_Promosi_Per_Produk)
        expect(rem_depan_lx_auto).toEqual(discount_amount_1_int);
        console.log(rem_depan_lx_auto + '< sama dengan >' + discount_amount_1_int)
        expect(z_khusus_POS_DisVou_Promosi_Per_Produk).toEqual(discount_amount_2_int);
        console.log(z_khusus_POS_DisVou_Promosi_Per_Produk + '< sama dengan >' + discount_amount_2_int)
      }
      else
    {
        expect(rem_depan_lx_auto).toEqual(discount_amount_2_int);
        console.log(rem_depan_lx_auto + '< sama dengan >' + discount_amount_2_int)
        expect(z_khusus_POS_DisVou_Promosi_Per_Produk).toEqual(discount_amount_1_int);
        console.log(z_khusus_POS_DisVou_Promosi_Per_Produk + '< sama dengan >' + discount_amount_1_int)
    }

    // 3. promosi minimal pembelian auto apply >> 10%
    var min_pembelian_auto_base = (total_pembelian_in_popup_total_belanja_int - z_khusus_POS_DisVou_Promosi_Per_Produk - rem_depan_lx_auto)
    var min_pembelian_auto_final = ('10'/'100')*min_pembelian_auto_base
    console.log('3 >> ' + discount_amount_3_int + ' harus sama dengan ' + min_pembelian_auto_final )
    if (discount_amount_3_int !== min_pembelian_auto_final) {
        throw new Error(`Expected ${discount_amount_3_int} to equal ${min_pembelian_auto_final}`);
      }

    // 4 voucher NOMINALAUTO =  5000
    console.log('4 >> ' + discount_amount_4_int + ' harus sama dengan ' + '5000' )
    if (discount_amount_4_int !== 5000) {
        throw new Error(`Expected ${discount_amount_4_int} to equal ${'5000'}`);
      }

    // 5. voucher AUTOPERSEN max 10.000
    console.log('5 >> ' + discount_amount_5_int + ' harus sama dengan ' + '1000' )
    if (discount_amount_5_int !== 10000) {
        throw new Error(`Expected ${discount_amount_5_int} to equal ${'10000'}`);
      }

    //6. diskon 1 = 5 %
    var discount_1_base = total_pembelian_in_popup_total_belanja_int-discount_amount_1_int-discount_amount_2_int-discount_amount_3_int-discount_amount_4_int-discount_amount_5_int
    var discount_1_final = ('5'/'100')*discount_1_base
    let discount_1_final_Num = Math.floor(discount_1_final);

    console.log('6 >> ' + discount_1_final_Num + ' harus sama dengan ' + discount_amount_6_int )
    if (discount_1_final_Num !== discount_amount_6_int) {
        throw new Error(`Expected ${discount_1_final_Num} to equal ${discount_amount_6_int}`);
      }
    //7 . diskon  voucher NOMINALAUTO = 10000
    console.log('7 >> ' + discount_amount_7_int + ' harus sama dengan ' + '10000' )
    if (discount_amount_7_int !== 10000) {
        throw new Error(`Expected ${discount_amount_7_int} to equal ${'10000'}`);
      }
    await this.page.click(this.cashier_preview_price_detail_close_button, {timeout:20000});
    await this.page.waitForTimeout(2000);

}

async cashierValidatePromotionAndDiscount(){
    await this.page.waitForTimeout(10000);

    var promotion_amount_1 = await this.page.textContent(this.discount_value_auto_apply_on_popup_promosi_diskon+">> nth=0");
    var promotion_amount_2 = await this.page.textContent(this.discount_value_auto_apply_on_popup_promosi_diskon+">> nth=1");
    var promotion_amount_3 = await this.page.textContent(this.discount_value_auto_apply_on_popup_promosi_diskon+">> nth=2");
    var promotion_amount_4 = await this.page.textContent(this.discount_value_auto_apply_on_popup_promosi_diskon+">> nth=3");
    var promotion_amount_5 = await this.page.textContent(this.discount_value_auto_apply_on_popup_promosi_diskon+">> nth=4");
    var promotion_amount_6 = await this.page.textContent(this.discount_value_auto_apply_on_popup_promosi_diskon+">> nth=5");
    var promotion_amount_7 = await this.page.textContent(this.discount_value_auto_apply_on_popup_promosi_diskon+">> nth=6");

    console.log('list diskon prmo di popup promosi')
    console.log(promotion_amount_1)
    console.log(promotion_amount_2)
    console.log(promotion_amount_3)
    console.log(promotion_amount_4)
    console.log(promotion_amount_5)
    console.log(promotion_amount_6)
    console.log(promotion_amount_7)
    console.log('-----------------')


    await this.page.click(this.cashier_preview_discount_popup_close, {timeout:20000});   
}

async cashierAdd2DiscountOnTheFly(onthefly_discount){
    await this.page.waitForTimeout(3000);
    await this.page.click(this.cashier_preview_discount_create_discount_button, {timeout:20000});   
    //promotion  1
    await this.page.click(this.cashier_preview_discount_percentage_radio_button, {timeout:20000});
    await this.page.fill(this.cashier_preview_percentage_discount_field, onthefly_discount.percent, {timeout:50000});
    await this.page.fill(this.note_discount_onthefly_popup, onthefly_discount.note, {timeout:50000});

    // tambah promosi lagi
    await this.page.click(this.add_promotionr_button, {timeout:20000});
    
    // add yag kdua
    await this.page.click(this.cashier_preview_discount_fix_amount_radio_button+">> nth=1", {timeout:20000});
    await this.page.fill(this.cashier_preview_fixed_amount_discount_field, onthefly_discount.nominal, {timeout:50000});
    await this.page.fill(this.note_discount_onthefly_popup+">> nth=1", onthefly_discount.note, {timeout:50000});

    //simpan diskon
    await this.page.click(this.cashier_preview_save_discount_button, {timeout:20000});

    await this.page.waitForTimeout(2000);


}

async cashierAdd2Voucher(voucher){
    await this.page.waitForTimeout(1500);
    await this.page.click(this.voucher_button_in_prmotion_and_discount_popup, {timeout:20000});   

    //voucher 1
    await this.page.fill(this.voucher_field, voucher.voucher1, {timeout:50000});
    await this.page.click(this.terapkan_button, {timeout:20000});

    //add new foucher
    await this.page.click(this.add_voucher_button, {timeout:20000});

    //voucher 2
    await this.page.fill(this.voucher_field+">> nth=0", voucher.voucher2, {timeout:50000});
    await this.page.click(this.terapkan_button, {timeout:20000});

    //simpan
    await this.page.click(this.simpan_button, {timeout:20000});
    await this.page.waitForTimeout(1500);

}

async cashierChoicePromotiontPerproductManualApply(){
    await this.page.waitForTimeout(2000);
    await this.page.click(this.link_promotion_discount_onthefly, {timeout:20000});   
    await this.page.click(this.radio_button_manual_apply_promotion+">> nth=0", {timeout:20000});
}


async cashierCheckPriceAfterAturDiscountProduct(price_after_atur_discount_perproduct, promotion_perproduct, product_qtt){
    //get final pprice
    
    var product1_perproduct_price_after_discount_product = await this.page.textContent(this.harga_perprodak_after_diskon_perprodak+">> nth=0");//ini harga sebelum dikurangi promo per produk
    var product2_perproduct_price_after_discount_product = await this.page.textContent(this.harga_perprodak_after_diskon_perprodak+">> nth=1");
    var product3_perproduct_price_after_discount_product = await this.page.textContent(this.harga_perprodak_after_diskon_perprodak+">> nth=2");
    var product4_perproduct_price_after_discount_product = await this.page.textContent(this.harga_perprodak_after_diskon_perprodak+">> nth=3");

    price_after_atur_discount_perproduct.perproduct1 = product1_perproduct_price_after_discount_product
    price_after_atur_discount_perproduct.perproduct2 = product2_perproduct_price_after_discount_product
    price_after_atur_discount_perproduct.perproduct3 = product3_perproduct_price_after_discount_product
    price_after_atur_discount_perproduct.perproduct4 = product4_perproduct_price_after_discount_product

    console.log('Harga per prodak yang udah di diskon prodak oleh kasir')
    console.log(product1_perproduct_price_after_discount_product)
    console.log(product2_perproduct_price_after_discount_product)
    console.log(product3_perproduct_price_after_discount_product)
    console.log(product4_perproduct_price_after_discount_product)


    //get price total after diskon prodak
    var product1_price_after_discount_product = await this.page.textContent(this.cashier_preview_product_price+">> nth=0");
    var product2_price_after_discount_product = await this.page.textContent(this.cashier_preview_product_price+">> nth=1");
    var product3_price_after_discount_product = await this.page.textContent(this.cashier_preview_product_price+">> nth=2");
    var product4_price_after_discount_product = await this.page.textContent(this.cashier_preview_product_price+">> nth=3");

    price_after_atur_discount_perproduct.product1 = product1_price_after_discount_product
    price_after_atur_discount_perproduct.product2 = product2_price_after_discount_product
    price_after_atur_discount_perproduct.product3 = product3_price_after_discount_product
    price_after_atur_discount_perproduct.product4 = product4_price_after_discount_product

    console.log('Harga udah di diskon prodak oleh kasir di kali qtt')
    console.log(product1_price_after_discount_product)
    console.log(product2_price_after_discount_product)
    console.log(product3_price_after_discount_product)
    console.log(product4_price_after_discount_product)

    var product1_price_after_discount_product_int = parseInt(product1_price_after_discount_product.replace(/\D/g, ""));
    var product2_price_after_discount_product_int = parseInt(product2_price_after_discount_product.replace(/\D/g, ""));
    var product3_price_after_discount_product_int = parseInt(product3_price_after_discount_product.replace(/\D/g, ""));
    var product4_price_after_discount_product_int = parseInt(product4_price_after_discount_product.replace(/\D/g, ""));
    
    var product1_price_after_disc_and_promo_product = product1_price_after_discount_product_int - (promotion_perproduct.promo_perproduct_value_1*product_qtt.product1)
    var product2_price_after_disc_and_promo_product = product2_price_after_discount_product_int - (promotion_perproduct.promo_perproduct_value_2*product_qtt.product2)
    var product3_price_after_disc_and_promo_product = product3_price_after_discount_product_int - (promotion_perproduct.promo_perproduct_value_3*product_qtt.product3)
    var product4_price_after_disc_and_promo_product = product4_price_after_discount_product_int - (promotion_perproduct.promo_perproduct_value_4*product_qtt.product4)

    console.log('Harga udah di diskon prodak oleh kasir dan sudah dikurangi promo per product di kali qtt')
    console.log(product1_price_after_disc_and_promo_product)
    console.log(product2_price_after_disc_and_promo_product)
    console.log(product3_price_after_disc_and_promo_product)
    console.log(product4_price_after_disc_and_promo_product)
    
    var total_belanja_after_add_qtt_and_discount_perproduct = product1_price_after_disc_and_promo_product+product2_price_after_disc_and_promo_product+product3_price_after_disc_and_promo_product+product4_price_after_disc_and_promo_product
    console.log("total_belanja_after_add_qtt_and_discount_and_promo_perproduct >>> " + total_belanja_after_add_qtt_and_discount_perproduct)
    price_after_atur_discount_perproduct.total_belanja_after_add_qtt_and_discount_perproduct = total_belanja_after_add_qtt_and_discount_perproduct

}

async cashierAddAturDiscountProduct1UsingNominal(atur_discount_product){
    await this.page.waitForTimeout(1500);
    await this.page.click(this.cashier_product_list_set_discount+">> nth=0", {timeout:20000});   
    await this.page.click(this.cashier_discount_product_popup_nominal_radio, {timeout:20000}); 
    await this.page.fill(this.cashier_discount_product_popup_discount_value, atur_discount_product.nominal, {timeout:50000});
    await this.page.waitForTimeout(1000);

}

async cashierAddAturDiscountProduct2UsingPercentage(atur_discount_product){
    await this.page.waitForTimeout(500);
    await this.page.click(this.cashier_product_list_set_discount+">> nth=1", {timeout:20000});   
    await this.page.click(this.cashier_discount_product_popup_percentage_radio, {timeout:20000}); 
    await this.page.fill(this.cashier_discount_product_popup_discount_value, atur_discount_product.percent, {timeout:50000});
    await this.page.waitForTimeout(1000);

}
async cashierInputNoteInAddDiscountProduct(atur_discount_product){
    await this.page.fill(this.cashier_discount_product_popup_discount_notes, atur_discount_product.note, {timeout:50000});
}

async CashierSetDiscountProduct(){
    await this.page.click(this.cashier_discount_product_popup_save, {timeout:20000}); 
    await this.page.waitForTimeout(2000);
}

async cashierAddToCartProduct1(product){
    //search product
    await this.page.fill(this.cashier_product_list_search_field, product.product1, {timeout:50000});
    await this.page.waitForTimeout(1000);

    var Productlist1 = await this.page.textContent(this.cashier_product_list_product_name);
    console.log(Productlist1)
    Productlist1.includes(product.product1)

    await this.page.click(this.desktop_cashier_product_list_product, {timeout:20000});    

    var ProductCart1 = await this.page.textContent(this.cashier_preview_product_name);
    console.log(ProductCart1)
    ProductCart1 === Productlist1
    
    await this.page.click(this.desktop_cashier_product_list_product, {timeout:20000});    
    await this.page.waitForTimeout(1000);

}

async cashierAddToCartProduct2(product){
//search product
    await this.page.fill(this.cashier_product_list_search_field, product.product2, {timeout:50000});
    await this.page.waitForTimeout(1000);

    var Productlist2 = await this.page.textContent(this.cashier_product_list_product_name);
    console.log(Productlist2)
    Productlist2.includes(product.product2)

    await this.page.click(this.desktop_cashier_product_list_product, {timeout:20000});

    var ProductCart2 = await this.page.textContent(this.cashier_preview_product_name+">> nth=1");
    console.log(ProductCart2)
    ProductCart2 === Productlist2
    await this.page.waitForTimeout(1000);

}
async cashierAddToCartProduct3(product){
    //search product
    await this.page.fill(this.cashier_product_list_search_field, product.product3, {timeout:50000});
    await this.page.waitForTimeout(1000);

    var Productlist3 = await this.page.textContent(this.cashier_product_list_product_name);
    console.log(Productlist3)
    Productlist3.includes(product.product3)

    await this.page.click(this.desktop_cashier_product_list_product, {timeout:20000});    

    var ProductCart3 = await this.page.textContent(this.cashier_preview_product_name+">> nth=2");
    console.log(ProductCart3)
    ProductCart3 === Productlist3
    await this.page.waitForTimeout(1000);

}
async cashierAddToCartProduct4(product){
    //search product
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.cashier_product_list_search_field, product.product4);
    await this.page.waitForTimeout(1000);

    var Productlist4 = await this.page.textContent(this.cashier_product_list_product_name);
    console.log(Productlist4)
    Productlist4.includes(product.product4)

    await this.page.click(this.desktop_cashier_product_list_product);

    var ProductCart4 = await this.page.textContent(this.cashier_preview_product_name+">> nth=3");
    console.log(ProductCart4)
    ProductCart4 === Productlist4
    await this.page.waitForTimeout(1600);

}
async addQttProduct1(product_qtt){
    for (let i = 1; i < product_qtt.product1; i++) 
        {
        await this.page.waitForTimeout(1000);
        await this.page.click(this.plush_button_add_qtt_list_product_atc+">> nth=0", {timeout:20000});
        await this.page.waitForTimeout(1000); 
        }
    await this.page.waitForTimeout(600);
    var qtt_product_1 = await this.page.textContent(this.cashier_preview_quantity_counter+">> nth=0");
    expect(qtt_product_1).toBe(product_qtt.product1);
    await this.page.waitForTimeout(1000);

}
async addQttProduct2(product_qtt){
    for (let i = 1; i < product_qtt.product2; i++) 
        {
        await this.page.waitForTimeout(1000); 
        await this.page.click(this.plush_button_add_qtt_list_product_atc+">> nth=1", {timeout:20000});   
        await this.page.waitForTimeout(1000); 
        }
    await this.page.waitForTimeout(600);

    var qtt_product_2 = await this.page.textContent(this.cashier_preview_quantity_counter+">> nth=1");
    expect(qtt_product_2).toBe(product_qtt.product2);
    await this.page.waitForTimeout(1000);

}

async cashierCheckBasePriceSingleTransaction(base_price_data_product, total_base_price_data_product, product_qtt){
    await this.page.waitForTimeout(1000);

    var base_price_product1 = await this.page.textContent(this.harga_perprodak_after_diskon_perprodak);
    base_price_data_product.base_price_product1 = base_price_product1

    console.log(base_price_product1)

    var total_base_price_product1 = await this.page.textContent(this.cashier_preview_product_price);
    total_base_price_data_product.total_base_price_product1 = total_base_price_product1

    var base_price_product1_int = parseInt(base_price_product1.replace(/\D/g, ""));
    var total_base_price_product1_int = parseInt(total_base_price_product1.replace(/\D/g, ""));

    var total1 = base_price_product1_int * product_qtt.product1
    expect(total1).toBe(total_base_price_product1_int);

    console.log("perhitungan")
    console.log(base_price_product1_int, " x ", product_qtt.product1, " = ", total1)
}



async cashierCheckBasePrice(base_price_data_product, total_base_price_data_product, product_qtt){
    // get base price
    await this.page.waitForTimeout(1000);

    var base_price_product1 = await this.page.textContent(this.harga_perprodak_after_diskon_perprodak+">> nth=0");
    base_price_data_product.base_price_product1 = base_price_product1

    var base_price_product2 = await this.page.textContent(this.harga_perprodak_after_diskon_perprodak+">> nth=1");
    base_price_data_product.base_price_product2 = base_price_product2

    var base_price_product3 = await this.page.textContent(this.harga_perprodak_after_diskon_perprodak+">> nth=2");
    base_price_data_product.base_price_product3 = base_price_product3

    await this.page.waitForTimeout(200);
    await this.page.click(this.harga_perprodak_after_diskon_perprodak+">> nth=3", {timeout:20000});
    await this.page.waitForTimeout(200);
    var base_price_product4 = await this.page.textContent(this.harga_perprodak_after_diskon_perprodak+">> nth=3");
    base_price_data_product.base_price_product4 = base_price_product4

    console.log(base_price_product1)
    console.log(base_price_product2)
    console.log(base_price_product3)
    console.log(base_price_product4)

    // get total price after add qtt
    await this.page.waitForTimeout(1000);

    var total_base_price_product1 = await this.page.textContent(this.cashier_preview_product_price+">> nth=0");
    total_base_price_data_product.total_base_price_product1 = total_base_price_product1

    var total_base_price_product2 = await this.page.textContent(this.cashier_preview_product_price+">> nth=1");
    console.log('************************')
    console.log(total_base_price_product2)
    console.log('************************')
    total_base_price_data_product.total_base_price_product2 = total_base_price_product2

    var total_base_price_product3 = await this.page.textContent(this.cashier_preview_product_price+">> nth=2");
    total_base_price_data_product.total_base_price_product3 = total_base_price_product3

    var total_base_price_product4 = await this.page.textContent(this.cashier_preview_product_price+">> nth=3");
    total_base_price_data_product.total_base_price_product4 = total_base_price_product4

    console.log(total_base_price_product1)
    console.log(total_base_price_product2)
    console.log(total_base_price_product3)
    console.log(total_base_price_product4)

    //validate base vs total base on qtt

    var base_price_product1_int = parseInt(base_price_product1.replace(/\D/g, ""));
    var base_price_product2_int = parseInt(base_price_product2.replace(/\D/g, ""));
    var base_price_product3_int = parseInt(base_price_product3.replace(/\D/g, ""));
    var base_price_product4_int = parseInt(base_price_product4.replace(/\D/g, ""));

    var total_base_price_product1_int = parseInt(total_base_price_product1.replace(/\D/g, ""));
    var total_base_price_product2_int = parseInt(total_base_price_product2.replace(/\D/g, ""));
    var total_base_price_product3_int = parseInt(total_base_price_product3.replace(/\D/g, ""));
    var total_base_price_product4_int = parseInt(total_base_price_product4.replace(/\D/g, ""));


    var total1 = base_price_product1_int * product_qtt.product1
    var total2 = base_price_product2_int * product_qtt.product2
    var total3 = base_price_product3_int * product_qtt.product3 
    var total4 = base_price_product4_int * product_qtt.product4

    expect(total1).toBe(total_base_price_product1_int);
    expect(total2).toBe(total_base_price_product2_int);
    expect(total3).toBe(total_base_price_product3_int);
    expect(total4).toBe(total_base_price_product4_int);

    console.log("perhitungan")
    console.log(base_price_product1_int, " x ", product_qtt.product1, " = ", total1)
    console.log(base_price_product2_int, " x ", product_qtt.product2, " = ", total2)
    console.log(base_price_product3_int, " x ", product_qtt.product3, " = ", total3)
    console.log(base_price_product4_int, " x ", product_qtt.product4, " = ", total4)
    await this.page.waitForTimeout(1000);

}


async kasirKlikKembaliToKasirPageFromPopupPromosi(){
    await this.page.waitForTimeout(1000);
    await this.page.click(this.kembali_link_popup_Promotion, {timeout:20000});    
    await this.page.waitForTimeout(1000);

}

async ValidateDiscountOnthefly1Percentage(Onthefly_discount_value, valueTotalPriceAfterDiscount){
    var valueDiscount = ((Onthefly_discount_value.percentage/100)*valueTotalPriceAfterDiscount.valueTotalPriceAfterDiscount);
    console.log("------------*********-----------------");

    console.log(valueTotalPriceAfterDiscount.valueTotalPriceAfterDiscount);
    console.log(Onthefly_discount_value.percentage);
    console.log(valueDiscount);


    var valueDiscountPopup = await this.page.textContent(this.value_onthefly_in_popup_promotion+">> nth=0");
    var valueDiscountPopup_int = parseInt(valueDiscountPopup.replace(/\D/g, ""));

    console.log(valueDiscountPopup_int);

    valueDiscount = valueDiscountPopup_int

}
async ValidateDiscountOnthefly2Nominal(Onthefly_discount_value){
    await this.page.waitForTimeout(1000);
    Onthefly_discount_value.nominal = await this.page.textContent(this.value_onthefly_in_popup_promotion+">> nth=1");
    await this.page.waitForTimeout(1000);

}

async inputScondNoteOntheflyDiscount(Onthefly_discount_value){
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.note_discount_onthefly_popup+">> nth=1", Onthefly_discount_value.note, {timeout:50000});
    await this.page.waitForTimeout(1000);
}

async KasriClickSimpanOntheflyDiscount(){
    await this.page.waitForTimeout(1000);
    await this.page.click(this.cashier_preview_save_discount_button, {timeout:20000});
    await this.page.waitForTimeout(1000);
}

async KasirInputDiscountNominalValueForSconfDiscount(Onthefly_discount_value){
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.cashier_preview_fixed_amount_discount_field,Onthefly_discount_value.nominal, {timeout:50000});
    await this.page.waitForTimeout(1000);
}

async kasirChooiceNominalDiscountOntheflyForScondDiscount(){
    await this.page.waitForTimeout(1000);
    await this.page.click(this.cashier_preview_discount_fix_amount_radio_button+">> nth=1", {timeout:20000});
    await this.page.waitForTimeout(1000);
}
async kasirChooicepercentageDiscountOnthefly(){
    await this.page.waitForTimeout(1000);
    await this.page.click(this.cashier_preview_discount_percentage_radio_button, {timeout:20000});
    await this.page.waitForTimeout(1000);
}
async KasirInputDiscountPercentageValue(Onthefly_discount_value){
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.cashier_preview_percentage_discount_field, Onthefly_discount_value.percentage, {timeout:50000});
    await this.page.waitForTimeout(1000);
}
async clickTambahDiskonOnthefly(){
    //await this.page.click(this.add_onthefly_discount, {timeout:20000});
    await this.page.waitForTimeout(1000);
    await this.page.getByRole('button', { name: 'Tambah Diskon' }).click();
    await this.page.waitForTimeout(1000);

}
async inputNoteOntheflyDiscount(Onthefly_discount_value) {
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.note_discount_onthefly_popup, Onthefly_discount_value.note, {timeout:50000});
    await this.page.waitForTimeout(1000);
}

async validateOpenCashierDefaultPopup() {
    await this.page.waitForTimeout(1000);
    // Validate title open cashier popup
    await expect(this.page.locator(this.cashier_product_list_open_cashier_popup_title), {timeout:20000}).toHaveText('Kas Pembukaan')
    // Validate description open cashier popup
    await expect(this.page.locator(this.cashier_product_list_open_cashier_popup_description), {timeout:20000}).toHaveText('Silahkan masukkan jumlah kas awal atau masukkan Rp 0 jika tidak ada kas awal.')
    // Validate info open cashier popup
    await expect(this.page.locator(this.cashier_product_list_open_cashier_popup_info), {timeout:20000}).toHaveText('Kas Pembukaan (Boleh diisi Rp 0)')
    // Validate open cashier balance field is visible
    await expect(this.page.locator(this.cashier_product_list_open_cashier_popup_balance_input_field, {timeout:50000})).toBeVisible();
    // Validate save and open cashier button is disable
    await expect(this.page.locator(this.cashier_product_list_open_cashier_popup_save_and_open_cashier_button, {timeout:50000})).toBeVisible();
    await this.page.waitForTimeout(1000);
}

async openCashier(open_cashier_balance) {
    // Input open cashier balance
    await this.page.click(this.cashier_product_list_open_cashier_popup_balance_input_field, {timeout:20000});
    await this.page.fill(this.cashier_product_list_open_cashier_popup_balance_input_field, open_cashier_balance, {timeout:50000});
    // Click save and open cashier button
    await this.page.click(this.cashier_product_list_open_cashier_popup_save_and_open_cashier_button, {timeout:20000});
    // Validate success open cashier snackbar
    await expect(this.page.locator(this.cashier_product_list_open_cashier_popup_success_open_cashier_snackbar, {timeout:20000})).toBeVisible();
    // await this.page.waitForTimeout(7000);
}

async validateDefaultProductList() {
    // Validate search field visible
    await expect(this.page.locator(this.cashier_product_list_search_field, {timeout:50000})).toBeVisible();
    // Validate product image is visible
    await this.validateProductImageVisibleOnProductList();
    // Validate product name is visible
    await this.validateProductNameVisibleOnProductList();
    // Validate product price is visible
    await this.validateProductPriceVisibleOnProductList();
    // Validate default plus and minus button
    await this.validateDefaultPlusAndMinusButtonProductList();
    // Validate default total product counter
    await expect(this.page.locator(this.cashier_product_list_total_product_counter)).toHaveText('0 produk');
    // Validate default total order price
    await expect(this.page.locator(this.cashier_product_list_total_order_price)).toHaveText('Rp 0');
    // Validate default preview and pay button
    await this.validateDefaultPreviewAndPayButtonProductList();
}

async validateDefaultPlusAndMinusButtonProductList() {
    let total_product_list = await this.page.locator(this.cashier_product_list_minus_button).count();
        for (let x = 0; x < total_product_list; x++)  {
        // Default minus is enable
        await expect(this.page.locator(this.cashier_product_list_minus_button, {timeout:50000}).nth(x)).toBeDisabled();
        // Default plus is enable
        await expect(this.page.locator(this.cashier_product_list_plus_button, {timeout:50000}).nth(x)).toBeEnabled();
    }
}

async validateProductImageVisibleOnProductList() {
    let total_image_product_list = await this.page.locator(this.cashier_product_list_product_image).count();
        for (let x = 0; x < total_image_product_list; x++)  {
        // Validate product image is visible
        await expect(this.page.locator(this.cashier_product_list_product_image, {timeout:50000}).nth(x)).toBeVisible();
    }
}

async validateProductNameVisibleOnProductList() {
    let total_name_product_list = await this.page.locator(this.cashier_product_list_product_name).count();
        for (let x = 0; x < total_name_product_list; x++)  {
        // Validate product image is visible
        await expect(this.page.locator(this.cashier_product_list_product_name, {timeout:50000}).nth(x)).toBeVisible();
    }
}

async validateProductPriceVisibleOnProductList() {
    let total_price_product_list = await this.page.locator(this.cashier_product_list_product_price).count();
        for (let x = 0; x < total_price_product_list; x++)  {
        // Validate product image is visible
        await expect(this.page.locator(this.cashier_product_list_product_price, {timeout:50000}).nth(x)).toBeVisible();
    }
}

async validateDefaultPreviewAndPayButtonProductList() {
    // Validate default preview and pay now button
    await expect(this.page.locator(this.cashier_product_list_continue_button, {timeout:50000})).toBeDisabled();
}

async validateTotalQuantityAndOrderPriceProductListOnDesktop(...products) {
    await this.page.waitForTimeout(1000);
    // Get product name from product list
    await this.getProductNameOnProductList(...products);
    // Get product proce from product list
    await this.getProductPriceOnProductList(...products);
    // Validate choose product and add q
    
    await this.chooseProductAndAddQuantityOnProductListOnDesktop(...products);
    // Validate the total order price on product list
    await this.validateTotalOrderPriceOnProductList(...products);
    // Validate the total number of products and total quantity on product list
    await this.validateTotalNumberOfProductAndQuantityOnProductList(...products);
}

async chooseProductAndAddQuantityOnProductListOnDesktop(...products) {
    await this.page.waitForTimeout(3000);

    for (let x = 0; x < products.length; x++)  {
        for (let y = 0; y < await products[x].quantity; y++) {
            await this.page.waitForTimeout(2000);
            await this.page.locator(this.desktop_cashier_product_list_product, {timeout:50000}).nth(x).click();
        }
    }
}

async validateTotalQuantityAndOrderPriceProductList(...products) {
    // Get product name from product list
    await this.getProductNameOnProductList(...products);
    // Get product proce from product list
    await this.getProductPriceOnProductList(...products);
    // Validate choose product and add q
    await this.chooseProductAndAddQuantityOnProductList(...products);
    // Validate the total order price on product list
    await this.validateTotalOrderPriceOnProductList(...products);
    // Validate the total number of products and total quantity on product list
    await this.validateTotalNumberOfProductAndQuantityOnProductList(...products);
}

async getProductNameOnProductList(...products) {
    for (let x = 0; x < products.length; x++)  {
        // Get product name
        products[x].product_name = await this.page.textContent(this.cashier_product_list_product_name+">> nth="+x);
    }
}

async getProductPriceOnProductList(...products) {
    for (let x = 0; x < products.length; x++)  {
        // Get product price
        products[x].product_price = await this.page.textContent(this.cashier_product_list_product_price+">> nth="+x);
    }
}

async chooseProductAndAddQuantityOnProductList(...products) {
    for (let x = 0; x < products.length; x++)  {
        for (let y = 0; y < await products[x].quantity; y++) {
            await this.page.waitForTimeout(1000);
            await this.page.locator(this.cashier_product_list_plus_button, {timeout:70000}).nth(x).click();
        }
    }
}

async calculateTotalOrderPrice(...products) {
    var total_order_price = 0
    var product_prices_x_qty = [];

    // Get total total price per product
    for (let i = 0; i < products.length; i++)  {
        product_prices_x_qty.push(parseInt(products[i].product_price.replace(/\D/g, "") * products[i].quantity));
        console.log('---------')
        console.log(products[i])
        console.log('^^^^^^^^^')
    }

    // Get total order price
    for(var z = 0; z < product_prices_x_qty.length; z++){
        total_order_price += parseInt(product_prices_x_qty[z]);
        console.log(total_order_price + '-----test log price--------')

    }
    var total_order_price_expected = total_order_price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    return total_order_price_expected
}

async validateTotalOrderPriceOnProductList(...products) {
    // Calculate total product per price x quantity
    var total_order_price_expected = await this.calculateTotalOrderPrice(...products);
    // Validate the total order price on product list
    await expect(this.page.locator(this.cashier_product_list_total_order_price)).toHaveText('Rp '+total_order_price_expected);
}

async validateTotalNumberOfProductAndQuantityOnProductList(...products) {
    var get_total_product = products.length
    var qty = 0
    var total_quantity = [];

    // Get total quantity selected
    for (let i = 0; i < products.length; i++)  {
        total_quantity.push(parseInt(products[i].quantity));
    }

    // Calculate total quantity
    for(var z = 0; z < total_quantity.length; z++){
        qty += parseInt(total_quantity[z]);
    }

    // Validate the total number of products and total quantity on product list
    await expect(this.page.locator(this.cashier_product_list_total_product_counter)).toHaveText(get_total_product+' produk - '+qty+' barang')
}

async searchProduct(search_value) {
    try {
        await this.page.fill(this.cashier_product_list_search_field, search_value, {timeout:50000});
        await this.page.waitForTimeout(4000);
    } catch (error) {
        console.log('Need to wait until spesific search result is showing')
        await this.page.waitForTimeout(4000);
    }
}

async validateProductNameIfThereIsNoVariantOnTheProductList(product_name) {
    // Search by product name
    await this.searchProduct(product_name);
    // Validate product name on the product list if there is no variant
    await expect(this.page.locator(this.cashier_product_list_product_name)).toHaveText(product_name+' - '+product_name);
}

async validateProductNameIfThereIsVariantOnTheProductList(product) {
    // Search by product name
    await this.searchProduct(product.product_name);
    // Validate product name on the product list if there is no variant
    await expect(this.page.locator(this.cashier_product_list_product_name+">> nth=0")).toHaveText(product.product_name+' - '+product.product_variant_name);
}

async validateEmptyStateNoProductList() {
    // Validate empty state icon no product found
    await expect(this.page.locator(this.cashier_product_list_no_data_icon)).toBeVisible({timeout:20000});
    // Validate empty state title no product found
    await expect(this.page.locator(this.cashier_product_list_no_data_title)).toHaveText('Tidak ada data produk');
    // Validate empty state description no product found
    await expect(this.page.locator(this.cashier_product_list_no_data_description)).toHaveText('Buat produk untuk melanjutkan transaksi.');
}

async validatePreviewAndPayButtonIsEnable(...products) {
    // Validate choose product and add quantity
    await this.chooseProductAndAddQuantityOnProductList(...products);
    // Validate preview and pay now button is enable after user add quantity
    await expect(this.page.locator(this.cashier_product_list_continue_button)).toBeEnabled();
}

async clickContinueButton() {
    await this.page.locator(this.cashier_product_list_continue_button).click();
}

async validatePreviewPopup(payment_data,...products) {
    // Validate header preview order cart popup
    await this.validateHeaderPreviewPopup();
    // Validate total quantity selected on each product
    await this.validateQuantitySelectedOnPreviewPage(...products)
    // Validate product name selected on preview popup
    await this.validateProductNameSelectedOnPreviewPage(...products);
    // Validate single delete icon on each product is visible
    await this.validateSingleDeleteIconIsVisibleOnPreviewPage();
    // Validate total price x quantity selected on each product
    await this.validateTotalPriceOnPreviewPage(payment_data, ...products);
    // Validate footer preview order cart popup
    await this.validateFooterPreviewPopup();
}

async validateSingleDeleteIconIsVisibleOnPreviewPage() {
    let deleteIconNumbers = await this.page.locator(this.cashier_preview_single_delete_icon).count();
    // Get all single delete icon on preview list
    for (let i = 0; i < deleteIconNumbers; i++)  {
        await expect(this.page.locator(this.cashier_preview_single_delete_icon).nth(i)).toBeVisible();
    }
}

async validateHeaderPreviewPopup() {
    // Validate header title popup
    await expect(this.page.locator(this.cashier_preview_title)).toHaveText('Detail Order');
    await expect(this.page.locator(this.cashier_preview_bulk_delete_button)).toHaveText('Hapus');
    // Validate all quantity on each product
    await this.validateQuantitySelectedOnPreviewPage();
}

async validateQuantitySelectedOnPreviewPage(...products) {
    // Get all quantity on each product
    let quantity_each_product_selected = await this.getQuantityEachProductInList();
    // Validate all quantity on each product
    for (let x = 0; x < products.length; x++)  {
        let index = quantity_each_product_selected.indexOf(await products[x].quantity);
        await expect(this.page.locator(this.cashier_preview_quantity_counter).nth(index)).toHaveText(await products[x].quantity);
    }
}

async getQuantityEachProductInList(){
    let get_quantity_on_list = [];
    let quantityNumbers = await this.page.locator(this.cashier_preview_quantity_counter).count();
    // Get all quantity on each product
    for (let i = 0; i < quantityNumbers; i++)  {
        get_quantity_on_list.push(await this.page.locator(this.cashier_preview_quantity_counter).nth(i).textContent());
    }
    return get_quantity_on_list
}

async validateTotalPriceOnPreviewPage(payment_data, ...products) {
    // Calculate total product per price x quantity
    var total_order_price_expected = await this.calculateTotalOrderPrice(...products);
    // Validate the total order price on product list
    await expect(this.page.locator(this.cashier_preview_order_amount_value)).toHaveText('Rp '+total_order_price_expected);
    // Save total price
    payment_data.total_payment = await this.page.textContent(this.cashier_preview_order_amount_value);
}

async validateProductNameSelectedOnPreviewPage(...products) {
    // Get all product name selected
    let product_name_selected = await this.getProductNameEachProductInList();
    // Validate all product name selected
    for (let x = 0; x < products.length; x++)  {
        let index = product_name_selected.indexOf(await products[x].product_name);
        await expect(this.page.locator(this.cashier_preview_product_name).nth(index)).toHaveText(await products[x].product_name);
    }
}

async getProductNameEachProductInList(){
    let get_product_name_on_preview = [];
    let productNameNumbers = await this.page.locator(this.cashier_preview_product_name).count();
    // Get all product name on preview list
    for (let i = 0; i < productNameNumbers; i++)  {
        get_product_name_on_preview.push(await this.page.locator(this.cashier_preview_product_name).nth(i).textContent());
    }
    return get_product_name_on_preview
}

async validateFooterPreviewPopup() {
    // Validate footer preview order cart popup
    await expect(this.page.locator(this.cashier_preview_payment_method_label+">> nth=1")).toHaveText('Debit / Kartu Kredit, QRIS & Lainnya');
    await expect(this.page.locator(this.cashier_preview_bulk_delete_button)).toHaveText('Hapus');
    await expect(this.page.locator(this.cashier_preview_additional_info)).toHaveText('Informasi Tambahan');
    await expect(this.page.locator(this.cashier_preview_additional_info_button)).toBeEnabled();
    await expect(this.page.locator(this.cashier_preview_promo_discount)).toHaveText('Promosi & Diskon');
    await expect(this.page.locator(this.cashier_preview_promo_discount_button)).toBeEnabled();
    await expect(this.page.locator(this.cashier_preview_order_amount_label)).toHaveText('Total Belanja');
    await expect(this.page.locator(this.cashier_preview_order_amount_value)).toBeVisible();
    await expect(this.page.locator(this.cashier_preview_continue_button)).toBeEnabled();
}

async validateUserRemoveAllCartUsingSingleDelete() {
    let deleteIconNumbers = await this.page.locator(this.cashier_preview_single_delete_icon).count();
    // Get all single delete icon on preview list
    for (let i = 0; i < deleteIconNumbers; i++)  {
        await this.page.waitForTimeout(1000);
        await this.page.click(this.cashier_preview_single_delete_icon);
    }
    // Validate system will be redirected to other product list
    await this.validateDefaultProductList();
}

async validateUserRemoveAllCartUsingBulkDelete() {
    await this.page.click(this.cashier_preview_bulk_delete_button, {timeout:20000});
}

async validateUserRefreshPreviewPopup() {
    // Refresh preview popup
    await this.page.reload();
    // Validate system will be redirected to other product list
    await this.validateDefaultProductList();
}

async validateTotalOrderPriceWillBeDecrease(...products) {
    // Delete one product selected on preview popup
    await this.page.click(this.cashier_preview_single_delete_icon);
    var total_order_price_expected = await this.calculateTotalOrderPrice(...products);
    // Validate the total order price decrease after remove one product selected on preview popup on product list
    await expect(this.page.locator(this.cashier_preview_order_amount_value)).toHaveText('Rp '+total_order_price_expected);
}

async validateSearchResult(key) {
    try {
        await expect(this.page.locator(this.cashier_product_list_product_name), {timeout:20000}).toContainText(key)
    } catch (error) {
        await this.page.waitForTimeout(3000);
        await expect(this.page.locator(this.cashier_product_list_product_name), {timeout:20000}).toContainText(key)
    }
}

async validateSearchBySKUResult(key) {
    try {
        await expect(this.page.locator(this.cashier_product_list_product_name), {timeout:20000}).toHaveText(key)
    } catch (error) {
        await this.page.waitForTimeout(3000);
        await expect(this.page.locator(this.cashier_product_list_product_name), {timeout:20000}).toHaveText(key)
    }
}

async validateTotalFoundProductNumber() {
    try {
        await expect(this.page.locator(this.cashier_product_list_products_count_label), {timeout:20000}).toHaveText('1 produk ditemukan');
    } catch (error) {
        await this.page.waitForTimeout(3000);
        await expect(this.page.locator(this.cashier_product_list_products_count_label), {timeout:20000}).toHaveText('1 produk ditemukan');
    }
}

async validateProductNotFoundState() {
    try {
        await expect(this.page.locator(this.cashier_product_list_no_product_found_empty_state_title), {timeout:20000}).toHaveText('Maaf, tidak ada hasil sesuai pencarian.');
        await expect(this.page.locator(this.cashier_product_list_no_product_found_empty_state_description), {timeout:20000}).toHaveText('Ubah pencarian untuk menampilkan data.');
    } catch (error) {
        await this.page.waitForTimeout(3000);
        await expect(this.page.locator(this.cashier_product_list_no_product_found_empty_state_title), {timeout:20000}).toHaveText('Maaf, tidak ada hasil sesuai pencarian.');
        await expect(this.page.locator(this.cashier_product_list_no_product_found_empty_state_description), {timeout:20000}).toHaveText('Ubah pencarian untuk menampilkan data.');
    }
}

async validatelabelNoStock() {
    await expect(this.page.locator(this.cashier_product_list_product_no_stock_label), {timeout:20000}).toBeVisible();
}

async goToOtherInfoPopup() {
    // Click other info popup
    await this.page.click(this.cashier_preview_other_info_text+">> nth=1", {timeout:20000});
}

async validateMaximumCharacterNotes() {
    const note_max_char_exceed = 'Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for note'
    const note_max_char_expected = 'Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for not'
    // Click additional info
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Validate max character notes is 200
    await expect(this.page.locator(this.cashier_other_info_notes_label)).toHaveText('Catatan Order (Opsional)');
    await this.page.fill(this.cashier_other_info_notes_field, note_max_char_exceed);
    // Validate char max notes
    const get_notes_value = await this.page.inputValue(this.cashier_other_info_notes_field);
    expect(get_notes_value).toBe(note_max_char_expected);
}

async validatePreviewOrderCartPopup(payment_data, ...products) {
    // Validate total quantity selected on each product
    await this.validateQuantitySelectedOnPreviewPage(...products)
    // Validate product name selected on preview popup
    await this.validateProductNameSelectedOnPreviewPage(...products);
    // Validate total price x quantity selected on each product
    await this.validateTotalPriceOnPreviewPage(payment_data, ...products);
}

async chooseGeneralCustomerAndUseForOrder(recipient_data) {
    // Click additional info
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    // Choose general customer
    await this.page.click(this.cashier_add_recipient_general_recipient_list);
    // Validate recipent name on other info popup
    await this.validateLabelRecipientOnOtherInfo(recipient_data);
    // Click save button from other info popup
    await this.page.click(this.cashier_other_info_recipient_save_button);
}

async chooseExistingRegularCustomerAndUseForOrderOnDesktop(recipient_data) {
    // Click other info
    await this.goToOtherInfoPopupOnDesktop();
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    // Search existing recipient
    await this.page.waitForSelector(this.cashier_add_recipient_search_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_search_field, recipient_data.name);
    // Select new recipient
    await this.page.waitForSelector(`//span[contains(text(),"${recipient_data.name}")]`, {timeout:20000});
    await expect(this.page.locator(this.cashier_add_recipient_regular_recipient_list+">> nth=0")).toHaveText(recipient_data.name);
    await this.page.click(this.cashier_add_recipient_regular_recipient_list+">> nth=0");
    // Validate recipent name on other info popup
    await this.validateLabelRecipientOnOtherInfo(recipient_data);
    // Click save button from other info popup
    await this.page.click(this.cashier_other_info_recipient_save_button);
}

async goToOtherInfoPopupOnDesktop() {
    // Click additional info
    await this.page.waitForTimeout(3000);
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:50000});
}

async chooseExistingRegularCustomerAndUseForOrder(recipient_data) {
    // Click additional info
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    // Search existing recipient
    await this.page.waitForSelector(this.cashier_add_recipient_search_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_search_field, recipient_data.name);
    // Select new recipient
    await this.page.waitForSelector(`//span[contains(text(),"${recipient_data.name}")]`, {timeout:20000});
    await expect(this.page.locator(this.cashier_add_recipient_regular_recipient_list+">> nth=0")).toHaveText(recipient_data.name);
    await this.page.click(this.cashier_add_recipient_regular_recipient_list+">> nth=0");
    // Validate recipent name on other info popup
    await this.validateLabelRecipientOnOtherInfo(recipient_data);
    // Click save button from other info popup
    await this.page.click(this.cashier_other_info_recipient_save_button);
}

async validateSearchResultSuggesstionWhenUserInputThreeCharOnReceiptOrderInfo() {
    // Click additional info
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    // Search recipient using two and three character
    await this.validateSearchResultSuggesstionWhenUserInputThreeChar();

}

async validateSearchResultSuggesstionWhenUserInputThreeChar() {
    // Search recipient using two character
    await this.page.waitForSelector(this.cashier_add_recipient_search_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_search_field, 'Xj');
    await this.page.locator(this.cashier_add_recipient_regular_recipient_list).first().waitFor();
    expect(await this.page.locator(this.cashier_add_recipient_regular_recipient_list).count()).toBeGreaterThan(2)
    // Search recipient using three character
    await this.page.waitForSelector(this.cashier_add_recipient_search_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_search_field, 'Xjh');
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.cashier_add_recipient_regular_recipient_list).first().waitFor();
    expect(await this.page.locator(this.cashier_add_recipient_regular_recipient_list).count()).toBe(1)
    await expect(this.page.locator(this.cashier_add_recipient_regular_recipient_list), {timeout:20000}).toHaveText('Xjhon');
}

async validateMinAndMaxNameFieldOnOtherInfo(recipient_data) {
    // Click additional info
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate minimum and maximum character of name field on add recipient form on other info
    await this.validateMinAndMaxNameField(recipient_data);
}

async validateMinAndMaxNameField(recipient_data) {
    const min_value_name = 'A'
    const max_value_name = 'Josep Alkanta Andi Himawan Andhika Prima Nusantara S'

    // Input all mandatory field data
    await this.inputPosRecipientName(recipient_data)
    await this.inputPosRecipientPhoneNumber(recipient_data)
    await this.inputPosRecipientEmail(recipient_data)
    await this.inputPosRecipientAddress(recipient_data)
    await this.inputPosRecipientCity(recipient_data)
    await this.inputPosRecipientZipCode(recipient_data)
    // Input minimum name field
    await this.page.fill(this.cashier_add_recipient_name_field, min_value_name);
    await expect(this.page.locator(this.cashier_add_recipient_name_field_error, {timeout:20000})).not.toBeVisible();
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeEnabled();
    // Input maximum name field
    await this.page.fill(this.cashier_add_recipient_name_field, max_value_name);
    await expect(this.page.locator(this.cashier_add_recipient_name_field_error, {timeout:20000})).toHaveText('Maksimum 50 karakter.')
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeDisabled();
    // Input blank name field
    await this.page.fill(this.cashier_add_recipient_name_field, '');
    await expect(this.page.locator(this.cashier_add_recipient_name_field_error, {timeout:20000})).toHaveText('Wajib diisi.')
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeDisabled();
}

async validateMinAndMaxPhoneNumberFieldOnOtherInfo(recipient_data) {
    // Click additional info
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate minimum and maximum character of phone number field on add recipient form on other info popup
    await this.validateMinAndMaxPhoneNumberField(recipient_data);
}

async validateMinAndMaxPhoneNumberField(recipient_data) {
    const less_than_ten_value_phone_number = '0'
    const alphabet_value_phone_number = 'abc'
    const alphabet_n_special_char_value_phone_number = 'abc'
    const min_value_phone_number = '0817728880'
    const max_value_phone_number = '081666626262626886655'

    // Input all mandatory field data
    await this.inputPosRecipientName(recipient_data)
    await this.inputPosRecipientPhoneNumber(recipient_data)
    await this.inputPosRecipientEmail(recipient_data)
    await this.inputPosRecipientAddress(recipient_data)
    await this.inputPosRecipientCity(recipient_data)
    await this.inputPosRecipientZipCode(recipient_data)
    // Input minimum phone number field
    await this.page.fill(this.cashier_add_recipient_phone_number_field, min_value_phone_number);
    await expect(this.page.locator(this.cashier_add_recipient_phone_number_field_error, {timeout:20000})).not.toBeVisible();
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeEnabled();
    // Input less than 10 char for phone number field
    await this.page.fill(this.cashier_add_recipient_phone_number_field, less_than_ten_value_phone_number);
    await expect(this.page.locator(this.cashier_add_recipient_phone_number_field_error, {timeout:20000})).toHaveText('Min. 10 angka.')
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeDisabled();
    // Input alphabet char for phone number field
    await this.page.fill(this.cashier_add_recipient_phone_number_field, alphabet_value_phone_number);
    await expect(this.page.locator(this.cashier_add_recipient_phone_number_field_error, {timeout:20000})).toHaveText('Min. 10 angka.')
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeDisabled();
    // Input alphabet and special char for phone number field
    await this.page.fill(this.cashier_add_recipient_phone_number_field, alphabet_n_special_char_value_phone_number);
    await expect(this.page.locator(this.cashier_add_recipient_phone_number_field_error, {timeout:20000})).toHaveText('Min. 10 angka.')
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeDisabled();
    // Input maximum phone number field
    await this.page.fill(this.cashier_add_recipient_phone_number_field, max_value_phone_number);
    await expect(this.page.locator(this.cashier_add_recipient_phone_number_field_error, {timeout:20000})).toHaveText('Maksimum 20 karakter.')
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeDisabled();
    // Input blank phone number field
    await this.page.fill(this.cashier_add_recipient_phone_number_field, '');
    await expect(this.page.locator(this.cashier_add_recipient_phone_number_field_error, {timeout:20000})).toHaveText('Wajib diisi.')
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeDisabled();
}

async validateMinAndMaxEmailFieldOnOtherInfo(recipient_data) {
    // Click additional info
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate minimum and maximum email field value on other info
    await this.validateMinAndMaxEmailField(recipient_data)
}

async validateMinAndMaxEmailField(recipient_data) {
    const invalid_value_email = 'a.com'
    const max_value_email = 'aaaaaaaaaaaaaaaaaaaasa@mail.com'

    // Input all mandatory field data
    await this.inputPosRecipientName(recipient_data)
    await this.inputPosRecipientPhoneNumber(recipient_data)
    await this.inputPosRecipientEmail(recipient_data)
    await this.inputPosRecipientAddress(recipient_data)
    await this.inputPosRecipientCity(recipient_data)
    await this.inputPosRecipientZipCode(recipient_data)
    // Input minimum name field
    await this.page.fill(this.cashier_add_recipient_email_field, invalid_value_email);
    await expect(this.page.locator(this.cashier_add_recipient_email_field_error, {timeout:20000})).toHaveText('Format email salah.')
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeDisabled();
    // Input maximum name field
    await this.page.fill(this.cashier_add_recipient_email_field, max_value_email);
    await expect(this.page.locator(this.cashier_add_recipient_email_field_error, {timeout:20000})).toHaveText('Maksimum 30 karakter.')
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeDisabled();
    // Input blank name field
    await this.page.fill(this.cashier_add_recipient_email_field, '');
    await expect(this.page.locator(this.cashier_add_recipient_email_field_error, {timeout:20000})).not.toBeVisible();
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeEnabled();
}

async validateMinAndMaxAddressFieldOnOtherInfo(recipient_data) {
    // Click additional info
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate minimum and maximum address field value on other info
    await this.validateMinAndMaxAddressField(recipient_data)
}

async validateMinAndMaxAddressField(recipient_data) {
    const min_value_address = 'a'
    const max_value_address = 'asasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasaasasasasasasa'

    // Input all mandatory field data
    await this.inputPosRecipientName(recipient_data)
    await this.inputPosRecipientPhoneNumber(recipient_data)
    await this.inputPosRecipientEmail(recipient_data)
    await this.inputPosRecipientAddress(recipient_data)
    await this.inputPosRecipientCity(recipient_data)
    await this.inputPosRecipientZipCode(recipient_data)
    // Input minimum address field
    await this.page.fill(this.cashier_add_recipient_address_field, min_value_address);
    await expect(this.page.locator(this.cashier_add_recipient_address_field_error, {timeout:20000})).not.toBeVisible();
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeEnabled();
    // Input maximum address field
    await this.page.fill(this.cashier_add_recipient_address_field, max_value_address);
    await expect(this.page.locator(this.cashier_add_recipient_address_field_error, {timeout:20000})).toHaveText('Maksimum 200 karakter.')
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeDisabled();
    // Input blank address field
    await this.page.fill(this.cashier_add_recipient_address_field, '');
    await expect(this.page.locator(this.cashier_add_recipient_email_field_error, {timeout:20000})).not.toBeVisible();
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeEnabled();
}

async validateCityFieldIsEmptyOnOtherInfo(recipient_data) {
    // Click additional info
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate city field is empty receipt form other info
    await this.validateCityFieldIsEmpty(recipient_data);
}

async validateCityFieldIsEmpty(recipient_data) {
    // Input all mandatory field data
    await this.inputPosRecipientName(recipient_data)
    await this.inputPosRecipientPhoneNumber(recipient_data)
    await this.inputPosRecipientEmail(recipient_data)
    await this.inputPosRecipientAddress(recipient_data)
    // await this.inputPosRecipientCity(recipient_data)
    await this.inputPosRecipientZipCode(recipient_data)
    // Validate save button will enable if user input blank city value on mobile
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeEnabled();
    // Validate save button will enable if user fill city value on mobile
    await this.inputPosRecipientCity(recipient_data)
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeEnabled();
}

async validateMinAndMaxZipCodeFieldOnOtherInfo(recipient_data) {
    // Click additional info
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate minimum and maximum character of zip code field on add recipient form on other info
    await this.validateMinAndMaxZipCodeField(recipient_data);
}

async validateMinAndMaxZipCodeField(recipient_data) {
    const min_value_phone_zip_code = '1'
    const max_value_phone_zip_code = '1765267'
    const greater_than_max_zip_code = '176526766'

    // Input all mandatory field data
    await this.inputPosRecipientName(recipient_data)
    await this.inputPosRecipientPhoneNumber(recipient_data)
    await this.inputPosRecipientEmail(recipient_data)
    await this.inputPosRecipientAddress(recipient_data)
    await this.inputPosRecipientCity(recipient_data)
    await this.inputPosRecipientZipCode(recipient_data)
    // Input maximum phone zip code field
    await this.page.fill(this.cashier_add_recipient_zip_code_field, max_value_phone_zip_code);
    await expect(this.page.locator(this.cashier_add_recipient_zip_code_field_error, {timeout:20000})).not.toBeVisible();
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeEnabled();
    // Input less than 7 char for zip code field
    await this.page.fill(this.cashier_add_recipient_zip_code_field, min_value_phone_zip_code);
    await expect(this.page.locator(this.cashier_add_recipient_zip_code_field_error, {timeout:20000})).toHaveText('Minimum 5 digit.')
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeDisabled();
    // Input greater than maximum zip code field
    await this.page.fill(this.cashier_add_recipient_zip_code_field, greater_than_max_zip_code);
    await expect(this.page.locator(this.cashier_add_recipient_zip_code_field_error, {timeout:20000})).toHaveText('Maksimum 7 digit.')
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeDisabled();
    // Input blank zip code field
    await this.page.fill(this.cashier_add_recipient_zip_code_field, '');
    await expect(this.page.locator(this.cashier_add_recipient_save_button, {timeout:20000})).toBeEnabled();
}

async addNewRegularCustomer(recipient_data) {
    // Click additional info
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    // Validate recipient popup header
    await expect(this.page.locator(this.cashier_add_recipient_popup_title), {timeout:20000}).toHaveText('Pilih Pelanggan');
    // Click add new button
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate recipient form popup header
    // await expect(this.page.locator(this.cashier_add_recipient_popup_title), {timeout:20000}).toHaveText('Tambah Pelanggan');
    await expect(this.page.locator(this.cashier_add_recipient_popup_information), {timeout:20000}).toHaveText('Dengan isi data pelanggan, kamu bisa kirim struk dan analisis pelanggan Kamu loh!');
    await expect(this.page.locator(this.cashier_add_recipient_form_title), {timeout:20000}).toHaveText('Isi Data Pelanggan');
    // Input all mandatory field data
    await this.inputPosRecipientName(recipient_data)
    await this.inputPosRecipientPhoneNumber(recipient_data)
    await this.inputPosRecipientEmail(recipient_data)
    await this.inputPosRecipientAddress(recipient_data)
    await this.inputPosRecipientCity(recipient_data)
    await this.inputPosRecipientZipCode(recipient_data)
    // Click save button
    await this.clickSaveButtonFromAddRecipientPopup();
}

async addNewRegularCustomerOnDesktop(recipient_data) {
    // Click other info
    await this.goToOtherInfoPopupOnDesktop();
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    // Validate recipient popup header
    await expect(this.page.locator(this.cashier_add_recipient_popup_title), {timeout:20000}).toHaveText('Pilih Pelanggan');
    // Click add new button
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate recipient form popup header
    // await expect(this.page.locator(this.cashier_add_recipient_popup_title), {timeout:20000}).toHaveText('Tambah Pelanggan');
    await expect(this.page.locator(this.cashier_add_recipient_popup_information), {timeout:20000}).toHaveText('Dengan isi data pelanggan, kamu bisa kirim struk dan analisis pelanggan Kamu loh!');
    await expect(this.page.locator(this.cashier_add_recipient_form_title), {timeout:20000}).toHaveText('Isi Data Pelanggan');
    // Input all mandatory field data
    await this.inputPosRecipientName(recipient_data)
    await this.inputPosRecipientPhoneNumber(recipient_data)
    await this.inputPosRecipientEmail(recipient_data)
    await this.inputPosRecipientAddress(recipient_data)
    await this.inputPosRecipientCity(recipient_data)
    await this.inputPosRecipientZipCode(recipient_data)
    // Click save button
    await this.clickSaveButtonFromAddRecipientPopup();
}

async addNewRegularCustomerAndUseForOrder(recipient_data) {
    await this.addNewRegularCustomer(recipient_data);
    // Select new recipient
    await this.page.waitForSelector(`//span[contains(text(),"${recipient_data.name}")]`, {timeout:20000});
    await expect(this.page.locator(this.cashier_other_info_recipient_name_regular+">> nth=0")).toHaveText(recipient_data.name);
    await this.page.click(this.cashier_other_info_recipient_name_regular+">> nth=0");
    // Validate recipent name on other info popup
    await this.validateLabelRecipientOnOtherInfo(recipient_data);
    // Click save button from other info popup
    await this.page.click(this.cashier_other_info_recipient_save_button);
}

async addNewRegularCustomerAndUseForOrderOnDesktop(recipient_data) {
    await this.addNewRegularCustomerOnDesktop(recipient_data);
    // Select new recipient
    await this.page.waitForSelector(`//span[contains(text(),"${recipient_data.name}")]`, {timeout:20000});
    await expect(this.page.locator(this.cashier_other_info_recipient_name_regular+">> nth=0")).toHaveText(recipient_data.name);
    await this.page.click(this.cashier_other_info_recipient_name_regular+">> nth=0");
    // Validate recipent name on other info popup
    await this.validateLabelRecipientOnOtherInfo(recipient_data);
    // validate initial point
    var initial_point_new_user = await this.page.textContent(this.loyalty_point_list_informasi_tambahan_popup);
    var initial_point_new_user_int = parseInt(initial_point_new_user.replace(/\D/g, ""));

    initial_point_new_user_int = "0";

    // Click save button from other info popup
    await this.page.click(this.cashier_other_info_recipient_save_button);
}

async validateLabelRecipientOnOtherInfo(recipient_data) {
    switch (recipient_data.type) {
        case 'General':
            await expect(this.page.locator(this.cashier_other_info_recipient_label, {timeout:20000})).toHaveText('Pelanggan Umum');
            break;
        case 'Regular':
            // Validate recipent name on other info popup
            await expect(this.page.locator(this.cashier_other_info_recipient_name_regular, {timeout:20000})).toHaveText(recipient_data.name);
            await expect(this.page.locator(this.cashier_other_info_recipient_phone_number, {timeout:20000})).toHaveText(recipient_data.phone_number.replace("0", "+62"));
            break;
    }
}

async inputPosRecipientName(recipient_data) {
    // Input recepient name
    await expect(this.page.locator(this.cashier_add_recipient_name_field_label), {timeout:20000}).toHaveText('Nama *');
    await this.page.waitForSelector(this.cashier_add_recipient_name_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_name_field, recipient_data.name);
}

async inputPosRecipientPhoneNumber(recipient_data) {
    // Input recepient phone number
    await expect(this.page.locator(this.cashier_add_recipient_phone_number_field_label), {timeout:20000}).toHaveText('Nomor Telepon *');
    await this.page.waitForSelector(this.cashier_add_recipient_phone_number_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_phone_number_field, recipient_data.phone_number);
}

async inputPosRecipientEmail(recipient_data) {
    // Input recepient email
    await expect(this.page.locator(this.cashier_add_recipient_email_field_label), {timeout:20000}).toHaveText('Email ');
    await this.page.waitForSelector(this.cashier_add_recipient_email_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_email_field, recipient_data.email);
}

async inputPosRecipientAddress(recipient_data) {
    // Input recepient address
    await expect(this.page.locator(this.cashier_add_recipient_address_field_label+">> nth=0"), {timeout:20000}).toHaveText('Alamat ');
    await this.page.waitForSelector(this.cashier_add_recipient_address_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_address_field, recipient_data.address);
}

async inputPosRecipientCity(recipient_data) {
    // Click dropdown city
    await this.page.click(this.cashier_add_recipient_city_dropdown);
    // Input recepient city
    await this.page.waitForSelector(this.cashier_add_recipient_search_city_field,{timeout:50000});
    await this.page.fill(this.cashier_add_recipient_search_city_field, recipient_data.city);
    // Choose city on dropdown list
    await this.page.waitForSelector(`//span[contains(text(),"${recipient_data.city.toUpperCase()}")]`, {timeout:50000});
    await expect(this.page.locator(this.cashier_add_recipient_search_city_list_result_text, {timeout:50000})).toHaveText(recipient_data.city.toUpperCase());
    await this.page.click(this.cashier_add_recipient_search_city_list_result_text);
}

async inputPosRecipientZipCode(recipient_data) {
    // Input recepient zip code
    await expect(this.page.locator(this.cashier_add_recipient_zip_code_field_label), {timeout:20000}).toHaveText('Kode Pos ');
    await this.page.waitForSelector(this.cashier_add_recipient_zip_code_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_zip_code_field, recipient_data.zip_code);
}

async clickSaveButtonFromAddRecipientPopup() {
    await this.page.click(this.cashier_add_recipient_save_button, {timeout:20000});
}

async clickContinueButtonFromPreviewPopup() {
    await this.page.click(this.cashier_preview_continue_button, {timeout:20000});
}

async clickSaveButtonFromPaymentPopup() {
    await this.page.click(this.cashier_choose_payment_popup_save_button, {timeout:20000});
}

async choosePaymentMethod(payment_method) {
    await this.page.waitForTimeout(3000);
    // Click change payment method button
    //await this.page.click(this.cashier_preview_payment_method_label, {timeout:20000});
    await this.page.click(this.cashier_preview_change_payment_method_button, {timeout:20000});
    // Validate header payment popup
    await expect(this.page.locator(this.cashier_choose_payment_popup_title, {timeout:20000})).toHaveText('Pilih Pembayaran');
    await expect(this.page.locator(this.cashier_choose_payment_popup_choose_payment_title, {timeout:20000})).toHaveText('Pilih Metode Pembayaran');
    // Click dropdown payment method
    await this.page.click(this.cashier_choose_payment_popup_choose_payment_dropdown, {timeout:20000});
    // Choose available payment method
    await this.page.waitForTimeout(2000);
    switch (payment_method.method) {
        case 'Tunai':
            await this.page.click(this.cashier_choose_payment_popup_cash, {timeout:20000});
            break;
        case 'Debit / Kartu Kredit, QRIS & Lainnya': //E-Wallet, Kartu / Bank Transfer & Lainnya change to Debit / Kartu Kredit, QRIS & Lainnya
            await this.page.click(this.cashier_choose_payment_popup_e_wallet, {timeout:20000});
            switch (payment_method.spesific_payment) {
                case 'Qris':
                    await this.page.click(this.cashier_choose_payment_other_payment_qris, {timeout:20000});
                    break;
                case 'Ovo':
                    await this.page.click(this.cashier_choose_payment_other_payment_ewallet_ovo, {timeout:20000});
                    break;
                case 'Dana':
                    await this.page.click(this.cashier_choose_payment_other_payment_ewallet_dana, {timeout:20000});
                    break;
                case 'Gopay':
                    await this.page.click(this.cashier_choose_payment_other_payment_ewallet_gopay, {timeout:20000});
                    break;
                case 'LinkAja':
                    await this.page.click(this.cashier_choose_payment_other_payment_ewallet_link_aja, {timeout:20000});
                    break;
                case 'LinkAja':
                    await this.page.click(this.cashier_choose_payment_other_payment_ewallet_link_aja, {timeout:20000});
                    break;
                case 'E-Wallet Other':
                    await this.page.click(this.cashier_choose_payment_other_payment_ewallet_other, {timeout:20000});
                    break;
                case 'BCA':
                    await this.page.click(this.cashier_choose_payment_other_payment_bank_transfer_bca, {timeout:20000});
                    break;
                case 'BRI':
                    await this.page.click(this.cashier_choose_payment_other_payment_bank_transfer_bri, {timeout:20000});
                    break;
                case 'BNI':
                    await this.page.click(this.cashier_choose_payment_other_payment_bank_transfer_bni, {timeout:20000});
                    break;
                case 'Mandiri':
                    await this.page.click(this.cashier_choose_payment_other_payment_bank_transfer_mandiri, {timeout:20000});
                    break;
                case 'Credit Card':
                    await this.page.click(this.cashier_choose_payment_other_payment_bank_transfer_credit_card, {timeout:20000});
                    break;
            }
            break;
        case 'Invoice/Kasbon':
            await this.page.click(this.cashier_choose_payment_popup_invoice, {timeout:20000});
            await this.page.fill(this.cashier_choose_payment_due_date_datepicker, await this.setDueDate(1));
            // Get period time value
            const invoice_due_date = await this.page.inputValue(this.cashier_choose_payment_due_date_datepicker);
            // Convert format and save due date for thank you page due date validation
            payment_method.due_date = await this.convertFormatDateForThankYouPage(invoice_due_date);
            break;
    }
    // Validate selected payment method
    await expect(this.page.locator(this.cashier_choose_payment_popup_payment_method_selected, {timeout:20000})).toHaveText(payment_method.method);
    // Click save button from choose payment popup
    await this.clickSaveButtonFromPaymentPopup()
    // Validate selected payment on preview page
    switch (payment_method.method) {
        case 'Tunai':
            await expect(this.page.locator(this.cashier_preview_payment_method_label+">> nth=1")).toHaveText(payment_method.method);
            break;
        case 'Debit / Kartu Kredit, QRIS & Lainnya':
            await expect(this.page.locator(this.cashier_preview_payment_method_label+">> nth=1")).toHaveText(payment_method.method);
            break;
        case 'Invoice/Kasbon':
            await expect(this.page.locator(this.cashier_preview_payment_method_label+">> nth=1")).toHaveText(payment_method.method)
            break;
    }
}

async setDueDate(date) {
    // set due date
    const start_date = new Date();
    start_date.setDate(start_date.getDate() + date);
    const dd = String(start_date.getDate()).padStart(2, '0');
    const mm = String(start_date.getMonth() + 1).padStart(2, '0');
    const yyyy = start_date.getFullYear();
    const set_date = `${yyyy}-${mm}-${dd}`;
    return set_date
}

async convertFormatDateForThankYouPage(ori_date_and_time) {
    // Convert date
    const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const split_ori_date_and_time = ori_date_and_time.split("T");
    const date = split_ori_date_and_time[0];
    const split_date = date.split("-");
    const month_name = monthNames[(split_date[1]) - 1];
    var date_only = split_date[2];
    const set_date = `${date_only} ${month_name} ${split_date[0]}`;
    return set_date
}

async validateSubmitOrderButton(total_payment) {
    var get_amount_total_payment = total_payment.replace(/\D/g, "")
    var get_amount_equal_than_total_payment = get_amount_total_payment
    var get_amount_greater_than_total_payment = get_amount_total_payment + 1000
    var get_amount_less_than_total_payment = get_amount_total_payment + 1000

    // Validate submit payment button will be enable when amount inputted equal with total payment
    await this.page.send(this.cashier_payment_popup_total_amount_receive, get_amount_equal_than_total_payment);
    await expect(this.page.locator(this.cashier_payment_popup_submit_payment_button)).toBeEnabled();
    // Validate submit payment button will be enable when amount inputted greater with total payment
    await this.page.send(this.cashier_payment_popup_total_amount_receive, get_amount_greater_than_total_payment);
    await expect(this.page.locator(this.cashier_payment_popup_submit_payment_button)).toBeEnabled();
    // Validate submit payment button will be enable when amount inputted less with total payment
    await this.page.send(this.cashier_payment_popup_total_amount_receive, get_amount_less_than_total_payment);
    await expect(this.page.locator(this.cashier_payment_popup_submit_payment_button)).toBeDisabled();
}

async validateTotalAmountInputtedWillBeReset(payment_data) {
    var default_receive_amount = 'Rp 0'
    // Validate total price on payment popup same with preview popup
    await expect(this.page.locator(this.cashier_preview_order_amount_value, {timeout:20000})).toHaveText(payment_data);
    // Click exact amount button
    await this.clickExactAmountButton(payment_data);
    // Click back button from payment page
    await this.page.click(this.cashier_payment_popup_back_button, {timeout:20000});
    // Click continue button from preview button
    await this.clickContinueButtonFromPreviewPopup();
    // Validate total receive amount field will be reset
    const get_receive_amount_value = await this.page.inputValue(this.cashier_payment_popup_total_amount_receive);
    expect(get_receive_amount_value.toString().replace(/\s/g, '')).toBe(default_receive_amount.toString().replace(/\s/g, ''));
}

async inputAmountOnPaymentPageAndSubmit(payment_data) {
    // Validate total price on payment popup same with preview popup
    await expect(this.page.locator(this.cashier_preview_order_amount_value, {timeout:20000})).toHaveText(payment_data);
    // Click exact amount button
    await this.clickExactAmountButton(payment_data);
    // Click submit payment button
    await this.submitPaymentButton();
}

async clickExactAmountButton(payment_data) {
    // Click exact amount button
    await this.page.click(this.cashier_payment_popup_exact_amount_button, {timeout:20000});
    // Validate receive amount value after click exact amount button
    const get_receive_amount_value = await this.page.inputValue(this.cashier_payment_popup_total_amount_receive);
    expect(get_receive_amount_value.toString().replace(/\s/g, '')).toBe(payment_data.toString().replace(/\s/g, ''));
}

async submitPaymentButton() {
    // Click submit payment button
    await this.page.click(this.cashier_payment_popup_submit_payment_button, {timeout:20000});
}

async validateSuccessTransactionPopupContent(recipient_data, payment_data, ...products) {
    // Validate success transaction title
    await this.validateSuccessTransactionTitle(payment_data);
    // Validate total product ordered
    await this.validateTotalProductOrdered(payment_data, ...products)
    // Validate no order
    await this.validateNoOrder(payment_data);
    // Validate status payment
    await this.validateStatusPayment(payment_data);
    // Validate return payment
    await this.validateReturnPayment(payment_data);
    // Validate customer info and receipt button
    await this.validateCustomerInfoAndReceiptButton(recipient_data, payment_data);
    // Validate create new order button
    await expect(this.page.locator(this.cashier_transaction_sucess_create_new_order_button, {timeout:20000})).toBeEnabled();
}

async validateSuccessTransactionTitle(payment_data) {
    // Validate success transaction title
    switch (payment_data.method) {
        case 'Tunai':
            await expect(this.page.locator(this.cashier_transaction_sucess_popup_title, {timeout:100000})).toHaveText('Transaksi Sukses');
            break;
        case 'Debit / Kartu Kredit, QRIS & Lainnya':
            await expect(this.page.locator(this.cashier_transaction_sucess_popup_title, {timeout:100000})).toHaveText('Transaksi Sukses');
            break;
        case 'Invoice/Kasbon':
            await expect(this.page.locator(this.cashier_transaction_sucess_popup_title, {timeout:100000})).toHaveText('Transaksi Diproses');
            break;
    }
}

async validateTotalProductOrdered(payment_data, ...products) {
    // Validate total product ordered
    var total_product_ordered = products.length;
    switch (payment_data.method) {
        case 'Tunai':
            await expect(this.page.locator(this.cashier_transaction_sucess_total_product_ordered, {timeout:20000})).toHaveText(total_product_ordered+' Produk Berhasil Dibayar');
            break;
        case 'Debit / Kartu Kredit, QRIS & Lainnya':
            //await expect(this.page.locator(this.cashier_transaction_sucess_total_product_ordered, {timeout:20000})).toHaveText(total_product_ordered+' Produk Berhasil Dibayar');
            break;
        case 'Invoice/Kasbon':
            await expect(this.page.locator(this.cashier_transaction_sucess_total_product_ordered, {timeout:20000})).not.toBeVisible();
            break;
    }
}

async validateNoOrder(payment_data) {
    // Validate no order
    await expect(this.page.locator(this.cashier_transaction_sucess_no_order_label, {timeout:20000})).toHaveText('No. Order');
    await expect(this.page.locator(this.cashier_transaction_sucess_no_order_value, {timeout:20000})).toBeVisible();
    payment_data.no_order = await this.page.textContent(this.cashier_transaction_sucess_no_order_value);
}

async validateStatusPayment(payment_data) {
    // Validate status payment
    await expect(this.page.locator(this.cashier_transaction_sucess_payment_status_label, {timeout:20000})).toHaveText('Metode Pembayaran');
    switch (payment_data.method) {
        case 'Tunai':
            await expect(this.page.locator(this.cashier_transaction_sucess_payment_status_value, {timeout:20000})).toHaveText(payment_data.method);
            break;
        case 'Debit / Kartu Kredit, QRIS & Lainnya':
            await expect(this.page.locator(this.cashier_transaction_sucess_payment_status_value, {timeout:20000})).toHaveText(payment_data.method);
            break;
        case 'Invoice/Kasbon':
            await expect(this.page.locator(this.cashier_transaction_sucess_payment_status_value, {timeout:20000})).toHaveText(payment_data.method);
            // Validate invoice due date
            await expect(this.page.locator(this.cashier_transaction_sucess_payment_due_date_label, {timeout:20000})).toHaveText('Tanggal Jatuh Tempo');
            await expect(this.page.locator(this.cashier_transaction_sucess_payment_due_date_value, {timeout:20000})).toHaveText(payment_data.due_date);
            break;
    }
}

async validateReturnPayment(payment_data) {
    // Validate return payment
    switch (payment_data.method) {
        case 'Tunai':
            await expect(this.page.locator(this.cashier_transaction_sucess_return_payment_label, {timeout:20000})).toHaveText('Sisa Kembalian');
            await expect(this.page.locator(this.cashier_transaction_sucess_return_payment_value, {timeout:20000})).toHaveText(payment_data.payment_changes);
            break;
        case 'Debit / Kartu Kredit, QRIS & Lainnya':
            await expect(this.page.locator(this.cashier_transaction_sucess_return_payment_label, {timeout:20000})).toHaveText('Sisa Kembalian');
            await expect(this.page.locator(this.cashier_transaction_sucess_return_payment_value, {timeout:20000})).toHaveText(payment_data.payment_changes);
            break;
        case 'Invoice/Kasbon':
            await expect(this.page.locator(this.cashier_transaction_sucess_return_payment_label, {timeout:20000})).not.toBeVisible();
            await expect(this.page.locator(this.cashier_transaction_sucess_return_payment_value, {timeout:20000})).not.toBeVisible();
            break;
    }
}

async validateCustomerInfoAndReceiptButton(recipient_data, payment_data) {
    // Validate customer info and receipt button
    switch (payment_data.method) {
        case 'General':
            await expect(this.page.locator(this.cashier_transaction_sucess_general_recipient, {timeout:20000})).toHaveText('Pelanggan Umum');
            // Validate recipient data info
            await expect(this.page.locator(this.cashier_transaction_sucess_recipient_info, {timeout:20000})).toHaveText('Dengan isi data pelanggan, kamu bisa kirim struk dan analisis pelanggan Kamu loh!');
            // Validate send receipt button
            await expect(this.page.locator(this.cashier_transaction_sucess_send_recipient_button, {timeout:20000})).toBeDisabled();
            break;
        case 'Regular':
            await expect(this.page.locator(this.cashier_transaction_sucess_regular_recipient_name, {timeout:20000})).toHaveText(recipient_data.name);
            await expect(this.page.locator(this.cashier_transaction_sucess_regular_recipient_phone_number, {timeout:20000})).toHaveText(recipient_data.phone_number.replace("0", "+62"));
            // Validate recipient data info
            await expect(this.page.locator(this.cashier_transaction_sucess_recipient_info, {timeout:20000})).not.toBeVisible();
            // Validate send receipt button
            await expect(this.page.locator(this.cashier_transaction_sucess_send_recipient_button, {timeout:20000})).toBeEnabled();
            break;
    }
}

async validateAfterClickCreateNewOrderButton() {
    // Click create new order from thank you page
    await this.page.click(this.cashier_transaction_sucess_create_new_order_button, {timeout:20000});
    // Validate system will redirected to the product list
    await this.validateDefaultProductList();
}

async inputNotes(notes) {
    // Click additional info
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Input notes
    await this.page.fill(this.cashier_other_info_notes_field, notes);
    // Click save button from other info popup
    await this.page.click(this.cashier_other_info_recipient_save_button);
}

async inputNotesOnDesktop(notes) {
    // Click other info
    await this.goToOtherInfoPopupOnDesktop();
    // Input notes
    await this.page.fill(this.cashier_other_info_notes_field, notes);
    await this.page.waitForTimeout(2000);
    // Click save button from other info popup
    await this.page.click(this.cashier_other_info_recipient_save_button);
    console.log(notes)
}

async validatePlusButtonWillDisable(...products) {
    // Input quantity
    await this.chooseProductAndAddQuantityOnProductList(...products);
    // Validate plus button is disable
    await expect(this.page.locator(this.cashier_product_list_plus_button)).toBeDisabled();
}

async searchProduct(search_value) {
    await this.page.fill(this.cashier_product_list_search_field, search_value, {timeout:50000});
    await this.page.waitForTimeout(5000);
}

async clickBackFromPreviewPopup() {
    // Click back button from preview cart popup
    await this.page.click(this.cashier_preview_close_button, {timeout:20000});
}

async clickPayNowButton() {
    await this.page.click(this.cashier_product_list_continue_button, {timeout:20000});
}

async clickBackFromPaymentPopup() {
    // Click back button from payment popup
    await this.page.click(this.cashier_payment_popup_back_button, {timeout:20000});
}

async validateDefaultPaymentStillSelectedWhenUserCancelChangePayment(payment_method) {
    // Click change payment method button
    await this.page.click(this.cashier_preview_change_payment_method_button, {timeout:20000});
    // Click dropdown payment method
    await this.page.click(this.cashier_choose_payment_popup_choose_payment_dropdown, {timeout:20000});
    await this.page.click(this.cashier_choose_payment_popup_e_wallet, {timeout:20000});
    // Validate save button is disable when not select spesific other payment yet
    await expect(this.page.locator(this.cashier_choose_payment_popup_save_button)).toBeDisabled();
    // Choose other payment available payment method - Qris
    await this.page.click(this.cashier_choose_payment_other_payment_qris+">> nth=1", {timeout:20000});
    // Validate selected payment method
    await expect(this.page.locator(this.cashier_choose_payment_popup_payment_method_selected, {timeout:20000})).toHaveText(payment_method.method);
    // Click back button from choose payment page
    await this.page.click(this.cashier_choose_payment_close_button, {timeout:20000});
    // Validate selected payment
    await expect(this.page.locator(this.cashier_preview_payment_method_label+">> nth=1")).toHaveText('Tunai');
}

async inputAmountOnPaymentPageGreaterThanTotalPaymentAndSubmit(payment_data) {
    var total_payment = payment_data.total_payment
    var amount = 'Rp 1.000.000'
    // Validate total price on payment popup same with preview popup
    await expect(this.page.locator(this.cashier_preview_order_amount_value, {timeout:20000})).toHaveText(payment_data.total_payment);
    // Input amount greater than total payment
    await this.page.click(this.cashier_payment_popup_key_one_numpad, {timeout:20000});
    await this.page.click(this.cashier_payment_popup_key_zero_numpad, {timeout:20000});
    await this.page.click(this.cashier_payment_popup_key_zero_numpad, {timeout:20000});
    await this.page.click(this.cashier_payment_popup_key_zero_numpad, {timeout:20000});
    await this.page.click(this.cashier_payment_popup_key_zero_numpad, {timeout:20000});
    await this.page.click(this.cashier_payment_popup_key_zero_numpad, {timeout:20000});
    await this.page.click(this.cashier_payment_popup_key_zero_numpad, {timeout:20000});
    // Validate total receive amount as expected
    const get_receive_amount_value = await this.page.inputValue(this.cashier_payment_popup_total_amount_receive);
    expect(get_receive_amount_value.toString().replace(/\s/g, '')).toBe(amount.toString().replace(/\s/g, ''));
    // Validate payment changes
    var amount_int = amount.replace(/\D/g, "")
    var total_payment_int = total_payment.replace(/\D/g, "")
    var payment_change_expect = (amount_int - total_payment_int).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    await expect(this.page.locator(this.cashier_payment_popup_payment_changes_value)).toHaveText('Rp '+payment_change_expect);
    // Save total price
    payment_data.payment_changes = await this.page.textContent(this.cashier_payment_popup_payment_changes_value);
    // Click submit payment button
    await this.submitPaymentButton();
}

async validateDefaultReceiptOrderForm(recipient_data, payment_data) {
    // Get receipt url
    var get_order_id = Number(payment_data.no_order_numeric)
    var receipt_url = (process.env[this.env+'_SAAS_DISCOVER_URL'])+'/payment/'+get_order_id.toString(36);
    console.log('Receipt url = '+receipt_url)

    // Open receipt link url
    await this.page.goto(receipt_url, {timeout:60000});
    // Validate pos logo is visible on receipt order page
    await expect(this.page.locator(this.cashier_transaction_order_receipt_pos_logo)).toBeVisible();
    // Validate receipt onboarding
    await expect(this.page.locator(this.cashier_transaction_order_receipt_onboarding)).toHaveText('Selamat datang di layanan Melaka POS! Masukkan no handphone untuk melihat struk order Kamu.');
    // Validate no order
    await expect(this.page.locator(this.cashier_transaction_order_receipt_order_no_label)).toHaveText('No. Order');
    await expect(this.page.locator(this.cashier_transaction_order_receipt_order_no_value)).toHaveText(payment_data.no_order);
    // Validate customer name
    await expect(this.page.locator(this.cashier_transaction_order_receipt_customer_name_label)).toHaveText('Nama Pelanggan');
    await expect(this.page.locator(this.cashier_transaction_order_receipt_customer_name_value)).toHaveText(recipient_data.initial_name);
    // Validate phone number field is visible
    await expect(this.page.locator(this.cashier_transaction_order_receipt_phone_number_field)).toBeVisible();
    // Validate see receipt button is enable
    await expect(this.page.locator(this.cashier_transaction_order_receipt_see_receipt_button)).toBeEnabled();
}

async inputPhoneNumber(phone_number) {
    // Input phone number
    await this.page.fill(this.cashier_transaction_order_receipt_phone_number_field, phone_number);
    // Click see receipt button
    await this.clickSeeReceiptOrderButton();
}

async clickSeeReceiptOrderButton() {
    // Click see receipt button
    await this.page.locator(this.cashier_transaction_order_receipt_see_receipt_button, {timeout:20000}).click();
}

async validateReceiptContent(recipient_data, payment_data, seller_data, ...products) {
    // Validate receipt seller shop name on receipt order page
    //udah ada nama toko
    //await expect(this.page.locator(this.cashier_transaction_order_receipt_content_shop_name_title_text, {timeout:20000})).toHaveText('Nama Toko');
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_shop_name_value, {timeout:20000})).toHaveText(seller_data.shop_name);
    var shopename = await this.page.textContent(this.cashier_transaction_order_receipt_content_shop_name_value);

    console.log("----------  shope name data ------------" + shopename);
    console.log("------ shope name data in recipient------" + seller_data.shop_name);


    // Validate receipt seller phone number on receipt order page
    if (seller_data.seller_phone_number === '') {
        await expect(this.page.locator(this.cashier_transaction_order_receipt_content_seller_phone_number)).not.toBeVisible();
    } else {
        await expect(this.page.locator(this.cashier_transaction_order_receipt_content_seller_phone_number, {timeout:20000})).toHaveText(seller_data.seller_phone_number);
    }

    await this.page.waitForTimeout(3000);

    // Validate receipt no order on receipt order page
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_order_no_label)).toHaveText('No. Order');
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_order_no_value, {timeout:20000})).toHaveText(payment_data.no_order);
    // Validate receipt recipient data on receipt order page
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_recipient_label, {timeout:20000})).toHaveText('Pelanggan');
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_recipient_name_value, {timeout:20000})).toHaveText(recipient_data.name);
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_recipient_phone_number_value, {timeout:50000})).toHaveText(recipient_data.phone_number.replace("0", "+62"));
    // Validate transaction date on receipt order page
    /* await expect(this.page.locator(this.cashier_transaction_order_receipt_content_transaction_date_label)).toBeVisible(); Defect - https://hypefast-it.atlassian.net/browse/SAAS-11191 */
    /* await expect(this.page.locator(this.cashier_transaction_order_receipt_content_transaction_date_value)).toBeVisible(); Defect - https://hypefast-it.atlassian.net/browse/SAAS-11191 */
    // Validate detail order on receipt order page
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_order_detail_section_title)).toHaveText('Detail Order');
    // Validate product variant name on receipt order
    await this.validateProductNameOnReceiptPage(...products);
    // Validate product variant quantity on receipt order
    await this.validateProductQuantitynReceiptPage(...products);
    // Validate product variant price on receipt order
    await this.validateTotalOrderPriceOnReceiptPage(...products)
    // Validate order notes on receipt order
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_notes_label)).toHaveText('Catatan');
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_notes_value)).toHaveText(recipient_data.notes);
    // Validate address on receipt order
    //await expect(this.page.locator(this.cashier_transaction_order_receipt_content_adrress_label)).toHaveText('Alamat');
    //await expect(this.page.locator(this.cashier_transaction_order_receipt_content_adrress_value)).toHaveText(recipient_data.address+'. '+recipient_data.city.toUpperCase());
    //wait expect(this.page.locator(this.cashier_transaction_order_receipt_content_zip_code_value)).toHaveText(recipient_data.zip_code);
    // Validate detail bill on receipt order
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_bill_detail_section_title)).toHaveText('Detail Biaya');
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_total_bill_label)).toHaveText('Total Tagihan');
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_total_bill_value)).toHaveText(payment_data.total_payment);
    // Validate discount on receipt order
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_discount_label)).toHaveText('Diskon');
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_discount_value)).toHaveText('Rp 0');
    // Validate shipping fee on receipt order
    //await expect(this.page.locator(this.cashier_transaction_order_receipt_content_shipping_fee_label)).toHaveText('Ongkos Kirim');
    //await expect(this.page.locator(this.cashier_transaction_order_receipt_content_shipping_fee_value)).toHaveText('Rp 0');
    // Validate grand total on receipt order
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_grand_total_label)).toHaveText('Grand Total');
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_grand_total_value)).toHaveText(payment_data.total_payment);
    // Validate payment and status order on receipt order
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_payment_section_title)).toHaveText('Pembayaran');
    //await expect(this.page.locator(this.cashier_transaction_order_receipt_content_status_order_label)).toHaveText('Status');
    /* await expect(this.page.locator(this.cashier_transaction_order_receipt_content_status_order_value)).toHaveText(payment_data.status_order); Defect - https://hypefast-it.atlassian.net/browse/SAAS-11194 */
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_payment_method_label)).toHaveText('Pembayaran');
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_payment_method_value)).toHaveText(payment_data.method);
}

async validateProductNameOnReceiptPage(...products) {
    // Get all product name on receipt page
    let product_name_ordered = await this.getProductNameEachProductInListOnReceiptPage();
    // Validate all product name on receipt page
    for (let x = 0; x < products.length; x++)  {
        let index = product_name_ordered.indexOf(await products[x].product_name);
        await expect(this.page.locator(this.cashier_transaction_order_receipt_content_product_variant_name).nth(index)).toHaveText(await products[x].product_name);
    }
}

async getProductNameEachProductInListOnReceiptPage(){
    let get_product_name_on_preview_page = [];
    let productNameNumbers = await this.page.locator(this.cashier_transaction_order_receipt_content_product_variant_name).count();
    // Get all product name on receipt page
    for (let i = 0; i < productNameNumbers; i++)  {
        get_product_name_on_preview_page.push(await this.page.locator(this.cashier_transaction_order_receipt_content_product_variant_name).nth(i).textContent());
    }
    return get_product_name_on_preview_page
}

async validateProductQuantitynReceiptPage(...products) {
    // Get all product quantity on receipt page
    let product_quantity_ordered = await this.getProductQuantityEachProductInListOnReceiptPage();
    // Validate all product quantity on receipt page
    for (let x = 0; x < products.length; x++)  {
        let index = product_quantity_ordered.indexOf('X'+await products[x].quantity);
        await expect(this.page.locator(this.cashier_transaction_order_receipt_content_product_quantity).nth(index)).toHaveText('x'+await products[x].quantity);
    }
}

async getProductQuantityEachProductInListOnReceiptPage(){
    let get_product_quantity_on_preview_page = [];
    let producQuantityNumbers = await this.page.locator(this.cashier_transaction_order_receipt_content_product_quantity).count();
    // Get all product name on preview list
    for (let i = 0; i < producQuantityNumbers; i++)  {
        get_product_quantity_on_preview_page.push(await this.page.locator(this.cashier_transaction_order_receipt_content_product_quantity).nth(i).textContent());
    }
    return get_product_quantity_on_preview_page
}

async calculateTotalOrderPriceOnReceiptPage(...products) {
    var total_order_price_on_receipt = 0
    var product_prices_x_qty_on_receipt = [];

    // Get total total price per product on receipt page
    for (let i = 0; i < products.length; i++)  {
        product_prices_x_qty_on_receipt.push(parseInt(products[i].product_price.replace(/\D/g, "") * products[i].quantity));
    }

    // Get total order price on receipt page
    for(var z = 0; z < product_prices_x_qty_on_receipt.length; z++){
        total_order_price_on_receipt += parseInt(product_prices_x_qty_on_receipt[z]);
    }
    var total_order_price_on_receipt_expected = total_order_price_on_receipt.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    return total_order_price_on_receipt_expected
}

async validateTotalOrderPriceOnReceiptPage(...products) {
    // Calculate total product per price x quantity on receipt page
    var total_order_price_on_receipt_expected = await this.calculateTotalOrderPriceOnReceiptPage(...products);
    // Validate the total order price on product list on receipt page
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_product_price)).toHaveText('Rp '+total_order_price_on_receipt_expected);
}

async openReceiptBuyerUrl(receipt_url) {
    // Open receipt link url
    console.log('Receipt url = '+receipt_url)
    await this.page.goto(receipt_url, {timeout:60000});
}

async validateInputInvalidPhoneNumber(invalid_phone_number) {
    // Input invalid phone number
    await this.inputPhoneNumber(invalid_phone_number)
    // Validate error message when user input invalid phone number on receipt buyer form
    await expect(this.page.locator(this.cashier_transaction_order_receipt_phone_number_field_error)).toHaveText('Nomer telpon tidak valid.');
}

async validateInputUnregisteredPhoneNumber(unregistered_phone_number) {
    // Input invalid phone number
    await this.inputPhoneNumber(unregistered_phone_number)
    // Validate error message when user input invalid phone number on receipt buyer form
    await expect(this.page.locator(this.cashier_transaction_order_receipt_phone_number_field_error)).toHaveText('No Handphone salah, silakan ganti dengan nomor handphone terdaftar');
}

async validateEmptyPhoneNumber() {
    // Input invalid phone number
    await this.inputPhoneNumber('')
    // Validate error message when user input invalid phone number on receipt buyer form
    await expect(this.page.locator(this.cashier_transaction_order_receipt_phone_number_field_error)).toHaveText('Wajib diisi.');
}

async validateUserCanOpenReceiptOrderUsingPhoneNumberStartPlusSixTwo(phone_number) {
    // Input invalid phone number
    await this.inputPhoneNumber(phone_number)
    // Validate user can open receipt link using phone numbers start with +62
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_recipient_phone_number_value)).toHaveText(phone_number);
}

async validateUserCanOpenReceiptOrderUsingPhoneNumberStartWithoutPlus(phone_number) {
    // Input invalid phone number
    await this.inputPhoneNumber(phone_number)
    // Validate user can open receipt link using phone numbers start without plus 62
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_recipient_phone_number_value)).toHaveText('+'+phone_number);
}

async validateUserCanOpenReceiptOrderUsingPhoneNumberStartWithoutPlusSixTwo(phone_number) {
    // Input invalid phone number
    await this.inputPhoneNumber(phone_number)
    // Validate user can open receipt link using phone numbers start without plus 62
    await expect(this.page.locator(this.cashier_transaction_order_receipt_content_recipient_phone_number_value)).toHaveText('+62'+phone_number);
}

async goBackFromBrowser() {
    await this.page.goBack();
}

async validateDefaultDiscountType() {
    // Click promo discount button from preview popup
    this.page.click(this.cashier_preview_promo_discount_button, {timeout:20000})
    // Click create discount button
    this.page.click(this.cashier_preview_discount_create_discount_button, {timeout:20000})
    // Default fixed amount discount type is selected
    await expect(this.page.locator(this.cashier_preview_discount_fix_amount_radio_button)).toBeChecked();
    // Default percentage discount type is not selected
    await expect(this.page.locator(this.cashier_preview_discount_percentage_radio_button)).not.toBeChecked();
    // Click close button from discount popup
    this.page.click(this.cashier_preview_discount_popup_close+">> nth=1", {timeout:20000})
}

async openDiscountOnTheFlyPopup() {
    // Click promo discount button from preview popup
    this.page.click(this.cashier_preview_promo_discount_button, {timeout:20000})
    // Click create discount button
    this.page.click(this.cashier_preview_discount_create_discount_button, {timeout:20000})
}

async chooseDiscountType(discount_type) {
    switch (discount_type) {
        case 'Fixed Amount':
            await this.page.waitForTimeout(1000);
            await this.page.locator(this.cashier_preview_discount_fix_amount_radio_button, {timeout:20000}).click();
            await expect(this.page.locator(this.cashier_preview_discount_fix_amount_radio_button)).toBeChecked();
            const get_fixed_amount_default_value = await this.page.inputValue(this.cashier_preview_fixed_amount_discount_field);
            expect(get_fixed_amount_default_value.toString().replace(/\s/g, '')).toBe('Rp 0'.toString().replace(/\s/g, ''));
            break;
        case 'Percentage':
            await this.page.locator(this.cashier_preview_discount_percentage_radio_button, {timeout:20000}).click();
            await expect(this.page.locator(this.cashier_preview_discount_percentage_radio_button)).toBeChecked();
            const get_percentage_default_value = await this.page.inputValue(this.cashier_preview_percentage_discount_field);
            expect(get_percentage_default_value).toBe('0');
            break;
    }
}

async validateMaxDiscount(discount_type) {
    switch (discount_type) {
        case 'Fixed Amount':
            var get_total_payment_before_discount_str = await this.page.textContent(this.cashier_preview_order_amount_value);
            var get_total_payment_before_discount_int = get_total_payment_before_discount_str.replace(/\D/g, "");
            var get_fixed_amaount_value_greater_than_total_discount = get_total_payment_before_discount_int + 100

            // Validate user can not input discount fixed amount more than total payment
            await this.page.fill(this.cashier_preview_fixed_amount_discount_field, get_fixed_amaount_value_greater_than_total_discount);
            const get_greater_than_max_fixed_amount_value = await this.page.inputValue(this.cashier_preview_fixed_amount_discount_field);
            expect(get_greater_than_max_fixed_amount_value.toString().replace(/\s/g, '')).toBe('Rp 0'.toString().replace(/\s/g, ''));
            // Validate user can input discount fixed amount equal total payment
            await this.page.fill(this.cashier_preview_fixed_amount_discount_field, get_total_payment_before_discount_int);
            const get_equal_max_fixed_amount_value = await this.page.inputValue(this.cashier_preview_fixed_amount_discount_field);
            expect(get_equal_max_fixed_amount_value.toString().replace(/\s/g, '')).toBe(get_total_payment_before_discount_str.toString().replace(/\s/g, ''));
            break;
        case 'Percentage':
            // Validate user can not input discount percentage more than 100
            await this.page.fill(this.cashier_preview_percentage_discount_field, '1001');
            const get_greater_than_max_percentage_value = await this.page.inputValue(this.cashier_preview_percentage_discount_field);
            expect(get_greater_than_max_percentage_value).toBe('0');
            // Validate user can input discount percentage equal 100
            await this.page.fill(this.cashier_preview_percentage_discount_field, '100');
            const get_equal_max_percentage_value = await this.page.inputValue(this.cashier_preview_percentage_discount_field);
            expect(get_equal_max_percentage_value).toBe('100');
            break;
    }
}

async inputDiscountAndValidateTotalPayment(discount_data, payment_data) {
    // Get total payment before discount
    var get_total_payment_before_discount_str = await this.page.textContent(this.cashier_preview_order_amount_value);
    var get_total_payment_before_discount_int = get_total_payment_before_discount_str.replace(/\D/g, "");

    switch (discount_data.type) {
        case 'Percentage':
            // Input discount percentage value
            await this.page.fill(this.cashier_preview_percentage_discount_field, discount_data.value);
            // Get discounted price
            var get_discount_pice_int = (discount_data.value / 100 *(get_total_payment_before_discount_int))
            discount_data.discount_price = get_discount_pice_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            var get_total_payment_after_discount_int = get_total_payment_before_discount_int - get_discount_pice_int
            var get_total_payment_after_discount_str = get_total_payment_after_discount_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            break;
        case 'Fixed Amount':
            // Input discount fixed amount value
            await this.page.fill(this.cashier_preview_fixed_amount_discount_field, discount_data.value);
            // Get discounted price
            var get_discount_pice_int = get_total_payment_before_discount_int - discount_data.value
            discount_data.discount_price = discount_data.value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            var get_total_payment_after_discount_str = get_discount_pice_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            break;
    }

    await this.page.fill(this.note_discount_onthefly_popup, "oke deh", {timeout:50000});


    // Click save discount button
    this.page.click(this.cashier_preview_save_discount_button, {timeout:20000})
    // Click back from promotion and discount applied popup
    this.page.click(this.cashier_preview_discount_popup_close, {timeout:20000})
    // Open price detail popup
    this.page.click(this.cashier_preview_order_amount_detail_button, {timeout:20000})
    // Validate total payment after discount
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.cashier_preview_order_amount_value+">> nth=1")).toHaveText('Rp '+get_total_payment_after_discount_str);
    await this.page.waitForTimeout(2000);
    // Save total price after discount
    payment_data.total_payment = await this.page.textContent(this.cashier_preview_order_amount_value);
    // Click close price detail button
    this.page.click(this.cashier_preview_price_detail_close_button, {timeout:20000})
    await this.page.waitForTimeout(3000);
}

async clickBackFromPromotionAndDiscountAppliedPopup() {
    // Click close button from discount popup
    this.page.click(this.cashier_preview_discount_popup_close+">> nth=1", {timeout:20000})
}

async validateDiscountValueWillBeResetAfterUserRemoveProduct(discount_type) {
    // Remove one of product selected product on preview page
    await this.page.click(this.cashier_preview_single_delete_icon);
    // Open discount on the fly popup
    await this.openDiscountOnTheFlyPopup();
    // Validate discount percentage value is reset
    await this.chooseDiscountType(discount_type);
}

async validateDiscountFieldOnlyAllowIntegerOnly(discount_type) {
    // Choose discount type
    await this.chooseDiscountType(discount_type);
    switch (discount_type) {
        case 'Fixed Amount':
            // Validate for fixed amount field only allowed input integer only
            await this.page.fill(this.cashier_preview_fixed_amount_discount_field, 'abc^&');
            const get_equal_max_fixed_amount_value = await this.page.inputValue(this.cashier_preview_fixed_amount_discount_field);
            expect(get_equal_max_fixed_amount_value.toString().replace(/\s/g, '')).toBe(''.toString().replace(/\s/g, ''));
            break;
        case 'Percentage':
            // Validate for percentage field only allowed input integer only
            await this.page.fill(this.cashier_preview_percentage_discount_field, 'abc^&');
            const get_greater_than_max_percentage_value = await this.page.inputValue(this.cashier_preview_percentage_discount_field);
            expect(get_greater_than_max_percentage_value).toBe('0');
            break;
    }
}

async validatePosBlanket() {
    const pos_blanket_title = 'Rasakan Pengalaman Terbaik Fitur Ini di Aplikasi POS Melaka!'
    const pos_blanket_description = 'Untuk mengakses fitur ini, kamu bisa membukanya melalui aplikasi POS Melaka.'

    // Validate content pos blanket on mobile phone
    await expect(this.page.locator(this.cashier_pos_blanket_title, {timeout:20000})).toHaveText(pos_blanket_title);
    await expect(this.page.locator(this.cashier_pos_blanket_description, {timeout:20000})).toHaveText(pos_blanket_description);
    // Validate url redirection after user click download pos button
    await this.page.waitForSelector(this.cashier_pos_blanket_download_button, {timeout:20000});
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.cashier_pos_blanket_download_button, {timeout:20000})
      ]);
    await expect(page2).toHaveURL('https://play.google.com/store/apps/details?id=app.melaka.pos.twa');
    await page2.close();
}

async validateCameraScannerOpened() {
    // Validate scanner camera will be opened after user click scan button on mobile
    await expect(this.page.locator(this.cashier_product_list_video_scan_close_button, {timeout:50000})).toBeVisible();
}

async clickScanCameraButton() {
    // Click scan camera button
    await this.page.click(this.cashier_product_list_scan_button, {timeout:50000});
}

async closeCameraScanner() {
    // Close camera scanner
    await this.page.click(this.cashier_product_list_video_scan_close_button, {timeout:50000});
}

async validateIconScanner() {
    // Validate scan button is visible and enable on mobile
    await expect(this.page.locator(this.cashier_product_list_scan_button, {timeout:50000})).toBeEnabled();
    // Validate scanner camera will be opened after user click scan button on mobile
    await this.clickScanCameraButton();
    // Validate scanner camera will be opened after user click scan button on mobile
    await this.validateCameraScannerOpened();
    // Validate default preview and pay now button is disable
    await this.validateDefaultPreviewAndPayButtonProductList()
    // Validate default total product counter
    await expect(this.page.locator(this.cashier_product_list_total_product_counter)).toHaveText('0 produk');
    // Validate default total order price
    await expect(this.page.locator(this.cashier_product_list_total_order_price)).toHaveText('Rp 0');
}

async addNewRegularCustomerFromThankYouPage(recipient_data) {
    // Click change recipient button on thank you page
    await this.page.click(this.cashier_transaction_sucess_change_recipient_button, {timeout:20000});
    // Validate recipient popup header on thank you page
    await expect(this.page.locator(this.cashier_add_recipient_popup_title), {timeout:20000}).toHaveText('Pilih Pelanggan');
    // Click add new button
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate recipient form popup header on thank you page
    await expect(this.page.locator(this.cashier_add_recipient_popup_information), {timeout:20000}).toHaveText('Dengan isi data pelanggan, kamu bisa kirim struk dan analisis pelanggan Kamu loh!');
    await expect(this.page.locator(this.cashier_add_recipient_form_title), {timeout:20000}).toHaveText('Isi Data Pelanggan');
    // Input all mandatory field data
    await this.inputPosRecipientName(recipient_data)
    await this.inputPosRecipientPhoneNumber(recipient_data)
    await this.inputPosRecipientEmail(recipient_data)
    await this.inputPosRecipientAddress(recipient_data)
    await this.inputPosRecipientCity(recipient_data)
    await this.inputPosRecipientZipCode(recipient_data)
    // Click save button
    await this.clickSaveButtonFromAddRecipientPopup();
}

async validateLabelRecipientOnThankYouPage(recipient_data) {
    switch (recipient_data.type) {
        case 'General':
            await expect(this.page.locator(this.cashier_other_info_recipient_label, {timeout:20000})).toHaveText('Pelanggan Umum');
            break;
        case 'Regular':
            // Validate recipent name on thank you page
            await expect(this.page.locator(this.cashier_transaction_sucess_regular_recipient_name, {timeout:20000})).toHaveText(recipient_data.name);
            await expect(this.page.locator(this.cashier_transaction_sucess_regular_recipient_phone_number, {timeout:20000})).toHaveText(recipient_data.phone_number.replace("0", "+62"));
            break;
    }
}

async addNewRegularCustomerFromThankYouPageAndUseForOrder(recipient_data) {
    await this.addNewRegularCustomerFromThankYouPage(recipient_data);
    // Select new recipient
    await this.page.waitForSelector(`//span[contains(text(),"${recipient_data.name}")]`, {timeout:20000});
    await expect(this.page.locator(this.cashier_transaction_sucess_regular_recipient_name+">> nth=0")).toHaveText(recipient_data.name);
    await this.page.click(this.cashier_transaction_sucess_regular_recipient_name+">> nth=0");
    // Validate recipent name on thank you page
    await this.validateLabelRecipientOnThankYouPage(recipient_data);
    // Validate change customer button will be hidden after user create and choose new regular customer
    await this.validateChangeCustomerButtonNotVisible();
}

async chooseExistingRegularCustomerFromThankYouPageAndUseForOrder(recipient_data) {
    // Click change recipient button on thank you page
    await this.page.click(this.cashier_transaction_sucess_change_recipient_button, {timeout:20000});
    // Search existing recipient
    await this.page.waitForSelector(this.cashier_add_recipient_search_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_search_field, recipient_data.name);
    // Select new recipient
    await this.page.waitForSelector(`//span[contains(text(),"${recipient_data.name}")]`, {timeout:20000});
    await expect(this.page.locator(this.cashier_add_recipient_regular_recipient_list+">> nth=0")).toHaveText(recipient_data.name);
    await this.page.click(this.cashier_add_recipient_regular_recipient_list+">> nth=0");
    // Validate recipent name on thank you page
    await this.validateLabelRecipientOnThankYouPage(recipient_data);
    // Validate change customer button will be hidden after user choose existing regular customer on thank you page
    await this.validateChangeCustomerButtonNotVisible();
}

async validateChangeCustomerButtonNotVisible() {
    // Validate change customer button will be hidden if regular customer is selected
    await expect(this.page.locator(this.cashier_transaction_sucess_change_recipient_button)).not.toBeVisible();
}

async validateSearchResultSuggesstionWhenUserInputThreeCharOnReceiptThankYouPage() {
    // Click change recipient button on thank you page
    await this.page.click(this.cashier_transaction_sucess_change_recipient_button, {timeout:20000});
    // Search recipient using two and three character
    await this.validateSearchResultSuggesstionWhenUserInputThreeChar();
}

async validateMinAndMaxNameFieldOnThankYouPage(recipient_data) {
    // Click change recipient button on thank you page
    await this.page.click(this.cashier_transaction_sucess_change_recipient_button, {timeout:20000});
    // Validate recipient popup header on thank you page
    await expect(this.page.locator(this.cashier_add_recipient_popup_title), {timeout:20000}).toHaveText('Pilih Pelanggan');
    // Click add new button
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate minimum and maximum character of name field on add recipient form on other info
    await this.validateMinAndMaxNameField(recipient_data);
}

async validateMinAndMaxPhoneNumberFieldOnThankYouPage(recipient_data) {
    // Click change recipient button on thank you page
    await this.page.click(this.cashier_transaction_sucess_change_recipient_button, {timeout:20000});
    // Validate recipient popup header on thank you page
    await expect(this.page.locator(this.cashier_add_recipient_popup_title), {timeout:20000}).toHaveText('Pilih Pelanggan');
    // Click add new button
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate minimum and maximum character of phone number field on add recipient form on other info popup
    await this.validateMinAndMaxPhoneNumberField(recipient_data);
}

async validateMinAndMaxEmailFieldOnThankYouPage(recipient_data) {
    // Click change recipient button on thank you page
    await this.page.click(this.cashier_transaction_sucess_change_recipient_button, {timeout:20000});
    // Validate recipient popup header on thank you page
    await expect(this.page.locator(this.cashier_add_recipient_popup_title), {timeout:20000}).toHaveText('Pilih Pelanggan');
    // Click add new button
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate minimum and maximum email field value on other info
    await this.validateMinAndMaxEmailField(recipient_data)
}

async validateMinAndMaxAddressFieldOnThankYouPage(recipient_data) {
    // Click change recipient button on thank you page
    await this.page.click(this.cashier_transaction_sucess_change_recipient_button, {timeout:20000});
    // Validate recipient popup header on thank you page
    await expect(this.page.locator(this.cashier_add_recipient_popup_title), {timeout:20000}).toHaveText('Pilih Pelanggan');
    // Click add new button
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate minimum and maximum address field value on thank you page
    await this.validateMinAndMaxAddressField(recipient_data)
}

async validateCityFieldIsEmptyOnThankYouPage(recipient_data) {
    // Click change recipient button on thank you page
    await this.page.click(this.cashier_transaction_sucess_change_recipient_button, {timeout:20000});
    // Validate recipient popup header on thank you page
    await expect(this.page.locator(this.cashier_add_recipient_popup_title), {timeout:20000}).toHaveText('Pilih Pelanggan');
    // Click add new button
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate city field is empty receipt form other info
    await this.validateCityFieldIsEmpty(recipient_data);
}

async validateMinAndMaxZipCodeFieldOnThankYouPage(recipient_data) {
    // Click change recipient button on thank you page
    await this.page.click(this.cashier_transaction_sucess_change_recipient_button, {timeout:20000});
    // Validate recipient popup header on thank you page
    await expect(this.page.locator(this.cashier_add_recipient_popup_title), {timeout:20000}).toHaveText('Pilih Pelanggan');
    // Click add new button
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate minimum and maximum character of zip code field on add recipient form on thank you page
    await this.validateMinAndMaxZipCodeField(recipient_data);
}

async validateCustomerPhoneNumberAlreadyExist(recipient_data, phone_number_1, phone_number_2, phone_number_3) {
    // Click additional info
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    await this.page.click(this.cashier_add_recipient_add_new_button, {timeout:20000});
    // Validate customer phone number already exist using format 0xx
    await this.inputPosRecipientName(recipient_data)
    await this.page.waitForSelector(this.cashier_add_recipient_phone_number_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_phone_number_field, phone_number_1);
    await this.page.click(this.cashier_add_recipient_email_field, {timeout:20000});
    // Validate customer phone number already exist using format 62xx
    await this.page.fill(this.cashier_add_recipient_phone_number_field, phone_number_2);
    await this.page.click(this.cashier_add_recipient_email_field, {timeout:20000});
    // Validate customer phone number already exist using format +62xx
    await this.page.fill(this.cashier_add_recipient_phone_number_field, phone_number_3);
    await this.page.click(this.cashier_add_recipient_email_field, {timeout:20000});
}

async validateSaveDraftButtonDisabled(){
    await this.page.waitForSelector(this.cashier_product_list_save_button);
    await expect(this.page.locator(this.cashier_product_list_save_button)).toBeDisabled();
}

async clickSaveAsDraft(){
    await this.page.waitForSelector(this.cashier_product_list_save_button);
    await this.page.locator(this.cashier_product_list_save_button).click();
}

async validateProductDraftDetails(){
    await this.page.waitForSelector(this.cashier_draft_popup_title);
    await expect(this.page.locator(this.cashier_draft_popup_title)).toHaveText('Placeholder');
    await expect(this.page.locator(this.cashier_draft_popup_desc)).toHaveText('Placeholder');
    await expect(this.page.locator(this.cashier_draft_popup_total_order_label)).toHaveText('Placeholder');
    await expect(this.page.locator(this.cashier_draft_popup_total_product)).toHaveText(draft_data.total_product);
    await expect(this.page.locator(this.cashier_draft_popup_total_qty)).toHaveText(draft_data.total_qty);
    await expect(this.page.locator(this.cashier_draft_popup_total_price)).toHaveText(draft_data.total_amount);
}

async inputDraftDetails(draft_data){
    await this.page.fill(this.cashier_draft_popup_draft_name, draft_data.name);
    await this.page.fill(this.cashier_draft_popup_draft_notes, draft_data.notes);
    await expect(this.page.locator(this.cashier_draft_popup_save_button)).toBeVisible();
    await expect(this.page.locator(this.cashier_draft_popup_back_button)).toBeVisible();
}

async submitDraftOrderWithValidValue(draft_data){
    await this.validateProductDraftDetails(draft_data);
    await this.inputDraftDetails(draft_data);
    await expect(this.page.locator(this.cashier_draft_popup_save_button)).toBeEnabled();
    await this.page.locator(this.cashier_draft_popup_save_button).click();
}

async submitDraftOrderWithInvalidValue(draft_data){
    await this.validateProductDraftDetails(draft_data);
    await this.inputDraftDetails(draft_data);
    await expect(this.page.locator(this.cashier_draft_popup_save_button)).toBeDisabled();
    await expect(this.page.locator('error')).toHaveText('Placeholder');
}

async submitDraftOrderWithExsitingValue(draft_data){
    await this.validateProductDraftDetails(draft_data);
    await this.inputDraftDetails(draft_data);
    await expect(this.page.locator(this.cashier_draft_popup_save_button)).toBeDisabled();
    await expect(this.page.locator('error')).toHaveText('Placeholder');
}

async clickCancelSumbitDraftOrder(){
    await expect(this.page.locator(this.cashier_draft_popup_back_button)).toBeEnabled();
    await this.page.locator(this.cashier_draft_popup_back_button).click();
}

async validateSetDiscountProductButton(){
    await this.page.waitForSelector(this.cashier_product_list_set_discount);
    await expect(this.page.locator(this.cashier_product_list_set_discount)).toBeVisible()
}

async clickSetDiscountProduct(){
    await this.page.waitForSelector(this.cashier_product_list_set_discount);
    await this.page.locator(this.cashier_product_list_set_discount).click();
}

async inputDiscountProduct(discount_product_data){
    if (discount_product_data.type === 'percentage') {
        await this.page.locator(this.cashier_discount_product_popup_percentage_radio).click();
    } else {
        await this.page.locator(this.cashier_discount_product_popup_nominal_radio).click();
    }
    await this.page.fill(this.cashier_discount_product_popup_discount_value,discount_product_data.value);
}

async inputDiscountProductNotes(notes){
    await this.page.waitForSelector(this.cashier_discount_product_popup_discount_notes);;
    await this.page.fill(this.cashier_discount_product_popup_discount_notes,notes);
}

async validateDiscountProductPopupDetails(discount_product_data){
    await this.page.waitForSelector(this.cashier_discount_product_popup_title);
    await expect(this.page.locator(this.cashier_discount_product_popup_title)).toHaveText('Placeholder');
    await expect(this.page.locator(this.cashier_discount_product_popup_desc)).toHaveText('Placeholder');
    await expect(this.page.locator(this.cashier_discount_product_popup_img)).toBeVisible();
    await expect(this.page.locator(this.cashier_discount_product_popup_product_name)).toHaveText(discount_product_data.product_name)
    await expect(this.page.locator(this.cashier_discount_product_popup_discount_label)).toHaveText('Placeholder');
    await expect(this.page.locator(this.cashier_discount_product_popup_nominal_radio)).toBeVisible();
    await expect(this.page.locator(this.cashier_discount_product_popup_percentage_radio)).toBeVisible();
    await expect(this.page.locator(this.cashier_discount_product_popup_discount_value)).toBeVisible();
    await expect(this.page.locator(this.cashier_discount_product_popup_discount_notes)).toBeVisible();
    await expect(this.page.locator(this.cashier_discount_product_popup_save)).toBeVisible();
    await expect(this.page.locator(this.cashier_discount_product_popup_back)).toBeVisible();
}

async submitDiscountedProductWithValidData(discount_product_data){
    await this.validateDiscountProductPopupDetails(discount_product_data);
    await this.inputDiscountProduct(discount_product_data);
    await this.inputDiscountProductNotes(discount_product_data.notes);
    await expect(this.page.locator(this.cashier_discount_product_popup_save)).toBeEnabled();
    await this.page.locator(this.cashier_discount_product_popup_save).click();
}

async submitDiscountedProductWithInvalidData(discount_product_data, error){
    await this.validateDiscountProductPopupDetails(discount_product_data);
    await this.inputDiscountProduct(discount_product_data);
    await this.inputDiscountProductNotes(discount_product_data.notes);
    await expect(this.page.locator(this.cashier_discount_product_popup_save)).toBeDisabled();
    await expect(this.page.locator('error')).toHaveText(error);
}

async validateDiscountProductApplied(){
    // TODO
}

async chooseExistingRegularCustomerAndUseForOrderOnDesktopThatHavePoint(recipient_data, loyalty_point) {
    // funcion buat add customer dan mengambil pointnya buat transaksi di potong pake point
    // Click other info
    await this.goToOtherInfoPopupOnDesktop();

    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    // Search existing recipient
    await this.page.waitForSelector(this.cashier_add_recipient_search_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_search_field, recipient_data.name, {timeout:20000});
    // Select new recipient untuk mastiin ini listnya bener yang di search bener kluar sesuai atau engga
    await this.page.waitForSelector(`//span[contains(text(),"${recipient_data.name}")]`, {timeout:20000});
    await expect(this.page.locator(this.cashier_add_recipient_regular_recipient_list+">> nth=0")).toHaveText(recipient_data.name);
//get loyalty point dari hasil user yang udah di search

    var loyalty_point_list_customer_popup_value = await this.page.textContent(this.loyalty_point_list_customer_popup, {timeout:20000});
    loyalty_point.list_popup_loyalty_point = parseInt(loyalty_point_list_customer_popup_value.replace(/\D/g, ""));
    console.log("Loyalty point customer in POS= " + loyalty_point.list_popup_loyalty_point);
    console.log("1"),
    // di bawah ini buat klik user milih dari list yang keluar dr search
    await this.page.click(this.cashier_add_recipient_regular_recipient_list+">> nth=0");
// cek loyaltu point muncul atayu engga di informasi gtambahan popup dan bandingkan nilainya
    await expect(this.page.locator(this.loyalty_point_list_informasi_tambahan_popup)).toHaveText(loyalty_point_list_customer_popup_value);
  // Click save button from other info popup
    await this.page.click(this.cashier_other_info_recipient_save_button);
    await this.page.waitForTimeout(2000);

}

async selectToglePaymentUsingallLoyaltyPoint(loyalty_point){
    // klik togel penggunaan loyalty point
    await this.page.click(this.togle_loyalty_point);
    // function buat aktifin apply loyalty point , tapi function ini khusus di gunakan untuk yang make semua point, karena perhitungannya total yang di bayarkan 0
    var loyalty_point_detail_order_value = await this.page.textContent(this.loyalty_point_detail_order_value);//.replace(/\D/g, "");
    var loyalty_point_checkout = parseInt(loyalty_point_detail_order_value.replace(/\D/g, ""));
    console.log(loyalty_point_checkout);
    //console.log(loyalty_point.list_popup_loyalty_point);
    loyalty_point.list_popup_loyalty_point = parseInt(loyalty_point_checkout);
    await expect(this.page.locator(this.cashier_preview_order_amount_value)).toHaveText("Rp 0");
}

async totalBelanjaPopupValidationUsingAllPoint(total_belanja_using_all_point, loyalty_point_use_total_belanja){
    //ambil harga di checkout 
    var total_belanja_amount_checkout =  await this.page.textContent(this.cashier_preview_order_amount_detail_button);
    
    await this.page.click(this.cashier_preview_order_amount_detail_button);
    await this.page.waitForTimeout(1000);
    var total_belanja_amount =  await this.page.textContent(this.total_pembelian_amount_total_belanja_popup);
    var point_yang_ditukarkan = await this.page.textContent(this.point_yang_ditukarkan_total_belanja_popup);
    var total_belanja = await this.page.textContent(this.cashier_preview_order_amount_value);
    
    total_belanja_using_all_point.total_harga == parseInt(total_belanja);
    //compare harga di checkput dengan di popup
    total_belanja_amount_checkout = total_belanja;

    var total_belanja_amount_int = parseInt(total_belanja_amount.replace(/\D/g, ""));
    var point_yang_ditukarkan_int = parseInt(point_yang_ditukarkan.replace(/\D/g, ""));
    var total_belanja_int = parseInt(total_belanja.replace(/\D/g, ""));

    loyalty_point_use_total_belanja.total_loyalty_point_use_total_belanja == parseInt(point_yang_ditukarkan_int);

    // cek potongan vs total belanja, karena pake semua harusnya sama 
    total_belanja_amount_int = point_yang_ditukarkan_int;

    var total_cost = total_belanja_amount_int-point_yang_ditukarkan_int;

    total_cost = total_belanja_int;

    console.log(total_cost)
    console.log(total_belanja_amount_int);
    console.log(point_yang_ditukarkan_int);
    console.log(total_belanja_int);

    await this.page.click(this.cashier_preview_price_detail_close_button);

}

async validatePopupBayar(total_belanja_using_all_point){

    var payment_price =  await this.page.textContent(this.cashier_payment_popup_total_price);
    var payment_price_int = parseInt(payment_price.replace(/\D/g, ""));

    // duit yang di popup total belanja sama popup bayar harus sama
    payment_price_int = payment_price_int;

    console.log(payment_price_int);
    console.log(total_belanja_using_all_point.total_harga);

    //klik bayar pake uang pas
    await this.page.click(this.cashier_payment_popup_exact_amount_button);

    // validasi nilai yang ke input sama kaya total yang harus di bayar
    var uang_diterima =  await this.page.textContent(this.cashier_payment_popup_total_amount_receive);
    var uang_diterima_int = parseInt(uang_diterima.replace(/\D/g, ""));

    total_belanja_using_all_point.total_harga = uang_diterima_int;

    // klik sudah lunas
    await this.page.click(this.cashier_payment_popup_submit_payment_button);
}

async CheckPointUseInSucessPopUp(loyalty_point_use_total_belanja){
    var point_use =  await this.page.textContent(this.point_yang_digunakan_sucess_transaction_popup);
    var point_use_int = parseInt(point_use.replace(/\D/g, ""));

    loyalty_point_use_total_belanja.total_loyalty_point_use_total_belanja = point_use_int; 

    await this.page.click(this.cashier_transaction_sucess_create_new_order_button);

    await this.page.click(this.order_menu);
}

async goToKasirMenu() {
    await this.page.click(this.kasir_menu, {timeout:20000});

}
async checkPointAfterTransaction(recipient_data, loyalty_point, loyalty_point_use_total_belanja) {
    console.log("boom"); 

    console.log(recipient_data.name);
    console.log(loyalty_point.list_popup_loyalty_point);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.desktop_cashier_product_list_product, {timeout:20000});
    await this.page.waitForTimeout(1000);
    // funcion buat add customer dan mengambil pointnya buat transaksi di potong pake point
    // Click other info
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    // Search existing recipient
    await this.page.waitForSelector(this.cashier_add_recipient_search_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_search_field, recipient_data.name);
    // Select new recipient untuk mastiin ini listnya bener yang di search bener kluar sesuai atau engga
    await this.page.waitForSelector(`//span[contains(text(),"${recipient_data.name}")]`, {timeout:20000});
    await expect(this.page.locator(this.cashier_add_recipient_regular_recipient_list+">> nth=0")).toHaveText(recipient_data.name);
    
    //kalkulasi perhitungan point yang udah di pake
    var after_loyalty_point_list_customer_popup_value = await this.page.textContent(this.loyalty_point_list_customer_popup);
    var after_loyalty_point_list_customer_popup_value_int = parseInt(after_loyalty_point_list_customer_popup_value.replace(/\D/g, ""));

    var final_point = loyalty_point.list_popup_loyalty_point - loyalty_point_use_total_belanja.total_loyalty_point_use_total_belanja;
    console.log(final_point);
    console.log(loyalty_point.list_popup_loyalty_point);
    console.log(loyalty_point_use_total_belanja.total_loyalty_point_use_total_belanja);

    final_point = after_loyalty_point_list_customer_popup_value_int;

    console.log("-----------");
    console.log(loyalty_point.list_popup_loyalty_point);
    console.log("dikurang");
    console.log(loyalty_point_use_total_belanja.total_loyalty_point_use_total_belanja);
    console.log("samadengan");
    console.log(after_loyalty_point_list_customer_popup_value_int);
    console.log(final_point);
}

async getpoinValidateSucessPopup(loyalty_point){
    await this.page.waitForTimeout(3000);
    var Value_Poin_Yang_Didapatkan_sucess_Popup = await this.page.textContent(this.Poin_Yang_Didapatkan_sucess_Popup);
    var Value_Poin_Yang_Didapatkan_sucess_Popup_int = parseInt(Value_Poin_Yang_Didapatkan_sucess_Popup.replace(/\D/g, ""));

    loyalty_point.get_loyalty_point_value = parseInt(Value_Poin_Yang_Didapatkan_sucess_Popup.replace(/\D/g, ""));

    console.log("Customer mendapatkan point = " + Value_Poin_Yang_Didapatkan_sucess_Popup_int);
}

async checkgetPoinInRecipientList (loyalty_point, buyer_name_detail){
     // funcion buat add customer dan mengambil pointnya buat transaksi di potong pake point
    // Click other info
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    // Search existing recipient
    await this.page.waitForSelector(this.cashier_add_recipient_search_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_search_field, buyer_name_detail.recipient_name_detail);
    // Select new recipient untuk mastiin ini listnya bener yang di search bener kluar sesuai atau engga
    await this.page.waitForSelector(`//span[contains(text(),"${buyer_name_detail.recipient_name_detail}")]`, {timeout:20000});
    await expect(this.page.locator(this.cashier_add_recipient_regular_recipient_list+">> nth=0")).toHaveText(buyer_name_detail.recipient_name_detail);
    
    // validate point 
    var loyalty_point_list_customer_popup_value = await this.page.textContent(this.loyalty_point_list_customer_popup);
    var loyalty_point_list_customer_popup_value_int = parseInt(loyalty_point_list_customer_popup_value.replace(/\D/g, ""));

    loyalty_point_list_customer_popup_value_int == loyalty_point.get_loyalty_point_value;

    console.log(loyalty_point.get_loyalty_point_value);
    console.log(buyer_name_detail.recipient_name_detail);
}

async validatePointInPilihPelanggan(loyalty_point, recipient_data ){
    await this.page.waitForTimeout(1000);
    await this.page.click(this.desktop_cashier_product_list_product, {timeout:20000});
    await this.page.waitForTimeout(1000);
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000});
    // Click change recipient button
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    // Search existing recipient
    await this.page.waitForSelector(this.cashier_add_recipient_search_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_search_field, recipient_data.name);
    // Select new recipient untuk mastiin ini listnya bener yang di search bener kluar sesuai atau engga
    await this.page.waitForSelector(`//span[contains(text(),"${recipient_data.name}")]`, {timeout:20000});
    await expect(this.page.locator(this.cashier_add_recipient_regular_recipient_list+">> nth=0")).toHaveText(recipient_data.name);
    
    var loyalty_point_list_customer_popup_value = await this.page.textContent(this.loyalty_point_list_customer_popup);
    var loyalty_point_list_customer_popup_value_int = parseInt(loyalty_point_list_customer_popup_value.replace(/\D/g, ""));

    // harusnya sama karena transaksi dengan total transaksi yang ga eligible
    loyalty_point_list_customer_popup_value_int == loyalty_point.list_popup_loyalty_point
    console.log(loyalty_point_list_customer_popup_value_int);
    console.log(loyalty_point.list_popup_loyalty_point);
}

async clickSimpanDraftButton (){
    await this.page.waitForTimeout(3000);
    await this.page.click(this.cashier_product_list_save_button, {timeout:20000});
    //await this.page.getByRole('button', { name: 'Simpan' }).click();
}

async inputDraftPopup (draft_Name, draft_Note, get_Value_Product_Popup_Draft, get_Value_Barang_Popup_Draft, get_Value_Total_Price_Order_Popup_Draft){

    var Value_Product_Popup_Draft = await this.page.textContent(this.totalProductOrderPopupDraft);
    get_Value_Product_Popup_Draft.get_Value_Product_Popup_Draft_value = Value_Product_Popup_Draft;
    console.log("----------total prodak ------------", Value_Product_Popup_Draft);

    var Value_Barang_Popup_Draft = await this.page.textContent(this.totalBarangOrderPopupDraft);
    get_Value_Barang_Popup_Draft.get_Value_Barang_Popup_Draft_value = Value_Barang_Popup_Draft;
    console.log("----------total barang ------------", Value_Barang_Popup_Draft);

    var Value_Total_Price_Order_Popup_Draft = await this.page.textContent(this.totalPriceOrderPopupDraft);
    var Value_Total_Price_Order_Popup_Draft_int = parseInt(Value_Total_Price_Order_Popup_Draft.replace(/\D/g, ""));
    get_Value_Total_Price_Order_Popup_Draft.get_Value_Total_Price_Order_Popup_Draft_value = Value_Total_Price_Order_Popup_Draft_int ;
    console.log("---------- total harga ------------",Value_Total_Price_Order_Popup_Draft_int);

    await this.page.fill(this.namaOrderPopUpDraft, draft_Name);
    await this.page.fill(this.catatanOrderPopupDraft, draft_Note );
    console.log("-----------------<>---------------")
    await this.page.waitForTimeout(1000);
    await this.page.click(this.cashier_draft_popup_save_button, {timeout:20000});
}

async goToDraftListkKasirMenu (){
    await this.page.click(this.draftOrderKasirMenu, {timeout:20000});
}

async gotoCasierurl (){
    await this.page.goto('https://pos.staging.melaka.io/cashier');
    await this.page.waitForTimeout(3000);
}

async goToMenuKasir (){
    await this.page.waitForTimeout(2000);
    await this.page.click(this.menuKasir, {timeout:20000});
}

async tutupKasir (){
    await this.page.waitForTimeout(1000);
    await this.page.click(this.tutupKasirButton, {timeout:20000});
    await this.page.fill(this.totalUangDiKasir, '123' );
    await this.page.fill(this.keteranganTutupKasir, 'tutup aja' );
    await this.page.click(this.tombolConfirmTutupKasir, {timeout:20000});
    await this.page.click(this.buatorderbaru_TutupKasirPopup, {timeout:20000});
}

async validateMenuDraftDisable (){

  const button = await this.page.$(this.draftOrderKasirMenu);
  // Get the   class attribute of the button
  const classAttribute = await button.getAttribute('class');
  // Check if the button has the 'cursor-not-allowed' class
  const isCursorNotAllowed = classAttribute.includes('group block w-full cursor-pointer overflow-hidden rounded-r-xl pointer-events-none cursor-not-allowed');

  console.log(isCursorNotAllowed);
  console.log(classAttribute);

  // Output the result
  if (isCursorNotAllowed) {
    console.log('tombol kedisable');
  } else {
    throw new Error('The button can be clicked. Test failed.');
  }


}

async addDiscountNominalProduct1 (Discount, Catatan_discount, totalPriceafterDiscountProduct1, Price_Detail_Order1){
    //klik atur diskon di list prodak yang pertama di detail order
    await this.page.click(this.addDiscountProduct+">> nth=0", {timeout:20000} );
    // pilih pake nominal
    await this.page.click(this.radioButtonDiskonNominal, {timeout:20000} );
    // masukin nominal diskon
    await this.page.fill(this.aturDiskonField, Discount.nominal );
    // masukin catatan 
    await this.page.fill(this.catatanAturDiskonProdak, Catatan_discount );
    // klik simpan
    await this.page.click(this.SimpanDiskonProdakButton, {timeout:20000} );

    // itung total harga setelah di kurangin diskon
    var totalProductPriceAfterDiscount1 = await this.page.textContent(this.cashier_preview_product_price+">> nth=0");
    var totalProductPriceAfterDiscount1_int = parseInt(totalProductPriceAfterDiscount1.replace(/\D/g, ""));

    var initialProductPrice = await this.page.textContent(this.harga_coret_discount_perproduct+">> nth=0");
    var initialProductPrice_int = parseInt(initialProductPrice.replace(/\D/g, ""));

    totalProductPriceAfterDiscount1_int === initialProductPrice_int - Discount.nominal ;

    totalPriceafterDiscountProduct1.totalPriceafterDiscountProduct1_value = totalProductPriceAfterDiscount1_int;

    console.log("harga prodak 1 abis kena diskon : ");
    console.log(totalProductPriceAfterDiscount1_int);
    console.log("samadengan harga 1 sebelum diskon");
    console.log(initialProductPrice_int);
    console.log("dikurangin diskon nominal 1");
    console.log(Discount.nominal);

    Price_Detail_Order1.Harga_Coret1 = initialProductPrice_int;
    Price_Detail_Order1.Harga_Final1 = totalProductPriceAfterDiscount1_int;

}

async addDiscountPercentProduct2 (Discount, Catatan_discount, totalPriceafterDiscountProduct2, Price_Detail_Order2){
    //klik atur diskon di list prodak yang pertama di detail order
    await this.page.click(this.addDiscountProduct+">> nth=1", {timeout:20000} );
    // pilih pake nominal
    await this.page.click(this.radioButtonDiskonPercentage, {timeout:20000} );
    // masukin nominal diskon
    await this.page.fill(this.aturDiskonField, Discount.percentage );
    // masukin catatan 
    await this.page.fill(this.catatanAturDiskonProdak, Catatan_discount );
    // klik simpan
    await this.page.click(this.SimpanDiskonProdakButton, {timeout:20000} );

    // itung total harga setelah di kurangin diskon
    var totalProductPriceAfterDiscount2 = await this.page.textContent(this.cashier_preview_product_price+">> nth=1");
    var totalProductPriceAfterDiscount2_int = parseInt(totalProductPriceAfterDiscount2.replace(/\D/g, ""));
 
    var initialProductPrice2 = await this.page.textContent(this.harga_coret_discount_perproduct+">> nth=2");
    var initialProductPrice2_int = parseInt(initialProductPrice2.replace(/\D/g, ""));

    // persentase ke nominal
    var percentageDiscountAmount = (Discount.percentage / 100) * initialProductPrice2_int;
    console.log("------------------------------------");
    console.log("diskon per prodak 2 persen :  ");
    console.log(Discount.percentage);
    console.log("perhitungan diskon persen ke nominal setelah di kali harga prodak 2");
    console.log(percentageDiscountAmount);

    expect(totalProductPriceAfterDiscount2_int).toEqual(initialProductPrice2_int - percentageDiscountAmount);  

    totalPriceafterDiscountProduct2.totalPriceafterDiscountProduct2_value = totalProductPriceAfterDiscount2_int;

    console.log("harga prodak 2 abis kena diskon : ");
    console.log(totalProductPriceAfterDiscount2_int);
    console.log("samadengan harga basenya 2 : ");
    console.log(initialProductPrice2_int);
    console.log("dikurangin diskon persen 2 yang udah di konvert ke nominal:");
    console.log(percentageDiscountAmount);

    Price_Detail_Order2.Harga_Coret2 = initialProductPrice2_int;
    Price_Detail_Order2.Harga_Final2 = totalProductPriceAfterDiscount2_int;
}

async validateTotalProceDiscountPerProductallcombination (totalPriceafterDiscountProduct1, totalPriceafterDiscountProduct2, TotalPriceAfterDiscount)
{
    await this.page.waitForTimeout(2000);
    
    TotalPriceAfterDiscount.valueTotalPriceAfterDiscount = totalPriceafterDiscountProduct1.totalPriceafterDiscountProduct1_value + totalPriceafterDiscountProduct2.totalPriceafterDiscountProduct2_value;

    console.log("total harga abis di diskon prodak : ");
    console.log(TotalPriceAfterDiscount.valueTotalPriceAfterDiscount);
    console.log("samadengan prodak1");
    console.log(totalPriceafterDiscountProduct1.totalPriceafterDiscountProduct1_value);
    console.log("ditambah prodak 2");
    console.log(totalPriceafterDiscountProduct2.totalPriceafterDiscountProduct2_value);
}

async validateTotalProceDiscountPerProductcombination (totalPriceafterDiscountProduct1, totalPriceafterDiscountProduct2, TotalPriceAfterDiscount)
{
    await this.page.waitForTimeout(2000);
    var totalPrice = await this.page.textContent(this.cashier_preview_order_amount_value);
    var totalPrice_int = parseInt(totalPrice.replace(/\D/g, ""));

    
    await expect(totalPrice_int).toEqual(totalPriceafterDiscountProduct1.totalPriceafterDiscountProduct1_value + totalPriceafterDiscountProduct2.totalPriceafterDiscountProduct2_value);

    TotalPriceAfterDiscount.valueTotalPriceAfterDiscount = totalPriceafterDiscountProduct1.totalPriceafterDiscountProduct1_value + totalPriceafterDiscountProduct2.totalPriceafterDiscountProduct2_value;

    console.log("total harga abis di diskon prodak : ");
    console.log(totalPrice_int);
    console.log("samadengan prodak1");
    console.log(totalPriceafterDiscountProduct1.totalPriceafterDiscountProduct1_value);
    console.log("ditambah prodak 2");
    console.log(totalPriceafterDiscountProduct2.totalPriceafterDiscountProduct2_value);
}

async validateDataDraftInformasiTambahan (recipient_data, loyalty_point){
    await this.page.click(this.cashier_preview_additional_info_button, {timeout:20000} );
    await this.page.waitForTimeout(1000);
    await expect(this.page.locator(this.cashier_other_info_recipient_name_regular)).toHaveText(recipient_data.name);

    var point = await this.page.textContent(this.loyalty_point_list_informasi_tambahan_popup);
    var point_int = parseInt(point.replace(/\D/g, ""));
    point_int == loyalty_point.list_popup_loyalty_point;

    console.log(recipient_data.name);
    console.log(point_int);
    console.log(loyalty_point.list_popup_loyalty_point);

    //keluar dari popup informasi tambahan
    await this.page.click(this.close_informasi_tambahan_popup, {timeout:20000} );
}
async getDataDetailOrderUsingDiscountProduct1(dataDetailOrder){
    //nama prodak
    var Value_ProductName = await this.page.textContent(this.cashier_preview_product_name);
    dataDetailOrder.ProductName = Value_ProductName;

    // harga coret prodak
    var Value_hargaCoret = await this.page.textContent(this.harga_coret_discount_perproduct);
    dataDetailOrder.hargaCoret = Value_hargaCoret;

    // harga abis kena diskon
    var Value_hargaPerprodakSesudahDiskon = await this.page.textContent(this.harga_perprodak_after_diskon_perprodak);
    dataDetailOrder.hargaPerprodakSesudahDiskon = Value_hargaPerprodakSesudahDiskon;

    // total harga setelah di diskon
    var Value_hargaTotalPerprodakSesudahDiskon = await this.page.textContent(this.cashier_preview_product_price);
    dataDetailOrder.hargaTotalPerprodakSesudahDiskon = Value_hargaTotalPerprodakSesudahDiskon;

}
async validateDataDraftDetailOrder(dataDetailOrder, product_variant_1){
     //nama prodak
     var Value_ProductName = await this.page.textContent(this.cashier_preview_product_name);
     expect(Value_ProductName).toEqual(dataDetailOrder.ProductName);  
     console.log("---------- nama prodak input ------------", dataDetailOrder.ProductName);
     console.log("---------- nama prodak ------------", Value_ProductName);

     // harga coret prodak
     var Value_hargaCoret = await this.page.textContent(this.harga_coret_discount_perproduct);
     expect(Value_hargaCoret).toEqual(dataDetailOrder.hargaCoret);  
     console.log("---------- harga coret input ------------", dataDetailOrder.hargaCoret);
     console.log("---------- harga coret ------------", Value_hargaCoret);
 
     // harga abis kena diskon
     var Value_hargaPerprodakSesudahDiskon = await this.page.textContent(this.harga_perprodak_after_diskon_perprodak);
     expect(Value_hargaPerprodakSesudahDiskon).toEqual(dataDetailOrder.hargaPerprodakSesudahDiskon);  
     console.log("---------- harga abis diskon input ------------", dataDetailOrder.hargaPerprodakSesudahDiskon);
     console.log("---------- harga abis diskon------------", Value_hargaPerprodakSesudahDiskon);

     // total harga setelah di diskon
     var Value_hargaTotalPerprodakSesudahDiskon = await this.page.textContent(this.cashier_preview_product_price);
    expect(Value_hargaTotalPerprodakSesudahDiskon).toEqual(dataDetailOrder.hargaTotalPerprodakSesudahDiskon);  
     console.log("---------- harga total abis diskon input ------------", dataDetailOrder.hargaTotalPerprodakSesudahDiskon);
     console.log("---------- harga total abis diskon------------", Value_hargaTotalPerprodakSesudahDiskon);
 

     //bandingin qtt yang udah di ambil
     var qty_product_detail_order1 = await this.page.textContent(this.qty_product_detail_order);
    expect(qty_product_detail_order1).toEqual(product_variant_1.quantity);  
     console.log("---------- qqt------------", qty_product_detail_order1);
     console.log("---------- qqt input ------------", product_variant_1.quantity);
}

async validateDataDraftDiscountOnTheFlyDetailOrder(discount_data){
    this.page.click(this.cashier_preview_promo_discount_button, {timeout:20000})

    var value_diskon_onthefly = await this.page.textContent(this.value_diskon_onthefly);
    var value_diskon_onthefly_int = parseInt(value_diskon_onthefly.replace(/\D/g, ""));

    value_diskon_onthefly_int == discount_data.value ;

    await this.page.click(this.button_close_popup_onthefly, {timeout:20000} );
    await this.page.waitForTimeout(1000);
}

async searchProductPos (Product){
    await this.page.click(this.cashier_product_list_search_field, {timeout:20000} );
    await this.page.fill(this.cashier_product_list_search_field, Product.name );
    await this.page.waitForTimeout(2000);
}

async getTotalBasePrice(base_price){
    
    var base_price_1 = await this.page.textContent(this.harga_perprodak_after_diskon_perprodak+">> nth=0");
    var base_price_2 = await this.page.textContent(this.harga_perprodak_after_diskon_perprodak+">> nth=1");

    var base_price_1_int = parseInt(base_price_1.replace(/\D/g, ""));
    var base_price_2_int = parseInt(base_price_2.replace(/\D/g, ""));

    var total_base_price_int = base_price_1_int + base_price_2_int;

    base_price.base_price_value  = total_base_price_int ;
    console.log('----------------------------------------');
    console.log(' total harga sebelum diskon : ');
    console.log(base_price.base_price_value);
    console.log('sama dengan  total harga sebelum diskon prodak 1 : ');
    console.log(base_price_1_int);
    console.log(' di tambah total harga sebelum diskon prodak 2 : ');
    console.log(base_price_2_int);
    console.log('----------------------------------------');

}

async inputDiscountAndValidateTotalPaymentWithAllDiscountApply(discount_data, payment_data, base_price, TotalPriceAfterDiscount, dataDiscount, roundedPriceValue) {
    // perlu di ubah pas ganti model perhitungan diskon
    // Get total payment before discount
    // await expect(totalPrice_int).toEqual(totalPriceafterDiscountProduct2);
    var get_total_payment_before_discount_str = await this.page.textContent(this.cashier_preview_order_amount_value);
    var get_total_payment_before_discount_int = get_total_payment_before_discount_str.replace(/\D/g, "");

    switch (discount_data.type) {
        case 'Percentage':
            // Input discount percentage value
            await this.page.fill(this.cashier_preview_percentage_discount_field, discount_data.value);
            // harus isi komen
            await this.page.fill(this.note_discount_onthefly_popup, 'tes diskon 1');

            // base procenya ini yang salah harusnya ngambil dari yang udah di kurang auto apply
             // Click save discount button
            this.page.click(this.cashier_preview_save_discount_button, {timeout:20000})
            await this.page.waitForTimeout(1000);

            // masukin perhitungan pengurangan
            //auto apply 1
            var value_discountautoapply_1 = await this.page.textContent(this.discount_value_auto_apply_on_popup_promosi_diskon+">> nth=0");
            var value_discountautoapply_1_int = parseInt(value_discountautoapply_1.replace(/\D/g, ""));
            console.log('---xx-----diskon auto apply 1------xx-----');
            console.log(value_discountautoapply_1_int);

            //auto appy 2
            var value_discountautoapply_2 = await this.page.textContent(this.discount_value_auto_apply_on_popup_promosi_diskon+">> nth=1");
            var value_discountautoapply_2_int = parseInt(value_discountautoapply_2.replace(/\D/g, ""));
            console.log('-----xx------diskon auto apply 2-----xx-----');
            console.log(value_discountautoapply_2_int);

            console.log('-----xx------harga total setelah kena diskon per prodak-----xx-----');
            console.log(TotalPriceAfterDiscount);

            // itung diskon onthefly
            // TotalPriceAfterDiscount.valueTotalPriceAfterDiscount = total proce prodak yang udah di kurangin harga diskon perprodak
            var get_discount_pice_int = (discount_data.value / 100 *(TotalPriceAfterDiscount.valueTotalPriceAfterDiscount-value_discountautoapply_1_int-value_discountautoapply_2_int))
            discount_data.discount_price = get_discount_pice_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            console.log('---------------diskon udah di kali---------------');
            console.log(get_discount_pice_int)
            console.log(discount_data.discount_price);
            console.log('------------^^^^^^^^^^^^^^^^^^^^^^^^^--------------');
            break;
        case 'Fixed Amount':
            // Input discount fixed amount value
            // pasti salah kalo itungannya total value,
            await this.page.fill(this.cashier_preview_fixed_amount_discount_field, discount_data.value);
             // Click save discount button
            this.page.click(this.cashier_preview_save_discount_button, {timeout:20000})
            await this.page.waitForTimeout(1000);
            break;
    }
   
    // ------------- create validate diskon auto apply-------------
    // liat detail promo yang pertama 
    this.page.click(this.lihat_detail_promo_autoapply+">> nth=0", {timeout:20000})
    //ambil persentase perhitungannya
    //-klik detail promo buat tau berapa persen
    var discount_value_autoapply1 = await this.page.textContent(this.detail_promo_autoapply+">> nth=0");
    // Ekspresi reguler untuk mencocokkan persentase
    const regex = /(\d+)%/; 
    // Mencocokkan ekspresi reguler dengan teks
    const match = discount_value_autoapply1.match(regex);
    // Mengambil hasil cocok pertama
    const percentage = match ? match[0] : null; 
    // bikio jadi integer
    var autoapply_percentage_1 = parseInt(percentage.replace(/\D/g, ""));
    console.log(discount_value_autoapply1)
    console.log("-------------% auto apply 1------------", percentage);
    console.log("-------------% auto apply 1------------", autoapply_percentage_1);
    // hitung bener ga dia ambil dari harga barang yang udah di kurangin diskon per prodak
    //-itung dari persentase autoaplly 1
    var valueDiscountautoapply1 = (autoapply_percentage_1/ 100 *(TotalPriceAfterDiscount.valueTotalPriceAfterDiscount));
    // ambil value dari onthefly 1
    var value_discountautoapply_1 = await this.page.textContent(this.discount_value_auto_apply_on_popup_promosi_diskon+">> nth=0");
    var value_discountautoapply_1_int = parseInt(value_discountautoapply_1.replace(/\D/g, ""));
    //validasi perhitungan sama yang di tampilkan

    await expect(valueDiscountautoapply1).toEqual(value_discountautoapply_1_int);
    console.log("---------- nominal auto apply 1------------", valueDiscountautoapply1);
    console.log("--------- nominal auto apply 1------------", value_discountautoapply_1_int); 

    //----------- ambil value autoapply ke 2--------------
    // liat detail promo yang pertama 
    this.page.click(this.lihat_detail_promo_autoapply+">> nth=0", {timeout:20000})
    //ambil persentase perhitungannya
    //-klik detail promo buat tau berapa persen
    var discount_value_autoapply2 = await this.page.textContent(this.detail_promo_autoapply);
    // Ekspresi reguler untuk mencocokkan persentase
    const regex2 = /(\d+)%/; 
    // Mencocokkan ekspresi reguler dengan teks
    const match2 = discount_value_autoapply2.match(regex2);
    // Mengambil hasil cocok pertama
    const percentage2 = match2 ? match2[0] : null; 
    // bikio jadi integer
    var autoapply_percentage_2 = parseInt(percentage2.replace(/\D/g, ""));
    console.log(discount_value_autoapply2)
    console.log("-------------%%%%%------------", percentage2);
    console.log("-------------%%%%%------------", autoapply_percentage_2);
     // hitung bener ga dia ambil dari harga barang yang udah di kurangin diskon per prodak
    //-itung dari persentase autoaplly 1
    var valueDiscountautoapply2 = (autoapply_percentage_2/ 100 *(TotalPriceAfterDiscount.valueTotalPriceAfterDiscount));
    // ambil value dari onthefly 1
    var value_discountautoapply_2 = await this.page.textContent(this.discount_value_auto_apply_on_popup_promosi_diskon+">> nth=1");
    var value_discountautoapply_2_int = parseInt(value_discountautoapply_2.replace(/\D/g, ""));
    //validasi perhitungan sama yang di tampilkan
    await expect(valueDiscountautoapply2).toEqual(value_discountautoapply_2_int);
    console.log("----------auto apply 2------------", valueDiscountautoapply2);
    console.log("---------auto apply  2------------", value_discountautoapply_2_int); 

    //validasi diskon value onthefly
    var value_diskon_onthefly = await this.page.textContent(this.value_diskon_onthefly);
    var value_diskon_onthefly = parseInt(value_diskon_onthefly.replace(/\D/g, ""));
    var discount_data_value_int = parseInt(discount_data.value.replace(/\D/g, ""));

    await expect(value_diskon_onthefly).toEqual(discount_data_value_int);
    console.log("----------value_diskon_onthefly xx------------", discount_data_value_int);
    console.log("----------value_diskon_onthefly------------", value_diskon_onthefly);

    // Click back from promotion and discount applied popup
    this.page.click(this.cashier_preview_discount_popup_close, {timeout:20000})
    // Open price detail popup
    this.page.click(this.cashier_preview_order_amount_detail_button, {timeout:20000})
    // Validate total payment after discount
    var total_Pembelian = await this.page.textContent(this.total_pembelian_amount_total_belanja_popup);
    var total_Pembelian_int = parseInt(total_Pembelian.replace(/\D/g, ""));

    var discount1 = await this.page.textContent(this.list_dicount_value+">> nth=0");
    var discount1_int = parseInt(discount1.replace(/\D/g, ""));

    var discount2 = await this.page.textContent(this.list_dicount_value+">> nth=1");
    var discount2_int = parseInt(discount2.replace(/\D/g, ""));

    var discount3 = await this.page.textContent(this.list_dicount_value+">> nth=2");
    var discount3_int = parseInt(discount3.replace(/\D/g, ""));
    await expect(get_discount_pice_int).toEqual(discount3_int);

    var cashier_preview_order_amount_value = await this.page.textContent(this.cashier_preview_order_amount_value+">> nth=1");
    var cashier_preview_order_amount_value_int = parseInt(cashier_preview_order_amount_value.replace(/\D/g, ""));

    //hitung pembulatan
    var totalprice = total_Pembelian_int - discount1_int - discount2_int - discount3_int ;

    var roundedPrice = cashier_preview_order_amount_value_int - totalprice;

    var totalpriceFinal = total_Pembelian_int - discount1_int - discount2_int - discount3_int + roundedPrice;

    expect(cashier_preview_order_amount_value_int).toEqual(totalpriceFinal);  

    //validate round dengan perhitungan
    var rounding_up_value = await this.page.textContent(this.rounding_up_value);
    var rounding_up_value_int = parseInt(rounding_up_value.replace(/\D/g, ""));
    console.log("---------- pembulatan 1 ------------", rounding_up_value_int);
    console.log("---------- pembulatan 1 ------------", roundedPrice);
    expect(rounding_up_value_int).toEqual(roundedPrice);  

    roundedPriceValue.value = roundedPrice;
    roundedPriceValue.totalPriceincludeRoundValue = cashier_preview_order_amount_value_int;

    //calculate all price
    // get amount onthefly
    var grand_total = total_Pembelian_int - discount1_int - discount2_int - get_discount_pice_int;
    console.log("---------- Grand total pembelian------------", grand_total);
    console.log("----------total pembelian------------", total_Pembelian_int);
    console.log("----------diskon 1------------", discount1_int);
    console.log("----------diskon 2------------", discount2_int);
    console.log("----------diskon on the fly------------", discount3_int);
    console.log("----------Pembulatan------------", roundedPrice);
    console.log("----------total price------------", totalpriceFinal);
    console.log("----------total kasir preview------------", cashier_preview_order_amount_value_int);

    expect(total_Pembelian_int).toEqual(TotalPriceAfterDiscount.valueTotalPriceAfterDiscount);
    expect(discount1_int).toEqual(value_discountautoapply_1_int);
    expect(discount2_int).toEqual(value_discountautoapply_2_int);
    expect(get_discount_pice_int).toEqual(discount3_int);
    expect(cashier_preview_order_amount_value_int).toEqual(totalpriceFinal);

    //hitung persentase diskon inthefly benerga base on base price before diskon prodak
    // Save total price after discount
    payment_data.total_payment = await this.page.textContent(this.cashier_preview_order_amount_value);
    // Click close price detail button
    this.page.click(this.cashier_preview_price_detail_close_button, {timeout:20000})
    await this.page.waitForTimeout(3000);

    //ambil data total diskon
    dataDiscount.value_total_discount = discount1_int + discount2_int + discount3_int;
    console.log("----------total diskon setelah ditambah------------", dataDiscount.value_total_discount);
}

async chooseProduct (dataProduct){
    await this.page.waitForTimeout(1000);

    var productName = await this.page.textContent(this.cashier_product_list_product_name);
    dataProduct.productNameValue = productName;

    var productPrice = await this.page.textContent(this.cashier_product_list_product_price);
    dataProduct.productPriceValue = productPrice;
    
    await this.page.click(this.choose_product, {timeout:20000} );
}

async validateTotalBelanja(Price_Detail_Order1, Price_Detail_Order2, discount_data){
    await this.page.waitForTimeout(1000);
    this.page.click(this.cashier_preview_order_amount_value, {timeout:20000})

    var total_pembelian_amount_total_belanja_popup = await this.page.textContent(this.total_pembelian_amount_total_belanja_popup);
    var total_pembelian_amount_total_belanja_popup_int = parseInt(total_pembelian_amount_total_belanja_popup.replace(/\D/g, ""));
    
    expect(total_pembelian_amount_total_belanja_popup_int).toEqual(Price_Detail_Order1.Harga_Final1 + Price_Detail_Order2.Harga_Final2);  

    var cashier_preview_order_amount_value = await this.page.textContent(this.cashier_preview_order_amount_value);
     
    console.log("----------total harga setelah diskon 1------------", Price_Detail_Order1.Harga_Final1);
    console.log("----------total harga setelah diskon 2------------", Price_Detail_Order2.Harga_Final2);
    console.log("----------total harga sebelum potong diskon onthefly ------------", total_pembelian_amount_total_belanja_popup_int);
    console.log("----------final price ------------", cashier_preview_order_amount_value_int);

    this.page.click(this.cashier_preview_price_detail_close_button, {timeout:20000})
    await this.page.waitForTimeout(3000);
}

async getDataDraft (draftdata,product_variant_1){
    draftdata.Product
    product_variant_1.quantity
}

async searchBundlingProductInPos(name_bundle_create){
    await this.page.click(this.cashier_product_list_search_field, {timeout:20000} );
    await this.page.fill(this.cashier_product_list_search_field, name_bundle_create.names );
    await this.page.waitForTimeout(3000);

    var cashier_product_list_product_name_value = await this.page.textContent(this.cashier_product_list_product_name);
    const parts = cashier_product_list_product_name_value.split("-");
    cashier_product_list_product_name_value = parts[0].trim();

    await expect(name_bundle_create.names).toEqual(cashier_product_list_product_name_value);
}


async searchBundlingProductInPosDelete(name_bundle_create){
    await this.page.click(this.cashier_product_list_search_field, {timeout:20000} );
    await this.page.fill(this.cashier_product_list_search_field, name_bundle_create.names );
    await this.page.waitForTimeout(3000);

    var empty_state = await this.page.textContent(this.cashier_product_list_no_product_found_empty_state_title);
    await expect(empty_state).toEqual('Maaf, tidak ada hasil sesuai pencarian.');
}

async cashierLogout(){
    await this.page.click(this.account_menu, {timeout:20000} );
    await this.page.click(this.logout_button, {timeout:20000} );
    await this.page.waitForTimeout(3000);
}

async cashierGetTotalHarusBayarInPopupPayment(payment_data){
    var total_payment_in_popup = await this.page.textContent(this.total_pembayaran_in_popup_payment);
    var total_payment_in_popup_int = parseInt(total_payment_in_popup.replace(/\D/g, ""));
    console.log('Total payment transaksi yang harus dibayar = ' + total_payment_in_popup_int)
    payment_data.total_harus_bayar = total_payment_in_popup_int
}

async validateCalculationOfPoint(payment_data, loyalty_point){
    // total payment/nominal order to get point*point (the setting is on loyalty point menu dashboard)
    var pointCalculation = Math.floor(payment_data.total_harus_bayar/200000*20) 
    console.log("Hasil perhitungan point = " + pointCalculation)
    expect(pointCalculation).toBe(loyalty_point.get_loyalty_point_value)
    console.log("-----Hasil perhitungan point sudah benar-----")
}

async cashierSearchOtherCustomerName(recipient_data){
    await this.page.waitForTimeout(5000);
    await this.goToOtherInfoPopupOnDesktop();
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    await this.page.waitForSelector(this.cashier_add_recipient_search_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_search_field, recipient_data.name2, {timeout:20000});
    await this.page.waitForSelector(`//span[contains(text(),"${recipient_data.name2}")]`, {timeout:20000});
    await expect(this.page.locator(this.cashier_add_recipient_regular_recipient_list+">> nth=0")).toHaveText(recipient_data.name2);

    await this.page.fill(this.cashier_add_recipient_search_field, '');
}

async cashierValidateTotalPointCustomer(recipient_data, loyalty_point){
    await this.page.waitForTimeout(5000);
    // await this.goToOtherInfoPopupOnDesktop();
    // await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    // await this.page.waitForSelector(this.cashier_add_recipient_search_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_search_field, recipient_data.name, {timeout:20000});
    await this.page.waitForSelector(`//span[contains(text(),"${recipient_data.name}")]`, {timeout:20000});
    await expect(this.page.locator(this.cashier_add_recipient_regular_recipient_list+">> nth=0")).toHaveText(recipient_data.name);

    var loyalty_point_list_customer_popup_value = await this.page.textContent(this.loyalty_point_list_customer_popup, {timeout:20000});
    var loyalty_point_list_customer_popup_value_int = parseInt(loyalty_point_list_customer_popup_value.replace(/\D/g, ""));
    //Calculation of point
    var CalculationTotalPointAfterTransaction = loyalty_point.list_popup_loyalty_point + loyalty_point.get_loyalty_point_value
    console.log(`Point Sebelumnya ${loyalty_point.list_popup_loyalty_point} + Point Dari Transaksi ${loyalty_point.get_loyalty_point_value}, Total point setelah transaksi = ${CalculationTotalPointAfterTransaction}`);

    loyalty_point.total_point_after_transaction = CalculationTotalPointAfterTransaction
    expect(loyalty_point_list_customer_popup_value_int).toBe(loyalty_point.total_point_after_transaction)
    console.log("-----Hasil penambahan point ke customer sudah benar-----")
}

async cashierChooseCustomer(){
    await this.page.click(this.cashier_add_recipient_regular_recipient_list+">> nth=0");
}

async cashierClickInfoTambahan(){
    await this.page.click(this.cashier_other_info_recipient_save_button);
}

async cashierValidateTotalPointCustomerAfterFullRetur(recipient_data, loyalty_point){
    await this.goToOtherInfoPopupOnDesktop();
    await this.page.click(this.cashier_other_info_recipient_change_button, {timeout:20000});
    await this.page.waitForSelector(this.cashier_add_recipient_search_field,{timeout:10000});
    await this.page.fill(this.cashier_add_recipient_search_field, recipient_data.name, {timeout:20000});
    await this.page.waitForSelector(`//span[contains(text(),"${recipient_data.name}")]`, {timeout:20000});
    await expect(this.page.locator(this.cashier_add_recipient_regular_recipient_list+">> nth=0")).toHaveText(recipient_data.name);

    //Validate customer point
    var loyalty_point_list_customer_popup_value = await this.page.textContent(this.loyalty_point_list_customer_popup, {timeout:20000});
    var loyalty_point_list_customer_popup_value_int = parseInt(loyalty_point_list_customer_popup_value.replace(/\D/g, ""));
    
    //Calculation of customer's point
    var CalculationTotalPointAfterRetur = loyalty_point.total_point_after_transaction - loyalty_point.get_loyalty_point_value //current point - earned point
    console.log(`Point Saat Ini ${loyalty_point.total_point_after_transaction} - Point Dari Transaksi ${loyalty_point.get_loyalty_point_value}, Total point setelah retur = ${CalculationTotalPointAfterRetur}`);
    loyalty_point.total_point_after_retur = CalculationTotalPointAfterRetur
    expect(loyalty_point_list_customer_popup_value_int).toBe(loyalty_point.total_point_after_retur)
    console.log("-----Hasil pengurangan point customer setelah full retur sudah benar-----")

    await this.page.click(this.cashier_add_recipient_regular_recipient_list+">> nth=0");
    await this.page.click(this.cashier_other_info_recipient_save_button);
}

async cashierValidateProductStockBeforeStockChange(product){
    console.log("------anda berada di step: cashierValidateProductStockBeforeStockChange-----")

    const product_stock = await this.page.textContent(this.product_stock_value);
    console.log("Stok product sebelum diubah: " + product_stock);
    const stock_number = product_stock.replace("Stok:", "").trim();
    product.product_stock = stock_number;

}

async cashierValidateProductStockAfterStockIn(product, stock_movement_data){
    console.log("------anda berada di step: cashierValidateProductStockAfterStockIn-----")

    const product_stock_before_int = parseInt(product.product_stock);
    console.log("Stok product sebelum stock in: " + product_stock_before_int);

    const product_stock_in_int = parseInt(stock_movement_data.stock_in);
    console.log("Product stock in: " + product_stock_in_int);

    const product_stock = await this.page.textContent(this.product_stock_value);
    const stock_number = product_stock.replace("Stok:", "").trim();
    const product_current_stock_int = parseInt(stock_number);
    console.log("Stok product setelah stock in: " + product_current_stock_int);

    //Calculation of product stock after stock in
    const product_stock_calculation = product_stock_before_int + product_stock_in_int;
    console.log("Hasil perhitungan stock in product: " + product_stock_calculation);
    expect(product_current_stock_int).toBe(product_stock_calculation);
    console.log("-----Hasil penambahan stock in product sudah benar-----")
}

}

module.exports = { PointOfSalesProductListPage };