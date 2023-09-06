const { expect } = require("@playwright/test");
class Inventory_StockMappingPage {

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
}

}
module.exports = {Inventory_StockMappingPage};