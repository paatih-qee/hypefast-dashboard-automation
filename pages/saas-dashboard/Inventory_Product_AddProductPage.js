const { expect } = require("@playwright/test");

class InventoryProductAddProductPage {

constructor(page) {
    this.page = page;
    // breadcrumb
    this.breadcrumb_product_and_stock = '//*[@data-testid="breadcrumbs" and text()="Produk & Stok"]';
    this.breadcrumb_product_list = '//*[@data-testid="breadcrumbs" and text()="Daftar Produk"]';
    this.breadcrumb_add_product = '//*[@data-testid="breadcrumbs" and text()="Tambah Produk"]';
    // title
    this.add_product_title = '[data-testid="melaka-add-product__title"]';
    this.add_product_subtitle = '[data-testid="melaka-add-product__subtitle"]';
    // basic information
    this.basic_information_title = '[data-testid="melaka-add-product__text__basic-information-title"]';
    this.product_name_title = '[data-testid="melaka-add-product__text__product-name-title"]';
    this.product_name_value = '[data-testid="melaka-add-product__field__product-name-value"]';
    this.product_name_error = '[data-testid="melaka-add-product__field__product-name-value__error"]';
    this.product_description_title = '[data-testid="melaka-add-product__text__product-description-title"]';
    this.product_description_subtitle = '[data-testid="melaka-add-product__text__product-description-subtitle"]';
    this.product_description_value = '[data-testid="melaka-add-product__field__product-description-value"]';
    this.product_description_error = '[data-testid="melaka-add-product__field__product-description-value__error"]';
    // Media
    this.media_information_title = '[data-testid="melaka-add-product__text__media-information-title"]';
    this.product_photo_title = '[data-testid="melaka-add-product__text__product-photo-title"]';
    this.product_photo_subtitle = '[data-testid="melaka-add-product__text__product-photo-subtitle"]';
    this.product_photo_info = '[data-testid="melaka-add-product__text__product-photo-info"]';
    //this.product_photo_add = '[data-testid="melaka-add-product__field__product-photo-add"]';
    this.product_photo_add = 'input[type="file"]';
    this.product_photo_error = '[data-testid="melaka-add-product__text__product-photo-error"]';
    this.product_photo_remove = '[data-testid="melaka-add-product__icon__product-photo-remove"]';
    this.product_photo_resize = '[data-testid="melaka-add-product__icon__product-photo-resize"]';
    // popup remove image
    this.popup_remove_image_title = '[data-testid="popup-remove-image__text__title"]';
    this.popup_remove_image_close = '[data-testid="popup-remove-image__icon__close"]';
    this.popup_remove_image_cancel = '[data-testid="popup-remove-image__button__cancel"]';
    this.popup_remove_image_delete = '[data-testid="popup-remove-image__button__delete"]';
    // Product detail and sales
    this.product_details_and_sales_title = '[data-testid="melaka-add-product__text__details-and-sales-title"]';
    this.product_sku_title = '[data-testid="melaka-add-product__text__product-sku-title"]';
    this.product_sku_subtitle = '[data-testid="melaka-add-product__text__product-sku-subtitle"]';
    this.product_sku_value = '[data-testid="melaka-add-product__field__product-sku-value"]';
    this.product_sku_error = '[data-testid="melaka-add-product__text__product-sku-error"]';
    this.product_sku_generator_button = '[data-testid="melaka-add-product__button__sku-generator"]';
    this.product_sku_generator_info = '[data-testid="melaka-add-product__text__sku-generator-info"]';
    this.product_price_title = '[data-testid="melaka-add-product__text__product-price-title"]';
    this.product_price_subtitle = '[data-testid="melaka-add-product__text__product-price-subtitle"]';
    this.product_price_value = '[data-testid="melaka-add-product__field__product-price-value"]';
    this.product_price_error = '[data-testid="melaka-add-product__field__product-price-value__error"]';
    this.product_stock_title = '[data-testid="melaka-add-product__text__product-stock-title"]';
    this.product_stock_subtitle = '[data-testid="melaka-add-product__text__product-stock-subtitle"]';
    this.product_stock_value = '[data-testid="melaka-add-product__field__product-stock-value"]';
    this.product_stock_error = '[data-testid="melaka-add-product__field__product-stock-value__error"]';
    this.product_min_purchase_title = '[data-testid="melaka-add-product__text__product-min-purchase-title"]';
    this.product_min_purchase_subtitle = '[data-testid="melaka-add-product__text__product-min-purchase-subtitle"]';
    this.product_min_purchase_value = '[data-testid="melaka-add-product__field__product-min-purchase-value"]';
    this.product_min_purchase_error = '[data-testid="melaka-add-product__field__product-min-purchase-value__error"]';
    // variant
    this.product_variant_title = '[data-testid="melaka-add-product__text__product-variant-title"]';
    this.product_variant_subtitle = '[data-testid="melaka-add-product__text__product-variant-subtitle"]';
    this.product_variant_togle = '[data-testid="melaka-add-product__togle__product-variant"]';
    // variant section 1
    this.variant_1_title = '[data-testid="melaka-add-product__text__variant-1-title"]';
    this.variant_1_attribute_field = '[data-testid="melaka-add-product__field__variant-1-attribute"]';
    this.variant_1_attribute_color = '[data-testid="melaka-add-product__text__variant-1-attribute-color"]';
    this.variant_1_attribute_size = '[data-testid="melaka-add-product__text__variant-1-attribute-size"]';
    this.variant_1_option = '[data-testid="melaka-add-product__field__variant-1-option"]';
    this.variant_1_option_move = '[data-testid="melaka-add-product__icon__variant-1-option-move"]';
    this.variant_1_option_remove = '[data-testid="melaka-add-product__icon__variant-1-option-remove"]';
    this.variant_1_option_add = '[data-testid="melaka-add-product__text__variant-1-option-add"]';
    // add variant button
    this.add_variant_button = '[data-testid="melaka-add-product__button__add-variant"]';
    // variant section 2
    this.variant_2_title = '[data-testid="melaka-add-product__text__variant-2-title"]';
    this.variant_2_attribute_dropdown = '[data-testid="melaka-add-product__dropdown__variant-2-attribute"]';
    this.variant_2_attribute_color = '[data-testid="melaka-add-product__text__variant-2-attribute-color"]';
    this.variant_2_attribute_size = '[data-testid="melaka-add-product__text__variant-2-attribute-size"]';
    this.variant_2_option = '[data-testid="melaka-add-product__field__variant-2-option"]';
    this.variant_2_option_move = '[data-testid="melaka-add-product__icon__variant-2-option-move"]';
    this.variant_2_option_remove = '[data-testid="melaka-add-product__icon__variant-2-option-remove"]';
    this.variant_2_option_add = '[data-testid="melaka-add-product__text__variant-2-option-add"]';
    // variant list
    this.variant_list_select_all = '[data-testid="melaka-add-product__checklist__variant-list-select-all"]';
    this.variant_list_select_variant = '[data-testid="melaka-add-product__checklist__variant-list-select-variant"]';
    this.variant_bulk_dropdown = '[data-testid="melaka-add-product__dropdown__variant-bulk-dropdown"]';
    this.variant_bulk_dropdown_price = '[data-testid="melaka-add-product__text__variant-bulk-dropdown-price"]';
    this.variant_bulk_dropdown_stock = '[data-testid="melaka-add-product__text__variant-bulk-dropdown-stock"]';
    this.variant_bulk_value = '[data-testid="melaka-add-product__field__variant-bulk-value"]';
    this.variant_bulk_apply_button = '[data-testid="melaka-add-product__button__variant-bulk-apply"]';
    this.variant_list_image = '[data-testid="melaka-add-product__image-field__variant-list-image"]';
    this.variant_list_price_value = '[data-testid="melaka-add-product__field__variant-list-price-value"]';
    this.variant_list_color_title = '[data-testid="melaka-add-product__text__variant-list-color-title"]';
    this.variant_list_color_value = '[data-testid="melaka-add-product__text__variant-list-color-value"]';
    this.variant_list_size_title = '[data-testid="melaka-add-product__text__variant-list-size-title"]';
    this.variant_list_size_value = '[data-testid="melaka-add-product__text__variant-list-size-value"]';
    this.variant_list_price_title = '[data-testid="melaka-add-product__text__variant-list-price-title"]';
    this.variant_list_price_value = '[data-testid="melaka-add-product__field__variant-list-price-value"]';
    this.variant_list_price_error = '[data-testid="melaka-add-product__field__variant-list-price-value__error"]';
    this.variant_list_stock_title = '[data-testid="melaka-add-product__text__variant-list-stock-title"]';
    this.variant_list_stock_value = '[data-testid="melaka-add-product__field__variant-list-stock-value"]';
    this.variant_list_stock_error = '[data-testid="melaka-add-product__field__variant-list-stock-value__error"]';
    this.variant_list_weight_title = '[data-testid="melaka-add-product__text__variant-list-weight-title"]';
    this.variant_list_weight_value = '[data-testid="melaka-add-product__field__variant-list-weight-value"]';
    this.variant_list_weight_error = '[data-testid="melaka-add-product__text__variant-list-weight-error"]';
    this.variant_list_sku_title = '[data-testid="melaka-add-product__text__variant-list-sku-title"]';
    this.variant_list_create_sku = '[data-testid="melaka-add-product__text__variant-list-create-sku"]';
    this.variant_list_sku_value = '[data-testid="melaka-add-product__field__variant-list-sku-value"]';
    this.variant_list_sku_error = '[data-testid="melaka-add-product__text__variant-list-sku-error"]';
    // Product weight
    this.weight_information_title = '[data-testid="melaka-add-product__text__weight-information-title"]';
    this.product_weight_title = '[data-testid="melaka-add-product__text__product-weight-title"]';
    this.product_weight_subtitle = '[data-testid="melaka-add-product__text__product-weight-subtitle"]';
    this.product_weight_value = '[data-testid="melaka-add-product__field__product-weight-value"]';
    this.product_weight_error = '[data-testid="melaka-add-product__field__product-weight-value__error"]';
    // others info
    this.other_information_title = '[data-testid="melaka-add-product__text__other-information-title"]';
    this.product_pre_order_title = '[data-testid="melaka-add-product__text__product-pre-order-title"]';
    this.product_pre_order_subtitle = '[data-testid="melaka-add-product__text__product-pre-order-subtitle"]';
    this.product_pre_order_yes = '[data-testid="melaka-add-product__radio-button__product-pre-order-yes"]';
    this.product_pre_order_no = '[data-testid="melaka-add-product__radio-button__product-pre-order-no"]';
    this.product_pre_order_time = '[data-testid="melaka-add-product__field__product-pre-order-time"]';
    this.product_pre_order_error = '[data-testid="melaka-add-product__field__product-pre-order-time__error"]';
    this.product_condition_title = '[data-testid="melaka-add-product__text__product-condition-title"]';
    this.product_condition_subtitle = '[data-testid="melaka-add-product__text__product-condition-subtitle"]';
    this.product_condition_dropdown = '[data-testid="melaka-add-product__dropdown__product-condition"]';
    this.product_condition_new = '[data-testid="melaka-add-product__text__product-condition-new"]';
    this.product_condition_old = '[data-testid="melaka-add-product__text__product-condition-old"]';
    // add product button
    this.cancel_button = '[data-testid="melaka-add-product__button__cancel"]';
    this.save_button = '[data-testid="melaka-add-product__button__save"]';
    // popup save product
    this.add_product_popup_save_title = '[data-testid="add-product-popup-save__text__title"]';
    this.add_product_popup_save_close = '[data-testid="add-product-popup-save__icon__close"]';
    this.add_product_popup_save_cancel = '[data-testid="add-product-popup-save__button__cancel"]';
    this.add_product_popup_save_apply = '[data-testid="add-product-popup-save__button__apply"]';
    this.add_product_popup_save_melaka_only = '[data-testid="add-product-popup-save__radio-button__melaka-only"]';
    this.add_product_popup_save_other_channel = '[data-testid="add-product-popup-save__radio-button__other-channel"]';
    // product list sub menu
    this.sub_menu_product = '[data-testid="home__submenu__inventory_product_list"]';
    // popup click others
    this.popup_others_add_product_title = '[data-testid="popup-others-add-product__text__title"]';
    this.popup_others_add_product_subtitle = '[data-testid="popup-others-add-product__text__subtitle"]';
    this.popup_others_add_product_close = '[data-testid="popup-others-add-product__icon__close"]';
    this.popup_others_add_product_cancel = '[data-testid="popup-others-add-product__button__cancel"]';
    this.popup_others_add_product_save = '[data-testid="popup-others-add-product__button__save"]';
    // popup click cancel
    this.popup_cancel_add_product_title = '[data-testid="melaka-add-product__text__title"]';
    this.popup_cancel_add_product_subtitle = '[data-testid="melaka-add-product__text__subtitle"]';
    this.popup_cancel_add_product_close = '[data-testid="melaka-add-product__icon__close"]';
    this.popup_cancel_add_product_cancel = '//*[contains(text(),"Kembali")]';
    this.popup_cancel_add_product_save = '//*[contains(text(),"Tetap Batalkan")]';
    // pop up add shop channel
    this.add_shop_channel = '[data-testid="melaka-add-product__text__add-marketplace"]';
    this.popup_add_shop_title = '[data-testid="add-marketplace-popup__text__title"]';
    this.popup_add_shop_invalid_title = '[data-testid="add-marketplace-popup__notification__invalid-form__title"]';
    this.popup_add_shop_invalid_content = '[data-testid="add-marketplace-popup__notification__invalid-form__content"]';
    this.popup_add_shop_submit_button = '[data-testid="add-marketplace-popup__button__submit"]';
    this.popup_add_shop_back_button = '[data-testid="add-marketplace-popup__button__cancel"]';
    this.popup_add_shop_shopee_shop = '[data-testid="add-marketplace-popup__checkbox__marketplace-shopee__text"]';
    this.popup_add_shop_shopee_check = '[data-testid="add-marketplace-popup__checkbox__marketplace-shopee"]';
    this.popup_add_shop_tokopedia_shop = '[data-testid="add-marketplace-popup__checkbox__marketplace-tokopedia__text"]';
    this.popup_add_shop_tokopedia_check = '[data-testid="add-marketplace-popup__checkbox__marketplace-tokopedia"]';
    this.popup_add_shop_tiktok_shop = '[data-testid="add-marketplace-popup__checkbox__marketplace-tiktok__text"]';
    this.popup_add_shop_tiktok_check = '[data-testid="add-marketplace-popup__checkbox__marketplace-tiktok"]';
    this.popup_add_shop_melakamarket_shop = '[data-testid="add-marketplace-popup__checkbox__marketplace-melaka_market__text"]';
    this.popup_add_shop_melakamarket_check = '[data-testid="add-marketplace-popup__checkbox__marketplace-melaka_market"]';
    // shop tab
    this.offline_shop_channel_tab = '[data-testid="melaka-add-product__tab__offline-Melaka-name"]';
    this.shopee_shop_channel_tab ='[data-testid="melaka-add-product__tab__shopee-';
    this.tokopedia_shop_channel_tab ='[data-testid="melaka-add-product__tab__tokopedia-';
    this.tiktok_shop_channel_tab ='[data-testid="melaka-add-product__tab__tiktok-';
    this.melakamarket_shop_channel_tab = '[data-testid="melaka-add-product__tab__melaka_market-'
    this.product_category_field = '[data-testid="melaka-add-product__field__category-selection-value"]';
    this.delete_tab_icon = '[data-testid="melaka-add-product__tab__delete-icon"]';
    // category popoup
    this.tokopedia_category_title = '[data-testid="popup-category-tokopedia__text__title"]';
    this.tokopedia_category_selected_title = '[data-testid="popup-category-tokopedia__selected__title"]';
    this.tokopedia_category_selected_name = '[data-testid="popup-category-tokopedia__selected__name"]';
    this.tokopedia_category_cancel = '[data-testid="popup-category-tokopedia__button__cancel"]';
    this.tokopedia_category_apply = '[data-testid="popup-category-tokopedia__button__confirm"]';
    // edit page
    this.edit_save = '[data-testid="melaka-edit-product__button__save"]';
    this.cancel_edit = '[data-testid="melaka-edit-product__button__cancel"]';
    this.error_edit_snackbar ='[data-testid="melaka-edit-product__snackbar__error__message"]';
    this.success_edit_snackbar = '[data-testid="melaka-edit-product__snackbar__success__message"]';
    // variant section
    this.variant_tier1_name = '[data-testid="melaka-add-product__text__variant-list-variant-1-value"]';
    // popup delete and detach
    this.popup_delete_header = '[data-testid="delete-product-modal__title"]';
    this.popup_delete_product_name = '[data-testid="delete-product-modal__text__product-name"]';
    this.popup_delete_product_sku = '[data-testid="delete-product-modal__text__sku"]';
    this.popup_delete_button_delete = '[data-testid="delete-product-modal__button__delete"]';
    this.popup_delete_button_detach = '[data-testid="delete-product-modal__button__detach"]';
    this.success_detach_snackbar = '[data-testid="melaka-detach-product__snackbar__success__message"]';
    this.popup_delete_close_icon = '[data-testid="delete-product-modal__close"]';
    // hint
    this.add_product_master_hint = '[data-testid="info-content__text__offline-channel--description"]';
    this.add_product_shop_hint = '[data-testid="info-content__text__shop-name"]';
    this.add_product_shop_product_link = '[data-testid="info-content__text__link-product-name"]';
    this.add_product_hint_problematic_variant = '[data-testid="info-content__image__error-info-message"]';
    // min stock
    this.add_product_min_stock_title = '[data-testid="melaka-add-product__text__product-low-stock-threshold-title"]';
    this.add_product_min_stock_no_radio_button = '[data-testid="melaka-add-product__radio-button__product-low-stock-threshold-no"]';
    this.add_product_min_stock_yes_radio_button = '[data-testid="melaka-add-product__radio-button__product-low-stock-threshold-yes"]';
    this.add_product_min_stock_value_field = '[data-testid="melaka-add-product__field__product-low-stock-threshold-time"]';
    this.add_product_min_stock_error = '[data-testid="melaka-add-product__field__product-low-stock-threshold-time__error"]';
    // bpom number
    this.add_product_bpom_title = '[data-testid="melaka-add-product__text__product-bpom-title"]';
    this.add_product_bpom_value_field = '[data-testid="melaka-add-product__field__product-bpom-value"]';
    // SNI
    this.add_product_sni_title = '[data-testid="melaka-add-product__text__product-sni-title"]';
    this.add_product_sni_value_field = '[data-testid="melaka-add-product__field__product-sni-value"]';
    // Barcode
    this.add_product_barcode_title = '[data-testid="melaka-add-product__text__barcode-title"]';
    this.add_product_barcode = '[data-testid="melaka-add-product__field__barcode-value"]';
    // volume
    this.add_product_volume_width = '[data-testid="melaka-add-product__field_product-dimension-width"]';
    this.add_product_volume_length = '[data-testid="melaka-add-product__field_product-dimension-length"]';
    this.add_product_volume_height = '[data-testid="melaka-add-product__field_product-dimension-height"]';
}

async validateAddProductInitialState(){
    await expect(this.page.locator(this.add_product_title)).toHaveText('Tambah Produk');
    await expect(this.page.locator(this.cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.save_button)).toBeDisabled();
}

async validateName(name){
    await expect(this.page.locator(this.product_name_title)).toHaveText('Nama Produk *');
    // await expect(this.page.locator(this.product_name_subtitle)).toHaveText('Masukkan nama produk yang menarik.Min. 5 karakter, maks. 255 karakter.'); // defect SAAS-4442
    // input name less than 5 character
    await this.page.fill(this.product_name_value,"test");
    await expect(this.page.locator(this.product_name_error)).toHaveText('Harap isi dengan min. 5 dan maks. 255 karakter.');
    await this.page.fill(this.product_name_value, "valid name");
    await expect(this.page.locator(this.product_name_error)).not.toBeVisible();
    // delete name
    await this.page.fill(this.product_name_value,"");
    await expect(this.page.locator(this.product_name_error)).toHaveText('Wajib diisi.');
    // input name more than 255 characters
    await this.page.fill(this.product_name_value, "Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#AA");
    await expect(this.page.locator(this.product_name_value)).toHaveValue('Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#');
}

async inputValidName(add_product){
    console.log("nama 1 = "+await add_product.name);
    await this.page.fill(this.product_name_value, await add_product.name);
}

async validateDescription(add_product){
    await expect(this.page.locator(this.product_description_title)).toHaveText('Deskripsi Produk *');
    // input name less than 5 character
    await this.page.fill(this.product_description_value,"test");
    await expect(this.page.locator(this.product_description_error)).toHaveText('Harap isi dengan min. 20 dan maks. 3000 karakter.');
    await this.page.fill(this.product_description_value, await add_product.description);
    await expect(this.page.locator(this.product_description_error)).not.toBeVisible();
    // delete name
    await this.page.fill(this.product_description_value,"");
    await expect(this.page.locator(this.product_description_error)).toHaveText('Wajib diisi.');
    // input name more than 3000 characters
    await this.page.fill(this.product_description_value, await add_product.description);
    await expect(this.page.locator(this.product_description_value)).toHaveValue(await add_product.description);
}

async inputValidDescription(add_product){
    await this.page.fill(this.product_description_value, await add_product.description);
}

async inputValidImage(){
    await this.page.setInputFiles(this.product_photo_add, './utils/source-files/validimage1.png');
    await this.page.waitForTimeout(5000);
    //await expect(page.locator('#uploaded-files')).toContainText('evening.png') // the feature still on development
}

async clickGenerateSKU(add_product){
    await expect(this.page.locator(this.product_sku_title)).toHaveText('SKU Produk *');
    await this.page.click(this.product_sku_generator_button);
    add_product.product_sku = await this.page.inputValue(this.product_sku_value);
    console.log("sku = " +await add_product.product_sku);
}

async validateProductPrice(add_product){
    await expect(this.page.locator(this.product_price_title)).toHaveText('Harga Produk *');
    await this.page.fill(this.product_price_value, await add_product.price);
    // Delete product price
    await this.page.fill(this.product_price_value, '');
    await expect(this.page.locator(this.product_price_error)).toHaveText('Wajib diisi.');
    await this.page.fill(this.product_price_value, await add_product.price);
    await expect(this.page.locator(this.product_price_error)).not.toBeVisible();
    await this.page.fill(this.product_price_value, '');
    // input price with characters
    await this.page.type(this.product_price_value, '25rrr-?00');
    const price = await this.page.inputValue(this.product_price_value);
    expect(await price.replace("Rp",'')).toContain('2.500');
    // input price less than minimum price
    await this.page.fill(this.product_price_value, '10');
    await expect(this.page.locator(this.product_price_error)).toHaveText('Rentang harga antara Rp100 - Rp150.000.000.');
    await this.page.fill(this.product_price_value, '');
    // input price more than maximum price
    await this.page.fill(this.product_price_value, '151000000'); // [?]validate maksimum price
    await expect(this.page.locator(this.product_price_error)).toHaveText('Rentang harga antara Rp100 - Rp150.000.000.');
    await this.page.fill(this.product_price_value, '');
}

async inputValidProductPrice(add_product){
    await this.page.fill(this.product_price_value, await add_product.price);
}

async validateProductStock(add_product){
    await expect(this.page.locator(this.product_stock_title)).toHaveText('Stok Produk *');
    await this.page.fill(this.product_stock_value, await add_product.stock);
    // Delete product price
    await this.page.fill(this.product_stock_value, '');
    await expect(this.page.locator(this.product_stock_error)).toHaveText('Wajib diisi.');
    await this.page.fill(this.product_stock_value, await add_product.stock);
    await expect(this.page.locator(this.product_stock_error)).not.toBeVisible();
    await this.page.fill(this.product_stock_value, '');
    // input price with characters
    await this.page.type(this.product_stock_value, '25rrr-?00');
    await expect(this.page.locator(this.product_stock_value)).toHaveValue('');
    await this.page.fill(this.product_stock_value, '');
    // input stock less than 1
    // await this.page.fill(this.product_stock_value, '-1'); // Defect SAAS-4443
    // await expect(this.page.locator(this.product_stock_error)).toHaveText('[validate error]');
    await this.page.fill(this.product_stock_value, '');
}

async inputValidStock(add_product){
    await this.page.fill(this.product_stock_value, await add_product.stock);
}

async validateProductWeight(add_product){
    await expect(this.page.locator(this.product_weight_title)).toHaveText('Berat Produk *');
    await expect(this.page.locator(this.product_weight_subtitle)).toHaveText('Tentukan berat produk dalam g (gram). Hal ini akan mempengaruhi pengiriman.');
    await this.page.fill(this.product_weight_value, await add_product.weight);
    // Delete product weight
    await this.page.fill(this.product_weight_value, '');
    await expect(this.page.locator(this.product_weight_error)).toHaveText('Wajib diisi.');
    await this.page.fill(this.product_weight_value, await add_product.weight);
    await expect(this.page.locator(this.product_weight_error)).not.toBeVisible();
    // input weight with characters
    await this.page.type(this.product_weight_value, '25rrr-?00');
    await expect(this.page.locator(this.product_weight_value)).toHaveValue('');
    await this.page.fill(this.product_weight_value, '');
    // input price less than minimum price
    // await this.page.fill(this.product_weight_value, '-10'); // Defect SAAS-4444
    // await expect(this.page.locator(this.product_price_error)).toHaveText('[validate error]');
    await this.page.fill(this.product_weight_value, '');
    // input price more than maximum price
    // await this.page.fill(this.product_weight_value, '100000000'); // no maximum validation yet
    // await expect(this.page.locator(this.product_weight_error)).toHaveText('[validate error]');
    await this.page.fill(this.product_weight_value, '');
}

async inputValidWeight(add_product){
    await this.page.fill(this.product_weight_value, await add_product.weight);
}

async validateProductMinPurchase(add_product){
    await expect(this.page.locator(this.product_min_purchase_title)).toHaveText('Pembelian Minimal *');
    await expect(this.page.locator(this.product_min_purchase_subtitle)).toHaveText('Jumlah minimal pembelian.');
    await this.page.fill(this.product_min_purchase_value, await add_product.min_purchase);
    // Delete product weight
    await this.page.fill(this.product_min_purchase_value, '');
    await expect(this.page.locator(this.product_min_purchase_error)).toHaveText('Wajib diisi.');
    await this.page.fill(this.product_min_purchase_value, await add_product.min_purchase);
    await expect(this.page.locator(this.product_min_purchase_error)).not.toBeVisible();
    // input weight with characters
    await this.page.type(this.product_min_purchase_value, '25rrr-?00');
    await expect(this.page.locator(this.product_min_purchase_value)).toHaveValue('');
    await this.page.fill(this.product_min_purchase_value, '');
    // input min purchase less than 1
    await this.page.fill(this.product_min_purchase_value, '-10'); // Defect SAAS-4450
    await expect(this.page.locator(this.product_min_purchase_value)).toHaveValue('');
    await this.page.fill(this.product_min_purchase_value, '');
    // input min purchase more than maximum input
    // await this.page.fill(this.product_min_purchase_value, '100000000'); // no maximum validation yet
    // await expect(this.page.locator(this.product_min_purchase_error)).toHaveText('[validate error]'); // Defect SAAS-4450
    await this.page.fill(this.product_min_purchase_value, '');
}

async inputValidMinPurchase(add_product){
    await this.page.fill(this.product_min_purchase_value, await add_product.min_purchase);
}

async validatePreOrderInitialState(){
    await expect(this.page.locator(this.product_pre_order_title)).toHaveText('Pre-Order *');
    await expect(this.page.locator(this.product_pre_order_no)).toBeChecked();
    await expect(this.page.locator(this.product_pre_order_yes)).not.toBeChecked();
    await expect(this.page.locator(this.product_pre_order_time)).not.toBeVisible();
}

async selectPreOrderYes(){
    await this.page.click(this.product_pre_order_yes);
    await expect(this.page.locator(this.product_pre_order_time)).toBeVisible();
}

async validatePreOrderTime(){
    await expect(this.page.locator(this.product_pre_order_time)).toBeVisible();
    // validate prefilled
    await expect(this.page.locator(this.product_pre_order_time)).toHaveText('');
    await this.page.fill(this.product_pre_order_time, '7');
    await this.page.fill(this.product_pre_order_time, '');
    await expect(this.page.locator(this.product_pre_order_error)).toHaveText('Wajib diisi.');
    // validate input less than min time
    await this.page.fill(this.product_pre_order_time, '-2');
    await expect(this.page.locator(this.product_pre_order_error)).toHaveText('Atur waktu PO antara 1-30 hari.');
    // validate input more than min time
    await this.page.fill(this.product_pre_order_time, '40');
    await expect(this.page.locator(this.product_pre_order_error)).toHaveText('Atur waktu PO antara 1-30 hari.');
}

async inputValidPreOrderTime(product_weight){
    await this.selectPreOrderYes();
    await this.page.fill(this.product_pre_order_time, '10');
}

async validateConditionInitialState(){
    await expect(this.page.locator(this.product_condition_title)).toHaveText('Kondisi');
    await expect(this.page.locator(this.product_condition_subtitle)).toHaveText('Kondisi produk yang dijual.');
    // validate initial prefilled
    await expect(this.page.locator(this.product_condition_dropdown)).toHaveText('Baru');
    // validate dropdown
    await this.page.click(this,this.product_condition_dropdown);
    await expect(this.page.locator(this.product_condition_new)).toBeVisible();
    await expect(this.page.locator(this.product_condition_old)).toBeVisible();
    // validate select kondisi bekas
    await this.page.click(this,this.product_condition_old);
    await expect(this.page.locator(this.product_condition_dropdown)).toHaveText('Bekas');
    // validate select kondisi baru
    await this.page.click(this,this.product_condition_dropdown);
    await this.page.click(this,this.product_condition_new);
    await expect(this.page.locator(this.product_condition_dropdown)).toHaveText('Baru');
}

async validateVariantInitialState(){
    await expect(this.page.locator(this.product_variant_title)).toHaveText('Varian Produk');
    await expect(this.page.locator(this.product_variant_subtitle)).toHaveText('Jika kamu memiliki varian, kamu dapat menambahkannya disini.');
    await expect(this.page.locator(this.product_variant_togle)).toHaveAttribute('aria-selected','false');
}

async validateVariantToggleActive(){
    await this.page.click(this.product_variant_togle);
    await this.page.locator(this.variant_1_option).first().waitFor();
    await expect(this.page.locator(this.product_variant_togle)).toHaveAttribute('aria-checked','true');
    await expect(this.page.locator(this.variant_1_attribute_field)).toBeVisible();
    await expect(this.page.locator(this.variant_1_option)).toBeVisible();
    await expect(this.page.locator(this.add_variant_button)).toBeVisible();
    await expect(this.page.locator(this.variant_1_title)).toHaveText("Varian 1");
    // validate product price, stock and weight is hidden
    await expect(this.page.locator(this.product_price_value)).not.toBeVisible();
    await expect(this.page.locator(this.product_stock_value)).not.toBeVisible();
    await expect(this.page.locator(this.product_weight_value)).toBeVisible();
}

async validateVariantToggleInActive(){
    await this.page.click(this.product_variant_togle);
    await expect(this.page.locator(this.product_variant_togle)).toHaveAttribute('aria-checked','false');
    await expect(this.page.locator(this.variant_1_attribute_field)).not.toBeVisible();
    await expect(this.page.locator(this.variant_1_option)).not.toBeVisible();
    await expect(this.page.locator(this.add_variant_button)).not.toBeVisible();
    // validate product price, stock and weight is shown
    await expect(this.page.locator(this.product_price_value)).toBeVisible();
    await expect(this.page.locator(this.product_stock_value)).toBeVisible();
    await expect(this.page.locator(this.product_weight_value)).toBeVisible();
}

async select1stVariantColor(){
    await this.page.click(this.variant_1_attribute_field);
    await expect(this.page.locator(this.variant_1_attribute_color)).toBeEnabled();
    await expect(this.page.locator(this.variant_1_attribute_size)).toBeEnabled();
    await this.page.click(this.variant_1_attribute_color);
    await expect(this.page.locator(this.variant_1_attribute_field)).toHaveText("Warna");
}

async select2ndVariantSize(){
    await this.page.click(this.variant_2_attribute_dropdown);
    await expect(this.page.locator(this.variant_2_attribute_color)).not.toBeEnabled();
    await expect(this.page.locator(this.variant_2_attribute_size)).toBeEnabled();
    await this.page.click(this.variant_2_attribute_size);
    await expect(this.page.locator(this.variant_2_attribute_dropdown)).toHaveText("ukuran");
}

async validate2ndVariantOption(){
    await this.validateVariantToggleActive();
    await this.select1stVariantColor();
    await this.page.click(this.add_variant_button);
    await this.page.locator(this.variant_2_option).first().waitFor();
    await expect(this.page.locator(this.variant_2_attribute_dropdown)).toBeVisible();
    await expect(this.page.locator(this.variant_2_option)).toBeVisible();
    await expect(this.page.locator(this.add_variant_button)).not.toBeVisible();
    await expect(this.page.locator(this.variant_2_title)).toHaveText("Varian 2");
    await this.select2ndVariantSize();
}

async inputOptionVariantColor(variant){
    await this.page.fill(this.variant_1_option,await variant.color);
    await expect(this.page.locator(this.variant_list_color_value)).toHaveText(await variant.color);
}

async validateVariantInformationInput(){
    await this.inputOptionVariantColor(variant);
    await this.validateVariantPrice(variant);
    await this.inputValidVariantPrice(variant);
    await this.validateVariantWeight(variant);
    await this.inputValidVariantWeight(variant);
    await this.validateVariantStock(variant);
    await this.inputValidVariantStock(variant);
}

async validateInputVariantPrice(variant){
    await expect(this.page.locator(this.variant_list_price_title)).toHaveText('Harga*');
    await this.page.fill(this.variant_list_price_value, await variant.price);
    // Delete product price
    await this.page.fill(this.variant_list_price_value, '');
    await expect(this.page.locator(this.variant_list_price_error)).toHaveText('Rentang harga antara Rp100 - Rp150.000.000.');
    await this.page.fill(this.variant_list_price_value, await variant.price);
    await expect(this.page.locator(this.variant_list_price_error)).not.toBeVisible();
    // input price with characters
    await this.page.fill(this.variant_list_price_value, '1rrr-?00');
    await this.page.fill(this.variant_list_price_value, '');
    // input price less than minimum price
    await this.page.fill(this.variant_list_price_value, '10');
    await expect(this.page.locator(this.variant_list_price_error)).toHaveText('Rentang harga antara Rp100 - Rp150.000.000.');
    await this.page.fill(this.variant_list_price_value, '');
}

async inputValidVariantPrice(variant){
    await this.page.fill(this.variant_list_price_value, variant.price);
}

async validateVariantWeight(variant){
    await expect(this.page.locator(this.variant_list_weight_title)).toHaveText('Berat');
    await this.page.fill(this.variant_list_weight_value, await variant.weight);
    // Delete product weight
    await this.page.fill(this.variant_list_weight_value, '');
    await expect(this.page.locator(this.variant_list_weight_error)).toHaveText('Wajib diisi.');
    await this.page.fill(this.variant_list_weight_value, await variant.weight);
    await expect(this.page.locator(this.variant_list_weight_error)).not.toBeVisible();
    // input weight with characters
    await this.page.fill(this.variant_list_weight_value, '25rrr-?00');
    await expect(this.page.locator(this.variant_list_weight_value)).toHaveValue('2500');
    await this.page.fill(this.variant_list_weight_value, '');
    // input price less than minimum price
    await this.page.fill(this.variant_list_weight_value, '-10');
    await expect(this.page.locator(this.variant_list_weight_error)).toHaveText('[validate error]');
    await this.page.fill(this.variant_list_weight_value, '');
    // input price more than maximum price
    await this.page.fill(this.variant_list_weight_value, '100000000'); // [?]validate maksimum weight
    await expect(this.page.locator(this.variant_list_weight_error)).toHaveText('[validate error]');
    await this.page.fill(this.variant_list_weight_value, '');
}

async inputValidVariantWeight(product_weight){
    await this.page.fill(this.variant_list_weight_value, await product_weight);
}

async validateInputVariantStock(variant){
    await expect(this.page.locator(this.variant_list_stock_title)).toHaveText('Stok*');
    await this.page.fill(this.variant_list_stock_value, await variant.stock);
    // Delete product price
    await this.page.fill(this.variant_list_stock_value, '');
    await expect(this.page.locator(this.variant_list_stock_error)).toHaveText('Wajib diisi.');
    await this.page.fill(this.variant_list_stock_value, await variant.stock);
    await expect(this.page.locator(this.variant_list_stock_error)).not.toBeVisible();
}

async inputValidVariantStock(variant){
    await this.page.fill(this.variant_list_stock_value, await variant.stock);
}

async validateProductWrongInputWithDefect(add_product){
    await this.validateAddProductInitialState();
    await this.validateName(add_product);
    await this.validateDescription(add_product);
    // [-]validate SKU
    await this.validateProductStock(add_product);
    await this.validateProductPrice(add_product);
    // [-]validate minimum order
    await this.validateProductMinPurchase(add_product);
    // await this.validateVariantInitialState(); not implemented yet
    await this.validateProductWeight(add_product);
    await this.validatePreOrderInitialState();
    // validate pre order yes
    await this.selectPreOrderYes();
    await this.validatePreOrderTime(add_product);
}

async validateAddProductWrongInput(add_product){
    await this.validateAddProductInitialState();
    await this.validateName(add_product);
    await this.validateDescription(add_product);
    // [-]validate SKU
    // await this.validateProductStock(add_product);
    await this.validateProductPrice(add_product);
    // [-]validate minimum order
    // await this.validateProductMinPurchase(add_product);
    // await this.validateVariantInitialState(); not implemented yet
    // await this.validateProductWeight(add_product);
    await this.validatePreOrderInitialState();
    // validate pre order yes
    await this.selectPreOrderYes();
    await this.validatePreOrderTime(add_product);
}

async validateAddVariantWrongInput(product,variant){
    await this.validateAddProductInitialState();
    await this.inputValidName(product);
    await this.inputValidDescription(product);
    await this.validateVariantToggleActive();
    await this.variantTier1OptionSetup();
    await this.validateInputVariantPrice(variant);
    await this.validateInputVariantStock(variant);
}

async variantTier1OptionSetup(){
    await this.page.fill(this.variant_1_attribute_field,'tier 1');
    await expect(this.page.locator(this.variant_1_option).nth(0)).toBeVisible({timeout:10000});
    await this.page.fill(this.variant_1_option, 't1opt1');
    await expect(this.page.locator(this.variant_tier1_name)).toHaveText("t1opt1");

}

async validateAddProductMelakaInput(add_product,variant){
    await this.validateAddProductInitialState();
    await this.inputValidName(add_product);
    await this.inputValidDescription(add_product);
    // [-] input valid product image
    await this.inputValidImage();
    await this.clickGenerateSKU(add_product);
    await this.inputValidMinPurchase(add_product);
    await this.inputValidStock(add_product);
    await this.inputValidProductPrice(add_product);
    await this.inputValidStock(add_product);
    await this.inputValidWeight(add_product)
    await expect(this.page.locator(this.save_button)).toBeEnabled();
}

async accessPopUpAddShopChannel(){
    await this.page.click(this.add_shop_channel);
    await expect(this.page.locator(this.popup_add_shop_title)).toHaveText('Tambah Produk ke Marketplace Tujuan');
}

async validateFormNotComplete(){
    //await expect(this.page.locator(this.popup_add_shop_invalid_title)).toHaveText('Borang Melaka Harus Lengkap');
    await expect(this.page.locator(this.popup_add_shop_invalid_title)).toHaveText('Form Produk Melaka harus lengkap!');
    //await expect(this.page.locator(this.popup_add_shop_invalid_content)).toHaveText('Kamu tidak dapat menambahkan toko sebelum borang di dalam Melaka lengkap.');
    await expect(this.page.locator(this.popup_add_shop_invalid_content)).toHaveText('Kamu tidak dapat menambahkan toko sebelum form produk didalam Melaka lengkap.');
    await expect(this.page.locator(this.popup_add_shop_submit_button)).toBeDisabled();
    await expect(this.page.locator(this.popup_add_shop_back_button)).toBeEnabled();
}

async validatePopUpAddShopChannel(shopee, tokopedia, tiktok){
    await expect(this.page.locator(this.popup_add_shop_shopee_shop)).toHaveText(await shopee);
    await expect(this.page.locator(this.popup_add_shop_tokopedia_shop)).toHaveText(await tokopedia);
    // tiktok is waiting until usability tiktok is release
    // await expect(this.page.locator(this.popup_add_shop_tiktok_shop)).toHaveText(await tiktok);
}

async validateSelectShopChannel(marketplace){
    switch (marketplace){
        case ('shopee'):
            await this.page.waitForSelector(this.popup_add_shop_shopee_shop);
            await this.page.click(this.popup_add_shop_shopee_shop);
            await expect(this.page.locator(this.popup_add_shop_shopee_check)).toHaveAttribute('aria-checked', 'true');
            await this.page.click(this.popup_add_shop_submit_button);
            break;
        case ('tokopedia'):
            await this.page.waitForSelector(this.popup_add_shop_tokopedia_shop);
            await this.page.click(this.popup_add_shop_tokopedia_shop);
            await expect(this.page.locator(this.popup_add_shop_tokopedia_check)).toBeChecked();
            await this.page.click(this.popup_add_shop_submit_button);
            break;
        case ('tiktok'):
            await this.page.waitForSelector(this.popup_add_shop_tiktok_shop);
            // await expect(this.page.locator(this.popup_add_shop_tiktok_shop)).toBeDisabled();
            //it disabled until tiktok usability is relaased
            await this.page.click(this.popup_add_shop_tiktok_shop);
            await expect(this.page.locator(this.popup_add_shop_tiktok_check)).toHaveAttribute('aria-checked', 'true');
            await this.page.click(this.popup_add_shop_submit_button);
            await expect(this.page.locator(this.popup_add_shop_submit_button)).toBeDisabled();
            break;
        case ('melaka'):
            await this.page.waitForSelector(this.popup_add_shop_melakamarket_shop);
            await this.page.click(this.popup_add_shop_melakamarket_shop);
            await expect(this.page.locator(this.popup_add_shop_melakamarket_check)).toBeChecked();
            await this.page.click(this.popup_add_shop_submit_button);
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }
}

async revalidateShopSelection(marketplace, shop){
    //await
    switch (marketplace){
        case ('shopee'):
            await this.page.waitForSelector(this.shopee_shop_channel_tab+shop+'-name"]');
            await expect(this.page.locator(this.shopee_shop_channel_tab+shop+'-name"]')).toHaveText(shop);
            await this.page.click(this.add_shop_channel);
            await expect(this.page.locator(this.popup_add_shop_shopee_check)).toBeChecked();
            await this.page.click(this.popup_add_shop_back_button);
            break;
        case ('tokopedia'):
            await this.page.waitForSelector(this.tokopedia_shop_channel_tab+shop+'-name"]');
            await expect(this.page.locator(this.tokopedia_shop_channel_tab+shop+'-name"]')).toHaveText(shop);
            await this.page.click(this.add_shop_channel);
            await expect(this.page.locator(this.popup_add_shop_tokopedia_check)).toBeChecked();
            await this.page.click(this.popup_add_shop_back_button);
            break;
        case ('tiktok'):
            await this.page.waitForSelector(this.tiktok_shop_channel_tab+shop+'-name"]');
            await expect(this.page.locator(this.tiktok_shop_channel_tab+shop+'-name"]')).toHaveText(shop);
            await this.page.click(this.add_shop_channel);
            await expect(this.page.locator(this.popup_add_shop_tiktok_check)).toBeChecked();
            await this.page.click(this.popup_add_shop_back_button);
            break;
        case ('melaka'):
            await this.page.waitForSelector(this.melakamarket_shop_channel_tab+shop+'-name"]');
            await expect(this.page.locator(this.melakamarket_shop_channel_tab+shop+'-name"]')).toHaveText(shop);
            await this.page.click(this.add_shop_channel);
            await expect(this.page.locator(this.popup_add_shop_melakamarket_check)).toBeChecked();
            await this.page.click(this.popup_add_shop_back_button);
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }
}

async accessShopChannelTab(tabs, shop){
    await this.page.waitForTimeout(2000);
    switch (tabs){
        case ('shopee'):
            await this.page.click(this.shopee_shop_channel_tab+shop+'-name"]');
            break;
        case ('tokopedia'):
            await this.page.click(this.tokopedia_shop_channel_tab+shop+'-name"]');
            await this.page.waitForTimeout(1000);
            await this.page.click(this.tokopedia_shop_channel_tab+shop+'-name"]');
            break;
        case ('tiktok'):
            await this.page.click(this.tiktok_shop_channel_tab+shop+'-name"]');
            break;
        case ('melaka'):
            await this.page.click(this.melakamarket_shop_channel_tab+shop+'-name"]');
            break;
        case ('master'):
            await this.page.click(this.offline_shop_channel_tab+shop);
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }
}

async validateInitialChannelForm(tabs,add_product){
    await expect(this.page.locator(this.product_name_value)).toHaveText(await add_product.name);
    await expect(this.page.locator(this.product_description_value)).toHaveText(await add_product.description);
    await expect(this.page.locator(this.product_price_value)).toHaveValue(await add_product.price);
    await expect(this.page.locator(this.product_stock_value)).toHaveValue(await add_product.stock);
    await expect(this.page.locator(this.product_min_purchase_value)).toHaveValue(await add_product.min_purchase);
    await expect(this.page.locator(this.product_weight_value)).toHaveValue(await add_product.weight);
    await expect(this.page.locator(this.product_sku_value)).toHaveValue(await add_product.product_sku);
    await expect(this.page.locator(this.product_sku_value)).toBeDisabled();
    await expect(this.page.locator(this.product_sku_value)).toBeDisabled();
    switch (tabs){
        case ('shopee'):
            await expect(this.page.locator(this.product_category_field)).toBeVisible();
            await expect(this.page.getByText('Pilih Semua')).toBeVisible();
            await expect(this.page.getByText('Hemat')).toBeVisible();
            await expect(this.page.getByText('Same Day')).toBeVisible();
            await expect(this.page.getByText('Next Day')).toBeVisible();
            await expect(this.page.getByText('Kargo')).toBeVisible();
            await expect(this.page.getByText('Reguler (Cashless)')).toBeVisible();
            break;
        case ('tokopedia'):
            await expect(this.page.locator(this.product_category_field)).toBeVisible();
            await expect(this.page.getByLabel('Standar')).toBeVisible();
            await expect(this.page.getByLabel('Custom')).toBeVisible();
            break;
        case ('tiktok'):
            await expect(this.page.locator(this.product_category_field)).not.toBeVisible();
            break;
        case ('melaka'):
            await expect(this.page.locator(this.product_category_field)).not.toBeVisible();
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }
}

async validateVariantT1InitialChannelForm(add_product,variant){
    await expect(this.page.locator(this.product_name_value)).toHaveText(await add_product.name);
    await expect(this.page.locator(this.product_description_value)).toHaveText(await add_product.description);
    await expect(this.page.locator(this.product_price_value)).not.toBeVisible();
    await expect(this.page.locator(this.product_stock_value)).not.toBeVisible();
    await expect(this.page.locator(this.product_min_purchase_value)).toHaveValue(await add_product.min_purchase);
    await expect(this.page.locator(this.product_weight_value)).toHaveValue(await add_product.weight);
    await expect(this.page.locator(this.product_sku_value)).toBeDisabled();
    await expect(this.page.locator(this.variant_1_attribute_field)).toBeDisabled();
    await expect(this.page.locator(this.variant_1_option).nth(0)).toBeDisabled();
    await expect(this.page.locator(this.variant_1_option).nth(1)).toBeDisabled();
    //await expect(this.page.locator(this.variant_list_price_value).nth(0)).toHaveValue("Rp "+await variant.price);
    await expect(this.page.locator(this.variant_list_stock_value).nth(0)).toHaveValue(await variant.stock);
    //await expect(this.page.locator(this.variant_list_price_value).nth(1)).toHaveValue("Rp "+await variant.price);
    await expect(this.page.locator(this.variant_list_stock_value).nth(1)).toHaveValue(await variant.stock);
}

async getProductValue(add_product){
    add_product.name = await this.page.inputValue(this.product_name_value);
    add_product.description = await this.page.inputValue(this.product_description_value);
    add_product.price = await this.page.inputValue(this.product_price_value);
    add_product.stock = await this.page.inputValue(this.product_stock_value);
    add_product.min_purchase = await this.page.inputValue(this.product_min_purchase_value);
    add_product.product_sku = await this.page.inputValue(this.product_sku_value);
    add_product.weight = await this.page.inputValue(this.product_weight_value);
}

async validateTokopediaCategorySelection(){
    await this.page.click(this.product_category_field);
    await expect(this.page.locator(this.tokopedia_category_title)).toHaveText("Pilih Kategori Produk");
    await expect(this.page.locator(this.tokopedia_category_selected_title)).toHaveText("Kategori belum dipilih");
}

async deleteShopChannelTab(tabs){
    await this.page.click(this.delete_tab_icon);
    // validate remove popup
    await this.accessPopUpAddShopChannel();
    await this.revalidateShopChannelTabIsDeleted(tabs);
}

async revalidateShopChannelTabIsDeleted(tabs){
    switch (tabs){
        case ('shopee'):
            await this.page.waitForSelector(this.popup_add_shop_shopee_shop);
            await expect(this.page.locator(this.popup_add_shop_tokopedia_check)).not.toBeChecked();
            await this.page.click(this.popup_add_shop_back_button);
            break;
        case ('tokopedia'):
            await this.page.waitForSelector(this.popup_add_shop_tokopedia_shop);
            await expect(this.page.locator(this.popup_add_shop_tokopedia_check)).not.toBeChecked();
            await this.page.click(this.popup_add_shop_back_button);
            break;
        case ('tiktok'):
            await this.page.waitForSelector(this.popup_add_shop_tiktok_shop);
            await expect(this.page.locator(this.popup_add_shop_tokopedia_check)).not.toBeChecked();
            await this.page.click(this.popup_add_shop_back_button);
            break;
        case ('melaka'):
            await this.page.waitForSelector(this.popup_add_shop_melakamarket_shop);
            await expect(this.page.locator(this.popup_add_shop_melakamarket_check)).not.toBeChecked();
            await this.page.click(this.popup_add_shop_back_button);
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }
}

async validateEditShopTabForm(add_product){
    await this.getProductValue(add_product);
    await expect(this.page.locator(this.product_sku_value)).toBeDisabled();
    await this.page.fill(this.product_description_value,await add_product.description + " was edited");
    await this.page.fill(this.product_min_purchase_value, '5');
    await this.page.fill(this.product_weight_value, '300');
    await this.page.fill(this.add_product_volume_width, '5');
    await this.page.fill(this.add_product_volume_length, '5');
    await this.page.fill(this.add_product_volume_height, '5');
    try {
        await expect(this.page.locator(this.edit_save)).toBeEnabled({timeout:5000});
        await this.page.click(this.edit_save);
        console.log("save button enable");
    } catch (error) {
        await this.page.click(this.offline_shop_channel_tab);
        await this.page.click(this.edit_save);
        console.log("save button disabled");
    }
    //await this.page.click(this.edit_save);
    await expect(this.page.locator(this.success_edit_snackbar)).toBeVisible({timeout:10000});
}

async validateReEditShopTabForm(add_product){
    await expect(this.page.locator(this.product_description_value)).toHaveValue(await add_product.description + " was edited");
    await expect(this.page.locator(this.product_min_purchase_value)).toHaveValue("5");
    await expect(this.page.locator(this.product_weight_value)).toHaveValue("300");
    await expect(this.page.locator(this.product_sku_value)).toBeDisabled();
    await this.page.fill(this.product_description_value,await add_product.description);
    await this.page.fill(this.product_min_purchase_value,await add_product.min_purchase);
    await this.page.fill(this.product_weight_value,await add_product.weight);
    await this.page.fill(this.add_product_volume_width, '5');
    await this.page.fill(this.add_product_volume_length, '5');
    await this.page.fill(this.add_product_volume_height, '5');
    await this.page.click(this.edit_save);
    await expect(this.page.locator(this.success_edit_snackbar)).toBeVisible({timeout:10000});
}

async validateAfterReEditShopTabForm(add_product){
    await expect(this.page.locator(this.product_name_value)).toHaveText(await add_product.name);
    await expect(this.page.locator(this.product_description_value)).toHaveText(await add_product.description);
    await expect(this.page.locator(this.product_price_value)).toHaveValue(await add_product.price);
    await expect(this.page.locator(this.product_stock_value)).toHaveValue(await add_product.stock);
    await expect(this.page.locator(this.product_min_purchase_value)).toHaveValue(await add_product.min_purchase);
    await expect(this.page.locator(this.product_weight_value)).toHaveValue(await add_product.weight);
    await expect(this.page.locator(this.product_sku_value)).toHaveValue(await add_product.product_sku);
}

async validateEditMMShopTabForm(add_product){
    await this.getProductValue(add_product);
    await expect(this.page.locator(this.product_sku_value)).toBeDisabled();
    await this.page.fill(this.product_description_value,await add_product.description + " was edited");
    await this.page.fill(this.product_weight_value, '300');
    try {
        await expect(this.page.locator(this.edit_save)).toBeEnabled({timeout:5000});
        await this.page.click(this.edit_save);
        console.log("save button enable");
    } catch (error) {
        await this.page.click(this.offline_shop_channel_tab);
        await this.page.click(this.edit_save);
        console.log("save button disabled");
    }
    //await this.page.click(this.edit_save);
    await expect(this.page.locator(this.success_edit_snackbar)).toBeVisible({timeout:10000});
}

async validateReEditMMShopTabForm(add_product){
    await expect(this.page.locator(this.product_description_value)).toHaveValue(await add_product.description + " was edited");
    await expect(this.page.locator(this.product_weight_value)).toHaveValue("300");
    await expect(this.page.locator(this.product_sku_value)).toBeDisabled();
    await this.page.fill(this.product_description_value,await add_product.description);
    await this.page.fill(this.product_min_purchase_value,await add_product.min_purchase);
    await this.page.fill(this.product_weight_value,await add_product.weight);
    await this.page.click(this.edit_save);
    await expect(this.page.locator(this.success_edit_snackbar)).toBeVisible({timeout:10000});
}

async variantTier1Setup(){
    await this.page.fill(this.variant_1_attribute_field,'tier 1');
    await this.page.click(this.variant_1_option_add);
    await expect(this.page.locator(this.variant_1_option).nth(0)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.variant_1_option).nth(1)).toBeVisible({timeout:10000});
    await this.page.fill(this.variant_1_option+">> nth =0", 't1opt1');
    await this.page.fill(this.variant_1_option+">> nth =1", 't1opt2');
    await expect(this.page.locator(this.variant_tier1_name).nth(0)).toHaveText("t1opt1");
    await expect(this.page.locator(this.variant_tier1_name).nth(1)).toHaveText("t1opt2");
}

async variantBulkUpdate(variant){
    await expect(this.page.locator(this.variant_list_select_all)).toHaveAttribute('aria-checked','false');
    await this.page.click(this.variant_list_select_all);
    await expect(this.page.locator(this.variant_list_select_all)).toHaveAttribute('aria-checked','true');
    await this.page.click(this.variant_bulk_dropdown);
    await expect(this.page.locator(this.variant_bulk_dropdown_price)).toBeVisible();
    await expect(this.page.locator(this.variant_bulk_dropdown_stock)).toBeVisible();
    await this.page.click(this.variant_bulk_dropdown_price);
    await this.page.fill(this.variant_bulk_value,await variant.price);
    await this.page.click(this.variant_bulk_apply_button);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.variant_bulk_dropdown);
    await this.page.click(this.variant_bulk_dropdown_stock);
    await this.page.fill(this.variant_bulk_value,await variant.stock);
    await this.page.click(this.variant_bulk_apply_button);
    await this.page.waitForTimeout(1000);
}

async validateVariantPriceAndStockT1(variant){
    // await expect(this.page.locator(this.variant_list_price_value).nth(0)).toHaveValue("Rp "+await variant.price);
    await expect(this.page.locator(this.variant_list_stock_value).nth(0)).toHaveValue(await variant.stock);
    // await expect(this.page.locator(this.variant_list_price_value).nth(1)).toHaveValue("Rp "+await variant.price);
    await expect(this.page.locator(this.variant_list_stock_value).nth(1)).toHaveValue(await variant.stock);
    await this.page.click(this.variant_list_create_sku+">>nth=0");
    await this.page.click(this.variant_list_create_sku+">>nth=1");
}

async validateVariantTier1(variant){
    await this.validateVariantToggleActive();
    await this.variantTier1Setup();
    await this.variantBulkUpdate(variant);
    await this.validateVariantPriceAndStockT1(variant);
}

async detachShopChannelTab(product){
    await this.page.click(this.delete_tab_icon);
    // validate remove popup
    await expect(this.page.locator(this.popup_delete_header)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.popup_delete_header)).toHaveText('Bagaimana kamu ingin menghapus produk ini?');
    await expect(this.page.locator(this.popup_delete_product_name)).toHaveText(await product.name);
    await expect(this.page.locator(this.popup_delete_product_sku)).toHaveText('KODE SKU: '+await product.product_sku);
    await expect(this.page.locator(this.popup_delete_button_detach)).toBeEnabled();
}

async validateDetachSuccess(){
    await this.page.click(this.popup_delete_button_detach);
    await expect(this.page.locator(this.success_detach_snackbar)).toBeVisible({timeout:10000});
}

async deleteCreatedShopChannelTab(tabs, product){
    await this.page.click(this.delete_tab_icon);
    // validate remove popup
    await expect(this.page.locator(this.popup_delete_header)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.popup_delete_header)).toHaveText('Bagaimana kamu ingin menghapus produk ini?');
    await expect(this.page.locator(this.popup_delete_product_name)).toHaveText(await product.name);
    await expect(this.page.locator(this.popup_delete_product_sku)).toHaveText('KODE SKU: '+await product.product_sku);
    //await this.page.waitForTimeout(1000);
    switch (tabs){
        case ('shopee'):
            await this.page.click(this.popup_delete_button_delete);
            const [newPage1] = await Promise.all([
                this.page.waitForEvent('popup'),
            ]);
            await newPage1.waitForLoadState();
            await this.page.waitForTimeout(2000);
            await expect(newPage1.locator('[placeholder="No. Handphone/Username/Email"]')).toBeVisible();
            await expect(newPage1.locator('[placeholder="Password"]')).toBeVisible();
            //await newPage1.close();
            await this.page.click(this.popup_delete_close_icon);
            break;
        case ('tokopedia'):
            await this.page.click(this.popup_delete_button_delete);
            const [newPage] = await Promise.all([
                this.page.waitForEvent('popup'),
            ]);
            await newPage.waitForLoadState();
            const url=await newPage.url();//get the url of the current page
            expect(url).toContain("manage-product");
            expect(url).toContain("seller.tokopedia");
            // await expect(newPage).toHaveURL(/.*\/manage-product/);
            // await expect(newPage).toHaveURL('https://seller.tokopedia.com/manage-product');
            await newPage.close();
            await this.page.click(this.popup_delete_close_icon);
            break;
        case ('tiktok'):
            // await
            break;
        case ('melaka'):
            await this.page.waitForSelector(this.popup_delete_button_delete);
            const [page2] = await Promise.all([
                this.page.waitForEvent('popup'),
                this.page.click(this.popup_delete_button_delete)
            ]);
            await expect(page2).toHaveURL('https://api.whatsapp.com/send/?phone=6287777760336&text=Hi+Admin+Melaka%2C+Saya+dari+brand+Roughneck+ingin+menghapus+produk+auto+boneka+bear+220923005+dengan+SKU+BON-Z-29664&type=phone_number&app_absent=0');
            await page2.close();
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }
}

async validateHintAddProduct(){
    await expect(this.page.locator(this.add_product_master_hint)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.add_product_master_hint)).toHaveText('Perhatian!Semua perubahan yang Kamu lakukan di Melaka akan berdampak pada channel Marketplace lainnya.');
    await expect(this.page.getByText('Pilih foto terbaik untuk produkmu, wajib memilih')).toBeVisible({timeout:5000});
    await expect(this.page.getByText('minimal 1 foto, dan maksimal 9 foto.')).toBeVisible({timeout:5000});
    await this.page.click(this.product_name_value);
    await expect(this.page.getByText('Buat nama produk yang menarik dengan minimal 5 karakter, maksimal 255 karakter.')).toBeVisible({timeout:5000});
    await this.page.click(this.product_description_value);
    await expect(this.page.getByText('Jelaskan produkmu. Maksimal 3000 karakter.')).toBeVisible({timeout:5000});
    await this.page.click(this.product_price_value);
    await expect(this.page.getByText('Berapa harga jual produkmu?')).toBeVisible({timeout:5000});
    await expect(this.page.getByText('Berlaku juga untuk harga jual Reseller di Melaka Market')).toBeVisible({timeout:5000});
    await this.page.click(this.product_min_purchase_value);
    await expect(this.page.getByText('Jumlah minimal pembelian.')).toBeVisible({timeout:5000});
    await expect(this.page.getByText('Tidak berlaku untuk Melaka Market')).toBeVisible({timeout:5000});
    await this.page.click(this.product_weight_value);
    await expect(this.page.getByText('Tentukan berat produk dalam g (gram). Hal ini akan mempengaruhi pengiriman.')).toBeVisible({timeout:5000});
}

async validateHintShopForm(marketplace){
    await expect(this.page.locator(this.add_product_shop_hint)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.add_product_shop_hint)).toHaveText(await marketplace);
}

async validateProductLink(product_link){
    await expect(this.page.locator(this.add_product_shop_product_link)).toBeVisible({timeout:10000});
    product_link = await this.page.textContent(this.add_product_shop_product_link);
    await this.page.click(this.add_product_shop_product_link);
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(await product_link);
    await newPage.close();
}

async validateProblematicHint(){
    await expect(this.page.locator(this.add_product_hint_problematic_variant)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.add_product_hint_problematic_variant)).toHaveText('Ups, Ada masalah pada variant produk, mohon perbaiki sebelum melakukan save kembali!');
}

async validateInitialStockTreshold(){
    await expect(this.page.locator(this.add_product_min_stock_title)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.add_product_min_stock_value_field)).not.toBeVisible();
    await expect(this.page.locator(this.add_product_min_stock_no_radio_button)).toBeChecked();
}

async validateSelectStockTreshold(tabs){
    switch (tabs){
        case ('false'):
            await this.page.click(this.add_product_min_stock_no_radio_button);
            await expect(this.page.locator(this.add_product_min_stock_no_radio_button)).toBeChecked({timeout:10000});
            await expect(this.page.locator(this.add_product_min_stock_value_field)).not.toBeVisible();
            break;
        case ('true'):
            await this.page.click(this.add_product_min_stock_yes_radio_button);
            await expect(this.page.locator(this.add_product_min_stock_yes_radio_button)).toBeChecked({timeout:10000});
            await expect(this.page.locator(this.add_product_min_stock_value_field)).toBeVisible();
            break;
        default:
            throw Error('Please input min stock treshold selection yes or no ');
    }
}

async validateStockTresholdInput(){
    await this.validateSelectStockTreshold('true');
    await expect(this.page.locator(this.add_product_min_stock_error)).toHaveText('Wajib diisi.');
    // validate input negative value
    await this.page.fill(this.add_product_min_stock_value_field, '-1');
    await expect(this.page.locator(this.add_product_min_stock_error)).toHaveText('Isi antara 1-10.000.');
    // validate input o
    await this.page.fill(this.add_product_min_stock_value_field, '0');
    //await expect(this.page.locator(this.add_product_min_stock_error)).toHaveText('Isi antara 1-10.000.');
    await expect(this.page.locator(this.add_product_min_stock_value_field)).toHaveAttribute('type','number');   
}

async validateInputBpom(){
    await expect(this.page.locator(this.add_product_bpom_title)).toHaveText('BPOM');
    await expect(this.page.locator(this.add_product_bpom_value_field)).toHaveText('');
    await this.page.fill(this.add_product_bpom_value_field, 'bpom-12322');
    await expect(this.page.locator(this.add_product_bpom_value_field)).toHaveValue('bpom-12322');
    await this.page.fill(this.add_product_bpom_value_field, '');
    await expect(this.page.locator(this.add_product_bpom_value_field)).toHaveValue('');
}

async validateInputSni(){
    await expect(this.page.locator(this.add_product_sni_title)).toHaveText('SNI');
    await expect(this.page.locator(this.add_product_sni_value_field)).toHaveText('');
    await this.page.fill(this.add_product_sni_value_field, 'SNI-12322');
    await expect(this.page.locator(this.add_product_sni_value_field)).toHaveValue('SNI-12322');
    await this.page.fill(this.add_product_sni_value_field, '');
    await expect(this.page.locator(this.add_product_sni_value_field)).toHaveValue('');
}

async validateBarcodeInput(){
    await expect(this.page.locator(this.add_product_barcode_title)).toHaveText('Barcode');
    await expect(this.page.locator(this.add_product_barcode)).toHaveText('');
}

}

module.exports = {InventoryProductAddProductPage};