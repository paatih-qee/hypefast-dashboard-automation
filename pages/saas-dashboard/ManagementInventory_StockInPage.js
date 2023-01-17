const { expect } = require("@playwright/test");

class ManagementInventoryStockInPage {

constructor(page) {
    this.page = page;
    this.stock_in_title = '[data-testid="inventory-stock-in__text__title"]';
    this.stock_in_subtitle = '[data-testid="inventory-stock-in__text__subtitle"]';
    // first field
    this.warehouse_title = '[data-testid="inventory-stock-in__text__warehouse-title"]';
    this.warehouse_value = '[data-testid="inventory-stock-in__text-field__warehouse-value"]';
    this.category_activity_title = '[data-testid="inventory-stock-in__text__category-activity-title"]';
    this.category_activity_dropdown = '[data-testid="inventory-stock-in__dropdown__category-activity"]';
    this.category_activity_dropdown_list = '[data-testid="inventory-stock-in__text__category-activity-list"]';
    this.activity_date_title = '[data-testid="inventory-stock-in__text__activity-date-title"]';
    this.activity_date_value = '[data-testid="inventory-stock-in__date-picker__activity-date"]';
    this.target_channel_title = '[data-testid="inventory-stock-in__text__target-channel-title]';
    this.target_channel_toggle = '[data-testid="inventory-stock-in__toggle__target-channel]';
    this.target_channel_list = '[data-testid="inventory-stock-in__checklist__target-channel]';
    this.saving_notes_title = '[data-testid="inventory-stock-in__text__saving-notes-title]';
    this.saving_notes_subtitle = '[data-testid="inventory-stock-in__text__saving-notes-subtitle]';
    this.saving_notes_value = '[data-testid="inventory-stock-in__field__saving-notes]';
    this.selected_product_title = '[data-testid="inventory-stock-in__text__selected-product-title]';
    this.selected_product_content = '[data-testid="inventory-stock-in__text__selected-product-content]';
    this.keyword_search_field = '[data-testid="inventory-stock-in__field__keyword-search]'; 
    this.add_sku_master = '[data-testid="inventory-stock-in__button__add-sku-master]';
    this.add_sku_master_product_list = '[data-testid="inventory-stock-in__button__add-sku-master-product-list]';
    // add sku master popup
    this.popup_add_product_title = '[data-testid="popup-add-product-stock-in__text__title]';
    this.popup_add_product_close_icon = '[data-testid="popup-add-product-stock-in__icon__close]';
    this.popup_add_product_keyword_search = '[data-testid="popup-add-product-stock-in__field__keyword-search]';
    this.popup_add_product_select_all = '[data-testid="popup-add-product-stock-in__checklist__select-all]';
    this.popup_add_product_select_first_list = '[data-testid="popup-add-product-stock-in__checklist__select-product]';
    this.pupup_add_product_product_name = '[data-testid="popup-add-product-stock-in__text__product-name]';
    this.popup_add_product_product_sku = '[data-testid="popup-add-product-stock-in__text__product-sku]';
    this.popup_add_product_available_variant = '[data-testid="popup-add-product-stock-in__text__available-variant]';
    this.popup_add_product_variant_name = '[data-testid="popup-add-product-stock-in__text__variant-name]';
    this.popup_add_product_variant_sku = '[data-testid="popup-add-product-stock-in__text__variant-sku]';
    this.popup_add_product_select_variant = '[data-testid="popup-add-product-stock-in__checklist__select-variant]';
    this.popup_add_product_list_of_total_product_page = '[data-testid="popup-add-product-stock-in__text__list-of total-product-page]';
    this.popup_add_product_total_sku_selected = '[data-testid="popup-add-product-stock-in__text__total-sku-selected]';
    this.popup_add_product_back_button = '[data-testid="popup-add-product-stock-in__button__back]';
    this.popup_add_product_add_sku = '[data-testid="popup-add-product-stock-in__button__add-sku]';
    // product list product level
    this.product_list_select_all = '[data-testid="inventory-stock-in-product-list__checklist__select-all]';
    this.product_list_select_first_list = '[data-testid="inventory-stock-in-product-list__checklist__select-product]';
    this.product_list_product_name = '[data-testid="inventory-stock-in-product-list__text__product-name]';
    this.product_list_product_sku = '[data-testid="inventory-stock-in-product-list__text__product-sku]';
    this.product_list_available_stock = '[data-testid="inventory-stock-in-product-list__field__available-stock]';
    this.product_list_modal_price = '[data-testid="inventory-stock-in-product-list__field__variant-total-stock-in]';
    this.product_list_total_stock_in = '[data-testid="inventory-stock-in-product-list__field__modal-price]';
    this.product_list_total_modal_price = '[data-testid="inventory-stock-in-product-list__field__total-modal-price]';
    this.product_list_remove_icon = '[data-testid="inventory-stock-in-product-list__icon__remove]';
    this.product_list_available_variant = '[data-testid="inventory-stock-in-product-list__text__available-variant]';
    // product list variant level
    this.product_list_variant_name = '[data-testid="inventory-stock-in-product-list__text__variant-name]';
    this.product_list_variant_sku = '[data-testid="inventory-stock-in-product-list__text__variant-sku]';
    this.product_list_variant_available_stock = '[data-testid="inventory-stock-in-product-list__field__variant-available-stock]';
    this.product_list_variant_modal_price = '[data-testid="inventory-stock-in-product-list__field__variant-modal-price]';
    this.product_list_variant_total_stock_in = '[data-testid="inventory-stock-in-product-list__field__variant-total-stock-in]';
    this.product_list_variant_total_modal_price = '[data-testid="inventory-stock-in-product-list__field__variant-total-modal-price]';
    this.product_list_variant_remove_icon = '[data-testid="inventory-stock-in-product-list__icon__variant-remove]';
    // button save and batalkan
    this.cancel_button = '[data-testid="inventory-stock-in__button__cancel]';
    this.save_button = '[data-testid="inventory-stock-in__button__save]';
}

}

module.exports = {ManagementInventoryStockInPage}
