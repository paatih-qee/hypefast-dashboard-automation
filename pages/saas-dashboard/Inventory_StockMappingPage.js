const { expect } = require("@playwright/test");
class InventoryStockMappingPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_LANDINGPAGE_URL'];
    // SAAS-7444
    // Page Title
    this.stock_mapping_pemetaan_stok_title = '[data-testid="stock-mapping__title__page"]';
    // Header
    this.stock_mapping_product_title = '[data-testid="stock-mapping-product__title__header"]'; // PRODUK
    this.stock_mapping_product_image = '[data-testid="stock-mapping-product__image__header"]';
    this.stock_mapping_product_text = '[data-testid="stock-mapping-product__text__header"]'; // example: T-shirt Completionist
    this.stock_mapping_kode_sku_text = '[data-testid="stock-mapping-sku__text__header"]'; // KODE SKU
    this.stock_mapping_kode_sku_value = '[data-testid="stock-mapping-sku__value__header"]'; // example: SHIRT-30-MAX
    this.stock_mapping_stok_master_text = '[data-testid="stock-mapping-master-stock__text__header"]'; // Stok Master:
    this.stock_mapping_stok_master_value = '[data-testid="stock-mapping-master-stock__value__header"]'; // example: 100
    // Above Table
    this.stock_mapping_ubah_pemetaan_text = '[data-testid="stock-mapping-change-mapping__text__table"]'; // Ubah pemetaan stok
    this.stock_mapping_buat_semua_text = '[data-testid="stock-mapping-make-all__text__table"]'; // Buat Semua Stok
    // Table
    // Nama Marketplace
    this.stock_mapping_nama_marketplace_title = '[data-testid="stock-mapping-marketplace_name__title__table"]'; // Nama Marketplace
    this.stock_mapping_nama_marketplace_icon = '[data-testid="stock-mapping-marketplace_name__icon__table"]'; //
    this.stock_mapping_nama_marketplace_value = '[data-testid="stock-mapping-marketplace_name__value__table"]'; // example: Toko Offline
    // Variasi
    this.stock_mapping_variasi_title = '[data-testid="stock-mapping-variation__title__table"]'; // Variasi
    this.stock_mapping_variasi_value = '[data-testid="stock-mapping-variation__value__table"]';
    // Stok Saat Ini
    this.stock_mapping_stok_saat_ini_title = '[data-testid="stock-mapping-current-stock__title__table"]'; // Stok Saat Ini
    this.stock_mapping_stok_saat_ini_value = '[data-testid="stock-mapping-current-stock__value__table"]';
    // Ubah Stok
    this.stock_mapping_ubah_stok_title = '[data-testid="stock-mapping-change-stock__title__table"]'; // Ubah Stok
    this.stock_mapping_ubah_stok_field = '[data-testid="stock-mapping-change-stock__field__table"]'; // rounded rectangle shape
    this.stock_mapping_ubah_stok_value = '[data-testid="stock-mapping-change-stock__value__table"]'; // example: 100
    // Buttons
    this.stock_mapping_close_button = '[data-testid="__close"]';
    this.stock_mapping_kembali_button = '//*[text()="Kembali"]';
    this.stock_mapping_simpan_button = '//*[text()="Simpan Perubahan"]';
}

async validatePemetaanStokPage() {
    // Validate stock mapping header
    await expect(this.page.locator(this.stock_mapping_pemetaan_stok_title)).toHaveText('Pemetaan Stok', {timeout:5000});
    await expect(this.page.locator(this.stock_mapping_product_title)).toHaveText('PRODUK');
    await expect(this.page.locator(this.stock_mapping_product_image)).toBeVisible();
    await expect(this.page.locator(this.stock_mapping_product_text)).toBeVisible();
    await expect(this.page.locator(this.stock_mapping_kode_sku_text)).toBeVisible();
    await expect(this.page.locator(this.stock_mapping_kode_sku_value)).toBeVisible();
    await expect(this.page.locator(this.stock_mapping_stok_master_text)).toHaveText('Stok Master:');
    await expect(this.page.locator(this.stock_mapping_stok_master_value)).toBeVisible();
    await expect(this.page.locator(this.stock_mapping_ubah_pemetaan_text)).toHaveText('Ubah pemetaan stok setiap tokomu dengan menambahkan stok baru.');
    await expect(this.page.locator(this.stock_mapping_buat_semua_text)).toHaveText('Buat Semua Stok Seperti Stok Master');

    // Validate stock mapping table
    // Validate marketplace column
    await expect(this.page.locator(this.stock_mapping_nama_marketplace_title)).toHaveText('Nama marketplace');

    let marketplace_icon = await this.page.locator(this.stock_mapping_nama_marketplace_icon, {timeout:5000}).count();
    for (let a = 0; a < marketplace_icon; a++) {
        await expect(this.page.locator(this.stock_mapping_nama_marketplace_icon).nth(a)).toBeVisible();
    }

    let shop_name = await this.page.locator(this.stock_mapping_nama_marketplace_value, {timeout:5000}).count();
    for (let a = 0; a < shop_name; a++) {
        await expect(this.page.locator(this.stock_mapping_nama_marketplace_value).nth(a)).toBeVisible();
    }

    // Validate variation column
    await expect(this.page.locator(this.stock_mapping_variasi_title)).toHaveText('Variasi');
    let variation_name = await this.page.locator(this.stock_mapping_variasi_value, {timeout:5000}).count();
    for (let a = 0; a < variation_name; a++) {
        await expect(this.page.locator(this.stock_mapping_variasi_value).nth(a)).toBeVisible();
    }

    // Validate current stock column
    await expect(this.page.locator(this.stock_mapping_stok_saat_ini_title)).toHaveText('Stok Saat Ini');
    let current_stock_value = await this.page.locator(this.stock_mapping_stok_saat_ini_value, {timeout:5000}).count();
    for (let a = 0; a < current_stock_value; a++) {
        await expect(this.page.locator(this.stock_mapping_stok_saat_ini_value).nth(a)).toBeVisible();
    }

    // Validate change stock column
    await expect(this.page.locator(this.stock_mapping_ubah_stok_title)).toHaveText('Ubah Stok');
    let change_stock_value = await this.page.locator(this.stock_mapping_ubah_stok_value, {timeout:5000}).count();
    for (let a = 0; a < change_stock_value; a++) {
        await expect(this.page.locator(this.stock_mapping_ubah_stok_value).nth(a)).toBeVisible();
    }
}

async validatePemetaanStokClosed() {
    await expect(this.page.locator(this.stock_mapping_pemetaan_stok_title)).not.toBeVisible();
}

async clickCloseButton() {
    await this.page.click(this.stock_mapping_close_button, {timeout:5000});
}

async clickKembaliButton() {
    await this.page.click(this.stock_mapping_kembali_button, {timeout:5000});
}

async validateOfflineChannelStockDisabled() {
    await expect(this.page.locator(this.stock_mapping_ubah_stok_field).nth(0)).toBeDisabled({timeout:5000});
}


}
module.exports = {InventoryStockMappingPage};