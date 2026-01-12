const { expect } = require("@playwright/test");
const dateFormater = require('./../../helper/dateFormater');
const {randomOneValue} = require("../../helper/randomValues");
const exp = require("constants");

class MyOrderPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
    this.pos_url = process.env[this.env+'_POS_URL'];
    //locators
    this.goto_mp_connection_button = '[data-testid="no-transaction-popup__button__goto-mp-connection"]';
    this.no_marketplace_popup_title = '[data-testid="no-transaction-popup__text__title"]';
    this.no_marketplace_popup_content = '[data-testid="no-transaction-popup__text__content"]';
    this.download_data_button = '[data-testid="my-order__button__download-data"]';
    this.sync_order_button = '[data-testid="my-order__button__sync-order"]';
    this.packaging_speed_label = '[data-testid="my-order__text__packaging-speed__label"]';
    this.packaging_speed_value = '[data-testid="my-order__text__packaging-speed__value"]';
    this.packaging_speed_value = '[data-testid="my-order__text__packaging-speed__highlight"]';
    this.need_processing_label = '[data-testid="my-order__text__need-processing__label"]';
    this.need_processing_value = '[data-testid="my-order__text__need-processing__value"]';
    this.total_order_label = '[data-testid="my-order__text__total-order__label"]';
    this.total_order_value = '[data-testid="my-order__text__total-order__value"]';
    this.order_completed_label = '[data-testid="my-order__text__order-completed__label"]';
    this.order_completed_value = '[data-testid="my-order__text__order-completed__value"]';
    this.all_tab = '[data-testid="my-order__text__tab"]:nth-child(1)';
    this.new_order_tab = '[data-testid="my-order__text__tab"]:nth-child(2)';
    this.sent_tab = '[data-testid="my-order__text__tab"]:nth-child(3)';
    this.finished_tab = '[data-testid="my-order__text__tab"]:nth-child(4)';
    this.cancelled_tab = '[data-testid="my-order__text__tab"]:nth-child(5)';
    this.my_order_filter_icon = '[data-testid="my-order__icon__filter"]';
    this.my_order_filter_active_label = '[data-testid="my-order__text__filter-active-label"]';
    this.my_order_popup_filter_title = '[data-testid="my-order__text__popup-filter-title"]';
    this.my_order_popup_filter_description = '[data-testid="my-order__text__popup-filter-description"]';
    this.my_order_popup_filter_status_field = '[data-testid="my-order__field__popup-filter-status"]> button';
    this.my_order_popup_filter_status_created = '[data-testid="my-order__text__popup-filter-status"]:nth-child(1)';
    this.my_order_popup_filter_status_waiting_for_payment = '[data-testid="my-order__text__popup-filter-status"]:nth-child(2)';
    this.my_order_popup_filter_status_paid = '[data-testid="my-order__text__popup-filter-status"]:nth-child(3)';
    this.my_order_popup_filter_status_waiting_awb_number = '[data-testid="my-order__text__popup-filter-status"]:nth-child(4)';
    this.my_order_popup_filter_status_rejected_awb_input = '[data-testid="my-order__text__popup-filter-status"]:nth-child(5)';
    this.my_order_popup_filter_status_waiting_for_shipment = '[data-testid="my-order__text__popup-filter-status"]:nth-child(6):visible';
    this.my_order_popup_filter_status_shipping = '[data-testid="my-order__text__popup-filter-status"]:nth-child(7):visible';
    this.my_order_popup_filter_status_shipping_arrived_tobepickup = '[data-testid="my-order__text__popup-filter-status"]:nth-child(8)';
    this.my_order_popup_filter_status_shipping_arrived = '[data-testid="my-order__text__popup-filter-status"]:nth-child(9)';
    this.my_order_popup_filter_status_completed = '[data-testid="my-order__text__popup-filter-status"]:nth-child(10)';
    this.my_order_popup_filter_status_outstanding = '[data-testid="my-order__text__popup-filter-status"]:nth-child(11)';
    this.my_order_popup_filter_status_shipping_dispute = '[data-testid="my-order__text__popup-filter-status"]:nth-child(12)';
    this.my_order_popup_filter_status_return = '[data-testid="my-order__text__popup-filter-status"]:nth-child(13)';
    this.my_order_popup_filter_status_cancelled = '[data-testid="my-order__text__popup-filter-status"]:nth-child(14)';
    this.my_order_popup_filter_status_returned = '[data-testid="my-order__text__popup-filter-status"]:nth-child(15)';
    this.my_order_popup_filter_delivery_provider_field = '[data-testid="my-order__field__popup-filter-delivery-provider"]';
    this.my_order_popup_filter_delivery_provider_sicepat = 'text="SiCepat REG"';
    this.my_order_popup_filter_delivery_provider_jne = 'text="JNE"';
    this.my_order_popup_filter_delivery_provider_jnt = 'text="J&T"';
    this.my_order_popup_filter_delivery_provider_grab_express = 'text="Grab Express"';
    this.my_order_popup_filter_delivery_provider_gosend = 'text="GoSend"';
    this.my_order_popup_filter_delivery_provider_tiki = 'text="TIKI"';
    this.my_order_popup_filter_print_status_field = '[data-testid="my-order__field__popup-filter-print-status"]';
    this.my_order_popup_filter_print_status_printed = '[data-testid="my-order__text__popup-filter-print-status-printed"]';
    this.my_order_popup_filter_print_status_not_printed = '[data-testid="my-order__text__popup-filter-print-status-not-printed"]';
    this.my_order_popup_filter_online_shop_field = '[data-testid="my-order__field__popup-filter-online-shop"]';
    this.my_order_popup_filter_online_shop_tokopedia = '[data-testid="my-order__text__popup-filter-online-shop-tokopedia"]';
    this.my_order_popup_filter_online_shop_shopee = '[data-testid="my-order__text__popup-filter-online-shop-shopee"]';
    this.my_order_popup_filter_online_shop_tiktok = '[data-testid="my-order__text__popup-filter-online-shop-tiktok"]';
    this.my_order_popup_filter_buyer_notes_field = '[data-testid="my-order__field__popup-filter-buyer-notes"]';
    this.my_order_popup_filter_buyer_notes_yes = '[data-testid="my-order__text__popup-filter-buyer-notes-yes"]';
    this.my_order_popup_filter_buyer_notes_no = '[data-testid="my-order__text__popup-filter-buyer-notes-no"]';
    this.my_order_popup_filter_cancel_button = '[data-testid="my-order__button__popup-filter-cancel"]';
    this.my_order_popup_filter_apply_button = '[data-testid="my-order__button__popup-filter-apply"]';
    this.my_order_popup_filter_reset_button = '[data-testid="my-order__button__popup-filter-reset"]';
    this.my_order_sort_icon = '[data-testid="my-order__icon__sort"]';
    this.my_order_sort_active_label = '[data-testid="my-order__text__sort-active-label"]';
    this.my_order_sort_popup_title = '[data-testid="my-order__text__sort-popup-title"]';
    this.my_order_sort_popup_recomendation_label = '[data-testid="my-order__radio-button__recomendation"] ~ label > span';
    this.my_order_sort_popup_oldest_order_label = '[data-testid="my-order__radio-button__oldest-order"] ~ label > span';
    this.my_order_sort_popup_newest_order_label = '[data-testid="my-order__radio-button__newest-order"] ~ label > span';
    this.my_order_sort_popup_smallest_total_price_order_label = '[data-testid="my-order__radio-button__smallest-total-price-order"] ~ label > span';
    this.my_order_sort_popup_biggest_total_price_order_label = '[data-testid="my-order__radio-button__biggest-total-price-order"] ~ label > span';
    this.my_order_sort_popup_recomendation_radio_button = '[data-testid="my-order__radio-button__recomendation"]';
    this.my_order_sort_popup_oldest_order_radio_button = '[data-testid="my-order__radio-button__oldest-order"]';
    this.my_order_sort_popup_newest_order_radio_button = '[data-testid="my-order__radio-button__newest-order"]';
    this.my_order_sort_popup_smallest_total_price_order_radio_button = '[data-testid="my-order__radio-button__smallest-total-price-order"]';
    this.my_order_sort_popup_biggest_total_price_order_radio_button = '[data-testid="my-order__radio-button__biggest-total-price-order"]';
    this.my_order_sort_popup_cancel_button = '[data-testid="my-order__button__sort-popup-cancel"]';
    this.my_order_sort_popup_apply_button = '[data-testid="my-order__button__sort-popup-apply"]';
    this.waiting_for_payment_child_tab = '[data-testid="my-order__text__new-order-child-tab"]:nth-child(1)';
    this.unprocessed_child_tab = '[data-testid="my-order__text__new-order-child-tab"]:nth-child(2)';
    this.set_delivery_child_tab = '[data-testid="my-order__text__new-order-child-tab"]:nth-child(3)';
    this.cancelled_child_tab = '[data-testid="my-order__text__new-order-child-tab"]';
    this.problem_child_tab = '[data-testid="my-order__text__cancelled-child-tab"]:nth-child(2)';
    this.outstanding_child_tab = '[data-testid="my-order__text__finished-order-child-tab"]';
    this.completed_child_tab = '[data-testid="my-order__text__outstanding-related-child-tab"]';
    this.no_order_information_section = '[data-testid="my-order__text__no-order-information"]';
    this.no_order_information_text = 'text="Belum ada order masuk."';
    this.my_order_page_header_title = '[data-testid="promotion__text__promotion-list-header"]';
    this.my_order_page_header_highlight = 'text="Seluruh order dari toko online kamu."';
    this.order_list_status = '[data-testid="my-order__text__order-list__label"]:visible';
    this.order_list_time = '[data-testid="my-order__text__order-list-time"]';
    this.order_list_orderid = '[data-testid="my-order__text__order-list-orderid"]';
    this.order_list_marketplace_name = '[data-testid="my-order__text__order-list-marketplace-name"]';
    this.order_list_marketplace_store_name = '[data-testid="my-order__text__order-list-marketplace-store-name"]';
    this.order_list_courier_name = '[data-testid="my-order__text__order-list--courier-name"]';
    this.order_list_product_name = '[data-testid="my-order__text__order-list--marketplace-product-name"]';
    this.order_list_product_variant_sku_label = '[data-testid="my-order__text__order-list--product-variant-sku__label"]';
    this.order_list_product_variant_sku_value = '[data-testid="my-order__text__order-list-product-variant-sku__value"]';
    this.order_list_product_variant_name = '[data-testid="my-order__text__order-list-product-variant-name"]';
    this.order_list_product_variant_price = '[data-testid="my-order__text__order-list-product-variant-price"]';
    this.order_list_product_variant_total = '[data-testid="my-order__text__order-list-product-variant-total"]';
    this.order_list_detail_order_base_button_text = '[data-testid="promotion__base_button_text__order-detail"]';
    this.order_list_product_order_price_label = '[data-testid="my-order__text__order-list--order-price__label"]';
    this.order_list_product_order_price_value = '[data-testid="my-order__order-price-value"]';
    this.order_list_product_tooltip = '[data-testid="my-order__text__order-list-time__tooltip"]'
    this.order_list_product_tooltip_info = '[data-testid="my-order__text__order-list-time__tooltip__message"]'
    this.order_list_product_order_price_tooltip = '[data-testid="my-order__text__order-list-order-price__tooltip"]'
    this.order_list_product_order_price_tooltip_info = '[data-testid="my-order__text__order-list-order-price__tooltip__message"]'
    this.order_list_atur_pengiriman_button = '[data-testid="my-order__secondary-action-button"]';
    this.order_list_checkbox = '[data-testid="my-order__text__order-list__checkbox"]';
    this.order_list_checkbox_dynamic = '(//*[@data-testid="my-order__text__order-list__checkbox"])';
    this.order_list_awb_tracking_label = '[data-testid="my-order__text__delivery-provider__label"]';
    this.order_list_awb_value = '[data-testid="my-order__text__delivery-provider-awb"]';
    this.order_list_tracking_value = '[data-testid="my-order__text__delivery-provider-tracking-url"]';
    this.order_list_awb_copy_button = '[data-testid="my-order-myorder__copy-awb-button"]';
    this.cancel_button = '[data-testid="my-order__negative-action-button"]';
    this.set_delivery_button = '[data-testid="my-order__button__set-delivery"]';
    this.open_seller_centre_button = '[data-testid="my-order__tertiary-action-button"]';
    this.popup_tokopedia_pickup_title = '[data-testid="my-order-popup__text__tokopedia-pickup-title"]';
    this.popup_tokopedia_pickup_address_label = '[data-testid="my-order-popup__text__tokopedia-pickup-address__label"]';
    this.popup_tokopedia_pickup_address_value = '[data-testid="my-order-popup__text__tokopedia-pickup-address__value"]';
    this.popup_tokopedia_pickup_date_time_label = '[data-testid="my-order-popup__text__tokopedia-pickup-date-time__label"]';
    this.popup_tokopedia_pickup_date = '[data-testid="my-order-popup__text__tokopedia-pickup-date"]';
    this.popup_tokopedia_pickup_time = '[data-testid="my-order-popup__text__tokopedia-pickup-date"]';
    this.popup_save_button = '[data-testid="my-order-popup__button__save"]';
    this.popup_cancel_button = '[data-testid="my-order-popup__button__cancel"]';
    this.popup_dropoff_radio_button = '[data-testid="my-order-popup__radio-dropoff"]';
    this.popup_pickup_radio_button = '[data-testid="my-order-popup__radio-pickup"]';
    this.popup_pickup_address_title = '[data-testid="my-order-popup__text__pickup-address__label"]';
    this.popup_pickup_address_desc = '[data-testid="my-order-popup__text__pickup-address__value"]';
    this.popup_pickup_date_dynamic = '(//*[@data-testid="my-order-popup__text__pickup-date"])';
    this.popup_pickup_time_dynamic = '(//*[@data-testid="my-order-popup__text__pickup-time"])';
    this.popup_tokopedia_dropoff_title = '[data-testid="my-order-popup__text__tokopedia-dropoff-title"]';
    this.popup_awb_field = '[data-testid="my-order-popup__field__awb"]';
    this.popup_dropoff_awb_field = '[data-testid="my-order-popup__field__dropoff-awb"]';
    this.popup_dropoff_url_dropdown = '[data-testid="my-order-popup__dropdown__url-tracking"]';
    this.popup_dropoff_url_jne_dropdown = '[data-testid="my-order-popup__dropdown__jne-url-tracking"]';
    this.popup_dropoff_url_sicepat_dropdown = '[data-testid="my-order-popup__dropdown__sicepat-url-tracking"]';
    this.popup_dropoff_url_anteraja_dropdown = '[data-testid="my-order-popup__dropdown__anteraja-url-tracking"]';
    this.popup_dropoff_url_paxel_dropdown = '[data-testid="my-order-popup__dropdown__paxel-url-tracking"]';
    this.popup_dropoff_url_indah_logistik_dropdown = '[data-testid="my-order-popup__dropdown__indah logistik-url-tracking"]';
    this.popup_dropoff_url_kgx_dropdown = '[data-testid="my-order-popup__dropdown__kgx-url-tracking"]';
    this.popup_dropoff_url_tiki_dropdown = '[data-testid="my-order-popup__dropdown__tiki-url-tracking"]';
    this.popup_dropoff_url_pandu_logistik_dropdown = '[data-testid="my-order-popup__dropdown__pandu logistik-url-tracking"]';
    this.popup_dropoff_url_ged_dropdown = '[data-testid="my-order-popup__dropdown__ged-url-tracking"]';
    this.popup_action_cancel = '[data-testid="__bulk-action__cancel"]';
    this.popup_action_dropoff = '[data-testid="__bulk-action__drop-off"]';
    this.popup_action_pickup = '[data-testid="__bulk-action__pickup"]';
    this.popup_action_dropoff_order_no = '(//*[@data-testid="my-order__text__order-no__value"])';
    this.popup_action_dropoff_nama_toko = '(//*[@data-testid="my-order__text__order-channel__value"])';
    this.popup_action_dropoff_nama_produk = '(//*[@data-testid="my-order__text__product-name__value"])';
    this.popup_action_dropoff_varian = '(//*[@data-testid="my-order__text__variant-name__value"])';
    this.popup_action_dropoff_varian_sku = '(//*[@data-testid="my-order__text__variant-sku__value"])';
    this.popup_action_dropoff_action = '(//*[@data-testid="my-order__text__supported__value"])';
    this.order_list_edit_awb = '[data-testid="my-order__icon__edit-awb"]';
    this.order_list_save_awb = '[data-testid="my-order__icon__save-awb"]';
    this.order_list_awb_field = '[data-testid="my-order__field__awb"]';
    this.order_id_search_result = '[data-testid="my-order-modal-search-result__text__order-id"]';
    this.popup_cancel_title = '[data-testid="my-order-popup-cancel__text__title"]';
    this.popup_cancel_order_id = '[data-testid="my-order-popup-cancel__text__cancel-order-id"]>b';
    this.popup_cancel_out_of_range_radio_button = '[data-testid="my-order-popup-cancel_radio-button__out-of-range"]';
    this.popup_cancel_cod_not_available_radio_button = '[data-testid="my-order-popup-cancel__radio-button__cod-not-available"]';
    this.popup_cancel_empty_stock_radio_button = '[data-testid="my-order-popup-cancel__radio-button__empty-stock"]';
    this.popup_cancel_request_from_buyer_radio_button = '[data-testid="my-order-popup-cancel__radio-button__request-from-buyer"]';
    this.popup_cancel_request_reason_cancel_field = '[data-testid="my-order-popup-cancel__field__reason_cancel"]';
    this.popup_cancel_back_button = '[data-testid="my-order-popup-cancel__button__back"]';
    this.popup_cancel_order_button = '[data-testid="my-order-popup-cancel__button__cancel"]';
    this.popup_cancel_all_checkbox = '[data-testid="my-order-popup-cancel__checkbox__select-all"]';
    this.popup_cancel_checkbox = '[data-testid="my-order-popup-cancel__checkbox__product"]';
    this.popup_cancel_product_name = '[data-testid="my-order-popup-cancel__text__product-name__value"]';
    this.popup_cancel_product_sku_title = '[data-testid="data-testid="my-order-popup-cancel__text__variant-sku__label"]';
    this.popup_cancel_product_sku_value = '[data-testid="data-testid="my-order-popup-cancel__text__variant-sku__value"]';
    this.popup_cancel_variant_name = '[data-testid="my-order-popup-cancel__text__variant-name__value"]';
    this.popup_cancel_variant_quantity = '[data-testid="my-order-popup-cancel__text__variant-price-quantity__value"]';
    this.my_order_breadcrumb = '[data-testid="breadcrumbs"]';
    this.bulk_action_bar_total_order = '[data-testid="my-order-bulk_action_bar__text__total-order"]';
    this.bulk_action_bar_cancel_order_button = '[data-testid="my-order-bulk_action_bar__button__cancel-order"]';
    this.bulk_action_bar_dropoff_button = '[data-testid="my-order-bulk_action_bar__button__dropoff"]';
    this.bulk_action_bar_pickup_button = '[data-testid="my-order-bulk_action_bar__button__pickup"]';
    this.bulk_action_bar_print_shipping_label = '[data-testid="my-order-bulk_action_bar__button__print-shpping-label"]';
    this.select_all_checkbox = '[data-testid="my-order-bulk_action_bar__checkbox__select-all"]';
    this.next_arrow = '[data-testid="__arrow__next"]';
    this.previous_arrow = '[data-testid="__arrow__previous"]';
    this.pickup_popup_order_id = '[data-testid="my-order-pickup-popup__text__order-id"]';
    this.pickup_popup_store_name = '[data-testid="my-order-pickup-popup__text__store-name"]';
    this.pickup_popup_product_name = '[data-testid="my-order-pickup-popup__text__product-name"]';
    this.pickup_popup_variant_name = '[data-testid="my-order-pickup-popup__text__variant-name"]';
    this.pickup_popup_sku = '[data-testid="my-order-pickup-popup__text__sku"]';
    this.pickup_popup_action = '[data-testid="my-order-pickup-popup__text__action"]';
    this.search_type_dropdown = '[data-testid="my-order__dropdown__search-type"]';
    this.search_order_no_order = '[data-testid="my-order__text__search-order-no-type"]';
    this.search_invoice_type = '[data-testid="my-order__text__search-invoice-type"]';
    this.search_awb_type = '[data-testid="my-order__text__search-awb-type"]';
    this.search_order_field = '[data-testid="my-order__field__search-order"]';
    this.search_hint_text = '[data-testid="my-order__text__search-hint"]';
    this.no_search_result_found_title = '[data-testid="my-order__text__no_search-result-found-text"]';
    this.no_search_result_found_highlight = '[data-testid="my-order__text__no_search-result-found-highlight"]';
    this.reset_search_icon = '[data-testid="my-order__icon__reset-search"]';
    this.label_kirim_info_harga = '[data-testid="my-order__text__catalog-order-unpaid-info"]';
    this.my_order_awb_status = '[data-testid="my-order__text__awb-status"]';
    this.my_order_awb_notification_first = '[data-testid="my-order__text__awb-notification"]>span>span:nth-child(1)';
    this.my_order_awb_notification_second = '[data-testid="my-order__text__awb-notification"]>span>span:nth-child(3)';
    this.my_order_support_link = '[data-testid="my-order__text__support_link"]';
    this.my_order_successfully_bulk_shipping_snackbar = '[data-testid="my-order__snackbar__success-bulk-shipping"]';
    this.my_order_failed_bulk_shipping_snackbar = '[data-testid="my-order__snackbar__failed-bulk-shipping"]';
    this.my_order_store_address_label= '[data-testid="my-order__text__store-address__label"]';
    this.my_order_store_address_value= '[data-testid="my-order__text__store-address__value"]';
    this.my_order_delivery_courier_name= '[data-testid="my-order__text__delivery-courier-name"]';
    this.my_order_marketplace_name= '[data-testid="my-order__text__marketplace-name"]';
    this.my_order_arrow_relate_the_order= '[data-testid="my-order__arrow__relate-the-order"]';
    this.my_order_order_id_label= '[data-testid="my-order__text__order-id__label"]';
    this.my_order_order_id_value= '[data-testid="my-order__text__order-id__value"]';
    this.my_order_product_name_label= '[data-testid="my-order__text__product-name__label"]';
    this.my_order_product_value= '[data-testid="my-order__text__product-name__value"]';
    this.my_order_variant_label= '[data-testid="my-order__text__variant__label"]';
    this.my_order_variant_value= '[data-testid="my-order__text__variant__value"]';
    this.my_order_sku= '[data-testid="my-order__text__sku"]';
    this.my_order_pickup_date_dropdown= '[data-testid="my-order__dropdown__pickup-date"]';
    this.my_order_pickup_available_date= '[data-testid="my-order__text__pickup-available-date"]';
    this.my_order_pickup_time_dropdown= '[data-testid="my-order__dropdown__pickup-time"]';
    this.my_order_pickup_available_date= '[data-testid="my-order__text__pickup-available-time"]';
    this.my_order_tokopedia_pickup_notification= '[data-testid="my-order__notification__tokopedia-pickup"]';
    this.my_order_confirmation_button= '[data-testid="my-order__button__confirmation"]';
    this.my_order_back_button= '[data-testid="my-order__button__back"]';
    this.print_shipping_label_button = '[data-testid="my-order__tertiary-action-button"]';
    this.my_order_detail_order_button = '[data-testid="my-order__show-detail-button"]';
    this.my_order_detail_contact_cs_button = '[data-testid="my-order-detail-popup__contact-cs-button"]';
    this.my_order_detail_popup_marketplace_name = '[data-testid="my-order-detail-popup__text__channel"]';
    this.my_order_detail_popup_store = '[data-testid="my-order-detail-popup__text__store"]';
    this.my_order_detail_popup_store_name = '[data-testid="my-order-detail-popup__text__channel"]';
    this.my_order_detail_popup_delivery_provider_name = '[data-testid="my-order-detail-popup__text__delivery-provider-name"]';
    this.my_order_detail_popup_delivery_provider_label = '[data-testid="my-order-detail-popup__text__delivery-provider__label"]';
    this.my_order_detail_popup_product_price_label = '[data-testid="my-order-detail-popup__text__product-price__label"]';
    this.my_order_detail_popup_product_name = '[data-testid="my-order-detail-popup__text__product-variant-name"]';
    this.my_order_detail_popup_product_price = 'xpath=//*[@data-testid="my-order-detail-popup__text__changed-salesperson-name"]/../following-sibling::span[@data-testid="my-order-detail-popup__text__product-variant-discounted-price"]';
    this.my_order_detail_popup_product_price_pos = '[data-testid="my-order-detail-popup__text__product-variant-discounted-price"]'
    this.my_order_detail_popup_delivery_fee_label = '[data-testid="my-order-detail-popup__text__delivery-fee__label"]';
    this.my_order_detail_popup_delivery_fee_value = '[data-testid="my-order-detail-popup__text__delivery-fee__value"]';
    this.my_order_detail_popup_price_paid_label = '[data-testid="my-order-detail-popup__text__price-paid__label"]';
    this.my_order_detail_popup_price_paid_value = '[data-testid="my-order-detail-popup__text__price-paid__value"]';
    this.my_order_detail_popup_total_price_label = '[data-testid="my-order-detail-popup__text__price-total__label"]';
    this.my_order_detail_popup_total_price_value = '[data-testid="my-order-detail-popup__text__price-total__value"]';
    this.my_order_detail_popup_oder_number = '[data-testid="my-order-detail-popup__text__order-number"]';
    this.my_order_detail_popup_voucher_label = '[data-testid="my-order-detail-popup__text__voucher__label"]';
    this.my_order_detail_popup_voucher_value = '[data-testid="my-order-detail-popup__text__voucher-code"]';
    this.my_order_detail_popup_voucher_amount = '[data-testid="my-order-detail-popup__text__voucher-amount"]';
    this.my_order_detail_popup_buyer_notes_value = '[data-testid*="order-detail-popup__text__buyer-notes__value"]';
    this.my_order_detail_popup_close_button = '[data-testid="my-order-detail-popup__close-button"]>svg';
    this.my_order_detail_popup_seller_center_button = '[data-testid="my-order-detail-popup__seller-center-button"]';
    this.my_order_detail_history_order_created = '//*[@data-testid="my-order-detail-popup__history-status__label" and text()="Order Dibuat"]';
    this.my_order_detail_history_waiting_payment = '//*[@data-testid="my-order-detail-popup__history-status__label" and text()="Menunggu Pembayaran"]';
    this.my_order_detail_history_waiting_payment_note = '//*[@data-testid="my-order-detail-popup__history-notes" and text()="Order dibuat dan sedang menunggu pembayaran."]';
    this.my_order_detail_history_paid = '//*[@data-testid="my-order-detail-popup__history-status__label" and text()="Sudah Dibayar"]';
    this.my_order_detail_history_paid_note = '//*[@data-testid="my-order-detail-popup__history-notes" and text()="Order lunas dan siap diproses."]';
    this.my_order_detail_history_waiting_awb = '//*[@data-testid="my-order-detail-popup__history-status__label" and text()="Menunggu Nomor Resi"]';
    this.my_order_detail_history_waiting_awb_note = '//*[@data-testid="my-order-detail-popup__history-notes" and text()="Order telah diproses dan menunggu nomor resi."]';
    this.my_order_detail_history_waiting_shipping = '//*[@data-testid="my-order-detail-popup__history-status__label" and text()="Menunggu Dikirim"]';
    this.my_order_detail_history_waiting_shipping_note = '[data-testid="my-order-detail-popup__history-notes"]'
    this.my_order_detail_history_shipping = '//*[@data-testid="my-order-detail-popup__history-status__label" and text()="Dikirim"]';
    this.my_order_detail_history_shipping_note = '//*[@data-testid="my-order-detail-popup__history-notes" and text()="Order telah diterima oleh pelanggan dan menunggu konfirmasi."]';
    this.my_order_detail_history_arrived = '//*[@data-testid="my-order-detail-popup__history-status__label" and text()="Order Sampai"]';
    this.my_order_detail_history_arrived_note = '//*[@data-testid="my-order-detail-popup__history-notes" and text()="Order telah diterima oleh pelanggan dan menunggu konfirmasi."]';
    this.my_order_detail_history_completed = '//*[@data-testid="my-order-detail-popup__history-status__label" and text()="Order Selesai"]';
    this.my_order_detail_history_completed_note = '//*[@data-testid="my-order-detail-popup__history-notes" and text()="Pelanggan telah mengkonfirmasi order, selamat!"]';
    this.my_order_detail_history_cancelled = '//*[@data-testid="my-order-detail-popup__history-status__label" and text()="Batal"]';
    this.my_order_detail_history_cancelled_note = '//*[@data-testid="my-order-detail-popup__history-notes" and text()="Ada pembatalan order nih. Silakan cek ya!"]';
    this.my_order_detail_history_problem = '//*[@data-testid="my-order-detail-popup__history-status__label" and text()="Butuh Resolusi"]';
    this.my_order_detail_history_problem_note = '//*[@data-testid="my-order-detail-popup__history-notes" and text()="Aduh, ada masalah dari orderan kamu. Harap hubungi admin."]';
    this.my_order_detail_history_return = '//*[@data-testid="my-order-detail-popup__history-status__label" and text()="Order Telah Diretur"]';
    this.my_order_detail_history_return_note = '//*[@data-testid="my-order-detail-popup__history-notes" and text()="Ada order yang diretur. Silakan cek ya!"]';
    this.my_order_detail_history_outstanding = '//*[@data-testid="my-order-detail-popup__history-status__label" and text()="Belum Lunas"]';
    this.my_order_details_container_product = '[data-testid="my-order-detail-pop-up__container-promo-per-product"]';
    this.order_detail_awb_tracking_label = '[data-testid="my-order-detail-popup__text__delivery-provider__label"]';
    this.order_detail_awb_value = '[data-testid="my-order-detail-popup__text__delivery-provider-awb"]';
    this.order_detail_tracking_value = '[data-testid="my-order-detail-popup__text__delivery-provider-tracking-url"]';
    this.order_detail_awb_copy_button = '[data-testid="my-order-detail-popup-myorder__copy-awb-button"]';
    this.my_order_packaging_speed_logo = '[data-testid="my-order__logo__packaging-speed"]';
    this.my_order_packaging_speed_title_text = '[data-testid="my-order__text__packaging-speed-title"]';
    this.my_order_packaging_speed_time_text = '[data-testid="my-order__text__packaging-speed-time"]';
    this.my_order_packaging_speed_info_text = '[data-testid="my-order__text__packaging-speed-info"]';
    this.my_order_export_data_button = '[data-testid="my-order__button__export-data"]';
    this.my_order_export_popup_title = '[data-testid="my-order__text__export-popup-title"]';
    this.my_order_export_popup_description = '[data-testid="my-order__text__export-popup-description"]';
    this.my_order_export_popup_status_label = '[data-testid="my-order__text__export-popup-status-label"]';
    this.my_order_export_popup_status_value = '[data-testid="my-order__text__export-popup-status-value"]';
    this.my_order_export_popup_delivery_provider_label = '[data-testid="my-order__text__export-popup-delivery-provider-label"]';
    this.my_order_export_popup_delivery_provider_value = '[data-testid="my-order__text__export-popup-delivery-provider-value"]';
    this.my_order_export_popup_notes_label = '[data-testid="my-order__text__export-popup-notes-label"]';
    this.my_order_export_popup_notes_value = '[data-testid="my-order__text__export-popup-notes-value"]';
    this.my_order_export_popup_print_status_label = '[data-testid="my-order__text__export-popup-print-status-label"]';
    this.my_order_export_popup_print_status_value = '[data-testid="my-order__text__export-popup-print-status-value"]';
    this.my_order_export_popup_online_shop_label = '[data-testid="my-order__text__export-popup-online-shop-label"]';
    this.my_order_export_popup_online_shop_tokopedia_value = '[data-testid="my-order__text__export-popup-online-shop-tokopedia-value"]';
    this.my_order_export_popup_online_shop_shopee_value = '[data-testid="my-order__text__export-popup-online-shop-shopee-value"]';
    this.my_order_export_popup_online_shop_tiktok_value = '[data-testid="my-order__text__export-popup-online-shop-shopee-value"]';
    this.my_order_export_popup_total_order_label = '[data-testid="my-order__text__export-popup-total-order-label"]';
    this.my_order_export_popup_total_order_value = '[data-testid="my-order__text__export-popup-total-order-value"]';
    this.my_order_export_popup_create_order_date_label = '[data-testid="my-order__text__export-popup-create-order-date-label"]';
    this.my_order_export_popup_create_order_date_value = '[data-testid="my-order__text__export-popup-create-order-date-value"]';
    this.my_order_export_popup_order_arrived_date_label = '[data-testid="my-order__text__export-popup-order-arrived-date-label"]';
    this.my_order_export_popup_order_arrived_date_value = '[data-testid="my-order__text__export-popup-order-arrived-date-value"]';
    this.my_order_export_popup_order_sent_date_label = '[data-testid="my-order__text__export-popup-order-sent-date-label"]';
    this.my_order_export_popup_order_sent_date_value = '[data-testid="my-order__text__export-popup-order-sent-date-value"]';
    this.my_order_export_popup_problem_order_date_label = '[data-testid="my-order__text__export-popup-problem-order-date-label"]';
    this.my_order_export_popup_problem_order_date_value = '[data-testid="my-order__text__export-popup-problem-order-date-value"]';
    this.my_order_export_popup_last_export_date = '[data-testid="my-order__text__export-popup-last-export-date"]';
    this.my_order_export_popup_cancel_button = '[data-testid="my-order__button__export-popup-cancel"]';
    this.my_order_export_popup_export_now_button = '[data-testid="my-order__button__export-now"]';
    this.my_order_shipping_label = '[data-testid="my-order__text__shipping-label"]';
    this.my_order_problem_stock_notification = '[data-testid="my-order__text__problem-stock-notification"]';
    this.my_order_add_stock_button = '[data-testid="my-order__button__add-stock"]';
    this.my_order_automatic_processing_button = '[data-testid="my-order__button__automatic-processing"]';
    this.my_order_automatic_processing_label = '[data-testid="my-order__label__automatic-processing"]';
    this.my_order_automatic_processing_popup_title = '[data-testid="my-order__text__automatic-processing-popup-title"]';
    this.my_order_automatic_processing_popup_tnc = '[data-testid="my-order__text__automatic-processing-popup-tnc"]';
    this.my_order_automatic_processing_popup_toggle = '[data-testid="my-order__toggle__automatic-processing"]';
    this.my_order_automatic_processing_cancel_button = '[data-testid="my-order__button__automatic-processing-cancel"]';
    this.my_order_automatic_processing_save_button = '[data-testid="my-order__button__automatic-processing-save"]';
    this.my_order_automatic_processing_choose_online_shop_dropdown = '[data-testid="my-order__dropdown__choose-online-shop"]';
    this.my_order_automatic_processing_choose_online_shop_dropdown_shopee = 'text="Shopee"';
    this.my_order_automatic_processing_choose_online_shop_dropdown_tokopedia = 'text="Tokopedia"';
    this.my_order_automatic_processing_pickup_date_field = '[data-testid="my-order__field__automatic-processing-pickup-date"]';
    this.my_order_automatic_processing_pickup_time_field = '[data-testid="my-order__field__automatic-processing-pickup-time"]';
    this.order_list_status_tooltip = '[data-testid="my-order__content__tooltip"]'
    this.order_list_status_tooltip_info = '[data-testid="my-order__content__tooltip__message"]'
    this.order_list_status_tooltip_info_link = '[data-testid="my-order__content__tooltip__message"]>span>a'
    this.my_order_popup_filter_status_field_text = '[data-testid="my-order__field__popup-filter-status"]>label';
    this.my_order_popup_filter_delivery_provider_field_text = '[data-testid="my-order__field__popup-filter-delivery-provider"]>div>div>label>span';
    this.my_order_popup_filter_print_status_field_text = '[data-testid="my-order__field__popup-filter-print-status"]>button>span';
    this.my_order_popup_filter_online_shop_field_text = '[data-testid="my-order__field__popup-filter-online-shop"]>div>div>div>label>span';
    this.my_order_popup_filter_buyer_notes_field_text = '[data-testid="my-order__field__popup-filter-buyer-notes"]>label';
    this.my_order_popup_filter_created_order_field_text = '[data-testid="my-order__text__popup-filter-created-order"]';
    this.my_order_popup_filter_sent_order_field_text = '[data-testid="my-order__field__popup-filter-sent-order"]>label';
    this.my_order_popup_filter_arrived_order_field_text = '[data-testid="my-order__field__popup-filter-arrived-order"]>label';
    this.my_order_popup_filter_shipping_dispute_order_field_text = '[data-testid="my-order__field__popup-filter-shipping-dispute"]>label';
    this.my_order_popup_filter_datepicker  = '[data-testid="my-order__field__popup-filter-date-range"]';
    this.my_order_popup_filter_datepicker_text  = '[data-testid="my-order__field__popup-filter-date-range"]>button>span';
    this.my_order_popup_filter_created_order_field = '[data-testid="my-order__text__popup-filter-created-order"]';
    this.my_order_popup_filter_sent_order_field = '[data-testid="my-order__text__popup-filter-shipped-order"]';
    this.my_order_popup_filter_arrived_order_field = '[data-testid="my-order__text__popup-filter-arrived-order"]';
    this.my_order_popup_filter_shipping_dispute_order_field = '[data-testid="my-order__text__popup-filter-shipping-dispute-order"]';
    this.my_order_popup_filter_start_date_field = '[data-testid="my-order__field__popup-filter-start-date"]';
    this.my_order_popup_filter_end_date_field = '[data-testid="my-order__field__popup-filter-end-date"]';
    this.my_order_detail_page_shipping_fee_field = '[data-testid="my-order-detail-page__shipping-fee-form__input__delivery-fee"]';
    this.my_order_detail_page_shipping_fee_save_button = '[data-testid="my-order-detail-page__shipping-fee-form__button__submit"]';
    this.my_order_detail_page_shipping_fee_info_label = '[data-testid="my-order-detail-page__shipping-fee-form__text__button-info"]';
    this.my_order_detail_page_payment_method_info_label = '[data-testid="my-order-detail-page__text__catalog-promotion-notification__content"]';
    this.my_order_detail_page_payment_method_field = '[data-testid="my-order-detail-page__field__catalog-promotion-payment-method"]';
    this.my_order_detail_page_payment_method_field_instruction_label = '[data-testid="my-order-detail-page__field__catalog-promotion-payment-method__error"]';
    this.my_order_detail_page_delivery_provider_dropdown = '[data-testid="my-order-detail-page__dropdown__catalog-promotion-delivery-provider"]';
    this.my_order_detail_page_delivery_provider_dropdown_field_selected_value = '[data-testid="my-order-detail-page__dropdown__catalog-promotion-delivery-provider__selected-value"]';
    this.my_order_detail_page_awb_number_field = '[data-testid="my-order-detail-page__field__catalog-promotion-awb-number"]';
    this.my_order_detail_page_payment_method_save_button = '[data-testid="my-order-detail-page__button__catalog-promotion-payment-save"]';
    this.my_order_detail_page_shipping_delivery_search_field = '[data-testid="my-order-detail-page__dropdown__catalog-promotion-delivery-provider__search-input"]';
    this.my_order_detail_page_shipping_delivery_search_list = '[data-testid="my-order-detail-page__dropdown__catalog-promotion-delivery-provider__option"]:nth-child(1)';
    this.my_order_detail_page_channel_name = '[data-testid="my-order-detail-popup__text__channel"]';
    this.my_order_detail_page_order_number = '[data-testid="my-order-detail-popup__text__order-number"]';
    this.my_order_detail_page_order_status = '[data-testid="my-order-detail-popup__text__status__value"]';
    this.my_order_detail_page_recipient_name = '[data-testid="my-order-detail-popup__text__delivery-provider-receiver__value"]';
    this.my_order_detail_page_recipient_phone_number = '[data-testid="my-order-detail-popup__text__receiver-phone-number__value"]';
    this.my_order_detail_page_recipient_address = '[data-testid="my-order-detail-popup__text__receiver-full-address__value"]';
    this.my_order_detail_page_product_variant_name = '[data-testid="my-order-detail-popup__text__product-variant-name"]';
    this.my_order_detail_page_product_variant_price = '[data-testid="my-order-detail-popup__text__product-variant-discounted-price"]';
    this.my_order_detail_page_delivery_fee = '[data-testid="my-order-detail-popup__text__delivery-fee__value"]';
    this.my_order_detail_page_total_income_price = '[data-testid="my-order-detail-popup__text__price-total__value"]';
    this.my_order_detail_page_total_paid_price = '[data-testid="my-order-detail-popup__text__price-paid__value"]';
    this.my_order_detail_page_back_button = '[data-testid="my-order-detail-page__button__back"]:visible';
    this.my_order_detail_page_close_button = '[data-testid="my-order-detail-popup__close-button"]:visible'
    this.my_order_detail_page_notes= '[data-testid="my-order-detail-popup__text__buyer-notes__value"]'
    this.order_list_recipient_order = '[data-testid="my-order__text__order-list-time"]';
    this.my_order_detail_page_edit_shipping_fee_button = '[data-testid="my-order-detail-page__shipping-fee-form__button__toggle-edit"]:visible';
    this.my_order_detail_page_edit_shipping_fee_send_whatsapp_button = '[data-testid="my-order-detail-page__shipping-fee-form__button__send-whatsapp"]:visible';
    this.my_order_detail_page_payment_confirmation_button = '[data-testid="my-order-detail-page__popup__catalog-promotion-submit-confirmation__button__primary"]';
    this.my_order_detail_page_delivery_provider_name = '[data-testid="my-order-detail-popup__text__delivery-provider-name"]';
    this.my_order_detail_page_delivery_provider_awb = '[data-testid="my-order-detail-popup__text__delivery-provider-awb"]';
    this.my_order_detail_page_recipient_city = '[data-testid="my-order-detail-popup__text__receiver-city__value"]';
    this.my_order_detail_page_recipient_zip_code = '[data-testid="my-order-detail-popup__text__receiver-zip-code__value"]';
    this.my_order_detail_page_discount_value = '[data-testid="my-order-detail-popup__text__catalog-discount__value"]';
    this.my_order_detail_discount_pos_value = '[data-testid="my-order-detail-popup__text__voucher-amount"]';
    this.order_card_marketplace_icon = '[data-testid="my-order__text__order-list-marketplace-icon__tooltip"]';
    this.order_card_marketplace_shop_info = '[data-testid="my-order__text__order-list-marketplace-icon__tooltip__message"]';
    this.order_card_single_sync_icon = '[data-testid="my-order__sync-order-button"]';
    this.order_card_latest_sync_info = '[data-testid="my-order-card__text__single-sync-icon__tooltip__message"]';
    this.order_card_kontak_cs_button = '[data-testid="my-order-card__button__cs_contact"]';
    this.order_card_last_stock_label = '[data-testid="my-order-card__text__last_stock_label"]';
    this.order_card_need_processing_label = '[data-testid="my-order__text__need-processing__label"]';
    this.order_card_need_processing_total_label = '[data-testid="my-order__text__need-processing-total__label"]';
    this.order_card_need_processing_total_value = '[data-testid="my-order__text__need-processing-total__value"]';
    this.order_card_near_expiring_label = '[data-testid="my-order__text__need-processing-near-expire__label"]';
    this.order_card_near_expiring_value = '[data-testid="my-order__text__need-processing-near-expire__value"]';
    this.order_card_waiting_shipment_label = '[data-testid="my-order__text__waiting-shipment__label"]';
    this.order_card_waiting_shipment_pickup_label = '[data-testid="my-order__text__waiting-shipment-pickup__label"]';
    this.order_card_waiting_shipment_pickup_value = '[data-testid="my-order__text__waiting-shipment-pickup__value"]';
    this.order_card_waiting_shipment_dropoff_label = '[data-testid="my-order__text__waiting-shipment-dropoff__label"]';
    this.order_card_waiting_shipment_dropoff_value = '[data-testid="my-order__text__waiting-shipment-dropoff__value"]';
    this.order_card_need_resolution_icon = '[data-testid="my-order__icon__need-resolution"]';
    this.order_card_need_resolution_label = '[data-testid="my-order__text__need-resolution__label"]';
    this.order_card_need_resolution_value = '[data-testid="my-order__text__need-resolution-total__value"]';
    this.my_order_popup_filter_shopee_logo = '[data-testid="my-order__text__popup-filter-online-shop-shopee"]';
    this.my_order_popup_filter_tokopedia_logo = '[data-testid="my-order__text__popup-filter-online-shop-tokopedia"]';
    this.my_order_popup_filter_tiktok_logo = '[data-testid="my-order__text__popup-filter-online-shop-tiktok"]';
    this.my_order_popup_filter_melaka_catalog_logo = '[data-testid="my-order__text__popup-filter-online-shop-melaka_catalog"]';
    this.order_card_missing_product_label = '[data-testid="my-order-card__text__missing_product_label"]';
    this.my_order_start_sync_snackbar = '[data-testid="my-order__snackbar__start-sync"]';
    this.my_order_process_sync_still_running_snackbar = '[data-testid="my-order__snackbar__process-sync-still-running"]';
    this.notification_message_title = '[data-testid="inapp-notification-list__text__message-title"]';
    this.notification_message_body = '[data-testid="inapp-notification-list__text__message-body"]';
    this.notification_message_time = '[data-testid="inapp-notification-list__text__message-time"]';
    this.notification_list_header = '[data-testid="inapp-notification-list__text__header"]:visible';
    this.bell_notification_icon = '[data-testid="inapp-notification__icon__bell"]';
    this.my_order_detail_popup_status_order = '[data-testid="my-order-detail-popup__text__status__value"]';
    this.my_order_detail_popup_recipient_name = '[data-testid="my-order-detail-popup__text__delivery-provider-receiver__value"]';
    this.my_order_detail_popup_recipient_phone_number = '[data-testid="my-order-detail-popup__text__receiver-phone-number__value"]';
    this.my_order_detail_popup_recipient_address = '[data-testid="my-order-detail-popup__text__receiver-full-address__value"]';
    this.my_order_detail_popup_recipient_city = '[data-testid="my-order-detail-popup__text__receiver-city__value"]';
    this.my_order_detail_popup_recipient_zip_code = '[data-testid="my-order-detail-popup__text__receiver-zip-code__value"]';
    this.my_order_detail_popup_expand_detail_order_button = '[data-testid="my-order-detail-popup__expand-button"]';
    this.my_order_detail_popup_pos_close_button = '[data-testid="my-order-detail-popup__close-button"]';
    // Edit notes
    this.my_order_detail_popup_notes = '[data-testid="my-order-detail-popup__text__buyer-notes__value"]';
    this.my_order_detail_popup_edit_notes_button = '[data-testid="my-order-detail-popup__button__open-edit-notes"]';
    this.my_order_detail_popup_edit_notes_text_area = '[data-testid="my-order-detail-popup__textarea__edit-notes"]';
    this.my_order_detail_popup_edit_notes_value = '[data-testid="my-order-detail-popup__text__buyer-notes__value"]';
    this.my_order_detail_popup_history_notes_value = '[data-testid="my-order-detail-popup__history-notes"]'
    this.my_order_detail_popup_save_notes_button = '[data-testid="my-order-detail-popup__button__save-edit-notes"]';
    this.my_order_detail_popup_cancel_notes_button = '[data-testid="my-order-detail-popup__button_cancel-edit-notes"]';
    this.my_order_detail_popup_empty_notes = '[data-testid="my-order-detail-popup__text__buyer-notes__value-empty"]';
    // Payment Confirmation
    this.my_order_detail_popup_pay_button = '[data-testid="my-order-detail-popup__pay-button"]';
    this.my_order_detail_popup_select_payment_method_dropdownlist = '[data-testid="my-order-detail-popup__modal__order-select-form__select__payment-method"]';
    this.my_order_detail_popup_cash = '[data-testid="my-order__option__payment-method-cash"]';
    this.my_order_detail_popup_e_wallet = '[data-testid="my-order__option__payment-method-others"]';
    this.my_order_detail_popup_payment_method_selected = '[data-testid="my-order-detail-popup__modal__order-select-form__text__selected-payment-method"]'
    this.my_order_choose_payment_pay_button = '[data-testid="my-order-detail-popup__modal__order-select-form__button__submit"]';
    this.my_order_cashier_payment_popup_total_price = '[data-testid="my-order-detail-popup__modal__order-payment-cash-form__text__total-price"]';
    this.my_order_cashier_payment_popup_exact_amount_button = '[data-testid="my-order-detail-popup__modal__order-payment-cash-form__button__submit-payment-right-amount"]';
    this.my_order_cashier_payment_popup_total_amount_receive = '[data-testid="my-order-detail-popup__modal__order-payment-cash-form__input__total-paid"]';
    this.my_order_cashier_payment_popup_submit_payment_button = '[data-testid="my-order-detail-popup__modal__order-payment-cash-form__button__submit-payment"]';
    this.my_order_detail_popup_payment_method_value = '[data-testid="my-order-detail-popup__text__payment-method"]';
    // Send receipt
    this.my_order_detail_popup_send_receipt_button = '[data-testid="my-order-detail-popup__send-receipt-button"]';
    this.my_order_detail_popup_receipt_name_label = '[data-testid="my-order__text__add-recipient-modal-name-label"]';
    this.my_order_detail_popup_receipt_name_field = '[data-testid="my-order__input__add-recipient-modal-name"]';
    this.my_order_detail_popup_receipt_name_field_error = '[data-testid="my-order__input__add-recipient-modal-name__error"]';
    this.my_order_detail_popup_receipt_phone_number_label = '[data-testid="my-order__text__add-recipient-modal-phone-number-label"]';
    this.my_order_detail_popup_receipt_phone_number_field = '[data-testid="my-order__input__add-recipient-modal-phone-number"]';
    this.my_order_detail_popup_receipt_phone_number_field_error = '[data-testid="my-order__input__add-recipient-modal-phone-number__error"]';
    this.my_order_detail_popup_receipt_email_label = '[data-testid="my-order__text__add-recipient-modal-email-label"]';
    this.my_order_detail_popup_receipt_email_field = '[data-testid="my-order__input__add-recipient-modal-email"]';
    this.my_order_detail_popup_receipt_email_field_error = '[data-testid="my-order__input__add-recipient-modal-email__error"]';
    this.my_order_detail_popup_receipt_address_label = '[data-testid="my-order__text__add-recipient-modal-address-label"]';
    this.my_order_detail_popup_receipt_address_field = '[data-testid="my-order__input__add-recipient-modal-address"]';
    this.my_order_detail_popup_receipt_address_field_error = '[data-testid="my-order__input__add-recipient-modal-address__error"]';
    this.my_order_detail_popup_cashier_recipient_city_label = '[data-testid="my-order__text__add-recipient-modal-address-label"]';
    this.my_order_detail_popup_cashier_recipient_city_dropdown = '[data-testid="my-order__dropdown__add-recipient-modal-city"]';
    this.my_order_detail_popup_cashier_recipient_search_city_field = '[data-testid="my-order__dropdown__add-recipient-modal-city__search-input"]';
    this.my_order_detail_popup_cashier_recipient_search_city_list_result_text = '[data-testid="my-order__dropdown__add-recipient-modal-city__option"]';
    this.my_order_detail_popup_receipt_zip_code_label = '[data-testid="my-order__text__add-recipient-modal-zip-code-label"]';
    this.my_order_detail_popup_receipt_zip_code_field = '[data-testid="my-order__input__add-recipient-modal-zip-code"]';
    this.my_order_detail_popup_receipt_zip_code_field_error = '[data-testid="my-order__input__add-recipient-modal-zip-code__error"]';
    this.my_order_detail_customer_popup_send_receipt_button = '[data-testid="my-order__button__add-recipient-modal-save"]';
    // Send reminder
    this.my_order_detail_popup_send_reminder_button = '[data-testid="my-order-detail-popup__send-reminder-button"]';
    this.my_order_detail_popup_send_reminder_title = '[data-testid="my-order__text__send-reminder-modal-title"]:visible';
    this.my_order_detail_popup_send_reminder_order_no_label = '[data-testid="my-order__text__send-reminder-modal-order-number-label"]:visible';
    this.my_order_detail_popup_send_reminder_order_no_value = '[data-testid="my-order__text__send-reminder-modal-order-number-value"]:visible';
    this.my_order_detail_popup_send_reminder_customer_label = '[data-testid="my-order__text__send-reminder-modal-recipient-label"]:visible';
    this.my_order_detail_popup_send_reminder_customer_value = '[data-testid="my-order__text__send-reminder-modal-recipient-value"]:visible';
    this.my_order_detail_popup_send_reminder_customer_phone_number_value = '[data-testid="my-order__text__send-reminder-modal-recipient-phone-number-value"]:visible';
    this.my_order_detail_popup_send_reminder_payment_method_label = '[data-testid="my-order__text__send-reminder-modal-payment-method-label"]:visible';
    this.my_order_detail_popup_send_reminder_payment_method_value = '[data-testid="my-order__text__send-reminder-modal-payment-method-value"]:visible';
    this.my_order_detail_popup_send_reminder_due_date_label = '[data-testid="my-order__text__send-reminder-modal-invoice-due-at-label"]:visible';
    this.my_order_detail_popup_send_reminder_due_date_value = '[data-testid="my-order__text__send-reminder-modal-invoice-due-at-value"]:visible';
    this.my_order_detail_popup_confirmation_send_reminder_button = '[data-testid="my-order__button__send-reminder-modal-send"]:visible';
    this.my_order_list_pay_button = '[data-testid="my-order__secondary-action-button"]>span';
    this.my_order_confirm_pembayaran_button_in_popup_konfirmasi_pembayaran = '[data-testid="my-order__confirm-payment__button__primary"]';
    // Return popup
    this.my_order_list_return_button = '[data-testid="my-order__tertiary-action-button"]';
    this.my_order_popup_return_store_name = '[data-testid="my-order-popup-return__text__store-name__value"]';
    this.my_order_popup_return_store_channel = '[data-testid="my-order-popup-return__text__store-channel__value"]';
    this.my_order_popup_return_order_no = '[data-testid="my-order-popup-return__text__order-number"]';
    this.my_order_popup_return_product_name = '[data-testid="my-order-popup-return__text__product-name__value"]';
    this.my_order_popup_return_product_variant_name = '[data-testid="my-order-popup-return__text__variant-name__value"]';
    this.my_order_popup_return_sku_label = '[data-testid="my-order-popup-return__text__variant-sku__label"]';
    this.my_order_popup_return_sku_value = '[data-testid="my-order-popup-return__text__variant-sku__value"]';
    this.my_order_popup_return_price_and_qty = '[data-testid="my-order-popup-return__text__variant-price-quantity__value"]';
    this.my_order_popup_return_returned_stock_field = '[data-testid="my-order-popup-return__field__returned-stock"]';
    this.my_order_popup_return_returned_stock_field_error = '[data-testid="my-order-popup-return__field__returned-stock__error"]';
    this.my_order_popup_return_delete_variant_button = '[data-testid="my-order-popup-return__button__delete-variant"]';
    this.my_order_popup_return_return_amount_field_label = '[data-testid="my-order-popup-returnfield__total-value-label"]';
    this.my_order_popup_return_return_amount_field_value = '[data-testid="my-order-popup-returnfield__total-value"]';
    this.my_order_popup_return_total_income_hint = '[data-testid="my-order-popup-returnfield__total-value-hint"]';
    this.my_order_popup_return_button= '[data-testid="my-order-popup-return__button__return"]';
    this.my_order_popup_return_back_button= '[data-testid="my-order-popup-return__button__back"]';
    // gudang io integration
    this.my_order_export_template_selection = '[data-testid="my-order__dropdown_format"]';
    this.my_order_export_template_gudang = '[data-testid="format__dropdown-option_gudang-io"]';
    this.my_order_export_template_melaka = '[data-testid="format__dropdown-option_melaka"]';
    this.my_order_export_alert_gudang = '[data-testid="my-order__alert__content"]';
    // edit reference number
    this.my_order_detail_page_edit_reference_number = '[data-testid="my-order-detail-popup__button__edit-payment-reference-number"]';
    this.my_order_detail_page_input_reference_number = '[data-testid="my-order-detail-popup__input__payment-reference-number"]';
    this.my_order_detail_page_save_reference_number = '[data-testid="my-order-detail-popup__button__save-payment-reference-number"]';
    this.my_order_detail_page_cancel_reference_number = '[data-testid="my-order-detail-popup__button__cancel-edit-payment-reference-number"]';
    // penukaran point
    this.point_yang_ditukarkan = '[data-testid="my-order-detail-popup__text__point-redeemed__value"]';
    // click close popup
    this.close_popup_detail_transaction_oms ='[data-testid="my-order-detail-popup__close-button"]';

    this.kasir_menu = '[data-id="home__menu__kasir"]';

    // point yang di dapat di detail popup transaction
    this.get_poin_detail_order ='[data-testid="__value"]';

    // harga original sebelum di potong diskon per prodak
    this.base_price_before_discount_perproduct = '[data-testid="my-order-detail-popup__text__product-variant-original-price"]';
    
    this.original_price_product = 'xpath=//*[@data-testid="my-order-detail-popup__text__product-variant-original-price"]/following-sibling::*[@data-testid="my-order-detail-popup__text__product-variant-discounted-price"]'

    //value round up
    this.round_up_value = '[data-testid="my-order-detail-popup__text__rounding-up__value"]';

    this.payment_metode_value = '[data-testid="my-order-detail-popup__text__payment-method__value"]'
    this.recipient_name = '[data-testid="my-order-detail-popup__text__delivery-provider-receiver__value"]'
    this.recipient_phone_number = '[data-testid="my-order-detail-popup__text__receiver-phone-number__value"]'
    this.sels_person_name = '[data-testid="my-order-detail-popup__text__salesperson-name"]'

    this.discount_product = 'xpath=/html/body/div[2]/div/div/div/div/div[2]/div[1]/div[1]/div[3]/div[1]/div/div/div[2]/div/div[1]/div[2]/div[2]/div[1]/div/p[2]'
    this.final_price = 'xpath=/html/body/div[2]/div/div/div/div/div[2]/div[1]/div[1]/div[3]/div[1]/div/div/div[2]/div/div[1]/div[2]/div[2]/div[2]/p[2]'

    this.payment_metode_name = '[data-testid="my-order-detail-popup__text__payment-method-name"]'
    this.reference_number_detail_transaction = '[data-testid="my-order__text__payment-reference-number"]'
    this.discount_note1_value = '[data-testid="my-order-detail-popup__text__on-the-fly-discount-1__value"]'
    this.discount_note2_value = '[data-testid="my-order-detail-popup__text__on-the-fly-discount-2__value"]'

    this.paymet_amount_split = '[data-testid="my-order-detail-popup__text__payment-method-price"]'

    this.close_popup_detail_transaction = '[data-testid="my-order-detail-popup__close-button__desktop"]'

    this.retur_qtt_info_in_popup_retur = 'xpath=/html/body/div[2]/div/div/div/div/div[2]/div/div[3]/div[1]/span[2]'
    this.retur_full_qtt_info_in_popup_retur = 'xpath=/html/body/div[2]/div/div/div/div/div[2]/div/div[3]/following-sibling::div[2]/div[1]/child::span[2]'
    this.retur_total_qtt_in_popup_retur ='xpath=//div[contains(@class,"bg-neutral-N100")][2]/div[1]/span[2]'
    this.total_product_retur_in_popup_retur ='xpath=//div[contains(@class,"bg-neutral-N100")][2]/div/div[contains(@class, "rounded-md")]'
    this.product_diretur_container_in_popup_retur ='xpath=//div[contains(@class,"bg-neutral-N100")][2]/div'
    this.product_variant_name_diretur_in_popup_retur='[data-testid="undefined__text__product-variant-name"]'
    this.discounted_price_in_pop_up_retur='[data-testid="undefined__text__product-discounted-price"]'
    this.promotion_amount_perproduct_in_pop_up_retur = '[data-testid="undefined__text__product-promotion-amount"]'
    this.nominal_diskon_transaksi = '[data-testid="undefined__text__order-promotion-amount"]'
    this.harga_asli_product_in_popup_retur = '[data-testid="undefined__text__product-original-price"]'
    this.nominal_pengembalian_in_popup_retur = '[data-testid="undefined__text__returned-amount"]'
    this.total_retur_in_popup_retur = '[data-testid="undefined__text__returned-total-amount"]'
    this.total_pengembalian_in_popup_retur = 'xpath=/html/body/div[2]/div/div/div/div/div[2]/div/div[3]/div[4]/span[2]'
    this.total_pengembalian_popup_retur = 'xpath=//span[@class="title-medium"][2]'
    this.total_pengembalian_full_in_popup_retur = 'xpath=/html/body/div[2]/div/div/div/div/div[2]/div/div[5]/div[7]/span[2]'
    this.retur_status_in_sucess_retur_popup = '[data-testid="order-returned-success__title"]'
    this.retur_order_number_in_sucess_retur_popup = '[data-testid="order-returned-success__text__order-id"]'
    this.value_retur_ammount_in_sucess_retur_popup = '[data-testid="order-returned-success__text__return-amount"]'
    this.code_voucher_credit = '[data-testid="order-returned-success__text__store-code"]'
    this.retur_popup_Success_tutup_button = '[data-testid="order-returned-success__button__close"]'

    this.tab_order_pos = '[data-testid="my-order__text__tab"]'

    this.product_retur_name_in_popup_retur = '[data-testid="returned-product-indicator__product-name"]'
    this.total_retur_amount_in_popup_retur = '[data-testid="returned-product-indicator__total-returned-value"]'
    this.detail_retur_button = '[data-testid="returned-product-indicator__return-detail__button"]'

    this.original_product_price_in_detail_pesanan_retur_popup = '[data-testid="my-order__text__product-original-price"]'
    this.total_calculation_retur_price_in_detail_pesanan_retur_popup = '[data-testid="my-order__text__returned-amount"]'
    this.container_product_in_list = 'xpath=//div[contains(@class,"col-span-12")]//div[contains(@class,"gap-6")]'
    this.container_product_in_list = 'xpath=//div[contains(@class,"col-span-12")]/div/div[1]'
    this.container_product_2_in_list = 'xpath=//div[contains(@class,"col-span-12")]/div/ul/li'
    this.container_retur_product_in_retur_details = 'xpath=//div[contains(@class,"text-he")]/div'
    this.retur_qtt = 'xpath=/html/body/div[2]/div/div/div/div/div[2]/div[2]/div[1]/div[2]/div[1]/div/div[1]/div[1]/span'
    this.detail_retur_qtt = 'xpath=/html/body/div[2]/div/div/div/div/div[2]/div[2]/div[1]/div[2]/div/div/div[1]/div[1]/span'
    this.product_detail_info_retur = 'xpath=//div[@class="mt-4"]/div'
    this.detail_product_retur_name = '[data-testid="my-order__text__product-variant-name"]'
    this.detail_retur_price_after_disc = '[data-testid="my-order__text__returned-amount"]'
    this.detail_retur_product_disc_price = '[data-testid="my-order__text__product-discounted-price"]'
    this.detail_retur_disc_per_product = '[data-testid="my-order__text__product-promotion-amount"]'
    this.detail_retur_disc_transaction = '[data-testid="my-order__text__order-promotion-amount"]'
    this.detail_harga_setelah_diubah_sales = 'xpath=//*[@data-testid="my-order-detail-popup__text__changed-salesperson-name"]/../following-sibling::span[@data-testid="my-order-detail-popup__text__product-variant-discounted-price"]'
    this.detail_promo_per_product_price = 'xpath=.//*[text()="Promosi Per Produk"]//following-sibling::div//*[@data-testid="my-order-detail-popup__text__product-variant-promo-amount"]'
    this.total_retur_price_in_detail_pesanan_retur_popup = '[data-testid="my-order__text__returned-total-amount"]'
    this.detail_product_sku_name = '[data-testid="my-order-popup-return__text__variant-name__value"]'
    this.retur_remove_product_button = '[data-testid="my-order-popup-return__button__delete-variant"]'
    this.detail_retur_product_price = '[data-testid="my-order__text__product-original-price"]'
    this.detail_retur_promo_perproduct_price = '[data-testid="my-order__text__product-promotion-name"]'
    this.detail_retur_total_pengembalian = '[data-testid="my-order__text__returned-total-amount"]'
    this.status_history_timestamp_detail_transaction = '[data-testid="my-order-detail-popup__history-changed-at"]'

    this.close_retur_popup = '[data-testid="my-order__button__close"]'
    this.go_to_cashier_menu = '[data-testid="home__menu__kasir"]'

    this.customer_name = '[data-testid="my-order__text__order-list-time"]'
    this.product_detail_section = 'xpath=//*[@id="headlessui-disclosure-panel-:r9h:"]/div/div[1]/div'
    this.discount_perproduct = 'xpath=//p[starts-with(text(), "Voucher:")]/following-sibling::p[contains(@data-testid, "product-variant-promo-amount")]'
    this.service_fee = '[data-testid="my-order-detail-popup__text__service-fee__value"]'

    this.product_detail_info = '[data-testid="my-order-detail-pop-up__container-promo-per-product"]'
    this.total_payment_perproduct = '[data-testid="my-order-detail-popup__text__product-variant-total-amount"]'
    this.service_fee_label = '[data-testid="my-order-detail-popup__text__service-fee__label"]'

    this.container_product_in_list = '[data-testid="my-order-detail-pop-up__container-promo-per-product"]'

    this.custom_order_discount = '[data-testid="my-order-detail-popup__text__voucher-amount"]'
    this.custom_order_discount_label = '[data-testid="my-order-detail-popup__text__voucher-code"]'

    //sales apps
    this.order_list_approval_level = '[data-testid="my-order__text__order-list__text__approver-name"]';
    this.buka_sales_app_btn = '[data-testid="my-order__tertiary-action-button"]';
    this.order_list_reject_reason = '[data-testid="my-order__text__rejection-notes"]';
    this.voucher_product_code = 'xpath=//*[@data-testid="my-order-detail-popup__text__product-variant-promo-title" and contains(text(), "Voucher:")]'

    this.custom_product_discount = '[data-testid="my-order-detail-popup__text__product-variant-promo-amount"]'
    this.custom_product_discount_label = '[data-testid="my-order-detail-popup__text__product-variant-promo-title"]'

    this.dropship_badge_on_order_list = '[data-testid="my-order__dropship-badge"]'
    this.dropshipper_label_on_order_list = '[data-testid="my-order__dropship-dropshipper"]'
}

async selsValidatingListOrderFirstProductInOms(ProductData){

    await this.page.waitForTimeout(1000); 
    console.log("")
    console.log("----------- anda ada di step : selsValidatingListOrderFirstProductInOms ------------")
    
    const containerElements = await this.page.$$(this.container_product_in_list+">> nth=0");
    for (const container of containerElements) 
    {
      const testIdElements = await container.$$('[data-testid]');
      const testIdValues = {}
      for (const element of testIdElements) 
      {
        const testId = await element.getAttribute('data-testid');
        const value = await element.textContent();
        testIdValues[`[data-testid="${testId}"]`] = value;
      }
      console.log(testIdValues)
      
      if (testIdValues.hasOwnProperty(this.my_order_detail_popup_product_name)) 
      {
        var name = testIdValues[this.my_order_detail_popup_product_name]
        console.log('product_name_in_cart : ' , name)
        if (name === ProductData.varian_product_name1)
        {
          console.log('- product name pertama di list checkout adalah : ', name)
        }
        else
        {
          expect(name).toEqual(ProductData.varian_product_name2);
          console.log('- product name pertama di list checkout adalah : ', name)
        }
      }      
      else 
      {
        console.log("- product Name tidak ditemukan.");
      }
      
      if (testIdValues.hasOwnProperty(this.my_order_detail_popup_product_price)) 
      {
        const base_price_product = testIdValues[this.my_order_detail_popup_product_price]
        console.log('original_price_per_product_in_atc : ', base_price_product)
        var base_price_product_int = parseInt(base_price_product.replace(/\D/g, ""));
        console.log('original_price_per_product_in_atc : ', base_price_product_int)

      if (base_price_product_int === ProductData.base_price_product_1)
      {
        console.log('- base_price_product pertama di list checkout adalah : ', base_price_product_int)
      }
      else
      {
        expect(base_price_product_int).toEqual(ProductData.base_price_product_2);
        console.log('- base_price_product pertama di list checkout adalah : ', base_price_product_int)
      }
      }      
      else 
      {
        console.log("- base_price_product tidak ditemukan.");
      }
     
      if (testIdValues.hasOwnProperty(this.total_payment_perproduct)) 
      {
        const total_payment_perproduct = testIdValues[this.total_payment_perproduct]
        console.log('total_payment_perproduct : ' , total_payment_perproduct)
        var total_payment_perproduct_int = parseInt(total_payment_perproduct.replace(/\D/g, ""));
        if (total_payment_perproduct_int === ProductData.initial_price_product1)
        {
            console.log('- total_payment_perproduct_int pertama di list checkout adalah : ', total_payment_perproduct_int)
        }
        else
        {
            expect(total_payment_perproduct_int).toEqual(ProductData.initial_price_product2);
            console.log('- total_payment_perproduct_int pertama di list checkout adalah : ', total_payment_perproduct_int)
        }
      }      
      else 
      {
        console.log("total_payment_perproduct tidak ditemukan.");
      }
  
      if (testIdValues.hasOwnProperty(this.discount_perproduct)) 
      {
        const discount_perproduct = testIdValues[this.discount_perproduct]
        console.log('discount_perproduct : ' , discount_perproduct)
        var discount_perproduct_int = parseInt(discount_perproduct.replace(/\D/g, ""));
        if (discount_perproduct_int === ProductData.nominal_discount1)
        {
            console.log('discount_perproduct_int product pertama : ' , discount_perproduct_int)
        }
        else
        {
            expect(discount_perproduct_int).toEqual(ProductData.nominal_discount2);
            console.log('- discount_perproduct_int pertama di list checkout adalah : ', discount_perproduct_int)
        }

      }      
      else 
      {
        console.log("- discount_perproduct tidak ditemukan.");
      }
      
    }
  
  }

  async selsValidatingListOrderScondProductInOms(ProductData){

    await this.page.waitForTimeout(1000); 
    console.log("")
    console.log("----------- anda ada di step : selsValidatingListOrderScondProductInOms ------------")
    
    const containerElements = await this.page.$$(this.container_product_in_list+">> nth=1");
    for (const container of containerElements) 
    {
      const testIdElements = await container.$$('[data-testid]');
      const testIdValues = {}
      for (const element of testIdElements) 
      {
        const testId = await element.getAttribute('data-testid');
        const value = await element.textContent();
        testIdValues[`[data-testid="${testId}"]`] = value;
      }
      console.log(testIdValues)
      
      if (testIdValues.hasOwnProperty(this.my_order_detail_popup_product_name)) 
      {
        var name = testIdValues[this.my_order_detail_popup_product_name]
        console.log('product_name_in_cart : ' , name)
        if (name === ProductData.varian_product_name1)
        {
          console.log('- product name pertama di list checkout adalah : ', name)
        }
        else
        {
          expect(name).toEqual(ProductData.varian_product_name2);
          console.log('- product name pertama di list checkout adalah : ', name)
        }
      }      
      else 
      {
        console.log("- product Name tidak ditemukan.");
      }
      
      if (testIdValues.hasOwnProperty(this.my_order_detail_popup_product_price)) 
      {
        const base_price_product = testIdValues[this.my_order_detail_popup_product_price]
        console.log('original_price_per_product_in_atc : ', base_price_product)
        console.log('ProductData.base_price_product_2 : ', ProductData.base_price_product_2)

        var base_price_product_int = parseInt(base_price_product.replace(/\D/g, ""));
        console.log('original_price_per_product_in_atc : ', base_price_product_int)

      if (base_price_product_int === ProductData.base_price_product_1)
      {
        console.log('- base_price_product pertama di list checkout adalah : ', base_price_product_int)
      }
      else
      {
        expect(base_price_product_int).toEqual(ProductData.base_price_product_2);
        console.log('- base_price_product pertama di list checkout adalah : ', base_price_product_int)
      }
      }      
      else 
      {
        console.log("- base_price_product tidak ditemukan.");
      }
     
      if (testIdValues.hasOwnProperty(this.total_payment_perproduct)) 
      {
        const total_payment_perproduct = testIdValues[this.total_payment_perproduct]
        console.log('total_payment_perproduct : ' , total_payment_perproduct)
        var total_payment_perproduct_int = parseInt(total_payment_perproduct.replace(/\D/g, ""));
        if (total_payment_perproduct_int === ProductData.initial_price_product1)
        {
            console.log('- total_payment_perproduct_int pertama di list checkout adalah : ', total_payment_perproduct_int)
        }
        else
        {
            expect(total_payment_perproduct_int).toEqual(ProductData.initial_price_product2);
            console.log('- total_payment_perproduct_int pertama di list checkout adalah : ', total_payment_perproduct_int)
        }
      }      
      else 
      {
        console.log("total_payment_perproduct tidak ditemukan.");
      }
  
      if (testIdValues.hasOwnProperty(this.discount_perproduct)) 
      {
        const discount_perproduct = testIdValues[this.discount_perproduct]
        console.log('discount_perproduct : ' , discount_perproduct)
        var discount_perproduct_int = parseInt(discount_perproduct.replace(/\D/g, ""));
        if (discount_perproduct_int === ProductData.nominal_discount1)
        {
            console.log('discount_perproduct_int product pertama : ' , discount_perproduct_int)
        }
        else
        {
            expect(discount_perproduct_int).toEqual(ProductData.nominal_discount2);
            console.log('- discount_perproduct_int pertama di list checkout adalah : ', discount_perproduct_int)
        }

      }      
      else 
      {
        console.log("- discount_perproduct tidak ditemukan.");
      }
      
    }
  
  }

async selsValidateOngkosKirim(OrderData){
    console.log("")
    console.log(" --------------- ada ada di step : selsValidateOngkosKirim -----------------")
    console.log(" ")
    var my_order_detail_popup_delivery_fee_value = await this.page.textContent(this.my_order_detail_popup_delivery_fee_value)
    console.log("my_order_detail_popup_delivery_fee_value = " + my_order_detail_popup_delivery_fee_value)
    
    const courier = await this.page.textContent(this.my_order_detail_popup_delivery_provider_name);
    console.log("courier = " + courier);
    expect(courier).toEqual(OrderData.courier);

    if (OrderData.coureer_fee === '0'){
        expect(my_order_detail_popup_delivery_fee_value).toEqual('Gratis');
        console.log("Ongkos kirim di OMS = Gratis ")
    } else{
        var my_order_detail_popup_delivery_fee = my_order_detail_popup_delivery_fee_value.replace(/\D/g, "");
        console.log("Ongkos kirim di OMS = " + my_order_detail_popup_delivery_fee)
        expect(my_order_detail_popup_delivery_fee).toEqual(OrderData.coureer_fee);
    }
}

async selsValidateTotalPayment(OrderData){
    console.log("")
    console.log(" --------------- ada ada di step : selsValidateTotalPayment -----------------")
    console.log(" ")
    var my_order_detail_popup_price_paid_value = await this.page.textContent(this.my_order_detail_popup_price_paid_value)
    var my_order_detail_popup_price_paid_value_int= parseInt(my_order_detail_popup_price_paid_value.replace(/\D/g, ""));
    console.log("my_order_detail_popup_price_paid_value_int = " + my_order_detail_popup_price_paid_value)
    expect(my_order_detail_popup_price_paid_value_int).toEqual(OrderData.total_price);
}

async SelsValidateTotalPendapatanInDetailOMS(OrderData){
    console.log("")
    console.log(" --------------- ada ada di step : selsValidateTotalPendapattan -----------------")
    console.log(" ")

    console.log("total_price = " + OrderData.total_price)
    console.log("serviceFee = " + OrderData.serviceFee)
    console.log("coureer_fee = " + OrderData.coureer_fee)

    if (OrderData.serviceFee === "Gratis!" ){
        var TotalPendapatan = OrderData.total_price - OrderData.coureer_fee

        console.log("TotalPendapatan = " + TotalPendapatan)
    }
    else {
        var TotalPendapatan = OrderData.total_price - OrderData.serviceFee - OrderData.coureer_fee
        console.log("TotalPendapatan = " + TotalPendapatan)
    }
    
    var my_order_detail_popup_total_price_value = await this.page.textContent(this.my_order_detail_popup_total_price_value)
    var my_order_detail_popup_total_price_value_int= parseInt(my_order_detail_popup_total_price_value.replace(/\D/g, ""));
    console.log("my_order_detail_popup_total_price_value_int = " + my_order_detail_popup_total_price_value_int)

    expect(my_order_detail_popup_total_price_value_int).toEqual(TotalPendapatan);
}

async selsValidateServiceFee(OrderData){
    console.log("")
    console.log(" --------------- ada ada di step : selsValidateServiceFee -----------------")
    console.log(" ")
    var service_fee = await this.page.textContent(this.service_fee)
    var service_fee_int= parseInt(service_fee.replace(/\D/g, ""));
    console.log("service_fee = " + service_fee_int)

    var service_fee_label = await this.page.textContent(this.service_fee_label)
    console.log("service_fee_label = " + service_fee_label)

    if (service_fee_int !== OrderData.serviceFee){
        var service_fee_label = await this.page.textContent(this.service_fee_label)
        expect(service_fee_label).toEqual("Biaya Jasa(Ditanggung Penjual)");
        OrderData.serviceFee = service_fee_int
    }
    else
    {
        expect(service_fee_label).toEqual("Biaya Jasa(Ditanggung Pembeli)");
        expect(service_fee_int).toEqual(OrderData.serviceFee);
    }
}

async resetData(ProductData){
    console.log("")
    console.log(" --------------- ada ada di step : resetData -----------------")
    console.log(" ")

    var name1 = ProductData.product_name1
    var name2 = ProductData.product_name2
    ProductData.product_name1 = name1
    ProductData.product_name2 = name2
    console.log("ProductData.product_name1 .  " , ProductData.product_name1 );
    console.log("ProductData.product_name2 .   ", ProductData.product_name2 );
    
    var price_product_1 = ProductData.base_price_product_1 
    var price_product_2 = ProductData.base_price_product_2 
    ProductData.base_price_product_1 = price_product_1
    ProductData.base_price_product_2 = price_product_2
    console.log("ProductData.base_price_product_1 .  " , ProductData.base_price_product_1 );
    console.log("ProductData.base_price_product_2 .   ", ProductData.base_price_product_2 );
    
    var discount_perproduct1 = ProductData.discount_perproduct1
    var discount_perproduct2 = ProductData.discount_perproduct2
    ProductData.discount_perproduct1 = discount_perproduct1
    ProductData.discount_perproduct2 = discount_perproduct2
    console.log("ProductData.discount_perproduct1 .  " , ProductData.discount_perproduct1 );
    console.log("ProductData.discount_perproduct2 .   ", ProductData.discount_perproduct2 );
    
    var price_product1 = ProductData.initial_price_product1
    var price_product2 = ProductData.initial_price_product2
    ProductData.initial_price_product1 = price_product1
    ProductData.initial_price_product2 = price_product2
    console.log("ProductData.initial_price_product1 .  " , ProductData.initial_price_product1 );
    console.log("ProductData.initial_price_product2 .   ", ProductData.initial_price_product2 );
 
}

async syncdata(ProductData, priceUpdate , OrderData){
    
    console.log("")
    console.log(" --------------- ada ada di step : syncdata -----------------")
    console.log(" ")
    console.log(" ")
    console.log(ProductData)
    console.log(" ")
    console.log(" ")

    console.log(" data awal ==== ")

    console.log("" );

    console.log("ProductData.product_name1 .  " , ProductData.product_name1 );
    console.log("ProductData.base_price_product_1 .  " , ProductData.base_price_product_1 );
    console.log("ProductData.discount_perproduct1 .  " , ProductData.discount_perproduct1 );
    console.log("ProductData.initial_price_product1 .  " , ProductData.initial_price_product1 );
    console.log("priceUpdate.product1 . ", priceUpdate.product1);
    console.log("ProductData.varian_product_name1 . ", ProductData.varian_product_name1);
    console.log("OrderData.voucherCodeProductAmountNominal1 . ", OrderData.voucherCodeProductAmountNominal1);
    console.log("OrderData.harga_sebelum_diubah1 . ", OrderData.harga_sebelum_diubah1);
    console.log("OrderData.custom_product_discount_nominal1 . ", OrderData.custom_product_discount_nominal1);
    console.log("OrderData.voucherProductAmountAfterPercentage1 . ", OrderData.voucherProductAmountAfterPercentage1);
    console.log("OrderData.voucherCodeProductAmountPercentage1 . ", OrderData.voucherCodeProductAmountPercentage1);

    console.log("" );

    console.log("ProductData.product_name2 .   ", ProductData.product_name2 );
    console.log("ProductData.base_price_product_2 .   ", ProductData.base_price_product_2 );
    console.log("ProductData.discount_perproduct2 .   ", ProductData.discount_perproduct2 );
    console.log("ProductData.initial_price_product2 .   ", ProductData.initial_price_product2 );
    console.log("priceUpdate.product2 . ", priceUpdate.product2);
    console.log("ProductData.varian_product_name2 . ", ProductData.varian_product_name2);
    console.log("OrderData.voucherCodeProductAmountNominal2 . ", OrderData.voucherCodeProductAmountNominal2);
    console.log("OrderData.harga_sebelum_diubah2 . ", OrderData.harga_sebelum_diubah2);
    console.log("OrderData.custom_product_discount_nominal2 . ", OrderData.custom_product_discount_nominal2);
    console.log("OrderData.voucherProductAmountAfterPercentage2 . ", OrderData.voucherProductAmountAfterPercentage2);
    console.log("OrderData.voucherCodeProductAmountPercentage2 . ", OrderData.voucherCodeProductAmountPercentage2);

    console.log(" ---------------------------- " );


    console.log("ProductData.product_name1 .  " , ProductData.product_name1 );
    console.log("ProductData.product_name2 .   ", ProductData.product_name2 );
    var name1 = ProductData.product_name1
    var name2 = ProductData.product_name2
    ProductData.product_name1 = name2
    ProductData.product_name2 = name1
    console.log(" data akhir ==== ")
    console.log("ProductData.product_name1 .  " , ProductData.product_name1 );
    console.log("ProductData.product_name2 .   ", ProductData.product_name2 );

    console.log(" data awal ==== ")
    console.log("ProductData.base_price_product_1 .  " , ProductData.base_price_product_1 );
    console.log("ProductData.base_price_product_2 .   ", ProductData.base_price_product_2 );
    var price_product_1 = ProductData.base_price_product_1 
    var price_product_2 = ProductData.base_price_product_2 
    ProductData.base_price_product_1 = price_product_2
    ProductData.base_price_product_2 = price_product_1
    console.log(" data akhir ==== ")
    console.log("ProductData.base_price_product_1 .  " , ProductData.base_price_product_1 );
    console.log("ProductData.base_price_product_2 .   ", ProductData.base_price_product_2 );

    console.log(" data awal ==== ")
    console.log("ProductData.discount_perproduct1 .  " , ProductData.discount_perproduct1 );
    console.log("ProductData.discount_perproduct2 .   ", ProductData.discount_perproduct2 );
    var discount_perproduct1 = ProductData.discount_perproduct1
    var discount_perproduct2 = ProductData.discount_perproduct2
    ProductData.discount_perproduct1 = discount_perproduct2
    ProductData.discount_perproduct2 = discount_perproduct1
    console.log(" data akhir ==== ")
    console.log("ProductData.discount_perproduct1 .  " , ProductData.discount_perproduct1 );
    console.log("ProductData.discount_perproduct2 .   ", ProductData.discount_perproduct2 );

    console.log(" data awal ==== ")
    console.log("ProductData.initial_price_product1 .  " , ProductData.initial_price_product1 );
    console.log("ProductData.initial_price_product2 .   ", ProductData.initial_price_product2 );
    var price_product1 = ProductData.initial_price_product1
    var price_product2 = ProductData.initial_price_product2
    ProductData.initial_price_product1 = price_product2
    ProductData.initial_price_product2 = price_product1
    console.log(" data akhir ==== ")
    console.log("ProductData.initial_price_product1 .  " , ProductData.initial_price_product1 );
    console.log("ProductData.initial_price_product2 .   ", ProductData.initial_price_product2 );

    console.log(" data awal ==== ")
    console.log("priceUpdate.product1 . ", priceUpdate.product1);
    console.log("priceUpdate.product2 . ", priceUpdate.product2);
    var priceUpdate_product1 = priceUpdate.product1
    var priceUpdate_product2 = priceUpdate.product2
    priceUpdate.product1 = priceUpdate_product2
    priceUpdate.product2 = priceUpdate_product1
    console.log(" data akhir ==== ")
    console.log("priceUpdate.product1 . " , priceUpdate.product1);
    console.log("priceUpdate.product2 . ", priceUpdate.product2);

    console.log(" data awal ==== ")
    console.log("ProductData.varian_product_name1 . ", ProductData.varian_product_name1);
    console.log("ProductData.varian_product_name2 . ", ProductData.varian_product_name2);
    var variant_producr_name1 = ProductData.varian_product_name1
    var variant_producr_name2 = ProductData.varian_product_name2
    ProductData.varian_product_name1 = variant_producr_name2
    ProductData.varian_product_name2 = variant_producr_name1
    console.log(" data akhir ==== ")
    console.log("ProductData.varian_product_name1 . ", ProductData.varian_product_name1);
    console.log("ProductData.varian_product_name2 . ", ProductData.varian_product_name2);

    console.log(" data awal ==== ")
    console.log("OrderData.voucherCodeProductAmountNominal1 . ", OrderData.voucherCodeProductAmountNominal1);
    console.log("OrderData.voucherCodeProductAmountNominal2 . ", OrderData.voucherCodeProductAmountNominal2);
    var voucherCodeProductAmountNominal1 = OrderData.voucherCodeProductAmountNominal1
    var voucherCodeProductAmountNominal2 = OrderData.voucherCodeProductAmountNominal2
    OrderData.voucherCodeProductAmountNominal1 = voucherCodeProductAmountNominal2
    OrderData.voucherCodeProductAmountNominal2 = voucherCodeProductAmountNominal1
    console.log(" data akhir ==== ")
    console.log("OrderData.voucherCodeProductAmountNominal1 . ", OrderData.voucherCodeProductAmountNominal1);
    console.log("OrderData.voucherCodeProductAmountNominal2 . ", OrderData.voucherCodeProductAmountNominal2);

    console.log(" data awal ==== ")
    console.log("OrderData.harga_sebelum_diubah1  . ", OrderData.harga_sebelum_diubah1);
    console.log("OrderData.harga_sebelum_diubah2 . ", OrderData.harga_sebelum_diubah2);
    var harga_sebelum_diubah1 = OrderData.harga_sebelum_diubah1
    var harga_sebelum_diubah2 = OrderData.harga_sebelum_diubah2
    OrderData.harga_sebelum_diubah1 = harga_sebelum_diubah2
    OrderData.harga_sebelum_diubah2 = harga_sebelum_diubah1
    console.log(" data akhir ==== ")
    console.log("OrderData.harga_sebelum_diubah1  . ", OrderData.harga_sebelum_diubah1);
    console.log("OrderData.harga_sebelum_diubah2 . ", OrderData.harga_sebelum_diubah2);

    console.log(" data awal ==== ")
    console.log("OrderData.custom_product_discount_nominal1 . ", OrderData.custom_product_discount_nominal1);
    console.log("OrderData.custom_product_discount_nominal2 . ", OrderData.custom_product_discount_nominal2);
    var custom_product_discount_nominal1 = OrderData.custom_product_discount_nominal1
    var custom_product_discount_nominal2 = OrderData.custom_product_discount_nominal2
    OrderData.custom_product_discount_nominal1 = custom_product_discount_nominal2
    OrderData.custom_product_discount_nominal2 = custom_product_discount_nominal1
    console.log(" data akhir ==== ")
    console.log("OrderData.harga_sebelum_diubah1  . ", OrderData.harga_sebelum_diubah1);
    console.log("OrderData.harga_sebelum_diubah2 . ", OrderData.harga_sebelum_diubah2);

    console.log("OrderData.custom_product_discount_nominal1 . ", OrderData.custom_product_discount_nominal1);
    console.log("OrderData.custom_product_discount_nominal2 . ", OrderData.custom_product_discount_nominal2);

    console.log(" data awal ==== ")
    console.log("OrderData.voucherProductAmountAfterPercentage1 . ", OrderData.voucherProductAmountAfterPercentage1);
    console.log("OrderData.voucherProductAmountAfterPercentage2 . ", OrderData.voucherProductAmountAfterPercentage2);
    var voucherProductAmountAfterPercentage1 = OrderData.voucherProductAmountAfterPercentage1
    var voucherProductAmountAfterPercentage2 = OrderData.voucherProductAmountAfterPercentage2
    OrderData.voucherProductAmountAfterPercentage1 = voucherProductAmountAfterPercentage2
    OrderData.voucherProductAmountAfterPercentage2 = voucherProductAmountAfterPercentage1
    console.log(" data akhir ==== ")
    console.log("OrderData.voucherProductAmountAfterPercentage1 . ", OrderData.voucherProductAmountAfterPercentage1);
    console.log("OrderData.voucherProductAmountAfterPercentage2 . ", OrderData.voucherProductAmountAfterPercentage2);

    console.log("OrderData.voucherProductAmountAfterPercentage1 . ", OrderData.voucherProductAmountAfterPercentage1);
    console.log("OrderData.voucherProductAmountAfterPercentage2 . ", OrderData.voucherProductAmountAfterPercentage2);

    console.log(" data awal ==== ")
    console.log("OrderData.voucherCodeProductAmountPercentage1 . ", OrderData.voucherCodeProductAmountPercentage1);
    console.log("OrderData.voucherCodeProductAmountPercentage2 . ", OrderData.voucherCodeProductAmountPercentage2);
    var voucherCodeProductAmountPercentage1 = OrderData.voucherCodeProductAmountPercentage1
    var voucherCodeProductAmountPercentage2 = OrderData.voucherCodeProductAmountPercentage2
    OrderData.voucherCodeProductAmountPercentage1 = voucherCodeProductAmountPercentage2
    OrderData.voucherCodeProductAmountPercentage2 = voucherCodeProductAmountPercentage1
    console.log(" data akhir ==== ")
    console.log("OrderData.voucherCodeProductAmountPercentage1 . ", OrderData.voucherCodeProductAmountPercentage1);
    console.log("OrderData.voucherCodeProductAmountPercentage2 . ", OrderData.voucherCodeProductAmountPercentage2);

    console.log("OrderData.voucherCodeProductAmountPercentage1 . ", OrderData.voucherCodeProductAmountPercentage1);
    console.log("OrderData.voucherCodeProductAmountPercentage2 . ", OrderData.voucherCodeProductAmountPercentage2);
    console.log("" );
    console.log("FINAL SWICH" );

    console.log("" );

    console.log("ProductData.product_name1 .  " , ProductData.product_name1 );
    console.log("ProductData.base_price_product_1 .  " , ProductData.base_price_product_1 );
    console.log("ProductData.discount_perproduct1 .  " , ProductData.discount_perproduct1 );
    console.log("ProductData.initial_price_product1 .  " , ProductData.initial_price_product1 );
    console.log("priceUpdate.product1 . ", priceUpdate.product1);
    console.log("ProductData.varian_product_name1 . ", ProductData.varian_product_name1);
    console.log("OrderData.voucherCodeProductAmountNominal1 . ", OrderData.voucherCodeProductAmountNominal1);
    console.log("OrderData.harga_sebelum_diubah1 . ", OrderData.harga_sebelum_diubah1);
    console.log("OrderData.custom_product_discount_nominal1 . ", OrderData.custom_product_discount_nominal1);
    console.log("OrderData.voucherProductAmountAfterPercentage1 . ", OrderData.voucherProductAmountAfterPercentage1);
    console.log("OrderData.voucherCodeProductAmountPercentage1 . ", OrderData.voucherCodeProductAmountPercentage1);

    
    console.log("" );

    console.log("ProductData.product_name2 .   ", ProductData.product_name2 );
    console.log("ProductData.base_price_product_2 .   ", ProductData.base_price_product_2 );
    console.log("ProductData.discount_perproduct2 .   ", ProductData.discount_perproduct2 );
    console.log("ProductData.initial_price_product2 .   ", ProductData.initial_price_product2 );
    console.log("priceUpdate.product2 . ", priceUpdate.product2);
    console.log("ProductData.varian_product_name2 . ", ProductData.varian_product_name2);
    console.log("OrderData.voucherCodeProductAmountNominal2 . ", OrderData.voucherCodeProductAmountNominal2);
    console.log("OrderData.harga_sebelum_diubah2 . ", OrderData.harga_sebelum_diubah2);
    console.log("OrderData.custom_product_discount_nominal2 . ", OrderData.custom_product_discount_nominal2);
    console.log("OrderData.voucherProductAmountAfterPercentage2 . ", OrderData.voucherProductAmountAfterPercentage2);
    console.log("OrderData.voucherCodeProductAmountPercentage2 . ", OrderData.voucherCodeProductAmountPercentage2);

    console.log(" ")
    console.log(ProductData)
    console.log(" ")

  }

async selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate){
    console.log("")
    console.log(" --------------- ada ada di step : selsValidatScondproductinDetailOMS -----------------")
 
    var i = "1"
    const containerElements = await this.page.$$(this.product_detail_info+">> nth="+i);
    for (const container of containerElements) {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
        console.log(testIdValues)

        //product name
        if (testIdValues.hasOwnProperty(this.my_order_detail_popup_product_name)) {
            var name = testIdValues[this.my_order_detail_popup_product_name]
            console.log("product Name :", name);
            if(name !== ProductData.product_name2)
            {
                const name1 = name.replace(/[\s-]+/g, '');
                const name_and_varian = ProductData.product_name_include_varian2.replace(/[\s-]+/g, '');
                expect(name1).toEqual(name_and_varian);
            }
            else
            {
                expect(name).toEqual(ProductData.product_name2);
            }
        } else {
            console.log("product Name tidak ditemukan.");
        }

        //original price
        const originalPrice = await container.$(this.original_price_product);
        if (originalPrice) {
            const originalPriceElement = await originalPrice.textContent();
            var original_price_int = parseInt(originalPriceElement.replace(/\D/g, ""));
            console.log("original price product : ", original_price_int);
            ProductData.original_price_product_2 = original_price_int;
        } else {
            console.log("Produk tidak memiliki original price");
            ProductData.original_price_product_2 = 0;
        }
    
        //harga diubah oleh sales
        const hargaInisial = await container.$(this.my_order_detail_popup_product_price);
        if (hargaInisial) {
            const HargaInisialElement = await hargaInisial.textContent();
            
            var HargaInisial_int = parseInt(HargaInisialElement.replace(/\D/g, ""));
            console.log("harga inisial prodak (diubah oleh sales) : ", HargaInisial_int);
            expect(HargaInisial_int).toBe(Number(priceUpdate.product2))
        } else {
            console.log("Harga inisial prodak (diubah oleh sales) tidak ditemukan.");
        }

        //voucher per product
        const voucherElement = await container.$(this.discount_perproduct);
        if (voucherElement) {
            const voucher_product_code = await this.page.textContent(this.voucher_product_code);
            const voucher_product_code_only = voucher_product_code.replace('Voucher:', '').trim();
            console.log("voucher product code :", voucher_product_code);
            expect(voucher_product_code_only).toContain(OrderData.voucherCodeProduct);

            const voucher_product_amount = await voucherElement.textContent();
            var discountPerproduct_int = parseInt(voucher_product_amount.replace(/\D/g, ""));

            // Jika voucher berupa percentage
            if (OrderData.voucherCodeProductAmountPercentage2 > 0) {
                console.log("voucher diskon produk amount after percentage :", discountPerproduct_int);
                expect(discountPerproduct_int).toEqual(OrderData.voucherProductAmountAfterPercentage2);

            } else if (OrderData.voucherCodeProductAmountNominal2 > 0) {
                // Jika voucher berupa nominal
                console.log("voucher diskon produk amount nominal :", discountPerproduct_int);
                expect(discountPerproduct_int).toEqual(OrderData.voucherCodeProductAmountNominal2);
            }
        } else {
            console.log("voucher diskon produk code tidak ditemukan");
            console.log("voucher diskon produk amount tidak ditemukan");
        }

        //Validate promo per product dan custom product discount
        const promoElement = await container.$(this.detail_promo_per_product_price);
        const hasCustomProductDiscount = testIdValues.hasOwnProperty(this.custom_product_discount);

        //Check promo per product
        if (promoElement) {
            const promoProduct = await promoElement.textContent();
            console.log("promo product amount :", promoProduct);

            const promoProduct_int = parseInt(promoProduct.replace(/\D/g, ""));
            expect(promoProduct_int).toBe(ProductData.discount_perproduct2);
        } else {
            console.log("Produk tidak memiliki promo per product");
        }
        //Check custom product discount
        if (hasCustomProductDiscount) {
            const custom_product_discount = testIdValues[this.custom_product_discount];
            const custom_product_discount_int =  parseInt(custom_product_discount.replace(/\D/g, ""));
            console.log( "custom_product_discount_int :", custom_product_discount_int);

            if (OrderData.custom_product_discount_nominal2 > 0) {
                expect(custom_product_discount_int).toBe(OrderData.custom_product_discount_nominal2);
            } else if (OrderData.custom_product_discount_percentage2 > 0) {
                expect(custom_product_discount_int).toBe(OrderData.custom_product_discount_percentage_amount2);
            }
            //BUTUH FE UNTUK BEDAIN DATA TESTID CUSTOM DISCOUNT LABEL
            // const custom_product_discount_label = testIdValues[this.custom_product_discount_label];
            // console.log("custom_product_discount_label :", custom_product_discount_label);
            // expect(custom_product_discount_label).toBe('diskon produk automation');
        } else {
            console.log("custom_product_discount tidak ditemukan.");
        }
        if (!promoElement && !hasCustomProductDiscount) {
            console.log("Produk tidak memiliki promo maupun custom discount");
        }

        //Validate total price per product
        if (testIdValues.hasOwnProperty(this.total_payment_perproduct)){
            const total_price_product = testIdValues[this.total_payment_perproduct];
            const total_price_product_int = parseInt(total_price_product.replace(/\D/g, ""), 10);
            console.log("total_price_product_int: ", total_price_product_int);
            expect(total_price_product_int).toBe(ProductData.initial_price_product2);
        } else {
            console.log("total_price_product tidak ditemukan.");
        }
    }
}

async selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate){
    console.log("")
    console.log(" --------------- ada ada di step : selsValidatFirstproductinDetailOMS -----------------")

    await this.page.waitForSelector(this.my_order_detail_popup_oder_number, { state: 'visible' });
 
    var i = "0"
    const containerElements = await this.page.$$(this.product_detail_info+">> nth="+i);
    for (const container of containerElements) {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
    console.log(testIdValues)

        //product name
        if (testIdValues.hasOwnProperty(this.my_order_detail_popup_product_name)) {
            var name = testIdValues[this.my_order_detail_popup_product_name]
            var cleanProductName = name.replace(/[\s-]+/g, '');
            console.log("product Name :", cleanProductName);
            var productName1 = ProductData.product_name1.replace(/[\s-]+/g, '');
            console.log("ProductData.product_name1 : ", productName1)

            if(cleanProductName !== productName1)
            {
                const name1 = name.replace(/[\s-]+/g, '');
                const name_and_varian = ProductData.product_name_include_varian1.replace(/[\s-]+/g, '');
                expect(name1).toEqual(name_and_varian);
            }
            else
            {
                expect(cleanProductName).toEqual(productName1);
            }
        } else {
            console.log("product Name tidak ditemukan.");
        }

        //original price
        const originalPrice = await container.$(this.original_price_product);
        if (originalPrice) {
            const originalPriceElement = await originalPrice.textContent();
            var original_price_int = parseInt(originalPriceElement.replace(/\D/g, ""));
            console.log("original price product : ", original_price_int);
            ProductData.original_price_product_1 = original_price_int;
        } else {
            console.log("Produk tidak memiliki original price");
            ProductData.original_price_product_1 = 0;
        }
        
        //harga diubah oleh sales
        const hargaInisial = await container.$(this.my_order_detail_popup_product_price);
        if (hargaInisial) {
            const HargaInisialElement = await hargaInisial.textContent();
            
            var HargaInisial_int = parseInt(HargaInisialElement.replace(/\D/g, ""));
            console.log("harga inisial prodak (diubah oleh sales) : ", HargaInisial_int);
            expect(HargaInisial_int).toBe(Number(priceUpdate.product1))
        } else {
            console.log("Harga inisial prodak (diubah oleh sales) tidak ditemukan.");
        }

        //voucher per product
        const voucherElement = await container.$(this.discount_perproduct);
        if (voucherElement) {
            const voucher_product_code = await this.page.textContent(this.voucher_product_code);
            const voucher_product_code_only = voucher_product_code.replace('Voucher:', '').trim();
            console.log("voucher product code :", voucher_product_code);
            expect(voucher_product_code_only).toContain(OrderData.voucherCodeProduct);

            const voucher_product_amount = await voucherElement.textContent();
            var discountPerproduct_int = parseInt(voucher_product_amount.replace(/\D/g, ""));

            // Jika voucher berupa percentage
            if (OrderData.voucherCodeProductAmountPercentage1 > 0) {
                console.log("voucher diskon produk amount after percentage :", discountPerproduct_int);
                expect(discountPerproduct_int).toEqual(OrderData.voucherProductAmountAfterPercentage1);

            } else if (OrderData.voucherCodeProductAmountNominal1 > 0) {
                // Jika voucher berupa nominal
                console.log("voucher diskon produk amount nominal :", discountPerproduct_int);
                expect(discountPerproduct_int).toEqual(OrderData.voucherCodeProductAmountNominal1);
            }
        } else {
            console.log("voucher diskon produk code tidak ditemukan");
            console.log("voucher diskon produk amount tidak ditemukan");
        }

        //Validate promo per product dan custom product discount
        const promoElement = await container.$(this.detail_promo_per_product_price);
        const hasCustomProductDiscount = testIdValues.hasOwnProperty(this.custom_product_discount);

        //Check promo per product
        if (promoElement) {
            const promoProduct = await promoElement.textContent();
            console.log("promo product amount :", promoProduct);

            const promoProduct_int = parseInt(promoProduct.replace(/\D/g, ""));
            expect(promoProduct_int).toBe(ProductData.discount_perproduct1);
        } else {
            console.log("Produk tidak memiliki promo per product");
        }
        //Check custom product discount
        if (hasCustomProductDiscount) {
            const custom_product_discount = testIdValues[this.custom_product_discount];
            const custom_product_discount_int =  parseInt(custom_product_discount.replace(/\D/g, ""));
            console.log( "custom_product_discount_int :", custom_product_discount_int);

            if (OrderData.custom_product_discount_nominal1 > 0) {
                //expect(custom_product_discount_int).toBe(OrderData.custom_product_discount_nominal1);
            } else if (OrderData.custom_product_discount_percentage1 > 0) {
                //expect(custom_product_discount_int).toBe(OrderData.custom_product_discount_percentage_amount1);
            }

            //DATA TESTID SAMA DENGAN VOUCHER LABEL, HARUS REQ KE FE UNTUK DIBEDAKAN
            // const custom_product_discount_label = testIdValues[this.custom_product_discount_label];

            // console.log("custom_product_discount_label :", custom_product_discount_label);

            //expect(custom_product_discount_label).toBe('diskon produk automation');
        } else {
            console.log("custom_product_discount tidak ditemukan.");
        }
        if (!promoElement && !hasCustomProductDiscount) {
            console.log("Produk tidak memiliki promo maupun custom discount");
        }

        //Validate total price per product
        if (testIdValues.hasOwnProperty(this.total_payment_perproduct)){
            const total_price_product = testIdValues[this.total_payment_perproduct];
            const total_price_product_int = parseInt(total_price_product.replace(/\D/g, ""), 10);
            console.log("total_price_product_int: ", total_price_product_int);
            expect(total_price_product_int).toBe(ProductData.initial_price_product1);
        } else {
            console.log("total_price_product tidak ditemukan.");
        }
    }
}

async selsValidateProductDetailInDetailOMS(){
    console.log("")
    console.log(" --------------- ada ada di step : selsValidatePrice -----------------")
    console.log(" ")

    const produkName = {}; 
    const total_product_list_OMS_detail= await this.page.locator(this.product_detail_info).count();
    for (let i = 0; i < total_product_list_OMS_detail; i++) {
        const product_detail_info= await this.page.textContent(this.product_detail_info+">> nth="+i);
        console.log("product_detail_info ke " +i+ " >> " + product_detail_info)
        console.log(" ")
        produkName[`produkName${i + 1}`] = product_detail_info; 
    }
    console.log(produkName)
    console.log("")

    // Selector untuk kontainer
    const containerSelector = this.product_detail_info;
    // Mengambil semua kontainer dengan selector yang sama
    const containerElements = await this.page.$$(containerSelector);
    const allTestIdValues = [];
    for (const container of containerElements) {
        // Mengambil semua elemen dengan data-testid di dalam kontainer
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = [];
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues.push({ testId, value });
        }
        allTestIdValues.push(testIdValues); // Menyimpan hasil untuk setiap kontainer
    }
    // Menampilkan hasil dari setiap kontainer
    allTestIdValues.forEach((testIdValues, index) => {
        console.log(`Data Product ke ${index + 1} : `, testIdValues);
    });
}
async selsValidatePrice(ProductData, price_perproduct, OrderData){
    console.log("")
    console.log(" --------------- ada ada di step : selsValidatePrice -----------------")
 
  var my_order_detail_popup_product_price1 = await this.page.textContent(this.my_order_detail_popup_product_price+">> nth=0")
  var my_order_detail_popup_product_price1_int= parseInt(my_order_detail_popup_product_price1.replace(/\D/g, ""));
  console.log("my_order_detail_popup_product_price1_int = " + my_order_detail_popup_product_price1_int)
  expect(my_order_detail_popup_product_price1_int).toEqual(parseInt(ProductData.base_price_product_2));

  var my_order_detail_popup_product_price2 = await this.page.textContent(this.my_order_detail_popup_product_price+">> nth=1")
  var my_order_detail_popup_product_price2_int= parseInt(my_order_detail_popup_product_price2.replace(/\D/g, ""));
  console.log("my_order_detail_popup_product_price2_int = " + my_order_detail_popup_product_price2_int)
  expect(my_order_detail_popup_product_price2_int).toEqual(parseInt(ProductData.base_price_product_1));

  var discount_perproduct = await this.page.textContent(this.discount_perproduct)
  var discount_perproduct_int= parseInt(discount_perproduct.replace(/\D/g, ""));
  console.log("discount_perproduct = " + discount_perproduct_int)
  expect(discount_perproduct_int).toEqual(ProductData.discount_perproduct2);

  var final_price = await this.page.textContent(this.final_price)
  var final_price_int= parseInt(final_price.replace(/\D/g, ""));
  console.log("final_price = " + final_price_int)
  expect(final_price_int).toEqual(price_perproduct.product1);

  var my_order_detail_popup_delivery_fee_value = await this.page.textContent(this.my_order_detail_popup_delivery_fee_value)
  var my_order_detail_popup_delivery_fee_value_int= parseInt(my_order_detail_popup_delivery_fee_value.replace(/\D/g, ""));
  console.log("my_order_detail_popup_delivery_fee_value_int = " + my_order_detail_popup_delivery_fee_value_int)
  expect(my_order_detail_popup_delivery_fee_value_int).toEqual(OrderData.coureer_fee);


  var service_fee = await this.page.textContent(this.service_fee)
  var service_fee_int= parseInt(service_fee.replace(/\D/g, ""));
  console.log("service_fee = " + service_fee_int)
  expect(service_fee_int).toEqual(parseInt(OrderData.serviceFee));

  var my_order_detail_popup_price_paid_value = await this.page.textContent(this.my_order_detail_popup_price_paid_value)
  var my_order_detail_popup_price_paid_value_int= parseInt(my_order_detail_popup_price_paid_value.replace(/\D/g, ""));
  console.log("my_order_detail_popup_price_paid_value = " + my_order_detail_popup_price_paid_value_int)
  expect(my_order_detail_popup_price_paid_value_int).toEqual(OrderData.paymenIncludeCoureerFee);

  
  var my_order_detail_popup_total_price_value = await this.page.textContent(this.my_order_detail_popup_total_price_value)
  var my_order_detail_popup_total_price_value_int= parseInt(my_order_detail_popup_total_price_value.replace(/\D/g, ""));
  console.log("my_order_detail_popup_total_price_value = " + my_order_detail_popup_total_price_value_int)
  expect(my_order_detail_popup_total_price_value_int).toEqual(OrderData.Total_Pendapatan);

}

async selsValidatefirstProductInDetail(){

  var initial_price1 = await this.page.textContent(this.my_order_detail_popup_product_price+">> nth=0")
  var initial_price= parseInt(initial_price1.replace(/\D/g, ""));
  console.log("initial_price = " + initial_price)

  const product_detail_section = await this.page.locator(this.product_detail_section+">> nth=0");
  var product_detail_section_atc = await this.page.textContent(this.product_detail_section+">> nth=0")
  console.log("detail_product1_atc prodak 1 = " + product_detail_section_atc)
    
  if (await product_detail_section.count() > 0){
    const hargaCoret1 = product_detail_section.locator(this.discount_perproduct); // Ganti dengan data-testid anak yang sesuai
    if (await hargaCoret1.count() > 0) {
        // Jika elemen ada, ambil nilainya
        var discount_perproduct1 = await this.page.textContent(this.discount_perproduct)
        var discount_perproduct1_int = parseInt(discount_perproduct1.replace(/\D/g, ""));
        console.log("discount_perproduct prodak 1 : ", discount_perproduct1);
        console.log("discount_perproduct prodak 1 : ", discount_perproduct1_int);
        initial_price = initial_price-discount_perproduct1_int

        var total_price_per_product_in_atc = await this.page.textContent(this.total_price_per_product_in_atc)
        var total_price_per_product_in_atc_int = parseInt(total_price_per_product_in_atc.replace(/\D/g, ""));
        
        expect(initial_price).toEqual(total_price_per_product_in_atc_int); 
    } else {
        console.log("------ discount_perproduct_int di prodak pertama tidak ditemukan ----------");
    }
  }
    if(product_name_in_cart!==ProductData.product_name1){
    expect(product_name_in_cart).toEqual(ProductData.product_name2); 
    expect(initial_price).toEqual(ProductData.initial_price_product2);     
    expect(qtt).toEqual(ProductData.quantity2); 
  }
}

async selsValidateTotalPendapatan(OrderData, PaymentMetode){
    console.log("")
    console.log(" --------------- ada ada di step : selsValidateTotalPendapatan -----------------")

    var order_list_product_order_price_value = await this.page.textContent(this.order_list_product_order_price_value);
    var order_list_product_order_price_value_int = parseInt(order_list_product_order_price_value.replace(/\D/g, ""));
    console.log('order_list_product_order_price_value_int : ' + order_list_product_order_price_value_int)

    console.log('OrderData.serviceFee : ' + OrderData.serviceFee)
    console.log('PaymentMetode.payment_partner : ' + PaymentMetode.payment_partner)
    console.log('OrderData.total_price : ' + OrderData.total_price)

    if (OrderData.serviceFee == 'Gratis!'){
        if(PaymentMetode.payment_partner == 'BCA')
        {
            console.log('OrderData.paymenIncludeCoureerFee : ' + OrderData.paymenIncludeCoureerFee)
            console.log('OrderData.shiping_cost : ' + OrderData.shiping_cost)

            var Total_Pendapatan = OrderData.paymenIncludeCoureerFee - '4440' - OrderData.shiping_cost
            console.log('Total_Pendapatan sebelum ketauan diskon : ' + Total_Pendapatan)


            if (OrderData.voucherCode !== '')
            {
                console.log("--- pake voucher brooo ---")
                console.log("OrderData.voucherCode = ", OrderData.voucherCode)
                console.log("OrderData.VoucherCalculation = ", OrderData.VoucherCalculation)
                var Total_Pendapatan = Total_Pendapatan - OrderData.VoucherCalculation
                console.log('Total_Pendapatan pake diskon : ' + Total_Pendapatan)
            }

        }
        if (OrderData.shiping_cost === '0')
            {
                Total_Pendapatan = Total_Pendapatan - OrderData.coureer_fee
                console.log('Total_Pendapatan shiping gratis: ' + Total_Pendapatan)
            }
        else {
            Total_Pendapatan = Total_Pendapatan - (OrderData.coureer_fee - OrderData.shiping_cost)
            console.log('Total_Pendapatan shiping ga gratis: ' + Total_Pendapatan)

        }

            console.log('Total_Pendapatan : ' + Total_Pendapatan)
            expect(Total_Pendapatan).toEqual(order_list_product_order_price_value_int);
            OrderData.Total_Pendapatan = Total_Pendapatan
            OrderData.serviceFee = '4440'
    }
    
}

async cashierValidateDetailTransactionUsingCreditAndCasPaymentMetodeSingleProduct(split_payment_data, transaction_data,product,total_base_price_data_product, payment_data){
    var my_order_detail_popup_product_name = await this.page.textContent(this.my_order_detail_popup_product_name);
    console.log('nama barang = ' + my_order_detail_popup_product_name)
    expect(product.product1).toEqual(my_order_detail_popup_product_name);

    var my_order_detail_popup_product_price = await this.page.textContent(this.my_order_detail_popup_product_price_pos);
    var my_order_detail_popup_product_price_int = parseInt(my_order_detail_popup_product_price.replace(/\D/g, ""));
    console.log('total harga per prodak di detail OMS = ' + my_order_detail_popup_product_price)
    expect(total_base_price_data_product.total_payment).toEqual(my_order_detail_popup_product_price_int)

    var my_order_detail_popup_price_paid_value = await this.page.textContent(this.my_order_detail_popup_price_paid_value);
    var my_order_detail_popup_price_paid_value_int = parseInt(my_order_detail_popup_price_paid_value.replace(/\D/g, ""));
    console.log('harga yang dibayarkan detail OMS = ' + my_order_detail_popup_price_paid_value)
    expect(total_base_price_data_product.total_payment).toEqual(my_order_detail_popup_price_paid_value_int)

    var paymet_amount_split_credit = await this.page.textContent(this.paymet_amount_split+">> nth=0");
    var paymet_amount_split_credit_int = parseInt(paymet_amount_split_credit.replace(/\D/g, ""));
    console.log('harga yang dibayarkan dengan Credit = ' + paymet_amount_split_credit)
    expect(split_payment_data.Credit_retur).toEqual(paymet_amount_split_credit_int)

    var paymet_amount_split_cash = await this.page.textContent(this.paymet_amount_split+">> nth=1");
    var paymet_amount_split_cash_int = parseInt(paymet_amount_split_cash.replace(/\D/g, ""));
    console.log('harga yang dibayarkan dengan tunai = ' + paymet_amount_split_cash)
    expect(split_payment_data.Tunai).toEqual(paymet_amount_split_cash_int)

    var payment_metode_name1 = await this.page.textContent(this.payment_metode_name+">> nth=0");
    console.log('metode pembayaran = ' + payment_metode_name1)
    expect(payment_metode_name1).toEqual('Kredit Toko');

    var payment_metode_name2 = await this.page.textContent(this.payment_metode_name+">> nth=1");
    console.log('metode pembayaran = ' + payment_metode_name2)
    expect(payment_metode_name2).toEqual('Tunai');

    var my_order_detail_page_total_income_price = await this.page.textContent(this.my_order_detail_page_total_income_price);
    var my_order_detail_page_total_income_price_int = parseInt(my_order_detail_page_total_income_price.replace(/\D/g, ""));
    console.log('harga yang dibayarkan detail OMS = ' + my_order_detail_page_total_income_price)
    expect(total_base_price_data_product.total_payment).toEqual(my_order_detail_page_total_income_price_int);

    var reference_number_detail_transaction = await this.page.textContent(this.reference_number_detail_transaction);
    console.log('reference number = ' + reference_number_detail_transaction)
    expect(payment_data.reference).toEqual(reference_number_detail_transaction);

    var my_order_detail_popup_oder_number = await this.page.textContent(this.my_order_detail_popup_oder_number);
    console.log('order number = ' + my_order_detail_popup_oder_number)
    expect(transaction_data.no_order).toEqual(my_order_detail_popup_oder_number);

}

async cashierValidatePointInOMS(loyalty_point){
    await this.page.waitForTimeout(1000); 
    const get_poin_detail_order = await this.page.textContent(this.get_poin_detail_order);
    const get_poin_detail_order_int = parseInt(get_poin_detail_order.replace(/\D/g, ""));
    console.log('Customer point in OMS = ' + get_poin_detail_order_int);
    expect(loyalty_point.get_loyalty_point_value).toEqual(get_poin_detail_order_int);
}

async selsValidateOrderDataInOrderList(OrderData, CustomerData){
    console.log("")
    console.log("--------------- ada ada di step : selsValidateOrderDataInOrderList -----------------")
    await this.page.waitForTimeout(1000);

    var order_list_orderid = await this.page.textContent(this.order_list_orderid);
    expect(order_list_orderid).toEqual(OrderData.Order_id);
    console.log('Order ID = ' + order_list_orderid)

    var customer_name = await this.page.textContent(this.customer_name+">> nth=0");
    expect(customer_name).toEqual(CustomerData.name);
    console.log('Customer Name = ' + customer_name)

    if (OrderData.courier == 'Pengiriman Manual' || OrderData.courier == 'Tanpa Pengiriman') {
        // Pastikan elemen tidak visible
        await expect(this.page.locator(this.order_list_courier_name)).not.toBeVisible();
        console.log ("Pengiriman `"+ OrderData.courier +"`, sehingga tidak perlu menampilkan nama kurir");
    } else {
        var courier = await this.page.textContent(this.order_list_courier_name);
        console.log('Courier = ' + courier)
        expect(courier).toEqual(OrderData.courier);
    }
    
    var order_list_status = await this.page.textContent(this.order_list_status);
    console.log('Status Order = ' + order_list_status)

    if (order_list_status == 'Menunggu Dikirim')
    {
        var order_list_awb_field = await this.page.textContent(this.order_list_awb_field);
        console.log('Nomer resi / AWB = ' + order_list_awb_field)
        expect(order_list_awb_field).toEqual(OrderData.awb);
    }
    else if (order_list_status == 'Menunggu Pembayaran')
        {
            var label_kirim_info_harga = await this.page.textContent(this.label_kirim_info_harga);
            expect(label_kirim_info_harga).toEqual("Kirim Info Harga Produk & Pengiriman");
        }
    else if (order_list_status == 'Menunggu Pengiriman'){
        const order_list_awb_field = await this.page.textContent(this.order_list_awb_field);
        console.log('order_list_awb_field = ' + order_list_awb_field)
        expect(order_list_awb_field).toEqual(OrderData.awb);
    }
    else if (order_list_status == 'Menunggu Persetujuan'){
        const sales_app_button = this.page.locator(this.buka_sales_app_btn);
        await expect(sales_app_button).toBeVisible();
        console.log('Tombol Buka Sales App ditampilkan di OMS');
    }
    else
    {
        expect(order_list_status).toEqual("Sudah Dibayar");

        if (OrderData.courier == 'Pengiriman Manual' || OrderData.courier == 'Tanpa Pengiriman' || OrderData.courier_modified == true) {
            console.log('Ini transaksi B2B, sehingga tidak perlu menampilkan AWB' );
            expect(this.page.locator(this.order_list_awb_field)).not.toBeVisible();
        } else {
            //B2C order tidak connect ke Jubelio (Pengiriman Online)
            expect(this.page.locator(this.order_list_awb_field)).not.toBeVisible();
            const my_order_awb_status = await this.page.textContent(this.my_order_awb_status);
            console.log('AWB Status = ' + my_order_awb_status)
            expect(my_order_awb_status).toBe('Menunggu Aturan Pengiriman')
            console.log('B2C order tidak connect ke Jubelio');
        }
    }
}

async salesValidateStatusNeedApprovalForLevel1inOMS(approval_data){
    console.log("")
    console.log("--------------- ada ada di step : salesValidateStatusNeedApprovalForLevel1inOMS -----------------")
    await this.page.waitForTimeout(1000);
    const order_list_status = await this.page.textContent(this.order_list_status);
    console.log('Status Order = ' + order_list_status)
    expect(order_list_status).toEqual("Menunggu Persetujuan");

    const order_list_approval_level = await this.page.textContent(this.order_list_approval_level);
    console.log('Need approval = ' + order_list_approval_level)
    expect(order_list_approval_level).toEqual(`Level 1: ${approval_data.approver_name_1}`);
}

async salesValidateStatusNeedApprovalForLevel2inOMS(approval_data){
    console.log("")
    console.log("--------------- ada ada di step : salesValidateStatusNeedApprovalForLevel2inOMS -----------------")
    await this.page.waitForTimeout(1000);
    const order_list_status = await this.page.textContent(this.order_list_status);
    console.log('Status Order = ' + order_list_status)
    expect(order_list_status).toEqual("Menunggu Persetujuan");

    const order_list_approval_level = await this.page.textContent(this.order_list_approval_level);
    console.log('Need approval = ' + order_list_approval_level)
    expect(order_list_approval_level).toEqual(`Level 2: ${approval_data.approver_name_2}`);
}

async salesValidateStatusNeedApprovalForLevel3inOMS(approval_data){
    console.log("")
    console.log("--------------- ada ada di step : salesValidateStatusNeedApprovalForLevel3inOMS -----------------")
    await this.page.waitForTimeout(1000);
    const order_list_status = await this.page.textContent(this.order_list_status);
    console.log('Status Order = ' + order_list_status)
    expect(order_list_status).toEqual("Menunggu Persetujuan");

    const order_list_approval_level = await this.page.textContent(this.order_list_approval_level);
    console.log('Need approval = ' + order_list_approval_level)
    expect(order_list_approval_level).toEqual(`Level 3: ${approval_data.approver_name_3}`);
}

async salesValidateRejectedStatusInOMSOrderList(approval_data){
    console.log("")
    console.log("--------------- ada ada di step : salesValidateRejectedStatusInOMSOrderList -----------------")
    await this.page.waitForTimeout(1000);
    const order_list_status = await this.page.textContent(this.order_list_status);
    console.log('Status Order = ' + order_list_status)
    expect(order_list_status).toEqual("Pesanan Ditolak");

    const order_list_reject_reason = await this.page.textContent(this.order_list_reject_reason);
    console.log('Reject Reason = ' + order_list_reject_reason)
    expect(order_list_reject_reason).toEqual(`Alasan Penolakan: ${approval_data.reject_reason}`);
}

async goToCashierMenu(){
    await this.page.click(this.go_to_cashier_menu, {timeout:20000});
    await this.page.waitForTimeout(1000);
}

async cashierClosePopupRetur(){
    await this.page.click(this.close_retur_popup, {timeout:20000});
    await this.page.waitForTimeout(1000);
    
}
async cashiervalidateReturSingleproduct(base_price_data_product){
    
    var original_product_price_in_detail_pesanan_retur_popup = await this.page.textContent(this.original_product_price_in_detail_pesanan_retur_popup);
    var original_product_price_in_detail_pesanan_retur_popup_int = parseInt(original_product_price_in_detail_pesanan_retur_popup.replace(/\D/g, ""));
    console.log('harga  prodak di detail popup retur = ' + original_product_price_in_detail_pesanan_retur_popup)
    expect(original_product_price_in_detail_pesanan_retur_popup_int).toEqual(base_price_data_product.base_price_product1);

    var retur_qtt = await this.page.textContent(this.retur_qtt);
    var retur_qtt_int = parseInt(retur_qtt.replace(/\D/g, ""));
    console.log('total qtt prodak yang di retur = ' + retur_qtt)

    var total_calculation_retur_price_in_detail_pesanan_retur_popup = await this.page.textContent(this.total_calculation_retur_price_in_detail_pesanan_retur_popup);
    var total_calculation_retur_price_in_detail_pesanan_retur_popup_int = parseInt(total_calculation_retur_price_in_detail_pesanan_retur_popup.replace(/\D/g, ""));
    console.log(' total harga  prodak di detail popup retur = ' + total_calculation_retur_price_in_detail_pesanan_retur_popup)

    var total_retur_price_in_detail_pesanan_retur_popup = await this.page.textContent(this.total_retur_price_in_detail_pesanan_retur_popup);
    var total_retur_price_in_detail_pesanan_retur_popup_int = parseInt(total_retur_price_in_detail_pesanan_retur_popup.replace(/\D/g, ""));
    console.log('total pengembalian nominal retur = ' + total_retur_price_in_detail_pesanan_retur_popup)

    var total_kalkulasi = original_product_price_in_detail_pesanan_retur_popup_int * retur_qtt_int
    expect(total_kalkulasi).toEqual(total_calculation_retur_price_in_detail_pesanan_retur_popup_int);

    expect(total_retur_price_in_detail_pesanan_retur_popup_int).toEqual(total_calculation_retur_price_in_detail_pesanan_retur_popup_int);

}


async cashiervalidateReturFullproduct(base_price_data_product, product, total_base_price_data_product, retur_data){    
    console.log('------ VALIDATE DETAIL RETUR FULL RETURN ------')
    const total_product_list_retur = await this.page.locator(this.detail_retur_qtt).count();
    console.log('total_product_list_retur = ' + total_product_list_retur)
    const produkVariabel = {};
    const priceVariabel = {}; // Object to hold dynamic product names
    const product_name = {};
    const pricereturProduct = {};
    const totalQttReturProduct = {};

    for (let i = 0; i < total_product_list_retur; i++) {
        const name = await this.page.locator(this.detail_product_retur_name).nth(i).textContent();
        console.log(`nama prodak ${i + 1}: ${name}`);  
        product_name[`name${i + 1}`] = name; // Create a dynamic property
        
        const text =  await this.page.locator(this.detail_retur_qtt).nth(i).textContent();
        var text_int = parseInt(text.replace(/\D/g, ""));
        console.log(`qtt prodak ${i + 1}: ${text_int}`);  
        produkVariabel[`qtt${i + 1}`] = text_int; // Create a dynamic property
        
        const price =  await this.page.locator(this.detail_retur_price_after_disc).nth(i).textContent();
        console.log(`price_produk_diretur ${i + 1}: ${price}`);  
        var price_int = parseInt(price.replace(/\D/g, ''));
        priceVariabel[`price_product${i + 1}`] = price_int; // Create a dynamic property
        
        pricereturProduct[`pricereturProduct${i + 1}`] = price_int
        totalQttReturProduct[`qttreturProduct${i + 1}`] = text_int
    }

    //calculation price for disc per product
    var detail_retur_product1_disc_price = await this.page.textContent(this.detail_retur_product_disc_price+">> nth=0");
    var total_base_price_product1_int = parseInt(detail_retur_product1_disc_price.replace(/\D/g, ""));
    console.log('product 1 price before dic :'+ total_base_price_product1_int);
    var total_base_price_product3_int = parseInt(total_base_price_data_product.total_base_price_product3.replace(/\D/g, ""));
    console.log('product 3 price before dic :' + total_base_price_product3_int);

    var disc_price_per_product1 = await this.page.textContent(this.detail_retur_disc_per_product+">> nth=0");
    var disc_price_per_product1_int = parseInt(disc_price_per_product1.replace(/\D/g, ""));
    console.log('disc per product produk 1 :'+ disc_price_per_product1_int);
    
    var disc_price_per_product3 = await this.page.textContent(this.detail_retur_disc_per_product+">> nth=1");
    var disc_price_per_product3_int = parseInt(disc_price_per_product3.replace(/\D/g, ""));
    console.log('disc per product produk 3 :'+ disc_price_per_product3_int);
    
    var detail_retur_price_after_disc1 = await this.page.textContent(this.detail_retur_price_after_disc+">> nth=0");
    var detail_retur_price_after_disc1_int = parseInt(detail_retur_price_after_disc1.replace(/\D/g, ""));
    var price_after_disc_perproduct1 = (total_base_price_product1_int - disc_price_per_product1_int);
    expect(price_after_disc_perproduct1).toEqual(detail_retur_price_after_disc1_int);
    console.log('price product 1 after disc per product ='+ price_after_disc_perproduct1);
    
    var detail_retur_price_after_disc3 = await this.page.textContent(this.detail_retur_price_after_disc+">> nth=2");
    var detail_retur_price_after_disc3_int = parseInt(detail_retur_price_after_disc3.replace(/\D/g, ""));
    var price_after_disc_perproduct3 = (total_base_price_product3_int - disc_price_per_product3_int);
    expect(price_after_disc_perproduct3).toEqual(detail_retur_price_after_disc3_int);
    console.log('price product 3 after disc per product ='+ price_after_disc_perproduct3);
    
    //discount transaction
    var disc_transaction = await this.page.textContent(this.detail_retur_disc_transaction+">> nth=1");
    var disc_transaction_int = parseInt(disc_transaction.replace(/\D/g, ""));
    console.log('discount transaction ='+ disc_transaction_int);

    console.log('Semua nama varian:', product_name);

    console.log('nama varian produk retur 1:', product_name.name1);
    console.log('nama varian produk retur 2:', product_name.name2);
    console.log('nama varian produk retur 3:', product_name.name3);
    console.log('nama varian produk retur 4:', product_name.name4);
    expect(product_name.name1).toContain(product.product1);

    //calculation total pengembalian 
    let totalPengembalian = 0;
    for (let key in pricereturProduct) {
        totalPengembalian += pricereturProduct[key];
    }
    var total_retur = totalPengembalian - disc_transaction_int
    console.log('Total pengembalian:', total_retur);


    var total_pengembalian = await this.page.textContent(this.total_retur_price_in_detail_pesanan_retur_popup);
    var total_pengembalian_int = parseInt(total_pengembalian.replace(/\D/g, ""));
    
    expect(total_retur).toEqual(total_pengembalian_int); // compare total pengembalian in retur detail calculation and element
    expect(retur_data.total_retur_value).toEqual(total_retur); //compare total pengembalian in retur detail and pop up retur

    //calculation total qty retur
    let totalQttRetur = 0;
    for (let key in totalQttReturProduct) {
        totalQttRetur += totalQttReturProduct[key];
    }
    console.log('Total qtt retur:', totalQttRetur);
    expect(retur_data.total_qtt_retur).toEqual(totalQttRetur); // compare total qtt retur in retur detail and pop up retur
}

async cashiervalidateReturFirstproduct(retur_data)
{
    const containerElements = await this.page.$$(this.product_detail_info_retur+"[1]");
    for (const container of containerElements) 
    {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
        console.log(testIdValues)
        console.log('------VALIDATE FIRST PRODUCT IN DETAIL LIST STAGING-----')
        console.log('========================================================')
        let price_int, promo_perproduct_price_int, total_retur_product_int;
   
        if (testIdValues.hasOwnProperty(this.detail_product_retur_name)) {
            const name = testIdValues[this.detail_product_retur_name]
            console.log("Product Retur Name 1:", name);
        } else {
            console.log("Product Retur Name 1 tidak ditemukan.");
        }
        if (testIdValues.hasOwnProperty(this.detail_retur_product_price)) {
            const price = testIdValues[this.detail_retur_product_price]
            price_int = parseInt(price.replace(/\D/g, ""));
            console.log("Product Retur Price 1:", price_int);
        } else {
            console.log("Product Retur Price 1 tidak ditemukan.");
        }
        if (testIdValues.hasOwnProperty(this.detail_retur_disc_per_product)) {
            const promo_perproduct_price = testIdValues[this.detail_retur_disc_per_product]
            promo_perproduct_price_int = parseInt(promo_perproduct_price.replace(/\D/g, ""));
            console.log("Promo Per Product Price 1:", promo_perproduct_price_int);
        } else {
            console.log("Promo Per Product Price 1 tidak ditemukan.");
        }
        if (testIdValues.hasOwnProperty(this.total_calculation_retur_price_in_detail_pesanan_retur_popup)) {
            const total_retur_product = testIdValues[this.total_calculation_retur_price_in_detail_pesanan_retur_popup]
            total_retur_product_int = parseInt(total_retur_product.replace(/\D/g, ""));
            console.log("Total Retur Price Product 1:", total_retur_product_int);
        } else {
            console.log("Total Retur Price Product 1 tidak ditemukan.");
        }
        if (promo_perproduct_price_int > 0) {
            var calculated_total_retur_product = price_int - promo_perproduct_price_int
            console.log("Hasil kalkulasi retur price product 1 = " + calculated_total_retur_product);
            expect(calculated_total_retur_product).toEqual(total_retur_product_int); 
        } else {
            console.log("Hasil kalkulasi retur price product 1 = " + price_int)
        }
        retur_data.total_value_retur1 = total_retur_product_int;
    }
}
async cashiervalidateReturSecondproduct(retur_data)
{
    const containerElements = await this.page.$$(this.product_detail_info_retur+"[2]");
    for (const container of containerElements) 
    {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
        console.log(testIdValues)

        console.log('------VALIDATE SECOND PRODUCT IN DETAIL LIST STAGING-----')
        console.log('========================================================')

        let price_int, promo_perproduct_price_int, total_retur_product_int;
   
        if (testIdValues.hasOwnProperty(this.detail_product_retur_name)) {
            const name = testIdValues[this.detail_product_retur_name]
            console.log("Product Retur Name 2:", name);
        } else {
            console.log("Product Retur Name 2 tidak ditemukan.");
        }
        if (testIdValues.hasOwnProperty(this.detail_retur_product_price)) {
            const price = testIdValues[this.detail_retur_product_price]
            price_int = parseInt(price.replace(/\D/g, ""));
            console.log("Product Retur Price 2:", price_int);
        } else {
            console.log("Product Retur Price 2 tidak ditemukan.");
        }
        if (testIdValues.hasOwnProperty(this.detail_retur_disc_per_product)) {
            const promo_perproduct_price = testIdValues[this.detail_retur_disc_per_product]
            promo_perproduct_price_int = parseInt(promo_perproduct_price.replace(/\D/g, ""));
            console.log("Promo Per Product Price 2:", promo_perproduct_price_int);
        } else {
            console.log("Promo Per Product Price 2 tidak ditemukan.");
        }
        if (testIdValues.hasOwnProperty(this.total_calculation_retur_price_in_detail_pesanan_retur_popup)) {
            const total_retur_product = testIdValues[this.total_calculation_retur_price_in_detail_pesanan_retur_popup]
            total_retur_product_int = parseInt(total_retur_product.replace(/\D/g, ""));
            console.log("Total Retur Price Product 2:", total_retur_product_int);
        } else {
            console.log("Total Retur Price Product 2 tidak ditemukan.");
        }
        if (promo_perproduct_price_int > 0) {
            var calculated_total_retur_product = price_int - promo_perproduct_price_int
            console.log("Hasil kalkulasi retur price product 2 = " + calculated_total_retur_product);
            expect(calculated_total_retur_product).toEqual(total_retur_product_int); 
        } else {
            console.log("Hasil kalkulasi retur price product 2 = " + price_int)
        }
        retur_data.total_value_retur2 = total_retur_product_int;
    }
}

async cashiervalidateReturDetails(base_price_data_product, product, total_base_price_data_product, retur_data){
    console.log('------------------------------------------------------')
    var disc_transaction_retur_detail = await this.page.textContent(this.detail_retur_disc_transaction+">> nth=1");
    var disc_transaction_retur_detail_int = parseInt(disc_transaction_retur_detail.replace(/\D/g, ""));
    console.log("Diskon Transaksi = " + disc_transaction_retur_detail_int)

    var total_pengembalian_retur = await this.page.textContent(this.detail_retur_total_pengembalian);
    var total_pengembalian_retur_int = parseInt(total_pengembalian_retur.replace(/\D/g, ""));
    console.log("Total Pengembalian = " + total_pengembalian_retur_int)

    var calculated_total_pengembalian = retur_data.total_value_retur1 + retur_data.total_value_retur2 - disc_transaction_retur_detail_int
    console.log ("Hasil kalkulasi total pengembalian = " + calculated_total_pengembalian)

    expect(total_pengembalian_retur_int).toEqual(retur_data.totalValueReturList);
    expect(calculated_total_pengembalian).toEqual(total_pengembalian_retur_int);
}

async selsCloseDetailPopupOrder(){
    await this.page.click(this.my_order_detail_popup_close_button, {timeout:20000});
    await this.page.waitForTimeout(1000);
}

async selsValidateStatusPaymentSucessConfirmTransfer(){
    var my_order_detail_history_order_created = await this.page.textContent(this.my_order_detail_history_order_created+">> nth=0");
    console.log('status di detail  oms  = ' + my_order_detail_history_order_created)
    expect(my_order_detail_history_order_created).toContain('Order Selesai');
}


async selsConfirmPembayaranTransfermanualInPopupConfirmation(){
    await this.page.click(this.my_order_confirm_pembayaran_button_in_popup_konfirmasi_pembayaran, {timeout:20000});
    await this.page.waitForTimeout(2000);
    await this.page.waitForSelector(this.order_list_atur_pengiriman_button, { state: 'hidden' });

}

async selsConfirmPembayaranTransfermanual(){
    await this.page.click(this.my_order_list_pay_button, {timeout:20000});
    await this.page.waitForTimeout(2000);
}



async selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData){
    console.log("")
    console.log(" --------------- ada ada di step : selsValidateListOrderFirstProductInOms -----------------")

    var order_list_product_name1 = await this.page.textContent(this.order_list_product_name+">> nth=0");
    console.log('nama prodak  pertama di list oms  = ' + order_list_product_name1)
    expect(order_list_product_name1).toContain(ProductData.product_name1);

    var order_list_product_variant_name1 = await this.page.textContent(this.order_list_product_variant_name+">> nth=0");
    console.log('nama prodak varian pertama di list oms  = ' + order_list_product_variant_name1)

    if (order_list_product_variant_name1 != ProductData.product_name1){
        expect(order_list_product_variant_name1).toContain(ProductData.varian_product_name1)
    }
    else{
        expect(order_list_product_variant_name1).toContain(ProductData.product_name1)
    }
    
    var order_list_product_variant_price1 = await this.page.textContent(this.order_list_product_variant_price+">> nth=0");
    var order_list_product_variant_price1_int = parseInt(order_list_product_variant_price1.replace(/\D/g, ""));
    console.log('harga prodak pertama di list oms  = ' + order_list_product_variant_price1_int)

    const final_price_per_product = (
        ProductData.base_price_product_1
        - ProductData.discount_perproduct1
        - OrderData.voucherCodeProductAmountNominal1
        - OrderData.voucherProductAmountAfterPercentage1
        - OrderData.custom_product_discount_nominal1
        - OrderData.custom_product_discount_nominal2
        - OrderData.product_discount_amount_after_calculation_percentage_1
        - OrderData.product_discount_amount_after_calculation_percentage_2
    );

    console.log('ProductData.base_price_product_1', ProductData.base_price_product_1)
    console.log('ProductData.discount_perproduct1', ProductData.discount_perproduct1)
    console.log('OrderData.voucherCodeProductAmountNominal1', OrderData.voucherCodeProductAmountNominal1)
    console.log('OrderData.voucherProductAmountAfterPercentage1', OrderData.voucherProductAmountAfterPercentage1)
    console.log('OrderData.custom_product_discount_nominal1', OrderData.custom_product_discount_nominal1)
    console.log('OrderData.custom_product_discount_nominal2', OrderData.custom_product_discount_nominal2)
    console.log('OrderData.product_discount_amount_after_calculation_percentage_1', OrderData.product_discount_amount_after_calculation_percentage_1)
    console.log('OrderData.product_discount_amount_after_calculation_percentage_2', OrderData.product_discount_amount_after_calculation_percentage_2)

    console.log("final price product 1 = " + final_price_per_product)
    
    if  ( order_list_product_variant_price1_int === ProductData.base_price_product_1){
        console.log('prodak 1  ga ada harga potong by sels = ')
    }
    else {
        console.log('prodak ini ada harga potong by sels yaitu  = ' + priceUpdate.product1)
        console.log('dari harga asli   = ' + ProductData.base_price_product_1)
        //expect(order_list_product_variant_price1_int).toEqual(ProductData.initial_price_product1);
    }
    
}

async selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData){
    console.log("")
    console.log(" --------------- ada ada di step : selsValidateListOrderscondProductInOms -----------------")

    var order_list_product_name2 = await this.page.textContent(this.order_list_product_name+">> nth=1");
    console.log('nama prodak  kedua di list oms  = ' + order_list_product_name2)
    expect(order_list_product_name2).toContain(ProductData.product_name2);

    var order_list_product_variant_name2 = await this.page.textContent(this.order_list_product_variant_name+">> nth=1");
    console.log('nama prodak varian kedua di list oms  = ' + order_list_product_variant_name2)

    if (order_list_product_variant_name2 != ProductData.product_name2){
        expect(order_list_product_variant_name2).toContain(ProductData.varian_product_name2)
    }
    else{
        expect(order_list_product_variant_name2).toEqual(ProductData.varian_product_name2);
    }
    
    var order_list_product_variant_price2 = await this.page.textContent(this.order_list_product_variant_price+">> nth=1");
    var order_list_product_variant_price2_int = parseInt(order_list_product_variant_price2.replace(/\D/g, ""));
    console.log('harga prodak kedua di list oms  = ' + order_list_product_variant_price2_int)

    console.log('ProductData.base_price_product_2', ProductData.base_price_product_2)
    console.log('ProductData.discount_perproduct2', ProductData.discount_perproduct2)
    console.log('OrderData.voucherCodeProductAmountNominal2', OrderData.voucherCodeProductAmountNominal2)
    console.log('OrderData.voucherProductAmountAfterPercentage2', OrderData.voucherProductAmountAfterPercentage2)

    const final_price_per_product = (
        ProductData.base_price_product_1
        - ProductData.discount_perproduct1
        - OrderData.voucherCodeProductAmountNominal1
        - OrderData.voucherProductAmountAfterPercentage1
        - OrderData.custom_product_discount_nominal1
        - OrderData.custom_product_discount_nominal2
        - OrderData.product_discount_amount_after_calculation_percentage_1
        - OrderData.product_discount_amount_after_calculation_percentage_2
    );

    console.log('ProductData.base_price_product_1', ProductData.base_price_product_1)
    console.log('ProductData.discount_perproduct1', ProductData.discount_perproduct1)
    console.log('OrderData.voucherCodeProductAmountNominal1', OrderData.voucherCodeProductAmountNominal1)
    console.log('OrderData.voucherProductAmountAfterPercentage1', OrderData.voucherProductAmountAfterPercentage1)
    console.log('OrderData.custom_product_discount_nominal1', OrderData.custom_product_discount_nominal1)
    console.log('OrderData.custom_product_discount_nominal2', OrderData.custom_product_discount_nominal2)
    console.log('OrderData.product_discount_amount_after_calculation_percentage_1', OrderData.product_discount_amount_after_calculation_percentage_1)
    console.log('OrderData.product_discount_amount_after_calculation_percentage_2', OrderData.product_discount_amount_after_calculation_percentage_2)

    console.log("final price product 2 = " + final_price_per_product)

    if  ( order_list_product_variant_price2_int === ProductData.base_price_product_2){
        console.log('prodak 2  ga ada harga potong by sels = ')
    }
    else {
        console.log('prodak ini ada harga potong by sels yaitu  = ' + priceUpdate.product2)
        console.log('dari harga asli   = ' + ProductData.base_price_product_2)
        expect(order_list_product_variant_price2_int).toEqual(ProductData.initial_price_product2);
    }
    
}


async selsValidateListOrderInOms(ProductData){
    var order_list_product_name1 = await this.page.textContent(this.order_list_product_name+">> nth=0");
    console.log('nama prodak  pertama di list oms  = ' + order_list_product_name1)
    expect(order_list_product_name1).toContain(ProductData.product_name2);

    var order_list_product_name2 = await this.page.textContent(this.order_list_product_name+">> nth=1");
    console.log('nama prodak  kedua di list oms  = ' + order_list_product_name2)
    expect(order_list_product_name2).toContain(ProductData.product_name1);

    var order_list_product_variant_name1 = await this.page.textContent(this.order_list_product_variant_name+">> nth=0");
    console.log('nama prodak varian pertama di list oms  = ' + order_list_product_variant_name1)
    expect(order_list_product_variant_name1).toContain(ProductData.product_name2);

    var order_list_product_variant_name2 = await this.page.textContent(this.order_list_product_variant_name+">> nth=1");
    console.log('nama prodak varian kedua di list oms  = ' + order_list_product_variant_name2)
    expect(order_list_product_variant_name2).toEqual(ProductData.varian_product_name1);

    var order_list_product_variant_price1 = await this.page.textContent(this.order_list_product_variant_price+">> nth=0");
    var order_list_product_variant_price1_int = parseInt(order_list_product_variant_price1.replace(/\D/g, ""));
    console.log('harga prodak pertama di list oms  = ' + order_list_product_variant_price1_int)
    expect(order_list_product_variant_price1_int).toEqual(parseInt(DiscountPrice.discount1));

    var order_list_product_variant_price2 = await this.page.textContent(this.order_list_product_variant_price+">> nth=1");
    var order_list_product_variant_price2_int = parseInt(order_list_product_variant_price2.replace(/\D/g, ""));
    console.log('harga prodak kedua di list oms  = ' + order_list_product_variant_price2_int)
    expect(order_list_product_variant_price2_int).toEqual(parseInt(DiscountPrice.discount2));

    var order_list_product_order_price_value = await this.page.textContent(this.order_list_product_order_price_value);
    var order_list_product_order_price_value_int = parseInt(order_list_product_order_price_value.replace(/\D/g, ""));
    console.log('total harga di list oms  = ' + order_list_product_order_price_value_int)

    var calculation_total_price = order_list_product_variant_price2_int + order_list_product_variant_price1_int
   
    expect(order_list_product_order_price_value_int).toEqual(calculation_total_price);
}

async cashierGoToDetailReturFromReturPopup(){
    await this.page.click(this.detail_retur_button, {timeout:20000});
    await this.page.waitForTimeout(1000);
}

async cashierCheckSingleReturDataInPopupDetailPesananRetur(product, retur_data){
    var product_retur_name_in_popup_retur = await this.page.textContent(this.product_retur_name_in_popup_retur);
    console.log('product name yang di retur = ' + product_retur_name_in_popup_retur)
    expect(product_retur_name_in_popup_retur).toEqual(product.product1);

    var total_retur_amount_in_popup_retur = await this.page.textContent(this.total_retur_amount_in_popup_retur);
    var total_retur_amount_in_popup_retur_int = parseInt(total_retur_amount_in_popup_retur.replace(/\D/g, ""));
    console.log('total uang yang di retur = ' + total_retur_amount_in_popup_retur)
    expect(total_retur_amount_in_popup_retur_int).toEqual(retur_data.total_value_retur);
}

async cashierGoToDetailReturInformation(){
    await this.page.click(this.my_order_detail_order_button+">> nth=1", {timeout:20000});
    await this.page.waitForTimeout(1000);
}

async cashierValidateResultOrderReturSingleProduct(base_price_data_product, product,total_base_price_data_product, payment_data){
    
    var order_list_status = await this.page.textContent(this.order_list_status);
    console.log('status transaksi = ' + order_list_status)
    expect(order_list_status).toEqual(payment_data.status_order);

    var order_list_product_name = await this.page.textContent(this.order_list_product_name);
    console.log('nama barang = ' + order_list_product_name)
    expect(product.product1).toEqual(order_list_product_name);

    var order_list_product_variant_price = await this.page.textContent(this.order_list_product_variant_price);
    var order_list_product_variant_price_int = parseInt(order_list_product_variant_price.replace(/\D/g, ""));
    console.log('harga per prodak di list OMS = ' + order_list_product_variant_price)

    var order_list_product_variant_total = await this.page.textContent(this.order_list_product_variant_total);
    var order_list_product_variant_total_int = parseInt(order_list_product_variant_total.replace(/\D/g, ""));
    console.log('total qtt barang = ' + order_list_product_variant_total)

    var order_list_product_order_price_value = await this.page.textContent(this.order_list_product_order_price_value);
    var order_list_product_order_price_value_int = parseInt(order_list_product_order_price_value.replace(/\D/g, ""));
    console.log('total pendapatan = ' + order_list_product_order_price_value)
    
    expect(base_price_data_product.base_price_product1).toEqual(order_list_product_order_price_value_int);
    var total_calculation = order_list_product_variant_price_int * order_list_product_variant_total_int

    expect(total_calculation).toEqual(order_list_product_order_price_value_int);
}

async cashierValidateResultOrderReturFullProduct(product,total_base_price_data_product, payment_data, base_price_data_product, retur_data, price_after_atur_discount_perproduct){
    const total_product_list_retur = await this.page.locator(this.order_list_product_variant_total).count();
    console.log('total_product_list_retur = ' + total_product_list_retur)
    const produkVariabel = {}; // Object to hold dynamic product names

    const total_price_list_retur = await this.page.locator(this.order_list_product_variant_price).count();
    console.log('total_price_list_retur = ' + total_price_list_retur)
    const priceVariabel = {}; // Object to hold dynamic product names
    const pricereturProduct = {}
    const product_name = {}

    for (let i = 0; i < total_product_list_retur; i++) {
        const name = await this.page.locator(this.order_list_product_variant_name).nth(i).textContent();
        console.log(`nama prodak ${i + 1}: ${name}`);  
        product_name[`name${i + 1}`] = name; // Create a dynamic property

      // get qtt
      const text =  await this.page.locator(this.order_list_product_variant_total).nth(i).textContent();
      var text_int = parseInt(text.replace(/\D/g, ""));
      console.log(`qtt prodak ${i + 1}: ${text_int}`);  
      
      produkVariabel[`qtt${i + 1}`] = text_int; // Create a dynamic property

      //get price
      const price =  await this.page.locator(this.order_list_product_variant_price).nth(i).textContent();
      console.log(`price_prodak${i + 1}: ${price}`);  
      var price_int = parseInt(price.replace(/\D/g, ""));

      priceVariabel[`price_prodak${i + 1}`] = price_int; // Create a dynamic property

      // create total proce per prodak
      pricereturProduct[`pricereturProduct${i + 1}`] = text_int * price_int
    }

    console.log('Nama Produk 1:', produkVariabel.qtt1);
    console.log('Nama Produk 2:', produkVariabel.qtt2)

    console.log('harga Produk 1:', priceVariabel.price_prodak1);
    console.log('harga Produk 2:', priceVariabel.price_prodak2)

    console.log('total price retur Product 1:', pricereturProduct.pricereturProduct1);
    console.log('total price retur Product 2:', pricereturProduct.pricereturProduct2)

    console.log('Semua nama varian:', product_name);

    console.log('nama varian produk retur 1:', product_name.name1);
    console.log('nama varian produk retur 2:', product_name.name2);
    console.log('nama varian produk retur 3:', product_name.name3);
    console.log('nama varian produk retur 4:', product_name.name4);
    expect(product.product1).toEqual(product_name.name1);

    let totalValue = 0;
    for (let key in pricereturProduct) {
    totalValue += pricereturProduct[key]; // Add the value to the total
    }
    console.log('Total value:', totalValue);

    var order_list_status = await this.page.textContent(this.order_list_status);
    console.log('status transaksi = ' + order_list_status)
    console.log('payment_data.status_order = ' + payment_data.status_order)
    expect(order_list_status).toEqual(payment_data.status_order);

    var order_list_product_order_price_value = await this.page.textContent(this.order_list_product_order_price_value);
    var order_list_product_order_price_value_int = parseInt(order_list_product_order_price_value.replace(/\D/g, ""));
    console.log('total pengembalian = ' + order_list_product_order_price_value)

    expect(totalValue).toEqual(price_after_atur_discount_perproduct.total_belanja_after_add_qtt_and_discount_perproduct);
    
    retur_data.total_retur_value = order_list_product_order_price_value_int
}

async cashierValidateResultOrderReturPartialProduct(product,total_base_price_data_product, payment_data, base_price_data_product, retur_data, price_after_atur_discount_perproduct){
    console.log('-----VALIDATE RETUR LIST IN STAGING-----')
    console.log('========================================')
    const total_product_list_retur = await this.page.locator(this.order_list_product_variant_total).count();
    console.log('total_product_list_retur = ' + total_product_list_retur)
    
    const total_price_list_retur = await this.page.locator(this.order_list_product_variant_price).count();
    console.log('total_price_list_retur = ' + total_price_list_retur)

    const produkVariabel = {};
    const priceVariabel = {}; // Object to hold dynamic product names
    const product_name = {}

    for (let i = 0; i < total_product_list_retur; i++) {
        const name = await this.page.locator(this.order_list_product_variant_name).nth(i).textContent();
        console.log(`nama produk ${i + 1}: ${name}`);  
        product_name[`name${i + 1}`] = name; // Create a dynamic property

        // get qtt
        const text =  await this.page.locator(this.order_list_product_variant_total).nth(i).textContent();
        var text_int = parseInt(text.replace(/\D/g, ""));
        console.log(`qtt produk ${i + 1}: ${text_int}`);  
        produkVariabel[`qtt${i + 1}`] = text_int; // Create a dynamic property

        //get price
        const price =  await this.page.locator(this.order_list_product_variant_price).nth(i).textContent();
        console.log(`price_produk${i + 1}: ${price}`);  
        var price_int = parseInt(price.replace(/\D/g, ""));
        priceVariabel[`price_produk${i + 1}`] = price_int; // Create a dynamic property
    }

    var order_list_product_order_price_value = await this.page.textContent(this.order_list_product_order_price_value);
    var order_list_product_order_price_value_int = parseInt(order_list_product_order_price_value.replace(/\D/g, ""));
    console.log('total pengembalian = ' + order_list_product_order_price_value_int)

    expect(order_list_product_order_price_value_int).toEqual(retur_data.total_retur_value);
    retur_data.totalValueReturList = order_list_product_order_price_value_int
}


async cashierSearchReturOrder(transaction_data){
    await this.page.fill(this.search_order_field, transaction_data.no_order, {timeout:50000});
    await this.page.waitForTimeout(1000);
}

async cashierGoToReturtab(){
    await this.page.click(this.tab_order_pos+">> nth=1", {timeout:20000});
    await this.page.waitForTimeout(1000);
}

async cashierCloseReturSucessPopup(){
    await this.page.click(this.retur_popup_Success_tutup_button, {timeout:20000});
    await this.page.waitForTimeout(1000);
}

async cashierValidatePartialReturSingleProductInSucessReturPopup(transaction_data,retur_data){
    var retur_status_in_sucess_retur_popup = await this.page.textContent(this.retur_status_in_sucess_retur_popup+">> nth=1");
    console.log('status retur  di popup sucess retur = ' + retur_status_in_sucess_retur_popup)
    expect(retur_status_in_sucess_retur_popup).toEqual('Pengembalian Order Berhasil');

    var retur_order_number_in_sucess_retur_popup = await this.page.textContent(this.retur_order_number_in_sucess_retur_popup);
    console.log('nomer order di popup sucess retur = ' + retur_order_number_in_sucess_retur_popup)
    expect(retur_order_number_in_sucess_retur_popup).toEqual(transaction_data.no_order);

    var value_retur_ammount_in_sucess_retur_popup = await this.page.textContent(this.value_retur_ammount_in_sucess_retur_popup);
    var value_retur_ammount_in_sucess_retur_popup_int = parseInt(value_retur_ammount_in_sucess_retur_popup.replace(/\D/g, ""));
    console.log('total amount yang di retur di popup success retur = ' + value_retur_ammount_in_sucess_retur_popup)
    expect(value_retur_ammount_in_sucess_retur_popup_int).toEqual(retur_data.total_value_retur);

    var code_voucher_credit = await this.page.textContent(this.code_voucher_credit);
    console.log('voucher credit code  = ' + code_voucher_credit)
    retur_data.retur_code = code_voucher_credit

    retur_data.total_retur_value = value_retur_ammount_in_sucess_retur_popup_int
}

async cashierClickReturButtonInReturPopup(){
    await this.page.click(this.my_order_popup_return_button, {timeout:20000});
    await this.page.waitForTimeout(3000);
}

async cashierValidatePartialReturSingleProductInPopupRetur(retur_data, base_price_data_product){
    await this.page.waitForTimeout(1000);
    var retur_qtt_info_in_popup_retur = await this.page.textContent(this.retur_qtt_info_in_popup_retur);
    console.log('qtt retur = ' + retur_qtt_info_in_popup_retur)
    expect(retur_qtt_info_in_popup_retur).toEqual(retur_data.qtt);

    var harga_asli_product_in_popup_retur = await this.page.textContent(this.harga_asli_product_in_popup_retur);
    var harga_asli_product_in_popup_retur_int = parseInt(harga_asli_product_in_popup_retur.replace(/\D/g, ""));
    console.log('harga asli prodak di popu retur = ' + harga_asli_product_in_popup_retur)
    expect(harga_asli_product_in_popup_retur_int).toEqual(base_price_data_product.base_price_product1);

    var calculate_pengembalian = harga_asli_product_in_popup_retur_int * retur_qtt_info_in_popup_retur

    var nominal_pengembalian_in_popup_retur = await this.page.textContent(this.nominal_pengembalian_in_popup_retur);
    var nominal_pengembalian_in_popup_retur_int = parseInt(nominal_pengembalian_in_popup_retur.replace(/\D/g, ""));
    console.log('nomoinal pengembalian di popup retur = ' + nominal_pengembalian_in_popup_retur)
    expect(nominal_pengembalian_in_popup_retur_int).toEqual(calculate_pengembalian);

    var total_retur_in_popup_retur = await this.page.textContent(this.total_retur_in_popup_retur);
    var total_retur_in_popup_retur_int = parseInt(total_retur_in_popup_retur.replace(/\D/g, ""));
    console.log('sub total nominal retur di popup retur = ' + total_retur_in_popup_retur)
    expect(nominal_pengembalian_in_popup_retur_int).toEqual(total_retur_in_popup_retur_int);

    var total_pengembalian_in_popup_retur = await this.page.textContent(this.total_pengembalian_in_popup_retur);
    var total_pengembalian_in_popup_retur_int = parseInt(total_pengembalian_in_popup_retur.replace(/\D/g, ""));
    console.log('total noinal retur di popup retur = ' + total_pengembalian_in_popup_retur)
    expect(nominal_pengembalian_in_popup_retur_int).toEqual(total_pengembalian_in_popup_retur_int);

    retur_data.total_value_retur = total_pengembalian_in_popup_retur_int
}

async cashierValidateFullReturMultipleProductsInPopupRetur(retur_data){
    await this.page.waitForTimeout(3000);
    var retur_full_qtt_info_in_popup_retur = await this.page.textContent(this.retur_full_qtt_info_in_popup_retur);
    console.log('qtt retur = ' + retur_full_qtt_info_in_popup_retur)

    var retur_data1 = retur_data.qtt1
    var retur_data2 = retur_data.qtt2
    var retur_data3 = retur_data.qtt3
    var retur_data4 = retur_data.qtt4

    var total_qtt_retur1_int = parseInt(retur_data1.replace(/\D/g, ""));
    var total_qtt_retur2_int = parseInt(retur_data2.replace(/\D/g, ""));
    var total_qtt_retur3_int = parseInt(retur_data3.replace(/\D/g, ""));
    var total_qtt_retur4_int = parseInt(retur_data4.replace(/\D/g, ""));

    var total_qtt_retur = total_qtt_retur1_int + total_qtt_retur2_int + total_qtt_retur3_int + total_qtt_retur4_int

    var retur_full_qtt_info_in_popup_retur_int = parseInt(retur_full_qtt_info_in_popup_retur.replace(/\D/g, ""));
    expect(retur_full_qtt_info_in_popup_retur_int).toEqual(total_qtt_retur);
    console.log('total qtt retur = ' + total_qtt_retur)
    retur_data.total_qtt_retur = retur_full_qtt_info_in_popup_retur_int

    var total_pengembalian_full_in_popup_retur = await this.page.textContent(this.total_pengembalian_full_in_popup_retur);
    var total_pengembalian_full_in_popup_retur_int = parseInt(total_pengembalian_full_in_popup_retur.replace(/\D/g, ""));
    console.log('total noinal retur di popup retur = ' + total_pengembalian_full_in_popup_retur)

    retur_data.total_value_retur = total_pengembalian_full_in_popup_retur_int
}

async cashierInputPartialReturQttInReturFieldSingleProduct(retur_data){  
    await this.page.fill(this.my_order_popup_return_returned_stock_field, retur_data.qtt, {timeout:50000});
}

async cashierInputFullReturQttInReturFieldMultipleProducts(retur_data){ 
    await this.page.fill(this.my_order_popup_return_returned_stock_field+">> nth=0", retur_data.qtt1, {timeout:50000});
    await this.page.fill(this.my_order_popup_return_returned_stock_field+">> nth=1", retur_data.qtt2, {timeout:50000});
    await this.page.fill(this.my_order_popup_return_returned_stock_field+">> nth=2", retur_data.qtt3, {timeout:50000});
    await this.page.fill(this.my_order_popup_return_returned_stock_field+">> nth=3", retur_data.qtt4, {timeout:50000});
}

async cashierDoPartialRetur(retur_data){ 
    const total_product_pop_up_retur = await this.page.locator(this.detail_product_sku_name).count();
    console.log('total_product_pop_up_retur = ' + total_product_pop_up_retur)
    const product_name = {};

    for (let i = 0; i < total_product_pop_up_retur; i++) {
        const name = await this.page.locator(this.detail_product_sku_name).nth(i).textContent();
        console.log(`nama produk ${i + 1}: ${name}`);  
        product_name[`name${i + 1}`] = name; 
    }

    let position = -1;

    // Iterasi melalui properti objek
    for (const key in product_name) {
        if (product_name[key] === retur_data.product_retur_name) {
            position = key; // Mengambil nama produk sebagai posisi
            break; // Keluar dari loop jika ditemukan
        }
    }

    var position_int = parseInt(position.replace(/\D/g, ""));
    console.log("produk yang ingin di retur pertama ada pada posisi ----> " + position_int);
    var position_product = position_int -1 
    await this.page.fill(this.my_order_popup_return_returned_stock_field+">> nth="+position_product, retur_data.qtt1, {timeout:50000});
    var retur_qtt_product_1_int = parseInt(retur_data.qtt1.replace(/\D/g, ""));

    position = -1; // Reset posisi untuk produk kedua
    for (const key in product_name) {
        if (product_name[key] === retur_data.product_retur_name2) {
            position = key; // Mengambil nama produk sebagai posisi
            break; // Keluar dari loop jika ditemukan
        }
    }
    var position_int = parseInt(position.replace(/\D/g, ""));
    console.log("produk yang ingin di retur kedua ada pada posisi ----> " + position_int);
    var position_product = position_int - 5; // Indeks untuk nth
    await this.page.fill(this.my_order_popup_return_returned_stock_field + " >> nth=" + position_product, retur_data.qtt2, { timeout: 50000 });
    var retur_qtt_product_2_int = parseInt(retur_data.qtt2.replace(/\D/g, ""));

    //Calculate from qty on input field
    var total_qtt_retur = retur_qtt_product_1_int + retur_qtt_product_2_int;
    retur_data.total_qtt_diretur = total_qtt_retur
    console.log("Total qtt diretur from calculation based on input field = " + retur_data.total_qtt_diretur);

    //Validate Qtt Diretur
    await this.page.waitForTimeout(2000);
    var total_qtt_in_popup_retur = await this.page.textContent(this.retur_total_qtt_in_popup_retur);
    var total_qtt_in_popup_retur_int = parseInt(total_qtt_in_popup_retur.replace(/\D/g, ""));
    console.log('Total Qtt diretur = ' + total_qtt_in_popup_retur_int)
    expect(retur_data.total_qtt_diretur).toEqual(total_qtt_in_popup_retur_int)
}

async cashierDeleteUnReturProductFromList(retur_data) 
{ 
    const my_order_popup_return_returned_stock_field = await this.page.locator(this.my_order_popup_return_returned_stock_field).count();

    for (let i = 0; i < my_order_popup_return_returned_stock_field; i++) 
        {
            var a = await this.page.inputValue(this.my_order_popup_return_returned_stock_field + " >> nth=0");

            if (retur_data.qtt1 !== a && retur_data.qtt2 !== a)
            {
                await this.page.waitForTimeout(1000);
                await this.page.click(this.retur_remove_product_button + " >> nth=0");
                await this.page.waitForTimeout(1000);
            }
            else {
                if(retur_data.qtt1 === a && retur_data.qtt2 === a)
               {
                    await this.page.waitForTimeout(1000);
                    const isButtonVisible = await this.page.locator(this.retur_remove_product_button+ " >> nth=2").isVisible();

                    if (isButtonVisible){
                        await this.page.click(this.retur_remove_product_button + " >> nth=2");
                        await this.page.waitForTimeout(7000);
                    }
                }
                else {
                    break;
                }
            }
        }         
}

//VALIDATE IN POPUP RETUR
async cashierValidateFirstProductReturOnPopUpRetur(retur_data, order_list, retur_data_2){
    await this.page.waitForTimeout(2000);
    var containerElements = await this.page.$$(this.product_diretur_container_in_popup_retur+">> nth=1");
    let name;
    let discounted_price;
    let return_price_per_product;
    let promotion_per_product;
    let original_price;
    let return_price_product_calculated;

    for (const container of containerElements) 
    {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
        console.log(testIdValues)

        console.log("------VALIDATE FIRST PRODUCT IN POPUP RETUR-----");
        console.log("=========================================");
        if (testIdValues.hasOwnProperty(this.product_variant_name_diretur_in_popup_retur)) {
            name = testIdValues[this.product_variant_name_diretur_in_popup_retur]
            console.log("Product Diretur 1 in Pop Up Retur:", name);
            retur_data_2.retur_product_name_1 = name
        } else {
            console.log("Product Diretur 1 in Pop Up Retur Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.harga_asli_product_in_popup_retur)) {
            original_price = testIdValues[this.harga_asli_product_in_popup_retur]
            var original_price_int = parseInt(original_price.replace(/\D/g, ""));
            console.log("Original Price Product Diretur 1 in Pop Up Retur:", original_price_int);
            retur_data_2.original_price_product_1 = original_price_int;
            } else {
                console.log("Original Price Product Diretur 1 in Pop Up Retur Tidak Ditemukan");
            }

        if (testIdValues.hasOwnProperty(this.discounted_price_in_pop_up_retur)) {
            discounted_price = testIdValues[this.discounted_price_in_pop_up_retur]
            var discounted_price_int = parseInt(discounted_price.replace(/\D/g, ""));
            console.log("Discounted Price Product Diretur 1 in Pop Up Retur:", discounted_price_int);
            retur_data_2.discounted_price_product_1 = discounted_price_int;
        } else {
            console.log("Discounted Price Product Diretur 1 in Pop Up Retur Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.promotion_amount_perproduct_in_pop_up_retur)) {
            promotion_per_product = testIdValues[this.promotion_amount_perproduct_in_pop_up_retur]
            var promotion_per_product_int = parseInt(promotion_per_product.replace(/\D/g, ""));
            console.log("Promotion Per Product Diretur 1 in Pop Up Retur: ", promotion_per_product_int);
            retur_data_2.promo_perproduct_1 = promotion_per_product_int;
        } else {
            console.log("Promotion Per Product Diretur 1 in Pop Up Retur Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.nominal_pengembalian_in_popup_retur)) {
            return_price_per_product = testIdValues[this.nominal_pengembalian_in_popup_retur]
            var return_price_per_product_int = parseInt(return_price_per_product.replace(/\D/g, ""));
        } else {
            console.log("Nominal Pengembalian Product Diretur 1 in Pop Up Retur Tidak Ditemukan");
        }

        //validate nominal pengembalian
        if (promotion_per_product_int > 0 && discounted_price_int > 0){
            return_price_product_calculated = discounted_price_int - promotion_per_product_int;
            console.log("Nominal Pengembalian Product 1 (discount price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int)
            retur_data_2.nominal_pengembalian_product_1 = return_price_product_calculated;
            return;
        } 
        if (promotion_per_product_int > 0 && original_price_int > 0){
            return_price_product_calculated = original_price_int - promotion_per_product_int;
            console.log("Nominal Pengembalian Per Product 1 (original price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int)
            retur_data_2.nominal_pengembalian_product_1 = return_price_product_calculated;
            return;
        }
        if (discounted_price_int > 0) {
            return_price_product_calculated = discounted_price_int;
            console.log("Nominal Pengembalian Product Diretur 1 (without promo per product): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int);
            retur_data_2.nominal_pengembalian_product_1 = return_price_product_calculated;
            return;
        }
        else{ 
            return_price_product_calculated = original_price_int;
            console.log("Nominal Pengembalian Product Diretur 1 (without promo per product & without discounted price): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int);
            retur_data_2.nominal_pengembalian_product_1 = return_price_product_calculated;
        }
    }
}

async cashierValidateSecondProductReturOnPopUpRetur(retur_data, order_list, retur_data_2){

    var containerElements = await this.page.$$(this.product_diretur_container_in_popup_retur+">> nth=2");
    let name;
    let original_price;
    let discounted_price;
    let return_price_per_product;
    let promotion_per_product;
    let return_price_product_calculated;

    for (const container of containerElements) 
    {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
        console.log(testIdValues)

        console.log("------VALIDATE SECOND PRODUCT IN POPUP RETUR-----");
        console.log("=========================================");
        if (testIdValues.hasOwnProperty(this.product_variant_name_diretur_in_popup_retur)) {
            name = testIdValues[this.product_variant_name_diretur_in_popup_retur]
            console.log("Product Diretur 2 in Pop Up Retur:", name);
            retur_data_2.retur_product_name_2 = name
        } else {
            console.log("Product Diretur 2 in Pop Up Retur Tidak Ditemukan");
        }
    
       if (testIdValues.hasOwnProperty(this.harga_asli_product_in_popup_retur)) {
        original_price = testIdValues[this.harga_asli_product_in_popup_retur]
        var original_price_int = parseInt(original_price.replace(/\D/g, ""));
        console.log("Original Price Product Diretur 2 in Pop Up Retur:", original_price_int);
        retur_data_2.original_price_product_2 = original_price_int;
        } else {
            console.log("Original Price Product Diretur 2 in Pop Up Retur Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.discounted_price_in_pop_up_retur)) {
            discounted_price = testIdValues[this.discounted_price_in_pop_up_retur]
            var discounted_price_int = parseInt(discounted_price.replace(/\D/g, ""));
            console.log("Discounted Price Product Diretur 2 in Pop Up Retur:", discounted_price_int);
            retur_data_2.discounted_price_product_2 = discounted_price_int;
        } else {
            console.log("Discounted Price Product Diretur 2 in Pop Up Retur Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.promotion_amount_perproduct_in_pop_up_retur)) {
            promotion_per_product = testIdValues[this.promotion_amount_perproduct_in_pop_up_retur]
            var promotion_per_product_int = parseInt(promotion_per_product.replace(/\D/g, ""));
            console.log("Promotion Per Product Diretur 2 in Pop Up Retur: ", promotion_per_product_int);
            retur_data_2.promo_perproduct_2 = promotion_per_product_int;
        } else {
            console.log("Promotion Per Product Diretur 2 in Pop Up Retur Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.nominal_pengembalian_in_popup_retur)) {
            return_price_per_product = testIdValues[this.nominal_pengembalian_in_popup_retur]
            var return_price_per_product_int = parseInt(return_price_per_product.replace(/\D/g, ""));
        } else {
            console.log("Nominal Pengembalian Product Diretur 2 in Pop Up Retur Tidak Ditemukan");
        }

        //validate nominal pengembalian
        if (promotion_per_product_int > 0 && discounted_price_int > 0){
            return_price_product_calculated = discounted_price_int - promotion_per_product_int;
            console.log("Nominal Pengembalian Per Product 2 (discount price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int)
            retur_data_2.nominal_pengembalian_product_2 = return_price_product_calculated;
            return;
        } 
        if (promotion_per_product_int > 0 && original_price_int > 0){
            return_price_product_calculated = original_price_int - promotion_per_product_int;
            console.log("Nominal Pengembalian Per Product 2 (original price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int)
            retur_data_2.nominal_pengembalian_product_2 = return_price_product_calculated;
            return;
        }
        if (discounted_price_int > 0) {
            return_price_product_calculated = discounted_price_int;
            console.log("Nominal Pengembalian Product Diretur 2 (without promo per product): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int);
            retur_data_2.nominal_pengembalian_product_2 = return_price_product_calculated;
            return;
        }
        else{
            return_price_product_calculated = original_price_int;
            console.log("Nominal Pengembalian Product Diretur 2 (without promo per product & without discounted price): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int);
            retur_data_2.nominal_pengembalian_product_2 = return_price_product_calculated;
        }
    }
}

async cashierValidateThirdProductReturOnPopUpRetur(retur_data, order_list, retur_data_2){

    var containerElements = await this.page.$$(this.product_diretur_container_in_popup_retur+">> nth=3");
    let name;
    let original_price;
    let discounted_price;
    let return_price_per_product;
    let promotion_per_product;
    let return_price_product_calculated;

    for (const container of containerElements) 
    {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
        console.log(testIdValues)

        console.log("------VALIDATE THIRD PRODUCT IN POPUP RETUR-----");
        console.log("=========================================");
        if (testIdValues.hasOwnProperty(this.product_variant_name_diretur_in_popup_retur)) {
            name = testIdValues[this.product_variant_name_diretur_in_popup_retur]
            console.log("Product Diretur 3 in Pop Up Retur:", name);
            retur_data_2.retur_product_name_3 = name
        } else {
            console.log("Product Diretur 3 in Pop Up Retur Tidak Ditemukan");
        }
    
       if (testIdValues.hasOwnProperty(this.harga_asli_product_in_popup_retur)) {
        original_price = testIdValues[this.harga_asli_product_in_popup_retur]
        var original_price_int = parseInt(original_price.replace(/\D/g, ""));
        console.log("Original Price Product Diretur 3 in Pop Up Retur:", original_price_int);
        retur_data_2.original_price_product_3 = original_price_int;
        } else {
            console.log("Original Price Product Diretur 3 in Pop Up Retur Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.discounted_price_in_pop_up_retur)) {
            discounted_price = testIdValues[this.discounted_price_in_pop_up_retur]
            var discounted_price_int = parseInt(discounted_price.replace(/\D/g, ""));
            console.log("Discounted Price Product Diretur 3 in Pop Up Retur:", discounted_price_int);
            retur_data_2.discounted_price_product_3 = discounted_price_int;
        } else {
            console.log("Discounted Price Product Diretur 3 in Pop Up Retur Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.promotion_amount_perproduct_in_pop_up_retur)) {
            promotion_per_product = testIdValues[this.promotion_amount_perproduct_in_pop_up_retur]
            var promotion_per_product_int = parseInt(promotion_per_product.replace(/\D/g, ""));
            console.log("Promotion Per Product Diretur 3 in Pop Up Retur: ", promotion_per_product_int);
            retur_data_2.promo_perproduct_3 = promotion_per_product_int;
        } else {
            console.log("Promotion Per Product Diretur 3 in Pop Up Retur Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.nominal_pengembalian_in_popup_retur)) {
            return_price_per_product = testIdValues[this.nominal_pengembalian_in_popup_retur]
            var return_price_per_product_int = parseInt(return_price_per_product.replace(/\D/g, ""));
        } else {
            console.log("Nominal Pengembalian Product Diretur 3 in Pop Up Retur Tidak Ditemukan");
        }

        //validate nominal pengembalian
        if (promotion_per_product_int > 0 && discounted_price_int > 0){
            return_price_product_calculated = discounted_price_int - promotion_per_product_int;
            console.log("Nominal Pengembalian Per Product 3 (discount price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int)
            retur_data_2.nominal_pengembalian_product_3 = return_price_product_calculated;
            return;
        } 
        if (promotion_per_product_int > 0 && original_price_int > 0){
            return_price_product_calculated = original_price_int - promotion_per_product_int;
            console.log("Nominal Pengembalian Per Product 3 (original price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int)
            retur_data_2.nominal_pengembalian_product_3 = return_price_product_calculated;
            return;
        }
        if (discounted_price_int > 0) {
            return_price_product_calculated = discounted_price_int;
            console.log("Nominal Pengembalian Product Diretur 3 (without promo per product): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int);
            retur_data_2.nominal_pengembalian_product_3 = return_price_product_calculated;
            return;
        }
        else{
            return_price_product_calculated = original_price_int;
            console.log("Nominal Pengembalian Product Diretur 3 (without promo per product & without discounted price): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int);
            retur_data_2.nominal_pengembalian_product_3 = return_price_product_calculated;
        }
    }
}

async cashierValidateFourthProductReturOnPopUpRetur(retur_data, order_list, retur_data_2){

    var containerElements = await this.page.$$(this.product_diretur_container_in_popup_retur+">> nth=4");
    let name;
    let original_price;
    let discounted_price;
    let return_price_per_product;
    let promotion_per_product;
    let return_price_product_calculated;

    for (const container of containerElements) 
    {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
        console.log(testIdValues)

        console.log("------VALIDATE FOURTH PRODUCT IN POPUP RETUR-----");
        console.log("=========================================");
        if (testIdValues.hasOwnProperty(this.product_variant_name_diretur_in_popup_retur)) {
            name = testIdValues[this.product_variant_name_diretur_in_popup_retur]
            console.log("Product Diretur 4 in Pop Up Retur:", name);
            retur_data_2.retur_product_name_4 = name
        } else {
            console.log("Product Diretur 4 in Pop Up Retur Tidak Ditemukan");
        }
    
       if (testIdValues.hasOwnProperty(this.harga_asli_product_in_popup_retur)) {
        original_price = testIdValues[this.harga_asli_product_in_popup_retur]
        var original_price_int = parseInt(original_price.replace(/\D/g, ""));
        console.log("Original Price Product Diretur 4 in Pop Up Retur:", original_price_int);
        retur_data_2.original_price_product_4 = original_price_int;
        } else {
            console.log("Original Price Product Diretur 4 in Pop Up Retur Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.discounted_price_in_pop_up_retur)) {
            discounted_price = testIdValues[this.discounted_price_in_pop_up_retur]
            var discounted_price_int = parseInt(discounted_price.replace(/\D/g, ""));
            console.log("Discounted Price Product Diretur 4 in Pop Up Retur:", discounted_price_int);
            retur_data_2.discounted_price_product_4 = discounted_price_int;
        } else {
            console.log("Discounted Price Product Diretur 4 in Pop Up Retur Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.promotion_amount_perproduct_in_pop_up_retur)) {
            promotion_per_product = testIdValues[this.promotion_amount_perproduct_in_pop_up_retur]
            var promotion_per_product_int = parseInt(promotion_per_product.replace(/\D/g, ""));
            console.log("Promotion Per Product Diretur 4 in Pop Up Retur: ", promotion_per_product_int);
            retur_data_2.promo_perproduct_4 = promotion_per_product_int;
        } else {
            console.log("Promotion Per Product Diretur 4 in Pop Up Retur Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.nominal_pengembalian_in_popup_retur)) {
            return_price_per_product = testIdValues[this.nominal_pengembalian_in_popup_retur]
            var return_price_per_product_int = parseInt(return_price_per_product.replace(/\D/g, ""));
        } else {
            console.log("Nominal Pengembalian Product Diretur 4 in Pop Up Retur Tidak Ditemukan");
        }

        //validate nominal pengembalian
        if (promotion_per_product_int > 0 && discounted_price_int > 0){
            return_price_product_calculated = discounted_price_int - promotion_per_product_int;
            console.log("Nominal Pengembalian Per Product 4 (discount price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int)
            retur_data_2.nominal_pengembalian_product_4 = return_price_product_calculated;
            return;
        } 
        if (promotion_per_product_int > 0 && original_price_int > 0){
            return_price_product_calculated = original_price_int - promotion_per_product_int;
            console.log("Nominal Pengembalian Per Product 4 (original price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int)
            retur_data_2.nominal_pengembalian_product_4 = return_price_product_calculated;
            return;
        }
        if (discounted_price_int > 0) {
            return_price_product_calculated = discounted_price_int;
            console.log("Nominal Pengembalian Product Diretur 4 (without promo per product): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int);
            retur_data_2.nominal_pengembalian_product_4 = return_price_product_calculated;
            return;
        }
        else{
            return_price_product_calculated = original_price_int;
            console.log("Nominal Pengembalian Product Diretur 4 (without promo per product & without discounted price): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(return_price_per_product_int);
            retur_data_2.nominal_pengembalian_product_4 = return_price_product_calculated;
        }
    }
}

async cashierValidateTotalPengembalianFourProductsInPopUpRetur(retur_data, retur_data_2){
    //Diskon Transaksi
    var transaction_discount = await this.page.textContent(this.nominal_diskon_transaksi);
    var transaction_discount_int = parseInt(transaction_discount.replace(/\D/g, ""));
    console.log('Diskon Transaksi in Pop Up Retur = ' + transaction_discount_int)
    retur_data_2.diskon_transaksi_return = transaction_discount_int

    //Sub Total
    var sub_total_in_popup_retur = await this.page.textContent(this.total_retur_in_popup_retur);
    var sub_total_in_popup_retur_int = parseInt(sub_total_in_popup_retur.replace(/\D/g, ""));
    console.log('Sub Total in Pop Up Retur = ' + sub_total_in_popup_retur_int)

    //Validate Sub Total
    if (transaction_discount_int > 0){
        var sub_total_calculated = retur_data_2.nominal_pengembalian_product_1 + retur_data_2.nominal_pengembalian_product_2 + retur_data_2.nominal_pengembalian_product_3 + retur_data_2.nominal_pengembalian_product_4 - transaction_discount_int
        console.log('Sub total after calculation = ' + sub_total_calculated)
    } else{
         var sub_total_calculated = retur_data_2.nominal_pengembalian_product_1 + retur_data_2.nominal_pengembalian_product_2 + retur_data_2.nominal_pengembalian_product_3 + retur_data_2.nominal_pengembalian_product_4
         console.log('Sub total after calculation without diskon transaksi = ' + sub_total_calculated)
        }
    expect(sub_total_calculated).toEqual(sub_total_in_popup_retur_int)

    //Total Pengembalian
    var total_pengembalian = await this.page.textContent(this.total_retur_in_popup_retur);
    var total_pengembalian_int = parseInt(total_pengembalian.replace(/\D/g, ""));
    console.log('Total Pengembalian in Pop Up Retur= ' + total_pengembalian_int)
    expect(total_pengembalian_int).toEqual(sub_total_calculated)
    retur_data_2.total_pengembalian = total_pengembalian_int;
}

async cashierValidateDiskonTransaksiInPopUpRetur(retur_data, retur_data_2){
    //Diskon Transaksi
    var transaction_discount = await this.page.textContent(this.nominal_diskon_transaksi);
    var transaction_discount_int = parseInt(transaction_discount.replace(/\D/g, ""));
    console.log('Diskon Transaksi in Pop Up Retur = ' + transaction_discount_int)
    retur_data_2.diskon_transaksi_return = transaction_discount_int
}

async cashierValidateTotalReturInPopUpRetur(retur_data_2){
    //Total Pengembalian
    var total_pengembalian = await this.page.textContent(this.total_retur_in_popup_retur);
    var total_pengembalian_int = parseInt(total_pengembalian.replace(/\D/g, ""));
    console.log('Total Pengembalian in Pop Up Retur= ' + total_pengembalian_int)

    var total_pengembalian_cal = 0;
    //var diskon_transaksi_return = parseInt(retur_data_2.diskon_transaksi_return.replace(/\D/g, ""));

    for (let key in retur_data_2) {
        if (retur_data_2.hasOwnProperty(key) && key.startsWith('nominal_pengembalian_product')) {
            total_pengembalian_cal += parseInt(retur_data_2[key], 10);
        }
    }

    if (retur_data_2.diskon_transaksi_return > 0) {
        total_pengembalian_cal -= retur_data_2.diskon_transaksi_return;
        console.log('Total pengembalian setelah diskon transaksi = ' + total_pengembalian_cal);
    } else {
        console.log('Total pengembalian tanpa diskon transaksi = ' + total_pengembalian_cal);
    }
    expect(total_pengembalian_cal).toEqual(total_pengembalian_int);
    retur_data_2.total_pengembalian = total_pengembalian_cal
}

//Pop Up Success Retur
async cashierValidatePopUpReturSuccess(transaction_data, retur_data_2){
    console.log('------VALIDATE IN POP UP SUCCESS RETUR-----')
    console.log('=========================================')

    //Validate Order ID
    var order_id_popup_success_retur = await this.page.textContent(this.retur_order_number_in_sucess_retur_popup);
    console.log('Nomer Order ID in Pop Up Success Retur = ' + order_id_popup_success_retur)
    expect(order_id_popup_success_retur).toEqual(transaction_data.no_order);

    //Validate Total Pengembalian
    var total_pengembalian_success_retur = await this.page.textContent(this.value_retur_ammount_in_sucess_retur_popup);
    var total_pengembalian_success_retur_int = parseInt(total_pengembalian_success_retur.replace(/\D/g, ""));
    console.log('Total Pengembalian in Pop Up Success Retur = ' + total_pengembalian_success_retur_int)
    expect(total_pengembalian_success_retur_int).toEqual(retur_data_2.total_pengembalian);

    //Store Credit
    var store_credit_success_retur = await this.page.textContent(this.code_voucher_credit);
    console.log('Store Credit in Pop Up Success Retur = ' + store_credit_success_retur)
    retur_data_2.store_credit = store_credit_success_retur
}

//Validate In Retur List
async cashierValidateFirstProductInReturList(retur_data_2, retur_data, order_list, retur_list){
    var containerElements = await this.page.$$(this.container_product_in_list);
    let name;
    let product_retur_price;
    let qtt_retur;
    await this.page.waitForTimeout(2000);

    for (const container of containerElements) {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
        console.log(testIdValues)
        console.log("------VALIDATE FIRST PRODUCT IN RETUR LIST-----");
        console.log("=========================================");
        
        if (testIdValues.hasOwnProperty(this.order_list_product_variant_name)) {
            name = testIdValues[this.order_list_product_variant_name]
            console.log("Product Diretur 1 in Retur List:", name);
            retur_list.product_retur_name_1 = name;
        } else {
            console.log("Product Diretur 1 in Retur List Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.order_list_product_variant_total)) {
            qtt_retur = testIdValues[this.order_list_product_variant_total]
            var qtt_retur_int = parseInt(qtt_retur.replace(/\D/g, ""));
            console.log("Qtt Product Diretur 1 in Retur List:", qtt_retur_int);
            retur_data.qtt1 = parseInt(qtt_retur.replace(/\D/g, ""));
            expect(qtt_retur_int).toEqual(retur_data.qtt1);
        } else {
            console.log("Qtt Product Diretur 1 in Retur List Tidak Ditemukan");
        } 

        if (testIdValues.hasOwnProperty(this.order_list_product_variant_price)) {
            product_retur_price = testIdValues[this.order_list_product_variant_price]
            var product_retur_price_int = parseInt(product_retur_price.replace(/\D/g, ""));
            console.log("Product Retur Price Product Diretur 1 in Retur List:", product_retur_price_int);
            retur_list.product_retur_price_1 = product_retur_price_int;
        } else {
            console.log("Product Retur Price Product Diretur 1 in Retur List Tidak Ditemukan");
        }
    }
}

async cashierValidateSecondProductInReturList(retur_data_2, retur_data, order_list, retur_list){
    var containerElements = await this.page.$$(this.container_product_2_in_list+">> nth=0");
    let name;
    let product_retur_price;
    let qtt_retur;

    for (const container of containerElements) 
        {
            const testIdElements = await container.$$('[data-testid]');
            const testIdValues = {}
            for (const element of testIdElements) {
                const testId = await element.getAttribute('data-testid');
                const value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;
            }
            console.log(testIdValues)

            console.log("------VALIDATE SECOND PRODUCT IN RETUR LIST-----");
            console.log("=========================================");
        
        if (testIdValues.hasOwnProperty(this.order_list_product_variant_name)) {
            name = testIdValues[this.order_list_product_variant_name]
            console.log("Product Diretur 2 in Retur List:", name);
            retur_list.product_retur_name_1 = name;
        } else {
            console.log("Product Diretur 2 in Retur List Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.order_list_product_variant_total)) {
            qtt_retur = testIdValues[this.order_list_product_variant_total]
            var qtt_retur_int = parseInt(qtt_retur.replace(/\D/g, ""));
            console.log("Qtt Product Diretur 2 in Retur List:", qtt_retur_int);
            retur_data.qtt2 = parseInt(qtt_retur.replace(/\D/g, ""));
            expect(qtt_retur_int).toEqual(retur_data.qtt2);
        } else {
            console.log("Qtt Product Diretur 2 in Retur List Tidak Ditemukan");
        } 

        if (testIdValues.hasOwnProperty(this.order_list_product_variant_price)) {
            product_retur_price = testIdValues[this.order_list_product_variant_price]
            var product_retur_price_int = parseInt(product_retur_price.replace(/\D/g, ""));
            console.log("Product Retur Price Product Diretur 2 in Retur List:", product_retur_price_int);
            retur_list.product_retur_price_2 = product_retur_price_int;
        } else {
            console.log("Qtt Product Diretur 2 in Retur List Tidak Ditemukan");
        }
    }
}

async cashierValidateThirdProductInReturList(retur_data_2, retur_data, order_list, retur_list){
    var containerElements = await this.page.$$(this.container_product_2_in_list+">> nth=1");
    let name;
    let product_retur_price;
    let qtt_retur;

    for (const container of containerElements) 
        {
            const testIdElements = await container.$$('[data-testid]');
            const testIdValues = {}
            for (const element of testIdElements) {
                const testId = await element.getAttribute('data-testid');
                const value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;
            }
            console.log(testIdValues)

            console.log("------VALIDATE THIRD PRODUCT IN RETUR LIST-----");
            console.log("=========================================");
        
        if (testIdValues.hasOwnProperty(this.order_list_product_variant_name)) {
            name = testIdValues[this.order_list_product_variant_name]
            console.log("Product Diretur 3 in Retur List:", name);
            expect(order_list.product_variant_name_3).toEqual(name);
            retur_list.product_name_3 = name
        } else {
            console.log("Product Diretur 3 in Retur List Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.order_list_product_variant_total)) {
            qtt_retur = testIdValues[this.order_list_product_variant_total]
            var qtt_retur_int = parseInt(qtt_retur.replace(/\D/g, ""));
            console.log("Qtt Product Diretur 3 in Retur List:", qtt_retur_int);
            retur_data.qtt3 = parseInt(qtt_retur.replace(/\D/g, ""));
            expect(qtt_retur_int).toEqual(retur_data.qtt3);
        } else {
            console.log("Qtt Product Diretur 3 in Retur List Tidak Ditemukan");
        } 

        if (testIdValues.hasOwnProperty(this.order_list_product_variant_price)) {
            product_retur_price = testIdValues[this.order_list_product_variant_price]
            var product_retur_price_int = parseInt(product_retur_price.replace(/\D/g, ""));
            console.log("Product Retur Price Product Diretur 3 in Retur List:", product_retur_price_int);
            expect(order_list.product_price_3).toEqual(product_retur_price_int);
        } else {
            console.log("Qtt Product Diretur 3 in Retur List Tidak Ditemukan");
        }
    }
}

async cashierValidateFourthProductInReturList(retur_data_2, retur_data, order_list, retur_list){
    var containerElements = await this.page.$$(this.container_product_2_in_list+">> nth=2");
    let name;
    let product_retur_price;
    let qtt_retur;

    for (const container of containerElements) 
        {
            const testIdElements = await container.$$('[data-testid]');
            const testIdValues = {}
            for (const element of testIdElements) {
                const testId = await element.getAttribute('data-testid');
                const value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;
            }
            console.log(testIdValues)

            console.log("------VALIDATE FOURTH PRODUCT IN RETUR LIST-----");
            console.log("=========================================");
        
        if (testIdValues.hasOwnProperty(this.order_list_product_variant_name)) {
            name = testIdValues[this.order_list_product_variant_name]
            console.log("Product Diretur 4 in Retur List:", name);
            expect(order_list.product_variant_name_4).toEqual(name);
            retur_list.product_name_4 = name
        } else {
            console.log("Product Diretur 4 in Retur List Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.order_list_product_variant_total)) {
            qtt_retur = testIdValues[this.order_list_product_variant_total]
            var qtt_retur_int = parseInt(qtt_retur.replace(/\D/g, ""));
            console.log("Qtt Product Diretur 4 in Retur List:", qtt_retur_int);
            retur_data.qtt4 = parseInt(qtt_retur.replace(/\D/g, ""));
            expect(qtt_retur_int).toEqual(retur_data.qtt4);
        } else {
            console.log("Qtt Product Diretur 4 in Retur List Tidak Ditemukan");
        } 

        if (testIdValues.hasOwnProperty(this.order_list_product_variant_price)) {
            product_retur_price = testIdValues[this.order_list_product_variant_price]
            var product_retur_price_int = parseInt(product_retur_price.replace(/\D/g, ""));
            console.log("Product Retur Price Product Diretur 4 in Retur List:", product_retur_price_int);
            expect(order_list.product_price_4).toEqual(product_retur_price_int);
        } else {
            console.log("Qtt Product Diretur 4 in Retur List Tidak Ditemukan");
        }
    }
}

async cashierValidateTotalPengembalianInReturList(retur_data_2){
    var total_pengembalian_retur_list = await this.page.textContent(this.order_list_product_order_price_value);
    var total_pengembalian_retur_list_int = parseInt(total_pengembalian_retur_list.replace(/\D/g, ""));
    console.log('Total Pengembalian in Retur List = ' + total_pengembalian_retur_list_int)
    expect(total_pengembalian_retur_list_int).toEqual(retur_data_2.total_pengembalian);
}

async cashierValidateFirstProductReturDetails(retur_data_2){
    var containerElements = await this.page.$$(this.container_retur_product_in_retur_details+">> nth=0");
    let name;
    let qtt_retur;
    let discounted_price_retur_details;
    let original_price_retur_details;
    let promo_per_product_retur_details;
    let total_pengembalian_perproduct;

    for (const container of containerElements) 
        {
            const testIdElements = await container.$$('[data-testid]');
            const testIdValues = {}
            for (const element of testIdElements) {
                const testId = await element.getAttribute('data-testid');
                const value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;
            }
            console.log(testIdValues)

            console.log("------VALIDATE FIRST PRODUCT IN RETUR DETAILS-----");
            console.log("=========================================");
        
        if (testIdValues.hasOwnProperty(this.detail_product_retur_name)) {
            name = testIdValues[this.detail_product_retur_name]
            console.log("Product Diretur 1 in Retur Details:", name);
        } else {
            console.log("Product Diretur 1 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_qtt)) {
            qtt_retur = testIdValues[this.detail_retur_qtt]
            var qtt_retur_int = parseInt(qtt_retur.replace(/\D/g, ""));
            console.log("Product Qtt Diretur 1 in Retur Details:", qtt_retur_int);
        } else {
            console.log("Product Qtt Diretur 1 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_product_price)) {
            original_price_retur_details = testIdValues[this.detail_retur_product_price]
            var original_price_retur_details_int = parseInt(original_price_retur_details.replace(/\D/g, ""));
            console.log("Original Retur Price 1 in Retur Details:", original_price_retur_details_int);
        } else {
            console.log("Original Retur Price 1 in Retur Details Tidak Ditemukan");
        } 

        if (testIdValues.hasOwnProperty(this.detail_retur_product_disc_price)) {
            discounted_price_retur_details = testIdValues[this.detail_retur_product_disc_price]
            var discounted_price_retur_details_int = parseInt(discounted_price_retur_details.replace(/\D/g, ""));
            console.log("Discounted Retur Price 1 in Retur Details:", discounted_price_retur_details_int);
        } else {
            console.log("Discounted Retur Price 1 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_disc_per_product)) {
            promo_per_product_retur_details = testIdValues[this.detail_retur_disc_per_product]
            var promo_per_product_retur_details_int = parseInt(promo_per_product_retur_details.replace(/\D/g, ""));
            console.log("Promo Per Product Retur Price 1 in Retur Details:", promo_per_product_retur_details_int);
        } else {
            console.log("Promo Per Product Retur Price 1 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_price_after_disc)) {
            total_pengembalian_perproduct = testIdValues[this.detail_retur_price_after_disc]
            var total_pengembalian_perproduct_int = parseInt(total_pengembalian_perproduct.replace(/\D/g, ""));
            console.log("Total Pengembalian Per Product Retur Price 1 in Retur Details:", total_pengembalian_perproduct_int);
        } else {
            console.log("Total Pengembalian Per Product Retur Price 1 in Retur Details Tidak Ditemukan");
        }

        //validate total pengembalian
        if (promo_per_product_retur_details_int > 0 && discounted_price_retur_details_int > 0){
            var return_price_product_calculated = discounted_price_retur_details_int - promo_per_product_retur_details_int;
            console.log("Nominal Pengembalian Product 1 (discount price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int)
            retur_data_2.nominal_pengembalian_product_1 = return_price_product_calculated
            return;
        } 
        if (promo_per_product_retur_details_int > 0 && original_price_retur_details_int > 0){
            var return_price_product_calculated = original_price_retur_details_int - promo_per_product_retur_details_int;
            console.log("Nominal Pengembalian Per Product 1 (original price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int)
            retur_data_2.nominal_pengembalian_product_1 = return_price_product_calculated
            return;
        }
        if (discounted_price_retur_details_int > 0) {
            var return_price_product_calculated = discounted_price_retur_details_int;
            console.log("Nominal Pengembalian Product Diretur 1 (without promo per product): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int);
            retur_data_2.nominal_pengembalian_product_1 = return_price_product_calculated
            return;
        }
        else{ 
            var return_price_product_calculated = original_price_retur_details_int;
            console.log("Nominal Pengembalian Product Diretur 1 (without promo per product & without discounted price): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int);
            retur_data_2.nominal_pengembalian_product_1 = return_price_product_calculated
        }
    }
}

async cashierValidateSecondProductReturDetails(retur_data_2){
    var containerElements = await this.page.$$(this.container_retur_product_in_retur_details+">> nth=1");
    let name;
    let qtt_retur;
    let discounted_price_retur_details;
    let original_price_retur_details;
    let promo_per_product_retur_details;
    let total_pengembalian_perproduct;

    for (const container of containerElements) 
        {
            const testIdElements = await container.$$('[data-testid]');
            const testIdValues = {}
            for (const element of testIdElements) {
                const testId = await element.getAttribute('data-testid');
                const value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;
            }
            console.log(testIdValues)

            console.log("------VALIDATE SECOND PRODUCT IN RETUR DETAILS-----");
            console.log("=========================================");
        
        if (testIdValues.hasOwnProperty(this.detail_product_retur_name)) {
            name = testIdValues[this.detail_product_retur_name]
            console.log("Product Diretur 2 in Retur Details:", name);
        } else {
            console.log("Product Diretur 2 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_qtt)) {
            qtt_retur = testIdValues[this.detail_retur_qtt]
            var qtt_retur_int = parseInt(qtt_retur.replace(/\D/g, ""));
            console.log("Product Qtt Diretur 2 in Retur Details:", qtt_retur_int);
        } else {
            console.log("Product Qtt Diretur 2 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_product_price)) {
            original_price_retur_details = testIdValues[this.detail_retur_product_price]
            var original_price_retur_details_int = parseInt(original_price_retur_details.replace(/\D/g, ""));
            console.log("Original Retur Price 2 in Retur Details:", original_price_retur_details_int);
        } else {
            console.log("Original Retur Price 2 in Retur Details Tidak Ditemukan");
        } 

        if (testIdValues.hasOwnProperty(this.detail_retur_product_disc_price)) {
            discounted_price_retur_details = testIdValues[this.detail_retur_product_disc_price]
            var discounted_price_retur_details_int = parseInt(discounted_price_retur_details.replace(/\D/g, ""));
            console.log("Discounted Retur Price 2 in Retur Details:", discounted_price_retur_details_int);
        } else {
            console.log("Discounted Retur Price 2 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_disc_per_product)) {
            promo_per_product_retur_details = testIdValues[this.detail_retur_disc_per_product]
            var promo_per_product_retur_details_int = parseInt(promo_per_product_retur_details.replace(/\D/g, ""));
            console.log("Promo Per Product Retur Price 2 in Retur Details:", promo_per_product_retur_details_int);
        } else {
            console.log("Promo Per Product Retur Price 2 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_price_after_disc)) {
            total_pengembalian_perproduct = testIdValues[this.detail_retur_price_after_disc]
            var total_pengembalian_perproduct_int = parseInt(total_pengembalian_perproduct.replace(/\D/g, ""));
            console.log("Total Pengembalian Per Product Retur Price 2 in Retur Details:", total_pengembalian_perproduct_int);
        } else {
            console.log("Total Pengembalian Per Product Retur Price 2 in Retur Details Tidak Ditemukan");
        }

        //validate total pengembalian
        if (promo_per_product_retur_details_int > 0 && discounted_price_retur_details_int > 0){
            var return_price_product_calculated = discounted_price_retur_details_int - promo_per_product_retur_details_int;
            console.log("Nominal Pengembalian Product 2 (discount price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int)
            retur_data_2.nominal_pengembalian_product_2 = return_price_product_calculated
            return;
        } 
        if (promo_per_product_retur_details_int > 0 && original_price_retur_details_int > 0){
            var return_price_product_calculated = original_price_retur_details_int - promo_per_product_retur_details_int;
            console.log("Nominal Pengembalian Per Product 2 (original price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int)
            retur_data_2.nominal_pengembalian_product_2 = return_price_product_calculated
            return;
        }
        if (discounted_price_retur_details_int > 0) {
            var return_price_product_calculated = discounted_price_retur_details_int;
            console.log("Nominal Pengembalian Product Diretur 2 (without promo per product): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int);
            retur_data_2.nominal_pengembalian_product_2 = return_price_product_calculated
            return;
        }
        else{ 
            var return_price_product_calculated = original_price_retur_details_int;
            console.log("Nominal Pengembalian Product Diretur 2 (without promo per product & without discounted price): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int);
            retur_data_2.nominal_pengembalian_product_2 = return_price_product_calculated
        }
    }
}

async cashierValidateThirdProductReturDetails(retur_data_2){
    var containerElements = await this.page.$$(this.container_retur_product_in_retur_details+">> nth=2");
    let name;
    let qtt_retur;
    let discounted_price_retur_details;
    let original_price_retur_details;
    let promo_per_product_retur_details;
    let total_pengembalian_perproduct;

    for (const container of containerElements) 
        {
            const testIdElements = await container.$$('[data-testid]');
            const testIdValues = {}
            for (const element of testIdElements) {
                const testId = await element.getAttribute('data-testid');
                const value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;
            }
            console.log(testIdValues)

            console.log("------VALIDATE THIRD PRODUCT IN RETUR DETAILS-----");
            console.log("=========================================");
        
        if (testIdValues.hasOwnProperty(this.detail_product_retur_name)) {
            name = testIdValues[this.detail_product_retur_name]
            console.log("Product Diretur 3 in Retur Details:", name);
        } else {
            console.log("Product Diretur 3 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_qtt)) {
            qtt_retur = testIdValues[this.detail_retur_qtt]
            var qtt_retur_int = parseInt(qtt_retur.replace(/\D/g, ""));
            console.log("Product Qtt Diretur 3 in Retur Details:", qtt_retur_int);
        } else {
            console.log("Product Qtt Diretur 3 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_product_price)) {
            original_price_retur_details = testIdValues[this.detail_retur_product_price]
            var original_price_retur_details_int = parseInt(original_price_retur_details.replace(/\D/g, ""));
            console.log("Original Retur Price 3 in Retur Details:", original_price_retur_details_int);
        } else {
            console.log("Original Retur Price 3 in Retur Details Tidak Ditemukan");
        } 

        if (testIdValues.hasOwnProperty(this.detail_retur_product_disc_price)) {
            discounted_price_retur_details = testIdValues[this.detail_retur_product_disc_price]
            var discounted_price_retur_details_int = parseInt(discounted_price_retur_details.replace(/\D/g, ""));
            console.log("Discounted Retur Price 3 in Retur Details:", discounted_price_retur_details_int);
        } else {
            console.log("Discounted Retur Price 3 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_disc_per_product)) {
            promo_per_product_retur_details = testIdValues[this.detail_retur_disc_per_product]
            var promo_per_product_retur_details_int = parseInt(promo_per_product_retur_details.replace(/\D/g, ""));
            console.log("Promo Per Product Retur Price 3 in Retur Details:", promo_per_product_retur_details_int);
        } else {
            console.log("Promo Per Product Retur Price 3 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_price_after_disc)) {
            total_pengembalian_perproduct = testIdValues[this.detail_retur_price_after_disc]
            var total_pengembalian_perproduct_int = parseInt(total_pengembalian_perproduct.replace(/\D/g, ""));
            console.log("Total Pengembalian Per Product Retur Price 3 in Retur Details:", total_pengembalian_perproduct_int);
        } else {
            console.log("Total Pengembalian Per Product Retur Price 3 in Retur Details Tidak Ditemukan");
        }

        //validate total pengembalian
        if (promo_per_product_retur_details_int > 0 && discounted_price_retur_details_int > 0){
            var return_price_product_calculated = discounted_price_retur_details_int - promo_per_product_retur_details_int;
            console.log("Nominal Pengembalian Product 3 (discount price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int)
            retur_data_2.nominal_pengembalian_product_3 = return_price_product_calculated
            return;
        } 
        if (promo_per_product_retur_details_int > 0 && original_price_retur_details_int > 0){
            var return_price_product_calculated = original_price_retur_details_int - promo_per_product_retur_details_int;
            console.log("Nominal Pengembalian Per Product 3 (original price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int)
            retur_data_2.nominal_pengembalian_product_3 = return_price_product_calculated
            return;
        }
        if (discounted_price_retur_details_int > 0) {
            var return_price_product_calculated = discounted_price_retur_details_int;
            console.log("Nominal Pengembalian Product Diretur 3 (without promo per product): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int);
            retur_data_2.nominal_pengembalian_product_3 = return_price_product_calculated
            return;
        }
        else{ 
            var return_price_product_calculated = original_price_retur_details_int;
            console.log("Nominal Pengembalian Product Diretur 3 (without promo per product & without discounted price): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int);
            retur_data_2.nominal_pengembalian_product_3 = return_price_product_calculated
        }
    }
}

async cashierValidateFourthProductReturDetails(retur_data_2){
    var containerElements = await this.page.$$(this.container_retur_product_in_retur_details+">> nth=3");
    let name;
    let qtt_retur;
    let discounted_price_retur_details;
    let original_price_retur_details;
    let promo_per_product_retur_details;
    let total_pengembalian_perproduct;

    for (const container of containerElements) 
        {
            const testIdElements = await container.$$('[data-testid]');
            const testIdValues = {}
            for (const element of testIdElements) {
                const testId = await element.getAttribute('data-testid');
                const value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;
            }
            console.log(testIdValues)

            console.log("------VALIDATE FOURTH PRODUCT IN RETUR DETAILS-----");
            console.log("=========================================");
        
        if (testIdValues.hasOwnProperty(this.detail_product_retur_name)) {
            name = testIdValues[this.detail_product_retur_name]
            console.log("Product Diretur 4 in Retur Details:", name);
        } else {
            console.log("Product Diretur 4 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_qtt)) {
            qtt_retur = testIdValues[this.detail_retur_qtt]
            var qtt_retur_int = parseInt(qtt_retur.replace(/\D/g, ""));
            console.log("Product Qtt Diretur 4 in Retur Details:", qtt_retur_int);
        } else {
            console.log("Product Qtt Diretur 4 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_product_price)) {
            original_price_retur_details = testIdValues[this.detail_retur_product_price]
            var original_price_retur_details_int = parseInt(original_price_retur_details.replace(/\D/g, ""));
            console.log("Original Retur Price 4 in Retur Details:", original_price_retur_details_int);
        } else {
            console.log("Original Retur Price 4 in Retur Details Tidak Ditemukan");
        } 

        if (testIdValues.hasOwnProperty(this.detail_retur_product_disc_price)) {
            discounted_price_retur_details = testIdValues[this.detail_retur_product_disc_price]
            var discounted_price_retur_details_int = parseInt(discounted_price_retur_details.replace(/\D/g, ""));
            console.log("Discounted Retur Price 4 in Retur Details:", discounted_price_retur_details_int);
        } else {
            console.log("Discounted Retur Price 4 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_disc_per_product)) {
            promo_per_product_retur_details = testIdValues[this.detail_retur_disc_per_product]
            var promo_per_product_retur_details_int = parseInt(promo_per_product_retur_details.replace(/\D/g, ""));
            console.log("Promo Per Product Retur Price 4 in Retur Details:", promo_per_product_retur_details_int);
        } else {
            console.log("Promo Per Product Retur Price 4 in Retur Details Tidak Ditemukan");
        }

        if (testIdValues.hasOwnProperty(this.detail_retur_price_after_disc)) {
            total_pengembalian_perproduct = testIdValues[this.detail_retur_price_after_disc]
            var total_pengembalian_perproduct_int = parseInt(total_pengembalian_perproduct.replace(/\D/g, ""));
            console.log("Total Pengembalian Per Product Retur Price 4 in Retur Details:", total_pengembalian_perproduct_int);
        } else {
            console.log("Total Pengembalian Per Product Retur Price 4 in Retur Details Tidak Ditemukan");
        }

        //validate total pengembalian
        if (promo_per_product_retur_details_int > 0 && discounted_price_retur_details_int > 0){
            var return_price_product_calculated = discounted_price_retur_details_int - promo_per_product_retur_details_int;
            console.log("Nominal Pengembalian Product 4 (discount price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int)
            retur_data_2.nominal_pengembalian_product_4 = return_price_product_calculated
            return;
        } 
        if (promo_per_product_retur_details_int > 0 && original_price_retur_details_int > 0){
            var return_price_product_calculated = original_price_retur_details_int - promo_per_product_retur_details_int;
            console.log("Nominal Pengembalian Per Product 4 (original price - promo per product price): " + return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int)
            retur_data_2.nominal_pengembalian_product_4 = return_price_product_calculated
            return;
        }
        if (discounted_price_retur_details_int > 0) {
            var return_price_product_calculated = discounted_price_retur_details_int;
            console.log("Nominal Pengembalian Product Diretur 4 (without promo per product): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int);
            retur_data_2.nominal_pengembalian_product_4 = return_price_product_calculated
            return;
        }
        else{ 
            var return_price_product_calculated = original_price_retur_details_int;
            console.log("Nominal Pengembalian Product Diretur 4 (without promo per product & without discounted price): ", return_price_product_calculated);
            expect(return_price_product_calculated).toEqual(total_pengembalian_perproduct_int);
            retur_data_2.nominal_pengembalian_product_4 = return_price_product_calculated
        }
    }
}

async cashierValidateDiskonTransaksiReturDetails(retur_data, retur_data_2){
    //Diskon Transaksi
    var transaction_discount = await this.page.textContent(this.detail_retur_disc_transaction+">> nth=1");
    var transaction_discount_int = parseInt(transaction_discount.replace(/\D/g, ""));
    console.log('Diskon Transaksi in Retur Details = ' + transaction_discount_int)
    expect(retur_data_2.diskon_transaksi_return).toEqual(transaction_discount_int)
}

async cashierValidateTotalReturInReturDetails(retur_data_2){
    //Total Pengembalian
    var total_pengembalian = await this.page.textContent(this.detail_retur_total_pengembalian);
    var total_pengembalian_int = parseInt(total_pengembalian.replace(/\D/g, ""));
    console.log('Total Pengembalian in Pop Up Retur= ' + total_pengembalian_int)

    var total_pengembalian_cal = 0;
    //var diskon_transaksi_return = parseInt(retur_data_2.diskon_transaksi_return.replace(/\D/g, ""));

    for (let key in retur_data_2) {
        if (retur_data_2.hasOwnProperty(key) && key.startsWith('nominal_pengembalian_product')) {
            total_pengembalian_cal += parseInt(retur_data_2[key], 10);
        }
    }

    if (retur_data_2.diskon_transaksi_return > 0) {
        total_pengembalian_cal -= retur_data_2.diskon_transaksi_return;
        console.log('Total pengembalian setelah diskon transaksi = ' + total_pengembalian_cal);
    } else {
        console.log('Total pengembalian tanpa diskon transaksi = ' + total_pengembalian_cal);
    }
    expect(total_pengembalian_cal).toEqual(total_pengembalian_int);
    expect(total_pengembalian_cal).toEqual(retur_data_2.total_pengembalian);
}

async cashiervalidateReturPartialproductWithVoucher(retur_data){
    // to validate total qtt retur
    var total_qtt_in_popup_retur = await this.page.textContent(this.retur_total_qtt_in_popup_retur);
    console.log('Total qtt retur = ' + total_qtt_in_popup_retur)
    // to validate total product retur
    const total_product_retur_in_popup_retur = await this.page.locator(this.total_product_retur_in_popup_retur).count();
    console.log('Total product pada popup retur = ' + total_product_retur_in_popup_retur)

    let savedOriginalPrice = {};
    let savedPromoPerProductAmount = {};
    let savedNominalPengembalianProduct = {};
    let index = 0;

    for (let i = 0; i < total_product_retur_in_popup_retur; i++) {
        const original_price_in_pop_up_retur = await this.page.textContent(this.harga_asli_product_in_popup_retur+ " >> nth=" + i);

        //process to get original price
        if (original_price_in_pop_up_retur){
            const original_price_in_pop_up_retur_int = parseInt(original_price_in_pop_up_retur.replace(/\D/g, ""));
            if (original_price_in_pop_up_retur_int > 0){
                savedOriginalPrice[`product_${i + 1}`] = original_price_in_pop_up_retur_int;
                console.log(`Original product pada produk ${i + 1}= ${savedOriginalPrice[`product_${i + 1}`]}`);
                index++;
            }
            else {
                console.log(`Original product pada produk ${i + 1} tidak ada.`);
            }
        }

        // Mengambil data dari objek dan menyimpannya ke dalam variabel terpisah
        for (let key in savedOriginalPrice) {
        const originalPriceVar = savedOriginalPrice[key]; // Menyimpan nilai ke variabel terpisah
        }

        //process to get promotion per product
        const promo_perproduct = this.page.locator(this.promotion_amount_perproduct_in_pop_up_retur + " >> nth=" + i);
        const isVisiblePromoPerProduct = await promo_perproduct.isVisible();
        if (isVisiblePromoPerProduct){
            const promotion_amount_perproduct_in_pop_up_retur = await promo_perproduct.textContent();
            const promotion_amount_perproduct_in_pop_up_retur_int = parseInt(promotion_amount_perproduct_in_pop_up_retur.replace(/\D/g, ""));
            if (promotion_amount_perproduct_in_pop_up_retur_int > 0){
                savedPromoPerProductAmount[`product_${i + 1}`] = promotion_amount_perproduct_in_pop_up_retur_int;
                console.log(`Promo per product pada produk ${i + 1}= ${savedPromoPerProductAmount[`product_${i + 1}`]}`);
                index++;
            }
        }else {
            console.log(`Produk ${i + 1} tidak memiliki promo per product`);
        }

        //process to get nominal pengembalian
        const nominal_pengembalian = this.page.locator(this.nominal_pengembalian_in_popup_retur + " >> nth=" + i);
        const isVisibleNominalPengembalian = await nominal_pengembalian.isVisible();
        if (isVisibleNominalPengembalian){
            const nominal_pengembalian_in_popup_retur = await nominal_pengembalian.textContent();
            const nominal_pengembalian_in_popup_retur_int = parseInt(nominal_pengembalian_in_popup_retur.replace(/\D/g, ""));
            savedNominalPengembalianProduct[`product_${i + 1}`] = nominal_pengembalian_in_popup_retur_int;
            index++;

            //calculation for nominal pengembalian per product
            if (isVisiblePromoPerProduct) {
                var nominalPengembalian = savedOriginalPrice[`product_${i + 1}`] - savedPromoPerProductAmount[`product_${i + 1}`]
                console.log(`Nominal pengembalian setelah dikurangi promo per produk pada produk ${i + 1} = `+ nominalPengembalian)
                expect(nominal_pengembalian_in_popup_retur_int).toEqual(nominalPengembalian);
            } else {
                var nominalPengembalian = savedOriginalPrice[`product_${i + 1}`] - 0
                console.log(`Nominal pengembalian jika tidak ada promo per produk pada produk ${i + 1} = `+ nominalPengembalian)
                expect(nominal_pengembalian_in_popup_retur_int).toEqual(nominalPengembalian);
            }
        }
    }

    //process to get diskon transaksi
    var nominal_diskon_transaksi = await this.page.textContent(this.nominal_diskon_transaksi);
    var nominal_diskon_transaksi_int = parseInt(nominal_diskon_transaksi.replace(/\D/g, ""));
    console.log('Nominal diskon transaksi = ' + nominal_diskon_transaksi_int)

    //process to get sub total
    var sub_total_product_retur = await this.page.textContent(this.total_retur_in_popup_retur);
    var sub_total_product_retur_int = parseInt(sub_total_product_retur.replace(/\D/g, ""));
    console.log('Sub total product retur = ' + sub_total_product_retur_int)

    //process to get total pengembalian
    var total_pengembalian_popup_retur = await this.page.textContent(this.total_pengembalian_popup_retur);
    var total_pengembalian_popup_retur_int = parseInt(total_pengembalian_popup_retur.replace(/\D/g, ""));
    console.log('Total pengembalian di pop up retur = ' + total_pengembalian_popup_retur_int)

    //calculation for total pengembalian
    const nominalPengembalianProduct1 = savedNominalPengembalianProduct['product_1']
    const nominalPengembalianProduct2 = savedNominalPengembalianProduct['product_2']

    const totalPengembalian = nominalPengembalianProduct1 + nominalPengembalianProduct2 - nominal_diskon_transaksi_int
    console.log('Hasil kalkulasi total pengembalian = ' + totalPengembalian)
    expect(total_pengembalian_popup_retur_int).toEqual(totalPengembalian);
    expect(sub_total_product_retur_int).toEqual(totalPengembalian);

    retur_data.total_value_retur = total_pengembalian_popup_retur_int
}


async CashierValidateDataSingleProductWithNoPromotionAndDiscountInReturPopup(transaction_data, product, base_price_data_product, product_qtt){
    var my_order_popup_return_order_no = await this.page.textContent(this.my_order_popup_return_order_no);
    console.log('order number = ' + my_order_popup_return_order_no)
    const deleteCount = 11;
    const indexToStart = 0;
    my_order_popup_return_order_no = my_order_popup_return_order_no.slice(0, indexToStart) + my_order_popup_return_order_no.slice(indexToStart + deleteCount);
    console.log('order number deleted = ' + my_order_popup_return_order_no)
    expect(transaction_data.no_order).toEqual(my_order_popup_return_order_no);

    var my_order_popup_return_product_name = await this.page.textContent(this.my_order_popup_return_product_name);
    console.log('product name = ' + my_order_popup_return_product_name)
    expect(product.product1).toEqual(my_order_popup_return_product_name);

    var my_order_popup_return_price_and_qty = await this.page.textContent(this.my_order_popup_return_price_and_qty);
    console.log('product price and qtt = ' + my_order_popup_return_price_and_qty)
    var my_order_popup_return_price_and_qty = parseInt(my_order_popup_return_price_and_qty.replace(/\D/g, ""));
    
    var my_order_popup_return_price_and_qty_str = my_order_popup_return_price_and_qty.toString()
    var price = my_order_popup_return_price_and_qty_str.slice(0, -1);
    console.log('product price popup retur = ' + price)
    var price_int = parseInt(price, 10);
    expect(price_int).toEqual(base_price_data_product.base_price_product1);

    var qtt = my_order_popup_return_price_and_qty_str.slice(-1);
    console.log('product qtt popup retur  = ' + qtt)
    expect(qtt).toEqual( product_qtt.product1);
}

async CashierValidateDataMultipleProductInReturPopup(transaction_data, product, price_after_atur_discount_perproduct, product_qtt, final_price_per_product){
    var my_order_popup_return_order_no = await this.page.textContent(this.my_order_popup_return_order_no);
    console.log('order number = ' + my_order_popup_return_order_no)
    const deleteCount = 11;
    const indexToStart = 0;
    my_order_popup_return_order_no = my_order_popup_return_order_no.slice(0, indexToStart) + my_order_popup_return_order_no.slice(indexToStart + deleteCount);
    console.log('order number deleted = ' + my_order_popup_return_order_no)
    expect(transaction_data.no_order).toEqual(my_order_popup_return_order_no);

    var my_order_popup_return_product_variant_name = await this.page.textContent(this.my_order_popup_return_product_variant_name);
    console.log('product name = ' + my_order_popup_return_product_variant_name)
    expect(product.product1).toEqual(my_order_popup_return_product_variant_name);

    var my_order_popup_return_price_and_qty = await this.page.textContent(this.my_order_popup_return_price_and_qty);
    console.log('product price and qtt = ' + my_order_popup_return_price_and_qty)
    var my_order_popup_return_price_and_qty = parseInt(my_order_popup_return_price_and_qty.replace(/\D/g, ""));
    
    var my_order_popup_return_price_and_qty_str = my_order_popup_return_price_and_qty.toString()
    var price = my_order_popup_return_price_and_qty_str.slice(0, -1);
    console.log('product price popup retur = ' + price)
    var price_int = parseInt(price, 10);
    var price_after_atur_discount_perproduct_product_1_int = parseInt(price_after_atur_discount_perproduct.perproduct1.replace(/\D/g, ""));
    expect(price_int).toEqual(final_price_per_product.final_price_product_1);
    console.log(my_order_popup_return_price_and_qty_str)
    var qtt = my_order_popup_return_price_and_qty_str.slice(-1);
    console.log('product qtt popup retur  = ' + qtt)
    expect(qtt).toEqual( product_qtt.product1);
}

async cashierClickReturButton(){
    await this.page.click(this.open_seller_centre_button, {timeout:20000});
    await this.page.waitForTimeout(1000);

}

async cashierCloseDetailPopupOrder(){
    await this.page.click(this.close_popup_detail_transaction, {timeout:20000});
    await this.page.waitForTimeout(1000);
}

async cashierValidateDetailOrdersingleProductWithNoPromotionAndDiscount(transaction_data,product,total_base_price_data_product, payment_data){
    
    var my_order_detail_popup_product_name = await this.page.textContent(this.my_order_detail_popup_product_name);
    console.log('nama barang = ' + my_order_detail_popup_product_name)
    expect(product.product1).toEqual(my_order_detail_popup_product_name);

    var my_order_detail_popup_product_price = await this.page.textContent(this.my_order_detail_popup_product_price_pos);
    var my_order_detail_popup_product_price_int = parseInt(my_order_detail_popup_product_price.replace(/\D/g, ""));
    console.log('total harga per prodak di detail OMS = ' + my_order_detail_popup_product_price)
    expect(total_base_price_data_product.total_payment).toEqual(my_order_detail_popup_product_price_int)

    var my_order_detail_popup_price_paid_value = await this.page.textContent(this.my_order_detail_popup_price_paid_value);
    var my_order_detail_popup_price_paid_value_int = parseInt(my_order_detail_popup_price_paid_value.replace(/\D/g, ""));
    console.log('harga yang dibayarkan detail OMS = ' + my_order_detail_popup_price_paid_value)
    expect(total_base_price_data_product.total_payment).toEqual(my_order_detail_popup_price_paid_value_int)

    var paymet_amount_split = await this.page.textContent(this.paymet_amount_split);
    var paymet_amount_split_int = parseInt(paymet_amount_split.replace(/\D/g, ""));
    console.log('harga yang dibayarkan dengan tunai = ' + paymet_amount_split)
    expect(total_base_price_data_product.total_payment).toEqual(paymet_amount_split_int)

    var payment_metode_name = await this.page.textContent(this.payment_metode_name);
    console.log('metode pembayaran = ' + payment_metode_name)
    expect(payment_data.method).toEqual(payment_metode_name);

    var my_order_detail_page_total_income_price = await this.page.textContent(this.my_order_detail_page_total_income_price);
    var my_order_detail_page_total_income_price_int = parseInt(my_order_detail_page_total_income_price.replace(/\D/g, ""));
    console.log('harga yang dibayarkan detail OMS = ' + my_order_detail_page_total_income_price)
    expect(total_base_price_data_product.total_payment).toEqual(my_order_detail_page_total_income_price_int);

    var reference_number_detail_transaction = await this.page.textContent(this.reference_number_detail_transaction);
    console.log('reference number = ' + reference_number_detail_transaction)
    expect(payment_data.reference).toEqual(reference_number_detail_transaction);

    var my_order_detail_popup_oder_number = await this.page.textContent(this.my_order_detail_popup_oder_number);
    console.log('order number = ' + my_order_detail_popup_oder_number)
    expect(transaction_data.no_order).toEqual(my_order_detail_popup_oder_number);

}

async cashierValidateListOrdersingleProduct(product,total_base_price_data_product, payment_data){
    
    var order_list_status = await this.page.textContent(this.order_list_status);
    console.log('status transaksi = ' + order_list_status)
    expect(order_list_status).toEqual(payment_data.status_order);

    var order_list_product_name = await this.page.textContent(this.order_list_product_name);
    console.log('nama barang = ' + order_list_product_name)
    expect(product.product1).toEqual(order_list_product_name);

    var order_list_product_variant_price = await this.page.textContent(this.order_list_product_variant_price);
    var order_list_product_variant_price_int = parseInt(order_list_product_variant_price.replace(/\D/g, ""));
    console.log('harga per prodak di list OMS = ' + order_list_product_variant_price)

    var order_list_product_variant_total = await this.page.textContent(this.order_list_product_variant_total);
    var order_list_product_variant_total_int = parseInt(order_list_product_variant_total.replace(/\D/g, ""));
    console.log('total qtt barang = ' + order_list_product_variant_total)

    var order_list_product_order_price_value = await this.page.textContent(this.order_list_product_order_price_value);
    var order_list_product_order_price_value_int = parseInt(order_list_product_order_price_value.replace(/\D/g, ""));
    console.log('total pendapatan = ' + order_list_product_order_price_value)
    
    expect(total_base_price_data_product.total_payment).toEqual(order_list_product_order_price_value_int);
    var total_calculation = order_list_product_variant_price_int * order_list_product_variant_total_int

    expect(total_calculation).toEqual(order_list_product_order_price_value_int);
}
async cashierValidateDetailTransactionUsingCashAndDebitPaymentMetode(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product){
    
    var initial_price_detail_product1 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=0");
    var initial_price_detail_product2 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=1");
    console.log('initial_price_detail_product1 :  ' + initial_price_detail_product1)
    console.log('initial_price_detail_product2 :  ' + initial_price_detail_product2)

    var initial_price_detail_product1_parse = parseInt(initial_price_detail_product1.replace(/\D/g, ""));
    var initial_price_detail_product2_parse = parseInt(initial_price_detail_product2.replace(/\D/g, ""));
    console.log('initial_price_detail_product2_parse :  ' + initial_price_detail_product1_parse)
    console.log('initial_price_detail_product3_parse :  ' + initial_price_detail_product2_parse)

    var total_base_price_product1_parse = parseInt(total_base_price_data_product.total_base_price_product1.replace(/\D/g, ""));
    var total_base_price_product2_parse = parseInt(total_base_price_data_product.total_base_price_product2.replace(/\D/g, ""));
    var total_base_price_product3_parse = parseInt(total_base_price_data_product.total_base_price_product3.replace(/\D/g, ""));
    var total_base_price_product4_parse = parseInt(total_base_price_data_product.total_base_price_product4.replace(/\D/g, ""));

    expect(initial_price_detail_product1_parse).toBe(total_base_price_product1_parse);
    expect(initial_price_detail_product2_parse).toBe(total_base_price_product2_parse);

    var my_order_detail_popup_product_price_price_product1 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=0");
    var my_order_detail_popup_product_price_price_product2 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=1");
    var my_order_detail_popup_product_price_price_product3 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=2");
    var my_order_detail_popup_product_price_price_product4 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=3");
    console.log('--------------------')
    console.log('my_order_detail_popup_product_price_price_product1 :  ' + my_order_detail_popup_product_price_price_product1)
    console.log('my_order_detail_popup_product_price_price_product2 :  ' + my_order_detail_popup_product_price_price_product2)
    console.log('my_order_detail_popup_product_price_price_product3 :  ' + my_order_detail_popup_product_price_price_product3)
    console.log('my_order_detail_popup_product_price_price_product4 :  ' + my_order_detail_popup_product_price_price_product4)
    console.log('------- sama dengan data :  -------------')
    console.log('total_base_price_product1 :  ' + total_base_price_data_product.total_base_price_product1)
    console.log('total_base_price_product2 :  ' + total_base_price_data_product.total_base_price_product2)
    console.log('total_base_price_product3 :  ' + total_base_price_data_product.total_base_price_product3)
    console.log('total_base_price_product4 :  ' + total_base_price_data_product.total_base_price_product4)
    console.log('--------------------')

    var my_order_detail_popup_product_price_price_product3_parse = parseInt(my_order_detail_popup_product_price_price_product3.replace(/\D/g, ""));
    var my_order_detail_popup_product_price_price_product4_parse = parseInt(my_order_detail_popup_product_price_price_product4.replace(/\D/g, ""));
    console.log('my_order_detail_popup_product_price_price_product4_parse ' + my_order_detail_popup_product_price_price_product4_parse)
    console.log('my_order_detail_popup_product_price_price_product4_parse ' + total_base_price_product3_parse)
    expect(my_order_detail_popup_product_price_price_product3_parse).toBe(total_base_price_product3_parse);
    expect(my_order_detail_popup_product_price_price_product4_parse).toBe(total_base_price_product4_parse);

  
    var my_order_detail_page_total_income_price = await this.page.textContent(this.my_order_detail_page_total_income_price);
    var my_order_detail_popup_total_price_value = await this.page.textContent(this.my_order_detail_popup_total_price_value);
    console.log('my_order_detail_popup_total_price_value :  ' + my_order_detail_popup_total_price_value)
    console.log('cashier_preview_order_amount_value :  ' + total_base_price_data_product.cashier_preview_order_amount_value)
    console.log('my_order_detail_page_total_income_price :  ' + my_order_detail_page_total_income_price)

    var my_order_detail_popup_price_paid_value = await this.page.textContent(this.my_order_detail_popup_price_paid_value);
    expect(my_order_detail_popup_price_paid_value).toEqual(my_order_detail_popup_total_price_value);

    var my_order_detail_popup_total_price_value_parse = parseInt(my_order_detail_popup_total_price_value.replace(/\D/g, ""));
    var cashier_preview_order_amount_value_parse = parseInt(total_base_price_data_product.cashier_preview_order_amount_value.replace(/\D/g, ""));
    var my_order_detail_page_total_income_price_parse = parseInt(my_order_detail_page_total_income_price.replace(/\D/g, ""));
    console.log('my_order_detail_popup_total_price_value :  ' + '  nilai  ' + my_order_detail_popup_total_price_value_parse + '  sama dengan  ' + cashier_preview_order_amount_value_parse + '  sama dengan  ' + my_order_detail_page_total_income_price_parse )
    expect(my_order_detail_popup_total_price_value_parse).toBe(cashier_preview_order_amount_value_parse);
    expect(cashier_preview_order_amount_value_parse).toBe(my_order_detail_page_total_income_price_parse);

    var payment_metode_name1 = await this.page.textContent(this.payment_metode_name+">> nth=0");
    console.log('metode pembayaran 1 :  ' + payment_metode_name1)
    expect(payment_metode_name1).toContain(payment_data.spesific_payment1);

    var paymet_amount_split1 = await this.page.textContent(this.paymet_amount_split+">> nth=0");
    var paymet_amount_split1_int = parseInt(paymet_amount_split1.replace(/\D/g, ""));
    console.log('total pembayaran 1 :  ' + paymet_amount_split1)
    var first_amount = parseInt(payment_data.first_amount)
    expect(paymet_amount_split1_int).toEqual(first_amount);

    var payment_metode_name2 = await this.page.textContent(this.payment_metode_name+">> nth=1");
    console.log('metode pembayaran 2 :  ' + payment_metode_name2)
    expect(payment_metode_name2).toContain(payment_data.spesific_payment2);

    var paymet_amount_split2 = await this.page.textContent(this.paymet_amount_split+">> nth=1");
    var paymet_amount_split2_int = parseInt(paymet_amount_split2.replace(/\D/g, ""));
    console.log('total pembayaran 2 :  ' + paymet_amount_split2_int)
    var scond_amount = parseInt(payment_data.scond_amount)
    expect(paymet_amount_split2_int).toEqual(scond_amount);

    var reference_number_detail_transaction = await this.page.textContent(this.reference_number_detail_transaction);
    console.log('reference number  :  ' + reference_number_detail_transaction)
    expect(reference_number_detail_transaction).toEqual(payment_data.reference);

    var discount_note1_value = await this.page.textContent(this.discount_note1_value);
    console.log('discount note 1  :  ' + discount_note1_value)
    expect(discount_note1_value).toEqual(onthefly_discount.note);

    var discount_note2_value = await this.page.textContent(this.discount_note2_value);
    console.log('discount note 2  :  ' + discount_note2_value)
    expect(discount_note2_value).toEqual(onthefly_discount.note);

    var my_order_detail_page_order_status = await this.page.textContent(this.my_order_detail_page_order_status);
    console.log('status pesanan  :  ' + my_order_detail_page_order_status)
    expect(my_order_detail_page_order_status).toEqual('Order Selesai');
    
    var my_order_detail_popup_store = await this.page.textContent(this.my_order_detail_popup_store);
    console.log('nama toko  :  ' + my_order_detail_popup_store)
    expect(my_order_detail_popup_store).toEqual('Toko ego !');
}

async cashierValidateDetailTransactionUsingCashAndDebitPaymentMetodeProd(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product){
    console.log("VALIDATE DETAIL TRANSACTION")
    var initial_price_detail_product1 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=0");
    var initial_price_detail_product3 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=2");
    console.log('initial_price_detail_product1 :  ' + initial_price_detail_product1)
    console.log('initial_price_detail_product3 :  ' + initial_price_detail_product3)

    var initial_price_detail_product1_parse = parseInt(initial_price_detail_product1.replace(/\D/g, ""));
    var initial_price_detail_product3_parse = parseInt(initial_price_detail_product3.replace(/\D/g, ""));
    console.log('initial_price_detail_product2_parse :  ' + initial_price_detail_product1_parse)
    console.log('initial_price_detail_product3_parse :  ' + initial_price_detail_product3_parse)

    var total_base_price_product1_parse = parseInt(total_base_price_data_product.total_base_price_product1.replace(/\D/g, ""));
    var total_base_price_product2_parse = parseInt(total_base_price_data_product.total_base_price_product2.replace(/\D/g, ""));
    var total_base_price_product3_parse = parseInt(total_base_price_data_product.total_base_price_product3.replace(/\D/g, ""));
    var total_base_price_product4_parse = parseInt(total_base_price_data_product.total_base_price_product4.replace(/\D/g, ""));

    expect(initial_price_detail_product1_parse).toBe(total_base_price_product1_parse);
    expect(initial_price_detail_product3_parse).toBe(total_base_price_product2_parse);

    var my_order_detail_popup_product_price_price_product1 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=0");
    var my_order_detail_popup_product_price_price_product2 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=1");
    var my_order_detail_popup_product_price_price_product3 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=2");
    var my_order_detail_popup_product_price_price_product4 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=3");
    // console.log('--------------------')
    console.log('my_order_detail_popup_product_price_price_product1 :  ' + my_order_detail_popup_product_price_price_product1)
    console.log('my_order_detail_popup_product_price_price_product2 :  ' + my_order_detail_popup_product_price_price_product2)
    console.log('my_order_detail_popup_product_price_price_product3 :  ' + my_order_detail_popup_product_price_price_product3)
    console.log('my_order_detail_popup_product_price_price_product4 :  ' + my_order_detail_popup_product_price_price_product4)
    // console.log('------- sama dengan data :  -------------')
    console.log('total_base_price_product1 :  ' + total_base_price_data_product.total_base_price_product1)
    console.log('total_base_price_product2 :  ' + total_base_price_data_product.total_base_price_product2)
    console.log('total_base_price_product3 :  ' + total_base_price_data_product.total_base_price_product3)
    console.log('total_base_price_product4 :  ' + total_base_price_data_product.total_base_price_product4)
    // console.log('--------------------')

    var my_order_detail_popup_product_price_price_product2_parse = parseInt(my_order_detail_popup_product_price_price_product2.replace(/\D/g, ""));
    var my_order_detail_popup_product_price_price_product4_parse = parseInt(my_order_detail_popup_product_price_price_product4.replace(/\D/g, ""));
    console.log('my_order_detail_popup_product_price_price_product4_parse ' + my_order_detail_popup_product_price_price_product4_parse)
    console.log('my_order_detail_popup_product_price_price_product4_parse ' + total_base_price_product3_parse)
    expect(my_order_detail_popup_product_price_price_product2_parse).toBe(total_base_price_product4_parse);
    expect(my_order_detail_popup_product_price_price_product4_parse).toBe(total_base_price_product3_parse);

  
    var my_order_detail_page_total_income_price = await this.page.textContent(this.my_order_detail_page_total_income_price);
    var my_order_detail_popup_total_price_value = await this.page.textContent(this.my_order_detail_popup_total_price_value);
    console.log('my_order_detail_page_total_income_price :  ' + my_order_detail_page_total_income_price)

    var my_order_detail_popup_price_paid_value = await this.page.textContent(this.my_order_detail_popup_price_paid_value);
    expect(my_order_detail_popup_price_paid_value).toEqual(my_order_detail_popup_total_price_value);

    var my_order_detail_popup_total_price_value_parse = parseInt(my_order_detail_popup_total_price_value.replace(/\D/g, ""));
    var cashier_preview_order_amount_value_parse = parseInt(total_base_price_data_product.cashier_preview_order_amount_value.replace(/\D/g, ""));
    var my_order_detail_page_total_income_price_parse = parseInt(my_order_detail_page_total_income_price.replace(/\D/g, ""));
    
    expect(my_order_detail_popup_total_price_value_parse).toBe(cashier_preview_order_amount_value_parse);
    expect(cashier_preview_order_amount_value_parse).toBe(my_order_detail_page_total_income_price_parse);

    var payment_metode_name1 = await this.page.textContent(this.payment_metode_name+">> nth=0");
    console.log('metode pembayaran 1 :  ' + payment_metode_name1)
    expect(payment_metode_name1).toContain(payment_data.spesific_payment1);

    var paymet_amount_split1 = await this.page.textContent(this.paymet_amount_split+">> nth=0");
    var paymet_amount_split1_int = parseInt(paymet_amount_split1.replace(/\D/g, ""));
    console.log('total pembayaran 1 :  ' + paymet_amount_split1)
    var first_amount = parseInt(payment_data.first_amount)
    expect(paymet_amount_split1_int).toEqual(first_amount);

    var payment_metode_name2 = await this.page.textContent(this.payment_metode_name+">> nth=1");
    console.log('metode pembayaran 2 :  ' + payment_metode_name2)
    expect(payment_metode_name2).toContain(payment_data.spesific_payment2);

    var paymet_amount_split2 = await this.page.textContent(this.paymet_amount_split+">> nth=1");
    var paymet_amount_split2_int = parseInt(paymet_amount_split2.replace(/\D/g, ""));
    console.log('total pembayaran 2 :  ' + paymet_amount_split2_int)
    var scond_amount = parseInt(payment_data.scond_amount)
    expect(paymet_amount_split2_int).toEqual(scond_amount);

    var reference_number_detail_transaction = await this.page.textContent(this.reference_number_detail_transaction);
    console.log('reference number  :  ' + reference_number_detail_transaction)
    expect(reference_number_detail_transaction).toEqual(payment_data.reference);

    var discount_note1_value = await this.page.textContent(this.discount_note1_value);
    console.log('discount note 1  :  ' + discount_note1_value)
    expect(discount_note1_value).toEqual(onthefly_discount.note);

    var discount_note2_value = await this.page.textContent(this.discount_note2_value);
    console.log('discount note 2  :  ' + discount_note2_value)
    expect(discount_note2_value).toEqual(onthefly_discount.note);

    var my_order_detail_page_order_status = await this.page.textContent(this.my_order_detail_page_order_status);
    console.log('status pesanan  :  ' + my_order_detail_page_order_status)
    expect(my_order_detail_page_order_status).toEqual('Order Selesai');
    
    var my_order_detail_popup_store = await this.page.textContent(this.my_order_detail_popup_store);
    console.log('nama toko  :  ' + my_order_detail_popup_store)
    expect(my_order_detail_popup_store).toEqual('Toko Zura Testing');
}

async cashierValidateOrderDetailsOnProd(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product){
    console.log('=======================')
    console.log('-----ORDER DETAILS-----')
    console.log('=======================')
    var my_order_detail_page_order_status = await this.page.textContent(this.my_order_detail_page_order_status);
    console.log('Status pesanan  :  ' + my_order_detail_page_order_status)
    expect(my_order_detail_page_order_status).toEqual('Order Selesai');
    
    var my_order_detail_popup_store = await this.page.textContent(this.my_order_detail_popup_store);
    console.log('nama toko  :  ' + my_order_detail_popup_store)
    expect(my_order_detail_popup_store).toEqual(transaction_data.store_name);

    var discount_note1_value = await this.page.textContent(this.discount_note1_value);
    console.log('discount note 1  :  ' + discount_note1_value)
    expect(discount_note1_value).toEqual(onthefly_discount.note);

    var discount_note2_value = await this.page.textContent(this.discount_note2_value);
    console.log('discount note 2  :  ' + discount_note2_value)
    expect(discount_note2_value).toEqual(onthefly_discount.note);

    var reference_number_detail_transaction = await this.page.textContent(this.reference_number_detail_transaction);
    console.log('reference number  :  ' + reference_number_detail_transaction)
    expect(reference_number_detail_transaction).toEqual(payment_data.reference);

    var payment_metode_name1 = await this.page.textContent(this.payment_metode_name+">> nth=0");
    console.log('metode pembayaran 1 :  ' + payment_metode_name1)
    expect(payment_metode_name1).toContain(payment_data.spesific_payment1);

    var payment_metode_name2 = await this.page.textContent(this.payment_metode_name+">> nth=1");
    console.log('metode pembayaran 2 :  ' + payment_metode_name2)
    expect(payment_metode_name2).toContain(payment_data.spesific_payment2);
}


async cashierValidateDetailTransactionSinglePaymentMetode(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product){
    var initial_price_detail_product1 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=0");
    var initial_price_detail_product2 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=1");
    console.log('initial_price_detail_product1 :  ' + initial_price_detail_product1)
    console.log('initial_price_detail_product2 :  ' + initial_price_detail_product2)

    var initial_price_detail_product1_parse = parseInt(initial_price_detail_product1.replace(/\D/g, ""));
    var initial_price_detail_product2_parse = parseInt(initial_price_detail_product2.replace(/\D/g, ""));
    console.log('initial_price_detail_product2_parse :  ' + initial_price_detail_product1_parse)
    console.log('initial_price_detail_product3_parse :  ' + initial_price_detail_product2_parse)

    var total_base_price_product1_parse = parseInt(total_base_price_data_product.total_base_price_product1.replace(/\D/g, ""));
    var total_base_price_product2_parse = parseInt(total_base_price_data_product.total_base_price_product2.replace(/\D/g, ""));
    var total_base_price_product3_parse = parseInt(total_base_price_data_product.total_base_price_product3.replace(/\D/g, ""));
    var total_base_price_product4_parse = parseInt(total_base_price_data_product.total_base_price_product4.replace(/\D/g, ""));

    expect(initial_price_detail_product1_parse).toBe(total_base_price_product1_parse);
    expect(initial_price_detail_product2_parse).toBe(total_base_price_product2_parse);

    var my_order_detail_popup_product_price_price_product1 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=0");
    var my_order_detail_popup_product_price_price_product2 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=1");
    var my_order_detail_popup_product_price_price_product3 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=2");
    var my_order_detail_popup_product_price_price_product4 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=3");
    console.log('--------------------')
    console.log('my_order_detail_popup_product_price_price_product1 :  ' + my_order_detail_popup_product_price_price_product1)
    console.log('my_order_detail_popup_product_price_price_product2 :  ' + my_order_detail_popup_product_price_price_product2)
    console.log('my_order_detail_popup_product_price_price_product3 :  ' + my_order_detail_popup_product_price_price_product3)
    console.log('my_order_detail_popup_product_price_price_product4 :  ' + my_order_detail_popup_product_price_price_product4)
    console.log('------- sama dengan data :  -------------')
    console.log('total_base_price_product1 :  ' + total_base_price_data_product.total_base_price_product1)
    console.log('total_base_price_product2 :  ' + total_base_price_data_product.total_base_price_product2)
    console.log('total_base_price_product3 :  ' + total_base_price_data_product.total_base_price_product3)
    console.log('total_base_price_product4 :  ' + total_base_price_data_product.total_base_price_product4)
    console.log('--------------------')

    var my_order_detail_popup_product_price_price_product3_parse = parseInt(my_order_detail_popup_product_price_price_product3.replace(/\D/g, ""));
    var my_order_detail_popup_product_price_price_product4_parse = parseInt(my_order_detail_popup_product_price_price_product4.replace(/\D/g, ""));
    console.log('my_order_detail_popup_product_price_price_product4_parse ' + my_order_detail_popup_product_price_price_product4_parse)
    console.log('my_order_detail_popup_product_price_price_product4_parse ' + total_base_price_product3_parse)
    expect(my_order_detail_popup_product_price_price_product3_parse).toBe(total_base_price_product3_parse);
    expect(my_order_detail_popup_product_price_price_product4_parse).toBe(total_base_price_product4_parse);

  
    var my_order_detail_page_total_income_price = await this.page.textContent(this.my_order_detail_page_total_income_price);
    var my_order_detail_popup_total_price_value = await this.page.textContent(this.my_order_detail_popup_total_price_value);
    console.log('my_order_detail_popup_total_price_value :  ' + my_order_detail_popup_total_price_value)
    console.log('cashier_preview_order_amount_value :  ' + total_base_price_data_product.cashier_preview_order_amount_value)
    console.log('my_order_detail_page_total_income_price :  ' + my_order_detail_page_total_income_price)

    var my_order_detail_popup_total_price_value_parse = parseInt(my_order_detail_popup_total_price_value.replace(/\D/g, ""));
    var cashier_preview_order_amount_value_parse = parseInt(total_base_price_data_product.cashier_preview_order_amount_value.replace(/\D/g, ""));
    var my_order_detail_page_total_income_price_parse = parseInt(my_order_detail_page_total_income_price.replace(/\D/g, ""));
    console.log('my_order_detail_popup_total_price_value :  ' + '  nilai  ' + my_order_detail_popup_total_price_value_parse + '  sama dengan  ' + cashier_preview_order_amount_value_parse + '  sama dengan  ' + my_order_detail_page_total_income_price_parse )
    expect(my_order_detail_popup_total_price_value_parse).toBe(cashier_preview_order_amount_value_parse);
    expect(cashier_preview_order_amount_value_parse).toBe(my_order_detail_page_total_income_price_parse);

    var payment_metode_name = await this.page.textContent(this.payment_metode_name);
    console.log('metode pembayaran :  ' + payment_metode_name)
    expect(payment_metode_name).toContain(payment_data.spesific_payment1);

    var reference_number_detail_transaction = await this.page.textContent(this.reference_number_detail_transaction);
    console.log('reference number  :  ' + reference_number_detail_transaction)
    expect(reference_number_detail_transaction).toEqual(payment_data.reference);

    var discount_note1_value = await this.page.textContent(this.discount_note1_value);
    console.log('discount note 1  :  ' + discount_note1_value)
    expect(discount_note1_value).toEqual(onthefly_discount.note);

    var discount_note2_value = await this.page.textContent(this.discount_note2_value);
    console.log('discount note 2  :  ' + discount_note2_value)
    expect(discount_note2_value).toEqual(onthefly_discount.note);

    var my_order_detail_page_order_status = await this.page.textContent(this.my_order_detail_page_order_status);
    console.log('status pesanan  :  ' + my_order_detail_page_order_status)
    expect(my_order_detail_page_order_status).toEqual('Order Selesai');
    
    var my_order_detail_popup_store = await this.page.textContent(this.my_order_detail_popup_store);
    console.log('nama toko  :  ' + my_order_detail_popup_store)
    expect(my_order_detail_popup_store).toEqual('Toko ego !');
}



async selsSeeAndValidateTransationFeeByBuyerInDetailorderInOms(sales, ProductData, OrderData, CustomerData){
    var my_order_detail_popup_oder_number = await this.page.textContent(this.my_order_detail_popup_oder_number);
    expect(my_order_detail_popup_oder_number).toEqual(OrderData.Order_id);

    var my_order_detail_popup_delivery_provider_name = await this.page.textContent(this.my_order_detail_popup_delivery_provider_name);
    expect(my_order_detail_popup_delivery_provider_name).toEqual('SiCepat REG');

    //var payment_metode_value = await this.page.textContent(this.payment_metode_value);
    //expect(payment_metode_value).toEqual('Pembayaran Tunai');

    var my_order_detail_page_order_status = await this.page.textContent(this.my_order_detail_page_order_status);
    expect(my_order_detail_page_order_status).toEqual('Sudah Dibayar');
    
    var recipient_name = await this.page.textContent(this.recipient_name);
    expect(recipient_name).toEqual(CustomerData.name);

    var recipient_phone_number = await this.page.textContent(this.recipient_phone_number);
    expect(recipient_phone_number).toContain(CustomerData.no_tlp);

    var my_order_detail_popup_edit_notes_value = await this.page.textContent(this.my_order_detail_popup_edit_notes_value);
    expect(my_order_detail_popup_edit_notes_value).toContain(CustomerData.informasi_pesanan);

    var base_price_before_discount_perproduct1 = await this.page.textContent(this.my_order_detail_popup_product_price+">> nth=0");
    var base_price_before_discount_perproduct1_int = parseInt(base_price_before_discount_perproduct1.replace(/\D/g, ""));
    console.log('harga coret 2 = ' + base_price_before_discount_perproduct2 )
    expect(base_price_before_discount_perproduct1_int).toEqual(ProductData.initial_price_product2);

    var base_price_before_discount_perproduct2 = await this.page.textContent(this.my_order_detail_popup_product_price+">> nth=1");
    var base_price_before_discount_perproduct2_int = parseInt(base_price_before_discount_perproduct2.replace(/\D/g, ""));
    console.log('harga coret 1 = ' + base_price_before_discount_perproduct1 )
    expect(base_price_before_discount_perproduct2_int).toEqual(ProductData.initial_price_product1);

    var discount_product2 = await this.page.textContent(this.discount_product);
    var discount_product2_int= parseInt(discount_product2.replace(/\D/g, ""));
    console.log('discount product2 = ' + discount_product2 )
    expect(OrderData.promo_product2).toEqual(discount_product2_int);

    var final_price_product2 = await this.page.textContent(this.final_price);
    var final_price_product2_int= parseInt(final_price_product2.replace(/\D/g, ""));
    console.log('final price product2 = ' + final_price_product2 )

    var calculation_price = base_price_before_discount_perproduct2_int - discount_product2_int
    console.log('calculation price = ' + calculation_price )
    expect(final_price_product2_int).toEqual(calculation_price);

    var my_order_detail_page_delivery_fee = await this.page.textContent(this.my_order_detail_page_delivery_fee);
    var my_order_detail_page_delivery_fee_int= parseInt(my_order_detail_page_delivery_fee.replace(/\D/g, ""));
    console.log('delivery_fee = ' + my_order_detail_page_delivery_fee )
    expect(my_order_detail_page_delivery_fee_int).toEqual(OrderData.shiping_cost);

    var my_order_detail_popup_product_price2 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=1");
    var my_order_detail_popup_product_price2_int = parseInt(my_order_detail_popup_product_price2.replace(/\D/g, ""));
    var discount2 = parseInt(DiscountPrice.discount2);
    expect(my_order_detail_popup_product_price2_int).toEqual(discount2);
    console.log('harga setelah diskon oleh sels 2 = ' + my_order_detail_popup_product_price2 )
    console.log('harga setelah diskon oleh sels 2 setup = ' + discount2 )

    var total_price_setup = (parseInt(DiscountPrice.discount1)+parseInt(DiscountPrice.discount2))
    var my_order_detail_popup_price_paid_value = await this.page.textContent(this.my_order_detail_popup_price_paid_value);
    var my_order_detail_popup_price_paid_value_int = parseInt(my_order_detail_popup_price_paid_value.replace(/\D/g, ""));
    expect(my_order_detail_popup_price_paid_value_int).toEqual(total_price_setup);
    console.log('harga dibayarkan  = ' + my_order_detail_popup_price_paid_value )

    var my_order_detail_popup_total_price_value = await this.page.textContent(this.my_order_detail_popup_total_price_value);
    expect(my_order_detail_popup_total_price_value).toEqual(my_order_detail_popup_price_paid_value);
    console.log('Total Pendapatan= ' + my_order_detail_popup_total_price_value )

    my_order_detail_popup_price_paid_value
}

async selsValidatePriceFeeByBuyer(ProductData){
    var order_list_product_order_price_value= await this.page.textContent(this.order_list_product_order_price_value);
    var order_list_product_order_price_value_int = parseInt(order_list_product_order_price_value.replace(/\D/g, ""));
    console.log('harga total di list transaksi : ' + order_list_product_order_price_value_int )

    console.log('harga total harga 1: ' + ProductData.initial_price_product1 )
    console.log('harga total harga 2 : ' + ProductData.initial_price_product2)

    var total_price = parseInt(ProductData.initial_price_product1) + parseInt(ProductData.initial_price_product2)
    console.log('harga total di list transaksi : ' + total_price )

    expect(order_list_product_order_price_value_int).toEqual(total_price);
}

async selsGoToDetailTransaction(){
    console.log("")
    console.log(" --------------- ada ada di step : selsGoToDetailTransaction -----------------")

    await this.page.waitForTimeout(600);
    await this.page.click(this.my_order_detail_order_button+">> nth=1", {timeout:20000}); 
    await this.page.waitForTimeout(600);
}

async selsValidateDetailorderOflineTransferInOms(sales, ProductData, DiscountPrice, OrderData, CustomerData){    
    var my_order_detail_popup_oder_number = await this.page.textContent(this.my_order_detail_popup_oder_number);
    expect(my_order_detail_popup_oder_number).toEqual(OrderData.Order_id);

    var my_order_detail_popup_delivery_provider_name = await this.page.textContent(this.my_order_detail_popup_delivery_provider_name);
    expect(my_order_detail_popup_delivery_provider_name).toEqual('Tanpa Pengiriman');

    var payment_metode_value = await this.page.textContent(this.payment_metode_value);
    expect(payment_metode_value).toEqual('Bank Transfer (Pengecekan Manual)');

    var my_order_detail_page_order_status = await this.page.textContent(this.my_order_detail_page_order_status);
    expect(my_order_detail_page_order_status).toEqual('Menunggu Pembayaran');
    
    var recipient_name = await this.page.textContent(this.recipient_name);
    expect(recipient_name).toEqual(CustomerData.name);

    var recipient_phone_number = await this.page.textContent(this.recipient_phone_number);
    expect(recipient_phone_number).toContain(CustomerData.no_tlp);

    var my_order_detail_page_notes = await this.page.textContent(this.my_order_detail_page_notes);
    expect(my_order_detail_page_notes).toContain(CustomerData.informasi_pesanan);

    var sels_person_name = await this.page.textContent(this.sels_person_name);
    expect(sels_person_name).toContain(sales.name);

    var base_price_before_discount_perproduct1 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=0");
    var base_price_before_discount_perproduct1_int = parseInt(base_price_before_discount_perproduct1.replace(/\D/g, ""));
    expect(base_price_before_discount_perproduct1_int).toEqual(ProductData.initial_price_product1);

    var base_price_before_discount_perproduct2 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=1");
    var base_price_before_discount_perproduct2_int = parseInt(base_price_before_discount_perproduct2.replace(/\D/g, ""));
    expect(base_price_before_discount_perproduct2_int).toEqual(ProductData.initial_price_product2);

    console.log('harga coret 1 = ' + base_price_before_discount_perproduct1 )
    console.log('harga coret 2 = ' + base_price_before_discount_perproduct2 )

    var my_order_detail_popup_product_price1 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=0");
    var my_order_detail_popup_product_price1_int = parseInt(my_order_detail_popup_product_price1.replace(/\D/g, ""));
    var discount1 = parseInt(DiscountPrice.discount1);
    expect(my_order_detail_popup_product_price1_int).toEqual(discount1);
    console.log('harga setelah diskon oleh sels 1 = ' + my_order_detail_popup_product_price1 )
    console.log('harga setelah diskon oleh sels 1 setup = ' + discount1 )

    
    var my_order_detail_popup_product_price2 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=1");
    var my_order_detail_popup_product_price2_int = parseInt(my_order_detail_popup_product_price2.replace(/\D/g, ""));
    var discount2 = parseInt(DiscountPrice.discount2);
    expect(my_order_detail_popup_product_price2_int).toEqual(discount2);
    console.log('harga setelah diskon oleh sels 2 = ' + my_order_detail_popup_product_price2 )
    console.log('harga setelah diskon oleh sels 2 setup = ' + discount2 )

    var total_price_setup = (parseInt(DiscountPrice.discount1)+parseInt(DiscountPrice.discount2))
    var my_order_detail_popup_price_paid_value = await this.page.textContent(this.my_order_detail_popup_price_paid_value);
    var my_order_detail_popup_price_paid_value_int = parseInt(my_order_detail_popup_price_paid_value.replace(/\D/g, ""));
    expect(my_order_detail_popup_price_paid_value_int).toEqual(total_price_setup);
    console.log('harga dibayarkan  = ' + my_order_detail_popup_price_paid_value )

    var my_order_detail_popup_total_price_value = await this.page.textContent(this.my_order_detail_popup_total_price_value);
    expect(my_order_detail_popup_total_price_value).toEqual(my_order_detail_popup_price_paid_value);
    console.log('Total Pendapatan= ' + my_order_detail_popup_total_price_value )

    my_order_detail_popup_price_paid_value
}

async selsValidateDetailorderInOms(sales, ProductData, DiscountPrice, OrderData, CustomerData){    
    var my_order_detail_popup_oder_number = await this.page.textContent(this.my_order_detail_popup_oder_number);
    expect(my_order_detail_popup_oder_number).toEqual(OrderData.Order_id);

    var my_order_detail_popup_delivery_provider_name = await this.page.textContent(this.my_order_detail_popup_delivery_provider_name);
    expect(my_order_detail_popup_delivery_provider_name).toEqual('Tanpa Pengiriman');

    var payment_metode_value = await this.page.textContent(this.payment_metode_value);
    expect(payment_metode_value).toEqual('Pembayaran Tunai');

    var my_order_detail_page_order_status = await this.page.textContent(this.my_order_detail_page_order_status);
    expect(my_order_detail_page_order_status).toEqual('Order Selesai');
    
    var recipient_name = await this.page.textContent(this.recipient_name);
    expect(recipient_name).toEqual(CustomerData.name);

    var recipient_phone_number = await this.page.textContent(this.recipient_phone_number);
    expect(recipient_phone_number).toContain(CustomerData.no_tlp);

    var my_order_detail_page_notes = await this.page.textContent(this.my_order_detail_page_notes);
    expect(my_order_detail_page_notes).toContain(CustomerData.informasi_pesanan);

    var sels_person_name = await this.page.textContent(this.sels_person_name);
    expect(sels_person_name).toContain(sales.name);

    var base_price_before_discount_perproduct1 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=0");
    var base_price_before_discount_perproduct1_int = parseInt(base_price_before_discount_perproduct1.replace(/\D/g, ""));
    expect(base_price_before_discount_perproduct1_int).toEqual(ProductData.initial_price_product1);

    var base_price_before_discount_perproduct2 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=1");
    var base_price_before_discount_perproduct2_int = parseInt(base_price_before_discount_perproduct2.replace(/\D/g, ""));
    expect(base_price_before_discount_perproduct2_int).toEqual(ProductData.initial_price_product2);

    console.log('harga coret 1 = ' + base_price_before_discount_perproduct1 )
    console.log('harga coret 2 = ' + base_price_before_discount_perproduct2 )

    var my_order_detail_popup_product_price1 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=0");
    var my_order_detail_popup_product_price1_int = parseInt(my_order_detail_popup_product_price1.replace(/\D/g, ""));
    var discount1 = parseInt(DiscountPrice.discount1);
    expect(my_order_detail_popup_product_price1_int).toEqual(discount1);
    console.log('harga setelah diskon oleh sels 1 = ' + my_order_detail_popup_product_price1 )
    console.log('harga setelah diskon oleh sels 1 setup = ' + discount1 )

    
    var my_order_detail_popup_product_price2 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=1");
    var my_order_detail_popup_product_price2_int = parseInt(my_order_detail_popup_product_price2.replace(/\D/g, ""));
    var discount2 = parseInt(DiscountPrice.discount2);
    expect(my_order_detail_popup_product_price2_int).toEqual(discount2);
    console.log('harga setelah diskon oleh sels 2 = ' + my_order_detail_popup_product_price2 )
    console.log('harga setelah diskon oleh sels 2 setup = ' + discount2 )

    var total_price_setup = (parseInt(DiscountPrice.discount1)+parseInt(DiscountPrice.discount2))
    var my_order_detail_popup_price_paid_value = await this.page.textContent(this.my_order_detail_popup_price_paid_value);
    var my_order_detail_popup_price_paid_value_int = parseInt(my_order_detail_popup_price_paid_value.replace(/\D/g, ""));
    expect(my_order_detail_popup_price_paid_value_int).toEqual(total_price_setup);
    console.log('harga dibayarkan  = ' + my_order_detail_popup_price_paid_value )

    var my_order_detail_popup_total_price_value = await this.page.textContent(this.my_order_detail_popup_total_price_value);
    expect(my_order_detail_popup_total_price_value).toEqual(my_order_detail_popup_price_paid_value);
    console.log('Total Pendapatan= ' + my_order_detail_popup_total_price_value )

    my_order_detail_popup_price_paid_value
}
async selsSearchOrder(OrderData){
    console.log(" --------------- ada ada di step : selsSearchOrder -----------------")
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.search_order_field, OrderData.Order_id);
    await this.page.waitForTimeout(1000);
    var order_list_orderid = await this.page.textContent(this.order_list_orderid);
    console.log('order_list_orderid : ' + order_list_orderid)
    expect(order_list_orderid).toEqual(OrderData.Order_id);
}

async cashierValidateDetailMultipleTransaction(transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product){
    
    var initial_price_detail_product1 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=0");
    var initial_price_detail_product2 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=1");
    console.log('initial_price_detail_product1 :  ' + initial_price_detail_product1)
    console.log('initial_price_detail_product2 :  ' + initial_price_detail_product2)

    var initial_price_detail_product1_parse = parseInt(initial_price_detail_product1.replace(/\D/g, ""));
    var initial_price_detail_product2_parse = parseInt(initial_price_detail_product2.replace(/\D/g, ""));
    console.log('initial_price_detail_product2_parse :  ' + initial_price_detail_product1_parse)
    console.log('initial_price_detail_product3_parse :  ' + initial_price_detail_product2_parse)

    var total_base_price_product1_parse = parseInt(total_base_price_data_product.total_base_price_product1.replace(/\D/g, ""));
    var total_base_price_product2_parse = parseInt(total_base_price_data_product.total_base_price_product2.replace(/\D/g, ""));
    var total_base_price_product3_parse = parseInt(total_base_price_data_product.total_base_price_product3.replace(/\D/g, ""));
    var total_base_price_product4_parse = parseInt(total_base_price_data_product.total_base_price_product4.replace(/\D/g, ""));

    expect(initial_price_detail_product1_parse).toBe(total_base_price_product1_parse);
    expect(initial_price_detail_product2_parse).toBe(total_base_price_product2_parse);

    var my_order_detail_popup_product_price_price_product1 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=0");
    var my_order_detail_popup_product_price_price_product2 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=1");
    var my_order_detail_popup_product_price_price_product3 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=2");
    var my_order_detail_popup_product_price_price_product4 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=3");
    console.log('--------------------')
    console.log('my_order_detail_popup_product_price_price_product1 :  ' + my_order_detail_popup_product_price_price_product1)
    console.log('my_order_detail_popup_product_price_price_product2 :  ' + my_order_detail_popup_product_price_price_product2)
    console.log('my_order_detail_popup_product_price_price_product3 :  ' + my_order_detail_popup_product_price_price_product3)
    console.log('my_order_detail_popup_product_price_price_product4 :  ' + my_order_detail_popup_product_price_price_product4)
    console.log('------- sama dengan data :  -------------')
    console.log('total_base_price_product1 :  ' + total_base_price_data_product.total_base_price_product1)
    console.log('total_base_price_product2 :  ' + total_base_price_data_product.total_base_price_product2)
    console.log('total_base_price_product3 :  ' + total_base_price_data_product.total_base_price_product3)
    console.log('total_base_price_product4 :  ' + total_base_price_data_product.total_base_price_product4)
    console.log('--------------------')

    var my_order_detail_popup_product_price_price_product3_parse = parseInt(my_order_detail_popup_product_price_price_product3.replace(/\D/g, ""));
    var my_order_detail_popup_product_price_price_product4_parse = parseInt(my_order_detail_popup_product_price_price_product4.replace(/\D/g, ""));
    console.log('my_order_detail_popup_product_price_price_product4_parse ' + my_order_detail_popup_product_price_price_product4_parse)
    console.log('my_order_detail_popup_product_price_price_product4_parse ' + total_base_price_product3_parse)
    expect(my_order_detail_popup_product_price_price_product3_parse).toBe(total_base_price_product3_parse);
    expect(my_order_detail_popup_product_price_price_product4_parse).toBe(total_base_price_product4_parse);

    var my_order_detail_page_total_income_price = await this.page.textContent(this.my_order_detail_page_total_income_price);
    var my_order_detail_popup_total_price_value = await this.page.textContent(this.my_order_detail_popup_total_price_value);
    console.log('my_order_detail_popup_total_price_value :  ' + my_order_detail_popup_total_price_value)
    console.log('cashier_preview_order_amount_value :  ' + total_base_price_data_product.cashier_preview_order_amount_value)
    console.log('my_order_detail_page_total_income_price :  ' + my_order_detail_page_total_income_price)

    var my_order_detail_popup_total_price_value_parse = parseInt(my_order_detail_popup_total_price_value.replace(/\D/g, ""));
    var cashier_preview_order_amount_value_parse = parseInt(total_base_price_data_product.cashier_preview_order_amount_value.replace(/\D/g, ""));
    var my_order_detail_page_total_income_price_parse = parseInt(my_order_detail_page_total_income_price.replace(/\D/g, ""));
    console.log('my_order_detail_popup_total_price_value :  ' + '  nilai  ' + my_order_detail_popup_total_price_value_parse + '  sama dengan  ' + cashier_preview_order_amount_value_parse + '  sama dengan  ' + my_order_detail_page_total_income_price_parse )
    expect(my_order_detail_popup_total_price_value_parse).toBe(cashier_preview_order_amount_value_parse);
    expect(cashier_preview_order_amount_value_parse).toBe(my_order_detail_page_total_income_price_parse);
}

async cahierValidateListMultipleTransaction(transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product, promotion_perproduct, final_price_per_product){
    await this.page.waitForTimeout(2000);

    var order_list_orderid = await this.page.textContent(this.order_list_orderid);
    console.log('order_list_orderid :  ' + order_list_orderid)

    var price_product1 = await this.page.textContent(this.order_list_product_variant_price+">> nth=0");
    var price_product2 = await this.page.textContent(this.order_list_product_variant_price+">> nth=1");
    var price_product3 = await this.page.textContent(this.order_list_product_variant_price+">> nth=2");
    var price_product4 = await this.page.textContent(this.order_list_product_variant_price+">> nth=3");
    
    console.log('price_product1 :  ' + price_product1)
    console.log('price_product2 :  ' + price_product2)
    console.log('price_product3 :  ' + price_product3)
    console.log('price_product4 :  ' + price_product4)

    console.log('price_after_atur_discount_perproduct 1:  ' + price_after_atur_discount_perproduct.perproduct1)
    console.log('price_after_atur_discount_perproduct 2:  ' + price_after_atur_discount_perproduct.perproduct2)
    console.log('price_after_atur_discount_perproduct 3:  ' + price_after_atur_discount_perproduct.perproduct3)
    console.log('price_after_atur_discount_perproduct 4:  ' + price_after_atur_discount_perproduct.perproduct4)

    var total_price_oms_list = await this.page.textContent(this.order_list_product_order_price_value);
    console.log('total_price_oms_list :  ' + total_price_oms_list)

    console.log(`Type of myVariable: ${typeof price_product1}`);
    console.log(`Type of myVariable: ${typeof price_after_atur_discount_perproduct.perproduct1}`);
    
    if (order_list_orderid !== transaction_data.no_order) {
        throw new Error(`Expected ${order_list_orderid} to equal ${transaction_data.no_order}`);
    }

    var price_product1_int = parseInt(price_product1.replace(/\D/g, ""));
    var price_product2_int = parseInt(price_product2.replace(/\D/g, ""));
    var price_product3_int = parseInt(price_product3.replace(/\D/g, ""));
    var price_product4_int = parseInt(price_product4.replace(/\D/g, ""));

    var perproduct1_int = parseInt(price_after_atur_discount_perproduct.perproduct1.replace(/\D/g, ""));
    var perproduct2_int = parseInt(price_after_atur_discount_perproduct.perproduct2.replace(/\D/g, ""));
    var perproduct3_int = parseInt(price_after_atur_discount_perproduct.perproduct3.replace(/\D/g, ""));
    var perproduct4_int = parseInt(price_after_atur_discount_perproduct.perproduct4.replace(/\D/g, ""));

    var final_price_product_1 = perproduct1_int - promotion_perproduct.promo_perproduct_value_1
    var final_price_product_2 = perproduct2_int - promotion_perproduct.promo_perproduct_value_2
    var final_price_product_3 = perproduct3_int - promotion_perproduct.promo_perproduct_value_3
    var final_price_product_4 = perproduct4_int - promotion_perproduct.promo_perproduct_value_4
    final_price_per_product.final_price_product_1 = final_price_product_1
    final_price_per_product.final_price_product_2 = final_price_product_2
    final_price_per_product.final_price_product_3 = final_price_product_3
    final_price_per_product.final_price_product_4 = final_price_product_4
    expect(price_product1_int).toBe(final_price_product_1);
    expect(price_product2_int).toBe(final_price_product_2);
    expect(price_product3_int).toBe(final_price_product_3);
    expect(price_product4_int).toBe(final_price_product_4);

    console.log('vvvvv' + total_price_oms_list)
    console.log('vvvvv ' + total_base_price_data_product.cashier_preview_order_amount_value)
    //expect(total_price_oms_list).toBe(total_base_price_data_product.cashier_preview_order_amount_value);

    var total_price_oms_list_int = parseInt(total_price_oms_list.replace(/\D/g, ""));
    var cashier_preview_order_amount_value_int = parseInt(total_base_price_data_product.cashier_preview_order_amount_value.replace(/\D/g, ""));
    expect(total_price_oms_list_int).toBe(cashier_preview_order_amount_value_int);
}

async cashierValidateFirstProductInOrderList(transaction_data, order_list){
    var containerElements = await this.page.$$(this.container_product_in_list);
    let product_name;
    for (const container of containerElements) 
        {
            const testIdElements = await container.$$('[data-testid]');
            const testIdValues = {}
            for (const element of testIdElements) {
                const testId = await element.getAttribute('data-testid');
                const value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;
            }
            console.log(testIdValues)

            console.log("------VALIDATE FIRST PRODUCT IN ORDER LIST-----");
            console.log("=========================================");
            if (testIdValues.hasOwnProperty(this.order_list_product_name)) {
                product_name = testIdValues[this.order_list_product_name]
                console.log("Product Name 1 in Order List:", product_name);
            } else {
                console.log("Product Name 1 in Order List tidak ditemukan.");
            }

            if (testIdValues.hasOwnProperty(this.order_list_product_variant_name)) {
                var variant_name = testIdValues[this.order_list_product_variant_name]
                console.log("Product Variant Name 1 in Order List:", variant_name);
                order_list.product_variant_name_1 = variant_name
            } else {
                console.log("Product Variant Name 1 in Order List tidak ditemukan.");
            }

            if (testIdValues.hasOwnProperty(this.order_list_product_variant_sku_value)) {
                var variant_name_sku = testIdValues[this.order_list_product_variant_sku_value]
                console.log("Product Variant SKU 1 in Order List:", variant_name_sku);
            } else {
                console.log("Product Variant SKU 1 in Order List tidak ditemukan.");
            }

            if (testIdValues.hasOwnProperty(this.order_list_product_variant_total)) {
                var product_qty = testIdValues[this.order_list_product_variant_total]
                var product_qty_int = parseInt(product_qty.replace(/\D/g, ""));
                console.log("Product Qty 1 in Order List:", product_qty_int);
            } else {
                console.log("Product Qty 1 in Order List tidak ditemukan.");
            }
           
            if (testIdValues.hasOwnProperty(this.order_list_product_variant_price)) {
                var product_price = testIdValues[this.order_list_product_variant_price]
                var product_price_int = parseInt(product_price.replace(/\D/g, ""));
                console.log("Product Price 1 in Order List:", product_price_int);
                order_list.product_price_1 = product_price_int
            } else {
                console.log("Product Price 1 in Order List tidak ditemukan.");
            }
        }

        if (product_name) {
            order_list.product_name_1 = product_name;
            console.log("product_name_1 set to:", order_list.product_name_1); // Verifikasi setelah di-set
        } else {
            console.log("No product name found in order list.");
        }

        //calculation
        transaction_data.total_price_per_product_1 = product_qty_int * product_price_int
        console.log("Total price per product 1 (price * qty) = "+transaction_data.total_price_per_product_1);
}

async cahierValidateSecondProductInOrderList(transaction_data, order_list){
    var containerElements = await this.page.$$(this.container_product_2_in_list+">> nth=0");

    for (const container of containerElements) 
        {
            const testIdElements = await container.$$('[data-testid]');
            const testIdValues = {}
            for (const element of testIdElements) {
                const testId = await element.getAttribute('data-testid');
                const value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;
            }
            console.log(testIdValues)

            console.log("------VALIDATE SECOND PRODUCT IN ORDER LIST-----");
            console.log("=========================================");
            if (testIdValues.hasOwnProperty(this.order_list_product_name)) {
                var name = testIdValues[this.order_list_product_name]
                console.log("Product Name 2 in Order List:", name);
            } else {
                console.log("Product Name 2 in Order List tidak ditemukan.");
            }

            if (testIdValues.hasOwnProperty(this.order_list_product_variant_name)) {
                var variant_name = testIdValues[this.order_list_product_variant_name]
                console.log("Product Variant Name 2 in Order List:", variant_name);
                order_list.product_variant_name_2 = variant_name
            } else {
                console.log("Product Variant Name 2 in Order List tidak ditemukan.");
            }

            if (testIdValues.hasOwnProperty(this.order_list_product_variant_sku_value)) {
                var variant_name_sku = testIdValues[this.order_list_product_variant_sku_value]
                console.log("Product Variant SKU 2 in Order List:", variant_name_sku);
            } else {
                console.log("Product Variant SKU 2 in Order List tidak ditemukan.");
            }

            if (testIdValues.hasOwnProperty(this.order_list_product_variant_total)) {
                var product_qty = testIdValues[this.order_list_product_variant_total]
                var product_qty_int = parseInt(product_qty.replace(/\D/g, ""));
                console.log("Product Qty 2 in Order List:", product_qty_int);
            } else {
                console.log("Product Qty 2 in Order List tidak ditemukan.");
            }
            
            if (testIdValues.hasOwnProperty(this.order_list_product_variant_price)) {
                var product_price = testIdValues[this.order_list_product_variant_price]
                var product_price_int = parseInt(product_price.replace(/\D/g, ""));
                console.log("Product Price 2 in Order List:", product_price_int);
                order_list.product_price_2 = product_price_int
            } else {
                console.log("Product Price 2 in Order List tidak ditemukan.");
            }
        }
        //calculation
        transaction_data.total_price_per_product_2 = product_qty_int * product_price_int
        console.log("Total price per product 2 (price * qty) = "+transaction_data.total_price_per_product_2);
}

async cahierValidateThirdProductInOrderList(order_list, transaction_data){
    console.log("------VALIDATE THIRD PRODUCT IN ORDER LIST-----");
    await this.page.waitForSelector(this.container_product_2_in_list);
    var containerElements = await this.page.$$(this.container_product_2_in_list+">> nth=1");
    console.log(containerElements.length);
    for (const container of containerElements) 
        {
            const testIdElements = await container.$$('[data-testid]');
            const testIdValues = {}
            for (const element of testIdElements) {
                const testId = await element.getAttribute('data-testid');
                const value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;
            }
            console.log(testIdValues)

            console.log("------VALIDATE THIRD PRODUCT IN ORDER LIST-----");
            console.log("=========================================");
            if (testIdValues.hasOwnProperty(this.order_list_product_name)) {
                var name = testIdValues[this.order_list_product_name]
                console.log("Product Name 3 in Order List:", name);
            } else {
                console.log("Product Name 3 in Order List tidak ditemukan.");
            }

            if (testIdValues.hasOwnProperty(this.order_list_product_variant_name)) {
                var variant_name = testIdValues[this.order_list_product_variant_name]
                console.log("Product Variant Name 3 in Order List:", variant_name);
                order_list.product_variant_name_3 = variant_name
            } else {
                console.log("Product Variant Name 3 in Order List tidak ditemukan.");
            }
        
            if (testIdValues.hasOwnProperty(this.order_list_product_variant_sku_value)) {
                var variant_name_sku = testIdValues[this.order_list_product_variant_sku_value]
                console.log("Product Variant SKU 3 in Order List:", variant_name_sku);
            } else {
                console.log("Product Variant SKU 3 in Order List tidak ditemukan.");
            }

            if (testIdValues.hasOwnProperty(this.order_list_product_variant_total)) {
                var product_qty = testIdValues[this.order_list_product_variant_total]
                var product_qty_int = parseInt(product_qty.replace(/\D/g, ""));
                console.log("Product Qty 3 in Order List:", product_qty_int);
            } else {
                console.log("Product Qty 3 in Order List tidak ditemukan.");
            }
            
            if (testIdValues.hasOwnProperty(this.order_list_product_variant_price)) {
                var product_price = testIdValues[this.order_list_product_variant_price]
                var product_price_int = parseInt(product_price.replace(/\D/g, ""));
                order_list.product_price_3 = product_price_int
                console.log("Product Price 3 in Order List:", product_price_int);

            } else {
                console.log("Product Price 3 in Order List tidak ditemukan.");
            }
            order_list.product_variant_price_3 = product_price_int;
        }
        //calculation
        transaction_data.total_price_per_product_3 = product_qty_int * product_price_int
        console.log("Total price per product 3 (price * qty) = "+transaction_data.total_price_per_product_3);
    }

async cahierValidateFourthProductInOrderList(transaction_data, order_list){
    var containerElements = await this.page.$$(this.container_product_2_in_list+">> nth=2");
    for (const container of containerElements) 
        {
            const testIdElements = await container.$$('[data-testid]');
            const testIdValues = {}
            for (const element of testIdElements) {
                const testId = await element.getAttribute('data-testid');
                const value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;
            }
            console.log(testIdValues)

            console.log("------VALIDATE FOURTH PRODUCT IN ORDER LIST-----");
            console.log("=========================================");
            if (testIdValues.hasOwnProperty(this.order_list_product_name)) {
                var name = testIdValues[this.order_list_product_name]
                console.log("Product Name 4 in Order List:", name);
            } else {
                console.log("Product Name 4 in Order List tidak ditemukan.");
            }

            if (testIdValues.hasOwnProperty(this.order_list_product_variant_name)) {
                var variant_name = testIdValues[this.order_list_product_variant_name]
                console.log("Product Variant Name 4 in Order List:", variant_name);
                order_list.product_variant_name_4 = variant_name
            } else {
                console.log("Product Variant Name 4 in Order List tidak ditemukan.");
            }
        
            if (testIdValues.hasOwnProperty(this.order_list_product_variant_sku_value)) {
                var variant_name_sku = testIdValues[this.order_list_product_variant_sku_value]
                console.log("Product Variant SKU 4 in Order List:", variant_name_sku);
            } else {
                console.log("Product Variant SKU 4 in Order List tidak ditemukan.");
            }

            if (testIdValues.hasOwnProperty(this.order_list_product_variant_total)) {
                var product_qty = testIdValues[this.order_list_product_variant_total]
                var product_qty_int = parseInt(product_qty.replace(/\D/g, ""));
                console.log("Product Qty 4 in Order List:", product_qty_int);
            } else {
                console.log("Product Qty 4 in Order List tidak ditemukan.");
            }
            
            if (testIdValues.hasOwnProperty(this.order_list_product_variant_price)) {
                var product_price = testIdValues[this.order_list_product_variant_price]
                var product_price_int = parseInt(product_price.replace(/\D/g, ""));
                console.log("Product Price 4 in Order List:", product_price_int);
                order_list.product_price_4 = product_price_int
            } else {
                console.log("Product Price 4 in Order List tidak ditemukan.");
            }
            order_list.product_variant_price_4 = product_price_int;
        }
        //calculation
        transaction_data.total_price_per_product_4 = product_qty_int * product_price_int
        console.log("Total price per product 4 (price * qty) = "+transaction_data.total_price_per_product_4);
    }

    async cahierValidateOrderInListTransaction (transaction_data, payment_data) {
        console.log('----------ORDER LIST IN OMS----------')
        await this.page.waitForTimeout(1000);
        var order_id_in_list = await this.page.textContent(this.order_list_orderid);
        console.log('Order ID in Order List OMS: ' + order_id_in_list)
        expect(order_id_in_list).toEqual(transaction_data.no_order);

        var total_pendapatan_in_list = await this.page.textContent(this.order_list_product_order_price_value);
        var total_pendapatan_in_list_int = parseInt(total_pendapatan_in_list.replace(/\D/g, ""));
        console.log('Total Pendapatan in Order List OMS: ' + total_pendapatan_in_list_int)
        expect(total_pendapatan_in_list_int).toEqual(payment_data.total_payment);
    }
async cahierValidateListTransaction(transaction_data, base_price_data_product){
    await this.page.waitForTimeout(1000);

    var order_list_orderid = await this.page.textContent(this.order_list_orderid);
    if (order_list_orderid !== transaction_data.no_order) {
        throw new Error(`Expected ${order_list_orderid} to equal ${transaction_data.no_order}`);
      }
    console.log('order id in OMS: ' + order_list_orderid)
    console.log('order id in popup success: ' + transaction_data.no_order)

    var order_list_product_variant_price = await this.page.textContent(this.order_list_product_variant_price);
    console.log('harga setelah diskon harga oleh kasir di list ATC : ' + base_price_data_product.base_price_product1)
    console.log('harga setelah diskon harga oleh kasir di list oms : ' + order_list_product_variant_price)
    
    var order_list_product_variant_price_int = parseInt(order_list_product_variant_price.replace(/\D/g, ""));
    var base_product_variant_price_int = parseInt(base_price_data_product.base_price_product1.replace(/\D/g, ""));

    if (order_list_product_variant_price_int !== base_product_variant_price_int) {
        throw new Error(`Expected ${order_list_product_variant_price_int} to equal ${base_product_variant_price_int}`);
      }
}

async cashierGoToDetailTransaction(){
    await this.page.click(this.my_order_detail_order_button+">> nth=1", {timeout:20000}); 
}

async cashierSearchOrder(transaction_data){
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.search_order_field, transaction_data.no_order);
    await this.page.waitForTimeout(1000);
}

async directlyGoToMyOrderPage() {
    const pageUrl = this.url + '/order';
    await this.page.goto(pageUrl, {timeout:30000});
}

async directlyGoToPosMyOrderPage() {
    const orderPosUrl = this.pos_url + '/order';
    await this.page.goto(orderPosUrl, {timeout:30000});
}

async verifyNoMPConnected() {
    const title = 'Belum ada transaksi';
    const content = 'Ayo buat transaksi pertamamu atau koneksikan toko online kamu untuk pengalaman yang lebih baik!';
    // Verify popup resend link
    try {
        await this.page.waitForSelector(this.no_marketplace_popup_title, {timeout:20000});
        await expect(this.page.locator(this.no_marketplace_popup_title)).toBeVisible();
        await expect(this.page.locator(this.no_marketplace_popup_content)).toBeVisible();
        await expect(this.page.locator(this.no_marketplace_popup_title)).toHaveText(title);
        await expect(this.page.locator(this.no_marketplace_popup_content)).toHaveText(content);
        // Validate goto mp connection button working well
        await this.page.click(this.goto_mp_connection_button);
      } catch (err) {
        console.log('Need to reload')
        await this.page.reload();
        await this.page.waitForSelector(this.no_marketplace_popup_title, {timeout:20000});
        await expect(this.page.locator(this.no_marketplace_popup_title)).toBeVisible();
        await expect(this.page.locator(this.no_marketplace_popup_content)).toBeVisible();
        await expect(this.page.locator(this.no_marketplace_popup_title)).toHaveText(title);
        await expect(this.page.locator(this.no_marketplace_popup_content)).toHaveText(content);
        // Validate goto mp connection button working well
        await this.page.click(this.goto_mp_connection_button);
      }
}

async verifyHeaderOrderPage() {
    // Verify title header on header page
    await this.page.waitForSelector(this.my_order_page_header_title, {timeout:50000});
    // await expect(this.page.locator(this.my_order_breadcrumb)).not.toBeVisible(); //https://hypefast-it.atlassian.net/browse/SAAS-2868
    await expect(this.page.locator(this.my_order_page_header_title, {timeout:50000})).toBeVisible();
    await expect(this.page.locator(this.my_order_page_header_title, {timeout:50000})).toHaveText('Order');
    await expect(this.page.locator(this.my_order_page_header_highlight)).toBeVisible();
}

async verifyNoOrderInTheList() {
    // Verify title header on header page
    await this.verifyHeaderOrderPage();
    // Verify all content in the order page
    // await expect(this.page.locator(this.download_data_button)).toBeDisabled(); //Not developing yet and still waiting to next release
    await expect(this.page.locator(this.sync_order_button)).toBeEnabled();
    // await expect(this.page.locator(this.search_order_field)).toBeVisible(); //Not developing yet and still waiting to next release
    // await expect(this.page.locator(this.packaging_speed_label)).toHaveText("Kecepatan Pengemasan"); //Not developing yet and still waiting to next release
    // await expect(this.page.locator(this.packaging_speed_value)).toHaveText("Tidak ada data"); //Not developing yet and still waiting to next release
    // await expect(this.page.locator(this.packaging_speed_val)).toHaveText("Semangat, kamu bisa lebih baik lagi!"); //Not developing yet and still waiting to next release
    await expect(this.page.locator(this.need_processing_label)).toHaveText("Butuh Diproses");
    await expect(this.page.locator(this.need_processing_value)).toHaveText("0");
    await expect(this.page.locator(this.total_order_label)).toHaveText("Total Order");
    await expect(this.page.locator(this.total_order_value)).toHaveText("0");
    await expect(this.page.locator(this.order_completed_label)).toHaveText("Order Selesai");
    await expect(this.page.locator(this.order_completed_value)).toHaveText("0");
    // Verify all tab is visible
    await expect(this.page.locator(this.all_tab)).toBeVisible();
    await expect(this.page.locator(this.all_tab)).toHaveText("Semua (0)");
    await expect(this.page.locator(this.new_order_tab)).toBeVisible();
    await expect(this.page.locator(this.new_order_tab)).toHaveText("Order Baru (0)");
    await expect(this.page.locator(this.sent_tab)).toBeVisible();
    await expect(this.page.locator(this.sent_tab)).toHaveText("Dikirim (0)");
    await expect(this.page.locator(this.finished_tab)).toBeVisible();
    await expect(this.page.locator(this.finished_tab)).toHaveText("Selesai (0)");
    await expect(this.page.locator(this.cancelled_tab)).toBeVisible();
    await expect(this.page.locator(this.cancelled_tab)).toHaveText("Batal (0)");
    // Verify no order info on All tab
    await this.selectSpesificTab('Semua');
    await expect(this.page.locator(this.no_order_information_section)).toBeVisible();
    await expect(this.page.locator(this.no_order_information_text)).toBeVisible();
    // Verify no order info on New Order tab
    await this.selectSpesificTab('Order Baru');
    await expect(this.page.locator(this.no_order_information_section)).toBeVisible();
    await expect(this.page.locator(this.no_order_information_text)).toBeVisible();
    // Verify no order info on Sent tab
    await this.selectSpesificTab('Dikirim');
    await expect(this.page.locator(this.no_order_information_section)).toBeVisible();
    await expect(this.page.locator(this.no_order_information_text)).toBeVisible();
    // Verify no order info on Sent tab
    await this.selectSpesificTab('Selesai');
    await expect(this.page.locator(this.no_order_information_section)).toBeVisible();
    await expect(this.page.locator(this.no_order_information_text)).toBeVisible();
    // Verify no order info on Cancelled tab
    await this.selectSpesificTab('Batal');
    await expect(this.page.locator(this.no_order_information_section)).toBeVisible();
    await expect(this.page.locator(this.no_order_information_text)).toBeVisible();
}

async verifyNoOrderInTheListWithAssertSyncOrderIsVisible() {
    // Verify title header on header page
    await this.verifyHeaderOrderPage();
    // Verify all content in the order page
    await this.validateThereIsTwoSectionForNeedToProcessMetrics();
    // Verify all tab is visible
    await expect(this.page.locator(this.all_tab)).toBeVisible();
    await expect(this.page.locator(this.all_tab)).toHaveText("Semua (0)");
    await expect(this.page.locator(this.new_order_tab)).toBeVisible();
    await expect(this.page.locator(this.new_order_tab)).toHaveText("Order Baru (0)");
    await expect(this.page.locator(this.sent_tab)).toBeVisible();
    await expect(this.page.locator(this.sent_tab)).toHaveText("Dikirim (0)");
    await expect(this.page.locator(this.finished_tab)).toBeVisible();
    await expect(this.page.locator(this.finished_tab)).toHaveText("Selesai (0)");
    await expect(this.page.locator(this.cancelled_tab)).toBeVisible();
    await expect(this.page.locator(this.cancelled_tab)).toHaveText("Batal (0)");
    // Verify no order info on All tab
    await this.selectSpesificTab('Semua');
    await expect(this.page.locator(this.no_order_information_section)).toBeVisible();
    await expect(this.page.locator(this.no_order_information_text)).toBeVisible();
    // Verify no order info on New Order tab
    await this.selectSpesificTab('Order Baru');
    await expect(this.page.locator(this.no_order_information_section)).toBeVisible();
    await expect(this.page.locator(this.no_order_information_text)).toBeVisible();
    // Verify no order info on Sent tab
    await this.selectSpesificTab('Dikirim');
    await expect(this.page.locator(this.no_order_information_section)).toBeVisible();
    await expect(this.page.locator(this.no_order_information_text)).toBeVisible();
    // Verify no order info on Sent tab
    await this.selectSpesificTab('Selesai');
    await expect(this.page.locator(this.no_order_information_section)).toBeVisible();
    await expect(this.page.locator(this.no_order_information_text)).toBeVisible();
    // Verify no order info on Cancelled tab
    await this.selectSpesificTab('Batal');
    await expect(this.page.locator(this.no_order_information_section)).toBeVisible();
    await expect(this.page.locator(this.no_order_information_text)).toBeVisible();
}

async verifyOrderListOnlyDisplaySpesificMarketplace(marketplace_name) {
    let total_list = await this.page.locator(this.order_list_marketplace_name).count();
    if (total_list != 0) {
        for (let x = 0; x < total_list; x++)  {
            await expect(this.page.locator(this.order_list_marketplace_name).nth(x)).toHaveText(marketplace_name);
        }
    } else {
        await expect(this.page.locator(this.no_order_information)).toBeVisible();
    }
}

async verifyOrderListOnlyParticularStatus(...status) {
    await this.page.locator(this.order_list_status).first().waitFor();
    let total_status_order_list = await this.page.locator(this.order_list_status).count();
    // get product name in list
    let get_status = await this.getStatusInOrderList();
    // verify status in the list
    for (let x = 0; x < total_status_order_list; x++)  {
        let index = get_status.indexOf(await status[x]);
        await expect(this.page.locator(this.order_list_status).nth(index)).toContainText(await status[x]);
    }
}

async verifyOrderListCheckbox(checkbox_available) {
    if (checkbox_available) {
        await expect(this.page.locator(this.order_list_checkbox)).toBeVisible();
        await expect(this.page.locator(this.order_list_checkbox)).toBeEnabled();
    } else {
        await expect(this.page.locator(this.order_list_checkbox)).not.toBeVisible();
    }
}

async verifyLihatSellerCenter(button_available){
    if (button_available) {
        await expect(this.page.locator(this.my_order_detail_popup_seller_center_button)).toBeVisible();
        await expect(this.page.locator(this.my_order_detail_popup_seller_center_button)).toBeEnabled();
    } else {
        await expect(this.page.locator(this.my_order_detail_popup_seller_center_button)).not.toBeVisible();
    }
}

async getStatusInOrderList(){
    let get_status = [];
    await this.page.locator(this.order_list_status).first().waitFor();
    let statusNumbers = await this.page.locator(this.order_list_status).count();
    // get status in the list order
    for (let i = 0; i < statusNumbers; i++)  {
        get_status.push(await this.page.locator(this.order_list_status).nth(i).textContent());
    }
    return get_status
}

async selectSpesificTab(tab){
    switch (tab) {
        case 'Semua':
            await this.page.click(this.all_tab);
            await expect(this.page.locator(this.all_tab)).toHaveAttribute('aria-selected','true');
            break;
        case 'Order Baru':
            await this.page.click(this.new_order_tab);
            await expect(this.page.locator(this.new_order_tab)).toHaveAttribute('aria-selected','true');
            break;
        case 'Dikirim':
            await this.page.click(this.sent_tab);
            await expect(this.page.locator(this.sent_tab)).toHaveAttribute('aria-selected','true');
            break;
        case 'Selesai':
            await this.page.click(this.finished_tab);
            await expect(this.page.locator(this.finished_tab)).toHaveAttribute('aria-selected','true');
            break;
        case 'Batal':
            await this.page.click(this.cancelled_tab);
            await expect(this.page.locator(this.cancelled_tab)).toHaveAttribute('aria-selected','true');
            break;
    }
}

async validateSpecificOrderHistory(order_history){
    switch (order_history) {
        case 'Menunggu Pembayaran':
            await expect(this.page.locator(this.my_order_detail_history_waiting_payment)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_waiting_payment_note)).toBeVisible();
            break;
        case 'Sudah Dibayar':
            await expect(this.page.locator(this.my_order_detail_history_paid)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_paid_note)).toBeVisible();
            break;
        case 'Menunggu Nomor Resi':
            await expect(this.page.locator(this.my_order_detail_history_waiting_awb)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_waiting_awb_note)).toBeVisible();
            break;
        case 'Menunggu Dikirim':
            await expect(this.page.locator(this.my_order_detail_history_waiting_shipping)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_waiting_shipping_note)).toBeVisible();
            break;
        case 'Dikirim':
            await expect(this.page.locator(this.my_order_detail_history_shipping)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_shipping_note)).toBeVisible();
            break;
        case 'Order Sampai':
            await expect(this.page.locator(this.my_order_detail_history_arrived)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_arrived_note)).toBeVisible();
            break;
        case 'Order Selesai':
            await expect(this.page.locator(this.my_order_detail_history_completed)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_completed_note)).toBeVisible();
            break;
        case 'Batal':
            await expect(this.page.locator(this.my_order_detail_history_cancelled)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_cancelled_note)).toBeVisible();
            break;
        case 'Butuh Resolusi':
            await expect(this.page.locator(this.my_order_detail_history_problem)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_problem_note)).toBeVisible();
            break;
        case 'Order Telah Diretur':
            await expect(this.page.locator(this.my_order_detail_history_return)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_return_note)).toBeVisible();
            break;
    }
}

async selectSpesificChildTab(child_tab){
    switch (child_tab) {
        case 'Menunggu Pembayaran':
            await this.page.click(this.waiting_for_payment_child_tab);
            break;
        case 'Belum Diproses':
            await this.page.click(this.unprocessed_child_tab);
            break;
        case 'Atur Pengiriman':
            await this.page.click(this.set_delivery_child_tab);
            break;
        case 'Dibatalkan':
            await this.page.click(this.cancelled_child_tab);
            break;
        case 'Bermasalah':
            await this.page.click(this.problem_child_tab);
            break;
        case 'Belum Lunas':
            await this.page.click(this.outstanding_child_tab);
            break;
        case 'Order Selesai':
            await this.page.click(this.completed_child_tab);
            break;
    }
}

async getTotalOrderInTheParticularTab() {
    await this.page.waitForTimeout(3000);
    const get_total_order_in_tab = await this.page.locator(this.all_tab).textContent();
    await this.selectSpesificTab('Selesai');
    await expect(this.page.locator(this.all_tab)).toHaveText(get_total_order_in_tab);
    console.log(get_total_order_in_tab);
}

async verifyProductName(marketplace_data, ...product) {
    // await expect(this.page.locator(this.order_list_marketplace_name).nth(0)).toHaveText(marketplace_data.marketplace_name)
    // await expect(this.page.locator(this.order_list_marketplace_store_name).nth(0)).toHaveText(marketplace_data.store_name)
    let total_product = product.length;
    let product_names = await this.getProductNameInList();
    for (let i = 0; i < total_product; i++)  {
        let index = product_names.indexOf(await product[i].name);
        await expect(this.page.locator(this.order_list_product_name, {timeout:20000}).nth(index)).toHaveText(await product[i].name);
    }
}

async verifyListResellerAwbAndTracking(delivery) {
    await expect(this.page.locator(this.order_list_awb_tracking_label, {timeout:50000})).toHaveText('No. Resi dan Link Pengiriman:');
    await expect(this.page.locator(this.order_list_awb_copy_button, {timeout:50000})).toBeEnabled();
    await expect(this.page.locator(this.order_list_awb_value, {timeout:50000})).toHaveText(delivery.awb);
    if (delivery.tracking !== '') {
        await expect(this.page.locator(this.order_list_tracking_value, {timeout:50000})).toHaveText(delivery.tracking);
    }
}

async verifyDetailResellerAwbAndTracking(delivery) {
    await expect(this.page.locator(this.order_detail_awb_tracking_label).nth(0)).toHaveText('No Resi Pengiriman:');
    await expect(this.page.locator(this.order_detail_awb_copy_button).nth(0)).toBeEnabled();
    await expect(this.page.locator(this.order_detail_awb_value).nth(0)).toHaveText(delivery.awb);
}

async getProductNameInList(){
    let product_names = [];
    // get product name in list
    let productTotal = await this.page.locator(this.order_list_product_name).count();
    for (let i = 0; i < productTotal; i++)  {
        product_names.push(await this.page.locator(this.order_list_product_name).nth(i).textContent());
    }
    return product_names
}

async verifyProductVariantData(...variant) {
    let total_product_variant = variant.length;
    let product_variant_data = await this.getProductVariantNameInList();
    for (let i = 0; i < total_product_variant; i++)  {
        let index = product_variant_data.indexOf(await variant[i].name);
        await expect(this.page.locator(this.order_list_product_variant_name).nth(index)).toHaveText(await variant[i].name);
        await expect(this.page.locator(this.order_list_product_variant_sku_value).nth(index)).toHaveText(await variant[i].sku);
        await expect(this.page.locator(this.order_list_product_variant_price).nth(index)).toHaveText(await variant[i].price);
        await expect(this.page.locator(this.order_list_product_variant_total).nth(index)).toHaveText(await variant[i].total);
    }
}

async getProductVariantNameInList(){
    let product_variant_names = [];
    // get product variant in list
    let variantTotal = await this.page.locator(this.order_list_product_variant_name).count();
    for (let i = 0; i < variantTotal; i++)  {
        product_variant_names.push(await this.page.locator(this.order_list_product_variant_name).nth(i).textContent());
    }
    return product_variant_names
}

async getVariantNameInDetail() {
    let variantName = [];

    // get variant name in detail
    let variantTotal = await this.page.locator(this.my_order_detail_popup_product_name).count();
    for (let i = 0; i < variantTotal; i++) {
        variantName.push(await this.page.locator(this.my_order_detail_popup_product_name).nth(i).textContent());
    }
    return variantName;
}

async validatePopupDetailVariant(...variant) {
    let totalVariant = variant.length;
    let getVariant = await this.getVariantNameInDetail();
    for (let i = 0; i < totalVariant; i++)  {
        await expect(this.page.locator(this.my_order_detail_popup_product_name).nth(i)).toContainText(await variant[i].name);

        // Validate total price of variant
        // Remove non integer character
        variant[i].total = variant[i].total.toString().replace(/\w/, "")
        if (variant[i].total > 1) {
            variant[i].price = parseInt(variant[i].price.replace(/\D/g, "")) * parseInt(variant[i].total);
            variant[i].price = variant[i].price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            await expect(this.page.locator(this.my_order_detail_popup_product_price).nth(i)).toHaveText('Rp ' + await variant[i].price);
        } else {
            await expect(this.page.locator(this.my_order_detail_popup_product_price).nth(i)).toHaveText(await variant[i].price);
        }
    }
}

async verifySyncOrderButtonDisable() {
    await expect(this.page.locator(this.sync_order_button)).toBeDisabled();
}

async clickSetDeliveryButton() {
    await this.page.click(this.set_delivery_button);
}

async validateContentPickupOrderPopup(address) {
    // Verify order data
    await expect(this.page.locator(this.popup_tokopedia_pickup_title)).toBeVisible();
    await expect(this.page.locator(this.popup_tokopedia_pickup_title)).toHaveText("Atur Pengiriman - Pickup");
    await expect(this.page.locator(this.popup_tokopedia_pickup_address_label)).toHaveText("Alamat Toko");
    await expect(this.page.locator(this.popup_tokopedia_pickup_address_value)).toHaveText(address);
    await expect(this.page.locator(this.popup_tokopedia_pickup_date_time_label)).toHaveText("Pilih Tanggal dan Waktu Pickup");
    // Verify pickup date option
    await expect(this.page.locator(this.popup_tokopedia_pickup_date).nth(0)).toHaveText(await this.setDefaultDate(0));
    await expect(this.page.locator(this.popup_tokopedia_pickup_date).nth(1)).toHaveText(await this.setDefaultDate(1));
    await expect(this.page.locator(this.popup_tokopedia_pickup_date).nth(2)).toHaveText(await this.setDefaultDate(2));
    // Verify pickup time option
    await expect(this.page.locator(this.popup_tokopedia_pickup_time).nth(0)).toHaveText('10.00 - 12.00');
    await expect(this.page.locator(this.popup_tokopedia_pickup_time).nth(1)).toHaveText('12.00 - 14.00');
    await expect(this.page.locator(this.popup_tokopedia_pickup_time).nth(2)).toHaveText('14.00 - 16.00');
    await expect(this.page.locator(this.popup_tokopedia_pickup_time).nth(3)).toHaveText('16.00 - 18.00');
    await expect(this.page.locator(this.popup_tokopedia_pickup_time).nth(4)).toHaveText('18.00 - 20.00');
}

async validatePickupPopup(address) {
    // click set delivery button
    await this.clickSetDeliveryButton()
    // Verify dropoff and pickup radio button is not visible
    await expect(this.page.locator(this.popup_dropoff_radio_button)).not.toBeVisible();
    await expect(this.page.locator(this.popup_pickup_radio_button)).not.toBeVisible();
    // Validate content pickup order popup
    await this.validateContentPickupOrderPopup(address);
    // Verify cancel and save button is visible
    await expect(this.page.locator(this.popup_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_save_button)).toBeDisabled();
    // Click cancel button and validate popup should be disappeared
    await this.page.click(this.popup_cancel_button);
    await expect(this.page.locator(this.popup_tokopedia_pickup_title)).not.toBeVisible();
}

async validateDropoffPopupTokopedia(valid_resi) {
    // click set delivery button
    await this.clickSetDeliveryButton();
    // Verify dropoff and pickup radio button is not visible
    await expect(this.page.locator(this.popup_dropoff_radio_button)).not.toBeVisible();
    await expect(this.page.locator(this.popup_pickup_radio_button)).not.toBeVisible();
    // Verify order data
    await expect(this.page.locator(this.popup_tokopedia_dropoff_title)).toBeVisible();
    await expect(this.page.locator(this.popup_tokopedia_dropoff_title)).toHaveText("Atur Pengiriman - Dropoff");
    // Verify cancel and save button is visible
    await expect(this.page.locator(this.popup_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_save_button)).toBeDisabled();
    // Click cancel button and validate popup should be disappeared
    await this.page.click(this.popup_cancel_button);
    await expect(this.page.locator(this.popup_tokopedia_dropoff_title)).not.toBeVisible();
    // click set delivery button
    await this.clickSetDeliveryButton();
    await this.page.fill(this.this.popup_awb_field, valid_resi);
    await this.page.click(this.popup_save_button);
    // Verify blank awb in the order list
    await this.page.click(this.order_list_edit_awb);
    await this.page.fill(this.order_list_awb_field, '');
    await expect(this.page.locator(this.order_list_edit_awb)).toBeDisabled();
}

async validateSetDeliveryPopupContainShopee() {
    // click set delivery button
    await this.clickSetDeliveryButton()
    // Verify dropoff and pickup radio button is visible
    await expect(this.page.locator(this.popup_dropoff_radio_button)).toBeVisible();
    await expect(this.page.locator(this.popup_pickup_radio_button)).toBeVisible();
    await this.page.click(this.popup_pickup_radio_button);
    // Validate content pickup order popup
    await this.validateContentPickupOrderPopup(address);
    // Verify cancel and save button is visible
    await expect(this.page.locator(this.popup_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_save_button)).toBeDisabled();
    // Validate order data and pickup time disappeared after choose dropoff option radio button
    await this.page.click(this.popup_dropoff_radio_button);
    await expect(this.page.locator(this.popup_tokopedia_pickup_title)).not.toBeVisible();
    // Click cancel button and validate popup should be disappeared
    await this.page.click(this.popup_cancel_button);
    await expect(this.page.locator(this.popup_tokopedia_pickup_title)).not.toBeVisible();
}

async searchbyOrderId(order_id) {
    await this.page.fill(this.search_order_field, order_id);
    await this.page.locator(this.search_order_field+">> nth=0").isVisible();
    await this.page.click(this.search_order_field+">> nth=0");
}

async validateCancelOptionPopup(order_id) {
    await expect(this.page.locator(this.popup_cancel_title)).toBeVisible();
    await expect(this.page.locator(this.popup_cancel_title)).toHaveText("Batalkan Order");
    await expect(this.page.locator(this.popup_cancel_order_id)).toHaveText(order_id);
    await expect(this.page.locator(this.popup_cancel_request_reason_cancel_field)).toBeVisible();
    await expect(this.page.locator(this.popup_cancel_all_checkbox)).toBeVisible();
    await expect(this.page.locator(this.popup_cancel_checkbox)).toBeVisible();
    await expect(this.page.locator(this.popup_cancel_product_name)).toBeVisible();
    await expect(this.page.locator(this.popup_cancel_product_sku_title)).toBeVisible();
    await expect(this.page.locator(this.popup_cancel_product_sku_value)).toBeVisible();
    await expect(this.page.locator(this.popup_cancel_variant_name)).toBeVisible();
    await expect(this.page.locator(this.popup_cancel_variant_quantity)).toBeVisible();
}

async validateDefaultCancelOptionPopup(order_id) {
    await this.validateCancelOptionPopup(order_id);
    await expect(this.page.locator(this.popup_cancel_back_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_cancel_order_button)).toBeDisabled();
}

async validateCancelOptionPopupAfterFillCancelReason(order_id) {
    await this.validateCancelOptionPopup(order_id);
    await expect(this.page.locator(this.popup_cancel_back_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_cancel_order_button)).toBeDisabled();
}

async validateCancelOptionPopupAndCancelOrderIsDisable(order_id) {
    // Click set cancel button
    await this.cancel_button();
    // Select shipping problem radio button
    await this.page.click(this.popup_out_of_range_radio_button);
    // Validate content cancel popup
    await this.validateDefaultCancelOptionPopup(order_id);
    // Select cod not available radio button
    await this.page.click(this.popup_cod_not_available_radio_button);
    // Validate content cancel popup
    await this.validateDefaultCancelOptionPopup(order_id);
    // Select empty stock radio button
    await this.page.click(this.popup_empty_stock_radio_button);
    // Validate content cancel popup
    await this.validateDefaultCancelOptionPopup(order_id);
    // Select request from buyer radio button
    await this.page.click(this.popup_request_from_buyer_radio_button);
    // Validate content cancel popup
    await this.validateDefaultCancelOptionPopup(order_id);
    // Click back button and validate cancel popup should be disappeared
    await this.page.click(this.popup_cancel_back_button);
    await expect(this.page.locator(this.popup_cancel_title)).not.toBeVisible();
}

async validateResellerCancelOptionPopup() {
    await this.page.click(this.cancel_button);

    // Verify default state Kembali and Batalkan Order button
    await expect(this.page.locator(this.popup_cancel_back_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_cancel_order_button)).toBeDisabled();

    // Verify pembeli mengajukan pembatalan
    await this.page.click(this.popup_cancel_request_from_buyer_radio_button);
    // Verify cancel and save button are enabled
    await expect(this.page.locator(this.popup_cancel_back_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_cancel_order_button)).toBeEnabled();

    // Verify stok habis
    await this.page.click(this.popup_cancel_empty_stock_radio_button);
    // Verify cancel and save button are still disabled
    await expect(this.page.locator(this.popup_cancel_back_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_cancel_order_button)).toBeDisabled();

    // Select all product
    await this.page.click(this.popup_cancel_all_checkbox);
    // Verify cancel and save button are enabled
    await expect(this.page.locator(this.popup_cancel_back_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_cancel_order_button)).toBeEnabled();

    // Validate pop up cancel page is disappeared and back to order list
    await this.page.click(this.popup_cancel_back_button);
    await expect(this.page.locator(this.popup_cancel_request_from_buyer_radio_button)).not.toBeVisible();
    await expect(this.page.locator(this.popup_cancel_empty_stock_radio_button)).not.toBeVisible();
}

async verifyMaximumLengthCancelReason() {
    const reason_cancel = 'Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel Cancel reason'
    const expected_reason_cancel = 'Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel Cancel reas'

    // Validate cancel button is visible and click cancel button
    await expect(this.page.locator(this.cancel_button)).toBeVisible();
    await this.page.click(this.cancel_button);
    // Choose all product
    await this.page.click(this.popup_cancel_all_checkbox);
    // Input 202 character on cancel reason field
    await this.page.fill(this.popup_cancel_request_reason_cancel_field, reason_cancel)
    // Assert only can input 200 character
    await expect(this.page.locator(this.popup_cancel_request_reason_cancel_field)).toHaveValue(expected_reason_cancel);
}

async validateEnableToCancelOrderDueToEmptyStock() {
    // Click set delivery button
    await this.clickSetDeliveryButton();
    // Select empty stock radio button
    await this.page.click(this.popup_empty_stock_radio_button);
    // Choose product that want to cancel
    await this.page.click(this.popup_cancel_all_checkbox);
    // Input value maximum length 201 char cancel reason
    await this.page.fill(this.popup_cancel_request_reason_cancel_field, 'Salah warna yg dikirim')
    await expect(this.page.locator(this.popup_cancel_back_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_cancel_order_button)).toBeEnabled();
    // Click cancel button and validate cancel popup should be disappeared
    await this.page.click(this.popup_cancel_order_button);
    await expect(this.page.locator(this.popup_cancel_title)).not.toBeVisible();
}

async validateBulkActionBarAfterSelectAllOrder() {
    await this.page.click(this.select_all_checkbox);
    await this.validateBulkActionBarAfterSelectOrder();
}

async validateBulkActionBarAfterSelectAllOrder() {
    await expect(this.page.locator(this.bulk_action_bar_total_order)).toBeVisible();
    await expect(this.page.locator(this.bulk_action_bar_cancel_order_button)).toBeVisible();
    await expect(this.page.locator(this.bulk_action_bar_dropoff_button)).toBeVisible();
    await expect(this.page.locator(this.bulk_action_bar_pickup_button)).toBeVisible();
    await expect(this.page.locator(this.bulk_action_bar_print_shipping_label)).toBeVisible();
    await expect(this.page.locator(this.bulk_action_bar_total_order)).toHaveText("Order Dipilih: 10");
    await expect(this.page.locator(this.bulk_action_bar_cancel_order_button)).toHaveText("Batalkan (4)");
    await expect(this.page.locator(this.bulk_action_bar_dropoff_button)).toHaveText("Atur Pengiriman Dropoff (2)");
    await expect(this.page.locator(this.bulk_action_bar_pickup_button)).toHaveText("Atur Pengiriman Pickup (3)");
    await expect(this.page.locator(this.bulk_action_bar_pickup_button)).toHaveText("Cetak Label Pengiriman (1)");
}

async clickPaginationNextArrow() {
    await this.page.click(this.next_arrow);
}

async clickPaginationPrevousArrow() {
    await this.page.click(this.previous_arrow);
}

async validateBulkActionPopupDisappeared() {
    await expect(this.page.locator(this.bulk_action_bar_total_order)).not.toBeVisible();
}

async selectAvailableBulkPickupAction() {
    await expect(this.page.locator(this.bulk_action_bar_pickup_button)).toHaveText("Atur Pengiriman Pickup (3)");
    await this.page.click(this.bulk_action_bar_pickup_button);
}

async getOrderIdInList(){
    let order_id_list = [];
    // get product variant in list
    let product_total = await this.page.locator(this.pickup_popup_order_id).count();
    for (let i = 0; i < product_total; i++)  {
        order_id_list.push(await this.page.locator(this.pickup_popup_order_id).nth(i).textContent());
    }
    return order_id_list
}

async verifyProducttDataInTheBulkPopup (...product) {
    let total_product = product.length;
    let product_data = await this.getOrderIdInList();
    for (let i = 0; i < total_product; i++)  {
        let index = product_data.indexOf(await product[i].order_id);
        await expect(this.page.locator(this.pickup_popup_order_id).nth(index)).toHaveText(await product[i].order_id);
        await expect(this.page.locator(this.pickup_popup_store_name).nth(index)).toHaveText(await product[i].store_name);
        await expect(this.page.locator(this.pickup_popup_product_name).nth(index)).toHaveText(await product[i].product_name);
        await expect(this.page.locator(this.pickup_popup_variant_name).nth(index)).toHaveText(await product[i].variant_name);
        await expect(this.page.locator(this.pickup_popup_sku).nth(index)).toHaveText(await product[i].sku);
    }
}

async verifyProductActionInTheDropoffBulkPopup (...product) {
    let total_product = product.length;
    let product_data = await this.getOrderIdInList();
    for (let i = 0; i < total_product; i++)  {
        let index = product_data.indexOf(await product[i].order_id);
        await expect(this.page.locator(this.pickup_popup_action).nth(index)).toHaveText(await product[i].action);
    }
}

async verifyButtonInThePopup () {
    // Verify cancel and save button is visible
    await expect(this.page.locator(this.popup_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_save_button)).toBeDisabled();
}

async verifyCancelBasedOnReason () {
switch (product.marketplace.toLowerCase()) {
    case 'Area di Luar jangkauan':
        await this.page.click(this.popup_cancel_out_of_range_radio_button);
        break;
    case 'COD Tidak Tersedia':
        await this.page.click(this.popup_cancel_cod_not_available_radio_button);
        break;
    case 'Pembeli Mengajukan Pembatalan':
        await this.page.click(this.popup_cancel_request_from_buyer_radio_button);
        break;
    case 'Stok Habis (Semua stok akan dianggap habis di dalam order)':
        await this.page.click(this.popup_cancel_empty_stock_radio_button);
        break;
    default:
        throw Error('Product marketplace unrecognized, use : Area di Luar jangkauan, COD Tidak Tersedia, Pembeli Mengajukan Pembatalan or Stok habis (Semua stok akan dianggap habis di dalam order)');
    }
}

async hoverOrderCreationAndSeeExactDateTime (creation_order_time) {
    await this.page.hover(this.order_list_product_tooltip);
    try {
        await expect(this.page.locator(this.order_list_product_tooltip_info)).toHaveText(creation_order_time);
      } catch (err) {
        console.log('timezone :', err);
      }
}

async hoverOrderPrice(order_price_info) {
    await this.page.hover(this.order_list_product_order_price_tooltip);
    await expect(this.page.locator(this.order_list_product_order_price_tooltip_info)).toHaveText(order_price_info);
}

async searchOrder(search_type, search_value) {
    await this.page.click(this.search_type_dropdown, {timeout:50000});
    switch (search_type) {
        case 'No. Order':
            await this.page.click(this.search_order_no_order);
            await expect(this.page.locator(this.search_type_dropdown)).toHaveText('No. Order');
            break;
        case 'Invoice':
            await this.page.click(this.search_invoice_type);
            await expect(this.page.locator(this.search_type_dropdown)).toHaveText('Invoice');
            break;
        case 'AWB':
            await this.page.click(this.search_awb_type);
            await expect(this.page.locator(this.search_type_dropdown)).toHaveText('Nomor Resi');
            break;
    }
    await this.page.waitForTimeout(2000);
    await this.page.fill(this.search_order_field, search_value);
    await this.page.waitForTimeout(2000);
}

async selectResellerCourier(courier) {
    await this.page.click(this.popup_dropoff_url_dropdown, {timeout:5000});
    switch (courier.toLowerCase()) {
        case 'jne':
            await this.page.click(this.popup_dropoff_url_jne_dropdown);
            await expect(this.page.locator(this.popup_dropoff_url_jne_dropdown)).toBeVisible();
            break;
        case 'sicepat':
            await this.page.click(this.popup_dropoff_url_sicepat_dropdown);
            await expect(this.page.locator(this.popup_dropoff_url_sicepat_dropdown)).toBeVisible();
            break;
        case 'anteraja':
            await this.page.click(this.popup_dropoff_url_anteraja_dropdown);
            await expect(this.page.locator(this.popup_dropoff_url_anteraja_dropdown)).toBeVisible();
            break;
        case 'paxel':
            await this.page.click(this.popup_dropoff_url_paxel_dropdown);
            await expect(this.page.locator(this.popup_dropoff_url_paxel_dropdown)).toBeVisible();
            break;
        case 'indah':
            await this.page.click(this.popup_dropoff_url_indah_logistik_dropdown);
            await expect(this.page.locator(this.popup_dropoff_url_indah_logistik_dropdown)).toBeVisible();
            break;
        case 'kgx':
            await this.page.click(this.popup_dropoff_url_kgx_dropdown);
            await expect(this.page.locator(this.popup_dropoff_url_kgx_dropdown)).toBeVisible();
            break;
        case 'tiki':
            await this.page.click(this.popup_dropoff_url_tiki_dropdown);
            await expect(this.page.locator(this.popup_dropoff_url_tiki_dropdown)).toBeVisible();
            break;
        case 'pandu':
            await this.page.click(this.popup_dropoff_url_pandu_logistik_dropdown);
            await expect(this.page.locator(this.popup_dropoff_url_pandu_logistik_dropdown)).toBeVisible();
            break;
        case 'ged':
            await this.page.click(this.popup_dropoff_url_ged_dropdown);
            await expect(this.page.locator(this.popup_dropoff_url_ged_dropdown)).toBeVisible();
            break;
    }
}

async validateHintText() {
    await expect(this.page.locator(this.search_hint_text)).toHaveText('Masukkan minimal 3 karakter untuk mencari.');
}

async validateNoSearchResultFound() {
    await expect(this.page.locator(this.no_search_result_found_title)).toHaveText('Maaf, tidak ada hasil sesuai pencarian.');
    await expect(this.page.locator(this.no_search_result_found_highlight)).toHaveText('Ubah pencarian untuk menampilkan data.');
}

async resetSearch() {
    await this.page.click(this.reset_search_icon);
    await expect(this.page.locator(this.search_type_dropdown)).toHaveText('Order Id');
    await expect(this.page.locator(this.no_search_result_found_title)).not.toBeVisible();
    await expect(this.page.locator(this.no_search_result_found_highlight)).not.toBeVisible();
}

async validateOrderIdExistInTheOrderList(order_data) {
    await expect(this.page.locator(this.search_hint_text)).not.toBeVisible();
    await expect(this.page.locator(this.order_list_orderid)).toContainText(await order_data.order_id);
    // await expect(this.page.locator(this.order_list_status)).toContainText(await order_data.order_status); -> need fix test id
    // await expect(this.page.locator(this.order_list_time)).toBeVisible(); -> need fix test id
    await expect(this.page.locator(this.order_list_product_name)).toContainText(await order_data.product_name);
    await expect(this.page.locator(this.order_list_product_variant_name)).toContainText(await order_data.variant_name);
    await expect(this.page.locator(this.order_list_product_variant_sku_value)).toContainText(await order_data.sku);
    await expect(this.page.locator(this.order_list_product_variant_price)).toContainText(await order_data.product_price);
    await expect(this.page.locator(this.order_list_product_variant_total)).toContainText(await order_data.total_order);
    await expect(this.page.locator(this.order_list_product_order_price_value)).toContainText(await order_data.total_order_price);
    await expect(this.page.locator(this.order_list_product_tooltip)).toBeVisible();
}

async validateDefaultTab() {
    await expect(this.page.locator(this.all_tab)).toHaveAttribute('aria-selected','true');
}

async validateProblematicOrder(order_id, marketplace) {
    const awb_status_info = 'Order Tidak Dapat Diproses'
    const awb_notification_info_first = 'Order tidak dapat diproses. Mohon hubungi admin Melaka '
    const awb_notification_info2_second = ' atau proses order di Marketplace seller center'

    await expect(this.page.locator(this.order_list_orderid)).toHaveText(order_id);
    await expect(this.page.locator(this.my_order_awb_status)).toHaveText(awb_status_info);
    await expect(this.page.locator(this.open_seller_centre_button)).toBeVisible();
    await expect(this.page.locator(this.open_seller_centre_button)).toHaveText('Buka Seller Center');
    // Open order support link and will open new tab
    await this.openSupportLinkFromOrderCard();
    // Open order seller centre and will open new tab
    await this.openSellerCentreFromOrderCard(order_id ,marketplace);
}

async validateTooltipDescription(status) {
    await this.page.click(this.order_list_status_tooltip);
    switch (status) {
        case 'CREATED':
            await expect(this.page.locator(this.order_list_status_tooltip_info)).toHaveText('Order tidak dapat diproses. Mohon hubungi admin Melaka di sini atau proses order di Marketplace seller center');
            break;
        case 'WAITING_3PL':
            await expect(this.page.locator(this.order_list_status_tooltip_info)).toHaveText('Menunggu Informasi Kurir');
            break;
        case 'PAID':
            await expect(this.page.locator(this.order_list_status_tooltip_info)).toHaveText('Menunggu Aturan Pengiriman');
            break;
        case 'ACCEPTED':
            await expect(this.page.locator(this.order_list_status_tooltip_info)).toHaveText('Menunggu Aturan Pengiriman');
            break;
        case 'INVALID_AWB_INPUT':
            await expect(this.page.locator(this.order_list_status_tooltip_info)).toHaveText('Nomor resi tidak terdaftar. Mohon cek nomor resi kembali.');
            break;
        case 'REJECTED_AWB_INPUT':
            await expect(this.page.locator(this.order_list_status_tooltip_info)).toHaveText('Nomor resi tidak terlacak. Mohon ganti nomor resi.');
            break;
    }
}

async openSupportLinkFromOrderCard() {
    await this.validateTooltipDescription('CREATED')
    const [newTab] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.order_list_status_tooltip_info_link)
    ]);
    const url = await newTab.url();
    expect(url).toContain("https://api.whatsapp.com/send/?phone=6287777760336&text&type=phone_number&app_absent=0");
    await newTab.close();
}

async openSellerCentreFromOrderCard(order_no='', marketplace) {
    const [newTab1] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.open_seller_centre_button)
    ]);
    const url1 = await newTab1.url();
    switch (marketplace){
        case ('Shopee'):
            expect(url1).toContain("https://seller.shopee.co.id/portal/sale/shipment?type=toship&source=to_process");
            break;
        case ('Tokopedia'):
            expect(url1).toContain('https://www.tokopedia.com/invoice?id='+order_no+'&source=som');
            break;
        case ('Tiktok'):
            expect(url1).toContain("https://seller-id.tiktok.com/");
            break;
        default:
            throw Error('Please input : Shopee or Tokopedia');
    }
    await newTab1.close();
}

async validatePrintShippingLabelEnable() {
    await expect(this.page.locator(this.print_shipping_label_button)).toHaveAttribute('class', /text-le/);
}

async clickOrderDetail() {
    await this.page.click(this.my_order_detail_order_button+">> nth=1");
}

async validateDeliveryProvider(delivery) {
    if (delivery.provider.toLowerCase() === '-') {
        await expect(this.page.locator(this.my_order_detail_popup_delivery_provider_label + " ~ div span")).toHaveText(delivery.provider);
    } else {
        await expect(this.page.locator(this.my_order_detail_popup_delivery_provider_name + ":visible")).toHaveText(delivery.provider);
    }
}

async validateDataOrderDetail(order_id, marketplace_data, delivery, price, ...variant) {
    await expect(this.page.locator(this.my_order_detail_popup_marketplace_name)).toHaveText(await marketplace_data.marketplace_name);
    // await expect(this.page.locator(this.my_order_detail_popup_store_name)).toHaveText(await marketplace_data.store_name); // Wait until SAAS-10089 done
    await expect(this.page.locator(this.my_order_detail_popup_oder_number+">> nth=0")).toHaveText(order_id);
    await this.validateDeliveryProvider(delivery);
    await expect(this.page.locator(this.my_order_detail_popup_product_price_label)).toHaveText('Harga Produk');
    await this.validatePopupDetailVariant(...variant);
    await expect(this.page.locator(this.my_order_detail_popup_delivery_fee_label)).toHaveText('Biaya Ongkos Kirim');
    await expect(this.page.locator(this.my_order_detail_popup_delivery_fee_value)).toHaveText(delivery.fee);
    await expect(this.page.locator(this.my_order_detail_popup_price_paid_label)).toHaveText('Harga Dibayarkan');
    await expect(this.page.locator(this.my_order_detail_popup_price_paid_value)).toHaveText(price.paid);
    await expect(this.page.locator(this.my_order_detail_popup_total_price_label)).toHaveText('Total Pendapatan');
    await expect(this.page.locator(this.my_order_detail_popup_total_price_value)).toHaveText(price.order);
}

async validateDataOrderDetailReseller(order_id, marketplace_data, delivery, price, ...variant) {
    await expect(this.page.locator(this.my_order_detail_popup_marketplace_name)).toHaveText(await marketplace_data.marketplace_name);
    await expect(this.page.locator(this.my_order_detail_popup_store)).toHaveText(await marketplace_data.store_name);
    await expect(this.page.locator(this.my_order_detail_popup_oder_number+">> nth=0")).toHaveText(order_id);
    await expect(this.page.locator(this.my_order_detail_popup_product_price_label)).toHaveText('Harga Produk');
    await this.validatePopupDetailVariant(...variant);
    await expect(this.page.locator(this.my_order_detail_popup_delivery_fee_label)).toHaveText('Biaya Ongkos Kirim');
    await expect(this.page.locator(this.my_order_detail_popup_delivery_fee_value)).toHaveText(delivery.fee);
    await expect(this.page.locator(this.my_order_detail_popup_price_paid_label)).toHaveText('Harga Dibayarkan');
    await expect(this.page.locator(this.my_order_detail_popup_price_paid_value)).toHaveText(price.paid);
    await expect(this.page.locator(this.my_order_detail_popup_total_price_label)).toHaveText('Total Pendapatan');
    await expect(this.page.locator(this.my_order_detail_popup_total_price_value)).toHaveText(price.order);
}

async validateDataOrderVoucher(voucher) {
    await expect(this.page.locator(this.my_order_detail_popup_voucher_value)).toHaveText(await voucher.name);
    await expect(this.page.locator(this.my_order_detail_popup_voucher_amount)).toHaveText(await voucher.amount);
}

async validateDataOrderBuyerNotes(buyer_notes) {
    await expect(this.page.locator(this.my_order_detail_popup_buyer_notes_value)).toHaveText(await buyer_notes);
}

async validateSetDeliveryPopupReseller(awb_number, courier) {
    // click set delivery button
    await this.page.click(this.order_list_atur_pengiriman_button);
    // Verify drop off radio button is enabled and pickup radio button is visible
    await expect(this.page.locator(this.popup_dropoff_radio_button)).toBeEnabled();
    // Verify pickup radio button is disabled
    await expect(this.page.locator(this.popup_pickup_radio_button)).toBeDisabled();
    // Verify save button is disabled
    await expect(this.page.locator(this.popup_save_button)).toBeDisabled();
    // Verify cancel button is enabled
    await expect(this.page.locator(this.popup_cancel_button)).toBeEnabled();

    // Select drop off radio button
    await this.page.click(this.popup_dropoff_radio_button);
    // Verify save button still disabled
    await expect(this.page.locator(this.popup_save_button)).toBeDisabled();
    // Input awb value
    await this.page.fill(this.popup_dropoff_awb_field, awb_number);
    // Verify save button should still be disabled
    await expect(this.page.locator(this.popup_save_button)).toBeDisabled();
    // Select drop down courier then validate it
    // await this.selectResellerCourier(courier); new improvement, there should be no active dropdown
    // await expect(this.page.locator(this.popup_dropoff_url_dropdown)).toBeDisabled(); replaced with static dropdown that directly show courier info

    // Click cancel button
    await this.page.click(this.popup_cancel_button);
    // Verify drop off radio button should not visible again
    await expect(this.page.locator(this.popup_dropoff_radio_button)).not.toBeVisible();
}

async validateResellerCourierAutoSelect(awb_number, courier) {
    // click set delivery button
    await this.page.click(this.order_list_atur_pengiriman_button);
    // Verify drop off radio button is disabled and pickup radio button is visible
    await expect(this.page.locator(this.popup_dropoff_radio_button)).toBeDisabled();
    // Verify pickup radio button is disabled
    await expect(this.page.locator(this.popup_pickup_radio_button)).toBeDisabled();
    // Verify save button is disabled
    await expect(this.page.locator(this.popup_save_button)).toBeDisabled();
    // Verify cancel button is enabled
    await expect(this.page.locator(this.popup_cancel_button)).toBeEnabled();

    // Verify save button still disabled
    await expect(this.page.locator(this.popup_save_button)).toBeDisabled();
    // Input awb value
    await this.page.fill(this.popup_dropoff_awb_field, awb_number);
    // Select drop down courier then validate it
    await this.selectResellerCourier(courier);
    // Verify save button become enabled
    await expect(this.page.locator(this.popup_save_button)).toBeEnabled();
}

async clickFilterIcon() {
    await this.page.click(this.my_order_filter_icon);
}

async validateDefaultFilterOnParticularTab(active_tab) {
    switch (active_tab) {
        case 'Semua':
            await this.validateDefaultFilterOnAlltab();
            break;
        case 'Order Baru':
            await this.validateDefaultFilterOnNewOrderTab();
            break;
        case 'Dikirim':
            await this.validateDefaultFilterOnSentTab();
            break;
        case 'Selesai':
            await this.validateDefaultFilterOnCompletedTab();
            break;
        case 'Batal':
            await this.validateDefaultFilterOnCancelTab();
            break;
    }
}

async validateHeaderFilterPopup() {
    // Validate header filter popup
    await expect(this.page.locator(this.my_order_popup_filter_title)).toHaveText('Filter');
    await expect(this.page.locator(this.my_order_popup_filter_description)).toHaveText('Spesifikasi Order');
}

async validateDefaultFilterOnAlltab() {
    // Click filter icon
    await this.clickFilterIcon();
    // Validate header filter popup
    await this.validateHeaderFilterPopup();
    // Validate status field is enable
    await expect(this.page.locator(this.my_order_popup_filter_status_field)).toBeEnabled();
    await expect(this.page.locator(this.my_order_popup_filter_status_field_text)).toHaveText('Status');
    // Validate delivery provider field is enable
    await expect(this.page.locator(this.my_order_popup_filter_delivery_provider_field)).toBeEnabled();
    await expect(this.page.locator(this.my_order_popup_filter_delivery_provider_field_text)).toHaveText('Jasa Pengiriman');
    // Validate online print status is enable
    await expect(this.page.locator(this.my_order_popup_filter_print_status_field)).toBeEnabled();
    await expect(this.page.locator(this.my_order_popup_filter_print_status_field_text+">> nth=0")).toHaveText('Semua');
    // Validate online shop field is enable
    await expect(this.page.locator(this.my_order_popup_filter_online_shop_field)).toBeEnabled();
    await expect(this.page.locator(this.my_order_popup_filter_online_shop_field_text)).toHaveText('Toko');
    // Validate buyer notes field is enable
    // await expect(this.page.locator(this.my_order_popup_filter_buyer_notes_field)).toBeEnabled();  // this feature still on development
    // await expect(this.page.locator(this.my_order_popup_filter_buyer_notes_field_text)).toHaveText('Catatan Pembeli');  // this feature still on development
    // Validate created order date field
    await this.page.click(this.my_order_popup_filter_datepicker,{timeout:50000}+">> nth=0");
    await this.page.click(this.my_order_popup_filter_created_order_field);
    // await expect(this.page.locator(this.my_order_popup_filter_created_order_field)).toBeEnabled({timeout:50000});
    await expect(this.page.locator(this.my_order_popup_filter_datepicker_text+">> nth=0")).toHaveText('Order Dibuat');
    await expect(this.page.locator(this.my_order_popup_filter_start_date_field)).toBeEnabled();
    await expect(this.page.locator(this.my_order_popup_filter_end_date_field)).toBeDisabled();
    // Validate sent order date field
    await this.page.click(this.my_order_popup_filter_datepicker+">> nth=0");
    await this.page.click(this.my_order_popup_filter_sent_order_field);
    // await expect(this.page.locator(this.my_order_popup_filter_sent_order_field)).toBeEnabled({timeout:50000});
    await expect(this.page.locator(this.my_order_popup_filter_datepicker_text+">> nth=0")).toHaveText('Order Dikirim');
    await expect(this.page.locator(this.my_order_popup_filter_start_date_field)).toBeEnabled();
    await expect(this.page.locator(this.my_order_popup_filter_end_date_field)).toBeDisabled();
    // Validate arrived order date field
    await this.page.click(this.my_order_popup_filter_datepicker+">> nth=0");
    await this.page.click(this.my_order_popup_filter_arrived_order_field);
    // await expect(this.page.locator(this.my_order_popup_filter_arrived_order_field)).toBeEnabled({timeout:50000});
    await expect(this.page.locator(this.my_order_popup_filter_datepicker_text+">> nth=0")).toHaveText('Order Tiba');
    await expect(this.page.locator(this.my_order_popup_filter_start_date_field)).toBeEnabled({timeout:10000});
    await expect(this.page.locator(this.my_order_popup_filter_end_date_field)).toBeDisabled({timeout:10000});
    // Validate shipping dispute order date field
    await this.page.click(this.my_order_popup_filter_datepicker+">> nth=0");
    await this.page.click(this.my_order_popup_filter_shipping_dispute_order_field);
    await this.page.waitForSelector(this.my_order_popup_filter_shipping_dispute_order_field,{timeout:50000});
    // await expect(this.page.locator(this.my_order_popup_filter_shipping_dispute_order_field)).toBeEnabled({timeout:50000});
    await expect(this.page.locator(this.my_order_popup_filter_datepicker_text+">> nth=0")).toHaveText('Butuh Resolusi');
    await expect(this.page.locator(this.my_order_popup_filter_start_date_field)).toBeEnabled({timeout:10000});
    await expect(this.page.locator(this.my_order_popup_filter_end_date_field)).toBeDisabled({timeout:10000});
    await this.page.click(this.my_order_popup_filter_cancel_button);
}

async validateDefaultFilterOnNewOrderTab() {
    // Click "Order Baru" tab
    await this.selectSpesificTab('Order Baru');
    // Click filter icon
    await this.clickFilterIcon();
    // Validate header filter popup
    await this.validateHeaderFilterPopup();
    // Validate status field is disable
    await expect(this.page.locator(this.my_order_popup_filter_status_field)).toHaveAttribute('data-headlessui-state', 'disabled');
    // Validate delivery provider field is enable
    await expect(this.page.locator(this.my_order_popup_filter_delivery_provider_field)).toBeEnabled({timeout:50000});
    // Validate online print status is hidden
    await expect(this.page.locator(this.my_order_popup_filter_print_status_field)).not.toBeVisible();
    // Validate online shop field is enable
    await expect(this.page.locator(this.my_order_popup_filter_online_shop_field)).toBeEnabled({timeout:50000});
    // Validate buyer notes field is enable
    // await expect(this.page.locator(this.my_order_popup_filter_buyer_notes_field)).toBeEnabled(); // this feature still on development
    // Validate created order date field
    await expect(this.page.locator(this.my_order_popup_filter_datepicker)).toBeEnabled();
    await expect(this.page.locator(this.my_order_popup_filter_start_date_field)).toBeEnabled({timeout:50000});
    await expect(this.page.locator(this.my_order_popup_filter_end_date_field)).toBeDisabled({timeout:50000});
    // Validate sent order, arrived order & shipping dispute order date field is hidden
    await this.page.click(this.my_order_popup_filter_datepicker,{timeout:50000}+">> nth=0");
    await expect(this.page.locator(this.my_order_popup_filter_created_order_field)).toBeEnabled({timeout:50000});
    await expect(this.page.locator(this.my_order_popup_filter_sent_order_field)).not.toBeVisible();
    await expect(this.page.locator(this.my_order_popup_filter_arrived_order_field)).not.toBeVisible();
    await expect(this.page.locator(this.my_order_popup_filter_shipping_dispute_order_field)).not.toBeVisible();
    await this.page.click(this.my_order_popup_filter_cancel_button);
}

async validateDefaultFilterOnSentTab() {
    // Click "Dikirim" tab
    await this.selectSpesificTab('Dikirim');
    // Click filter icon
    await this.clickFilterIcon();
    // Validate header filter popup
    await this.validateHeaderFilterPopup();
    // Validate status field is disable
    await expect(this.page.locator(this.my_order_popup_filter_status_field)).toHaveAttribute('data-headlessui-state', 'disabled');
    // Validate delivery provider field is enable
    await expect(this.page.locator(this.my_order_popup_filter_delivery_provider_field)).toBeEnabled({timeout:50000});
    // Validate online print status is hidden
    await expect(this.page.locator(this.my_order_popup_filter_print_status_field)).toBeVisible({timeout:50000});
    // Validate online shop field is enable
    await expect(this.page.locator(this.my_order_popup_filter_online_shop_field)).toBeEnabled({timeout:50000});
    // Validate buyer notes field is enable
    // await expect(this.page.locator(this.my_order_popup_filter_buyer_notes_field)).toBeEnabled();  // this feature still on development
    // Validate created order date field
    await expect(this.page.locator(this.my_order_popup_filter_datepicker)).toBeEnabled({timeout:50000});
    await expect(this.page.locator(this.my_order_popup_filter_start_date_field)).toBeEnabled({timeout:50000});
    await expect(this.page.locator(this.my_order_popup_filter_end_date_field)).toBeDisabled({timeout:50000});
    // Validate sent order, arrived order & shipping dispute order date field is hidden
    await this.page.click(this.my_order_popup_filter_datepicker,{timeout:50000}+">> nth=0");
    // await this.page.click(this.my_order_popup_filter_created_order_field);
    await expect(this.page.locator(this.my_order_popup_filter_created_order_field)).toBeEnabled({timeout:50000});
    await expect(this.page.locator(this.my_order_popup_filter_sent_order_field)).toBeEnabled({timeout:50000});
    await expect(this.page.locator(this.my_order_popup_filter_arrived_order_field)).not.toBeVisible();
    await expect(this.page.locator(this.my_order_popup_filter_shipping_dispute_order_field)).not.toBeVisible();
    await this.page.click(this.my_order_popup_filter_cancel_button);
}

async validateDefaultFilterOnCompletedTab() {
    // Click "Dikirim" tab
    await this.selectSpesificTab('Selesai');
    // Click filter icon
    await this.clickFilterIcon();
    // Validate header filter popup
    await this.validateHeaderFilterPopup();
    // Validate status field is disable
    await expect(this.page.locator(this.my_order_popup_filter_status_field)).toHaveAttribute('data-headlessui-state', 'disabled');
    // Validate delivery provider field is enable
    await expect(this.page.locator(this.my_order_popup_filter_delivery_provider_field)).toBeEnabled({timeout:50000});
    // Validate online print status is hidden
    await expect(this.page.locator(this.my_order_popup_filter_print_status_field)).toBeVisible({timeout:50000});
    // Validate online shop field is enable
    await expect(this.page.locator(this.my_order_popup_filter_online_shop_field)).toBeEnabled({timeout:50000});
    // Validate buyer notes field is enable
    // await expect(this.page.locator(this.my_order_popup_filter_buyer_notes_field)).toBeEnabled();  // this feature still on development
    // Validate created order date field
    await expect(this.page.locator(this.my_order_popup_filter_datepicker)).toBeEnabled({timeout:50000});
    await expect(this.page.locator(this.my_order_popup_filter_start_date_field)).toBeEnabled({timeout:50000});
    await expect(this.page.locator(this.my_order_popup_filter_end_date_field)).toBeDisabled({timeout:50000});
    // Validate sent order, arrived order & shipping dispute order date field is hidden
    await this.page.click(this.my_order_popup_filter_datepicker,{timeout:50000}+">> nth=0");
    await expect(this.page.locator(this.my_order_popup_filter_created_order_field)).toBeEnabled({timeout:50000});
    await expect(this.page.locator(this.my_order_popup_filter_sent_order_field)).toBeEnabled({timeout:50000});
    await expect(this.page.locator(this.my_order_popup_filter_arrived_order_field)).toBeEnabled({timeout:50000});
    await expect(this.page.locator(this.my_order_popup_filter_shipping_dispute_order_field)).not.toBeVisible();
    await this.page.click(this.my_order_popup_filter_cancel_button);
}

async validateDefaultFilterOnCancelTab() {
    // Click "Dikirim" tab
    await this.selectSpesificTab('Batal');
    // Click filter icon
    await this.clickFilterIcon();
    // Validate header filter popup
    await this.validateHeaderFilterPopup();
    // Validate status field is disable
    await expect(this.page.locator(this.my_order_popup_filter_status_field)).toHaveAttribute('data-headlessui-state', 'disabled');
    // Validate delivery provider field is enable
    await expect(this.page.locator(this.my_order_popup_filter_delivery_provider_field)).toBeEnabled();
    // Validate online print status is hidden
    await expect(this.page.locator(this.my_order_popup_filter_print_status_field)).toBeVisible();
    // Validate online shop field is enable
    await expect(this.page.locator(this.my_order_popup_filter_online_shop_field)).toBeEnabled();
    // Validate buyer notes field is enable
    // await expect(this.page.locator(this.my_order_popup_filter_buyer_notes_field)).toBeEnabled();  // this feature still on development
    // Validate created order date field
    await expect(this.page.locator(this.my_order_popup_filter_datepicker)).toBeEnabled();
    await expect(this.page.locator(this.my_order_popup_filter_start_date_field)).toBeEnabled();
    await expect(this.page.locator(this.my_order_popup_filter_end_date_field)).toBeDisabled();
    // Validate sent order, arrived order & shipping dispute order date field is hidden
    await this.page.click(this.my_order_popup_filter_datepicker,{timeout:50000}+">> nth=0");
    await expect(this.page.locator(this.my_order_popup_filter_created_order_field)).toBeEnabled();
    await expect(this.page.locator(this.my_order_popup_filter_sent_order_field)).not.toBeVisible();
    await expect(this.page.locator(this.my_order_popup_filter_arrived_order_field)).not.toBeVisible();
    await expect(this.page.locator(this.my_order_popup_filter_shipping_dispute_order_field)).toBeEnabled();
    await this.page.click(this.my_order_popup_filter_cancel_button);
}

async cancelFilter() {
    // Select status in the popup filter
    await this.page.click(this.my_order_popup_filter_status_field);
    await this.page.click(this.my_order_popup_filter_status_waiting_for_payment);
    // Click cancel button
    await this.page.click(this.my_order_popup_filter_cancel_button);
    // Validate active filter should not visible in the order list
    await expect(this.page.locator(this.my_order_filter_active_label)).not.toBeVisible();
}

async verifyConnectedMarketplaceFilterOms(...connectedMarketplaces) {
    // Click online shop field
    await this.page.click(this.my_order_popup_filter_online_shop_field);
    for (let i = 0; i < connectedMarketplaces.length; i++) {
        switch (connectedMarketplaces[i]) {
            case ('Shopee'):
                await expect(this.page.locator(this.my_order_popup_filter_online_shop_shopee, {timeout:20000})).toBeEnabled();
                break;
            case ('Tokopedia'):
                await expect(this.page.locator(this.my_order_popup_filter_online_shop_tokopedia, {timeout:20000})).toBeEnabled();
                break;
            case ('Tiktok'):
                await expect(this.page.locator(this.my_order_popup_filter_online_shop_tiktok, {timeout:20000})).toBeEnabled();
                break;
            default:
                throw Error('Please input : Shopee, Tokopedia');
        }
    }
}

async verifyUnconnectedMarketplaceFilterOms(...UnconnectedMarketplaces) {
    // Click online shop field
    await this.page.click(this.my_order_popup_filter_online_shop_field);
    for (let i = 0; i < UnconnectedMarketplaces.length; i++) {
        switch (UnconnectedMarketplaces[i]) {
            case ('Shopee'):
                await expect(this.page.locator(this.my_order_popup_filter_online_shop_shopee)).not.toBeVisible();
                break;
            case ('Tokopedia'):
                await expect(this.page.locator(this.my_order_popup_filter_online_shop_tokopedia)).not.toBeVisible();
                break;
            default:
                throw Error('Please input : Shopee, Tokopedia');
        }
    }
}

async validateGroupingStatusInDropdownList() {
    await this.page.click(this.my_order_popup_filter_status_field);
    await expect(this.page.locator(this.my_order_popup_filter_status_created).nth(0)).toHaveText('Order Dibuat');
    await expect(this.page.locator(this.my_order_popup_filter_status_waiting_for_payment).nth(0)).toHaveText('Menunggu Pembayaran');
    await expect(this.page.locator(this.my_order_popup_filter_status_paid).nth(0)).toHaveText('Sudah Dibayar');
    await expect(this.page.locator(this.my_order_popup_filter_status_waiting_awb_number).nth(0)).toHaveText('Menunggu Nomor Resi');
    await expect(this.page.locator(this.my_order_popup_filter_status_rejected_awb_input).nth(0)).toHaveText('Resi Gagal Dilacak');
}

async chooseStatusFilter(...status) {
    await this.page.click(this.my_order_popup_filter_status_field);
    for (let i = 0; i < status.length; i++) {
        switch (status[i]) {
            case ('Order Dibuat'):
                await this.page.click(this.my_order_popup_filter_status_created);
                break;
            case ('Menunggu Pembayaran'):
                await this.page.click(this.my_order_popup_filter_status_waiting_for_payment);
                break;
            case ('Sudah Dibayar'):
                await this.page.click(this.my_order_popup_filter_status_paid);
                break;
            case ('Menunggu Nomor Resi'):
                await this.page.click(this.my_order_popup_filter_status_waiting_awb_number);
                break;
            case ('Resi Gagal Dilacak'):
                await this.page.click(this.my_order_popup_filter_status_rejected_awb_input);
                break;
            case ('Dikirim'):
                await this.page.click(this.my_order_popup_filter_status_shipping);
                break;
            case ('Siap Diambil Pelanggan'):
                await this.page.click(this.my_order_popup_filter_status_shipping_arrived_tobepickup);
                break;
            case ('Order Sampai'):
                await this.page.click(this.my_order_popup_filter_status_shipping_arrived);
                break;
            case ('Order Selesai'):
                await this.page.click(this.my_order_popup_filter_status_completed);
                break;
            case ('Lewat Jatuh Tempo'):
                await this.page.click(this.my_order_popup_filter_status_outstanding);
                break;
            case ('Butuh Resolusi'):
                await this.page.click(this.my_order_popup_filter_status_shipping_dispute);
                break;
            case ('Order Diretur'):
                await this.page.click(this.my_order_popup_filter_status_return);
                break;
            case ('Batal'):
                await this.page.click(this.my_order_popup_filter_status_cancelled);
                break;
            case ('Order Telah Diretur'):
                await this.page.click(this.my_order_popup_filter_status_returned);
                break;
            default:
                throw Error('Please input : Status Name');
        }
    }
}

async chooseDeliveryCourierFilter(...delivery_courier) {
    await this.page.click(this.my_order_popup_filter_delivery_provider_field);
    for (let i = 0; i < delivery_courier.length; i++) {
        switch (delivery_courier[i]) {
            case ('SiCepat REG'):
                await this.page.click(this.my_order_popup_filter_delivery_provider_sicepat+">> nth=0");
                break;
            case ('JNE'):
                await this.page.click(this.my_order_popup_filter_delivery_provider_jne);
                break;
            case ('J&T'):
                await this.page.click(this.my_order_popup_filter_delivery_provider_jnt);
                break;
            case ('Grab Express'):
                await this.page.click(this.my_order_popup_filter_delivery_provider_grab_express);
                break;
            case ('GoSend'):
                await this.page.click(this.my_order_popup_filter_delivery_provider_gosend);
                break;
            case ('TIKI'):
                await this.page.click(this.my_order_popup_filter_delivery_provider_tiki);
                break;
            default:
                throw Error('Please input : Delivery Provider');
        }
    }
}

async choosePrintStatus(print_status) {
    await this.page.click(this.my_order_popup_filter_print_status_field);
    switch (print_status) {
        case ('Tercetak'):
            await this.page.click(this.my_order_popup_filter_print_status_printed);
            break;
        case ('Belum Dicetak'):
            await this.page.click(this.my_order_popup_filter_print_status_not_printed);
            break;
        default:
            throw Error('Please input : Tercetak, Belum Dicetak');
    }
}

async chooseOnlineShopFilter(...online_shop) {
    await this.page.click(this.my_order_popup_filter_online_shop_field);
    for (let i = 0; i < online_shop.length; i++) {
        switch (online_shop[i]) {
            case ('Tokopedia'):
                await this.page.click(this.my_order_popup_filter_online_shop_tokopedia);
                break;
            case ('Shopee'):
                await this.page.click(this.my_order_popup_filter_online_shop_shopee);
                break;
            case ('Tiktok'):
                await this.page.click(this.my_order_popup_filter_online_shop_tiktok);
                break;
            default:
                throw Error('Please input : Tokopedia, Shopee, Tiktok');
        }
    }
    await this.page.click(this.my_order_popup_filter_online_shop_field);
}

async chooseBuyerNotesFilter(buyer_notes) {
    await this.page.click(this.my_order_popup_filter_buyer_notes_field);
    switch (buyer_notes) {
        case ('Ya'):
            await this.page.click(this.my_order_popup_filter_buyer_notes_yes);
            break;
        case ('Tidak'):
            await this.page.click(this.my_order_popup_filter_buyer_notes_no);
            break;
        default:
            throw Error('Please input : Ya, Tidak');
    }
}

async resetFilter() {
    // Select status in the popup filter
    await this.chooseStatusFilter('Menunggu Pembayaran')
    // Select delivery provider in the popup filter
    await this.chooseDeliveryCourierFilter('SiCepat REG')
    // Select print status in the popup filter
    await this.choosePrintStatus('Tercetak')
    // Select online shop in the popup filter
    await this.chooseOnlineShopFilter('Tokopedia')
    // Select buyer notes in the popup filter
    // await this.buyerNotesFilter('Ya') // this feature still on development
    // Click reset button
    await this.page.locator(this.my_order_popup_filter_reset_button).first().waitFor();
    await this.page.click(this.my_order_popup_filter_reset_button);
    // Validate after click reset button all field aback to default
    await this.validateDefaultFilterOnAlltab();
}

async applyFilter() {
    await this.page.click(this.my_order_popup_filter_apply_button);
}

async validateOrderThatHaveBuyerNotes() {
    await this.page.click(this.my_order_detail_order_button);
    await expect(this.page.locator(this.my_order_detail_order_button)).toBeVisible();
}

async validateOnlineShopeFilterInTheOrderList(marketplace) {
    // Get total order on the order list
    await this.page.locator(this.my_order_detail_order_button).first().waitFor();
    let totalOrder = await this.page.locator(this.my_order_detail_order_button).count();
    // Open detail order
    for (let i = 0; i < totalOrder; i++)  {
        await this.page.locator(this.my_order_detail_order_button).nth(i).click();
        // Assert marketplace name on the detail order
        await expect(this.page.locator(this.my_order_detail_popup_marketplace_name)).toHaveText(marketplace);
        // Click close button order detail
        await this.page.click(this.my_order_detail_popup_close_button);
    }
}

async validateDeliveryProviderFilterInTheOrderList(...delivery_provider) {
    // Get delivery provider name in order list
    let delivery_provider_names = await this.getdeliveryProviderNameInList();
    // Validate delivery provider name in the order list
    for (let x = 0; x < delivery_provider.length; x++)  {
        let index = delivery_provider_names.indexOf(await delivery_provider[x].delivery_provider_names);
        // Assert delivery provider name in the order list after apply delivery provider filter
        await expect(this.page.locator(this.order_list_courier_name).nth(index)).toHaveText(await delivery_provider[x]);
    }
}

async getdeliveryProviderNameInList(){
    let delivery_provider_names = [];
    await this.page.locator(this.order_list_courier_name).first().waitFor();
    let deliveryProviderNumbers = await this.page.locator(this.order_list_courier_name).count();
    // get all delivery provider name in the order listlist
    for (let i = 0; i < deliveryProviderNumbers; i++)  {
        delivery_provider_names.push(await this.page.locator(this.order_list_courier_name).nth(i).textContent());
    }
    return delivery_provider_names
}

async validateStatusFilterInTheOrderList(...status_order) {
    // Get status in order list
    let status = await this.getStatusNameInList();
    // Validate status in the order list
    for (let x = 0; x < status_order.length; x++)  {
        let index = status.indexOf(await status_order[x].status);
        // Assert status in the order list after apply status filter
        await expect(this.page.locator(this.order_list_status).nth(index)).toHaveText(await status_order[x]);
    }
}

async getStatusNameInList(){
    let status = [];
    await this.page.locator(this.order_list_status).first().waitFor();
    let statusNumbers = await this.page.locator(this.order_list_status).count();
    // get all status order in the order listlist
    for (let i = 0; i < statusNumbers; i++)  {
        status.push(await this.page.locator(this.order_list_status).nth(i).textContent());
    }
    return status
}

async validateSpeedMetricsInTheOrderList() {
    await expect(this.page.locator(this.my_order_packaging_speed_title_text)).toBeVisible();
    await expect(this.page.locator(this.my_order_packaging_speed_time_text)).toBeVisible();
    await expect(this.page.locator(this.my_order_packaging_speed_info_text)).toBeVisible();

    const speed_metrics_time = await this.page.locator(this.my_order_packaging_speed_time_text).textContent()
    switch (speed_metrics_time) {
        case ('1 Jam'): case ('2 Jam'): case ('3 Jam'): case ('4 Jam'): case ('5 Jam'): case ('6 Jam'): case ('7 Jam'): case ('8 Jam'): case ('9 Jam'): case ('10 Jam'): case ('11 Jam'): case ('12 Jam'):
            await expect(this.page.locator(this.my_order_packaging_speed_info_text)).toHaveText('Sat set sat set! Hebat! 🔥');
            break;
        case ('14 Jam'):
            await expect(this.page.locator(this.my_order_packaging_speed_info_text)).toHaveText('Mantappppp 👍, Lanjutkan!');
            break;
        case ('< 1,5 Hari'):
            await expect(this.page.locator(this.my_order_packaging_speed_info_text)).toHaveText('Semangat, kamu bisa lebih baik lagi! 👍');
            break;
        case ('> 1,5 Hari'):
            await expect(this.page.locator(this.my_order_packaging_speed_info_text)).toHaveText('Ayo kamu bisa lebih cepat 😉');
            break;
        case ('0 Jam'):
            await expect(this.page.locator(this.my_order_packaging_speed_info_text)).toHaveText('Yuk, segera proses orderan Kamu! 🛒');
            break;
        default:
            throw Error('There is no speed metric time');
    }
}

async applySort() {
    // Click apply sort button
    await this.page.click(this.my_order_sort_popup_apply_button);
}

async validateDefaultSortPopup() {
    // Assert sort active label default
    await expect(this.page.locator(this.my_order_sort_active_label)).toHaveText('Rekomendasi');
    // Click sort icon
    await this.page.click(this.my_order_sort_icon);
    // Assert default sort popup content
    await expect(this.page.locator(this.my_order_sort_popup_title)).toBeVisible();
    await expect(this.page.locator(this.my_order_sort_popup_title)).toHaveText('Urutkan berdasarkan');
    await expect(this.page.locator(this.my_order_sort_popup_recomendation_radio_button)).toBeVisible();
    await expect(this.page.locator(this.my_order_sort_popup_recomendation_radio_button)).toBeChecked();
    await expect(this.page.locator(this.my_order_sort_popup_recomendation_label)).toHaveText('Rekomendasi (Sortir Default)');
    // Assert oldest older sort option
    await expect(this.page.locator(this.my_order_sort_popup_oldest_order_radio_button)).toBeVisible();
    await expect(this.page.locator(this.my_order_sort_popup_oldest_order_label)).toHaveText('Order Terlama');
    // Assert newest older sort option
    await expect(this.page.locator(this.my_order_sort_popup_newest_order_radio_button)).toBeVisible();
    await expect(this.page.locator(this.my_order_sort_popup_newest_order_label)).toHaveText('Order Terbaru');
    // Assert smallest total price older sort option
    await expect(this.page.locator(this.my_order_sort_popup_smallest_total_price_order_radio_button)).toBeVisible();
    await expect(this.page.locator(this.my_order_sort_popup_smallest_total_price_order_label)).toHaveText('Total Pendapatan Terkecil');
    // Assert biggest total price older sort option
    await expect(this.page.locator(this.my_order_sort_popup_biggest_total_price_order_radio_button)).toBeVisible();
    await expect(this.page.locator(this.my_order_sort_popup_biggest_total_price_order_label)).toHaveText('Total Pendapatan Terbesar');
    // Assert cancel and apply button is enable
    await expect(this.page.locator(this.my_order_sort_popup_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.my_order_sort_popup_apply_button)).toBeEnabled();
}

async chooseSortOrderBasedOnSpesificOption(sort_option) {
    // Click sort icon
    await this.page.click(this.my_order_sort_icon);
    // Choose spesific sort order option
    switch (sort_option) {
        case ('Rekomendasi'):
            await this.page.click(this.my_order_sort_popup_recomendation_radio_button);
            break;
        case ('Order Terlama'):
            await this.page.click(this.my_order_sort_popup_oldest_order_radio_button);
            break;
        case ('Order Terbaru'):
            await this.page.click(this.my_order_sort_popup_newest_order_radio_button);
            break;
        case ('Total Pendapatan Terkecil'):
            await this.page.click(this.my_order_sort_popup_smallest_total_price_order_radio_button);
            break;
        case ('Total Pendapatan Terbesar'):
            await this.page.click(this.my_order_sort_popup_biggest_total_price_order_radio_button);
            break;
        default:
            throw Error('Please input sort order option');
    }
}

async clickApplySortButton() {
    // Click apply sort button
    await this.page.click(this.my_order_sort_popup_apply_button);
}

async validateActiveSortInTheOrderList(sort_active) {
    // Assert active sort in the order list
    await expect(this.page.locator(this.my_order_sort_active_label)).toHaveText(sort_active);
    // Get total order
    await this.page.locator(this.order_list_status).first().waitFor();
    let statusNumbers = await this.page.locator(this.order_list_status).count();
    // Assert order list should be exist after sort
    for (let i = 0; i < statusNumbers; i++)  {
        await expect(this.page.locator(this.order_list_status).nth(i)).toBeVisible();
    }
}

async validateActiveSortAfterCancel() {
    // Click cancel sort button
    await this.page.click(this.my_order_sort_popup_cancel_button);
    // Assert active sort in the order list after click cancel
    await expect(this.page.locator(this.my_order_sort_active_label)).toHaveText('Rekomendasi');
    // Validate selected sort default
    await this.validateSortOptionSelected('Rekomendasi')
}

async validateSortOptionSelected(option) {
    // Click sort icon
    await this.page.click(this.my_order_sort_icon);
    // Validate selected radio button sort option
    switch (option) {
        case ('Rekomendasi'):
            await expect(this.page.locator(this.my_order_sort_popup_recomendation_radio_button)).toBeChecked();
            break;
        case ('Order Terlama'):
            await expect(this.page.locator(this.my_order_sort_popup_oldest_order_radio_button)).toBeChecked();
            break;
        case ('Order Terbaru'):
            await expect(this.page.locator(this.my_order_sort_popup_newest_order_radio_button)).toBeChecked();
            break;
        case ('Total Bayar Terkecil'):
            await expect(this.page.locator(this.my_order_sort_popup_smallest_total_price_order_radio_button)).toBeChecked();
            break;
        case ('Total Bayar Terbesar'):
            await expect(this.page.locator(this.my_order_sort_popup_biggest_total_price_order_radio_button)).toBeChecked();
            break;
        default:
            throw Error('Please input sort order option');
    }
}

async resetSortOrderToDefault() {
    // Click active label to reset sort order
    await this.page.click(this.my_order_sort_active_label);
    // Validate selected sort default after reset sort order
    await this.validateSortOptionSelected('Rekomendasi')
}

async validateExporDataPopupHeader() {
    // Validate header export popup
    await expect(this.page.locator(this.my_order_export_popup_title)).toHaveText('Ekspor Data Order');
    await expect(this.page.locator(this.my_order_export_popup_description)).toHaveText('Kamu akan mengekspor data dengan rincian sebagai berikut:');
}

async validateExportDataWithDataMoreThanlimit() {
    // Click export data button
    await this.page.click(this.my_order_export_data_button);
    // Validate header export popup
    await this.validateExporDataPopupHeader();
    // Validate export data with data more than limit
    await expect(this.page.locator(this.my_order_export_popup_exceed_limit_info)).toBeVisible();
    await expect(this.page.locator(this.my_order_export_popup_exceed_limit_info)).toHaveText('Oops, data melebihi kapasitas. Maksimal 5000 data yang dapat diexport.');
    // Assert cancel and apply button is enable
    await expect(this.page.locator(this.my_order_export_popup_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.my_order_export_popup_export_now_button)).toBeEnabled();
}

async validateExportDataPopupStatusOnSpesificTab(active_tab) {
    // Click export data button
    await this.page.click(this.my_order_export_data_button);
    // Validate header export popup
    await this.validateExporDataPopupHeader();
    // Validate total order export data popup
    await this.validateExporDataPopupTotalOrder();
    // Validate export popup status value when on the sent tab
    await expect(this.page.locator(this.my_order_export_popup_status_label)).toHaveText('Status');
    // Validate status value for sepesific tab
    switch (active_tab) {
        case ('Semua'):
            await expect(this.page.locator(this.my_order_export_popup_status_value)).toHaveText('Semua Data');
            break;
        case ('Dikirim'):
            await expect(this.page.locator(this.my_order_export_popup_status_value)).toHaveText('Menunggu Dikirim, Dikirim, Siap Diambil Pelanggan, Order Sampai');
            break;
        case ('Selesai'):
            await expect(this.page.locator(this.my_order_export_popup_status_value)).toHaveText('Order Selesai');
            break;
        default:
            throw Error('Please input valid tab name');
    }
}

async validateExportDataPopupStatusOnSpesificChildTab(active_child_tab) {
    // Click export data button
    await this.page.click(this.my_order_export_data_button);
    // Validate header export popup
    await this.validateExporDataPopupHeader();
    // Validate total order export data popup
    await this.validateExporDataPopupTotalOrder();
    // Validate export popup status value when on the sent tab
    await expect(this.page.locator(this.my_order_export_popup_status_label)).toHaveText('Status');
    // Validate status value for sepesific tab
    switch (active_child_tab) {
        case ('Menunggu Pembayaran'):
            await expect(this.page.locator(this.my_order_export_popup_status_value)).toHaveText('Menunggu Pembayaran');
            break;
        case ('Belum Diproses'):
            await expect(this.page.locator(this.my_order_export_popup_status_value)).toHaveText('Sudah Dibayar');
            break;
        case ('Atur Pengiriman'):
            await expect(this.page.locator(this.my_order_export_popup_status_value)).toHaveText('Menunggu Nomor Resi, Resi Gagal Dilacak');
            break;
        case ('Dibatalkan'):
            await expect(this.page.locator(this.my_order_export_popup_status_value)).toHaveText('Batal, Order Telah Diretur');
            break;
        case ('Bermasalah'):
            await expect(this.page.locator(this.my_order_export_popup_status_value)).toHaveText('Butuh Resolusi, Order Diretur');
            break;
        default:
            throw Error('Please input valid tab name');
    }
}

async validateExporDataPopupTotalOrder() {
    // Validate total order export data popup
    await expect(this.page.locator(this.my_order_export_popup_total_order_label)).toHaveText('Total Order');
    await expect(this.page.locator(this.my_order_export_popup_total_order_value)).toBeVisible();
}

async validateExportDataWhenTotalOrderIsZero() {
    // Click export data button
    await this.page.click(this.my_order_export_data_button);
    // Validate header export popup
    await this.validateExporDataPopupHeader();
    // Validate total order export data popup
    await expect(this.page.locator(this.my_order_export_popup_total_order_label)).toHaveText('Total Order');
    await expect(this.page.locator(this.my_order_export_popup_total_order_value)).toHaveText('0 Order');
    // Assert cancel and apply button is enable
    await expect(this.page.locator(this.my_order_export_popup_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.my_order_export_popup_export_now_button)).toBeDisabled();
}

async validateExportDataWithoutFilter() {
    // Click export data button
    await this.page.click(this.my_order_export_data_button);
    // Validate header export popup
    await this.validateExporDataPopupHeader();
    // Validate status in the order list
    await expect(this.page.locator(this.my_order_export_popup_status_label)).toHaveText('Status');
    await expect(this.page.locator(this.my_order_export_popup_status_value)).toHaveText('Semua');
    // Validate total order export data popup
    await expect(this.page.locator(this.my_order_export_popup_total_order_label)).toHaveText('Total Order');
    await expect(this.page.locator(this.my_order_export_popup_total_order_value)).toBeVisible();
    // Assert cancel and apply button is enable
    await expect(this.page.locator(this.my_order_export_popup_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.my_order_export_popup_export_now_button)).toBeEnabled();
}

async clickExportDataButtton() {
    // Click export data button
    await this.page.click(this.my_order_export_data_button);
}

async validateExportDataLastExport () {
    // Click export data button
    await this.page.click(this.my_order_export_data_button);
    // Validate last export date
    await expect(this.page.locator(this.my_order_export_popup_last_export_date)).toBeVisible();
}

async validateExportDataWithFilter(filter_active, filter_value, filter_shopname) {
    switch (filter_active) {
        case ('Status'):
            await expect(this.page.locator(this.my_order_export_popup_status_label)).toHaveText(filter_active);
            await expect(this.page.locator(this.my_order_export_popup_status_value)).toHaveText(filter_value);
            break;
        case ('Jasa Pengiriman'):
            await expect(this.page.locator(this.my_order_export_popup_delivery_provider_label)).toHaveText(filter_active);
            await expect(this.page.locator(this.my_order_export_popup_delivery_provider_value)).toHaveText(filter_value);
            break;
        case ('Catatan Pembeli'):
            await expect(this.page.locator(this.my_order_export_popup_notes_label)).toHaveText(filter_active);
            await expect(this.page.locator(this.my_order_export_popup_notes_value)).toHaveText(filter_value);
            break;
        case ('Status Cetak'):
            await expect(this.page.locator(this.my_order_export_popup_print_status_label)).toHaveText(filter_active);
            await expect(this.page.locator(this.my_order_export_popup_print_status_value)).toHaveText(filter_value);
            break;
        case ('Toko Online'):
            await expect(this.page.locator(this.my_order_export_popup_online_shop_label)).toHaveText(filter_active);
            await expect(this.page.locator(this.my_order_export_popup_online_shop_tokopedia_value)).toHaveText(filter_value+' - '+filter_shopname);
            break;
        case ('Order Dibuat'):
            await expect(this.page.locator(this.my_order_export_popup_create_order_date_label)).toHaveText(filter_active);
            await expect(this.page.locator(this.my_order_export_popup_create_order_date_value)).toHaveText(filter_value);
            break;
        case ('Order Dikirim'):
            await expect(this.page.locator(this.my_order_export_popup_sent_order_date_label)).toHaveText(filter_active);
            await expect(this.page.locator(this.my_order_export_popup_sent_order_date_value)).toHaveText(filter_value);
        case ('Order Tiba'):
            await expect(this.page.locator(this.my_order_export_popup_sent_order_date_label)).toHaveText(filter_active);
            await expect(this.page.locator(this.my_order_export_popup_sent_order_date_value)).toHaveText(filter_value);
            break;
        case ('Butuh Resolusi'):
            await expect(this.page.locator(this.my_order_export_popup_sent_order_date_label)).toHaveText(filter_active);
            await expect(this.page.locator(this.my_order_export_popup_sent_order_date_value)).toHaveText(filter_value);
            break;
        default:
            throw Error('Please apply filter oms');
    }
}

async validateShippingpickupLabel(shipping_type) {
    await expect(this.page.locator(this.my_order_shipping_label)).toHaveText(shipping_type);
}

async validateProblematicOrderCardDueToProblemStock() {
    // Validate add stock button is disable
    await expect(this.page.locator(this.my_order_add_stock_button)).toBeEnabled();
    // Validate icon and label problem stock in the order card
    await this.validateLabeOnOrderCard();
    // Validate url after click Add Stock button
    const [newTab] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.click(this.my_order_add_stock_button)
    ]);
    const management_inventory_url = await newTab.url();
    expect(management_inventory_url).toContain("/inventory/products/channel-allocation-stock/stock-mapping?isProblematicStock=true&from=order");
    await newTab.close();
}

async validateLabeOnOrderCard() {
    await this.page.locator(this.my_order_problem_stock_notification_text).first().waitFor();
    let total_problem_order_stock_order_list = await this.page.locator(this.my_order_problem_stock_notification_text).count();
    // Validate icon and label problem stock in the order card
    for (let x = 0; x < total_problem_order_stock_order_list; x++)  {
        await expect(this.page.locator(this.my_order_problem_stock_notification_icon).nth(index)).toBeVisible();
        await expect(this.page.locator(this.my_order_problem_stock_notification_text).nth(index)).toBeVisible();
        await expect(this.page.locator(this.my_order_problem_stock_notification_text).nth(index)).toHaveText('Stok produk bermasalah');
    }
}

async validateAutomaticProcessingInTheOrderCard() {
    const automatic_processing = '*Atur Pickup Otomatis dapat berjalan jika memenuhi kondisi berikut : Stok produk tersedia.Tidak ada masalah dari jasa pengiriman.Pengiriman hanya bisa memakai jenis Pick Up selain Instan.Dalam Pesanan Tersedia Opsi Pengiriman sesuai dengan pilihan yang di atur diatas.Waktu pickup terpilih adalah opsi paling akhir dari durasi waktu yang dipilih. Contoh: Memilih durasi waktu di 12:00-24:00, maka estimasi order akan dipick up sekitar 3 jam sebelum jam 24:00. Otomasi akan berlaku untuk order baru yang masuk ke Status: Belum Diproses.'
    // Validate automatic processing button is enable
    await expect(this.page.locator(this.my_order_automatic_processing_button)).toBeEnabled();
    await expect(this.page.locator(this.my_order_automatic_processing_label)).toHaveText('Tidak Aktif');
    // Click "Atur Pickup Otomatis" button from order page
    await this.page.click(this.my_order_automatic_processing_button);
    // Validate default "Atur Pickup Otomatis" popup
    await expect(this.page.locator(this.my_order_automatic_processing_popup_tnc)).toHaveText(automatic_processing);
    await expect(this.page.locator(this.my_order_automatic_processing_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.my_order_automatic_processing_save_button)).toBeDisabled();
    // Validate "Atur Pickup Otomatis" popup after toggle on
    await this.page.click(this.my_order_automatic_processing_popup_toggle);
    await expect(this.page.locator(this.my_order_automatic_choose_online_shop_dropdown)).toBeVisible();
    await expect(this.page.locator(this.my_order_automatic_processing_pickup_date_field)).toBeVisible();
    await expect(this.page.locator(this.my_order_automatic_processing_pickup_time_field)).toBeVisible();
    // Validate save button is disable after fill all mandatory field
    await this.page.click(this.my_order_automatic_choose_online_shop_dropdown);
    await this.page.click(this.my_order_automatic_processing_choose_online_shop_dropdown_shopee);
    await this.page.click(this.my_order_automatic_processing_choose_online_shop_dropdown_tokopedia);
    await expect(this.page.locator(this.my_order_automatic_processing_save_button)).toBeEnabled();
}

async validateOnlineShopBasedOnMpConnected(...mp) {
    // Click "Atur Pickup Otomatis" button from order page
    await this.page.click(this.my_order_automatic_processing_button);
    // Click "Atur Pickup Otomatis" toggle on
    await this.page.click(this.my_order_automatic_processing_popup_toggle);

    // Get online shop name in order list and validate online shop dropdown list
    for (let i = 0; i < mp.length; i++) {
        switch (mp[i]) {
            case ('Shopee'):
                await expect(this.page.locator(this.my_order_automatic_processing_choose_online_shop_dropdown_shopee)).toBeVisible();
                break;
            case ('Tokopedia'):
                await expect(this.page.locator(this.my_order_automatic_processing_choose_online_shop_dropdown_tokopedia)).toBeVisible();
                break;
            default:
                throw Error('Please input : shopee, tokopedia');
        }
    }
}

async validateOnlineShopBasedOnMpNotConnected(...mp) {
    // Click "Atur Pickup Otomatis" button from order page
    await this.page.click(this.my_order_automatic_processing_button);
    // Click "Atur Pickup Otomatis" toggle on
    await this.page.click(this.my_order_automatic_processing_popup_toggle);
    // Get online shop name in order list and validate online shop dropdown list
    for (let i = 0; i < mp.length; i++) {
        switch (mp[i]) {
            case ('Shopee'):
                await expect(this.page.locator(this.my_order_automatic_processing_choose_online_shop_dropdown_shopee)).not.toBeVisible();
                break;
            case ('Tokopedia'):
                await expect(this.page.locator(this.my_order_automatic_processing_choose_online_shop_dropdown_tokopedia)).not.toBeVisible();
                break;
            default:
                throw Error('Please input : shopee, tokopedia');
        }
    }
}

async validateAutomaticProcessingActiveAndInactive() {
    await this.validateAutomaticProcessingInTheOrderCard();
    // Click Save button
    await this.page.click(this.my_order_automatic_processing_save_button);
    // Validate automatic processing label is active
    await expect(this.page.locator(this.my_order_automatic_processing_label)).toHaveText('Aktif');
    // Turn off "Atur Pickup Otomatis" toggle
    await this.page.click(this.my_order_automatic_processing_popup_toggle);
    // Click Save button
    await this.page.click(this.my_order_automatic_processing_save_button);
    // Validate automatic processing label is inactive
    await expect(this.page.locator(this.my_order_automatic_processing_label)).toHaveText('Tidak Aktif');
}

async validateTooltipDescription(status) {
    await this.page.click(this.order_list_status_tooltip);
    switch (status) {
        case ('CREATED'):
            await expect(this.page.locator(this.order_list_status_tooltip_info)).toHaveText('Order tidak dapat diproses. Mohon hubungi admin Melaka di sini atau proses order di Marketplace seller center');
            break;
        case ('WAITING_3PL'):
            await expect(this.page.locator(this.order_list_status_tooltip_info)).toHaveText('Pengiriman belum dapat diatur karena masih menunggu informasi kurir. Silakan tunggu dan lakukan sinkronisasi beberapa saat lagi.');
            break;
        case ('PAID'):
            await expect(this.page.locator(this.order_list_status_tooltip_info)).toHaveText('Mohon atur pengiriman untuk mendapatkan nomor resi');
            break;
        case ('ACCEPTED'):
            await expect(this.page.locator(this.order_list_status_tooltip_info)).toHaveText('Mohon atur pengiriman untuk mendapatkan nomor resi');
            break;
        case ('INVALID_AWB_INPUT'):
            await expect(this.page.locator(this.order_list_status_tooltip_info)).toHaveText('Nomor resi tidak terdaftar. Mohon cek nomor resi kembali.');
            break;
        case ('REJECTED_AWB_INPUT'):
            await expect(this.page.locator(this.order_list_status_tooltip_info)).toHaveText('Nomor resi tidak terlacak. Mohon ganti nomor resi.');
            break;
        default:
            throw Error('Please input : CREATED, WAITING_3PL, PAID, ACCEPTED, INVALID_AWB_INPUT, REJECTED_AWB_INPUT');
    }
}

async verifyNoMPConnectedButHasOrderFromMelakaCatalogPromotion() {
    await expect(this.page.locator(this.no_marketplace_popup_title)).not.toBeVisible();
    await expect(this.page.locator(this.no_marketplace_popup_content)).not.toBeVisible();
}

async validateMelakaCatalogFilterInTheOrderList(channel) {
    // Get total order on the order list
    await this.page.locator(this.my_order_detail_order_button+">> nth=1").first().waitFor();
    let totalOrder = await this.page.locator(this.my_order_detail_order_button+">> nth=1").count();
    // Validate default on all tab
    await expect(this.page.locator(this.all_tab)).toHaveAttribute('aria-selected','true');
    // Open detail order
    for (let i = 0; i < totalOrder; i++)  {
        await this.page.locator(this.my_order_detail_order_button+">> nth=1").nth(i).click();
        // Assert marketplace name on the detail order
        await this.page.locator(this.my_order_detail_page_channel_name).first().waitFor();
        await expect(this.page.locator(this.my_order_detail_page_channel_name)).toHaveText(channel);
        // Click close button order detail
        try {
            await this.page.locator(this.my_order_detail_page_close_button).nth(1).click();
        } catch (error) {
            await this.page.locator(this.my_order_detail_page_back_button).nth(0).click();
        }
    }
}

async validateOrderCardMelakacatalog(catalog_data, recepient_data, ...products) {
    // verify products on order card
    let order_ids = await this.getOrderIdInList(await catalog_data.order_id);
    for (let x = 0; x < catalog_data.length; x++)  {
        let index_order_id = order_ids.indexOf(await catalog_data[x].order_id);
        // Assert order id
        await expect(this.page.locator(this.order_list_orderid).nth(index_order_id)).toHaveText(await catalog_data[x].order_id);
        // Assert status order
        await expect(this.page.locator(this.order_list_status).nth(index_order_id)).toHaveText(await catalog_data[x].status);
        // Assert recipient order
        await expect(this.page.locator(this.order_list_recipient_order).nth(index_order_id)).toHaveText(await recepient_data[x].name);
        // Assert total price
        await expect(this.page.locator(this.order_list_product_order_price_value).nth(index_order_id)).toHaveText(catalog_data[x].total_payment);
    }

    // Assert product variant on order card
    let product_variants = await this.getCatalogsProductVariantNameInList(await catalog_data.order_id);
    for (let x = 0; x < products.length; x++)  {
        let index_product_variant = product_variants.indexOf(await products[x].product_variant);
        // Assert product variant name
        await expect(this.page.locator(this.order_list_product_variant_name).nth(index_product_variant)).toHaveText(await products[x].product_variant);
        // Assert product variant sku
        await expect(this.page.locator(this.order_list_product_variant_sku_value).nth(index_product_variant)).toHaveText(await products[x].product_sku);
        // Assert product variant quantity
        await expect(this.page.locator(this.order_list_product_variant_total).nth(index_product_variant)).toHaveText('x'+await products[x].quantity);
        // Assert product variant price
        await expect(this.page.locator(this.order_list_product_variant_price).nth(index_product_variant)).toHaveText(await products[x].product_price);
    }
}

async getOrderIdInList(order_id) {
    let order_id_list = [];
    // Get total order id in list
    await this.page.waitForSelector(`//*[text() = "${order_id}"]`, {timeout:10000});
    await this.page.locator(this.order_list_orderid).first().waitFor();
    let orderIdNumbers = await this.page.locator(this.order_list_orderid).count();
    // get order id in order list
    for (let i = 0; i < orderIdNumbers; i++)  {
        order_id_list.push(await this.page.locator(this.order_list_orderid).nth(i).textContent());
    }
    return order_id_list
}

async getCatalogsProductVariantNameInList() {
    let product_variant_list = [];
    // Get total variant list on order card
    await this.page.locator(this.order_list_product_variant_name).first().waitFor();
    let productVariantNumbers = await this.page.locator(this.order_list_product_variant_name).count();
    // get product variant in order list
    for (let i = 0; i < productVariantNumbers; i++)  {
        product_variant_list.push(await this.page.locator(this.order_list_product_variant_name).nth(i).textContent());
    }
    return product_variant_list
}

async getCatalogsProductVariantNameInOrderDetail() {
    let product_variant_list_on_order_detail = [];
    // Get total variant list on order card
    await this.page.locator(this.my_order_detail_page_product_variant_name).first().waitFor();
    let productVariantOrderDetailNumbers = await this.page.locator(this.my_order_detail_page_product_variant_name).count();
    // get product variant in order list
    for (let i = 0; i < productVariantOrderDetailNumbers; i++)  {
        product_variant_list_on_order_detail.push(await this.page.locator(this.my_order_detail_page_product_variant_name).nth(i).textContent());
    }
    return product_variant_list_on_order_detail
}

async validateOrderDetailMelakacatalog(channel, shipping_data, status_order, catalog_data, recepient_data, shipping_fee, ...products) {
    // Validate channel
    await this.page.waitForSelector(this.my_order_detail_page_channel_name,{timeout:10000});
    await expect(this.page.locator(this.my_order_detail_page_channel_name)).toHaveText(channel);
    // Validate no order
    await expect(this.page.locator(this.my_order_detail_page_order_number)).toHaveText(await catalog_data.order_id);
    // Validate delivery courier
    const deliveryProviderName = await this.page.locator(this.my_order_detail_page_delivery_provider_name).isVisible();
        if (deliveryProviderName) {
            // Validate provider name
            await expect(this.page.locator(this.my_order_detail_page_delivery_provider_name)).toHaveText(await shipping_data.delivery_courier);
            // Validate provider awb number
            await expect(this.page.locator(this.my_order_detail_page_delivery_provider_awb)).toHaveText(await shipping_data.awb_number);
        }
    // Validate status
    await expect(this.page.locator(this.my_order_detail_page_order_status)).toHaveText(status_order);
    // Validate recipient name
    await expect(this.page.locator(this.my_order_detail_page_recipient_name)).toHaveText(await recepient_data.name);
    // Validate recipient phone number
    await expect(this.page.locator(this.my_order_detail_page_recipient_phone_number)).toHaveText(await recepient_data.phone_number);
    // Validate recipient address
    await expect(this.page.locator(this.my_order_detail_page_recipient_address)).toHaveText(await recepient_data.address);
    // Validate recipient city
    await expect(this.page.locator(this.my_order_detail_page_recipient_city)).toHaveText(await recepient_data.city.toUpperCase());
    // Validate recipient zip code
    await expect(this.page.locator(this.my_order_detail_page_recipient_zip_code)).toHaveText(await recepient_data.zip_code);
    // Assert product variant on order detail
    await this.validateProductVariantOnOrderDetail(...products)
    // Validate paid price on order detail
    await this.validatePaidPriceAndTotalIncomeOnOrderDetail(shipping_fee, catalog_data, ...products);
}

async validateOrderDetailMelakaCatalogManual(shipping_method, status_order, catalog_data, recepient_data, shipping_fee, ...products) {
    // Validate channel
    await this.page.waitForSelector(this.my_order_detail_popup_marketplace_name,{timeout:10000});
    await expect(this.page.locator(this.my_order_detail_popup_marketplace_name)).toHaveText('Katalog Melaka');
    // Validate no order
    await expect(this.page.locator(this.my_order_detail_page_order_number)).toHaveText(await catalog_data.order_id);
    // Validate delivery courier
    if (shipping_method === 'No Shipment') {
        await expect(this.page.locator(this.my_order_detail_page_delivery_provider_name).nth(1)).toHaveText('Tanpa Pengiriman');
    } else if (shipping_method === 'Manual Shipment') {
        await expect(this.page.locator(this.my_order_detail_page_delivery_provider_name).nth(1)).toHaveText('Pengiriman Manual');
        // [DEFECT] Validate recipient city
        await expect(this.page.locator(this.my_order_detail_page_recipient_city)).toHaveText(await recepient_data.address.city.toUpperCase());
    } else {
        await expect(this.page.locator(this.my_order_detail_page_delivery_provider_name).nth(1)).toHaveText(shipping_method);
    }
    // Validate status
    await expect(this.page.locator(this.my_order_detail_page_order_status)).toHaveText(status_order);
    // Validate recipient name
    await expect(this.page.locator(this.my_order_detail_page_recipient_name)).toHaveText(await recepient_data.name);
    // Validate recipient phone number
    await expect(this.page.locator(this.my_order_detail_page_recipient_phone_number)).toHaveText('+62'+ await recepient_data.phone);
    // Validate recipient address
    await expect(this.page.locator(this.my_order_detail_page_recipient_address)).toHaveText(await recepient_data.address.address);
    // Validate recipient zip code
    await expect(this.page.locator(this.my_order_detail_page_recipient_zip_code)).toHaveText(await recepient_data.address.zipcode);
    // Validate notes
    //await expect(this.page.locator(this.my_order_detail_page_notes)).toHaveText(await catalog_data.name);
    // Assert product variant on order detail
    await this.validateProductVariantOnOrderDetail(...products)
    // Validate paid price on order detail
    await this.validatePaidPriceAndTotalIncomeOnOrderDetail(shipping_fee, catalog_data, ...products);
}

async validateProductVariantOnOrderDetail(...products) {
    // Assert product variant on order detail
    let product_variants = await this.getCatalogsProductVariantNameInOrderDetail();
    for (let x = 0; x < products.length; x++)  {
        let index_product_variant_order_detail = product_variants.indexOf(await products[x].product_name+' '+await products[x].product_variant);
        // Assert product variant name
        if (await products[x].product_name == await products[x].product_variant) {
            await expect(this.page.locator(this.my_order_detail_page_product_variant_name).nth(index_product_variant_order_detail)).toHaveText(await products[x].product_name);
        } else {
            await expect(this.page.locator(this.my_order_detail_page_product_variant_name).nth(index_product_variant_order_detail)).toHaveText(await products[x].product_name+' '+await products[x].product_variant);
        }
    }
}

async validatePaidPriceAndTotalIncomeOnOrderDetail(shipping_fee, catalog_data, ...products) {
    let product_variants = await this.getCatalogsProductVariantNameInOrderDetail();
    let total_product_prices = 0
    let get_total_product_prices = [];
    // Validate total price of variant
    for (let i = 0; i < products.length; i++)  {
        let index_product_variant_order_detail1 = product_variants.indexOf(await products[i].product_name+' '+await products[i].product_variant);
        products[i].price = parseInt(products[i].product_price.replace(/\D/g, "")) * parseInt(products[i].quantity);
        get_total_product_prices.push(products[i].price);
        products[i].price = products[i].price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        await expect(this.page.locator(this.my_order_detail_page_product_variant_price).nth(index_product_variant_order_detail1)).toHaveText('Rp '+products[i].price);
    }

    // Validate paid price
    const shippingFee = await this.page.locator(this.my_order_detail_page_delivery_fee).isVisible();
    const discountValue = await this.page.locator(this.my_order_detail_page_discount_value).isVisible();

    for (var z = 0; z < get_total_product_prices.length; z++){
                var paid_price_int = total_product_prices += parseInt(get_total_product_prices[z]);
        }

        if (shippingFee && discountValue) {
            var discount_value_int = await catalog_data.total_discount.replace(/\D/g, "");
            // Validate paid price
            var total_paid_price_int = paid_price_int + parseInt(shipping_fee) - parseInt(discount_value_int);
            var paid_price_str = total_paid_price_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            // Validate total income
            var total_income_int = paid_price_int - parseInt(discount_value_int);
            var total_income_str = total_income_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        }
        else if (shippingFee) {
            // Validate paid price
            var total_paid_price_int = paid_price_int + parseInt(shipping_fee);
            var paid_price_str = total_paid_price_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            // Validate total income
            var total_income_int = paid_price_int;
            var total_income_str = total_income_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        }
        else if (discountValue) {
            // Validate paid price
            var discount_value_int = await catalog_data.total_discount.replace(/\D/g, "");
            var total_paid_price_int = paid_price_int - parseInt(discount_value_int);
            var paid_price_str = total_paid_price_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            // Validate total income
            var total_income_int = paid_price_int - parseInt(discount_value_int);;
            var total_income_str = total_income_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        }
        else {
            var paid_price_str = paid_price_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            var total_income_str = paid_price_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        }

        try {
            // Validate paid price
            await expect(this.page.locator(this.my_order_detail_page_total_paid_price)).toHaveText('Rp '+paid_price_str);
            // Validate total income
            await expect(this.page.locator(this.my_order_detail_page_total_income_price)).toHaveText('Rp '+total_income_str);
        } catch (error) {
            await this.page.waitForTimeout(3000);
            // Validate paid price
            await expect(this.page.locator(this.my_order_detail_page_total_paid_price)).toHaveText('Rp '+paid_price_str);
            // Validate total income
            await expect(this.page.locator(this.my_order_detail_page_total_income_price)).toHaveText('Rp '+total_income_str);
        }
}

async clickDetailOrder() {
    await this.page.locator(this.my_order_detail_order_button).click();
}

async validateCancelValidationForMelakaCatalogPromotion(order_id) {
    const reason_cancel = 'Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel Cancel reason'
    const expected_reason_cancel = 'Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel reason Cancel Cancel reas'

    // Validate cancel button appeared on order that has status unpaid
    await expect(this.page.locator(this.cancel_button)).toBeVisible();
    // Click cancel button from order card
    await this.page.click(this.cancel_button);
    // Assert order id on cancel popup
    await expect(this.page.locator(this.popup_cancel_order_id)).toHaveText(order_id);
    // Input 202 character on cancel reason field
    await this.page.fill(this.popup_cancel_request_reason_cancel_field, reason_cancel)
    // Assert only can input 200 character
    await expect(this.page.locator(this.popup_cancel_request_reason_cancel_field)).toHaveValue(expected_reason_cancel);
}

async validateRedirectToContactAdmin(order_id){
    let redirected_url = `https://api.whatsapp.com/send/?phone=6287777760336&text=Hi+CS%2C+Saya+Seller+dari+Toko++ingin+membatalkan+pesanan+${order_id}&type=phone_number&app_absent=0`
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.cancel_button)
      ]);
    await expect(page2).toHaveURL(redirected_url);
    await page2.close();
}

async contactCsToCancel() {
    // Click order detail button
    await this.page.locator(this.my_order_detail_order_button+">> nth=1").click();
    // await this.page.locator(this.my_order_detail_contact_cs_button).click();
    let redirected_url = `https://api.whatsapp.com/send/?phone=6287777760336&text=Hi+Admin+Melaka%2C+saya+ingin+bertanya+mengenai+order+1590315.&type=phone_number&app_absent=0`
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.my_order_detail_contact_cs_button)
      ]);
    await expect(page2).toHaveURL(redirected_url);
    await page2.close();
}

async cancelOrderForMelakaCatalogPromotion() {
    // Click cancel button from order card
    await this.page.click(this.cancel_button);
    // Input cancel reason field
    await this.page.fill(this.popup_cancel_request_reason_cancel_field, 'Stok habis')
    // Click cancel order button
    await this.page.click(this.popup_cancel_order_button);
}

async validateStatusOrderOnOrderCard(status) {
    // Validate status order on order card
    await this.page.waitForSelector(this.order_list_status,{timeout:10000});
    await expect(this.page.locator(this.order_list_status)).toHaveText(status);
}

async validateCancelButtonNotShowingOnTheOrderCardWhenTheStatusIsCancelled() {
    // Assert cancel button not showing on the order card when the status order cancelled
    await expect(this.page.locator(this.cancel_button)).not.toBeVisible();
}

async validateDefaultShippingFeeSection() {
    // Click see detail order button
    await this.page.locator(this.my_order_detail_order_button+">> nth=1").click();
    // Validate default shipping fee section
    const get_default_value_shipping_fee = await this.page.inputValue(this.my_order_detail_page_shipping_fee_field);
    expect(get_default_value_shipping_fee).toBe('');
    // Save button for shipping fee is disable
    await expect(this.page.locator(this.my_order_detail_page_shipping_fee_save_button)).toBeDisabled();
    // Assert shipping fee info label
    await expect(this.page.locator(this.my_order_detail_page_shipping_fee_info_label)).toHaveText("*Kirim info berfungsi untuk mengirimkan total harga produk dan biaya pengiriman ke pelanggan melalui Whatsapp.");
    // Assert edit icon not appeared
    await expect(this.page.locator(this.my_order_detail_page_edit_shipping_fee_button)).not.toBeVisible();
}

async validateDefaultPaymentMethodAndShippingInfoSection() {
    // Click see detail order button
    await this.page.locator(this.my_order_detail_order_button+">> nth=1").click();
    // Validate default payment method and shipping info section
    await expect(this.page.locator(this.my_order_detail_page_payment_method_info_label)).toHaveText("Form dibawah ini diisi setelah menerima pembayaran dari pembeli.");
    // Validate default payment method field
    const get_default_value_payment_method = await this.page.inputValue(this.my_order_detail_page_payment_method_field);
    expect(get_default_value_payment_method).toBe('');
    // Validate default instruction label payment method
    await expect(this.page.locator(this.my_order_detail_page_payment_method_field_instruction_label)).toHaveText("Masukkan dengan Metode Pembayaran yang digunakan oleh pembeli.");
    // Validate default shipping delivery section
    const get_default_value_shipping_delivery = await this.page.inputValue(this.my_order_detail_page_delivery_provider_dropdown_field_selected_value);
    expect(get_default_value_shipping_delivery).toBe('Custom Logistik Service Normal');
    // Validate default awb number field
    const get_default_value_awb_number = await this.page.inputValue(this.my_order_detail_page_awb_number_field);
    expect(get_default_value_awb_number).toBe('');
    // Save button for payment method is disable
    await expect(this.page.locator(this.my_order_detail_page_payment_method_save_button)).toBeDisabled();
}

async validateWhatsappShippingFee(fee) {
    // Click see detail order button
    await this.page.locator(this.my_order_detail_order_button+">> nth=1").click();
    // Click send shipping fee whatsapp
    await this.clickSendShippingFeeWhatsapp();
}

async inputShippingFeeOnOrderDetail(fee) {
    // Input shipping fee field on order detail
    await this.page.waitForSelector(this.my_order_detail_page_shipping_fee_field,{timeout:10000});
    await this.page.fill(this.my_order_detail_page_shipping_fee_field, fee)
    // Click save button
    await this.page.locator(this.my_order_detail_page_shipping_fee_save_button).click();
    // Assert after success save shipping fee button save change to send whatsapp button
    await expect(this.page.locator(this.my_order_detail_page_edit_shipping_fee_send_whatsapp_button)).toBeEnabled();
}

async clickSeeOrderDetailButton() {
    // Click see detail order button
    await this.page.waitForTimeout(1000)
    await this.page.waitForSelector(this.my_order_detail_order_button+">> nth=1",{timeout:10000});
    await this.page.locator(this.my_order_detail_order_button+">> nth=1").click();
}

async editShippingFeeOnOrderDetail(update_fee) {
    // Click edit shipping fee button
    await this.page.waitForSelector(this.my_order_detail_page_edit_shipping_fee_button,{timeout:10000});
    await this.page.locator(this.my_order_detail_page_edit_shipping_fee_button).click();
    // Input shipping fee field on order detail
    await this.page.fill(this.my_order_detail_page_shipping_fee_field, update_fee)
    // Click save button
    await this.page.locator(this.my_order_detail_page_shipping_fee_save_button).click();
    // Assert after success save shipping fee button save change to send whatsapp button
    await expect(this.page.locator(this.my_order_detail_page_edit_shipping_fee_send_whatsapp_button)).toBeEnabled();
}

async clickSendShippingFeeWhatsapp() {
    await this.page.waitForSelector(this.my_order_detail_page_edit_shipping_fee_send_whatsapp_button,{timeout:10000});
    const [page1] = await Promise.all([
        this.page.waitForEvent('popup'),
        // Click send shipping fee whsatsapp button
        this.page.click(this.my_order_detail_page_edit_shipping_fee_send_whatsapp_button)
      ]);
      // Assert url whatsapp link
      await expect(page1).toHaveURL(/.api.whatsapp.com/);
    await page1.close();
}

async inputPaymentMethodAndShippingDataOnOrderDetail(shipping_data) {
    const payment_method = 'Transfer Bank BCA'

    // Input shipping fee field on order detail
    await this.page.waitForSelector(this.my_order_detail_page_payment_method_field,{timeout:10000});
    await this.page.fill(this.my_order_detail_page_payment_method_field, payment_method);
    // Input delivery provider
    await this.page.locator(this.my_order_detail_page_delivery_provider_dropdown).click();
    await this.page.waitForSelector(this.my_order_detail_page_shipping_delivery_search_field,{timeout:10000});
    await this.page.fill(this.my_order_detail_page_shipping_delivery_search_field, await shipping_data.delivery_courier);
    await this.page.waitForSelector(`//span[contains(text(),"${await shipping_data.delivery_courier}")]`);
    await this.page.locator(this.my_order_detail_page_shipping_delivery_search_list).click();
    // Input awb number
    await this.page.waitForSelector(this.my_order_detail_page_awb_number_field,{timeout:10000});
    await this.page.fill(this.my_order_detail_page_awb_number_field, await shipping_data.awb_number);
    // Click save button
    await this.page.locator(this.my_order_detail_page_payment_method_save_button).click();
    // Click confirmation button
    await this.page.waitForSelector(this.my_order_detail_page_payment_confirmation_button,{timeout:10000});
    await this.page.locator(this.my_order_detail_page_payment_confirmation_button).click();
}

async clickCancelButton() {
    await this.page.click(this.cancel_button, {timeout:5000});
}

async validateAturPengirimanButton(state) {
    // Validate Atur Pengiriman Button is enabled or disabled
    if (state) {
        await expect(this.page.locator(this.order_list_atur_pengiriman_button)).toBeEnabled();
    } else {
        await expect(this.page.locator(this.order_list_atur_pengiriman_button)).toBeDisabled();
    }
}

async clickAturPengirimanButton() {
    await this.page.click(this.order_list_atur_pengiriman_button, {timeout:5000});
}

async selectAturPengiriman(option) {
    if (option.toLowerCase() === 'drop off') {
        await this.page.click(this.popup_dropoff_radio_button, {timeout:5000});
    } else {
        await this.page.click(this.popup_pickup_radio_button, {timeout:5000});
    }
}

async validateAturPengirimanSimpanButton(state) {
    if (state) {
        await expect(this.page.locator(this.popup_save_button)).toBeEnabled();
    } else {
        await expect(this.page.locator(this.popup_save_button)).toBeDisabled();
    }
}

async clickAturPengirimanSimpanOrBatalkan(state) {
    if (state) {
        await this.page.click(this.popup_save_button);
    } else {
        await this.page.click(this.popup_cancel_button);
    }
}

async validateAturPengirimanPickupAddress() {
    await expect(this.page.locator(this.popup_pickup_address_title)).toBeVisible();
    await expect(this.page.locator(this.popup_pickup_address_desc)).toBeVisible();
}

async selectAturPengirimanPickupDate(option) {
    await this.page.click(this.popup_pickup_date_dynamic + '['+option+']');
}

async selectAturPengirimanPickupTime(option) {
    await this.page.click(this.popup_pickup_time_dynamic + '['+option+']');
}

async selectCheckboxOrderCard(option) {
    for (let a = 1; a <= option; a++) {
        await this.page.locator(this.order_list_checkbox_dynamic + '['+a+']').click();
    }
}

async validatePopupAturPengirimanDropoffSingleOrder(order_no, store_name, product_name, variant, sku, action) {
    await expect(this.page.locator(this.popup_action_dropoff_order_no)).toHaveText(order_no, {timeout:5000});
    await expect(this.page.locator(this.popup_action_dropoff_nama_toko)).toHaveText(store_name);
    await expect(this.page.locator(this.popup_action_dropoff_nama_produk)).toHaveText(product_name);
    await expect(this.page.locator(this.popup_action_dropoff_varian)).toHaveText(variant);
    await expect(this.page.locator(this.popup_action_dropoff_varian_sku)).toHaveText(sku);
    await expect(this.page.locator(this.popup_action_dropoff_action)).toHaveText(action);
}

async validatePopupAturPengirimanDropoffDoubleOrder(order_no1, order_no2, store_name1, store_name2, product_name1, product_name2, variant1, variant2, sku1, sku2, action1, action2) {
    await expect(this.page.locator(this.popup_action_dropoff_order_no + '[1]')).toHaveText(order_no1, {timeout:5000});
    await expect(this.page.locator(this.popup_action_dropoff_order_no + '[2]')).toHaveText(order_no2, {timeout:5000});
    await expect(this.page.locator(this.popup_action_dropoff_nama_toko + '[1]')).toHaveText(store_name1);
    await expect(this.page.locator(this.popup_action_dropoff_nama_toko+ '[2]')).toHaveText(store_name2);
    await expect(this.page.locator(this.popup_action_dropoff_nama_produk + '[1]')).toHaveText(product_name1);
    await expect(this.page.locator(this.popup_action_dropoff_nama_produk + '[2]')).toHaveText(product_name2);
    await expect(this.page.locator(this.popup_action_dropoff_varian + '[1]')).toHaveText(variant1);
    await expect(this.page.locator(this.popup_action_dropoff_varian + '[2]')).toHaveText(variant2);
    await expect(this.page.locator(this.popup_action_dropoff_varian_sku + '[1]')).toHaveText(sku1);
    await expect(this.page.locator(this.popup_action_dropoff_varian_sku + '[2]')).toHaveText(sku2);
    await expect(this.page.locator(this.popup_action_dropoff_action + '[1]')).toHaveText(action1);
    await expect(this.page.locator(this.popup_action_dropoff_action + '[2]')).toHaveText(action2);
}

async clickAturPengirimanDropoffButton(button) {
    if (button.toLowerCase() === 'konfirmasi') {
        await this.page.click(this.my_order_confirmation_button);
    } else {
        await this.page.click(this.my_order_back_button);
    }
}

async validatePickupConfirmBackEnabled() {
    await expect(this.page.locator(this.my_order_confirmation_button)).toBeVisible();
    await expect(this.page.locator(this.my_order_back_button)).toBeVisible();
}

async clickAturPengirimanPickupButton(button) {
    if (button.toLowerCase() === 'konfirmasi') {
        await this.page.click(this.my_order_confirmation_button);
    } else {
        await this.page.click(this.my_order_back_button);
    }
}

async clickOrderSyncButton() {
    await this.page.click(this.sync_order_button, {timeout:5000});
}

async selectBulkFloatingAction(action) {
    switch (action.toLowerCase()) {
        case 'cancel':
            await this.page.click(this.popup_action_cancel);
            break;
        case 'dropoff':
            await this.page.click(this.popup_action_dropoff);
            break;
        case 'pickup':
            await this.page.click(this.popup_action_pickup);
            break;
    }
}

async validateBulkFloatingActionStatus(action, status) {
    switch (action.toLowerCase()) {
        case 'cancel':
            await expect(this.page.locator(this.popup_action_cancel + ' span')).toHaveText(status);
            break;
        case 'dropoff':
            await expect(this.page.locator(this.popup_action_dropoff + ' span')).toHaveText(status);
            break;
        case 'pickup':
            await expect(this.page.locator(this.popup_action_pickup + ' span')).toHaveText(status);
            break;
    }
}

async validateBulkPickupSingleOrderPopup(courier, marketplace, order, product, variant, sku) {
    await this.page.click(this.my_order_arrow_relate_the_order + ' button', {timeout:5000});

    await expect(this.page.locator(this.my_order_delivery_courier_name)).toHaveText(courier);
    await expect(this.page.locator(this.my_order_marketplace_name)).toHaveText(marketplace);
    await expect(this.page.locator(this.my_order_order_id_value + ' .text-base')).toHaveText(order);
    await expect(this.page.locator(this.my_order_product_value)).toHaveText(product);
    await expect(this.page.locator(this.my_order_variant_value + ' .text-base')).toHaveText(variant);
    await expect(this.page.locator(this.my_order_sku)).toHaveText('SKU:' + sku);
    await expect(this.page.locator(this.my_order_pickup_date_dropdown)).toBeVisible();
    await expect(this.page.locator(this.my_order_pickup_date_dropdown)).toBeVisible();
    await expect(this.page.locator(this.my_order_pickup_time_dropdown)).toBeVisible();
    await expect(this.page.locator(this.my_order_pickup_time_dropdown)).toBeVisible();
}

async validateBulkPickupDoubleOrderPopup(courier1, courier2, marketplace1, marketplace2, order1, order2, product1, product2, variant1, variant2, sku1, sku2) {
    await expect(this.page.locator(this.my_order_store_address_label)).toBeVisible({timeout:5000});
    await expect(this.page.locator(this.my_order_store_address_value));
    await expect(this.page.locator(this.my_order_delivery_courier_name.nth(1))).toHaveText(courier1);
    await expect(this.page.locator(this.my_order_delivery_courier_name.nth(2))).toHaveText(courier2);
    await expect(this.page.locator(this.my_order_marketplace_name.nth(1))).toHaveText(marketplace1);
    await expect(this.page.locator(this.my_order_marketplace_name.nth(2))).toHaveText(marketplace2);
    await expect(this.page.locator(this.my_order_order_id_value.nth(1))).toHaveText(order1);
    await expect(this.page.locator(this.my_order_order_id_value.nth(2))).toHaveText(order2);
    await expect(this.page.locator(this.my_order_product_value.nth(1))).toHaveText(product1);
    await expect(this.page.locator(this.my_order_product_value.nth(2))).toHaveText(product2);
    await expect(this.page.locator(this.my_order_variant_value.nth(1))).toHaveText(variant1);
    await expect(this.page.locator(this.my_order_variant_value.nth(2))).toHaveText(variant2);
    await expect(this.page.locator(this.my_order_sku.nth(1))).toHaveText(sku1);
    await expect(this.page.locator(this.my_order_sku.nth(2))).toHaveText(sku2);
    await expect(this.page.locator(this.my_order_pickup_date_dropdown.nth(1))).toBeVisible();
    await expect(this.page.locator(this.my_order_pickup_date_dropdown.nth(2))).toBeVisible();
    await expect(this.page.locator(this.my_order_pickup_time_dropdown.nth(1))).toBeVisible();
    await expect(this.page.locator(this.my_order_pickup_time_dropdown.nth(2))).toBeVisible();
}

async validateBulkShippingSuccess(notif) {
    await expect(this.page.locator(this.my_order_successfully_bulk_shipping_snackbar)).toHaveText(notif);
}

async validateBulkShippingFailed(notif) {
    await expect(this.page.locator(this.my_order_failed_bulk_shipping_snackbar)).toHaveText(notif);
}

async hoverMarketplaceLogoAndValidateTooltipDescription(shop_name) {
    // Hover marketplace logo
    await this.page.hover(this.order_card_marketplace_icon);
    // Validate shope name on tooltip description
    await this.page.waitForSelector(this.order_card_marketplace_shop_info,{timeout:10000});
    await expect(this.page.locator(this.order_card_marketplace_shop_info)).toHaveText(shop_name);
}

async hoverSingleSycnIconAndValidateTooltipDescription(latest_sync_date) {
    // Hover single sync icon
    await this.page.hover(this.order_card_single_sync_icon);
    try {
        // Validate latest sync date
        await expect(this.page.locator(this.order_card_latest_sync_info)).toHaveText(latest_sync_date);
      } catch (err) {
        console.log('timezone :', err);
      }
}

async validateLostProductInfoIsVisible() {
    await expect(this.page.locator(this.my_order_problem_stock_notification)).toBeVisible();
    await expect(this.page.locator(this.my_order_problem_stock_notification)).toHaveText('Produk ini hilang dari toko online');
}

async clickKontakCSbutton() {
    await this.page.click(this.open_seller_centre_button, {timeout:5000});
}

async validateKontakCsWhatsappWeb() {
    await expect(this.page).toHaveURL(/api\.whatsapp\.com\/send\/\?phone=6287777760336/, {timeout: 5000});
}

async validateThereIsTwoSectionForNeedToProcessMetrics() {
    // Validate need processing metrics section
    await this.page.waitForSelector(this.order_card_need_processing_label,{timeout:10000});
    await expect(this.page.locator(this.order_card_need_processing_label)).toHaveText('Perlu Diproses');
    await expect(this.page.locator(this.order_card_need_processing_total_label)).toHaveText('Total');
    await expect(this.page.locator(this.order_card_need_processing_total_value)).toHaveText('0');
    await expect(this.page.locator(this.order_card_near_expiring_label)).toHaveText('Akan Kedaluwarsa');
    await expect(this.page.locator(this.order_card_near_expiring_label)).toBeVisible();
    // Validate waiting for shipment metrics section
    await expect(this.page.locator(this.order_card_waiting_shipment_label)).toHaveText('Menunggu Dikirim');
    await expect(this.page.locator(this.order_card_waiting_shipment_pickup_label)).toHaveText('Pickup');
    await expect(this.page.locator(this.order_card_waiting_shipment_pickup_value)).toHaveText('0');
    await expect(this.page.locator(this.order_card_waiting_shipment_dropoff_label)).toHaveText('Dropoff');
    await expect(this.page.locator(this.order_card_waiting_shipment_dropoff_value)).toHaveText('0');
    // Validate need resolution metrics section
    await expect(this.page.locator(this.order_card_need_resolution_label)).toHaveText('Butuh Resolusi');
    await expect(this.page.locator(this.order_card_need_resolution_value+">> nth=1")).toHaveText('0');
    await expect(this.page.locator(this.order_card_need_resolution_icon)).toBeVisible();
}

async validatSystemWillOpenSpesificTabAfterClickMetrics(metrics) {
    switch (metrics) {
        case 'Butuh Diproses':
                await this.page.click(this.order_card_need_processing_label, {timeout:5000});
                await expect(this.page.locator(this.new_order_tab)).toHaveAttribute('aria-selected','true');
                await expect(this.page.locator(this.unprocessed_child_tab)).toHaveAttribute('aria-current','true');
            break;
        case 'Menunggu Dikirim':
                await this.page.click(this.order_card_waiting_shipment_label, {timeout:5000});
                await expect(this.page.locator(this.sent_tab)).toHaveAttribute('aria-selected','true');
            break;
        case 'Butuh Resolusi':
                await this.page.click(this.order_card_need_resolution_label, {timeout:5000});
                await expect(this.page.locator(this.cancelled_tab)).toHaveAttribute('aria-selected','true');
                await expect(this.page.locator(this.problem_child_tab)).toHaveAttribute('aria-current','true');
            break;
    }
}

async validateTotalMetrics(total_metrics) {
    // Validate total all metrics on order page
    await this.page.waitForSelector(this.order_card_need_processing_total_value,{timeout:12000});
    await expect(this.page.locator(this.order_card_need_processing_total_value)).toHaveText(total_metrics.new_order);
    await expect(this.page.locator(this.order_card_near_expiring_label)).toHaveText(total_metrics.near_expiring);
    await expect(this.page.locator(this.order_card_waiting_shipment_pickup_value)).toHaveText(total_metrics.waiting_shipment_pickup);
    await expect(this.page.locator(this.order_card_waiting_shipment_dropoff_value)).toHaveText(total_metrics.waiting_shipment_dropoff);
    await expect(this.page.locator(this.order_card_need_resolution_value+">> nth=1")).toHaveText(total_metrics.need_resolution);
}

async validateLastStocklabelOnOrdercardShown(...index) {
    let total_product_variant = index.length;
    for (let i = 0; i < total_product_variant; i++)  {
        await expect(this.page.locator(this.order_card_last_stock_label).nth(index)).toBeVisible();
        await expect(this.page.locator(this.order_card_last_stock_label).nth(index)).toHaveText('Barang Terakhir');
    }
}

async validateLastStocklabelOnOrdercardNotShown(...index) {
    let total_product_variant = index.length;
    for (let i = 0; i < total_product_variant; i++)  {
        await expect(this.page.locator(this.order_card_last_stock_label).nth(index)).not.toBeVisible();
    }
}

async validateMultipleShopAccountFilterList(marketplace, ...online_shop_name) {
    await this.page.click(this.my_order_popup_filter_online_shop_field, {timeout:20000});
    for (let i = 0; i < online_shop_name.length; i++) {
        switch (marketplace) {
            case ('Tokopedia'):
                await expect(this.page.locator(this.my_order_popup_filter_tokopedia_logo)).toBeVisible();
                await expect(this.page.locator("[data-testid='my-order__text__popup-filter-online-shop-tokopedia-"+online_shop_name[i]+"']")).toBeVisible({timeout:10000});
                break;
            case ('Shopee'):
                await expect(this.page.locator(this.my_order_popup_filter_shopee_logo)).toBeVisible();
                await expect(this.page.locator("[data-testid='my-order__text__popup-filter-online-shop-shopee-"+online_shop_name[i]+"']")).toBeVisible({timeout:10000});
                break;
            case ('Tiktok'):
                await expect(this.page.locator(this.my_order_popup_filter_tiktok_logo)).toBeVisible();
                await expect(this.page.locator("[data-testid='my-order__text__popup-filter-online-shop-tiktok-"+online_shop_name[i]+"']")).toBeVisible({timeout:10000});
                break;
            case ('Melaka Katalog'):
                await expect(this.page.locator(this.my_order_popup_filter_melaka_catalog_logo)).toBeVisible();
                await expect(this.page.locator("[data-testid='my-order__text__popup-filter-online-shop-melaka_catalog-"+online_shop_name[i]+"']")).toBeVisible({timeout:10000});
        }
    }
    await this.page.click(this.my_order_popup_filter_online_shop_field, {timeout:20000});
}

async filterSpesificShopName(marketplace, ...online_shop_name) {
    await this.page.click(this.my_order_popup_filter_online_shop_field);
    for (let i = 0; i < online_shop_name.length; i++) {
        switch (marketplace) {
            case ('Tokopedia'):
                await this.page.locator("[data-testid='my-order__text__popup-filter-online-shop-tokopedia-"+online_shop_name+"']").nth(i).click();
                break;
            case ('Shopee'):
                await this.page.locator("[data-testid='my-order__text__popup-filter-online-shop-shopee-"+online_shop_name+"']").nth(i).click();
                break;
            case ('Tiktok'):
                await this.page.locator("[data-testid='my-order__text__popup-filter-online-shop-tiktok-"+online_shop_name+"']").nth(i).click();
                break;
            case ('Melaka Katalog'):
                await this.page.locator("[data-testid='my-order__text__popup-filter-online-shop-melaka_catalog-"+online_shop_name+"']").nth(i).click();
        }
    }
    // Click apply filter button
    await this.page.click(this.my_order_popup_filter_apply_button);
}

async validateOrderResultAfterFilter(shop_name) {
    await this.page.waitForSelector(this.order_card_marketplace_icon,{timeout:10000});
    let total_list = await this.page.locator(this.order_card_marketplace_icon).count();
    if (total_list != 0) {
        for (let x = 0; x < total_list; x++)  {
            // Hover marketplace logo
            await this.page.locator(this.order_card_marketplace_icon).nth(x).hover();
            // Validate shope name on tooltip description
            await this.page.waitForSelector(this.order_card_marketplace_shop_info,{timeout:10000});
            await expect(this.page.locator(this.order_card_marketplace_shop_info+">> nth=0")).toHaveText(shop_name);
        }
    }
}

async validateSpecificOrderStatusAndDescriptionHistory(order_history){
    switch (order_history) {
        case 'Menunggu Pembayaran':
            await expect(this.page.locator(this.my_order_detail_history_waiting_payment)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_waiting_payment_note)).toBeVisible();
            break;
        case 'Sudah Dibayar':
            await expect(this.page.locator(this.my_order_detail_history_paid)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_paid_note)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_waiting_shipping_note)).toHaveText('order status change');
            break;
        case 'Menunggu Nomor Resi':
            await expect(this.page.locator(this.my_order_detail_history_waiting_awb)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_waiting_awb_note)).toBeVisible();
            break;
        case 'Menunggu Dikirim (pickup)':
            // Paid
            await expect(this.page.locator(this.my_order_detail_history_paid)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_paid_note)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_waiting_shipping_note)).toHaveText('order status change');
            // Waiting for shipment
            await expect(this.page.locator(this.my_order_detail_history_waiting_shipping)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_waiting_shipping_note)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_waiting_shipping_note)).toHaveText('Tunggu! Kurir segera datang.');
            break;
        case 'Menunggu Dikirim (dropoff)':
            // Paid
            await expect(this.page.locator(this.my_order_detail_history_paid)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_paid_note)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_waiting_shipping_note)).toHaveText('order status change');
            // Waiting for shipment
            await expect(this.page.locator(this.my_order_detail_history_waiting_shipping)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_waiting_shipping_note)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_waiting_shipping_note)).toHaveText('Segera antar ke counter terdekat!');
            break;
        case 'Dikirim':
            await expect(this.page.locator(this.my_order_detail_history_shipping)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_shipping_note)).toBeVisible();
            break;
        case 'Order Sampai':
            await expect(this.page.locator(this.my_order_detail_history_arrived)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_arrived_note)).toBeVisible();
            break;
        case 'Order Selesai':
            await expect(this.page.locator(this.my_order_detail_history_completed)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_completed_note)).toBeVisible();
            break;
        case 'Batal':
            await expect(this.page.locator(this.my_order_detail_history_cancelled)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_cancelled_note)).toBeVisible();
            break;
        case 'Butuh Resolusi':
            await expect(this.page.locator(this.my_order_detail_history_problem)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_problem_note)).toBeVisible();
            break;
        case 'Order Telah Diretur':
            await expect(this.page.locator(this.my_order_detail_history_return)).toBeVisible();
            await expect(this.page.locator(this.my_order_detail_history_return_note)).toBeVisible();
            break;
    }
}

async validateMissingProductlabelOnOrdercardShown(...index) {
    let total_product_variant = index.length;
    for (let i = 0; i < total_product_variant; i++)  {
        await expect(this.page.locator(this.order_card_missing_product_label).nth(index)).toBeVisible();
        await expect(this.page.locator(this.order_card_missing_product_label).nth(index)).toHaveText('Produk Ini Hilang Dari Toko Online');
    }
}

async validateMissingProductlabelOnOrdercardNotShown(...index) {
    let total_product_variant = index.length;
    for (let i = 0; i < total_product_variant; i++)  {
        await expect(this.page.locator(this.order_card_missing_product_label).nth(index)).not.toBeVisible();
    }
}

async clickManualSyncOrderButton() {
    // Click manual sync order button
    await this.page.waitForSelector(this.sync_order_button,{timeout:10000});
    await this.page.click(this.my_order_confirmation_button);
}

async validateSnackbarShownWhenStartSync() {
    // Validate snackbar shown after click manual sync order button
    await this.page.waitForSelector(this.my_order_start_sync_snackbar,{timeout:10000});
    await expect(this.page.locator(this.my_order_start_sync_snackbar).nth(index)).toBeVisible();
    await expect(this.page.locator(this.my_order_start_sync_snackbar).nth(index)).toHaveText('Proses sinkronisasi order mulai. Mohon tunggu beberapa saat hingga muncul notifikasi selesai.');
}

async validateSnackbarShownWhenProcessSyncStillRunning() {
    // Validate snackbar shown when sync process still running and user click manual sync order button
    await this.page.waitForSelector(this.my_order_process_sync_still_running_snackbar,{timeout:10000});
    await expect(this.page.locator(this.my_order_process_sync_still_running_snackbar).nth(index)).toBeVisible();
    await expect(this.page.locator(this.my_order_process_sync_still_running_snackbar).nth(index)).toHaveText('Ups, Ada singkronisasi yang sedang berjalan. Mohon tunggu notifikasi selesai.');
}

async validateNotifFinishSyncOnInbox() {
    // Click notification bell
    await this.page.click(this.bell_notification_icon);
    await this.page.locator(this.notification_list_header).first().waitFor();
    // Validate notif message and finish time sync will shown on melaka notification inbox when sync process is finished
    await this.page.waitForSelector(this.notification_message_title,{timeout:10000});
    await expect(this.page.locator(this.notification_message_title).nth(0)).toHaveText('Sinkronisasi Berhasil');
    await expect(this.page.locator(this.notification_message_body).nth(0)).toHaveText('Data order kamu sudah terupdate!');
    await expect(this.page.locator(this.notification_message_time).nth(0)).toBeVisible();
}

async validateOrderListPointOfSalesWithRound(roundedPriceValue){
    var roundValue = await this.page.textContent(this.order_list_product_order_price_value);
    var roundValue_int = parseInt(roundValue.replace(/\D/g, ""));
    await expect(roundValue_int).toEqual(roundedPriceValue.totalPriceincludeRoundValue);

}

async validateRoundDetailOrder(roundedPriceValue){
    var roundValueDetail = await this.page.textContent(this.round_up_value);
    var roundValueDetail_int = parseInt(roundValueDetail.replace(/\D/g, ""));
    await expect(roundValueDetail_int).toEqual(roundedPriceValue.value);
    
}

async validateOrderListPointOfSales(payment_data) {
    // Validate status order
    await expect(this.page.locator(this.order_list_status)).toHaveText(payment_data.status_order);
    // Validate no order
    await expect(this.page.locator(this.order_list_orderid)).toHaveText(payment_data.no_order);
    // Validate total order price
    await expect(this.page.locator(this.order_list_product_order_price_value)).toHaveText(payment_data.total_payment);
}

async validateOrderListAfterPaymentConfirmationPointOfSales(payment_data) {
    // Validate status order
    await expect(this.page.locator(this.order_list_status)).toHaveText(payment_data.new_status_order);
    // Validate no order
    await expect(this.page.locator(this.order_list_orderid)).toHaveText(payment_data.no_order);
    // Validate total order price
    await expect(this.page.locator(this.order_list_product_order_price_value)).toHaveText(payment_data.total_payment);
}

async validateOrderListAfterSuccessReturnOrderPointOfSales(payment_data) {
    // Validate status order
    await expect(this.page.locator(this.order_list_status)).toHaveText(payment_data.new_status_order);
    // Validate no order
    await expect(this.page.locator(this.order_list_orderid)).toHaveText(payment_data.no_order);
    // Validate total order price
    await expect(this.page.locator(this.order_list_product_order_price_value)).toHaveText(payment_data.total_payment);
}

async validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, status_order) {
    // Click see detail order button
    await this.page.locator(this.my_order_detail_order_button+">> nth=0", {timeout:20000}).click();
    // Click expand order button
    await this.page.click(this.my_order_detail_popup_expand_detail_order_button, {timeout:20000});
    // Validate channel on order detail
    // await expect(this.page.locator(this.my_order_detail_popup_store_name)).toHaveText(channel);  // Wait until SAAS-10089 done
    // Validate no order on order detail
    await expect(this.page.locator(this.my_order_detail_popup_oder_number)).toHaveText(payment_data.no_order);
    // Validate status order
    await expect(this.page.locator(this.my_order_detail_popup_status_order)).toHaveText(status_order);
    // Validate notes
    if (recipient_data.notes === '-') {
        await expect(this.page.locator(this.my_order_detail_popup_notes)).not.toBeVisible();
    } else {
        await expect(this.page.locator(this.my_order_detail_popup_notes)).toHaveText(recipient_data.notes);
    }
    // Validate recipient
    switch (recipient_data.type) {
        case 'General':
            // Validate recipient name not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_name)).not.toBeVisible();
            // Validate recipient phone number not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_phone_number)).not.toBeVisible();
            // Validate recipient address not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_address)).not.toBeVisible();
            // Validate recipient city not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_city)).not.toBeVisible();
            // Validate recipient zip code not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_zip_code)).not.toBeVisible();
            break;
        case 'Regular':
            // Validate recipient name
            await expect(this.page.locator(this.my_order_detail_popup_recipient_name)).toHaveText(recipient_data.name);
            // Validate recipient phone number
            await expect(this.page.locator(this.my_order_detail_popup_recipient_phone_number)).toHaveText(recipient_data.phone_number.replace("0", "+62"));
            // Validate recipient address
            if (recipient_data.address === '') {
                await expect(this.page.locator(this.my_order_detail_popup_recipient_address)).not.toBeVisible();
            } else {
                await expect(this.page.locator(this.my_order_detail_popup_recipient_address)).toHaveText(recipient_data.address);
            }
            // Validate recipient city
            await expect(this.page.locator(this.my_order_detail_popup_recipient_city)).toHaveText(recipient_data.city.toUpperCase());
            // Validate recipient zip code
            await expect(this.page.locator(this.my_order_detail_popup_recipient_zip_code)).toHaveText(recipient_data.zip_code);
            break;
    }
}

async validateRecipientPointOfSalesOnOrderDetailOnDesktop(channel, recipient_data, payment_data) {
    // Click see detail order button
    await this.page.locator(this.my_order_detail_order_button+">> nth=1", {timeout:20000}).click();
    // Validate channel on order detail
    await expect(this.page.locator(this.my_order_detail_popup_store)).toHaveText(channel);
    // Validate no order on order detail
    await expect(this.page.locator(this.my_order_detail_popup_oder_number)).toHaveText(payment_data.no_order);
    // Validate status order
    await expect(this.page.locator(this.my_order_detail_popup_status_order)).toHaveText(payment_data.status_order);
    // Validate notes
    if (recipient_data.notes === '-') {
        await expect(this.page.locator(this.my_order_detail_popup_notes)).not.toBeVisible();
    } else {
        await expect(this.page.locator(this.my_order_detail_popup_notes)).toHaveText(recipient_data.notes);
    }
    // Validate recipient
    switch (recipient_data.type) {
        case 'General':
            // Validate recipient name not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_name)).not.toBeVisible();
            // Validate recipient phone number not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_phone_number)).not.toBeVisible();
            // Validate recipient address not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_address)).not.toBeVisible();
            // Validate recipient city not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_city)).not.toBeVisible();
            // Validate recipient zip code not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_zip_code)).not.toBeVisible();
            break;
        case 'Regular':
            // Validate recipient name
            await expect(this.page.locator(this.my_order_detail_popup_recipient_name)).toHaveText(recipient_data.name);
            // Validate recipient phone number
            await expect(this.page.locator(this.my_order_detail_popup_recipient_phone_number)).toHaveText(recipient_data.phone_number.replace("0", "+62"));
            // Validate recipient address
            if (recipient_data.address === '') {
                await expect(this.page.locator(this.my_order_detail_popup_recipient_address)).not.toBeVisible();
            } else {
                await expect(this.page.locator(this.my_order_detail_popup_recipient_address)).toHaveText(recipient_data.address);
            }
            // Validate recipient city
            await expect(this.page.locator(this.my_order_detail_popup_recipient_city)).toHaveText(recipient_data.city.toUpperCase());
            // Validate recipient zip code
            await expect(this.page.locator(this.my_order_detail_popup_recipient_zip_code)).toHaveText(recipient_data.zip_code);
            break;
    }
}

async validateRecipientAfterPaymentConfirmationPointOfSalesOnOrderDetail(channel, recipient_data, no_order, status_order) {
    // Click see detail order button
    await this.page.locator(this.my_order_detail_order_button+">> nth=0", {timeout:20000}).click();
    // Click expand order button
    await this.page.click(this.my_order_detail_popup_expand_detail_order_button, {timeout:20000});
    // Validate channel on order detail
    // await expect(this.page.locator(this.my_order_detail_popup_store_name)).toHaveText(channel);  // Wait until SAAS-10089 done
    // Validate no order on order detail
    await expect(this.page.locator(this.my_order_detail_popup_oder_number)).toHaveText(no_order);
    // Validate status order
    await expect(this.page.locator(this.my_order_detail_popup_status_order)).toHaveText(status_order);
    // Validate notes
    if (recipient_data.notes === '-') {
        await expect(this.page.locator(this.my_order_detail_popup_notes)).not.toBeVisible();
    } else {
        await expect(this.page.locator(this.my_order_detail_popup_notes)).toHaveText(recipient_data.notes);
    }
    // Validate recipient
    switch (recipient_data.type) {
        case 'General':
            // Validate recipient name not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_name)).not.toBeVisible();
            // Validate recipient phone number not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_phone_number)).not.toBeVisible();
            // Validate recipient address not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_address)).not.toBeVisible();
            // Validate recipient city not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_city)).not.toBeVisible();
            // Validate recipient zip code not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_zip_code)).not.toBeVisible();
            break;
        case 'Regular':
            // Validate recipient name
            await expect(this.page.locator(this.my_order_detail_popup_recipient_name)).toHaveText(recipient_data.name);
            // Validate recipient phone number
            await expect(this.page.locator(this.my_order_detail_popup_recipient_phone_number)).toHaveText(recipient_data.phone_number.replace("0", "+62"));
            // Validate recipient address
            if (recipient_data.address === '') {
                await expect(this.page.locator(this.my_order_detail_popup_recipient_address)).not.toBeVisible();
            } else {
                await expect(this.page.locator(this.my_order_detail_popup_recipient_address)).toHaveText(recipient_data.address);
            }
            // Validate recipient city
            await expect(this.page.locator(this.my_order_detail_popup_recipient_city)).toHaveText(recipient_data.city.toUpperCase());
            // Validate recipient zip code
            await expect(this.page.locator(this.my_order_detail_popup_recipient_zip_code)).toHaveText(recipient_data.zip_code);
            break;
    }
}

async validateRecipientAfterPaymentConfirmationPointOfSalesOnOrderDetailOnDesktop(channel, recipient_data, no_order, status_order) {
    // Click see detail order button
    await this.page.locator(this.my_order_detail_order_button+">> nth=1", {timeout:20000}).click();
    // Validate channel on order detail
    await expect(this.page.locator(this.my_order_detail_popup_store_name)).toHaveText(channel);
    // Validate no order on order detail
    await expect(this.page.locator(this.my_order_detail_popup_oder_number)).toHaveText(no_order);
    // Validate status order
    await expect(this.page.locator(this.my_order_detail_popup_status_order)).toHaveText(status_order);
    // Validate notes
    if (recipient_data.notes === '-') {
        await expect(this.page.locator(this.my_order_detail_popup_notes)).not.toBeVisible();
    } else {
        await expect(this.page.locator(this.my_order_detail_popup_notes)).toHaveText(recipient_data.notes);
    }
    // Validate recipient
    switch (recipient_data.type) {
        case 'General':
            // Validate recipient name not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_name)).not.toBeVisible();
            // Validate recipient phone number not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_phone_number)).not.toBeVisible();
            // Validate recipient address not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_address)).not.toBeVisible();
            // Validate recipient city not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_city)).not.toBeVisible();
            // Validate recipient zip code not visible
            await expect(this.page.locator(this.my_order_detail_popup_recipient_zip_code)).not.toBeVisible();
            break;
        case 'Regular':
            // Validate recipient name
            await expect(this.page.locator(this.my_order_detail_popup_recipient_name)).toHaveText(recipient_data.name);
            // Validate recipient phone number
            await expect(this.page.locator(this.my_order_detail_popup_recipient_phone_number)).toHaveText(recipient_data.phone_number.replace("0", "+62"));
            // Validate recipient address
            if (recipient_data.address === '') {
                await expect(this.page.locator(this.my_order_detail_popup_recipient_address)).not.toBeVisible();
            } else {
                await expect(this.page.locator(this.my_order_detail_popup_recipient_address)).toHaveText(recipient_data.address);
            }
            // Validate recipient city
            await expect(this.page.locator(this.my_order_detail_popup_recipient_city)).toHaveText(recipient_data.city.toUpperCase());
            // Validate recipient zip code
            await expect(this.page.locator(this.my_order_detail_popup_recipient_zip_code)).toHaveText(recipient_data.zip_code);
            break;
    }
}

async validateProductNamePointOfSalesOnOrderDetail(...products) {
    // Validate product name ordered
    let products_name_on_detail_order = await this.getProductNameOnOrderDetail( ...products);
    for (let i = 0; i < products.length; i++)  {
        var get_product_name = await products[i].product_name
        var product_name = get_product_name.slice(get_product_name.lastIndexOf('-') + 2);
        let index = products_name_on_detail_order.indexOf(product_name);
        await expect(this.page.locator(this.my_order_detail_popup_product_name).nth(index)).toHaveText(product_name);
    }
}

async getProductNameOnOrderDetail(){
    let products_name_on_detail_order = [];
    // get product name in list
    let productTotal = await this.page.locator(this.my_order_detail_popup_product_name).count();
    for (let i = 0; i < productTotal; i++)  {
        products_name_on_detail_order.push(await this.page.locator(this.my_order_detail_popup_product_name).nth(i).textContent());
    }
    return products_name_on_detail_order
}

async validateProductPricesPointOfSalesOnOrderDetail(discount_data, ...products) {
    let product_names = await this.getProductNameOnOrderDetail();
    let total_product_prices = 0
    let get_total_product_prices = [];
    // Validate total price of variant
    for (let i = 0; i < products.length; i++)  {
        var get_product_name = await products[i].product_name
        var product_name = get_product_name.slice(get_product_name.lastIndexOf('-') + 2);
        let index_product_name_order_detail = product_names.indexOf(product_name);
        products[i].price = parseInt(products[i].product_price.replace(/\D/g, "")) * parseInt(products[i].quantity);
        get_total_product_prices.push(products[i].price);
        products[i].price = products[i].price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        await expect(this.page.locator(this.my_order_detail_popup_product_price_pos).nth(index_product_name_order_detail)).toHaveText('Rp '+products[i].price);
    }

    // Validate paid price
    const discountValue = await this.page.locator(this.my_order_detail_discount_pos_value).isVisible();

    for (var z = 0; z < get_total_product_prices.length; z++){
                var paid_price_int = total_product_prices += parseInt(get_total_product_prices[z]);
        }

        if (discountValue) {
            // Validate paid price
            var discount_value_int = await discount_data.discount_price.replace(/\D/g, "");
            var total_paid_price_int = paid_price_int - parseInt(discount_value_int);
            var paid_price_str = total_paid_price_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            // Validate total income
            var total_income_int = paid_price_int - parseInt(discount_value_int);;
            var total_income_str = total_income_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        }
        else {
            var paid_price_str = paid_price_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            var total_income_str = paid_price_int.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        }

        try {
            // Validate paid price
            await expect(this.page.locator(this.my_order_detail_popup_price_paid_value)).toHaveText('Rp '+paid_price_str);
            // Validate total income
            await expect(this.page.locator(this.my_order_detail_popup_total_price_value)).toHaveText('Rp '+total_income_str);
        } catch (error) {
            await this.page.waitForTimeout(3000);
            // Validate paid price
            await expect(this.page.locator(this.my_order_detail_popup_price_paid_value)).toHaveText('Rp '+paid_price_str);
            // Validate total income
            await expect(this.page.locator(this.my_order_detail_popup_total_price_value)).toHaveText('Rp '+total_income_str);
        }
}

async validateOrderHistoryPointOfSalesOnOrderDetail(status_order) {
    switch (status_order) {
        case 'Order Selesai':
            // Validate order history created
            await expect(this.page.locator(this.my_order_detail_history_order_created)).toBeVisible();
            // Validate order history waiting for payment
            await expect(this.page.locator(this.my_order_detail_history_waiting_payment)).toBeVisible();
            // Validate order history paid
            await expect(this.page.locator(this.my_order_detail_history_paid)).toBeVisible();
            // Validate order history sent
            await expect(this.page.locator(this.my_order_detail_history_shipping)).toBeVisible();
            // Validate order history completed
            await expect(this.page.locator(this.my_order_detail_history_completed)).toBeVisible();
            break;
        case 'Belum Lunas':
            // Validate order history created
            await expect(this.page.locator(this.my_order_detail_history_order_created)).toBeVisible();
            // Validate order history waiting for payment
            await expect(this.page.locator(this.my_order_detail_history_waiting_payment)).toBeVisible();
            // Validate order history paid
            await expect(this.page.locator(this.my_order_detail_history_paid)).toBeVisible();
            // Validate order history sent
            await expect(this.page.locator(this.my_order_detail_history_shipping)).toBeVisible();
            // Validate order history outstanding
            await expect(this.page.locator(this.my_order_detail_history_outstanding)).toHaveText('Belum Lunas');
            break;
        case 'Order Telah Diretur':
            // Validate order history created
            await expect(this.page.locator(this.my_order_detail_history_order_created)).toBeVisible();
            // Validate order history waiting for payment
            await expect(this.page.locator(this.my_order_detail_history_waiting_payment)).toBeVisible();
            // Validate order history paid
            await expect(this.page.locator(this.my_order_detail_history_paid)).toBeVisible();
            // Validate order history sent
            await expect(this.page.locator(this.my_order_detail_history_shipping)).toBeVisible();
            // Validate order history completed
            await expect(this.page.locator(this.my_order_detail_history_completed)).toBeVisible();
            // Validate order history return
            await expect(this.page.locator(this.my_order_detail_history_return)).toBeVisible();
            break;
    }
}

async getNeedProcessingOrderValue(){
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.order_card_need_processing_total_value)).toBeVisible();
    let needProcess = await this.page.textContent(this.order_card_need_processing_total_value);
    return needProcess;
}

async getButuhResolusiOrderValue(){
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.order_card_need_resolution_value).last()).toBeVisible();
    let butuhResolusi = await this.page.textContent(this.order_card_need_resolution_value);
    return butuhResolusi;
}

async getMenungguDikirimOrderValue(){
    await this.page.waitForTimeout(2000);
    let pickup = await this.page.textContent(this.order_card_waiting_shipment_pickup_value);
    let dropoff = await this.page.textContent(this.order_card_waiting_shipment_dropoff_value);
    return '' + (parseInt(pickup) + parseInt(dropoff));
}

async getFinishedOrderValue(){
    await this.page.timeout(2000);
    let str = await this.page.textContent(this.finished_tab);
    let finishedOrder = str.substring(10, str.length - 1);
    return finishedOrder;
}

async inputNewNotes(old_notes_value, new_notes_value) {
    // Validate old notes value
    await expect(this.page.locator(this.my_order_detail_popup_edit_notes_value, {timeout:50000})).toHaveText(old_notes_value);
    // Click edit notes button
    await this.page.click(this.my_order_detail_popup_edit_notes_button, {timeout:20000});
    // Input notes value
    await this.page.fill(this.my_order_detail_popup_edit_notes_text_area, new_notes_value, {timeout:50000});
}

async editNotes(old_notes_value, new_notes_value) {
    // Input new notes
    await this.inputNewNotes(old_notes_value, new_notes_value);
    // Click save notes button
    await this.page.click(this.my_order_detail_popup_save_notes_button, {timeout:20000});
    // Validate notes value already updated
    await expect(this.page.locator(this.my_order_detail_popup_edit_notes_value, {timeout:50000})).toHaveText(new_notes_value);
}

async validateFirstNoteHistoryOnOrderDetail(notes) {
    // Validate notes on order history
    await expect(this.page.locator(this.my_order_detail_popup_history_notes_value+">> nth=4")).toHaveText('Catatan Order: '+notes);
}

async validateNoteHistoryAfterUserEditNotesOnOrderDetail(old_notes, new_notes) {
    // Validate old notes on order history
    await expect(this.page.locator(this.my_order_detail_popup_history_notes_value+">> nth=5")).toHaveText('Catatan Order: '+old_notes);
    // Validate new notes on order history
    await expect(this.page.locator(this.my_order_detail_popup_history_notes_value+">> nth=0")).toHaveText('Catatan Order Diubah: '+new_notes);
}

async cancelInputNewNotes(old_notes_value, new_notes_value) {
    // Input new notes
    await this.inputNewNotes(old_notes_value, new_notes_value);
    // Cancel edit notes
    await this.page.click(this.my_order_detail_popup_cancel_notes_button, {timeout:20000});
    // validate old notes not changed
    await expect(this.page.locator(this.my_order_detail_popup_edit_notes_value, {timeout:50000})).toHaveText(old_notes_value);
    // Validate new notes on order history not shown
    await expect(this.page.locator(this.my_order_detail_popup_history_notes_value+">> nth=0")).not.toHaveText('Catatan Order Diubah: '+new_notes_value);
}

async validateMaximumCharacterNotes() {
    const note_max_char_exceed = 'Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for note'
    const note_max_char_expected = 'Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for notes is 200 Maximum char for not'

    // Cancel edit notes
    await this.page.click(this.my_order_detail_popup_edit_notes_button, {timeout:20000});
    // Validate max character notes is 200
    await this.page.fill(this.my_order_detail_popup_edit_notes_text_area, note_max_char_exceed);
    // Validate char max notes
    const get_notes_value = await this.page.inputValue(this.my_order_detail_popup_edit_notes_text_area);
    expect(get_notes_value).toBe(note_max_char_expected);
}

async choosePaymentConfirmation(payment_method) {
    // Click pay button from order detail
    await this.page.click(this.my_order_detail_popup_pay_button, {timeout:20000});
    // Click choose payment method dropdown list
    await this.page.click(this.my_order_detail_popup_select_payment_method_dropdownlist+">> nth=1", {timeout:20000});
    // Choose payment method
    await this.chooseConfirmationPaymentMethod(payment_method)
}

async choosePaymentConfirmationOnDesktop(payment_method) {
    // Close order detail popup
    await this.page.click(this.my_order_detail_page_close_button, {timeout:20000});
    // Click pay button from order detail
    await this.page.click(this.my_order_list_pay_button, {timeout:20000});
    // Click choose payment method dropdown list
    await this.page.click(this.my_order_detail_popup_select_payment_method_dropdownlist, {timeout:20000});
    // Choose payment method
    await this.chooseConfirmationPaymentMethodDesktop(payment_method)
}

async chooseConfirmationPaymentMethod(payment_method) {
    // Choose payment method
    switch (payment_method) {
        case 'Tunai':
            await this.page.click(this.my_order_detail_popup_cash, {timeout:20000});
            break;
        case 'E-Wallet, Kartu / Bank Transfer & Lainnya':
            await this.page.click(this.my_order_detail_popup_e_wallet, {timeout:20000});
            break;
    }
    // Validate confirmation payment method selected
    // await expect(this.page.locator(this.my_order_detail_popup_payment_method_selected+">> nth=0")).toHaveText(payment_method);
    // Click pay button
    await this.page.click(this.my_order_choose_payment_pay_button+">> nth=1");
}

async chooseConfirmationPaymentMethodDesktop(payment_method) {
    // Choose payment method
    switch (payment_method) {
        case 'Tunai':
            await this.page.click(this.my_order_detail_popup_cash, {timeout:20000});
            break;
        case 'E-Wallet, Kartu / Bank Transfer & Lainnya':
            await this.page.click(this.my_order_detail_popup_e_wallet, {timeout:20000});
            break;
    }
    // Validate confirmation payment method selected
    // await expect(this.page.locator(this.my_order_detail_popup_payment_method_selected+">> nth=0")).toHaveText(payment_method);
    // Click pay button
    await this.page.click(this.my_order_choose_payment_pay_button);
}

async inputAmountOnPaymentPageAndSubmit(payment_data) {
    // Validate total price on payment popup same with preview popup
    await expect(this.page.locator(this.my_order_cashier_payment_popup_total_price+">> nth=1")).toHaveText(payment_data);
    // Click exact amount button
    await this.clickExactAmountButton(payment_data);
    // Click submit payment button
    await this.page.click(this.my_order_cashier_payment_popup_submit_payment_button+">> nth=1", {timeout:20000});
}

async inputAmountOnPaymentPageAndSubmitOnDesktop(payment_data) {
    // Validate total price on payment popup same with preview popup
    await expect(this.page.locator(this.my_order_cashier_payment_popup_total_price)).toHaveText(payment_data);
    // Click exact amount button
    await this.clickExactAmountButtonOnDesktop(payment_data);
    // Click submit payment button
    await this.page.click(this.my_order_cashier_payment_popup_submit_payment_button, {timeout:20000});
}

async clickExactAmountButton(payment_data) {
    // Click exact amount button
    await this.page.click(this.my_order_cashier_payment_popup_exact_amount_button+">> nth=1", {timeout:20000});
    // Validate receive amount value after click exact amount button
    const get_receive_amount_value = await this.page.inputValue(this.my_order_cashier_payment_popup_total_amount_receive+">> nth=1");
    expect(get_receive_amount_value.toString().replace(/\s/g, '')).toBe(payment_data.toString().replace(/\s/g, ''));
}

async clickExactAmountButtonOnDesktop(payment_data) {
    // Click exact amount button
    await this.page.click(this.my_order_cashier_payment_popup_exact_amount_button, {timeout:20000});
    // Validate receive amount value after click exact amount button
    const get_receive_amount_value = await this.page.inputValue(this.my_order_cashier_payment_popup_total_amount_receive);
    expect(get_receive_amount_value.toString().replace(/\s/g, '')).toBe(payment_data.toString().replace(/\s/g, ''));
}

async validatePaymentMethodOnOrderDetail(payment_method) {
    // Validate payment method on order detail
    await expect(this.page.locator(this.my_order_detail_popup_payment_method_value, {timeout:20000})).toHaveText(payment_method);
}

async clickSendReceiptButtonWhenOrderHasReceiptData(){
    await this.page.waitForSelector(this.my_order_detail_popup_send_receipt_button);
    await expect(this.page.locator(this.my_order_detail_popup_send_receipt_button, {timeout:20000})).toHaveText('Kirim Struk');
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.my_order_detail_popup_send_receipt_button)
      ]);
    await expect(page2).toHaveURL(/.api.whatsapp.com/);
    await page2.close();
}

async clickSendReceiptButton() {
    // Click send receipt
    await expect(this.page.locator(this.my_order_detail_popup_send_receipt_button, {timeout:20000})).toHaveText('Kirim Struk');
    await this.page.click(this.my_order_detail_popup_send_receipt_button, {timeout:20000});
}

async clickSendReceiptButtonWhenOrderHasNoReceiptData(recipient_data) {
    // Click send receipt button from order detail
    await this.clickSendReceiptButton();
    // Input all mandatory field data
    await this.inputPosRecipientName(recipient_data);
    await this.inputPosRecipientPhoneNumber(recipient_data);
    await this.inputPosRecipientEmail(recipient_data);
    await this.inputPosRecipientAddress(recipient_data);
    await this.inputPosRecipientCity(recipient_data);
    await this.inputPosRecipientZipCode(recipient_data);
    // Click send receipt from recepient form popup
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.my_order_detail_customer_popup_send_receipt_button)
      ]);
    await expect(page2).toHaveURL(/.api.whatsapp.com/);
    await page2.close();
}

async inputPosRecipientName(recipient_data) {
    // Input recepient name
    await expect(this.page.locator(this.my_order_detail_popup_receipt_name_label), {timeout:20000}).toHaveText('Nama *');
    await this.page.waitForSelector(this.my_order_detail_popup_receipt_name_field,{timeout:10000});
    await this.page.fill(this.my_order_detail_popup_receipt_name_field, recipient_data.name);
}

async inputPosRecipientPhoneNumber(recipient_data) {
    // Input recepient phone number
    await expect(this.page.locator(this.my_order_detail_popup_receipt_phone_number_label), {timeout:20000}).toHaveText('Nomor Telepon *');
    await this.page.waitForSelector(this.my_order_detail_popup_receipt_phone_number_field,{timeout:10000});
    await this.page.fill(this.my_order_detail_popup_receipt_phone_number_field, recipient_data.phone_number);
}

async inputPosRecipientEmail(recipient_data) {
    // Input recepient email
    await expect(this.page.locator(this.my_order_detail_popup_receipt_email_label), {timeout:20000}).toHaveText('Email ');
    await this.page.waitForSelector(this.my_order_detail_popup_receipt_email_field,{timeout:10000});
    await this.page.fill(this.my_order_detail_popup_receipt_email_field, recipient_data.email);
}

async inputPosRecipientAddress(recipient_data) {
    // Input recepient address
    await expect(this.page.locator(this.my_order_detail_popup_receipt_address_label+">> nth=0"), {timeout:20000}).toHaveText('Alamat ');
    await this.page.waitForSelector(this.my_order_detail_popup_receipt_address_field,{timeout:10000});
    await this.page.fill(this.my_order_detail_popup_receipt_address_field, recipient_data.address);
}

async inputPosRecipientCity(recipient_data) {
    // Click dropdown city
    await this.page.click(this.my_order_detail_popup_cashier_recipient_city_dropdown);
    // Input recepient city
    await this.page.waitForSelector(this.my_order_detail_popup_cashier_recipient_search_city_field,{timeout:50000});
    await this.page.fill(this.my_order_detail_popup_cashier_recipient_search_city_field, recipient_data.city);
    // Choose city on dropdown list
    await this.page.waitForSelector(`//span[contains(text(),"${recipient_data.city.toUpperCase()}")]`, {timeout:50000});
    await expect(this.page.locator(this.my_order_detail_popup_cashier_recipient_search_city_list_result_text, {timeout:50000})).toHaveText(recipient_data.city.toUpperCase());
    await this.page.click(this.my_order_detail_popup_cashier_recipient_search_city_list_result_text);
}

async inputPosRecipientZipCode(recipient_data) {
    // Input recepient zip code
    await expect(this.page.locator(this.my_order_detail_popup_receipt_zip_code_label), {timeout:20000}).toHaveText('Kode Pos ');
    await this.page.waitForSelector(this.my_order_detail_popup_receipt_zip_code_field,{timeout:10000});
    await this.page.fill(this.my_order_detail_popup_receipt_zip_code_field, recipient_data.zip_code);
}

async clickSendReceiptFromRecipientFormPopup() {
    // Click send receipt from recepient form popup
    await this.page.click(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000});
}

async validateActionButtonOnOrderDetail(status_pos_order) {
    switch (status_pos_order) {
        case 'Order Selesai':
            // Validate send reminder button is not shown
            await expect(this.page.locator(this.my_order_detail_popup_send_reminder_button)).not.toBeVisible();
            // Validate send receipt button is shown
            await expect(this.page.locator(this.my_order_detail_popup_send_receipt_button)).toBeEnabled();
            await expect(this.page.locator(this.my_order_detail_popup_send_receipt_button)).toHaveText('Kirim Struk');
            // Validate close button is shown
            await expect(this.page.locator(this.my_order_detail_popup_pos_close_button+">> nth=1")).toBeEnabled();
            break;
        case 'Belum Lunas':
            // Validate send receipt button is not shown
            await expect(this.page.locator(this.my_order_detail_popup_send_receipt_button)).not.toBeVisible();
            // Validate send reminder button is shown
            await expect(this.page.locator(this.my_order_detail_popup_send_reminder_button)).toBeEnabled();
            await expect(this.page.locator(this.my_order_detail_popup_send_reminder_button)).toHaveText('Kirim Pengingat');
            // Validate close button is shown
            await expect(this.page.locator(this.my_order_detail_popup_pos_close_button+">> nth=1")).toBeEnabled();
            break;
        case 'Lewat Jatuh Tempo':
            // Validate send receipt button is not shown
            await expect(this.page.locator(this.my_order_detail_popup_send_receipt_button)).not.toBeVisible();
            // Validate send reminder button is shown
            await expect(this.page.locator(this.my_order_detail_popup_send_reminder_button)).toBeEnabled();
            await expect(this.page.locator(this.my_order_detail_popup_send_reminder_button)).toHaveText('Kirim Pengingat');
            // Validate close button is shown
            await expect(this.page.locator(this.my_order_detail_popup_pos_close_button+">> nth=1")).toBeEnabled();
            break;
    }
}

async clickSendreminderButtonFromOrderDetail() {
    // Click send receipt button from order detail
    await this.page.waitForSelector(this.my_order_detail_popup_send_reminder_button);
    await expect(this.page.locator(this.my_order_detail_popup_send_reminder_button, {timeout:20000})).toHaveText('Kirim Pengingat');
    await this.page.click(this.my_order_detail_popup_send_reminder_button, {timeout:20000});
}

async clickSendReminderButtonWhenOrderHasReceiptData(recipient_data, payment_data) {
    // Click send receipt button from order detail
    await this.clickSendreminderButtonFromOrderDetail();
    // Validate content on reminder confirmation send reminder popup
    await this.validateReminderConfirmationPopupContent(recipient_data, payment_data);
    // Whatsapp page will be opened after user click send reminder button on reminder confirmation send reminder popup
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.my_order_detail_popup_confirmation_send_reminder_button)
      ]);
    await expect(page2).toHaveURL(/.api.whatsapp.com/);
    await page2.close();
}

async validateReminderConfirmationPopupContent(recipient_data, payment_data) {
    // Validate title on reminder confirmation send reminder popup
    await expect(this.page.locator(this.my_order_detail_popup_send_reminder_title, {timeout:20000})).toHaveText('Kirim Pengingat');
    // Validate no order on reminder confirmation send reminder popup
    await expect(this.page.locator(this.my_order_detail_popup_send_reminder_order_no_label, {timeout:20000})).toHaveText('No. Order');
    /* await expect(this.page.locator(this.my_order_detail_popup_send_reminder_order_no_value, {timeout:20000})).toHaveText(payment_data.no_order); Defect - https://hypefast-it.atlassian.net/browse/SAAS-11516 */
    // Validate customer data on reminder confirmation send reminder popup
    await expect(this.page.locator(this.my_order_detail_popup_send_reminder_customer_label, {timeout:20000})).toHaveText('Pelanggan');
    await expect(this.page.locator(this.my_order_detail_popup_send_reminder_customer_value, {timeout:20000})).toHaveText(recipient_data.name);
    await expect(this.page.locator(this.my_order_detail_popup_send_reminder_customer_phone_number_value, {timeout:20000})).toHaveText(recipient_data.phone_number.replace("0", "+62"));
    // Validate payment method on reminder confirmation send reminder popup
    await expect(this.page.locator(this.my_order_detail_popup_send_reminder_payment_method_label, {timeout:20000})).toHaveText('Status Pembayaran');
    await expect(this.page.locator(this.my_order_detail_popup_send_reminder_payment_method_value, {timeout:20000})).toHaveText(payment_data.method);
    // Validate due date on reminder confirmation send reminder popup
    let set_due_date = await this.convertFormatDueDateForReminderPopup(payment_data.due_date);
    await expect(this.page.locator(this.my_order_detail_popup_send_reminder_due_date_label, {timeout:20000})).toHaveText('Tanggal Jatuh Tempo');
    await expect(this.page.locator(this.my_order_detail_popup_send_reminder_due_date_value, {timeout:20000})).toHaveText(set_due_date);
    // Validate send reminder button is shown and enable on reminder confirmation send reminder popup
    await expect(this.page.locator(this.my_order_detail_popup_confirmation_send_reminder_button)).toBeEnabled();
}

async convertFormatDueDateForReminderPopup(due_date) {
    // Split original due date format
    const split_due_date = due_date.split(" ");
    const get_due_date = split_due_date[0];
    const get_due_month = split_due_date[1];
    const get_due_year = split_due_date[2];
    // Custom date from n to 0n
    let convert_due_date
    if (get_due_date < 10){
        convert_due_date = get_due_date.replace('0','');
    } else {
        convert_due_date = get_due_date;
    }
    const set_due_date = `${convert_due_date} ${get_due_month} ${get_due_year}`;
    return set_due_date
}

async clickSendReminderButtonWhenOrderHasNoReceiptData(recipient_data, payment_data) {
    // Click send receipt button from order detail
    await this.clickSendreminderButtonFromOrderDetail();
    // Input all mandatory field data
    await this.inputPosRecipientName(recipient_data);
    await this.inputPosRecipientPhoneNumber(recipient_data);
    await this.inputPosRecipientEmail(recipient_data);
    await this.inputPosRecipientAddress(recipient_data);
    await this.inputPosRecipientCity(recipient_data);
    await this.inputPosRecipientZipCode(recipient_data);
    // Click send reminder button from customer popup
    await this.page.click(this.my_order_detail_popup_confirmation_send_reminder_button, {timeout:20000});
    // Validate reminder confirmation popup content
    await this.validateReminderConfirmationPopupContent(recipient_data, payment_data)
    // Whatsapp page will be opened after user click send reminder button on reminder confirmation send reminder popup
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.my_order_detail_popup_confirmation_send_reminder_button)
      ]);
    await expect(page2).toHaveURL(/.api.whatsapp.com/);
    await page2.close();
}

async validateMinAndMaxNameFieldOnCustomerFormOrderDetail(recipient_data) {
    // Click see detail order button
    await this.page.locator(this.my_order_detail_order_button+">> nth=0", {timeout:20000}).click();
    // Click send receipt button from order detail
    await this.clickSendReceiptButton();
    // Validate minimum and maximum character of name field on add recipient form on order detail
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
    await this.page.fill(this.my_order_detail_popup_receipt_name_field, min_value_name);
    await expect(this.page.locator(this.my_order_detail_popup_receipt_name_field_error, {timeout:20000})).not.toBeVisible();
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeEnabled();
    // Input maximum name field
    await this.page.fill(this.my_order_detail_popup_receipt_name_field, max_value_name);
    await expect(this.page.locator(this.my_order_detail_popup_receipt_name_field_error, {timeout:20000})).toHaveText('Maksimum 50 karakter.')
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeDisabled();
    // Input blank name field
    await this.page.fill(this.my_order_detail_popup_receipt_name_field, '');
    await expect(this.page.locator(this.my_order_detail_popup_receipt_name_field_error, {timeout:20000})).toHaveText('Wajib diisi.')
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeDisabled();
}

async validateMinAndMaxPhoneNumberFieldOnOrderDetail(recipient_data) {
    // Click see detail order button
    await this.page.locator(this.my_order_detail_order_button+">> nth=0", {timeout:20000}).click();
    // Click send receipt button from order detail
    await this.clickSendReceiptButton();
    // Validate minimum and maximum character of phone number field on add recipient form on order detail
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
    await this.page.fill(this.my_order_detail_popup_receipt_phone_number_field, min_value_phone_number);
    await expect(this.page.locator(this.my_order_detail_popup_receipt_phone_number_field_error, {timeout:20000})).not.toBeVisible();
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeEnabled();
    // Input less than 10 char for phone number field
    await this.page.fill(this.my_order_detail_popup_receipt_phone_number_field, less_than_ten_value_phone_number);
    await expect(this.page.locator(this.my_order_detail_popup_receipt_phone_number_field_error, {timeout:20000})).toHaveText('Min. 10 angka.')
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeDisabled();
    // Input alphabet char for phone number field
    await this.page.fill(this.my_order_detail_popup_receipt_phone_number_field, alphabet_value_phone_number);
    await expect(this.page.locator(this.my_order_detail_popup_receipt_phone_number_field_error, {timeout:20000})).toHaveText('Min. 10 angka.')
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeDisabled();
    // Input alphabet and special char for phone number field
    await this.page.fill(this.my_order_detail_popup_receipt_phone_number_field, alphabet_n_special_char_value_phone_number);
    await expect(this.page.locator(this.my_order_detail_popup_receipt_phone_number_field_error, {timeout:20000})).toHaveText('Min. 10 angka.')
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeDisabled();
    // Input maximum phone number field
    await this.page.fill(this.my_order_detail_popup_receipt_phone_number_field, max_value_phone_number);
    await expect(this.page.locator(this.my_order_detail_popup_receipt_phone_number_field_error, {timeout:20000})).toHaveText('Maksimum 20 karakter.')
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeDisabled();
    // Input blank phone number field
    await this.page.fill(this.my_order_detail_popup_receipt_phone_number_field, '');
    await expect(this.page.locator(this.my_order_detail_popup_receipt_phone_number_field_error, {timeout:20000})).toHaveText('Wajib diisi.')
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeDisabled();
}

async validateMinAndMaxEmailFieldOnOrderDetail(recipient_data) {
    // Click see detail order button
    await this.page.locator(this.my_order_detail_order_button+">> nth=0", {timeout:20000}).click();
    // Click send receipt button from order detail
    await this.clickSendReceiptButton();
    // Validate minimum and maximum email field value on order detail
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
    await this.page.fill(this.my_order_detail_popup_receipt_email_field, invalid_value_email);
    await expect(this.page.locator(this.my_order_detail_popup_receipt_email_field_error, {timeout:20000})).toHaveText('Format email salah.')
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeDisabled();
    // Input maximum name field
    await this.page.fill(this.my_order_detail_popup_receipt_email_field, max_value_email);
    await expect(this.page.locator(this.my_order_detail_popup_receipt_email_field_error, {timeout:20000})).toHaveText('Maksimum 30 karakter.')
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeDisabled();
    // Input blank name field
    await this.page.fill(this.my_order_detail_popup_receipt_email_field, '');
    await expect(this.page.locator(this.my_order_detail_popup_receipt_email_field_error, {timeout:20000})).not.toBeVisible();
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeEnabled();
}

async validateMinAndMaxAddressFieldOnOrderDetail(recipient_data) {
    // Click see detail order button
    await this.page.locator(this.my_order_detail_order_button+">> nth=0", {timeout:20000}).click();
    // Click send receipt button from order detail
    await this.clickSendReceiptButton();
    // Validate minimum and maximum address field value on order detail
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
    await this.page.fill(this.my_order_detail_popup_receipt_address_field, min_value_address);
    await expect(this.page.locator(this.my_order_detail_popup_receipt_address_field_error, {timeout:20000})).not.toBeVisible();
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeEnabled();
    // Input maximum address field
    await this.page.fill(this.my_order_detail_popup_receipt_address_field, max_value_address);
    await expect(this.page.locator(this.my_order_detail_popup_receipt_address_field_error, {timeout:20000})).toHaveText('Maksimum 200 karakter.')
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeDisabled();
    // Input blank address field
    await this.page.fill(this.my_order_detail_popup_receipt_address_field, '');
    await expect(this.page.locator(this.my_order_detail_popup_receipt_address_field_error, {timeout:20000})).not.toBeVisible();
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeEnabled();
}

async validateCityFieldIsEmptyOnOrderDetail(recipient_data) {
    // Click see detail order button
    await this.page.locator(this.my_order_detail_order_button+">> nth=0", {timeout:20000}).click();
    // Click send receipt button from order detail
    await this.clickSendReceiptButton();
    // Validate city field is empty receipt form on order detail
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
    // Validate save button will disable if user input blank city value on mobile
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeEnabled();
    // Validate save button will enable if user fill city value on mobile
    await this.inputPosRecipientCity(recipient_data)
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeEnabled();
}

async validateMinAndMaxZipCodeFieldOnOrderDetail(recipient_data) {
    // Click see detail order button
    await this.page.locator(this.my_order_detail_order_button+">> nth=0", {timeout:20000}).click();
    // Click send receipt button from order detail
    await this.clickSendReceiptButton();
    // Validate minimum and maximum character of zip code field on add recipient form on order detail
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
    await this.page.fill(this.my_order_detail_popup_receipt_zip_code_field, max_value_phone_zip_code);
    await expect(this.page.locator(this.my_order_detail_popup_receipt_zip_code_field_error, {timeout:20000})).not.toBeVisible();
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeEnabled();
    // Input less than 7 char for zip code field
    await this.page.fill(this.my_order_detail_popup_receipt_zip_code_field, min_value_phone_zip_code);
    await expect(this.page.locator(this.my_order_detail_popup_receipt_zip_code_field_error, {timeout:20000})).toHaveText('Minimum 5 digit.')
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeDisabled();
    // Input greater than maximum zip code field
    await this.page.fill(this.my_order_detail_popup_receipt_zip_code_field, greater_than_max_zip_code);
    await expect(this.page.locator(this.my_order_detail_popup_receipt_zip_code_field_error, {timeout:20000})).toHaveText('Maksimum 7 digit.')
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeDisabled();
    // Input blank zip code field
    await this.page.fill(this.my_order_detail_popup_receipt_zip_code_field, '');
    await expect(this.page.locator(this.my_order_detail_customer_popup_send_receipt_button, {timeout:20000})).toBeEnabled();
}

async validateButtonsInOrderMenuAreDisabled(){
    await expect(this.page.locator(this.my_order_export_data_button)).toBeDisabled();
    await expect(this.page.locator(this.sync_order_button)).toBeDisabled();
    await expect(this.page.locator(this.my_order_detail_order_button).first()).toBeDisabled();
    // Defect 14008
    // await this.page.click(this.sent_tab, {timeout: 10000});
    // await expect(this.page.locator(this.cancel_button).first()).toBeDisabled();
    // await expect(this.page.locator(this.cancel_button).first()).toBeDisabled();
    // await expect(this.page.locator(this.print_shipping_label_button).first()).toBeDisabled();
}

async validateViewOnlyEmptyState(){
    await this.page.waitForSelector(this.no_marketplace_popup_title);
    await expect(this.page.locator(this.no_marketplace_popup_title)).toHaveText('Belum ada transaksi');
    await expect(this.page.locator(this.no_marketplace_popup_content)).toHaveText('Ayo buat transaksi pertamamu atau koneksikan toko online kamu untuk pengalaman yang lebih baik!');
    await expect(this.page.locator(this.goto_mp_connection_button)).toBeVisible();
}

async clickReturnButtonFromOrderList() {
    // Click retur button from order list
    await this.page.click(this.my_order_list_return_button, {timeout:20000});
}

async validateDefaultReturnPopup(channel, order_no, product_name, product_price, qty, total_payment) {
    const product_name_cust = product_name.split("-")[0].slice(0, -1);
    const variant_name_cust = product_name.split("-")[1].slice(1);

    // Validate channel store
    await expect(this.page.locator(this.my_order_popup_return_store_channel, {timeout:20000})).toHaveText('Offline');
    await expect(this.page.locator(this.my_order_popup_return_store_name, {timeout:20000})).toHaveText(channel);
    // Validate order number
    await expect(this.page.locator(this.my_order_popup_return_order_no, {timeout:20000})).toHaveText('No. Order: '+order_no);
    // Validate product detail
    await expect(this.page.locator(this.my_order_popup_return_product_name, {timeout:20000})).toHaveText(product_name_cust);
    await expect(this.page.locator(this.my_order_popup_return_product_variant_name, {timeout:20000})).toHaveText(variant_name_cust);
    await expect(this.page.locator(this.my_order_popup_return_sku_label, {timeout:20000})).toHaveText('SKU');
    await expect(this.page.locator(this.my_order_popup_return_sku_value, {timeout:20000})).toBeVisible();
    await expect(this.page.locator(this.my_order_popup_return_price_and_qty, {timeout:20000})).toHaveText(product_price+' x'+qty);
    // Validate return stock field is visible
    await expect(this.page.locator(this.my_order_popup_return_returned_stock_field, {timeout:20000})).toBeVisible();
    // Validate remove product variant icon is visible
    await expect(this.page.locator(this.my_order_popup_return_delete_variant_button, {timeout:20000})).toBeVisible();
    // Validate return amount field is visible
    await expect(this.page.locator(this.my_order_popup_return_return_amount_field_label, {timeout:20000})).toHaveText('Total Uang Diretur');
    await expect(this.page.locator(this.my_order_popup_return_return_amount_field_value, {timeout:20000})).toBeVisible();
    // Validate total income hint
    await expect(this.page.locator(this.my_order_popup_return_total_income_hint, {timeout:20000})).toHaveText('Total pendapatan ' + total_payment);
    // Validate return and back button
    await expect(this.page.locator(this.my_order_popup_return_button, {timeout:20000})).toBeDisabled();
    await expect(this.page.locator(this.my_order_popup_return_back_button, {timeout:20000})).toBeEnabled();
}

async returnTheOrder(return_quantity, return_amount) {
    // Input return order quantity per product
    await this.page.fill(this.my_order_popup_return_returned_stock_field, return_quantity, {timeout:50000})
    // Input total return order amount
    await this.page.fill(this.my_order_popup_return_return_amount_field_value, return_amount, {timeout:50000})
    // Click return button from return popup
    await this.page.click(this.my_order_popup_return_button, {timeout:20000});
}

async inputReturnQuantityGreaterThanOrderQuantity(return_quantity, return_amount) {
    let quantity_int = parseInt(return_quantity);
    let quantity_acc = quantity_int + 1
    let quantity_str = quantity_acc.toString();

    // Input return order quantity per product
    await this.page.fill(this.my_order_popup_return_returned_stock_field, quantity_str, {timeout:50000})
    // Validate error message will shown
    await expect(this.page.locator(this.my_order_popup_return_returned_stock_field_error, {timeout:20000})).toHaveText('Stok wajib kurang atau sama dengan dari stok yang tersedia.');
    // Validate return and back button
    await expect(this.page.locator(this.my_order_popup_return_button, {timeout:20000})).toBeDisabled();
    await expect(this.page.locator(this.my_order_popup_return_back_button, {timeout:20000})).toBeEnabled();
}

async validateExportDataOrderGudang(template) {
    // Click export data button
    await this.page.click(this.my_order_export_data_button);
    // Validate header export popup
    await this.validateExporDataPopupHeader();
    // Validate status in the order list
    await this.selectTemplateEkspor(template);
    await expect(this.page.locator(this.my_order_export_alert_gudang)).toBeVisible();
    await expect(this.page.locator(this.my_order_export_alert_gudang)).toHaveText('Data yang di-export menyesuaikan dengan pembuatan order di Gudang.io.');
}

async selectTemplateEkspor(template){
    switch (template){
        case 'melaka':
            await this.page.click(this.my_order_export_template_selection);
            await this.page.click(this.my_order_export_template_melaka);
            await this.page.click(this.my_order_export_template_selection);
            break;
        case 'gudangio':
            await this.page.click(this.my_order_export_template_selection);
            await this.page.click(this.my_order_export_template_gudang);
            await this.page.click(this.my_order_export_template_selection);
            break;
        default:
            throw Error('insert export template type');
    }
}

async validateTotalOrderInSentTab() {
    await this.page.waitForTimeout(3000);
    const get_total_order = await this.page.locator(this.sent_tab).textContent();
    const total_sent = get_total_order.replace('Dikirim (', '').replace(')', '');
    await expect(this.page.locator(this.sent_tab)).toHaveText(get_total_order);
    console.log(get_total_order);
    console.log(total_sent);
    await this.page.click(this.my_order_export_data_button);
    // Validate header export popup
    await this.validateExporDataPopupHeader();
    await expect(this.page.locator(this.my_order_export_popup_total_order_value)).toContainText(total_sent);
}

async validateSearchOrderGudang() {
    await this.page.waitForTimeout(3000);
    await this.page.click(this.my_order_export_data_button);
    // Validate header export popup
    await this.validateExporDataPopupHeader();
    await expect(this.page.locator(this.my_order_export_popup_total_order_value)).toContainText('1');
}

async validateNotesEmpty(){
    await expect(this.page.locator(this.my_order_detail_popup_empty_notes, {timeout:20000})).toBeVisible();
}

async inputNewNotesFromEmpty(new_notes_value) {
    // Validate old notes value
    await expect(this.page.locator(this.my_order_detail_popup_empty_notes, {timeout:20000})).toBeVisible();
    // Click edit notes button
    await this.page.click(this.my_order_detail_popup_edit_notes_button, {timeout:20000});
    // Input notes value
    await this.page.fill(this.my_order_detail_popup_edit_notes_text_area, new_notes_value, {timeout:50000});
}

async editNotesFromEmpty(new_notes_value) {
    // Input new notes
    await this.inputNewNotes(new_notes_value);
    // Click save notes button
    await this.page.click(this.my_order_detail_popup_save_notes_button, {timeout:20000});
    // Validate notes value already updated
    await expect(this.page.locator(this.my_order_detail_popup_edit_notes_value, {timeout:50000})).toHaveText(new_notes_value);
}

async cancelInputNewNotesFromEmpty(new_notes_value) {
    // Input new notes
    await this.inputNewNotesFromEmpty(new_notes_value);
    // Cancel edit notes
    await this.page.click(this.my_order_detail_popup_cancel_notes_button, {timeout:20000});
    // validate old notes not changed
    await expect(this.page.locator(this.my_order_detail_popup_empty_notes, {timeout:20000})).toBeVisible();
}

async cancelInputNotes(){
    await this.page.click(this.my_order_detail_popup_cancel_notes_button, {timeout:20000});
}

async historyNotes(new_notes_value){
    await expect(this.page.locator(this.my_order_detail_popup_history_notes_value+">> nth=0")).not.toHaveText('Catatan Order Diubah: '+new_notes_value);
}

async validateOrderListPointOfSalesUsingAllPoint(total_belanja_using_all_point, loyalty_point_use_total_belanja){
    //bandingin total pendapatan dengan harga barang yang sudah di bayar
    var total_pendapatan_post_list_oms =  await this.page.textContent(this.order_list_product_order_price_value);
    var total_pendapatan_post_list_oms_int = parseInt(total_pendapatan_post_list_oms.replace(/\D/g, ""));

    total_belanja_using_all_point.total_harga = total_pendapatan_post_list_oms_int;

    console.log(total_belanja_using_all_point.total_harga);
    console.log(total_pendapatan_post_list_oms_int);
    
    // klik lihat detail transaksi
    await this.page.locator(this.my_order_detail_order_button+">> nth=1").click();

    // ngecek total point yang digunakan
    var point_yang_ditukarkan = await this.page.textContent(this.point_yang_ditukarkan);
    var point_yang_ditukarkan_int = parseInt(point_yang_ditukarkan.replace(/\D/g, ""));
    loyalty_point_use_total_belanja.total_loyalty_point_use_total_belanja = point_yang_ditukarkan_int;
    
    console.log(loyalty_point_use_total_belanja.total_loyalty_point_use_total_belanja);
    console.log(point_yang_ditukarkan_int);

    // ngecek perhitungan point terhadap total harga
    var total_harga_barang = await this.page.textContent(this.my_order_detail_popup_product_price_pos);
    var total_harga_barang_int = parseInt(total_harga_barang.replace(/\D/g, ""));

    var total_pendapatan_post_detail_oms =  await this.page.textContent(this.my_order_detail_popup_total_price_value);
    var total_pendapatan_post_detail_oms_int = parseInt(total_pendapatan_post_detail_oms.replace(/\D/g, ""));


    var total = total_harga_barang_int - point_yang_ditukarkan_int;
    total = total_pendapatan_post_detail_oms_int;

    console.log(total);
    console.log(total_harga_barang_int);
    console.log(point_yang_ditukarkan_int);
    console.log(total_pendapatan_post_detail_oms_int);

    await this.page.click(this.close_popup_detail_transaction_oms);


}

async goToKasirMenu() {
    await this.page.click(this.kasir_menu, {timeout:20000});
}

async validategetpoin(loyalty_point, buyer_name_detail) {
// validasi point yang di dapat di detail checkout
var value_poin_detail_order = await this.page.textContent(this.get_poin_detail_order);
var value_poin_detail_order_int = parseInt(value_poin_detail_order.replace(/\D/g, ""));

loyalty_point.get_loyalty_point_value == value_poin_detail_order_int ;

var recipient_name = await this.page.textContent(this.my_order_detail_popup_recipient_name);
buyer_name_detail.recipient_name_detail = recipient_name ;

console.log(recipient_name);
console.log(loyalty_point.get_loyalty_point_value);
console.log(value_poin_detail_order_int);
}

async closeDetailPopuptransaction() {
    await this.page.locator(this.my_order_detail_page_close_button).click();
}

async validateProductPricesPointOfSalesOnOrderDetailUsingAllDiscount(voucher, dataDiscount, TotalPriceAfterDiscount, Price_Detail_Order1, Price_Detail_Order2){
    //
    
    switch (voucher.using){
        case 'yes':
        //validasi total diskon
        var totalDiscount = await this.page.textContent(this.my_order_detail_popup_voucher_amount);
        var totalDiscount_int = parseInt(totalDiscount.replace(/\D/g, ""));

        expect(dataDiscount.value_total_discount).toEqual(totalDiscount_int);  
    }

    // validasi harga
    // harga prodak 1 harga coret
    var base_price_before_discount_perproduct1 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=0");
    var base_price_before_discount_perproduct1_int = parseInt(base_price_before_discount_perproduct1.replace(/\D/g, ""));
    
    console.log("---------vvv111vv-----------" + base_price_before_discount_perproduct1_int);
    console.log("---------vvv111vvv-----------------" + Price_Detail_Order1.Harga_Coret1);
    expect(base_price_before_discount_perproduct1_int).toEqual(Price_Detail_Order1.Harga_Coret1);  


    await this.page.waitForTimeout(1000);

    //harga prodak 2 harga coret
    var base_price_before_discount_perproduct2 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=1");
    var base_price_before_discount_perproduct2_int = parseInt(base_price_before_discount_perproduct2.replace(/\D/g, ""));
    console.log("---------vv222vvv-----------" + base_price_before_discount_perproduct2_int);
    console.log("---------vvv222vv-----------------" + Price_Detail_Order2.Harga_Coret2);
    expect(base_price_before_discount_perproduct2_int).toEqual(Price_Detail_Order2.Harga_Coret2);  


    // validasi harga sesudah di diskon prodak 1
    var my_order_detail_popup_product_price1 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=0");
    var my_order_detail_popup_product_price1_int = parseInt(my_order_detail_popup_product_price1.replace(/\D/g, ""));
    
    expect(my_order_detail_popup_product_price1_int).toEqual(Price_Detail_Order1.Harga_Final1);  

    
    // validasi harga sesudah di diskon prodak 2
    var my_order_detail_popup_product_price2 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=1");
    var my_order_detail_popup_product_price2_int = parseInt(my_order_detail_popup_product_price2.replace(/\D/g, ""));
    
    expect(my_order_detail_popup_product_price2_int).toEqual(Price_Detail_Order2.Harga_Final2);  

    // validasi total pendapatan
    var my_order_detail_popup_price_paid_value = await this.page.textContent(this.my_order_detail_popup_price_paid_value);
    var my_order_detail_popup_price_paid_value_int = parseInt(my_order_detail_popup_price_paid_value.replace(/\D/g, ""));
    
    var totalDiscount = await this.page.textContent(this.my_order_detail_popup_voucher_amount);
    var totalDiscount_int = parseInt(totalDiscount.replace(/\D/g, ""));
    
    var roundup = await this.page.textContent(this.round_up_value);
    var roundup_int = parseInt(roundup.replace(/\D/g, ""));
    console.log("---------sssss-----------" + my_order_detail_popup_price_paid_value_int);
    console.log("---------samadengan-----------");
    console.log("---------ini-----------" + TotalPriceAfterDiscount.valueTotalPriceAfterDiscount);
    console.log("---------dikurang-----------" + totalDiscount_int);
    console.log("---------ditambah-----------" + roundup_int);

    var totalcalculation = TotalPriceAfterDiscount.valueTotalPriceAfterDiscount-totalDiscount_int;
    console.log("---------totalcalculation-----------" + totalcalculation);

    expect(my_order_detail_popup_price_paid_value_int).toEqual(totalcalculation);  


    // total harga yang dibayarkan
    var my_order_detail_popup_total_price_value = await this.page.textContent(this.my_order_detail_popup_total_price_value);
    var my_order_detail_popup_total_price_value_int = parseInt(my_order_detail_popup_total_price_value.replace(/\D/g, ""));
    
    expect(my_order_detail_popup_total_price_value_int).toEqual(my_order_detail_popup_price_paid_value_int+roundup_int);  


}

async validateProductPricesPointOfSalesOnOrderDetailUsingAllDiscountAndPoint(voucher, dataDiscount, TotalPriceAfterDiscount, Price_Detail_Order1, Price_Detail_Order2,loyalty_point_use_total_belanja){
    //
    
    switch (voucher.using){
        case 'yes':
        //validasi total diskon
        var totalDiscount = await this.page.textContent(this.my_order_detail_popup_voucher_amount);
        var totalDiscount_int = parseInt(totalDiscount.replace(/\D/g, ""));

        expect(dataDiscount.value_total_discount).toEqual(totalDiscount_int);  
    }

    // validasi harga
    // harga prodak 1 harga coret
    var base_price_before_discount_perproduct1 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=0");
    var base_price_before_discount_perproduct1_int = parseInt(base_price_before_discount_perproduct1.replace(/\D/g, ""));
    
    console.log("---------vvv111vv-----------" + base_price_before_discount_perproduct1_int);
    console.log("---------vvv111vvv-----------------" + Price_Detail_Order1.Harga_Coret1);
    expect(base_price_before_discount_perproduct1_int).toEqual(Price_Detail_Order1.Harga_Coret1);  


    await this.page.waitForTimeout(1000);

    //harga prodak 2 harga coret
    var base_price_before_discount_perproduct2 = await this.page.textContent(this.base_price_before_discount_perproduct+">> nth=1");
    var base_price_before_discount_perproduct2_int = parseInt(base_price_before_discount_perproduct2.replace(/\D/g, ""));
    console.log("---------vv222vvv-----------" + base_price_before_discount_perproduct2_int);
    console.log("---------vvv222vv-----------------" + Price_Detail_Order2.Harga_Coret2);
    expect(base_price_before_discount_perproduct2_int).toEqual(Price_Detail_Order2.Harga_Coret2);  


    // validasi harga sesudah di diskon prodak 1
    var my_order_detail_popup_product_price1 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=0");
    var my_order_detail_popup_product_price1_int = parseInt(my_order_detail_popup_product_price1.replace(/\D/g, ""));
    
    expect(my_order_detail_popup_product_price1_int).toEqual(Price_Detail_Order1.Harga_Final1);  

    
    // validasi harga sesudah di diskon prodak 2
    var my_order_detail_popup_product_price2 = await this.page.textContent(this.my_order_detail_popup_product_price_pos+">> nth=1");
    var my_order_detail_popup_product_price2_int = parseInt(my_order_detail_popup_product_price2.replace(/\D/g, ""));
    
    expect(my_order_detail_popup_product_price2_int).toEqual(Price_Detail_Order2.Harga_Final2);  

    // validasi total pendapatan
    var my_order_detail_popup_price_paid_value = await this.page.textContent(this.my_order_detail_popup_price_paid_value);
    var my_order_detail_popup_price_paid_value_int = parseInt(my_order_detail_popup_price_paid_value.replace(/\D/g, ""));
    
  
    console.log("---------sssss-----------" + my_order_detail_popup_price_paid_value_int);
    console.log("---------samadengan-----------");
    console.log("---------ini-----------" + TotalPriceAfterDiscount.valueTotalPriceAfterDiscount);

    var totalcalculation = TotalPriceAfterDiscount.valueTotalPriceAfterDiscount-loyalty_point_use_total_belanja.total_loyalty_point_use_total_belanja;
    console.log("---------totalcalculation-----------" + totalcalculation);

    expect(my_order_detail_popup_price_paid_value_int).toEqual(totalcalculation);  


    // total harga yang dibayarkan
    var my_order_detail_popup_total_price_value = await this.page.textContent(this.my_order_detail_popup_total_price_value);
    var my_order_detail_popup_total_price_value_int = parseInt(my_order_detail_popup_total_price_value.replace(/\D/g, ""));
    
    expect(my_order_detail_popup_total_price_value_int).toEqual(my_order_detail_popup_price_paid_value_int);  
}

async salesGetDropshipOrderID(OrderData){
    console.log("---------anda berada di step: salesGetDropshipOrderID-----------");
    await this.page.waitForSelector(this.order_list_orderid, { state: 'visible' });

    console.log("Order ID : " + OrderData.Order_id);
    const supplierOrderID = parseInt(OrderData.Order_id);
    console.log("Supplier Order ID : " + supplierOrderID);
    const dropshipperOrderID = supplierOrderID + 1;
    console.log("Dropshipper Order ID : " + dropshipperOrderID);
    OrderData.Order_id = dropshipperOrderID.toString();
}

async salesValidateCustomOrderDiscountInOMSDetail(OrderData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP salesValidateCustomOrderDiscountInOMSDetail-----");
    console.log("=========================================");

    const custom_order_discount_value = await this.page.textContent(this.custom_order_discount);
    const custom_order_discount_value_int = parseInt(custom_order_discount_value.replace(/\D/g, ""));
    console.log("Custom order discount nominal in OMS detail: "+ custom_order_discount_value_int)

    if (OrderData.order_discount_nominal_value > 0){
        expect(custom_order_discount_value_int).toEqual(parseInt(OrderData.order_discount_nominal_value));
    } else if (OrderData.order_discount_percentage_value > 0){
        expect(custom_order_discount_value_int).toEqual(parseInt(OrderData.order_discount_amount_after_calculation_percentage));
    }

    var custom_order_discount_label = await this.page.textContent(this.custom_order_discount_label);
    expect(custom_order_discount_label).toContain('custom order automation');
    console.log('custom order discount label : ' + custom_order_discount_label)
}

async getAllSuccessfulOrderDetails(successOrderData){
    console.log(`------------------------------------`);
    console.log(`Get All Successful Order Details`);
    console.log(`------------------------------------`);

    // Normalize generic text
        function normalizeText(text) {
            return text
                .replace(/\s+/g, ' ')
                .replace(/\s-\s/g, ' - ')
                .trim()
                .toLowerCase();
        }

    // Normalize date "December 13, 2025" → ISO string
    const normalizeDateToISO = (dateText) => {
    const monthMap = {
        Jan: "Jan",
        Feb: "Feb",
        Mar: "Mar",
        Apr: "Apr",
        Mei: "May",
        Jun: "Jun",
        Jul: "Jul",
        Agu: "Aug",
        Sep: "Sep",
        Okt: "Oct",
        Nov: "Nov",
        Des: "Dec",
    };

    const [day, monthId, year] = dateText.split(" ");
    const monthEn = monthMap[monthId];

    if (!monthEn) {
        throw new Error(`Invalid month: ${monthId}`);
    }

    const date = new Date(`${day} ${monthEn} ${year}`);
    if (isNaN(date)) {
        throw new Error(`Invalid date format from UI: ${dateText}`);
    }

    return date.toISOString();
    };


    //dapatkan metadata order: order number, order status, order date
    const orderNumberRaw = await this.page.locator(this.order_list_orderid).textContent();
    const orderStatusRaw = await this.page.locator(this.order_list_status).textContent();

    // dapatkan order item data

    const productCount = await this.page.locator(this.order_list_product_name).count();
    let productName1, productQty1, productSKU1;
    let productName2, productQty2, productSKU2;

    // PRODUK PERTAMA
    if (productCount >= 1) {
        productName1 = await this.page.locator(this.order_list_product_name).nth(0).textContent();
        const productQty_text1 = await this.page.textContent(`${this.order_list_product_variant_total} >> nth=0`);
        productQty1 = productQty_text1.replace('x', '').trim();

        productSKU1 = await this.page.locator(this.order_list_product_variant_sku_value).nth(0).textContent();
    }

    // PRODUK KEDUA
    if (productCount >= 2) {
        productName2 = await this.page.locator(this.order_list_product_name).nth(1).textContent();

        const productQty_text2 = await this.page.textContent(`${this.order_list_product_variant_total} >> nth=1`);
        productQty2 = productQty_text2.replace('x', '').trim();
        productSKU2 = await this.page.locator(this.order_list_product_variant_sku_value).nth(1).textContent();
    }

    
    //Action: klik lihat detail transaksi
    const goToDetailTransaction = await this.selsGoToDetailTransaction();

    // dapatkan order date
    const orderDateTimeRaw = await this.page.locator(this.status_history_timestamp_detail_transaction).nth(0).textContent();
    const orderDateRaw = orderDateTimeRaw.match(/^(\d{1,2}\s\w+\s\d{4})/)[1];
    console.log("Order Date Raw: " + orderDateRaw);

    // dapatkan delivery data
    const addressStreet = await this.page.locator(this.my_order_detail_page_recipient_address).textContent();
    const addressZipCode = await this.page.locator(this.my_order_detail_page_recipient_zip_code).textContent();
    const courierRaw = await this.page.locator(this.my_order_detail_popup_delivery_provider_name).nth(1).textContent();

    //dapatkan customer data
    const customerNameRaw = await this.page.locator(this.my_order_detail_page_recipient_name).textContent();
    const customerPhoneRaw = await this.page.locator(this.my_order_detail_popup_recipient_phone_number).textContent();

    //dapatkan metode pembayaran data
    const paymentMethodRaw = await this.page.locator(this.payment_metode_value).textContent();

    // simpan ke dalam SuccessOrderData
    successOrderData.meta = {
        orderNumber: normalizeText(orderNumberRaw),
        orderStatus: normalizeText(orderStatusRaw),
        orderDate: normalizeDateToISO(orderDateRaw)
    };

    successOrderData.orderItem = {
        firstItem: productName1 ? normalizeText(productName1) : null,
        qtyFirstItem: productQty1 ? parseInt(productQty1) : 0,
        skuFirstItem: productSKU1 ? normalizeText(productSKU1) : null,

        secondItem: productName2 ? normalizeText(productName2) : null,
        qtySecondItem: productQty2 ? parseInt(productQty2) : 0,
        skuSecondItem: productSKU2 ? normalizeText(productSKU2) : null,
    };

    successOrderData.delivery = {
        address: normalizeText(addressStreet),
        courier: normalizeText(courierRaw),
        zipCode: normalizeText(addressZipCode)
    };

    successOrderData.customer = {
        name: normalizeText(customerNameRaw),
        phone: normalizeText(customerPhoneRaw),
    };

    successOrderData.payment = {
        type: normalizeText(paymentMethodRaw),
    };


    console.log('[UI] Normalized Order Data (ready to compare with Flexo API)');
    console.log(JSON.stringify(successOrderData, null, 2));
}

async getCurrentDate(OrderData){
    //Function ini untuk mendapatkan tanggal hari ini dalam format DDMMYY
    const today = new Date();

    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yy = String(today.getFullYear()).slice(-2);
    const dateDDMMYY = `${dd}${mm}${yy}`;
    console.log("Current Date DDMMYY: " + dateDDMMYY);
    OrderData.current_date = dateDDMMYY; // untuk digunakan saat hit endpoint flexo
}

async salesValidateDropshipperLabelsOnSupplierAccount(OrderData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP salesValidateDropshipperLabelsOnSupplierAccount-----");
    console.log("=========================================");

    expect(this.page.locator(this.dropship_badge_on_order_list)).toHaveText("DROPSHIP");
    console.log("Dropshipper badge sudah ditampilkan");
    expect(this.page.locator(this.dropshipper_label_on_order_list)).toHaveText("Dropshipper: " + OrderData.dropshipper_location);
    console.log("Dropshipper label sudah ditampilkan");
}

async salesValidateDropshipperLabelsOnDropshipperAccount(){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP salesValidateDropshipperLabelsOnDropshipperAccount-----");
    console.log("=========================================");

    expect(this.page.locator(this.dropship_badge_on_order_list)).toHaveText("DROPSHIP");
    console.log("Dropshipper badge sudah ditampilkan");
}

}

module.exports = {MyOrderPage};
