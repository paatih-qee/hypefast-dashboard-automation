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
    this.cashier_product_list_preview_button = '[data-testid="order-cashier__button__preview"]';
    this.cashier_product_list_pay_now_button = '[data-testid="order-cashier__button__pay-now"]';
    this.cashier_product_list_no_data_icon = '[data-testid="order-cashier__no-data__icon"]';
    this.cashier_product_list_no_data_title = '[data-testid="order-cashier__no-data__title"]';
    this.cashier_product_list_no_data_description = '[data-testid="order-cashier__no-data__description"]';
    this.cashier_product_list_no_product_found_empty_state_title = '[data-testid="order-cashier__title__empty-state"]';
    this.cashier_product_list_no_product_found_empty_state_description = '[data-testid="order-cashier__description__empty-state"]';
    this.cashier_product_list_product_no_stock_label = '[data-testid="order-cashier__text__list_empty-stock-label"]';
    // Preview popup
    this.cashier_preview_title = '[data-testid="order-cashier__text__preview-title"]';
    this.cashier_preview_bulk_delete_button = '[data-testid="order-cashier__button__preview-delete-all-cart"]';
    this.cashier_preview_other_info_text = '[data-testid="order-cashier__text__preview-other-info"]';
    this.cashier_preview_product_name = '[data-testid="order-cashier__text__preview-cart-name"]';
    this.cashier_preview_quantity_counter = '[data-testid="order-cashier__text__preview-cart-quantity-counter"]';
    this.cashier_preview_product_price = '[data-testid="order-cashier__text__preview-cart-total-price"]';
    this.cashier_preview_single_delete_icon = '[data-testid="order-cashier__button__preview-cart-delete-item"]';
    this.cashier_preview_payment_method_label = '[data-testid="order-cashier__text__preview-payment-method-label"]';
    this.cashier_preview_change_payment_method_button = '[data-testid="order-cashier__button__preview-select-payment-method"]';
    this.cashier_preview_discount_fix_amount_radio_button = '[data-testid="order-cashier__radio__preview-select-amount"]';
    this.cashier_preview_discount_percentage_radio_button = '[data-testid="order-cashier__radio__preview-select-percentage"]';
    this.cashier_preview_discount_field = '[data-testid="order-cashier__field__preview-input-amount"]';
    this.cashier_preview_purchase_label = '[data-testid="order-cashier__text__preview-total-purchase-label"]';
    this.cashier_preview_total_purchase_price = '[data-testid="order-cashier__text__preview-total-purchase-price"]';
    this.cashier_preview_continue_button = '[data-testid="order-cashier__button__preview-continue"]';
    // Other info popup
    this.cashier_other_info_notes_label = '[data-testid="order-cashier__text__other-info-recipient-notes-label"]';
    this.cashier_other_info_notes_field = '[data-testid="order-cashier__field__other-info-note"]';
}

async validateDefaultProductList() {
    // Validate search field visible
    await expect(this.page.locator(this.cashier_product_list_search_field)).toBeVisible();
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
        await expect(this.page.locator(this.cashier_product_list_minus_button).nth(x)).toBeDisabled();
        // Default plus is enable
        await expect(this.page.locator(this.cashier_product_list_plus_button).nth(x)).toBeEnabled();
    }
}

async validateProductImageVisibleOnProductList() {
    let total_image_product_list = await this.page.locator(this.cashier_product_list_product_image).count();
        for (let x = 0; x < total_image_product_list; x++)  {
        // Validate product image is visible
        await expect(this.page.locator(this.cashier_product_list_product_image).nth(x)).toBeVisible();
    }
}

async validateProductNameVisibleOnProductList() {
    let total_name_product_list = await this.page.locator(this.cashier_product_list_product_name).count();
        for (let x = 0; x < total_name_product_list; x++)  {
        // Validate product image is visible
        await expect(this.page.locator(this.cashier_product_list_product_name).nth(x)).toBeVisible();
    }
}

async validateProductPriceVisibleOnProductList() {
    let total_price_product_list = await this.page.locator(this.cashier_product_list_product_price).count();
        for (let x = 0; x < total_price_product_list; x++)  {
        // Validate product image is visible
        await expect(this.page.locator(this.cashier_product_list_product_price).nth(x)).toBeVisible();
    }
}

async validateDefaultPreviewAndPayButtonProductList() {
    // Validate default preview and pay now button
    await expect(this.page.locator(this.cashier_product_list_preview_button)).toBeDisabled();
    await expect(this.page.locator(this.cashier_product_list_pay_now_button)).toBeDisabled();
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
            await this.page.locator(this.cashier_product_list_plus_button, {timeout:20000}).nth(x).click();
        }
    }
}

async calculateTotalOrderPrice(...products) {
    var total_order_price = 0
    var product_prices_x_qty = [];

    // Get total total price per product
    for (let i = 0; i < products.length; i++)  {
        product_prices_x_qty.push(parseInt(products[i].product_price.replace(/\D/g, "") * products[i].quantity));
    }

    // Get total order price
    for(var z = 0; z < product_prices_x_qty.length; z++){
        total_order_price += parseInt(product_prices_x_qty[z]);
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
    await expect(this.page.locator(this.cashier_product_list_total_product_counter)).toHaveText(get_total_product+' produk - '+qty+' qty')
}

async searchByProductName(search_value) {
    try {
        await this.page.fill(this.cashier_product_list_search_field, search_value);
        await this.page.waitForSelector(`//*[contains(text(),"${search_value}")]`, {timeout:20000});
    } catch (error) {
        console.log('Need to wait until spesific search result is showing')
        await this.page.waitForTimeout(3000);
    }
}

async searchBySKU(search_value) {
    try {
        await this.page.fill(this.cashier_product_list_search_field, search_value);
    } catch (error) {
        console.log('Need to wait until spesific search result is showing')
        await this.page.waitForTimeout(4000);
    }
}

async validateProductNameIfThereIsNoVariantOnTheProductList(product_name) {
    // Search by product name
    await this.searchByProductName(product_name);
    // Validate product name on the product list if there is no variant
    await expect(this.page.locator(this.cashier_product_list_product_name)).toHaveText(product_name+' - '+product_name);
}

async validateProductNameIfThereIsVariantOnTheProductList(product) {
    // Search by product name
    await this.searchByProductName(product.product_name);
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
    await expect(this.page.locator(this.cashier_product_list_preview_button)).toBeEnabled();
    await expect(this.page.locator(this.cashier_product_list_pay_now_button)).toBeEnabled();
}

async clickPreviewButton() {
    await this.page.locator(this.cashier_product_list_preview_button).click();
}

async validatePreviewPopup(...products) {
    // Assert header preview order cart popup
    await this.validateHeaderPreviewPopup();
    // Validate total quantity selected on each product
    // await this.validateQuantitySelectedOnPreviewPage(...products) // Comment due to incorrect test id for get quantity (Uncomment if dhonny already fixed)
    await this.validateQuantitySelectedOnPreviewPage(...products)
    // Validate product name selected on preview popup
    await this.validateProductNameSelectedOnPreviewPage(...products);
    // Validate single delete icon on each product is visible
    await this.validateSingleDeleteIconIsVisibleOnPreviewPage();
    // Validate total price x quantity selected on each product
    await this.validateTotalPriceOnPreviewPage(...products);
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
    // Assert header title popup
    await expect(this.page.locator(this.cashier_preview_title)).toHaveText('Detail Order');
    await expect(this.page.locator(this.cashier_preview_bulk_delete_button)).toHaveText('Hapus');
    await expect(this.page.locator(this.cashier_preview_other_info_text+">> nth=1")).toHaveText('Info lainnya');
    // Validate all quantity on each product
    // await this.validateQuantitySelectedOnPreviewPage();
    await this.validateQuantitySelectedOnPreviewPage();
}

async validateQuantitySelectedOnPreviewPage(...products) {
    // Get all quantity on each product
    let quantity_each_product_selected = await this.getQuantityEachProductInList();
    // Validate all quantity on each product
    for (let x = 0; x < products.length; x++)  {
        let index = quantity_each_product_selected.indexOf(await products[x].quantity);
        await expect(this.page.locator(this.cashier_preview_quantity_counter).nth(index)).toHaveText('x'+await products[x].quantity);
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

async validateTotalPriceOnPreviewPage(...products) {
    // Calculate total product per price x quantity
    var total_order_price_expected = await this.calculateTotalOrderPrice(...products);
    // Validate the total order price on product list
    await expect(this.page.locator(this.cashier_preview_total_purchase_price)).toHaveText('Rp '+total_order_price_expected);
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
    await expect(this.page.locator(this.cashier_preview_payment_method_label+">> nth=1")).toHaveText('Tunai');
    await expect(this.page.locator(this.cashier_preview_bulk_delete_button)).toHaveText('Hapus');
    await expect(this.page.locator(this.cashier_preview_other_info_text+">> nth=1")).toHaveText('Info lainnya');
    await expect(this.page.locator(this.cashier_preview_discount_fix_amount_radio_button)).toBeChecked();
    await expect(this.page.locator(this.cashier_preview_discount_percentage_radio_button)).toBeVisible();
    await expect(this.page.locator(this.cashier_preview_discount_field)).toBeVisible();
    await expect(this.page.locator(this.cashier_preview_continue_button)).toBeEnabled();
}

async validateUserRemoveAllCartUsingSingleDelete() {
    let deleteIconNumbers = await this.page.locator(this.cashier_preview_single_delete_icon).count();
    // Get all single delete icon on preview list 
    for (let i = 0; i < deleteIconNumbers; i++)  {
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
    await expect(this.page.locator(this.cashier_preview_total_purchase_price)).toHaveText('Rp '+total_order_price_expected);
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
    // Click other info popup
    await this.goToOtherInfoPopup();
    // Validate max character notes is 200
    await expect(this.page.locator(this.cashier_other_info_notes_label)).toHaveText('Catatan Order (Opsional)');
    await this.page.fill(this.cashier_other_info_notes_field, note_max_char_exceed);
    // Assert char max notes
    const get_notes_value = await this.page.inputValue(this.cashier_other_info_notes_field);
    expect(get_notes_value).toBe(note_max_char_expected);
}
    
}

module.exports = { PointOfSalesProductListPage };