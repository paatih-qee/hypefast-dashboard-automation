const { expect } = require("@playwright/test");

class ManagementInventoryAddMelakaProductPage{

constructor(page){
    this.page = page;
    this.add_product_title = '[data-testid="melaka-add-product__text__title"]';
    this.add_product_subtitle = '[data-testid="melaka-add-product__text__subtitle"]';
    // basic information
    this.basic_information_title = '[data-testid="melaka-add-product__text__basic-information-title"]';
    this.product_name_title = '[data-testid="melaka-add-product__text__product-name-title"]';
    this.product_name_subtitle = '[data-testid="melaka-add-product__text__product-name-subtitle"]';
    this.product_name_value = '[data-testid="melaka-add-product__field__product-name-value"]';
    this.product_name_error = '[data-testid="melaka-add-product__text__product-name-error"]';
    this.product_description_title = '[data-testid="melaka-add-product__text__product-description-title"]';
    this.product_description_subtitle = '[data-testid="melaka-add-product__text__product-description-subtitle"]';
    this.product_description_value = '[data-testid="melaka-add-product__field__product-description-value"]';
    this.product_description_error = '[data-testid="melaka-add-product__text__product-description-error"]';
    // Media
    this.media_information_title = '[data-testid="melaka-add-product__text__media-information-title"]';
    this.product_photo_title = '[data-testid="melaka-add-product__text__product-photo-title"]';
    this.product_photo_subtitle = '[data-testid="melaka-add-product__text__product-photo-subtitle"]';
    this.product_photo_info = '[data-testid="melaka-add-product__text__product-photo-info"]';
    this.product_photo_add = '[data-testid="melaka-add-product__field__product-photo-add"]';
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
    this.product_price_error = '[data-testid="melaka-add-product__text__product-price-error"]';
    this.product_stock_title = '[data-testid="melaka-add-product__text__product-stock-title"]';
    this.product_stock_subtitle = '[data-testid="melaka-add-product__text__product-stock-subtitle"]';
    this.product_stock_value = '[data-testid="melaka-add-product__field__product-stock-value"]';
    this.product_stock_error = '[data-testid="melaka-add-product__text__product-stock-error"]';
    this.product_min_purchase_title = '[data-testid="melaka-add-product__text__product-min_purchase-title"]';
    this.product_min_purchase_subtitle = '[data-testid="melaka-add-product__text__product-min_purchase-subtitle"]';
    this.product_min_purchase_value = '[data-testid="melaka-add-product__field__product-min-purchase-value"]';
    this.product_min_purchase_error = '[data-testid="melaka-add-product__text__product-min-purchase-error"]';
    // variant
    this.product_variant_title = '[data-testid="melaka-add-product__text__product-variant-title"]';
    this.product_variant_subtitle = '[data-testid="melaka-add-product__text__product-variant-subtitle"]';
    this.product_variant_togle = '[data-testid="melaka-add-product__togle__product-variant"]';
    // variant section 1
    this.variant_1_title = '[data-testid="melaka-add-product__text__variant-1-title"]';
    this.variant_1_attribute_dropdown = '[data-testid="melaka-add-product__dropdown__variant-1-attribute"]';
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
    this.variant_list_price_error = '[data-testid="melaka-add-product__text__variant-list-price-error"]';
    this.variant_list_stock_title = '[data-testid="melaka-add-product__text__variant-list-stock-title"]';
    this.variant_list_stock_value = '[data-testid="melaka-add-product__field__variant-list-stock-value"]';
    this.variant_list_stock_error = '[data-testid="melaka-add-product__text__variant-list-stock-error"]';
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
    this.product_weight_error = '[data-testid="melaka-add-product__text__product-weight-error"]';
    // others info
    this.other_information_title = '[data-testid="melaka-add-product__text__other-information-title"]';
    this.product_pre_order_title = '[data-testid="melaka-add-product__text__product-pre-order-title"]';
    this.product_pre_order_subtitle = '[data-testid="melaka-add-product__text__product-pre-order-subtitle"]';
    this.product_pre_order_yes = '[data-testid="melaka-add-product__radio-button__product-pre-order-yes"]';
    this.product_pre_order_no = '[data-testid="melaka-add-product__radio-button__product-pre-order-no"]';
    this.product_pre_order_time = '[data-testid="melaka-add-product__field__product-pre-order-time"]';
    this.product_pre_order_error = '[data-testid="melaka-add-product__text__product-pre-order-error"]';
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
}

async validateAddProductInitialState(){
    await expect(this.page.locator(this.add_product_title)).toHaveText('Buat Produk Baru');
    await expect(this.page.locator(this.add_product_subtitle)).toHaveText('Buat produk baru untuk ditambahkan didaftar produk melaka');
    await expect(this.page.locator(this.cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.save_button)).toBeDisabled();
}

async validateName(name){
    await expect(this.page.locator(this.product_name_title)).toHaveText('Nama Produk');
    await expect(this.page.locator(this.product_name_subtitle)).toHaveText('Masukan nama produk yang menarik. Min. 5 karakter, maks. 255 karakter.');
    // input name less than 5 character
    await this.page.fill(this.product_name_value,"test");
    await expect(this.page.locator(this.product_name_error)).toHaveText('[validate error]');
    await this.page.fill(this.product_name_value, await name);
    await expect(this.page.locator(this.product_name_error)).not.toBeVisible();
    // delete name
    await this.page.fill(this.product_name_value,"");
    await expect(this.page.locator(this.product_name_error)).toHaveText('Wajib diisi.');
    // input name more than 255 characters
    await this.page.fill(this.product_name_value, "Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#AA");
    await expect(this.page.locator(this.product_name_value)).toHaveValue('Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#Test column fields nama add product 255 characters#');
}

async inputValidName(name){
    await this.page.fill(this.product_name_value, await name);
}

async validateDescription(description){
    await expect(this.page.locator(this.product_description_title)).toHaveText('Deskripsi Produk');
    await expect(this.page.locator(this.product_description_subtitle)).toHaveText('Jelaskan tentang produkmu. Maksimal 3.000 karakter.');
    // input name less than 5 character
    await this.page.fill(this.product_description_value,"test");
    await expect(this.page.locator(this.product_description_error)).toHaveText('[validate error]');
    await this.page.fill(this.product_description_value, await description);
    await expect(this.page.locator(this.product_description_error)).not.toBeVisible();
    // delete name
    await this.page.fill(this.product_name_value,"");
    await expect(this.page.locator(this.product_description_error)).toHaveText('Wajib diisi.');
    // input name more than 3000 characters
    await this.page.fill(this.product_description_value, await description);
    await expect(this.page.locator(this.product_name)).toHaveValue(await description);
}

async inputValidDescription(description){
    await this.page.fill(this.product_description_value, await description);
}

async validateProductPrice(product_price){
    await expect(this.page.locator(this.product_price_title)).toHaveText('Harga Produk');
    await this.page.fill(this.product_price_value, await product_price);
    // Delete product price
    await this.page.fill(this.product_price_value, '');
    await expect(this.page.locator(this.product_price_error)).toHaveText('Wajib diisi.');
    await this.page.fill(this.product_price_value, await product_price);
    await expect(this.page.locator(this.product_price_error)).not.toBeVisible();
    // input price with characters
    await this.page.fill(this.product_price_value, '25rrr-?00');
    await expect(this.page.locator(this.product_price_value)).toHaveValue('2500');
    await this.page.fill(this.product_price_value, '');
    // input price less than minimum price
    await this.page.fill(this.product_price_value, '10');
    await expect(this.page.locator(this.product_price_error)).toHaveText('[validate error]');
    await this.page.fill(this.product_price_value, '');
    // input price more than maximum price
    await this.page.fill(this.product_price_value, '100000000'); // [?]validate maksimum price
    await expect(this.page.locator(this.product_price_error)).toHaveText('[validate error]');
    await this.page.fill(this.product_price_value, '');
}

async inputValidProductPrice(product_price){
    await this.page.fill(this.product_price_value, await product_price);
}

async validateProductStock(product_stock){
    await expect(this.page.locator(this.product_price_title)).toHaveText('Harga Produk');
    await this.page.fill(this.product_stock_value, await product_stock);
    // Delete product price
    await this.page.fill(this.product_stock_value, '');
    await expect(this.page.locator(this.product_stock_value)).toHaveText('Wajib diisi.');
    await this.page.fill(this.product_price_value, await product_price);
    await expect(this.page.locator(this.product_price_error)).not.toBeVisible();
    // input price with characters
    await this.page.fill(this.product_price_value, '25rrr-?00');
    await expect(this.page.locator(this.product_price_value)).toHaveValue('2500');
    await this.page.fill(this.product_price_value, '');
    // input price less than minimum price
    await this.page.fill(this.product_price_value, '10');
    await expect(this.page.locator(this.product_price_error)).toHaveText('[validate error]');
    await this.page.fill(this.product_price_value, '');
    // input price more than maximum price
    await this.page.fill(this.product_price_value, '100000000'); // [?]validate maksimum price
    await expect(this.page.locator(this.product_price_error)).toHaveText('[validate error]');
    await this.page.fill(this.product_price_value, '');
}

async inputValidStock(product_stock){
    await this.page.fill(this.product_stock_value, await product_stock);
}

async validateProductWeight(product_weight){
    await expect(this.page.locator(this.product_weight_title)).toHaveText('Berat Produk');
    await expect(this.page.locator(this.product_weight_subtitle)).toHaveText('Tentukan berat produk dalam g (gram). Hal ini akan mempengaruhi pengiriman');
    await this.page.fill(this.product_weight_value, await product_weight);
    // Delete product weight
    await this.page.fill(this.product_weight_value, '');
    await expect(this.page.locator(this.product_weight_error)).toHaveText('Wajib diisi.');
    await this.page.fill(this.product_weight_value, await product_price);
    await expect(this.page.locator(this.product_weight_error)).not.toBeVisible();
    // input weight with characters
    await this.page.fill(this.product_weight_value, '25rrr-?00');
    await expect(this.page.locator(this.product_weight_value)).toHaveValue('2500');
    await this.page.fill(this.product_weight_value, '');
    // input price less than minimum price
    await this.page.fill(this.product_weight_value, '-10');
    await expect(this.page.locator(this.product_price_error)).toHaveText('[validate error]');
    await this.page.fill(this.product_weight_value, '');
    // input price more than maximum price
    await this.page.fill(this.product_weight_value, '100000000'); // [?]validate maksimum price
    await expect(this.page.locator(this.product_weight_error)).toHaveText('[validate error]');
    await this.page.fill(this.product_weight_value, '');
}

async inputValidWeight(product_weight){
    await this.page.fill(this.product_weight_value, await product_weight);
}

async validatePreOrderInitialState(){
    await expect(this.page.locator(this.product_pre_order_title)).toHaveText('Pre-Order');
    await expect(this.page.locator(this.product_pre_order_subtitle)).toHaveText('Jika kamu tidak siap dikirim tiap saat, kamu dapat memilih sistem Pre-Order (PO).');
    await expect(this.page.locator(this.product_pre_order_no)).toHaveAttribute('aria-selected','true');
    await expect(this.page.locator(this.product_pre_order_yes)).toHaveAttribute('aria-selected','false');
    await expect(this.page.locator(this.pre_order_time)).not.toBeVisible();
}

async selectPreOrderYes(){
    await this.page.click(this.product_pre_order_yes);
    await expect(this.page.locator(this.product_pre_order_time)).toBeVisible();
}

async validatePreOrderTime(){
    await expect(this.page.locator(this.product_pre_order_time)).toBeVisible();
    // validate prefilled
    await expect(this.page.locator(this.product_pre_order_time)).toHaveText('7');
    await this.page.fill(this.product_pre_order_time, '');
    await expect(this.page.locator(this.product_pre_order_error)).toHaveText('Wajib diisi.');
    // validate input less than min time
    await this.page.fill(this.product_pre_order_time, '2');
    await expect(this.page.locator(this.product_pre_order_error)).toHaveText('[validate error]');
    // validate input more than min time
    await this.page.fill(this.product_pre_order_time, '40');
    await expect(this.page.locator(this.product_pre_order_error)).toHaveText('[validate error]');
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
    await expect(this.page.locator(this.product_variant_togle)).toHaveAttribute('aria-selected','true');
    await expect(this.page.locator(this.variant_1_attribute_dropdown)).toBeVisible();
    await expect(this.page.locator(this.variant_1_option)).toBeVisible();
    await expect(this.page.locator(this.add_variant_button)).toBeVisible();
    await expect(this.page.locator(this.variant_1_title)).toHaveText("Varian 1");
    // validate product price, stock and weight is hidden
    await expect(this.page.locator(this.product_price_value)).not.toBeVisible();
    await expect(this.page.locator(this.product_stock_value)).not.toBeVisible();
    await expect(this.page.locator(this.product_weight_value)).not.toBeVisible();
}

async validateVariantToggleInActive(){
    await this.page.click(this.product_variant_togle);
    await expect(this.page.locator(this.product_variant_togle)).toHaveAttribute('aria-selected','false');
    await expect(this.page.locator(this.variant_1_attribute_dropdown)).not.toBeVisible();
    await expect(this.page.locator(this.variant_1_option)).not.toBeVisible();
    await expect(this.page.locator(this.add_variant_button)).not.toBeVisible();
    // validate product price, stock and weight is shown
    await expect(this.page.locator(this.product_price_value)).toBeVisible();
    await expect(this.page.locator(this.product_stock_value)).toBeVisible();
    await expect(this.page.locator(this.product_weight_value)).toBeVisible();
}

async select1stVariantColor(){
    await this.page.click(this.variant_1_attribute_dropdown);
    await expect(this.page.locator(this.variant_1_attribute_color)).toBeEnabled();
    await expect(this.page.locator(this.variant_1_attribute_size)).toBeEnabled();
    await this.page.click(this.variant_1_attribute_color);
    await expect(this.page.locator(this.variant_1_attribute_dropdown)).toHaveText("Warna");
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

async validateVariantPrice(variant){
    await expect(this.page.locator(this.variant_list_price_title)).toHaveText('Harga');
    await this.page.fill(this.variant_list_price_value, await variant.price);
    // Delete product price
    await this.page.fill(this.variant_list_price_title, '');
    await expect(this.page.locator(this.variant_list_price_error)).toHaveText('Wajib diisi.');
    await this.page.fill(this.variant_list_price_value, await variant.price);
    await expect(this.page.locator(this.variant_list_price_error)).not.toBeVisible();
    // input price with characters
    await this.page.fill(this.variant_list_price_value, '25rrr-?00');
    await expect(this.page.locator(this.variant_list_price_value)).toHaveValue('2500');
    await this.page.fill(this.variant_list_price_value, '');
    // input price less than minimum price
    await this.page.fill(this.variant_list_price_value, '10');
    await expect(this.page.locator(this.variant_list_price_error)).toHaveText('[validate error]');
    await this.page.fill(this.variant_list_price_value, '');
    // input price more than maximum price
    await this.page.fill(this.variant_list_price_value, '100000000'); // [?]validate maksimum price
    await expect(this.page.locator(this.variant_list_price_error)).toHaveText('[validate error]');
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

async validateVariantStock(variant){
    await expect(this.page.locator(this.variant_list_stock_title)).toHaveText('Stok');
    await this.page.fill(this.variant_list_stock_value, await variant.stock);
    // Delete product price
    await this.page.fill(this.variant_list_stock_value, '');
    await expect(this.page.locator(this.variant_list_stock_error)).toHaveText('Wajib diisi.');
    await this.page.fill(this.variant_list_stock_value, await product_price);
    await expect(this.page.locator(this.variant_list_stock_error)).not.toBeVisible();
    // input price with characters
    await this.page.fill(this.variant_list_stock_value, '25rrr-?00');
    await expect(this.page.locator(this.variant_list_stock_value)).toHaveValue('2500');
    await this.page.fill(this.variant_list_stock_value, '');
    // input price less than minimum price
    await this.page.fill(this.variant_list_stock_value, '10');
    await expect(this.page.locator(this.variant_list_stock_error)).toHaveText('[validate error]');
    await this.page.fill(this.variant_list_stock_value, '');
    // input price more than maximum price
    await this.page.fill(this.variant_list_stock_value, '100000000'); // [?]validate maksimum stock
    await expect(this.page.locator(this.variant_list_stock_error)).toHaveText('[validate error]');
    await this.page.fill(this.variant_list_stock_value, '');
}

async inputValidVariantStock(variant){
    await this.page.fill(this.variant_list_stock_value, await variant.stock);
}

async validateProductWrongInput(product){
    await this.validateAddProductInitialState();
    await this.validateName(product);
    await this.validateDescription(product);
    // [-]validate SKU
    await this.validateProductStock(product);
    await this.validateProductPrice(product);
    // [-]validate minimum order
    await this.validateVariantInitialState();
    await this.validateProductWeight(product);
    await this.validatePreOrderInitialState();
    // validate pre order yes
    await this.selectPreOrderYes();
    await this.validatePreOrderTime(product);
}

async validateVariantWrongInput(product,variant){
    await this.validateAddProductInitialState();
    await this.inputValidName(product);
    await this.inputValidDescription(product);
    await this.validateVariantToggleActive();
    await this.validate2ndVariantOption();
    // deactive variant, validate variant data is remove completely
    await this.validateVariantToggleInActive();
    // click to activate variant again
    await this.validateVariantToggleActive();
    await this.validateVariantInformationInput(variant);
}

async validateProductMelakaInput(product,variant){
    await this.validateAddProductInitialState();
    await this.inputValidName(product);
    await this.inputValidDescription(product);
    // [-] input valid product image
    await this.inputValidStock(product);
    await this.inputValidProductPrice(product);
    await this.inputValidStock(product);
    await this.inputValidWeight(product)
}

}

module.exports = {ManagementInventoryAddMelakaProductPage}