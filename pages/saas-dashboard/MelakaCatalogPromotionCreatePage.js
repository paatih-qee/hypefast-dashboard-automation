const { expect } = require("@playwright/test");

class MelakaCatalogPromotionCreatePage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.promotion_melaka_catalog_name_field= '[data-testid="create-catalog-melaka-promotion__field__catalog-name"]';
    this.promotion_melaka_discount_setting_toggle= '[data-testid="create-catalog-melaka-promotion__toggle__discount-setting"]';
    this.promotion_melaka_catalog_save_catalog_button= '[data-testid="create-catalog-melaka-promotion__button__save-catalog"]';
    this.promotion_melaka_catalog_back_button= '[data-testid="create-catalog-melaka-promotion__button__back"]';
    this.promotion_melaka_catalog_choose_product_sku_button= '[data-testid="create-catalog-melaka-promotion__button__choose-sku-product"]';
    this.promotion_melaka_catalog_choose_sku_popup_title= '[data-testid=“create-catalog-melaka-promotion__text__choose-sku-popup-title]';
    this.promotion_melaka_catalog_choose_sku_popup_search_field= '[data-testid=“create-catalog-melaka-promotion__field__choose-sku-popup-search]';
    this.promotion_melaka_catalog_choose_sku_popup_all_checkbox= '[data-testid=“create-catalog-melaka-promotion__checkbox__choose-sku-popup-choose-all]';
    this.promotion_melaka_catalog_choose_sku_popup_product_checkbox= '[data-testid=“create-catalog-melaka-promotion__checkbox__choose-sku-popup-product-checkbox]';
    this.promotion_melaka_catalog_choose_sku_popup_variant_checkbox= '[data-testid=“create-catalog-melaka-promotion__checkbox__choose-sku-popup-variant-checkbox]';
    this.promotion_melaka_catalog_choose_sku_popup_selected_sku_counter_text= '[data-testid=“create-catalog-melaka-promotion__text__choose-sku-popup-selected-sku-counter]';
    this.promotion_melaka_catalog_choose_sku_popup_save_button= '[data-testid=“create-catalog-melaka-promotion__button__choose-sku-popup-save]';
    this.promotion_melaka_catalog_choose_sku_popup_close_button= '[data-testid=“create-catalog-melaka-promotion__button__choose-sku-popup-close]';
    this.promotion_melaka_catalog_choose_sku_popup_product_name_text= '[data-testid=“create-catalog-melaka-promotion__text__choose-sku-popup-product-name]';
    this.promotion_melaka_catalog_choose_sku_popup_product_sku_text= '[data-testid=“create-catalog-melaka-promotion__text__choose-sku-popup-product-sku]';
    this.promotion_melaka_catalog_choose_sku_popup_product_total_stock_text= '[data-testid=“create-catalog-melaka-promotion__text__choose-sku-popup-product-total-stock]';
    this.promotion_melaka_catalog_choose_sku_popup_variant_name_text= '[data-testid=“create-catalog-melaka-promotion__text__choose-sku-popup-variant-name]';
    this.promotion_melaka_catalog_choose_sku_popup_variant_sku_text= '[data-testid=“create-catalog-melaka-promotion__text__choose-sku-popup-variant-sku]';
    this.promotion_melaka_catalog_choose_sku_popup_variant_total_stock_text= '[data-testid=“create-catalog-melaka-promotion__text__choose-sku-popup-variant-total-stock]';
    this.promotion_melaka_catalog_choose_sku_popup_need_restock_label_text= '[data-testid=“create-catalog-melaka-promotion__text__choose-sku-popup-need-restock-label]';
    this.promotion_melaka_catalog_choose_sku_popup_expand_variant_arrow= '[data-testid=“create-catalog-melaka-promotion__arrow__choose-sku-popup-expand-variantl]';
    this.promotion_melaka_catalog_choose_sku_popup_next_arrow= '[data-testid=“create-catalog-melaka-promotion__arrow__next]';
    this.promotion_melaka_catalog_choose_sku_popup_previous_arrow= '[data-testid=“create-catalog-melaka-promotion__arrow__next]';
}

async validateDefaultCatalogCreatePage() {
    // Assert default prefilled catalog name field value
    const get_catalog_name_value = await this.page.inputValue(this.promotion_melaka_catalog_name_field);
    await expect(get_catalog_name_value).toBe('');
    // Assert default choose product sku button is enable
    await expect(this.page.locator(this.promotion_melaka_catalog_choose_product_sku_button)).toBeEnabled();
    // Assert default save catalog button is disable
    await expect(this.page.locator(this.promotion_melaka_catalog_save_catalog_button)).toBeDisabled();
    // Assert default back button is enable
    await expect(this.page.locator(this.promotion_melaka_catalog_back_button)).toBeEnabled();
}

}
module.exports = {MelakaCatalogPromotionCreatePage};