const { expect } = require('@playwright/test');

class ShopMonitoringListPage {
  constructor(page) {
    this.page = page;
    this.env = process.env.ENV;

    // Component of Shop Insight / Monitoring
    // New Shop Modal
    this.shop_insight_new_modal_title = '[data-testid="shop-insight-new-modal__title"]';
    this.shop_insight_new_modal_input_url = '[data-testid="shop-insight-new-modal__input__url"]';
    this.shop_insight_new_modal_button_save = '[data-testid="shop-insight-new-modal__button__save"]';
    this.shop_insight_new_modal_button_cancel = '[data-testid="shop-insight-new-modal__button__cancel"]';

    // Confirm to Remove Modal
    this.shop_insight_remove_modal_title = '[data-testid="shop-insight-remove-modal__title"]';
    this.shop_insight_remove_modal_text_description = '[data-testid="shop-insight-remove-modal__text__description"]';
    this.shop_insight_remove_modal_button_confirm = '[data-testid="shop-insight-remove-modal__button__confirm"]';
    this.shop_insight_remove_modal_button_cancel = '[data-testid="shop-insight-remove-modal__button__cancel"]';

    // Quota Request Notif Bar
    this.shop_insight_quota_request_title = '[data-testid="shop-insight-quota-request__title"]';
    this.shop_insight_quota_request_content = '[data-testid="shop-insight-quota-request__content"]';
    this.shop_insight_quota_request_button_request = '[data-testid="shop-insight-quota-request__button__request"]';

    // Shop Entry Table Item
    this.shop_insight_entry_title = '[data-testid="shop-insight-entry__title__shop-name"]';
    this.shop_insight_entry_rating = '[data-testid="shop-insight-entry__text__rating"]';
    this.shop_insight_entry_url = '[data-testid="shop-insight-entry__link__url"]';
    this.shop_insight_entry_create_date = '[data-testid="shop-insight-entry__text__created-date"]';
    this.shop_insight_entry_status = '[data-testid="shop-insight-entry__label__status"]';
    this.shop_insight_entry_product = '[data-testid="shop-insight-entry__text__product-count"]';
    this.shop_insight_entry_category = '[data-testid="shop-insight-entry__text__category-count"]';
    this.shop_insight_entry_location = '[data-testid="shop-insight-entry__text__location"]';
    this.shop_insight_entry_last_updated = '[data-testid="shop-insight-entry__text__last-updated"]';
    this.shop_insight_entry_button_pilih = '[data-testid="shop-insight-entry__button__actions"]';
    this.shop_insight_entry_button_update = '[data-testid="shop-insight-entry__button__update-data"]';
    this.shop_insight_entry_button_detail = '[data-testid="shop-insight-entry__button__show-detail"]';
    this.shop_insight_entry_remove = '[data-testid="shop-insight-entry__button__remove"]';

    // Shop is Empty Entries
    this.shop_insight_empty_title = '[data-testid="shop-insight-empty__title"]';
    this.shop_insight_empty_description = '[data-testid="shop-insight-empty__text__description"]';
    this.shop_insight_empty_add_entry = '[data-testid="shop-insight-empty__button__add-entry"]';

    // Page of Shop Insight / Monitoring
    // Shop Insight List Page (Screen All Component)
    const shopList_testId = 'shop-insight-list';
    this.shop_insight_list_title = `[data-testid="${shopList_testId}__title"]`;
    this.shop_insight_list_shop_count = `[data-testid="${shopList_testId}__text__shop-count"]`;
    this.shop_insight_list_last_update = `[data-testid="${shopList_testId}__text__last-updated"]`;
    this.shop_insight_list_add_entry = `[data-testid="${shopList_testId}__button__add-entry"]`;
  }
}

module.exports = { ShopMonitoringListPage };
