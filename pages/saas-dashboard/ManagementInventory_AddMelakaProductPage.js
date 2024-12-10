const { expect } = require("@playwright/test");

class ManagementInventoryAddMelakaProductPage{

constructor(page){
    this.page = page;
    this.add_product_title = '[data-testid="melaka-add-product__title"]';
    this.add_product_subtitle = '[data-testid="melaka-add-product__subtitle"]';
    // basic information
    this.basic_information_title = '[data-testid="melaka-add-product__text__basic-information-title"]';
    this.product_name_title = '[data-testid="melaka-add-product__text__product-name-title"]';
    this.product_name_subtitle = '[data-testid="melaka-add-product__text__product-name-subtitle"]';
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

    this.Bpom_field = '[data-testid="melaka-add-product__field__product-bpom-value"]'
    this.Sni_field = '[data-testid="melaka-add-product__field__product-sni-value"]'
    this.barcode_field = '[data-testid="melaka-add-product__field__barcode-value"]'
    this.panjang_field = '[data-testid="melaka-add-product__field_product-dimension-width"]'
    this.lebar_field = '[data-testid="melaka-add-product__field_product-dimension-length"]'
    this.tinggi_field = '[data-testid="melaka-add-product__field_product-dimension-height"]'
}

async userSaveproduct(){
    await this.page.waitForTimeout(1000);
    await this.page.click(this.save_button);
    await this.page.waitForTimeout(2000);

}
async userInputUkuran(add_product){
    await this.page.fill(this.panjang_field, add_product.panjang);
    await this.page.fill(this.lebar_field, add_product.lebar);
    await this.page.fill(this.tinggi_field, add_product.tinggi);
}
async userInputbarcode(add_product){
    await this.page.fill(this.barcode_field, add_product.name);
}

async userInputBpom(add_product){
    await this.page.fill(this.Bpom_field, add_product.bpom);
}
async userInputSNI(add_product){
    await this.page.fill(this.Sni_field, add_product.sni);
}

async validateAddProductInitialState(){
    await expect(this.page.locator(this.add_product_title)).toHaveText('Buat Produk Baru');
    await expect(this.page.locator(this.add_product_subtitle)).toHaveText('Buat produk baru untuk ditambahkan didaftar produk Melaka.');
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

async inputValidName(add_product, promotion_data, product){
    await this.page.fill(this.product_name_value, await add_product.name);
    console.log(add_product.name)
    promotion_data.product1 = add_product.name
    product.product1 = add_product.name
    console.log(promotion_data.product1 )
    console.log(product.product1 )

}

async validateDescription(add_product){
    await expect(this.page.locator(this.product_description_title)).toHaveText('Deskripsi Produk *');
    await expect(this.page.locator(this.product_description_subtitle)).toHaveText('Jelaskan tentang produkmu.Maksimal 3.000 karakter.');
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
    await this.page.setInputFiles(this.product_photo_add, './utils/source-files/add01.png');
    await this.page.waitForTimeout(5000);
    //await expect(page.locator('#uploaded-files')).toContainText('evening.png') // the feature still on development.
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
    await expect(this.page.locator(this.product_pre_order_subtitle)).toHaveText('Jika produk kamu tidak siap dikirim tiap saat, kamu dapat memilih sistem Pre-Order (PO).');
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
    await this.page.fill(this.product_pre_order_time, '2');
    await expect(this.page.locator(this.product_pre_order_error)).toHaveText('Harap isi antara 7-30 hari.');
    // validate input more than min time
    await this.page.fill(this.product_pre_order_time, '40');
    await expect(this.page.locator(this.product_pre_order_error)).toHaveText('Harap isi antara 7-30 hari.');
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

async validateProductWrongInput(add_product){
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

async validateProductMelakaInput(add_product,variant){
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
}

async validatePopUpChangePage(){
    await expect(this.page.locator(this.popup_others_add_product_title)).toHaveText('Yakin mau pindah halaman?');
    await expect(this.page.locator(this.popup_others_add_product_subtitle)).toHaveText('Ada perubahan yang belum kamu simpan, jika kamu tidak menyimpannya, maka perubahan akan hilang dan tidak diterapkan dipengaturan. Tetap lanjut pindah halaman?');
    await expect(this.page.locator(this.popup_others_add_product_cancel)).toHaveText('Kembali');
    await expect(this.page.locator(this.popup_others_add_product_save)).toHaveText('Tetap Pindah Halaman');
    await this.page.click(this.popup_others_add_product_save);
}

async validatePopUpCancel(){
    await expect(this.page.locator(this.popup_cancel_add_product_title)).toHaveText('Yakin batalkan?');
    await expect(this.page.locator(this.popup_cancel_add_product_subtitle)).toHaveText('Jika kamu batalkan, maka perubahan dihalaman ini tidak akan tersimpan dan diterapkan.');
    await expect(this.page.locator(this.popup_cancel_add_product_cancel)).toHaveText('Kembali');
    await expect(this.page.locator(this.popup_cancel_add_product_save)).toHaveText('Tetap Batalkan');
    await this.page.click(this.popup_cancel_add_product_save);
}

async validateAddProductClickOtherWithoutPopup(add_product){
    await this.validateAddProductInitialState();
    await this.inputValidName(add_product);
    await this.inputValidDescription(add_product);
    await this.inputValidStock(add_product);
    await this.inputValidProductPrice(add_product);
    await this.inputValidWeight(add_product);
    await this.page.click(this.sub_menu_product);
}

async validateAddProductClickOther(add_product){
    await this.validateAddProductInitialState();
    await this.inputValidName(add_product);
    await this.inputValidDescription(add_product);
    await this.inputValidStock(add_product);
    await this.inputValidProductPrice(add_product);
    await this.inputValidWeight(add_product);
    await this.page.click(this.sub_menu_product);
    await this.validatePopUpChangePage();
}

async validateAddProductClickCancel(add_product){
    await this.validateAddProductInitialState();
    await this.inputValidName(add_product);
    await this.inputValidDescription(add_product);
    await this.inputValidStock(add_product);
    await this.inputValidProductPrice(add_product);
    await this.inputValidWeight(add_product);
    await this.page.click(this.cancel_button);
    await this.validatePopUpCancel();
}

async validateSaveOnlyToMelaka(){
    await expect(this.page.locator(this.save_button)).toBeEnabled({timeout:5000});
    await this.page.click(this.save_button);
    await expect(this.page.locator(this.add_product_popup_save_title)).toHaveText('Mau upload produk ini ke channel penjualanmu?');
    await expect(this.page.locator(this.add_product_popup_save_melaka_only)).toBeChecked();
    await expect(this.page.locator(this.add_product_popup_save_other_channel)).not.toBeChecked();
}

}

module.exports = {ManagementInventoryAddMelakaProductPage}