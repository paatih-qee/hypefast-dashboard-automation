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
    this.stock_mapping_make_all_button = '[data-testid="stock-mapping-make-all__text__table"]'
    this.stock_mapping_close_button = '[data-testid="stock-mapping__close"]';
    this.stock_mapping_kembali_button = '//*[text()="Kembali"]';
    this.stock_mapping_simpan_button = '//*[text()="Simpan Perubahan"]';
    // dynamic component
    this.stock_mapping_ubah_stok_dynamic = '[data-testid="stock-mapping-change-stock__'
    this.stock_mapping_variasi_dynamic = '[data-testid="stock-mapping-variation__'
    this.stock_mapping_current_stock_dynamic = '[data-testid="stock-mapping-current-stock__'
    // offline stock mapping 
    this.stock_mapping_offline = '[data-testid="stock-mapping-change-stock__offline__Toko Akun__field__table"]';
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
    await expect(this.page.locator(this.stock_mapping_nama_marketplace_title)).toHaveText('Nama Toko');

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
async clickSimpanButton(){
    await this.page.click(this.stock_mapping_simpan_button, {timeout: 3000});
}

async clickBuatSemuaStokSepertiStokMaster(){
    await this.page.click(this.stock_mapping_make_all_button, {timeout: 3000});
}

async validateOfflineChannelStockDisabled() {
    await expect(this.page.locator(this.stock_mapping_offline).nth(0)).toBeDisabled({timeout:5000});
}

async getMarketplaceStok(marketplace, shop){
    let marketplace_stock = [];
    switch(marketplace){
        case('tiktok'):
            const current_stock_value_tiktok = this.stock_mapping_current_stock_dynamic + marketplace + '__' + shop + '__value__table"]';
            await this.page.locator(current_stock_value_tiktok).first().waitFor();
            let stock_numbers_tiktok = await this.page.locator(current_stock_value_tiktok).count();
            for (let a = 0; a < stock_numbers_tiktok; a++)  {
                marketplace_stock.push(await this.page.locator(current_stock_value_tiktok).nth(a).textContent());
            }
            return marketplace_stock;
        case('shopee'):
            const current_stock_value_shopee = this.stock_mapping_current_stock_dynamic + marketplace + '__' + shop + '__value__table"]';
            await this.page.locator(current_stock_value_shopee).first().waitFor();
            let stock_number_shopee = await this.page.locator(current_stock_value_shopee).count();
            for (let a = 0; a < stock_number_shopee; a++)  {
                marketplace_stock.push(await this.page.locator(current_stock_value_shopee).nth(a).textContent());
            }
            return marketplace_stock;
        case('tokopedia'):
            const current_stock_value_tokopedia = this.stock_mapping_current_stock_dynamic + marketplace + '__' + shop + '__value__table"]';
            await this.page.locator(current_stock_value_tokopedia).first().waitFor();
            let stock_number_tokopedia = await this.page.locator(current_stock_value_tokopedia).count();
            for (let a = 0; a < stock_number_tokopedia; a++)  {
                marketplace_stock.push(await this.page.locator(current_stock_value_tokopedia).nth(a).textContent());
            }
            return marketplace_stock;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }
}

async doStockMappingDecrease(marketplace, shop){
    switch(marketplace){
        case('tiktok'):
            const ubah_stock_field_tiktok = this.stock_mapping_ubah_stok_dynamic + marketplace + '__' + shop + '__field__table"]';
            const current_stock_value_tiktok = this.stock_mapping_current_stock_dynamic + marketplace + '__' + shop + '__value__table"]';
            let tiktokStock = await this.getMarketplaceStok(marketplace, shop);
            let stock_number_tiktok = await this.page.locator(ubah_stock_field_tiktok).count();
            for (let i=0; i<stock_number_tiktok; i++){
                await expect(this.page.locator(ubah_stock_field_tiktok).nth(i)).toBeVisible();
                await expect(this.page.locator(current_stock_value_tiktok).nth(i)).toBeVisible();
                await this.page.locator(ubah_stock_field_tiktok).nth(i).fill('' + (parseInt(tiktokStock[i]) -2), {timeout: 2000});
            }
            break;
        case('tokopedia'):
            const ubah_stock_field_tokopedia = this.stock_mapping_ubah_stok_dynamic + marketplace + '__' + shop + '__field__table"]';
            const current_stock_value_tokopedia = this.stock_mapping_current_stock_dynamic + marketplace + '__' + shop + '__value__table"]';
            let tokopedia_stok = await this.getMarketplaceStok(marketplace, shop);
            let stock_number_tokopedia = await this.page.locator(ubah_stock_field_tokopedia).count();
            for (let i=0; i<stock_number_tokopedia; i++){
                await expect(this.page.locator(ubah_stock_field_tokopedia).nth(i)).toBeVisible();
                await expect(this.page.locator(current_stock_value_tokopedia).nth(i)).toBeVisible();
                await this.page.locator(ubah_stock_field_tokopedia).nth(i).fill('' + (parseInt(tokopedia_stok[i]) -2), {timeout: 2000});
            }
            break;
        case('shopee'):
            const ubah_stock_field_shopee = this.stock_mapping_ubah_stok_dynamic + marketplace + '__' + shop + '__field__table"]';
            const current_stock_value_shopee = this.stock_mapping_current_stock_dynamic + marketplace + '__' + shop + '__value__table"]';
            let shopee_stok = await this.getMarketplaceStok(marketplace, shop);
            let stock_number_shopee = await this.page.locator(ubah_stock_field_shopee).count();
            for (let i=0; i<stock_number_shopee; i++){
                await expect(this.page.locator(ubah_stock_field_shopee).nth(i)).toBeVisible();
                await expect(this.page.locator(current_stock_value_shopee).nth(i)).toBeVisible();
                await this.page.locator(ubah_stock_field_shopee).nth(i).fill('' + (parseInt(shopee_stok[i]) -2), {timeout: 2000});
            }
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }
}

async doStockMappingSameLikeStockMaster(){
    await expect(this.page.locator(this.stock_mapping_make_all_button)).toBeVisible();
    await this.clickBuatSemuaStokSepertiStokMaster();
    await this.clickSimpanButton();
    await this.page.waitForTimeout(2000);
}

}
module.exports = {InventoryStockMappingPage};