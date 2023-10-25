const { expect } = require("@playwright/test");
const dateFormater = require('./../../helper/dateFormater');

class AccountingJournalPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_LANDINGPAGE_URL'];
    // Locators
    // Catatan Keuangan Main Page
    this.breadcrum_catatan_keuangan = '[data-testid="breadcrumbs"]';
    // -- page title
    this.journal_title= '[data-testid="journal__text__title"]';
    this.journal_description = 'text="Rekapitulasi transaksi keuangan kamu dari toko online dan transaksi manual."';
    // -- period filter
    this.journal_filter_period= '[data-testid="journal__icon__filter"]';
    this.journal_filter_period_title= '[data-testid="journal____text__filter-title"]';
    this.journal_filter_period_value= '[data-testid="journal__text__filter-value"]';
    // -- export csv button
    this.journal_export_excel= '[data-testid="journal__button__export"]';
    // -- summary card
    this.journal_income_variable= '[data-testid="journal__text__summary-income-variable"]';
    this.journal_expense_variable= '[data-testid="journal__text__summary-expense-variable"]';
    this.journal_result_variable= '[data-testid="journal__text__summary-result-variable"]';
    this.journal_result_icon= 'span[data-testid="journal__text__summary-result-variable"] + svg';
    this.journal_income_value= '[data-testid="journal__text__summary-income-value"]';
    this.journal_expense_value= '[data-testid="journal__text__summary-expense-value"]';
    this.journal_result_value= '[data-testid="journal__text__summary-result-value"]';
    this.journal_summary_details_button= '[data-testid="journal__button__summary-details"] div span';
    // -- journal details table
    this.journal_table_header_rincian= '[data-testid="journal__table__text__header-details"]';
    this.journal_table_header_income= '[data-testid="journal__table__text__header-income"]';
    this.journal_table_header_expense= '[data-testid="journal__table__text__header-expense"]';
    this.journal_table_dates= '[data-testid="journal__table__text__dates"]';
    this.journal_table_categories= '[data-testid="journal__table__text__categories"]';
    this.journal_table_values_income= '[data-testid="journal__table__text__incomes"]';
    this.journal_table_values_expense= '[data-testid="journal__table__text__expenses"]';
    this.journal_table_profit= '[data-testid="journal__table__text__profit"]';
    this.journal_table_stock= '[data-testid="journal__table__text__stock"]';
    this.journal_table_marketplace= '[data-testid="journal__table__text__marketplace"]';
    this.journal_table_marketplace_shop_name= '[data-testid="journal__table__text__marketplace-shop-name"]';
    this.journal_table_action_button= '[data-testid="journal__table__button__action"]';
    // -- empty data
    this.journal_empty_date_image= '[data-testid="journal__img__empty-data"]';
    this.journal_empty_data_text= '[data-testid="journal__text__empty-data"]';
    // -- button tambah catatan
    this.journal_add_notes_button= '[data-testid="journal__button__add-notes"]';
    // filter popup
    this.journal_filter_title= '[data-testid="journal-filter-popup__text__title"]';
    this.journal_filter_desc= '[data-testid="journal-filter-popup__text__desc"]';
    this.journal_filter_chips_weekly= 'text="Mingguan"';
    this.journal_filter_chips_monthly= '[data-testid="journal-filter-popup__button__monthly"]';
    this.journal_filter_date_picker_period= 'input[type="month"]';
    this.journal_filter_date_picker_week_period= 'input[type="week"]';
    this.journal_filter_hint_period= '[data-testid="journal-filter-popup__text__hint-period"]';
    this.journal_filter_atur_ulang_button= '[data-testid="journal-filter-popup__button__reset"]';
    this.journal_filter_terapkan_button= '[data-testid="journal-filter-popup__button__apply"]';
    // Popup disclamer
    this.journal_popup_disclaimer_title= '[data-testid="journal-disclaimer-popup__text__title"]';
    this.journal_popup_disclaimer_content= '[data-testid="journal-disclaimer-popup__text__content"]';
    this.journal_popup_disclaimer_hint= '[data-testid="journal-disclaimer-popup__text__hint"]';
    this.journal_popup_disclaimer_button= '[data-testid="journal-disclaimer-popup__button__agree"]';
    // Popup connection
    this.journal_popup_connection_image= '[data-testid="journal-connection-popup__img"]';
    this.journal_popup_connection_title= '[data-testid="journal-connection-popup__text__title"]';
    this.journal_popup_connection_desc= '[data-testid="journal-connection-popup__text__desc"]';
    this.journal_popup_connection_warning_notitifaction = '[data-testid="journal-connection-popup__warning-notification"]';
    this.journal_popup_connection_notitifaction_title = '[data-testid="journal-connection-popup__warning-notification__title"]';
    this.journal_popup_connection_notitifaction_content = '[data-testid="journal-connection-popup__warning-notification__content"]';
    this.journal_popup_connection_connect_button= '[data-testid="journal-connection-popup__button__connect"]';
    this.journal_popup_connection_add_note_button= '[data-testid="journal-connection-popup__button__add-notes"]';
    // Popup empty data
    this.journal_popup_empty_data_image= '[data-testid="journal-empty-data-popup__img"]';
    this.journal_popup_empty_data_title= '[data-testid="journal-empty-data-popup__text__title"]';
    this.journal_popup_empty_data_desc= '[data-testid="journal-empty-data-popup__text__desc"]';
    this.journal_popup_empty_data_add_note_button= '[data-testid="journal-empty-data-popup__button__add-notes"]';
    // Source option modal
    this.journal_source_option_title= '[data-testid="journal-source-option__text__title"]';
    this.journal_source_option_close= '[data-testid="journal-source-option__icon__close"]';
    this.journal_source_option_manual= '[data-testid="testid__text__manual-content"]';
    this.journal_source_option_import= '[data-testid="testid__text__import-content"]';
    this.journal_source_option_cancel= '[data-testid="journal-source-option__button__cancel"]'
    this.journal_source_option_select= '[data-testid="journal-source-option__button__select"]'
    // Input form general
    this.journal_form_title='text=Tambah Catatan >> nth=1';
    this.journal_form_source_title ='[data-testid="journal-form__text__source-title"]:visible';
    this.journal_form_source_value ='[data-testid="journal-form__text__source-value"]:visible';
    this.journal_form_import_source_value = '[data-testid="journal-upload-form__text__source-value"]';
    this.journal_form_change_source_link='[data-testid="journal-form__button__change-file"]';
    // -- Input form manual
    this.journal_manual_form_category_title='[data-testid="journal-manual-form__text__category-title"]:visible';
    this.journal_manual_form_category_link='[data-testid="journal-manual-form__link__category-value"]:visible';
    this.journal_manual_form_category_value='[data-testid="journal-manual-form__text__category-value"]:visible';
    this.journal_manual_form_choose_product_title='[data-testid="journal-manual-form__text__choose-product-title"]:visible';
    this.journal_manual_form_choose_product_link='[data-testid="journal-manual-form__link__choose-product-link"]:visible';
    this.journal_manual_form_choose_product_value='[data-testid="journal-manual-form__link__choose-product-value"]:visible';
    this.journal_manual_form_total_title='[data-testid="journal-manual-form__text__total-title"]:visible';
    this.journal_manual_form_total_field='input[data-testid="journal-manual-form__field__total-value"]';
    this.journal_manual_form_notes_title='[data-testid="journal-manual-form__text__notes-title"]:visible';
    this.journal_manual_form_notes_field='[data-testid="journal-manual-form__field__notes-value"] + label';
    this.journal_manual_form_notes_field_value='[data-testid="journal-manual-form__field__notes-value"]';
    this.journal_manual_form_date_title='[data-testid="journal-manual-form__text__date-title"]:visible';
    this.journal_manual_form_date_value='[data-testid="journal-manual-form__datepicker__date"]';
    this.journal_manual_form_date_datepicker='[data-testid="journal-manual-form__datepicker__date"]:visible';
    // -- save and cancel button form
    this.journal_form_save_button='[data-testid="journal-form__button_save"]';
    this.journal_form_cancel_button='[data-testid="journal-form__button_cancel"]';
    // -- Category
    this.journal_category_title = '[data-testid="journal-manual-form__text__select-category-title"]'
    this.journal_category_expese_subtitle = '[data-testid="journal-manual-form__text__expense-category-title"]'
    this.journal_category_harga_pokok_penjualan = '[data-testid="journal-manual-form__option__category__harga-pokok-penjualan"]';
    this.journal_category_pemasaran = '[data-testid="journal-manual-form__option__category__pemasaran"]';
    this.journal_category_transportasi = '[data-testid="journal-manual-form__option__category__transportasi"]';
    this.journal_category_sewa_kantor = '[data-testid="journal-manual-form__option__category__sewa-kantor"]';
    this.journal_category_upah_pegawai = '[data-testid="journal-manual-form__option__category__upah-pegawai"]';
    this.journal_category_biaya_lainnya= '[data-testid="journal-manual-form__option__category__biaya-lain"] span';
    this.journal_category_income_subtitle = '[data-testid="journal-manual-form__text__income-category-title"]'
    this.journal_category_penjualan = '[data-testid="journal-manual-form__option__category__penjualan"]';
    this.journal_category_pendapatan_lainnya = '[data-testid="journal-manual-form__option__category__pendapatan-lain"] span';
    // -- Import form
    this.journal_import_form_chips_shopee='[data-testid="journal-upload-form__button__shopee"]';
    this.journal_import_form_chips_tiktok='[data-testid="journal-upload-form__button__tiktok"]';
    this.journal_import_form_chips_tokopedia='[data-testid="journal-upload-form__button__tokopedia"]';
    this.journal_import_form_chips_melaka='[data-testid="journal-upload-form__button__melaka"]';
    this.journal_import_form_instruction_title='[data-testid="journal-upload-form__text__instruction-title"]';
    this.journal_import_form_instruction_shopee='[data-testid="journal-upload-form__text__instruction-shopee"]';
    this.journal_import_form_instruction_tiktok='[data-testid="journal-upload-form__text__instruction-tiktok"]';
    this.journal_import_form_instruction_tokopedia='[data-testid="journal-import-form__text__instruction-tokopedia"]';
    this.journal_import_form_instruction_step='.list-decimal > li';
    this.journal_import_form_melaka_download_button='[data-testid="journal-upload-form__button__download"]';
    this.journal_import_form_upload_field_title='[data-testid="journal-upload-form__upload-field-title"]';
    this.journal_import_form_upload_filed_desc='[data-testid="journal-upload-form__upload-field-desc"]';
    this.journal_import_form_upload_submit_button='[data-testid="journal-upload-form__button__upload"]';
    this.journal_import_form_upload_cancel_button='[data-testid="journal-upload-form__button_cancel"]'
    this.journal_import_form_upload_input_file='[data-testid="journal-import-form__input__file"]';
    this.journal_import_form_filename='[data-testid="journal-import-form__text__filename"]';
    this.journal_import_form_change_file_button='[data-testid="journal-import-form__button__change-file"]';
    this.journal_import_error_notification_bar='[data-testid="journal-import-form__warning-notification-bar"]';
    this.journal_import_error_notification_bar_title ='[data-testid="journal-import-form__warning-notification-bar__title"]';
    this.journal_import_error_notification_bar_content ='[data-testid="journal-import-form__warning-notification-bar__content"]';
    this.journal_import_form_filename_hint='[data-testid="journal-upload-form__text__filename-hint"]';
    // Popup Cancel Confirmation
    this.journal_popup_cancel_confirmation_title= '[data-testid="journal-cancel-confirm-popup__text__title"]';
    this.journal_popup_cancel_confirmation_desc= '[data-testid="journal-cancel-confirm-popup__text__desc"]';
    this.journal_popup_cancel_confirmation_continue= '[data-testid="journal-cancel-confirm-popup__button__save"]';
    this.journal_popup_cancel_confirmation_back= '[data-testid="journal-cancel-confirm-popup__button__back"]';
    // Popup Change Source Confirmation
    this.journal_popup_change_source_title= '[data-testid="journal-change-source-popup__text__title"]';
    this.journal_popup_change_source_desc= '[data-testid="journal-change-source-popup__text__desc"]';
    this.journal_popup_change_source_save_button= '[data-testid="journal-change-source-popup__button__save-add-new"]';
    this.journal_popup_change_source_change_button= '[data-testid="journal-change-source-popup__button__change-source"]';
    // Journal summary details
    this.journal_summary_details_title='[data-testid="journal-summary-details__text__title"]';
    this.journal_summary_details_period_title= '[data-testid="journal-summary-details__text__period-title"]';
    this.journal_summary_details_period_value= '[data-testid="journal-summary-details__text__period-value"]';
    this.journal_summary_details_selected_date_title= '[data-testid="journal-summary-details__text__date-title"]';
    this.journal_summary_details_selected_date_value= '[data-testid="journal-summary-details__text__date-value"]';
    // details income summaries
    this.journal_summary_details_title_icon_disclaimer= '[data-testid="journal-summary-details__icon__disclaimer"]';
    this.journal_summary_details_disclaimer_title= '[data-testid="journal-summary-details__text__disclaimer-title"]';
    this.journal_summary_details_disclaimer_description= '[data-testid="journal-summary-details__text__disclaimer-desc"]';
    this.journal_summary_details_disclaimer_close_button= '[data-testid="journal-summary-details__button__disclaimer"]';
    this.journal_summary_details_export_pdf= '[data-testid="journal-summary-details__button__export-pdf"]';
    this.journal_summary_details_total_income_variable= '[data-testid="journal-summary-details__text__total-income-variable"]';
    this.journal_summary_details_total_income_value= '[data-testid="journal-summary-details__text__total-income-value"]';
    this.journal_summary_details_nett_income_variable= '[data-testid="journal-summary-details__text__nett-income-variable"]';
    this.journal_summary_details_nett_income_value= '[data-testid="journal-summary-details__text__nett-income-value"]';
    this.journal_summary_details_gross_income_variable= '[data-testid="journal-summary-details__text__gross-income-variable"]';
    this.journal_summary_details_gross_income_value= '[data-testid="journal-summary-details__text__gross-income-value"]';
    this.journal_summary_details_income_deduction_variable= '[data-testid="journal-summary-details__text__income-deduction-variable"]';
    this.journal_summary_details_income_deduction_value= '[data-testid="journal-summary-details__text__income-deduction-value"]';
    this.journal_summary_details_other_income_variable= '[data-testid="journal-summary-details__text__other-income-variable"]';
    this.journal_summary_details_other_income_value= '[data-testid="journal-summary-details__text__other-income-value"]';
    // details expense summaries
    this.journal_summary_details_total_expense_variable= '[data-testid="journal-summary-details__text__total-expense-variable"]';
    this.journal_summary_details_total_expense_value= '[data-testid="journal-summary-details__text__total-expense-value"]';
    this.journal_summary_details_hpp_expense_variable= '[data-testid="journal-summary-details__text__hpp-expense-variable"]';
    this.journal_summary_details_hpp_expense_value= '[data-testid="journal-summary-details__text__hpp-expense-value"]';
    this.journal_summary_details_ops_expense_variable= '[data-testid="journal-summary-details__text__ops-expense-variable"]';
    this.journal_summary_details_ops_expense_value= '[data-testid="journal-summary-details__text__ops-expense-value"]';
    // details laba/rugi
    this.journal_summary_details_result_title= '[data-testid="journal-summary-details__text__result-title"]';
    this.journal_summary_details_result_tooltip_icon= '[data-testid="journal-summary-details__tooltip__icon__result-subtitle"]';
    this.journal_summary_details_result_tooltip_message= '[data-testid="journal-summary-details____tooltip__message"]';
    this.journal_summary_details_result_gross_title= '[data-testid="journal-summary-details__text__result-gross-variable"]';
    this.journal_summary_details_result_gross_value= '[data-testid="journal-summary-details__text__result-gross-value"]';
    this.journal_summary_details_result_nett_title= '[data-testid="journal-summary-details__text__result-nett-variable"]';
    this.journal_summary_details_result_nett_value= '[data-testid="journal-summary-details__text__result-nett-value"]';
    this.journal_summary_details_result_margin_title= '[data-testid="journal-summary-details__text__result-margin-variable"]';
    this.journal_summary_details_result_margin_value= '[data-testid="journal-summary-details__text__result-margin-value"]';
    this.journal_summary_details_result_draw_info= '[data-testid="journal-summary-details__text__result-draw-info"]';
    this.journal_summary_details_result_no_ops_info= '[data-testid="journal-summary-details__text__result-no-ops-info"]';
    this.journal_summary_details_close_button= '[data-testid="journal-summary-details__button__close"] >> nth=1';
    // manual notes details entry
    this.journal_entries_details_title = '[data-testid="journal-entries-details__text__title"]';
    this.journal_entries_details_category_title = '[data-testid="journal-entries-details__text__category-title"]';
    this.journal_entries_details_category_icon = '[data-testid="journal-entries-details__text__category-icon"]';
    this.journal_entries_details_marketplace = '[data-testid="journal-entries-details__text__marketplace"]';
    this.journal_entries_details_store_name = '[data-testid="journal-entries-details__text__marketplace-shop-name"]';
    this.journal_entries_details_marketplace_icon = '[data-testid="journal-entries-details__text__marketplace-icon"]';
    this.journal_entries_details_category_value = '[data-testid="journal-entries-details__text__category-value"]';
    this.journal_entries_details_category_label = '[data-testid="journal-entries-details__text__category-label"]';
    this.journal_entries_details_date_title = '[data-testid="journal-entries-details__text__date-title"]';
    this.journal_entries_details_date_value = '[data-testid="journal-entries-details__text__date-value"]';
    this.journal_entries_details_notes_title = '[data-testid="journal-entries-details__text__notes-title"]';
    this.journal_entries_details_notes_value = '[data-testid="journal-entries-details__text__notes-value"]'
    this.journal_entries_details_notes_order_id = '[data-testid="journal-entries-details__text__notes-value-order-id"]';
    this.journal_entries_details_notes_invoice_id = '[data-testid="journal-entries-details__text__notes-value-invoice-id"]';
    this.journal_entries_details_total_title = '[data-testid="journal-entries-details__text__total-title"]';
    this.journal_entries_details_total_value = '[data-testid="journal-entries-details__text__total-value"]';
    this.journal_entries_details_deduction_title = '[data-testid="journal-entries-details__text__deduction-title"]';
    this.journal_entries_details_deduction_value = '[data-testid="journal-entries-details__text__deduction-value"]';
    this.journal_entries_details_additional_info_title = '[data-testid="journal-entries-details__text__additional-title"]';
    this.journal_entries_details_additional_profit_title = '[data-testid="journal-entries-details__text__profit-title"]';
    this.journal_entries_details_additional_profit_value = '[data-testid="journal-entries-details__text__profit-value"]';
    this.journal_entries_details_additional_stock_title = '[data-testid="journal-entries-details__text__stock-title"]';
    this.journal_entries_details_additional_stock_value = '[data-testid="journal-entries-details__text__stock-value"]';
    this.journal_entries_details_order_information = '[data-testid="journal-entries-details__text__order-info"]';
    this.journal_entries_details_delete_button = '[data-testid="journal-entries-details__button__delete"]';
    this.journal_entries_details_change_button = '[data-testid="journal-entries-details__button__change"]';
    // -- confirm delete notes details entry
    this.journal_entries_details_confirm_delete_question = '[data-testid="journal-entries-details__text__question"]';
    this.journal_entries_details_confirm_delete_button = '[data-testid="journal-entries-details__button__confirm-delete"]';
    this.journal_entries_details_confirm_cancel_button = '[data-testid="journal-entries-details__button__confirm-cancel"]';
    // order notes details entry
    this.journal_entries_details_close_button = '[data-testid="journal-entries-details__button__close"]';
    this.journal_entries_details_confirm_goto_marketplace_button = '[data-testid="journal-entries-details__button__goto-connection"]';
    // snackbar
    this.journal_snackbar_success = '[data-testid="journal__snackbar__success"]';
    this.journal_snackbar_failed = '[data-testid="journal__snackbar__failed"]';
    // set global COGS
    this.journal_change_cogs_title = '[data-testid="journal-cogs__text__title"]';
    this.journal_change_cogs_desc = '[data-testid="journal-cogs__text__desc"]';
    this.journal_change_cogs_total_sales_title = '[data-testid="journal-cogs__text__sales-title"]';
    this.journal_change_cogs_total_sales_value = '[data-testid="journal-cogs__text__sales-value"]';
    this.journal_change_cogs_total_sales_tooltip_icon = '[data-testid="journal-cogs__icon__sales-tooltip"]';
    this.journal_change_cogs_total_sales_tooltip_content = '[data-testid="journal-cogs__text__sales-tooltip-content"]';
    this.journal_change_cogs_type_title = '[data-testid="journal-cogs__text__type-title"]';
    this.journal_change_cogs_type_dropdown = '[data-testid="journal-cogs__dropdown__type"]';
    this.journal_change_cogs_type_option_fix_amount = '[data-testid="journal-cogs__dropdown-option__fix-amount"]';
    this.journal_change_cogs_type_option_percentage = '[data-testid="journal-cogs__dropdown-option__percentage"]';
    this.journal_change_cogs_total_cogs_field_title = '[data-testid="journal-cogs__text__total-cogs-title"]';
    this.journal_change_cogs_total_cogs_field= '[data-testid="journal-cogs__field__total-cogs"]';
    this.journal_change_cogs_total_product_title= '[data-testid="journal-cogs__text__total-product-title"]';
    this.journal_change_cogs_total_product_value = '[data-testid="journal-cogs__text__total-product-value"]';
    this.journal_change_cogs_calculated_cogs_title = '[data-testid="journal-cogs__text__calculated-cogs-title"]';
    this.journal_change_cogs_calculated_cogs_value= '[data-testid="journal-cogs__text__calculated-cogs-value"]';
    this.journal_change_cogs_save_button= '[data-testid="journal-cogs__button__save"]';
    this.journal_change_cogs_skip_button= '[data-testid="journal-cogs__button__skip"]';
    // product list modal
    this.journal_product_list_title = '[data-testid="journal-product-list__text__title]';
    this.journal_product_date_stock_in_title= '[data-testid="journal-product-list__text__date-stock-in-title"]';
    this.journal_product_date_stock_in_value= '[data-testid="journal-product-list__text__date-stock-in-value"]';
    this.journal_product_name= '[data-testid="journal-product-list__text__product-name"]';
    this.journal_product_name_expand_icon= '[data-testid="journal-product-list__icon__product-name-expand"]';
    this.journal_product_variant_name= '[data-testid="journal-product-list__text__product-variant-name"]';
    this.journal_product_variant_sku= '[data-testid="journal-product-list__text__product-variant-sku"]';
    this.journal_product_variant_name_radio_button= '[data-testid="journal-product-list__radio-button__product-variant"]';
    this.journal_product_total_stock_in_title= '[data-testid="journal-product-list__text__total-stock-in-title"]';
    // change product cogs modal
    this.journal_change_cogs_product_title = '[data-testid="journal-change-cogs__text__title]';
    this.journal_change_cogs_product_desc = '[data-testid="journal-change-cogs__text__desc"]';
    this.journal_change_cogs_product_image = '[data-testid="journal-change-cogs__image__product"]';
    this.journal_change_cogs_product_variant_name= '[data-testid="journal-change-cogs__text__product-variant-name"]';
    this.journal_change_cogs_product_variant_sku= '[data-testid="journal-change-cogs__text__product-variant-sku"]';
    this.journal_change_cogs_product_total_stock_in_title= '[data-testid="journal-change-cogs__text__total-stock-in-title"]';
    this.journal_change_cogs_product_total_stock_in_value= '[data-testid="journal-change-cogs__text__total-stock-in-value"]';
    this.journal_change_cogs_product_base_price_title= '[data-testid="journal-change-cogs__text__base-price-title"]';
    this.journal_change_cogs_product_base_price_value= '[data-testid="journal-change-cogs__text__base-price-value"]';
    this.journal_change_cogs_product_save_button= '[data-testid="journal-change-cogs__button__save-cogs"]';
    this.journal_change_cogs_product_skip_button= '[data-testid="journal-change-cogs__button__skip-save-cogs"]';
    // accjur financing banner
    this.accjur_finance_banner_close = '[data-testid="__close"]:visible';
    this.accjur_finance_banner_contact_cs = '[data-testid="journal-financing-modal__button__primary"]:visible';
    this.accjur_finance_banner_close_mobile = '[data-testid="journal-financing-modal__button__secondary"]:visible';
    // highlight
    this.accjur_indicator_journal_export = '[data-testid="journal__button__highlight"]';
    this.accjur_indicator_see_summary_profit = '[data-testid="journal__button__summary-details__highlight"]'
    this.accjur_snackbar_summary_success = '[data-testid="journal-summary-details__snackbar__information__message"]'
}

async validateConnectionPopup() {
    const title = 'Koneksikan Toko Onlinemu Sekarang';
    const content = 'Koneksikan Toko Online Kamu atau Tambah catatan untuk melihat catatan keuangan.';
    const notitifaction_title = 'Perhatian!';
    const notitifaction_content = 'Setelah selesai koneksi Toko Online, data impor manual Kamu akan terganti oleh data terbaru dari koneksi Toko Onlinemu.';
    // Validate Popup connection
    await this.page.waitForSelector(this.journal_popup_connection_title)
    await expect(this.page.locator(this.journal_popup_connection_image)).toBeVisible();
    await expect(this.page.locator(this.journal_popup_connection_title)).toHaveText(title);
    await expect(this.page.locator(this.journal_popup_connection_desc)).toHaveText(content);
    await expect(this.page.locator(this.journal_popup_connection_warning_notitifaction)).toBeVisible();
    await expect(this.page.locator(this.journal_popup_connection_notitifaction_title)).toHaveText(notitifaction_title);
    await expect(this.page.locator(this.journal_popup_connection_notitifaction_content)).toHaveText(notitifaction_content);
    await expect(this.page.locator(this.journal_popup_connection_connect_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_popup_connection_add_note_button)).toBeEnabled();
}

async clickAddMarketplaceConnectionButton(){
    await this.page.click(this.journal_popup_connection_connect_button);
    await expect(this.page).toHaveURL(/.\/account\/marketplace-connections/)
}

async clickAddNotesButton(){
    await this.page.click(this.journal_popup_connection_add_note_button);
    await this.page.waitForSelector(this.journal_form_title);
    await expect(this.page).toHaveURL(/.\/accounting\/new-entry/);
}

async validateEmptyDataPopup() {
    const title = 'Tidak ada order di Toko Online';
    const content = 'Mulai atur produk atau mulai tambah catatan keuangan.';
    // Validate Popup empty data
    await this.page.waitForSelector(this.journal_popup_connection_title)
    await expect(this.page.locator(this.journal_popup_connection_image)).toBeVisible();
    await expect(this.page.locator(this.journal_popup_connection_title)).toHaveText(title);
    await expect(this.page.locator(this.journal_popup_connection_desc)).toHaveText(content);
    await expect(this.page.locator(this.journal_popup_connection_warning_notitifaction)).not.toBeVisible();
    await expect(this.page.locator(this.journal_popup_connection_notitifaction_title)).not.toBeVisible();
    await expect(this.page.locator(this.journal_popup_connection_notitifaction_content)).not.toBeVisible();
    await expect(this.page.locator(this.journal_popup_connection_connect_button)).not.toBeVisible();
    await expect(this.page.locator(this.journal_popup_connection_add_note_button)).toBeEnabled();
}

async validateDisclaimerPopup(visibility='visible') {
    const title = 'Disclaimer';
    const content = 'Fitur catatan keuangan ini hanya menonjolkan beberapa aspek/perhitungan tertentu dari standar akuntansi sebagaimana diatur dalam Pernyataan Standar Akuntansi Keuangan (PSAK) / International Financial Reporting Standards (IFRS), dan mungkin tidak lengkap, benar, dan/atau komprehensif. Pengguna disarankan dengan tegas untuk tidak mengandalkan/mengacu kepada ringkasan/catatan keuangan ini, dan sangat disarankan untuk menghubungi penasihat profesional untuk mendapatkan layanan yang memadai dalam menghasilkan bentuk laporan keuangan yang dibakukan berdasarkan peraturan yang berlaku. Pengguna dengan ini menyatakan bahwa Pengguna akan menanggung sendiri serta membebaskan (Kami atau PT Melaka Commerce Technologies) dari segala risiko yang mungkin timbul dari penggunaan fitur catatan keuangan dan/atau catatan keuangan yang dihasilkan.';
    const hint ='*Disclaimer hanya muncul sekali';

    if (visibility === 'visible') {
        // Validate disclaimer popup
        await this.page.waitForSelector(this.journal_popup_disclaimer_title);
        await expect(this.page.locator(this.journal_popup_disclaimer_title)).toHaveText(title);
        await expect(this.page.locator(this.journal_popup_disclaimer_content)).toHaveText(content);
        await expect(this.page.locator(this.journal_popup_disclaimer_hint)).toHaveText(hint);
        await expect(this.page.locator(this.journal_popup_disclaimer_button)).toBeEnabled();
    } else if (visibility === 'not visible'){
        await expect(this.page.locator(this.journal_popup_disclaimer_title)).not.toBeVisible();
        await expect(this.page.locator(this.journal_popup_disclaimer_content)).not.toBeVisible();
        await expect(this.page.locator(this.journal_popup_disclaimer_hint)).not.toBeVisible();
        await expect(this.page.locator(this.journal_popup_disclaimer_button)).not.toBeVisible();
    } else {
        console.error('wrong params, it should be "visible" or "not visible"');
    }

}

async clickAgreeAndContinueDisclaimer(){
    await this.page.waitForSelector(this.journal_popup_disclaimer_button);
    await this.page.click(this.journal_popup_disclaimer_button);
    await this.validateDisclaimerPopup('not visible');
}

async confirmDisclaimerIfExist(){
    try{
        await this.page.waitForSelector(this.journal_popup_disclaimer_button);
        await this.page.click(this.journal_popup_disclaimer_button);
        await this.validateDisclaimerPopup('not visible');
    } catch (error) {
        await this.validateDisclaimerPopup('not visible');
    }
}

async validateDefaultFormManualEntry(){
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    let formattedDate = `${year}-${month}-${day}`;
    // form title
    await this.page.waitForSelector(this.journal_form_title);
    await expect(this.page.locator(this.journal_form_title)).toHaveText('Tambah Catatan');
    // validate default note source and disabled link for R1
    await expect(this.page.locator(this.journal_form_source_title)).toHaveText('Sumber Catatan');
    await expect(this.page.locator(this.journal_form_source_value)).toHaveText('Tulis Catatan Manual');
    // await expect(this.page.locator(this.journal_form_change_source_link)).toBeDisabled(); not ready
    // validate default input form manual
    await expect(this.page.locator(this.journal_manual_form_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_manual_form_category_link)).toHaveText('Pilih Pengeluaran / Pemasukan');
    await expect(this.page.locator(this.journal_manual_form_total_title)).toHaveText('Total');
    await expect(this.page.locator(this.journal_manual_form_total_field)).toBeVisible();
    await expect(this.page.locator(this.journal_manual_form_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_manual_form_notes_field)).toHaveText('Tulis keterangan')
    await expect(this.page.locator(this.journal_manual_form_date_title)).toHaveText('Tanggal');
    try {
        await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveAttribute('value', formattedDate);
    } catch (err) {
        let formattedDate = `${year}-${month}-${day-1}`;
        await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveAttribute('value', formattedDate);
    }
    // validate default save and cancel button form
    await expect(this.page.locator(this.journal_form_save_button)).toBeDisabled();
    await expect(this.page.locator(this.journal_form_cancel_button)).toBeEnabled();
}

async chooseCategories(categories){
    // categories should be following text on category option, example : "Harga Pokok Penjualan", except for "Sewa Kantor / Tempat Usaha" just mention "Sewa Kantor"
    let category = categories.replace(/\s+/g, '_').toLocaleLowerCase();
    console.log(`selected category : ${category }`);
    // select categories
    await this.page.click(this.journal_manual_form_category_link);
    await this.validateCategoryModal();
    await this.page.click(this[`journal_category_${category}`]);
    // validate categories already selected
    await this.page.waitForSelector(this.journal_manual_form_category_value);
    if ( categories === 'Sewa Kantor') {
        await expect(this.page.locator(this.journal_manual_form_category_value)).toHaveText("Sewa Kantor / Tempat Usaha");
    }
    else {
        await expect(this.page.locator(this.journal_manual_form_category_value)).toHaveText(categories);
    }
}

async validateSelectAllCategories(){
    let categories = ['Harga Pokok Penjualan','Pemasaran','Transportasi','Sewa Kantor','Upah Pegawai','Biaya Lainnya','Penjualan','Pendapatan Lainnya']

    for (let i = 0; i < categories.length; i++) {
        await this.chooseCategories(categories[i]);
    }
}

async chooseRandomCategories(){
    const categories = ['Harga Pokok Penjualan', 'Pemasaran', 'Transportasi', 'Sewa Kantor', 'Upah Pegawai', 'Biaya Lainnya', 'Penjualan', 'Pendapatan Lainnya'];
    const index = Math.floor(Math.random() * categories.length)
    const category = categories[index];
    const label = index > 5 ? 'Pemasukan' : 'Pengeluaran'
    return [category,label]
}

async validateCategoryModal(){
    await this.page.waitForSelector(this.journal_category_title);
    await expect(this.page.locator(this.journal_category_title)).toHaveText('Pilih Kategori Catatan');
    // validate category expense
    await expect(this.page.locator(this.journal_category_expese_subtitle)).toHaveText('Pengeluaran');
    await expect(this.page.locator(this.journal_category_expese_subtitle)).toHaveAttribute('class', /text-red-R800/);
    await expect(this.page.locator(this.journal_category_harga_pokok_penjualan)).toHaveText('Harga Pokok Penjualan');
    await expect(this.page.locator(this.journal_category_pemasaran)).toHaveText('Pemasaran');
    await expect(this.page.locator(this.journal_category_transportasi)).toHaveText('Transportasi');
    await expect(this.page.locator(this.journal_category_sewa_kantor)).toHaveText('Sewa Kantor / Tempat Usaha');
    await expect(this.page.locator(this.journal_category_upah_pegawai)).toHaveText('Upah Pegawai');
    await expect(this.page.locator(this.journal_category_biaya_lainnya).nth(0)).toHaveText('Biaya Lainnya');
    await expect(this.page.locator(this.journal_category_biaya_lainnya).nth(1)).toHaveText('Kategori pengeluaran selain daftar diatas.');
    // validate category income
    await expect(this.page.locator(this.journal_category_income_subtitle)).toHaveText('Pemasukan');
    await expect(this.page.locator(this.journal_category_income_subtitle)).toHaveAttribute('class', /text-green-G800/);
    await expect(this.page.locator(this.journal_category_penjualan)).toHaveText('Penjualan');
    await expect(this.page.locator(this.journal_category_pendapatan_lainnya).nth(0)).toHaveText('Pendapatan Lainnya');
    await expect(this.page.locator(this.journal_category_pendapatan_lainnya).nth(1)).toHaveText('Kategori pemasukan selain penjualan.');
}

async validateFillAllMandatoryFormManualEntry(entry_data){
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    let formattedDate = `${year}-${month}-${day}`;

    // form title
    await this.page.waitForSelector(this.journal_form_title);
    await expect(this.page.locator(this.journal_form_title)).toHaveText('Tambah Catatan');
    // validate default note source and disabled link for R1
    await expect(this.page.locator(this.journal_form_source_title)).toHaveText('Sumber Catatan');
    await expect(this.page.locator(this.journal_form_source_value)).toHaveText('Tulis Catatan Manual');
    await expect(this.page.locator(this.journal_form_change_source_link)).toBeEnabled();
    // fill mandatory data
    console.log(entry_data.category);
    await this.chooseCategories(entry_data.category);
    await this.page.fill(this.journal_manual_form_notes_field, entry_data.notes);
    await this.page.fill(this.journal_manual_form_total_field, entry_data.input);
    // validate value input form manual
    await expect(this.page.locator(this.journal_manual_form_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_manual_form_category_link)).toHaveText('Ganti');
    let cat = entry_data.category;
    if ( entry_data.category === 'Sewa Kantor') {
        cat = 'Sewa Kantor / Tempat Usaha';
    }
    await expect(this.page.locator(this.journal_manual_form_category_value)).toHaveText(cat);
    await expect(this.page.locator(this.journal_manual_form_total_title)).toHaveText('Total');
    let input_value = await this.page.locator(this.journal_manual_form_total_field).getAttribute('value');
    await expect(input_value.replace(/\D+/g, '')).toEqual(entry_data.input);
    await expect(this.page.locator(this.journal_manual_form_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_manual_form_notes_field)).toHaveText('Tulis keterangan')
    await expect(this.page.locator(this.journal_manual_form_notes_field_value)).toHaveText(entry_data.notes);
    await expect(this.page.locator(this.journal_manual_form_date_title)).toHaveText('Tanggal');
    try {
        await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveAttribute('value', formattedDate);
    } catch (err) {
        formattedDate = `${year}-${month}-${day-1}`;
        await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveAttribute('value', formattedDate);
    }
    // validate default save and cancel button form
    await expect(this.page.locator(this.journal_form_save_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_form_cancel_button)).toBeEnabled();
}

async clickSaveEntryButton(){
    await this.page.click(this.journal_form_save_button);
}

async clickCancelEntryButton(){
    await this.page.click(this.journal_form_cancel_button);
}

async validateConfirmCancelEntryPopop(){
    const desc = 'Kamu sudah sampai setengah pengisian. Lanjutkan catatan untuk melanjutkan pengisian catatan Kamu.';

    await expect(this.page.locator(this.journal_popup_cancel_confirmation_title)).toHaveText('Batal');
    await expect(this.page.locator(this.journal_popup_cancel_confirmation_desc)).toHaveText(desc);
    await expect(this.page.locator(this.journal_popup_cancel_confirmation_continue)).toBeEnabled();
    await expect(this.page.locator(this.journal_popup_cancel_confirmation_back)).toBeEnabled();
}

async clickConfirmContinueEntryButton(){
    await this.page.click(this.journal_popup_cancel_confirmation_continue);
}

async clickConfirmDeleteEntryButton(){
    await this.page.click(this.journal_popup_cancel_confirmation_back);
}

async validateAccountingJournalPage(){
    await this.page.waitForSelector(this.journal_title);
    await expect(this.page.locator(this.journal_title)).toHaveText('Catatan Keuangan');
    await expect(this.page.locator(this.journal_description)).toHaveText('Rekapitulasi transaksi keuangan kamu dari toko online dan transaksi manual.');
    await expect(this.page.locator(this.journal_add_notes_button)).toBeEnabled();
}

async clickAddNewNotesButton(){
    await this.page.waitForSelector(this.journal_add_notes_button);
    await this.page.click(this.journal_add_notes_button);
}

async addNewEntries(){
    try{
        await this.page.waitForTimeout(1000);
        await expect(this.page.locator(this.journal_popup_connection_title)).toHaveText(title);
        await this.validateEmptyDataPopup();
        await this.clickAddNotesButton();
    } catch (error) {
        await this.clickAddNewNotesButton();
    }
}

async validatePeriodValue(period=''){
    const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    var currentMonth = dateFormater.getCurrentMonth();
    var currentYear = dateFormater.getCurrentYear();
    var currentMonthYear = currentMonth + " " + currentYear

    if (period === '') {
        period = currentMonthYear
    } else {
        const lastTwoDigits = period.slice(-2);
        const month = parseInt(lastTwoDigits, 10);
        const month_period = months[month-1];
        const year_period = period.slice(0, 4);
        period = month_period + " " + year_period
    }
    await expect(this.page.locator(this.journal_filter_period)).toBeVisible();
    await expect(this.page.locator(this.journal_filter_period_title)).toHaveText('Periode Terpilih:');
    await expect(this.page.locator(this.journal_filter_period_value)).toHaveText(period);
}

async filterPeriodByMonth(period){
    let lastTwoDigits = period.slice(-2);
    // Convert the last two digits into an integer
    let month = parseInt(lastTwoDigits, 10);
    let hint = await dateFormater.hintFilterAccjur();
    await this.page.waitForSelector(this.journal_filter_period);
    await this.page.click(this.journal_filter_period);
    // validate filter popup
    await this.page.waitForSelector(this.journal_filter_title);
    await expect(this.page.locator(this.journal_filter_title)).toHaveText('Filter Periode Terpilih');
    await expect(this.page.locator(this.journal_filter_desc)).toHaveText('Tentukan periode catatan keuanganmu.');
    await expect(this.page.locator(this.journal_filter_hint_period)).toBeVisible();
    await expect(this.page.locator(this.journal_filter_date_picker_period)).toBeVisible();
    await expect(this.page.locator(this.journal_filter_atur_ulang_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_filter_terapkan_button)).toBeDisabled();
    // set filter (to do how to handle datepicker)
    await this.page.fill(this.journal_filter_date_picker_period, period);
    await expect(this.page.locator(this.journal_filter_hint_period)).toHaveText(hint.get(month));
    await this.page.click(this.journal_filter_terapkan_button);
    // Validate filter popup will dismiss after user click apply button
    try {
        await expect(this.page.locator(this.journal_filter_terapkan_button)).not.toBeVisible();
    } catch (error) {
        console.log('Need to to click reset button for dismiss the filter popup')
        await this.page.click(this.journal_filter_atur_ulang_button);
        await expect(this.page.locator(this.journal_filter_terapkan_button)).not.toBeVisible();
    }
}

async filterPeriodByWeek(period,hint){
    await this.page.waitForSelector(this.journal_filter_period);
    await this.page.click(this.journal_filter_period);
    // validate filter popup
    await this.page.waitForSelector(this.journal_filter_title);
    await expect(this.page.locator(this.journal_filter_title)).toHaveText('Filter Periode Terpilih');
    await expect(this.page.locator(this.journal_filter_desc)).toHaveText('Tentukan periode catatan keuanganmu.');
    await expect(this.page.locator(this.journal_filter_hint_period)).toBeVisible();
    await expect(this.page.locator(this.journal_filter_date_picker_period)).toBeVisible();
    await expect(this.page.locator(this.journal_filter_atur_ulang_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_filter_terapkan_button)).toBeDisabled();
    await this.page.click(this.journal_filter_chips_weekly);
    // set filter (to do how to handle datepicker)
    await this.page.fill(this.journal_filter_date_picker_week_period, period);
    await expect(this.page.locator(this.journal_filter_hint_period)).toHaveText(hint);
    await this.page.click(this.journal_filter_terapkan_button);
    await this.page.waitForTimeout(1000);
}

async validateSummaryTableIsProfit(total_income, total_expense, profit){
    // validate summary is profit
    await this.page.waitForSelector(this.journal_income_variable)
    await expect(this.page.locator(this.journal_income_variable)).toHaveText('Pemasukan');
    await expect(this.page.locator(this.journal_income_value)).toHaveText(total_income);
    await expect(this.page.locator(this.journal_income_value)).toHaveAttribute('class',/text-green-G800/);
    await expect(this.page.locator(this.journal_expense_variable)).toHaveText('Pengeluaran');
    await expect(this.page.locator(this.journal_expense_value)).toHaveText(total_expense);
    await expect(this.page.locator(this.journal_expense_value)).toHaveAttribute('class',/text-error/);
    await expect(this.page.locator(this.journal_result_variable)).toHaveText('Keuntungan');
    await expect(this.page.locator(this.journal_result_value)).toHaveText(profit);
    await expect(this.page.locator(this.journal_result_variable)).toHaveAttribute('class',/text-green-G700/);
    await expect(this.page.locator(this.journal_result_value)).toHaveAttribute('class',/text-green-G700/);
}

async validateSummaryTableIsLoss(total_income, total_expense, loss){
    // validate summary is profit
    await this.page.waitForSelector(this.journal_income_variable)
    await expect(this.page.locator(this.journal_income_variable)).toHaveText('Pemasukan');
    await expect(this.page.locator(this.journal_income_value)).toHaveText(total_income);
    await expect(this.page.locator(this.journal_income_value)).toHaveAttribute('class', /text-green-G800/);
    await expect(this.page.locator(this.journal_expense_variable)).toHaveText('Pengeluaran');
    await expect(this.page.locator(this.journal_expense_value)).toHaveText(total_expense);
    await expect(this.page.locator(this.journal_expense_value)).toHaveAttribute('class', /text-error/);
    await expect(this.page.locator(this.journal_result_variable)).toHaveText('Keuntungan');
    await expect(this.page.locator(this.journal_result_value)).toHaveText(loss);
    await expect(this.page.locator(this.journal_result_variable)).toHaveAttribute('class', /text-orange-O600/);
    await expect(this.page.locator(this.journal_result_value)).toHaveAttribute('class', /text-orange-O600/);
}

async validateSummaryTableIsDraw(total_income, total_expense){

    // validate summary is profit
    await this.page.waitForSelector(this.journal_income_variable)
    await expect(this.page.locator(this.journal_income_variable)).toHaveText('Pemasukan');
    await expect(this.page.locator(this.journal_income_value)).toHaveText(total_income);
    await expect(this.page.locator(this.journal_income_value)).toHaveAttribute('class',/text-green-G800/);
    await expect(this.page.locator(this.journal_expense_variable)).toHaveText('Pengeluaran');
    await expect(this.page.locator(this.journal_expense_value)).toHaveText(total_expense);
    await expect(this.page.locator(this.journal_expense_value)).toHaveAttribute('class',/text-error/);
    await expect(this.page.locator(this.journal_result_variable)).toHaveText('Anda memiliki cashflow netral.');
    //await expect(this.page.locator(this.journal_result_icon)).toBeVisible();
    await expect(this.page.locator(this.journal_result_value)).toHaveText('Rp 0');
    await expect(this.page.locator(this.journal_result_variable)).toHaveAttribute('class',/text-he/);
    await expect(this.page.locator(this.journal_result_value)).toHaveAttribute('class',/text-he/);
}

async validateTableEntries(){
    // table header
    await expect(this.page.locator(this.journal_table_header_rincian)).toHaveText('Rincian');
    await expect(this.page.locator(this.journal_table_header_income)).toHaveText('Pemasukan');
    await expect(this.page.locator(this.journal_table_header_expense)).toHaveText('Pengeluaran');
    // table row
    try {
        await expect(this.page.locator(this.journal_table_dates)).toBeVisible();
    } catch (err) {
        await expect(this.page.locator(this.journal_table_dates).nth(0)).toBeVisible();
    }
    await expect(this.page.locator(this.journal_table_categories).nth(0)).toBeVisible();
    await expect(this.page.locator(this.journal_table_values_income).nth(0)).toBeVisible();
    await expect(this.page.locator(this.journal_table_values_expense).nth(0)).toBeVisible();
}

async validateEntryOnTable(index=0, entry_type, entry_name, entry_values){
    await this.validateTableEntries();
    switch (entry_type) {
        case 'Income':
            await expect(this.page.locator(this.journal_table_categories).nth(index)).toHaveText(entry_name,{ignoreCase: true});
            await expect(this.page.locator(this.journal_table_values_income).nth(index)).toHaveText(entry_values,{ignoreCase: true});
            break;
        case 'Expense':
            await expect(this.page.locator(this.journal_table_categories).nth(index)).toHaveText(entry_name,{ignoreCase: true});
            await expect(this.page.locator(this.journal_table_values_expense).nth(index)).toHaveText(entry_values,{ignoreCase: true});
            break;
        case 'Order Income':
            await expect(this.page.locator(this.journal_table_categories).nth(index)).toHaveText(entry_name,{ignoreCase: true});
            await expect(this.page.locator(this.journal_table_marketplace).nth(index)).toHaveText(entry_values.store,{ignoreCase: true});
            await expect(this.page.locator(this.journal_table_values_income).nth(index)).toHaveText(entry_values.total_value,{ignoreCase: true});
            break;
        case 'Order Expense':
            await expect(this.page.locator(this.journal_table_categories).nth(index)).toHaveText(entry_name,{ignoreCase: true});
            await expect(this.page.locator(this.journal_table_marketplace).nth(index)).toHaveText(entry_values.store,{ignoreCase: true});
            await expect(this.page.locator(this.journal_table_values_expense).nth(index)).toHaveText(entry_values.total_value,{ignoreCase: true});
            break;
        default:
            console.error(`${entry_type} is wrong entry type, only Income or Expense allowed`);
            break;
    }
}

async validateEntryOnTableNew(entry_data){
    await this.validateTableEntries();
    switch (entry_data.entry_category_type) {
        case 'Income':
            await expect(this.page.locator(this.journal_table_categories).nth(entry_data.index)).toHaveText(entry_data.entry_category_name,{ignoreCase: true});
            await expect(this.page.locator(this.journal_table_values_income).nth(entry_data.index)).toHaveText(entry_data.entry_data.total_income_value,{ignoreCase: true});
            break;
        case 'Expense':
            await expect(this.page.locator(this.journal_table_categories).nth(entry_data.index)).toHaveText(entry_data.entry_category_name,{ignoreCase: true});
            await expect(this.page.locator(this.journal_table_values_expense).nth(entry_data.index)).toHaveText(entry_data.total_expense_value,{ignoreCase: true});
            break;
        case 'Order Income':
            await expect(this.page.locator(this.journal_table_categories).nth(entry_data.index)).toHaveText(entry_data.entry_category_name,{ignoreCase: true});
            await expect(this.page.locator(this.journal_table_marketplace).nth(entry_data.index)).toHaveText(entry_data.marketplace,{ignoreCase: true});
            await expect(this.page.locator(this.journal_table_marketplace_shop_name).nth(entry_data.index)).toHaveText(entry_data.store_name,{ignoreCase: true});
            await expect(this.page.locator(this.journal_table_values_income).nth(entry_data.index)).toHaveText(entry_data.total_income_value,{ignoreCase: true});
            break;
        case 'Order Expense':
            await expect(this.page.locator(this.journal_table_categories).nth(entry_data.index)).toHaveText(entry_data.entry_category_name,{ignoreCase: true});
            await expect(this.page.locator(this.journal_table_marketplace).nth(entry_data.index)).toHaveText(entry_data.marketplace,{ignoreCase: true});
            await expect(this.page.locator(this.journal_table_marketplace_shop_name).nth(entry_data.index)).toHaveText(entry_data.store_name,{ignoreCase: true});
            await expect(this.page.locator(this.journal_table_values_expense).nth(entry_data.index)).toHaveText(entry_data.total_expense_value,{ignoreCase: true});
            break;
        default:
            console.error(`${await entry_data.entry_category_type} is wrong entry type, only Income or Expense allowed`);
            break;
    }
}

async validateDeletedManualEntryDetails(entry_data){
    await this.validateTableEntries();
    await this.page.click(this.journal_table_categories + ">>nth=0")
    // manual notes details entry
    await expect(this.page.locator(this.journal_entries_details_title)).toHaveText('Rincian Catatan');
    await expect(this.page.locator(this.journal_entries_details_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_entries_details_category_icon)).toBeVisible();
    await expect(this.page.locator(this.journal_entries_details_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_entries_details_notes_value)).not.toHaveText(entry_data.notes);
}

async validateManualEntryDetails(entry_data){
    // Create a new Date object representing the current date
    let currentDate = new Date();
    let monthNames = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    let day = currentDate.getDate();
    let month = monthNames[currentDate.getMonth()];
    let year = currentDate.getFullYear();
    // Construct the formatted date string
    let formattedDate = day + " " + month + " " + year;

    formattedDate = entry_data.date == '' ? formattedDate : entry_data.date

    await this.validateTableEntries();
    await this.page.click(this.journal_table_categories + ">>nth=0")
    // manual notes details entry
    await expect(this.page.locator(this.journal_entries_details_title)).toHaveText('Rincian Catatan');
    await expect(this.page.locator(this.journal_entries_details_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_entries_details_category_icon)).toBeVisible();
    // https://hypefast-it.atlassian.net/browse/SAAS-4658 handle defect existing
    let temp_cat = entry_data.category;
    await expect(this.page.locator(this.journal_entries_details_category_value)).toHaveText(temp_cat);
    await expect(this.page.locator(this.journal_entries_details_category_label)).toHaveText(entry_data.category_type);
    await expect(this.page.locator(this.journal_entries_details_date_title)).toHaveText('Tanggal');
    await expect(this.page.locator(this.journal_entries_details_date_value)).toHaveText(formattedDate);
    await expect(this.page.locator(this.journal_entries_details_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_entries_details_notes_value)).toHaveText(entry_data.notes);
    await expect(this.page.locator(this.journal_entries_details_total_title)).toHaveText('Total');
    await expect(this.page.locator(this.journal_entries_details_total_value)).toHaveText(entry_data.value);
    await expect(this.page.locator(this.journal_entries_details_delete_button)).toBeVisible();
    await expect(this.page.locator(this.journal_entries_details_change_button)).toBeVisible();
}

async clickDeleteManualEntryDetails(){
    const question = 'Apakah Kamu yakin ingin menghapus rincian ini?';
    this.page.click(this.journal_entries_details_delete_button);
    await expect(this.page.locator(this.journal_entries_details_confirm_delete_question)).toHaveText(question);
    await expect(this.page.locator(this.journal_entries_details_confirm_delete_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_entries_details_confirm_cancel_button)).toBeEnabled();
}

async clickConfirmDeleteManualEntryDetails(){
    this.page.click(this.journal_entries_details_confirm_delete_button);
    await this.validateDeleteSuccess();
}

async clickCancelDeleteManualEntryDetails(){
    this.page.click(this.journal_entries_details_confirm_cancel_button);
}

async clickChangeManualEntryDetails(){
    this.page.click(this.journal_entries_details_change_button);
}

async validateExisitingFormManualEntry(entry_data){
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    let formattedDate = `${year}-${month}-${day}`;
    // form title
    await this.page.waitForSelector(this.journal_form_source_title);
    await expect(this.page.locator('text=Ubah Catatan')).toBeVisible();
    // validate default note source
    await expect(this.page.locator(this.journal_form_source_title)).toHaveText('Sumber Catatan');
    await expect(this.page.locator(this.journal_form_source_value)).toHaveText('Tulis Catatan Manual');
    await expect(this.page.locator(this.journal_form_change_source_link)).toHaveAttribute('class', /text-disabled/);
    // validate value input form manual
    await expect(this.page.locator(this.journal_manual_form_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_manual_form_category_link)).toHaveText('Ganti');
    let cat = entry_data.category;
    if ( entry_data.category === 'Sewa Kantor') {
        cat = 'Sewa Kantor / Tempat Usaha';
    }
    await expect(this.page.locator(this.journal_manual_form_category_value)).toHaveText(entry_data.category);
    await expect(this.page.locator(this.journal_manual_form_total_title)).toHaveText('Total');
    let input_value = await this.page.locator(this.journal_manual_form_total_field).getAttribute('value');
    await expect(input_value.replace(/\D+/g, '')).toEqual(entry_data.input);
    await expect(this.page.locator(this.journal_manual_form_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_manual_form_notes_field_value)).toHaveText(entry_data.notes);
    await expect(this.page.locator(this.journal_manual_form_date_title)).toHaveText('Tanggal');
    try {
        await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveAttribute('value', formattedDate);
    } catch (err) {
        formattedDate = `${year}-${month}-${day-1}`;
        await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveAttribute('value', formattedDate);
    }
    // validate default save and cancel button form
    await expect(this.page.locator(this.journal_form_save_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_form_cancel_button)).toBeEnabled();
}

async EditFormManualEntry(entry_data){
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    let formattedDate = `${year}-${month}-${day}`;

    // form title
    await this.page.waitForSelector(this.journal_form_source_title);
    await expect(this.page.locator('text=Ubah Catatan')).toBeVisible();
    // validate default note source and disabled link for R1
    await expect(this.page.locator(this.journal_form_source_title)).toHaveText('Sumber Catatan');
    await expect(this.page.locator(this.journal_form_source_value)).toHaveText('Tulis Catatan Manual');
    await expect(this.page.locator(this.journal_form_change_source_link)).toHaveAttribute('class', /text-disabled/);
    // fill mandatory data
    await this.chooseCategories(entry_data.category);
    await this.page.fill(this.journal_manual_form_total_field, entry_data.input);
    await this.page.fill(this.journal_manual_form_notes_field_value, entry_data.notes);
    // validate value input form manual
    await expect(this.page.locator(this.journal_manual_form_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_manual_form_category_link)).toHaveText('Ganti');
    let cat = entry_data.category;
    if ( entry_data.category === 'Sewa Kantor') {
        cat = 'Sewa Kantor / Tempat Usaha';
    }
    await expect(this.page.locator(this.journal_manual_form_category_value)).toHaveText(cat);
    await expect(this.page.locator(this.journal_manual_form_total_title)).toHaveText('Total');
    let input_value = await this.page.locator(this.journal_manual_form_total_field).getAttribute('value');
    await expect(input_value.replace(/\D+/g, '')).toEqual(entry_data.input);
    await expect(this.page.locator(this.journal_manual_form_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_manual_form_notes_field_value)).toHaveText(entry_data.notes);
    await expect(this.page.locator(this.journal_manual_form_date_title)).toHaveText('Tanggal');
    try {
        await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveAttribute('value', formattedDate);
    } catch (err) {
        formattedDate = `${year}-${month}-${day-1}`;
        await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveAttribute('value', formattedDate);
    }
    // validate default save and cancel button form
    await expect(this.page.locator(this.journal_form_save_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_form_cancel_button)).toBeEnabled();
    await this.page.click(this.journal_form_save_button);
    await this.validateEditSuccess();
}

async openOrderDetails(order_index){
    await this.page.click(this.journal_table_categories + ">>nth="+order_index)
}

async validateOrderEntryDetails(entry_data){
    await this.page.waitForSelector(this.journal_entries_details_total_value, {timeout:10000})
    // order notes details entry
    await expect(this.page.locator(this.journal_entries_details_title)).toHaveText('Rincian Catatan');
    await expect(this.page.locator(this.journal_entries_details_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_entries_details_category_value)).toHaveText(entry_data.category);
    await expect(this.page.locator(this.journal_entries_details_category_icon)).toBeVisible();
    await expect(this.page.locator(this.journal_entries_details_marketplace)).toHaveText(entry_data.marketplace, {ignoreCase: true});
    await expect(this.page.locator(this.journal_entries_details_category_label)).toHaveText(entry_data.label, {ignoreCase: true});
    await expect(this.page.locator(this.journal_entries_details_date_title)).toHaveText('Tanggal');
    await expect(this.page.locator(this.journal_entries_details_date_value)).toHaveText(entry_data.date, {ignoreCase: true});
    await expect(this.page.locator(this.journal_entries_details_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_entries_details_notes_order_id)).toHaveText('Order ID:' + entry_data.order_id, {ignoreCase: true});
    await expect(this.page.locator(this.journal_entries_details_notes_invoice_id )).toHaveText('Invoice ID:' + entry_data.invoice_id, {ignoreCase: true});
    await expect(this.page.locator(this.journal_entries_details_total_title)).toHaveText('Total');
    await expect(this.page.locator(this.journal_entries_details_total_value)).toHaveText(entry_data.total_income);
    await expect(this.page.locator(this.journal_entries_details_deduction_title)).toHaveText(`Potongan Penjualan ${entry_data.promotion_name} & Biaya lainnya `);
    await expect(this.page.locator(this.journal_entries_details_deduction_value)).toHaveText(entry_data.deduction);
    await expect(this.page.locator(this.journal_entries_details_additional_info_title)).toHaveText('Info Tambahan');
    await expect(this.page.locator(this.journal_entries_details_additional_profit_title)).toHaveText('Profit');
    await expect(this.page.locator(this.journal_entries_details_additional_profit_value)).toHaveText(entry_data.profit);
    await expect(this.page.locator(this.journal_entries_details_additional_stock_title)).toHaveText('Stok');
    await expect(this.page.locator(this.journal_entries_details_additional_stock_value)).toHaveText(entry_data.stock);
    await expect(this.page.locator(this.journal_entries_details_order_information)).toHaveText('Kamu tidak dapat mengubah catatan yang berasal dari Impor Dokumen Toko Online.');
    await expect(this.page.locator(this.journal_entries_details_delete_button)).toBeVisible();
    await expect(this.page.locator(this.journal_entries_details_close_button)).toBeVisible();
}

async validateOrderEntryDetailsNew(entry_data){
    await this.page.waitForSelector(this.journal_entries_details_total_value, {timeout:10000})
    // order notes details entry
    await expect(this.page.locator(this.journal_entries_details_title)).toHaveText('Rincian Catatan');
    await expect(this.page.locator(this.journal_entries_details_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_entries_details_category_value)).toHaveText(entry_data.entry_category_name);
    await expect(this.page.locator(this.journal_entries_details_category_icon)).toBeVisible();
    await expect(this.page.locator(this.journal_entries_details_marketplace)).toHaveText(entry_data.marketplace, {ignoreCase: true});
    await expect(this.page.locator(this.journal_entries_details_store_name)).toHaveText(entry_data.store_name, {ignoreCase: true});
    await expect(this.page.locator(this.journal_entries_details_category_label)).toHaveText(entry_data.label, {ignoreCase: true});
    await expect(this.page.locator(this.journal_entries_details_date_title)).toHaveText('Tanggal');
    await expect(this.page.locator(this.journal_entries_details_date_value)).toHaveText(entry_data.date, {ignoreCase: true});
    await expect(this.page.locator(this.journal_entries_details_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_entries_details_notes_order_id)).toHaveText('Order ID:' + entry_data.order_id, {ignoreCase: true});
    await expect(this.page.locator(this.journal_entries_details_notes_invoice_id )).toHaveText('Invoice ID:' + entry_data.invoice_id, {ignoreCase: true});
    // Validate total sales if category name is "Penjualan"
    if (entry_data.entry_category_name == 'Penjualan') {
        await expect(this.page.locator(this.journal_entries_details_total_title)).toHaveText('Total');
        await expect(this.page.locator(this.journal_entries_details_total_value)).toHaveText(entry_data.total_income_value);
    }
    await expect(this.page.locator(this.journal_entries_details_deduction_title)).toHaveText(`Potongan Penjualan ${entry_data.promotion_name} & Biaya lainnya `);
    await expect(this.page.locator(this.journal_entries_details_deduction_value)).toHaveText(entry_data.deduction);
    await expect(this.page.locator(this.journal_entries_details_additional_info_title)).toHaveText('Info Tambahan');
    await expect(this.page.locator(this.journal_entries_details_additional_profit_title)).toHaveText('Profit');
    await expect(this.page.locator(this.journal_entries_details_additional_profit_value)).toHaveText(entry_data.profit);
    await expect(this.page.locator(this.journal_entries_details_additional_stock_title)).toHaveText('Stok');
    await expect(this.page.locator(this.journal_entries_details_additional_stock_value)).toHaveText(entry_data.stock);
    await expect(this.page.locator(this.journal_entries_details_order_information)).toHaveText('Kamu tidak dapat mengubah catatan yang berasal dari Impor Dokumen Toko Online.');
    await expect(this.page.locator(this.journal_entries_details_delete_button)).toBeVisible();
    await expect(this.page.locator(this.journal_entries_details_close_button)).toBeVisible();
}

async clickCloseOrderEntryDetails(){
    await this.page.click(this.journal_entries_details_close_button);
}

async clickDeleteOrderEntryDetails(){
    const question = "Penghapusan data dari orderan Toko Online tidak didukung. Untuk menghapus data, lakukan diskoneksi akun Toko Online. Klik 'Ya' untuk menuju halaman manajemen koneksi Toko Online.";
    await this.page.waitForSelector(this.journal_entries_details_delete_button);
    await this.page.click(this.journal_entries_details_delete_button);
    await expect(this.page.locator(this.journal_entries_details_order_information)).toHaveText(question);
    await expect(this.page.locator(this.journal_entries_details_confirm_goto_marketplace_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_entries_details_confirm_cancel_button)).toBeEnabled();

}

async clickConfirmGoToMarketplaceOrderEntryDetails(){
    await this.page.waitForSelector(this.journal_entries_details_confirm_goto_marketplace_button);
    await this.page.click(this.journal_entries_details_confirm_goto_marketplace_button);
}

async clickCancelDeleteOrderEntryDetails(){
    await this.page.waitForSelector(this.journal_entries_details_confirm_cancel_button);
    await this.page.click(this.journal_entries_details_confirm_cancel_button);
}

async clickChangeNoteSourceLink(){
    await this.page.waitForSelector(this.journal_form_change_source_link);
    await this.page.click(this.journal_form_change_source_link);
}
async changeNoteSource(new_source){
    await this.page.waitForSelector(this.journal_source_option_title);
    await expect(this.page.locator(this.journal_source_option_title)).toHaveText('Sumber Catatan');
    await expect(this.page.locator(this.journal_source_option_manual)).toHaveText('Tulis Catatan Manual');
    await expect(this.page.locator(this.journal_source_option_import)).toHaveText('Impor Dokumen .CSV / .XLSX');

    if ( new_source ===  'manual'){
        this.page.click(this.journal_source_option_manual);
    } else if (new_source === 'import'){
        this.page.click(this.journal_source_option_import);
    } else {
        console.error('params not available, change to "manual" or "import".')
    }
}

async validateNoteSource(new_source){
    // form title
    await this.page.waitForSelector(this.journal_form_title);
    await expect(this.page.locator(this.journal_form_title)).toHaveText('Tambah Catatan');
    // validate default note source and disabled link for R1
    await expect(this.page.locator(this.journal_form_source_title)).toHaveText('Sumber Catatan');

    if ( new_source ===  'manual'){
        await this.page.waitForTimeout(1000);
        await expect(this.page.locator(this.journal_form_source_value)).toHaveText('Tulis Catatan Manual');
    } else if (new_source === 'import'){
        await this.page.waitForTimeout(1000);
        await expect(this.page.locator(this.journal_form_import_source_value)).toHaveText('Impor Dokumen .CSV / .XLSX');
    } else {
        console.error('params not available, change to "manual" or "import".')
    }
}

async confirmChangeNoteSourceWithoutSaveCurrentInput(){
    // validate change note source confirmation modal
    await this.page.waitForSelector(this.journal_popup_change_source_title);
    await expect(this.page.locator(this.journal_popup_change_source_title)).toHaveText('Kamu yakin mau ganti catatan?');
    await expect(this.page.locator(this.journal_popup_change_source_desc)).toHaveText('Dengan mengganti sumber catatan, catatan saat ini tidak akan tersimpan. Simpan dan tambah baru untuk menyimpan catatan.');
    await expect(this.page.locator(this.journal_popup_change_source_save_button)).toHaveText('Simpan dan Tambah Baru');
    await expect(this.page.locator(this.journal_popup_change_source_change_button)).toHaveText('Ganti Sumber Catatan');
    await expect(this.page.locator(this.journal_popup_change_source_save_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_popup_change_source_change_button)).toBeEnabled();
    // click ganti sumber catatan button
    this.page.click(this.journal_popup_change_source_change_button);
}

async confirmChangeNoteSourceAndSaveCurrentInput(){
    // validate change note source confirmation modal
    await this.page.waitForSelector(this.journal_popup_change_source_title);
    await expect(this.page.locator(this.journal_popup_change_source_title)).toHaveText('Kamu yakin mau ganti catatan?');
    await expect(this.page.locator(this.journal_popup_change_source_desc)).toHaveText('Dengan mengganti sumber catatan, catatan saat ini tidak akan tersimpan. Simpan dan tambah baru untuk menyimpan catatan.');
    await expect(this.page.locator(this.journal_popup_change_source_save_button)).toHaveText('Simpan dan Tambah Baru');
    await expect(this.page.locator(this.journal_popup_change_source_change_button)).toHaveText('Ganti Sumber Catatan');
    await expect(this.page.locator(this.journal_popup_change_source_save_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_popup_change_source_change_button)).toBeEnabled();
    // click simpan dan tambah baru button
    this.page.click(this.journal_popup_change_source_save_button);
}

async chooseMarketplace(marketplace){
    switch (marketplace){
        case ('shopee'):
            await this.page.waitForSelector(this.journal_import_form_chips_shopee);
            await this.page.click(this.journal_import_form_chips_shopee);
            break;
        case ('tokopedia'):
            await this.page.waitForSelector(this.journal_import_form_chips_tokopedia);
            await this.page.click(this.journal_import_form_chips_tokopedia);
            break;
        case ('tiktok'):
            await this.page.click(this.journal_import_form_chips_tiktok);
            break;
        case ('melaka'):
            await this.page.waitForSelector(this.journal_import_form_chips_melaka);
            await this.page.click(this.journal_import_form_chips_melaka);
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }
}

async validateSelectedMarketplace(marketplace){
    switch (marketplace){
        case ('shopee'):
            await this.page.waitForSelector(this.journal_import_form_chips_shopee)
            await expect(this.page.locator(this.journal_import_form_chips_shopee)).toHaveText('Shopee');
            await expect(this.page.locator(this.journal_import_form_chips_shopee)).toHaveAttribute('aria-current','true');
            break;
        case ('tokopedia'):
            await this.page.waitForSelector(this.journal_import_form_chips_tokopedia)
            await expect(this.page.locator(this.journal_import_form_chips_tokopedia)).toHaveText('Tokopedia');
            await expect(this.page.locator(this.journal_import_form_chips_tokopedia)).toHaveAttribute('aria-current','true');
            break;
        case ('tiktok'):
            await this.page.waitForSelector(this.journal_import_form_chips_tiktok)
            await expect(this.page.locator(this.journal_import_form_chips_tiktok)).toHaveText('TikTok');
            await expect(this.page.locator(this.journal_import_form_chips_tiktok)).toHaveAttribute('aria-current','true');
            break;
        case ('melaka'):
            await this.page.waitForSelector(this.journal_import_form_chips_melaka)
            await expect(this.page.locator(this.journal_import_form_chips_melaka)).toHaveText('Melaka');
            await expect(this.page.locator(this.journal_import_form_chips_melaka)).toHaveAttribute('aria-current','true');
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }
}

async validateInstruction(marketplace){
    await this.validateSelectedMarketplace(marketplace);
    await expect(this.page.locator(this.journal_import_form_instruction_title)).toHaveText('Langkah Mendapatkan Dokumen');
    switch (marketplace){
        case ('shopee'):
            await this.validateShopeeInstruction();
            // validateHint
            await expect(this.page.locator(this.journal_import_form_filename_hint)).toHaveText('Hanya bisa impor dokumen dengan ekstensi .xlsx & hanya 100 data pertama yang akan terimpor.')
            break;
        case ('tokopedia'):
            await this.validateTokopediaInstruction();
             // validateHint
             await expect(this.page.locator(this.journal_import_form_filename_hint)).toHaveText('Hanya bisa impor dokumen dengan ekstensi .xlsx & hanya 100 data pertama yang akan terimpor.')
            break;
        case ('tiktok'):
            await this.validateTikTokInstruction();
             // validateHint
             await expect(this.page.locator(this.journal_import_form_filename_hint)).toHaveText('Hanya bisa impor dokumen dengan ekstensi .csv & hanya 100 data pertama yang akan terimpor.')
            break;
        case ('melaka'):
            await this.validateMelakaInstruction();
             // validateHint
             await expect(this.page.locator(this.journal_import_form_filename_hint)).toHaveText('Hanya bisa impor dokumen dengan ekstensi .csv & hanya 100 data pertama yang akan terimpor.')
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }

    await this.validateUploadSection(marketplace);
    await expect(this.page.locator(this.journal_import_form_upload_submit_button).nth(1)).toBeDisabled();
    await expect(this.page.locator(this.journal_import_form_upload_cancel_button)).toBeEnabled();
}

async validateShopeeInstruction(){
    const instructions_title = 'Langkah - langkah mendownload laporan dari toko online shopee';
    const instructions_1 = 'Ke Shopee Seller Center.';
    const instructions_2 = 'Pilih menu Pesanan Saya.';
    const instructions_3 = 'Sebelum diexport, perhatikan batas Waktu Pesanan Dibuat.';
    const instructions_4 = 'Lalu pilih Download.';

    await expect(this.page.locator(this.journal_import_form_instruction_shopee)).toContainText(instructions_title);
    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(0)).toContainText(instructions_1);
    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(1)).toContainText(instructions_2);
    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(2)).toContainText(instructions_3);
    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(3)).toContainText(instructions_4);
}

async validateTokopediaInstruction(){
    const instructions_title = 'Langkah - langkah mendownload laporan dari toko online Tokopedia';
    const instructions_1 = 'Ke Tokopedia Seller Center.';
    const instructions_2 = 'Pilih menu Pesanan Saya.';
    const instructions_3 = 'Sebelum diexport, perhatikan batas Waktu Pesanan Dibuat.';
    const instructions_4 = 'Lalu pilih Download.';

    await expect(this.page.locator(this.journal_import_form_instruction_tokopedia)).toContainText(instructions_title);
    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(0)).toContainText(instructions_1);
    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(1)).toContainText(instructions_2);
    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(2)).toContainText(instructions_3);
    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(3)).toContainText(instructions_4);
}

async validateTikTokInstruction(){
    const instructions_title = 'Langkah - langkah mendownload laporan dari toko online tiktok';
    const instructions_1 = 'Ke TikTok Seller Center.';
    const instructions_2 = 'Pilih menu Pesanan Saya.';
    const instructions_3 = 'Sebelum diexport, perhatikan batas Waktu Pesanan Dibuat.';
    const instructions_4 = 'Lalu pilih Download.';

    await expect(this.page.locator(this.journal_import_form_instruction_tiktok)).toContainText(instructions_title);
    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(0)).toContainText(instructions_1);
    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(1)).toContainText(instructions_2);
    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(2)).toContainText(instructions_3);
    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(3)).toContainText(instructions_4);
}

async validateMelakaInstruction(){
    const instructions_1 = 'Download template yang kami sediakan dalam bentuk dokumen CSV.';
    const instructions_2 = 'Sesuaikan isi dokumen CSV dengan kebutuhanmu.';
    const instructions_3 = 'Pilih kategori yang sesuai dari daftar yang ada di lembar ke-2 dokumen CSV.';
    const instructions_4 = 'Upload dokumen CSV yang sudah disesuaikan melalui tombol upload dokumen.';

    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(0)).toContainText(instructions_1);
    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(1)).toContainText(instructions_2);
    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(2)).toContainText(instructions_3);
    await expect(this.page.locator(this.journal_import_form_instruction_step).nth(3)).toContainText(instructions_4);
    await expect(this.page.locator(this.journal_import_form_melaka_download_button)).toHaveText('Download template');
    await expect(this.page.locator(this.journal_import_form_melaka_download_button)).toBeEnabled();
}

async validateUploadSection(marketplace){
    const non_melaka = 'Pilih salah satu laporan pesanan toko online Kamu untuk melihat keuntungan dari penjualan.'
    const melaka = 'Impor dokumen Melaka kamu disini.'

    await expect(this.page.locator(this.journal_import_form_upload_field_title)).toHaveText('Impor Dokumen Pemasukan');
    await expect(this.page.locator(this.journal_import_form_upload_submit_button).nth(0)).toHaveText('Upload Dokumen');
    await expect(this.page.locator(this.journal_import_form_upload_submit_button).nth(0)).toBeEnabled();

    if (marketplace === 'melaka'){
        await expect(this.page.locator(this.journal_import_form_upload_filed_desc)).toHaveText(melaka);
    } else {
        await expect(this.page.locator(this.journal_import_form_upload_filed_desc)).toHaveText(non_melaka);
    }
}

async uploadOrderEntriesFile(marketplace){
    let filePath = '';
    switch (marketplace){
        case ('shopee'):
            filePath = '/path/to/shopee.xlsx';
            break;
        case ('tokopedia'):
            filePath = '/path/to/tokopedia.xlsx';
            break;
         case ('tokopedia_wrong_file'):
            filePath = '/path/to/tokopedia_error.xlsx';
            break;
        case ('tiktok'):
            filePath = '/path/to/tiktok.csv';
            break;
        case ('tiktok_wrong_file'):
            filePath = '/path/to/tiktok_error.csv';
            break;
        case ('melaka'):
            filePath = '/path/to/melaka.csv';
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }
    // Locate the file input element and set the file path to upload
    await this.page.locator(this.journal_import_form_upload_input_file).setInputFiles(filePath);
    await this.page.click(this.journal_import_form_upload_submit_button);
}

async validateUploadSuccess(){
    await this.page.waitForSelector(this.journal_snackbar_success);
    await expect(this.page.locator(this.journal_snackbar_success)).toHaveText('Upload dokumen berhasil!');
    await this.page.waitForTimeout(5000);
}

async validateSetCOGSPopup(data){
    await this.page.waitForSelector(this.journal_change_cogs_title);
    await expect(this.page.locator(this.journal_change_cogs_title)).toHaveText('Ubah Total Harga Modal');
    await expect(this.page.locator(this.journal_change_cogs_desc)).toHaveText('Apakah kamu ingin mengubah total harga modal dari produk yang diimpor?');
    await expect(this.page.locator(this.journal_change_cogs_total_sales_title)).toHaveText('Total Penjualan');
    await expect(this.page.locator(this.journal_change_cogs_total_sales_value)).toHaveText(data.total_sales);
    await expect(this.page.locator(this.journal_change_cogs_total_sales_tooltip_icon)).toBeVisible();
    await expect(this.page.locator(this.journal_change_cogs_type_title)).toHaveText('Tipe Total Harga Modal');
    await expect(this.page.locator(this.journal_change_cogs_type_dropdown)).toHaveText('Jumlah Pasti (Rp)');
    await expect(this.page.locator(this.journal_change_cogs_total_cogs_field_title)).toHaveText('Total Harga Modal dalam Rupiah');
    await expect(this.page.locator(this.journal_change_cogs_total_cogs_field)).toBeVisible();
    await expect(this.page.locator(this.journal_change_cogs_total_product_title)).toHaveText('Jumlah Produk Diberi Harga');
    await expect(this.page.locator(this.journal_change_cogs_total_product_value)).toHaveText(data.total_product);
    await expect(this.page.locator(this.journal_change_cogs_calculated_cogs_title)).toHaveText('Harga Modal Per Produk');
    await expect(this.page.locator(this.journal_change_cogs_calculated_cogs_value)).toHaveText('Rp 0');
    await expect(this.page.locator(this.journal_change_cogs_save_button)).toBeEnabled()
    await expect(this.page.locator(this.journal_change_cogs_skip_button)).toBeEnabled();
}

async notSetGlobalCOGS(data){
    // validate cogs popup
    await this.validateSetCOGSPopup(data);
    // click not set cogs
    await this.page.click(this.journal_change_cogs_skip_button);
}

async setGlobalCOGS(data, type, value){
    // validate cogs popup
    await this.validateSetCOGSPopup(data);
    if (type == 'percentage'){
        await this.page.click(this.journal_change_cogs_type_dropdown);
        await this.page.waitForSelector(this.journal_change_cogs_type_option_fix_amount);
        await expect(this.page.locator(this.journal_change_cogs_type_option_fix_amount)).toBeVisible();
        await expect(this.page.locator(this.journal_change_cogs_type_option_percentage)).toBeVisible();
        // set percentage
        await this.page.click(this.journal_change_cogs_type_option_percentage);
        await expect(this.page.locator(this.journal_change_cogs_type_dropdown)).toHaveText('Persentase');
    }
    // set cogs
    await this.page.click(this.journal_change_cogs_total_cogs_field);
    await this.page.fill(this.journal_change_cogs_total_cogs_field, value);
    // click save set cogs
    await this.page.click(this.journal_change_cogs_save_button);
}

async clickDownload(){
    await this.page.click(this.journal_import_form_melaka_download_button);
}

async validateDownloadSuccess(){
    //await this.page.waitForSelector(this.journal_snackbar_success);
    //await expect(this.page.locator(this.journal_snackbar_success)).toHaveText('Download template berhasil!');
    await expect(this.page.locator(this.journal_import_form_melaka_download_button)).toBeDisabled();
}

async validateAddEntrySuccess(){
    await this.page.waitForSelector(this.journal_snackbar_success);
    await expect(this.page.locator(this.journal_snackbar_success)).toHaveText('Tambah catatan berhasil!');
    await this.page.waitForTimeout(5000);
}

async validateDeleteSuccess(){
    await this.page.waitForSelector(this.journal_snackbar_success);
    await expect(this.page.locator(this.journal_snackbar_success)).toHaveText('Catatan berhasil dihapus!');
    await this.page.waitForTimeout(5000);
}

async validateEditSuccess(){
    await this.page.waitForSelector(this.journal_snackbar_success);
    await expect(this.page.locator(this.journal_snackbar_success)).toHaveText('Catatan berhasil diubah!');
    await this.page.waitForTimeout(5000);
}

async validateWrongFormatFile(){
    await this.page.waitForSelector(this.journal_import_error_notification_bar);
    await expect(this.page.locator(this.journal_import_error_notification_bar_title)).toHaveText('Ada kesalahan impor dokumen');
    await expect(this.page.locator(this.journal_import_error_notification_bar_content)).toHaveText('Mohon impor dokumen menggunakan ekstensi .csv atau .xlsx');
}

async validateWrongContentFile(){
    await this.page.waitForSelector(this.journal_import_error_notification_bar);
    await expect(this.page.locator(this.journal_import_error_notification_bar_title)).toHaveText('Ada kesalahan impor dokumen');
    await expect(this.page.locator(this.journal_import_error_notification_bar_content)).toHaveText('Kesalahan pada baris ke 100 kolom Kategori. Silakan periksa kembali dokumen Kamu.');
}

async clickDetailsSummary(){
    await this.page.waitForSelector(this.journal_summary_details_button);
    await expect(this.page.locator(this.journal_summary_details_button)).toHaveText('Ringkasan Catatan Keuangan');
    await this.page.click(this.journal_summary_details_button + ' ~ div');
}

async validateDetailsSummary(data, period, hint_value=''){
    let lastTwoDigits = period.slice(-2);
    // Convert the last two digits into an integer
    let month = parseInt(lastTwoDigits, 10);
    let hint = await dateFormater.hintFilterAccjur();
    let date_range = hint.get(month);
    console.log('hint: '+hint_value);
    date_range = hint_value === '' ? date_range : hint_value
    const mulaiIndex = date_range.indexOf("Mulai");
    date_range = date_range.slice(mulaiIndex + 5).trim();

    await this.page.waitForSelector(this.journal_summary_details_title);
    // Release 3 -> await expect(this.page.locator(his.journal_summary_details_export_pdf)).toBeVisible();
    await expect(this.page.locator(this.journal_summary_details_title)).toHaveText('Catatan Keuangan');
    await expect(this.page.locator(this.journal_summary_details_period_title)).toHaveText('Periode terpilih:');
    await expect(this.page.locator(this.journal_summary_details_period_value)).toHaveText(data.period);
    await expect(this.page.locator(this.journal_summary_details_selected_date_title)).toHaveText('Tanggal terpilih:');
    await expect(this.page.locator(this.journal_summary_details_selected_date_value)).toHaveText(date_range);
    // income
    await expect(this.page.locator(this.journal_summary_details_total_income_variable)).toHaveText('Pemasukan');
    await expect(this.page.locator(this.journal_summary_details_total_income_value)).toHaveText(data.total_income);
    await expect(this.page.locator(this.journal_summary_details_nett_income_variable)).toHaveText('Penjualan Bersih');
    await expect(this.page.locator(this.journal_summary_details_nett_income_value)).toHaveText(data.nett_income);
    await expect(this.page.locator(this.journal_summary_details_gross_income_variable)).toHaveText('Penjualan kotor');
    await expect(this.page.locator(this.journal_summary_details_gross_income_value)).toHaveText(data.gross_income);
    await expect(this.page.locator(this.journal_summary_details_income_deduction_variable)).toHaveText('Potongan Penjualan (Diskon, Voucher & Biaya Lainnya)');
    await expect(this.page.locator(this.journal_summary_details_income_deduction_value)).toHaveText(data.income_deduction);
    await expect(this.page.locator(this.journal_summary_details_other_income_variable)).toHaveText('Pendapatan Lainnya');
    await expect(this.page.locator(this.journal_summary_details_other_income_value)).toHaveText(data.other_income);
    // expense
    await expect(this.page.locator(this.journal_summary_details_total_expense_variable)).toHaveText('Pengeluaran');
    await expect(this.page.locator(this.journal_summary_details_total_expense_value)).toHaveText(data.total_expense);
    await expect(this.page.locator(this.journal_summary_details_hpp_expense_variable)).toHaveText('Harga Pokok Penjualan');
    await expect(this.page.locator(this.journal_summary_details_hpp_expense_value)).toHaveText(data.hpp_expense);
    await expect(this.page.locator(this.journal_summary_details_ops_expense_variable)).toHaveText('Operasional');
    await expect(this.page.locator(this.journal_summary_details_ops_expense_value)).toHaveText(data.ops_expense);
}

async validateDetailsSummaryIsDraw(data,period){
    const tooltip_content_gross = 'Laba/Rugi Kotor = Total Pemasukan - Harga Pokok Penjualan';
    const tooltip_content_nett = 'Laba/Rugi Bersih = Total Pemasukan - Total Pengeluaran';
    const tooltip_content_margin = 'Margin = Laba/Rugi Bersih ÷ Total Pemasukan';

    await this.validateDetailsSummary(data,period);
    await expect(this.page.locator(this.journal_summary_details_result_title)).toHaveText('Laba/Rugi');
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_icon)).toBeVisible();
    await expect(this.page.locator(this.journal_summary_details_result_gross_title)).toHaveText('Laba Kotor');
    await expect(this.page.locator(this.journal_summary_details_result_gross_value)).toHaveText(data.result_gross);
    // TO DO add validation css orange color background
    await expect(this.page.locator(this.journal_summary_details_result_nett_title)).toHaveText('Laba Bersih');
    await expect(this.page.locator(this.journal_summary_details_result_nett_value)).toHaveText('Rp 0');
    await expect(this.page.locator(this.journal_summary_details_result_margin_title)).not.toBeVisible();
    await expect(this.page.locator(this.journal_summary_details_result_margin_value)).not.toBeVisible();
    await expect(this.page.locator(this.journal_summary_details_result_draw_info)).toHaveText('Sepertinya kamu perlu atur kembali penjualan Kamu.')
    await expect(this.page.locator(this.journal_summary_details_close_button)).toHaveText('Tutup');
    await expect(this.page.locator(this.journal_summary_details_close_button)).toBeEnabled();
    // click tooltip
    await this.page.click(this.journal_summary_details_result_tooltip_icon)
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_message)).toContainText(tooltip_content_gross);
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_message)).toContainText(tooltip_content_nett);
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_message)).toContainText(tooltip_content_margin);
}

async validateDetailsSummaryIsProfit(data,period){
    const tooltip_content_gross = 'Laba/Rugi Kotor = Total Pemasukan - Harga Pokok Penjualan';
    const tooltip_content_nett = 'Laba/Rugi Bersih = Total Pemasukan - Total Pengeluaran';
    const tooltip_content_margin = 'Margin = Laba/Rugi Bersih ÷ Total Pemasukan';

    await this.validateDetailsSummary(data,period);
    await expect(this.page.locator(this.journal_summary_details_result_title)).toHaveText('Laba/Rugi');
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_icon)).toBeVisible();
    await expect(this.page.locator(this.journal_summary_details_result_gross_title)).toHaveText('Laba Kotor');
    await expect(this.page.locator(this.journal_summary_details_result_gross_value)).toHaveText(data.result_gross);
    // TO DO add validation css green color background
    await expect(this.page.locator(this.journal_summary_details_result_nett_title)).toHaveText('Laba Bersih');
    await expect(this.page.locator(this.journal_summary_details_result_nett_value)).toHaveText(data.result_nett);
    await expect(this.page.locator(this.journal_summary_details_result_margin_title)).toHaveText('Margin Kamu sebesar');
    await expect(this.page.locator(this.journal_summary_details_result_margin_value)).toHaveText(data.result_margin);
    await expect(this.page.locator(this.journal_summary_details_close_button)).toHaveText('Tutup');
    await expect(this.page.locator(this.journal_summary_details_close_button)).toBeEnabled();
    // click tooltip
    await this.page.click(this.journal_summary_details_result_tooltip_icon)
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_message)).toContainText(tooltip_content_gross);
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_message)).toContainText(tooltip_content_nett);
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_message)).toContainText(tooltip_content_margin);

}

async validateDetailsSummaryIsLoss(data, period){
    const tooltip_content_gross = 'Laba/Rugi Kotor = Total Pemasukan - Harga Pokok Penjualan';
    const tooltip_content_nett = 'Laba/Rugi Bersih = Total Pemasukan - Total Pengeluaran';
    const tooltip_content_margin = 'Margin = Laba/Rugi Bersih ÷ Total Pemasukan';

    await this.validateDetailsSummary(data, period);
    await expect(this.page.locator(this.journal_summary_details_result_title)).toHaveText('Laba/Rugi');
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_icon)).toBeVisible();
    await expect(this.page.locator(this.journal_summary_details_result_gross_title)).toHaveText('Laba Kotor');
    await expect(this.page.locator(this.journal_summary_details_result_gross_value)).toHaveText(data.result_gross);
    await expect(this.page.locator(this.journal_summary_details_result_nett_title)).toHaveText('Laba Bersih');
    await expect(this.page.locator(this.journal_summary_details_result_nett_value)).toHaveText(data.result_nett);
    await expect(this.page.locator(this.journal_summary_details_result_margin_title)).toHaveText('Margin Kamu sebesar');
    await expect(this.page.locator(this.journal_summary_details_result_margin_value)).toHaveText(data.result_margin);
    // TO DO add validation css red color background
    await expect(this.page.locator(this.journal_summary_details_close_button)).toHaveText('Tutup');
    await expect(this.page.locator(this.journal_summary_details_close_button)).toBeEnabled();
    // click tooltip
    await this.page.click(this.journal_summary_details_result_tooltip_icon)
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_message)).toContainText(tooltip_content_gross);
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_message)).toContainText(tooltip_content_nett);
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_message)).toContainText(tooltip_content_margin);
}

async validateDetailsSummaryIsNoOpsValue(data,period,hint=''){
    const tooltip_content_gross = 'Laba/Rugi Kotor = Total Pemasukan - Harga Pokok Penjualan';
    const tooltip_content_nett = 'Laba/Rugi Bersih = Total Pemasukan - Total Pengeluaran';
    const tooltip_content_margin = 'Margin = Laba/Rugi Bersih ÷ Total Pemasukan';

    await this.validateDetailsSummary(data,period,hint);
    await expect(this.page.locator(this.journal_summary_details_result_title)).toHaveText('Laba/Rugi');
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_icon)).toBeVisible();
    await expect(this.page.locator(this.journal_summary_details_result_gross_title)).toHaveText('Laba Kotor');
    await expect(this.page.locator(this.journal_summary_details_result_gross_value)).toHaveText(data.result_gross);
    await expect(this.page.locator(this.journal_summary_details_result_nett_title)).not.toBeVisible();
    await expect(this.page.locator(this.journal_summary_details_result_nett_value)).not.toBeVisible();
    await expect(this.page.locator(this.journal_summary_details_result_margin_title)).not.toBeVisible();
    await expect(this.page.locator(this.journal_summary_details_result_margin_value)).not.toBeVisible();
    await expect(this.page.locator(this.journal_summary_details_result_no_ops_info)).toHaveText('Data pengeluaran belum lengkap. Isi pengeluaran operasional dan modal penjualan untuk menghitung Laba Bersih.')
    // TO DO add validation css red color background
    await expect(this.page.locator(this.journal_summary_details_close_button)).toHaveText('Tutup');
    await expect(this.page.locator(this.journal_summary_details_close_button)).toBeEnabled();
    // click tooltip
    await this.page.click(this.journal_summary_details_result_tooltip_icon)
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_message)).toContainText(tooltip_content_gross);
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_message)).toContainText(tooltip_content_nett);
    await expect(this.page.locator(this.journal_summary_details_result_tooltip_message)).toContainText(tooltip_content_margin);
}

async validateFormManualEntryWithoutProduct(){
    var today = ''; // to do date today
    // form title
    await this.page.waitForSelector(this.journal_form_title);
    await expect(this.page.locator(this.journal_form_title)).toHaveText('Tambah Catatan');
    // validate default note source and disabled link for R1
    await expect(this.page.locator(this.journal_form_source_title)).toHaveText('Sumber Catatan');
    await expect(this.page.locator(this.journal_form_source_value)).toHaveText('Tulis Catatan Manual');
    await expect(this.page.locator(this.journal_form_change_source_link)).toBeDisabled();
    // validate value input form manual
    await expect(this.page.locator(this.journal_manual_form_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_manual_form_category_link)).toHaveText('Ganti');
    await expect(this.page.locator(this.journal_manual_form_category_value)).toHaveText('Harga Pokok Penjualan');
    await expect(this.page.locator(this.journal_manual_form_total_title)).toHaveText('Total');
    await expect(this.page.locator(this.journal_manual_form_total_field)).toHaveText('Rp ');
    await expect(this.page.locator(this.journal_manual_form_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_manual_form_notes_field)).toHaveAttribute('placeholder', '')
    await expect(this.page.locator(this.journal_manual_form_date_title)).toHaveText('Tanggal');
    await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveText(today);
    // validate default save and cancel button form
    await expect(this.page.locator(this.journal_form_save_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_form_cancel_button)).toBeEnabled();
}

async validateFormManualEntryWithProduct(){
    var today = ''; // to do date today
    // form title
    await this.page.waitForSelector(this.journal_form_title);
    await expect(this.page.locator(this.journal_form_title)).toHaveText('Tambah Catatan');
    // validate default note source and disabled link for R1
    await expect(this.page.locator(this.journal_form_source_title)).toHaveText('Sumber Catatan');
    await expect(this.page.locator(this.journal_form_source_value)).toHaveText('Tulis Catatan Manual');
    await expect(this.page.locator(this.journal_form_change_source_link)).toBeDisabled();
    // validate value input form manual
    await expect(this.page.locator(this.journal_manual_form_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_manual_form_category_link)).toHaveText('Ganti');
    await expect(this.page.locator(this.journal_manual_form_category_value)).toHaveText('Harga Pokok Penjualan');
    await expect(this.page.locator(this.journal_manual_form_choose_product_title)).toHaveText('Pilih Produk Masuk');
    await expect(this.page.locator(this.journal_manual_form_choose_product_link)).toHaveText('Pilih Barang');
    await expect(this.page.locator(this.journal_manual_form_total_title)).toHaveText('Total');
    await expect(this.page.locator(this.journal_manual_form_total_field)).toHaveText('Rp ');
    await expect(this.page.locator(this.journal_manual_form_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_manual_form_notes_field)).toHaveAttribute('placeholder', '')
    await expect(this.page.locator(this.journal_manual_form_date_title)).toHaveText('Tanggal');
    await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveText(today);
    // validate default save and cancel button form
    await expect(this.page.locator(this.journal_form_save_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_form_cancel_button)).toBeEnabled();
}

async clickChooseProduct(){
    await this.page.click(this.journal_manual_form_choose_product_link);
}

async validateProductWithoutCOGSDisplayed(products_data){
   // product list modal
   await this.page.waitForSelector(this.journal_product_list_title);
   await expect(this.page.locator(this.journal_product_list_title)).toHaveText('Pilih Produk Masuk');
   await expect(this.page.locator(this.journal_product_date_stock_in_title)).toHaveText('Tanggal Stok Masuk');
   await expect(this.page.locator(this.journal_product_date_stock_in_value)).toHaveText(products_data.date_stock_in);
   await expect(this.page.locator(this.journal_product_name)).toHaveText(products_data.product_name);
   await expect(this.page.locator(this.journal_product_name_expand_icon)).toBeVisible();
   await expect(this.page.locator(this.journal_product_variant_name)).toHaveText(products_data.product_variant_name);
   await expect(this.page.locator(this.journal_product_variant_sku)).toHaveText(products_data.product_variant_sku);
   await expect(this.page.locator(this.journal_product_variant_name_radio_button)).not.toBeChecked();
   await expect(this.page.locator(this.journal_product_total_stock_in_title)).toHaveText('Jumlah Stok Masuk');
   await expect(this.page.locator(this.journal_product_total_stock_in_value)).toHaveText(products_data.product_total_stock_in);
}

async chooseProductWithoutCOGS(){
    await this.page.click(this.journal_product_variant_name_radio_button);
}

async validateProductSelectedOnForm(products){
    var today = ''; // to do date today
    // form title
    await this.page.waitForSelector(this.journal_form_title);
    await expect(this.page.locator(this.journal_form_title)).toHaveText('Tambah Catatan');
    // validate default note source and disabled link for R1
    await expect(this.page.locator(this.journal_form_source_title)).toHaveText('Sumber Catatan');
    await expect(this.page.locator(this.journal_form_source_value)).toHaveText('Tulis Catatan Manual');
    await expect(this.page.locator(this.journal_form_change_source_link)).toBeDisabled();
    // validate value input form manual
    await expect(this.page.locator(this.journal_manual_form_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_manual_form_category_link)).toHaveText('Ganti');
    await expect(this.page.locator(this.journal_manual_form_category_value)).toHaveText('Harga Pokok Penjualan');
    await expect(this.page.locator(this.journal_manual_form_choose_product_title)).toHaveText('Pilih Produk Masuk');
    await expect(this.page.locator(this.journal_manual_form_choose_product_value)).toHaveText(products);
    await expect(this.page.locator(this.journal_manual_form_choose_product_link)).toHaveText('Ganti');
    await expect(this.page.locator(this.journal_manual_form_total_title)).toHaveText('Total');
    await expect(this.page.locator(this.journal_manual_form_total_field)).toHaveText('Rp ');
    await expect(this.page.locator(this.journal_manual_form_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_manual_form_notes_field)).toHaveAttribute('placeholder', '')
    await expect(this.page.locator(this.journal_manual_form_date_title)).toHaveText('Tanggal');
    await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveText(today);
    // validate default save and cancel button form
    await expect(this.page.locator(this.journal_form_save_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_form_cancel_button)).toBeEnabled();
}

async validateStockInEntryDetails(entry_data){
    // manual notes details entry
    await expect(this.page.locator(this.journal_entries_details_title)).toHaveText('Rincian Catatan');
    await expect(this.page.locator(this.journal_entries_details_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_entries_details_category_icon)).toBeVisible();
    await expect(this.page.locator(this.journal_entries_details_category_value)).toHaveText('Harga Pokok Penjualan');
    await expect(this.page.locator(this.journal_entries_details_category_label)).toHaveText('Pengeluaran');
    await expect(this.page.locator(this.journal_entries_details_date_title)).toHaveText('Tanggal');
    await expect(this.page.locator(this.journal_entries_details_date_value)).toHaveText(entry_data.date);
    await expect(this.page.locator(this.journal_entries_details_note_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_entries_details_note_value)).toHaveText(entry_data.product_variant_name);
    await expect(this.page.locator(this.journal_entries_details_total_title)).toHaveText('Total');
    await expect(this.page.locator(this.journal_entries_details_total_value)).toHaveText(entry_data.value);
    await expect(this.page.locator(this.journal_entries_details_delete_button)).toBeVisible();
    await expect(this.page.locator(this.journal_entries_details_change_button)).toBeVisible();
}

async validateConfirmSetCOGSSelectedProduct(products_data, base_price){
    // change product cogs modal
    await this.page.waitForSelector(this.journal_change_cogs_product_title);
    await expect(this.page.locator(this.journal_change_cogs_product_title)).toHaveText('Ubah Harga Modal');
    await expect(this.page.locator(this.journal_change_cogs_product_desc)).toHaveText('Apakah kamu ingin mengubah harga modal produk langsung?');
    await expect(this.page.locator(this.journal_change_cogs_product_image)).toBeVisible();
    await expect(this.page.locator(this.journal_change_cogs_product_variant_name)).toHaveText(products_data.product_variant_name);
    await expect(this.page.locator(this.journal_change_cogs_product_variant_sku)).toHaveText(products_data.product_variant_sku);
    await expect(this.page.locator(this.journal_change_cogs_product_total_stock_in_title)).toHaveText('Jumlah Stok Masuk');
    await expect(this.page.locator(this.journal_change_cogs_product_total_stock_in_value)).toHaveText(products_data.product_total_stock_in);
    await expect(this.page.locator(this.journal_change_cogs_product_base_price_title)).toHaveText('Harga Modal');
    await expect(this.page.locator(this.journal_change_cogs_product_base_price_value)).toHaveText(base_price + '/pcs');
    await expect(this.page.locator(this.journal_change_cogs_product_save_button)).toHaveText('Ya, Simpan Harga Modal');
    await expect(this.page.locator(this.journal_change_cogs_product_save_button)).toBeEnabled();
    await expect(this.page.locator(this.journal_change_cogs_product_skip_button)).toHaveText('Simpan Tanpa Ubah Harga Modal');
    await expect(this.page.locator(this.journal_change_cogs_product_skip_button)).toBeEnabled();
}

async clickSaveCOGSSelectedProduct(){
    await this.page.click(this.journal_change_cogs_product_save_button);
}

async clickContinueWithoutSaveCOGSSelectedProduct(){
    await this.page.click(this.journal_change_cogs_product_skip_button);
}

async clickExportToExcel(){
    await this.page.waitForSelector(this.journal_export_excel);
    await expect(this.page.locator( this.journal_export_excel)).toHaveText('Export');
    // Start waiting for download before clicking. Note no await.
    const downloadPromise = this.page.waitForEvent('download');
    await this.page.click(this.journal_export_excel)
    const download = await downloadPromise;
    var path = await download.path();

    if (path != ''){
        console.log('successfully downloaded ' + path);
    } else {
        console.log('download failed ' + path);
    }
}

async validateExportToExcelSuccess(){
}

async clickExportDetailsSummariesToPDF(){
    // form title
    await this.page.waitForSelector(this.journal_summary_details_export_pdf);
    await expect(this.page.locator(this.journal_summary_details_export_pdf)).toHaveText('Export PDF');
    await this.page.click(this.journal_summary_details_export_pdf);
}

async validateExportToPDFSuccess(){
    await this.page.waitForSelector(this.accjur_snackbar_summary_success);
    await expect(this.page.locator(this.accjur_snackbar_summary_success)).toHaveText('Berhasil download laporan!');
}

async validatePreviousCategoryStillExist(category){
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    let formattedDate = `${year}-${month}-${day}`;
    // form title
    await this.page.waitForSelector(this.journal_form_title);
    await expect(this.page.locator(this.journal_form_title)).toHaveText('Tambah Catatan');
    // validate default note source
    await expect(this.page.locator(this.journal_form_source_title)).toHaveText('Sumber Catatan');
    await expect(this.page.locator(this.journal_form_source_value)).toHaveText('Tulis Catatan Manual');
    // validate default input form manual
    await expect(this.page.locator(this.journal_manual_form_category_title)).toHaveText('Kategori Catatan');
    await expect(this.page.locator(this.journal_manual_form_category_link)).toHaveText('Ganti');
    let cat = category;
    if ( category === 'Sewa Kantor') {
        cat = 'Sewa Kantor / Tempat Usaha';
    }
    await expect(this.page.locator(this.journal_manual_form_category_value)).toHaveText(cat);
    await expect(this.page.locator(this.journal_manual_form_total_title)).toHaveText('Total');
    let input_value = await this.page.locator(this.journal_manual_form_total_field).getAttribute('value');
    expect(input_value.replace(/\D+/g, '')).toEqual('0');
    await expect(this.page.locator(this.journal_manual_form_notes_title)).toHaveText('Keterangan');
    await expect(this.page.locator(this.journal_manual_form_notes_field)).toHaveText('Tulis keterangan')
    await expect(this.page.locator(this.journal_manual_form_date_title)).toHaveText('Tanggal');
    try {
        await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveAttribute('value', formattedDate);
    } catch (err) {
        let formattedDate = `${year}-${month}-${day-1}`;
        await expect(this.page.locator(this.journal_manual_form_date_value)).toHaveAttribute('value', formattedDate);
    }
    // validate default save and cancel button form
    await expect(this.page.locator(this.journal_form_save_button)).toBeDisabled();
    await expect(this.page.locator(this.journal_form_cancel_button)).toBeEnabled();
}

async backToCatatanKeuanganViaBreadcrum(){
    await this.page.waitForSelector(this.breadcrum_catatan_keuangan);
    await this.page.click(this.breadcrum_catatan_keuangan);
}

async accJournalCheckFinancingBannerAndClose(){
    try{
        await this.page.waitForSelector(this.accjur_finance_banner_contact_cs,{timeout:10000});
        const bannerVisible = await this.page.locator(this.accjur_finance_banner_close).isVisible();
        const mobileview = await this.page.locator(this.accjur_finance_banner_close_mobile).isVisible();
        if (mobileview) {
            await this.page.click(this.accjur_finance_banner_close_mobile);
            console.log("accounting journal mobile finance banner");
        }
        else if(bannerVisible) {
            await this.page.click(this.accjur_finance_banner_close);
            console.log("accounting journal desktop finance promotion banner");
        }
    } catch (error) {
        console.log("no accounting journal finance promotion banner");
    }
}

async validateHighlight(categories){
    if (categories === 'journal') {
        await this.page.waitForSelector(this.accjur_indicator_journal_export);
        await expect(this.page.locator(this.accjur_indicator_journal_export)).toBeVisible();
    }
    else if(categories === 'profit_and_loss') {
        await this.page.waitForSelector(this.accjur_indicator_see_summary_profit);
        await expect(this.page.locator(this.accjur_indicator_see_summary_profit)).toBeVisible();
    } else {
        console.log("wrong categories params");
    }
}

async getIncomeValue(){
    await this.page.locator(this.journal_income_value).toBeVisible();
    return await this.page.textContent(this.journal_income_value);
}

async goToAccountingJournalPage(){
    const pageUrl = this.url + '/accounting';
    await this.page.goto(pageUrl,{waitUntil:"domcontentloaded", timeout:15000});
}

}
module.exports = {AccountingJournalPage};