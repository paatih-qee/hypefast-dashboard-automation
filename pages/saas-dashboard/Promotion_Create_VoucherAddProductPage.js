const { expect } = require("@playwright/test");

class VoucherAddProductPage {

constructor(page) {
    this.page = page;
    //locators
    this.header_tambahkan_produk_dalam_promosi_txt = '[data-testid="create-promotion__text__header"]';
    this.tambah_produk_button = '[data-testid="create-voucher-add-product__button__add-product"]';
    // this.cari_nama_produk_field = '[data-testid="create-promotion__field__search-product-name"]';
    this.cari_nama_produk_field = '//input[@placeholder="Cari nama produk"]';
    this.tambah_produk_dalam_promosi_button = '[data-testid="create-voucher-add-product__button__add-product-list"]';
    //creation progress step
    this.isi_informasi_promosi_stepper = '[data-testid="create-promotion__text__promotion-progress__step-1"]'
    this.tambahkan_produk_stepper = '[data-testid="create-promotion__text__promotion-progress__step-2"]';
    this.pratinjau_stepper = '[data-testid="create-promotion__text__promotion-progress__step-3"]';
    // Popup pilih produk
    this.popup_pilih_produk_header_text = '[data-testid="create-promotion-add-product-popup__text__header"]';
    this.popup_cari_nama_produk_field = '[data-testid="create-promotion-add-product-popup__field__search-product-name"]';
    this.popup_pilih_semua_checkbox = '[data-testid="create-promotion-add-product-popup__checkbox__select-all"]';
    this.popup_produk_checkbox = '[data-testid="create-promotion-add-product-popup__checkbox__product"]';
    this.popup_produk_arrow = '[data-testid="create-promotion-add-product-popup__arrow__product"]';
    this.popup_nama_produk_txt = '[data-testid="create-promotion-add-product-popup__text__product-name"]';
    this.popup_sku_number_txt = '[data-testid="create-promotion-add-product-popup__text__sku_number"]';
    this.popup_harga_produk_txt = '[data-testid="create-promotion-add-product-popup__text__product-price"]';
    this.popup_jumlah_stok_txt = '[data-testid="create-promotion-add-product-popup__text__total-stock"]';
    this.popup_varian_txt = '[data-testid="create-promotion-add-product-popup__text__variant"]';
    this.popup_pilih_produk_btn = '[data-testid="create-promotion-add-product-popup__button__choose_product"]';
    this.popup_batalkan_button = '[data-testid="create-promotion-add-product-popup__button__cancel"]';
    this.product_list_nama_produk_txt = '[data-testid="create-promotion-add-product__text__product-name-list"]';
    this.product_list_sku_number_txt = '[data-testid="create-promotion-add-product__text__sku-number-list"]';
    this.product_list_harga_produk_txt = '[data-testid="create-promotion-add-product__text__product-price-list"]';
    this.product_list_jumlah_produk_txt = '[data-testid="create-promotion-add-product__text__total-product-list"]';
    this.product_list_varian_txt = '[data-testid="create-promotion-add-product__text__variant-list"]';
    this.product_list_delete_button = '[data-testid="create-promotion-add-product__button__delete-list"]';
    this.previous_arrow = '[data-testid="create-promotion__arrow__previous"]';
    this.next_arrow = '[data-testid="create-promotion__arrow__next"]';
    this.lanjutkan_btn = '[data-testid="create-promotion__button__continue"]';
    this.keluar_dan_simpan_sebagai_draft_button = '[data-testid="create-promotion__button__save-as-draft"]';
    this.snackbar_error_empty_stock = '[data-testid="create-voucher-add-product__snackbar__empty-stock-error"]'
    this.popup_draft_confirmation_lihat_daftar_promosi_button = '[data-testid="create-promotion-draft-confirmation__button__see-list-promotion"]'
    this.keluar_dan_simpan_sebagai_draft_btn = '[data-testid="create-promotion__button__save-as-draft"]';
    this.total_product_list = '[data-testid="create-promotion-add-product__text__choose-product-popup-selected-product"]'
    // this.no_product_found_info = '[data-testid="create-promotion-add-product__text__no-product-found-info"]'
    this.no_product_found_info = 'text="Maaf, tidak ada hasil sesuai filter."'
    
}

async addProductInPromotionAndVerifyProductlist(first_product_data, second_product_data) {
    const first_product = 'Auto voucher baju kemeja'
    const second_product = 'Auto Voucher Earphone Hardcase'

    // Assert header
    await expect(this.page.locator(this.header_tambahkan_produk_dalam_promosi_txt)).toHaveText('Buat Voucher Produk Baru');
    // Add product
    await expect(this.page.locator(this.tambah_produk_button)).toBeEnabled();
    await this.page.click(this.tambah_produk_button);
    // Assert header popup add product
    await expect(this.page.locator(this.popup_pilih_produk_header_text)).toHaveText('Pilih Produk');
    // Get first product list data
    await this.page.waitForTimeout(3000);
    await this.page.fill(this.popup_cari_nama_produk_field, first_product)
    await this.page.click(this.popup_produk_arrow+">> nth=0");
    await this.page.waitForTimeout(3000);
    first_product_data.product_name = await this.page.textContent(this.popup_nama_produk_txt+">> nth=0");
    first_product_data.product_sku = await this.page.textContent(this.popup_sku_number_txt+">> nth=0");
    first_product_data.product_price = await this.page.textContent(this.popup_harga_produk_txt+">> nth=0");
    first_product_data.product_stock = await this.page.textContent(this.popup_jumlah_stok_txt+">> nth=0");
    first_product_data.total_variant = await this.page.textContent(this.popup_varian_txt+">> nth=0");
    await this.page.click(this.popup_produk_checkbox+">> nth=0");
    // Get second product list data
    await this.page.waitForTimeout(3000);
    await this.page.fill(this.popup_cari_nama_produk_field, second_product)
    await this.page.click(this.popup_produk_arrow+">> nth=0");
    await this.page.waitForTimeout(3000);
    second_product_data.product_name = await this.page.textContent(this.popup_nama_produk_txt+">> nth=0");
    second_product_data.product_sku = await this.page.textContent(this.popup_sku_number_txt+">> nth=0");
    second_product_data.product_price = await this.page.textContent(this.popup_harga_produk_txt+">> nth=0");
    second_product_data.product_stock = await this.page.textContent(this.popup_jumlah_stok_txt+">> nth=0");
    second_product_data.total_variant = await this.page.textContent(this.popup_varian_txt+">> nth=0");
    await this.page.click(this.popup_produk_checkbox+">> nth=0");
    await this.page.click(this.popup_pilih_produk_btn);
    // Click add product button
    // Verify data and total product list after add product
    // Verify first product list data
    await this.page.waitForTimeout(3000);
    await this.page.fill(this.cari_nama_produk_field, first_product)
    await expect(this.page.locator(this.product_list_nama_produk_txt+">> nth=0")).toHaveText(first_product_data.product_name);
    await expect(this.page.locator(this.product_list_harga_produk_txt+">> nth=0")).toHaveText(first_product_data.product_price); 
    await expect(this.page.locator(this.product_list_jumlah_produk_txt+">> nth=0")).toHaveText(first_product_data.product_stock);
    await expect(this.page.locator(this.product_list_varian_txt+">> nth=0")).toHaveText(first_product_data.total_variant);
    // Verify second product list data
    await this.page.waitForTimeout(3000);
    await this.page.fill(this.cari_nama_produk_field, second_product)
    await expect(this.page.locator(this.product_list_nama_produk_txt+">> nth=0")).toHaveText(second_product_data.product_name);
    await expect(this.page.locator(this.product_list_harga_produk_txt+">> nth=0")).toHaveText(second_product_data.product_price);
    await expect(this.page.locator(this.product_list_jumlah_produk_txt+">> nth=0")).toHaveText(second_product_data.product_stock);
    await expect(this.page.locator(this.product_list_varian_txt+">> nth=0")).toHaveText(second_product_data.total_variant);
}

async addProductInPromotionAndclickContinueButton(first_product_data, second_product_data) {
    // Add product and verify product list
    await this.addProductInPromotionAndVerifyProductlist(first_product_data, second_product_data);
    // verify continue button is enable
    await expect(this.page.locator(this.lanjutkan_btn)).toBeEnabled();
    // Click continue button
    await this.page.click(this.lanjutkan_btn);
}

async addProductInPromotionAndClickSaveasDraft(first_product_data, second_product_data) {
    // Add product and verify product list
    await this.addProductInPromotionAndVerifyProductlist(first_product_data, second_product_data);
    // Click save as draft button
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_button);
}

async verifyCreateProductVoucherWithoutAddProduct() {
    // Assert lanjutkan button should be disable
    await expect(this.page.locator(this.lanjutkan_btn)).toBeDisabled();
}

async verifyChooseProductButtonOnThePopupDisable() {
    // Add product
    await expect(this.page.locator(this.tambah_produk_button)).toBeEnabled();
    await this.page.click(this.tambah_produk_button);
    // Assert lanjutkan button should be disable
    await expect(this.page.locator(this.popup_pilih_produk_btn)).toBeDisabled();
}

async verifyAddProductWithEmptyProductSelected() {
    // Add product
    await expect(this.page.locator(this.tambah_produk_button)).toBeEnabled();
    await this.page.click(this.tambah_produk_button);
    // Assert header popup add product
    await expect(this.page.locator(this.popup_pilih_produk_header_text)).toHaveText('Pilih Produk');
    // Search empty stock product
    await this.page.fill(this.popup_cari_nama_produk_field, 'Gelas Kaca')
    // Assert lanjutkan button should be disable
    // await expect(this.page.locator(this.lanjutkan_btn)).not.toBeVisible(); #https://hypefast-it.atlassian.net/browse/SAAS-763
    // Assert error message will be displayed
    await expect(this.page.locator(this.total_product_list)).toContainText("0 Produk terpilih");
}

async deleteProductAndVerifyProductDeleted() {
    const first_product = 'Auto voucher baju kemeja'
    const second_product = 'Auto Voucher Earphone Hardcase'

    // Add product and verify product list
    // Assert header
    await expect(this.page.locator(this.header_tambahkan_produk_dalam_promosi_txt)).toHaveText('Buat Voucher Produk Baru');
    // Add product
    await expect(this.page.locator(this.tambah_produk_button)).toBeEnabled();
    await this.page.click(this.tambah_produk_button);
    // Assert header popup add product
    await expect(this.page.locator(this.popup_pilih_produk_header_text)).toHaveText('Pilih Produk');
    // Get first product list data
    await this.page.waitForTimeout(3000);
    await this.page.fill(this.popup_cari_nama_produk_field, first_product)
    await this.page.click(this.popup_produk_arrow+">> nth=0");
    await this.page.waitForTimeout(3000);
    await this.page.click(this.popup_produk_checkbox+">> nth=0");
    // Get second product list data
    await this.page.waitForTimeout(3000);
    await this.page.fill(this.popup_cari_nama_produk_field, second_product)
    await this.page.click(this.popup_produk_arrow+">> nth=0");
    await this.page.waitForTimeout(3000);
    await this.page.click(this.popup_produk_checkbox+">> nth=0");
    await this.page.click(this.popup_pilih_produk_btn);
    // Delete product and verify deleted from product list
    await this.page.click(this.product_list_delete_button+">> nth=0");
    await this.page.click(this.product_list_delete_button+">> nth=0");
    await expect(this.page.locator(this.tambah_produk_dalam_promosi_button)).toBeEnabled();
}

async click_stepper_one(){
    await this.page.click(this.isi_informasi_promosi_stepper);
}

async verifyEmptyStateNoProductFound() {
    await this.page.fill(this.cari_nama_produk_field, 'Invalid Product Name');
    await this.page.locator(this.cari_nama_produk_field).press('Enter');
    await expect(this.page.locator(this.no_product_found_info)).toBeVisible();
}

async addProductInPromotionAndclickSaveAsDraftButton(first_product_data, second_product_data) {
    // Add product and verify product list
    await this.addProductInPromotionAndVerifyProductlist(first_product_data, second_product_data);
    // Click continue button
    await this.page.click(this.keluar_dan_simpan_sebagai_draft_btn);
    await this.page.click(this.popup_draft_confirmation_lihat_daftar_promosi_button);
}

async verifyAddProductInPromotionAndclickContinueButton(first_product_data, second_product_data) {
    // Verify data and total product list after add product
    // Verify first product list data
    await this.page.waitForTimeout(3000);
    await this.page.fill(this.cari_nama_produk_field, first_product_data.product_name)
    await expect(this.page.locator(this.product_list_nama_produk_txt+">> nth=0")).toHaveText(first_product_data.product_name);
    await expect(this.page.locator(this.product_list_harga_produk_txt+">> nth=0")).toHaveText(first_product_data.product_price); 
    await expect(this.page.locator(this.product_list_jumlah_produk_txt+">> nth=0")).toHaveText(first_product_data.product_stock);
    await expect(this.page.locator(this.product_list_varian_txt+">> nth=0")).toHaveText(first_product_data.total_variant);
    // Verify second product list data
    await this.page.waitForTimeout(3000);
    await this.page.fill(this.cari_nama_produk_field, second_product_data.product_name)
    await expect(this.page.locator(this.product_list_nama_produk_txt+">> nth=0")).toHaveText(second_product_data.product_name);
    await expect(this.page.locator(this.product_list_harga_produk_txt+">> nth=0")).toHaveText(second_product_data.product_price);
    await expect(this.page.locator(this.product_list_jumlah_produk_txt+">> nth=0")).toHaveText(second_product_data.product_stock);
    await expect(this.page.locator(this.product_list_varian_txt+">> nth=0")).toHaveText(second_product_data.total_variant);
    // Click continue button
    await this.page.click(this.lanjutkan_btn);
}

async deleteAllProduct() {
    await this.page.waitForTimeout(3000);
    await this.page.locator(this.product_list_delete_button).first().waitFor();
    for (let x = 0; x < 2; x++)  {
        await this.page.click(this.product_list_delete_button);
    }
    // Verify all product already deleted
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.product_list_delete_button+">> nth=0")).not.toBeVisible();
}

// - Duplicated Cases - //
async changeDuplicatedPrefilledVoucherProductsValue(products1,products2) {
    // change duplicated product list
    await this.deleteAllProduct();
    await this.addProductforDuplicate(products1,products2)
}

async addProductforDuplicate(first_product_data,second_product_data){
    // Add product
    await expect(this.page.locator(this.tambah_produk_button)).toBeEnabled();
    await this.page.click(this.tambah_produk_button);
    // Assert header popup add product
    await expect(this.page.locator(this.popup_pilih_produk_header_text)).toHaveText('Pilih Produk');
    // Get first product list data
    await this.page.fill(this.cari_nama_produk_field, 'Product name 1')
    await this.page.click(this.popup_produk_arrow+">> nth=0");
    await this.page.waitForTimeout(3000);
    first_product_data.product_name = await this.page.textContent(this.popup_nama_produk_txt+">> nth=0");
    first_product_data.product_sku = await this.page.textContent(this.popup_sku_number_txt+">> nth=0");
    first_product_data.product_price = await this.page.textContent(this.popup_harga_produk_txt+">> nth=0");
    first_product_data.product_stock = await this.page.textContent(this.popup_jumlah_stok_txt+">> nth=0");
    first_product_data.total_variant = await this.page.textContent(this.popup_varian_txt+">> nth=0");
    await this.page.click(this.popup_produk_checkbox+">> nth=0");
    // Get second product list data
    await this.page.fill(this.cari_nama_produk_field, 'Product name 2')
    await this.page.click(this.popup_produk_arrow+">> nth=0");
    await this.page.waitForTimeout(3000);
    second_product_data.product_name = await this.page.textContent(this.popup_nama_produk_txt+">> nth=0");
    second_product_data.product_sku = await this.page.textContent(this.popup_sku_number_txt+">> nth=0");
    second_product_data.product_price = await this.page.textContent(this.popup_harga_produk_txt+">> nth=0");
    second_product_data.product_stock = await this.page.textContent(this.popup_jumlah_stok_txt+">> nth=0");
    second_product_data.total_variant = await this.page.textContent(this.popup_varian_txt+">> nth=0");
    await this.page.click(this.popup_produk_checkbox+">> nth=0");
    // Click add product button
    await this.page.click(this.pilih_produk_btn);
    // Verify data and total product list after add product
    // Verify first product list data
    await this.page.fill(this.cari_nama_produk_field, 'Product name 1')
    await this.page.locator(this.cari_nama_produk_field).press('Enter');
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.product_list_nama_produk_txt+">> nth=0")).toHaveValue(first_product_data.product_name);
    await expect(this.page.locator(this.product_list_sku_number_txt+">> nth=0")).toHaveValue(first_product_data.product_sku);
    await expect(this.page.locator(this.product_list_harga_produk_txt+">> nth=0")).toHaveValue(first_product_data.product_price);
    await expect(this.page.locator(this.product_list_jumlah_produk_txt+">> nth=0")).toHaveValue(first_product_data.product_stock);
    await expect(this.page.locator(this.product_list_varian_txt+">> nth=0")).toHaveValue(first_product_data.total_variant);
    // Verify second product list data
    await this.page.fill(this.cari_nama_produk_field, 'Product name 2')
    await this.page.locator(this.cari_nama_produk_field).press('Enter');
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.product_list_nama_produk_txt+">> nth=0")).toHaveValue(second_product_data.product_name);
    await expect(this.page.locator(this.product_list_sku_number_txt+">> nth=0")).toHaveValue(second_product_data.product_sku);
    await expect(this.page.locator(this.product_list_harga_produk_txt+">> nth=0")).toHaveValue(second_product_data.product_price);
    await expect(this.page.locator(this.product_list_jumlah_produk_txt+">> nth=0")).toHaveValue(second_product_data.product_stock);
    await expect(this.page.locator(this.product_list_varian_txt+">> nth=0")).toHaveValue(second_product_data.total_variant);
    // Click continue button
    await this.page.click(this.lanjutkan_btn);
}

async verifyDuplicatedPrefilledVoucherProducts(...products) {
    // verify detail produk dalam promosi page
    let productNumbers = await this.page.locator(this.product_nama_txt).count();
    await this.verifyDetailProdukDalamPromosiVoucherProductOrDiscount(productNumbers);
    // get product name in list
    let product_names = await this.getProductNameInList();
    // verify products
    await this.page.waitForTimeout(3000);
    for (let x = 0; x < products.length; x++)  {
        let index = product_names.indexOf(await products[x].promotion_name);
        let total_varian = await products[x].product_variant;
        await expect(this.page.locator(this.product_nama_txt).nth(index).textContent()).toContainText(await products[x].product_name);
        await expect(this.page.locator(this.product_sku_id_txt).nth(index).textContent()).toContainText(await products[x].product_sku);
        await expect(this.page.locator(this.product_harga_awal_txt).nth(index).textContent()).toContainText(await products[x].product_price);
        await expect(this.page.locator(this.product_stok_sku_txt).nth(index).textContent()).toContainText(await products[x].product_stock);
    }
}

async searchProductForVoucher(product) {
    // Assert header
    await expect(this.page.locator(this.header_tambahkan_produk_dalam_promosi_txt)).toHaveText('Buat Voucher Produk Baru');
    // Add product
    await expect(this.page.locator(this.tambah_produk_button)).toBeEnabled();
    await this.page.click(this.tambah_produk_button);
    // Search product
    await this.page.waitForSelector(this.popup_cari_nama_produk_field,{timeout:10000});
    await this.page.fill(this.popup_cari_nama_produk_field, product)
}

async validateProductVoucherFromPrimaryAccountShown(product) {
    // Search product
    await this.searchProductForVoucher(product);
    // Assert product shown on product list
    await expect(this.page.locator(`//div[@class='ml-2 w-[180px] lg:w-auto']//span[text()='${product}']`)).toBeVisible();
}

async validateProductVoucherFromNotPrimaryAccountWillNotShown(product) {
    // Search product
    await this.searchProductForVoucher(product);
    // Assert product not shown on product list
    await expect(this.page.locator(`//div[@class='ml-2 w-[180px] lg:w-auto']//span[text()='${product}']`)).not.toBeVisible();
    await expect(this.page.locator(this.no_product_found_info)).toBeVisible();
}

}

module.exports = {VoucherAddProductPage};
