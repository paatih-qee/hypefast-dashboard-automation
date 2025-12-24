const { expect } = require("@playwright/test");
const { ManagementInventoryStockInPage } = require("./ManagementInventory_StockInPage");
class InventoryStockPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
    // Breadcrumb
    this.stock_breadcrumb_produk_stok = '//*[@data-testid="breadcrumbs" and text()="Produk & Stok"]';
    this.stock_breadcrumb_stok_inventori = '//*[@data-testid="breadcrumbs" and text()="Stok Inventori"]';
    // Page Title
    this.stock_title_page = '[data-testid="stock__text__title"]';
    // Header
    this.stock_total_produk_title = '[data-testid="stock-total-product__text__title"]';
    this.stock_total_produk_value = '[data-testid="stock-total-product__text__value"]';
    this.stock_total_stok_title = '[data-testid="stock-total-stock__text__title"]';
    this.stock_total_stok_value = '[data-testid="stock-total-stock__text__value"]';
    this.stock_produk_habis_title = '[data-testid="stock-empty-product__text__title"]';
    this.stock_produk_habis_value = '[data-testid="stock-empty-product__text__value"]';
    this.stock_produk_mau_habis_title = '[data-testid="stock-near-empty-product__text__title"]';
    this.stock_produk_mau_habis_value = '[data-testid="stock-near-empty-product__text__value"]';
    // Lihat Pergerakan Stok
    this.stock_lihat_pergerakan_stok_title = '[data-testid="stock-see-stock-movement__text__title"]';
    this.stock_lihat_pergerakan_stok_icon = '[data-testid="stock-see-stock-movement__image__icon"]';
    this.stock_lihat_pergerakan_stok_icon_disabled = '[data-testid="stock-see-stock-movement__image__icon-disabled"]';
    this.stock_pemetaan_stok_button = '[data-testid="stock-stock-mapping__text__button"]';
    this.stock_tambah_stok_baru_button = '[data-testid="stock-add-new-stock__text__button"]';
    this.stock_kurangi_stok_button = '[data-testid="stock-reduce-stock__text__button"]';
    // Stock Management List is Empty
    this.stock_belum_ada_data_stock_icon = '[data-testid="stock-no-data__image__icon"]';
    this.stock_belum_ada_data_stock_title = '[data-testid="stock-no-data__text__title"]';
    this.stock_tambah_master_title = '[data-testid="stock-add-master__text__title"]';
    this.stock_tambah_produk_button = '[data-testid="stock-add-product__button__add"]';
    // Loading State
    this.stock_sedang_memuat_data_title = '[data-testid="stock-loading-data__text__title"]';
    // Filter
    this.stock_filter_button = '[data-testid="stock__button__filter-button"]';
    this.stock_filter_text = '[data-testid="product-list__text__filter-text"]';
    this.stock_sinkronisasi_button = '[data-testid="stock__button__sync-button"]';
    this.stock_produk_ditemukan_title = '[data-testid="stock__text__found-text"]';
    this.stock_produk_ditemukan_value = '[data-testid="stock__text__found-value"]';
    this.stock_cari_produk_icon = '[data-testid="stock__icon__keyword-search"]';
    this.stock_cari_produk_title = '[data-testid="stock__field__keyword-search"]';
    this.stock_cari_reset_icon = '[data-testid="stock__icon__reset-search"]';
    // Filter Pop Up
    this.stock_filter_popup_title = '[data-testid="stock__text__popup-filter-title"]';
    this.stock_filter_popup_close = '[data-testid="stock__close"]';
    this.stock_filter_popup_dropdown = '[data-testid="stock__field__popup-filter-online-shop"]';
    this.stock_filter_popup_dropdown_shopee = '[data-testid="stock__text__popup-filter-online-shop-shopee"]';
    this.stock_filter_popup_dropdown_tokopedia = '[data-testid="stock__text__popup-filter-online-shop-tokopedia"]';
    this.stock_filter_popup_dropdown_tiktok = '[data-testid="stock__text__popup-filter-online-shop-tiktok"]';
    this.stock_filter_shop = '//input[@type]/following-sibling::*/*';
    this.stock_filter_popup_reset = '[data-testid="stock__button__popup-filter-reset"]';
    this.stock_filter_popup_cancel = '[data-testid="stock__button__popup-filter-cancel"]';
    this.stock_filter_popup_apply = '[data-testid="stock__button__popup-filter-apply"]';
    // Nama Produk column
    this.stock_nama_produk_title = '[data-testid="stock-product-name__text__title"]';
    this.stock_nama_produk_sort_icon = '[data-testid="stock-product-name-sort__image__icon"]';
    this.stock_nama_produk_content_icon = '[data-testid="stock--product-name-content__image__icon"]';
    this.stock_nama_produk_content_title = '[data-testid="stock--product-name-content__text__title"]';
    this.stock_nama_produk_content_sku = '[data-testid="stock--product-name-content__text__sku"]';
    // Variasi column
    this.stock_variasi_title = '[data-testid="stock-variation__text__title"]';
    this.stock_variasi_sort = '[data-testid="stock-variation-sort__image__icon"]';
    this.stock_variasi_content_title = '[data-testid="stock-variation--content__text__title"]';
    this.stock_variasi_content_sku = '[data-testid="stock-variation--content__text__sku"]';
    this.stock_lihat_variasi_title = '[data-testid="stock-see-variation__text__title"]';
    this.stock_lihat_variasi_icon = '[data-testid="stock-see-variation__image__icon"]';
    // Penjualan Sebulan Terakhir column
    this.stock_penjualan_sebulan_terakhir_title = '[data-testid="stock-last-month-selling__text__title"]';
    this.stock_penjualan_sebulan_terakhir_sort_icon = '[data-testid="stock-last-month-selling-sort__image__icon"]';
    this.stock_penjualan_sebulan_terakhir_value = '[data-testid="stock-last-month-selling__text__value"]';
    this.stock_terakhir_terjual_title = '[data-testid="stock-last-selling__text__title"]';
    this.stock_terakhir_terjual_value = '[data-testid="stock-last-selling__text__value"]';
    // Stok Master
    this.stock_stok_master_title = '[data-testid="stock-master-stock__text__title"]';
    this.stock_stok_master_sort_icon = '[data-testid="stock-master-stock-sort__image__icon"]';
    this.stock_stok_master_value = '[data-testid="stock--master-stock__text__value"]';
    this.stock_product_value = '[data-testid="stock--stock__text__value"]';
    // Stok Marketplace
    this.stock_stok_marketplace_title = '[data-testid="stock-marketplace-stock__text__title"]';
    this.stock_marketplace_icon = '[data-testid="stock-marketplace-icon__image__icon"]';
    this.stock_shop_name_title = '[data-testid="stock-marketplace-name__text__title"]';
    this.stock_shop_stock_title = '[data-testid="stock-marketplace-stock__text__title"]';
    this.stock_lihat_lainnya_title = '[data-testid="stock-see-other__text__title"]';
    this.stock_lihat_lainnya_icon = '[data-testid="stock-see-other__image__icon"]';
    this.stock_shop_offline_icon = '[data-testid="stock-marketplace-offline__icon"]:visible';
    this.stock_shop_offline_title = '[data-testid="stock-marketplace-offline__title"]:visible';
    this.stock_shop_offline_stock = '[data-testid="stock-marketplace-offline__stock"]:visible';
    this.stock_shop_tokopedia_icon = '[data-testid="stock-marketplace-tokopedia__icon"]:visible';
    this.stock_shop_tokopedia_title = '[data-testid="stock-marketplace-tokopedia__title"]:visible';
    this.stock_shop_tokopedia_stock = '[data-testid="stock-marketplace-tokopedia__stock"]:visible';
    this.stock_shop_shopee_icon = '[data-testid="stock-marketplace-shopee__icon"]:visible';
    this.stock_shop_shopee_title = '[data-testid="stock-marketplace-shopee__title"]:visible';
    this.stock_shop_shopee_stock = '[data-testid="stock-marketplace-shopee__stock"]:visible';
    this.stock_shop_tiktok_icon = '[data-testid="stock-marketplace-tiktok__icon"]:visible';
    this.stock_shop_tiktok_title = '[data-testid="stock-marketplace-tiktok__title"]:visible';
    this.stock_shop_tiktok_stock = '[data-testid="stock-marketplace-tiktok__stock"]:visible';
    this.stock_shop_melaka_market_icon = '[data-testid="stock-marketplace-melaka_market__icon"]:visible';
    this.stock_shop_melaka_market_title = '[data-testid="stock-marketplace-melaka_market__title"]:visible';
    this.stock_shop_melaka_market_stock = '[data-testid="stock-marketplace-melaka_market__stock"]:visible';
    // Set column
    this.stock_atur_title = '[data-testid="stock-set__text__title"]';
    this.stock_pilih_button = '[data-testid="stock-choose__text__button"]';
    // No Search Result
    this.stock_no_result_icon = '[data-testid="stock-search-no-result__image__icon"]';
    this.stock_no_result_title = '[data-testid="stock-search-no-result__text__title"]'; // Maaf, tidak ada hasil
    this.stock_no_result_text = '[data-testid="stock-search-no-result__text__text"]'; // Ubah pencarian
    // Pagination
    this.stock_menampilkan_pagination_title = '[data-testid="stock-pagination-show__text__title"]';
    this.stock_dropdown_pagination_value = '[data-testid="stock-pagination__dropdown__data-per-page-filter"]';
    this.stock_per_halaman_pagination_title = '[data-testid="stock-pagination-per-page__text__title"]';
    this.stock_range_pagination_value = '//*[@data-testid="stock-pagination__arrow__previous"]/parent::*/preceding-sibling::*'; // example 1 - 50
    this.stock_left_arrow_pagination_icon = '[data-testid="stock-pagination__arrow__previous"]';
    this.stock_current_pagination_index = '[data-testid="stock-pagination__index"]';
    this.stock_right_arrow_pagination_icon = '[data-testid="stock-pagination__arrow__next"]';
    this.stock_last_page = '//*[@data-testid="stock-pagination__arrow__previous"]/following::*[@data-testid="stock-pagination__index"][last()]';
    // Pop up blanket on mobile web
    this.stock_popup_blanket_icon = '[data-testid="popup__blanket__icon"]';
    this.stock_popup_blanket_title = '[data-testid="popup__blanket__title"]'; // Rasakan Pengalaman Terbaik
    this.stock_popup_blanket_text = '[data-testid="popup__blanket__text"]'; // Untuk mengakses fitur ini
    this.stock_popup_blanket_button = '[data-testid="popup__blanket__button"]'; // Kembali ke Beranda
    // Snackbar stock synchronization
    this.stock_sinkronisasi_sukses = '[data-testid="stock__snackbar__success-notification"]';
    this.stock_sinkronisasi_gagal = '[data-testid="stock__snackbar__failed-notification"]';
    // Banner problematic stock
    this.stock_problematic_banner_icon = '[data-testid="stock-problematic__banner__text__icon"]';
    this.stock_problematic_banner_title = '[data-testid="stock-problematic__banner__text__title"]'; // Peringatan! Masalah Stok
    this.stock_problematic_banner_text = '[data-testid="stock-problematic__banner__text__content"]'; // Terdapat produk mengalami masalah
    this.stock_problematic_banner_button = '[data-testid="stock-problematic__banner__button"]'; // Lihat Stok Produk Bermasalah
    // Filter problematic stock
    this.stock_problematic_filter_label = '[data-testid="stock-problematic__filter__label"]'; // Lihat Stok Produk Bermasalah
    this.stock_problematic_filter_label_button = '[data-testid="stock-problematic__filter__label"]>button'; // Lihat Stok Produk Bermasalah
    //stock movement 
    this.nomor_order_field = '[data-testid="inventory-stock-in__text-field__no-order-value"]';
    this.dari_field = '[data-testid="inventory-stock-in__text-field__source-value"]';
    this.kepada_field = '[data-testid="inventory-stock-in__text-field__destination-value"]';
    this.stock_in_field = '[data-testid="inventory-stock-in-product-list__field__total-stock-in"]';
    this.catatan_field = '[data-testid="inventory-stock-in__field__saving-notes"]';
}

 async validateStockBreadcrumb() {
     await expect(this.page.locator(this.stock_breadcrumb_produk_stok)).toBeVisible();
     await expect(this.page.locator(this.stock_breadcrumb_stok_inventori)).toBeVisible();
}

async validateProductTotal(...quantity) {
    await expect(this.page.locator(this.stock_total_produk_title)).toBeVisible();
    if (quantity[0] === '0') {
        await expect(this.page.locator(this.stock_total_produk_value)).toHaveText('0');
    } else {
        let product_total = await this.page.textContent(this.stock_total_produk_value, {timeout: 5000});
        product_total = product_total.replaceAll('.','');
        await expect(product_total).toEqual((quantity[0].total_products).toString());
    }
}

async validateStockTotal(...quantity) {
    await expect(this.page.locator(this.stock_total_stok_title)).toBeVisible();
    if (quantity[0] === '0') {
        await expect(this.page.locator(this.stock_total_stok_value)).toHaveText('0');
    } else {
        let stock_total = await this.page.textContent(this.stock_total_stok_value, {timeout: 5000});
        stock_total = stock_total.replaceAll('.','');
        await expect(stock_total).toEqual((quantity[0].total_stock).toString());
    }
}

async validateEmptyProduct(...quantity) {
    await expect(this.page.locator(this.stock_produk_habis_title)).toBeVisible();
    if (quantity[0] === '0') {
        await expect(this.page.locator(this.stock_produk_habis_value)).toHaveText('0');
    } else {
        let empty_product = await this.page.textContent(this.stock_produk_habis_value, {timeout: 5000});
        empty_product = empty_product.replaceAll('.','');
        await expect(empty_product).toEqual((quantity[0].out_of_stock).toString());
    }
}

async validateNearEmptyProduct(...quantity) {
    await expect(this.page.locator(this.stock_produk_mau_habis_title)).toBeVisible();
    if (quantity[0] === '0') {
        await expect(this.page.locator(this.stock_produk_mau_habis_value)).toHaveText('0');
    } else {
        let near_empty_product = await this.page.textContent(this.stock_produk_mau_habis_value, {timeout: 5000});
        near_empty_product = near_empty_product.replaceAll('.','');
        await expect(near_empty_product).toEqual((quantity[0].low_stock).toString());
    }
}

async validateLihatPergerakanStok(state) {
    if (state.toLowerCase() === 'enabled') {
        await expect(this.page.locator(this.stock_lihat_pergerakan_stok_title)).toBeEnabled();
        await expect(this.page.locator(this.stock_lihat_pergerakan_stok_icon)).toBeEnabled();
    } else {
        await expect(this.page.locator(this.stock_lihat_pergerakan_stok_title)).toBeDisabled();
        await expect(this.page.locator(this.stock_lihat_pergerakan_stok_icon_disabled)).toBeDisabled();
    }
}

async clickLihatPergerakanStok() {
    await this.page.click(this.stock_lihat_pergerakan_stok_title, {timeout:15000});
}

async validateHeaderStockList(response) {
    await this.validateProductTotal(response);
    await this.validateStockTotal(response);
    await this.validateEmptyProduct(response);
    await this.validateNearEmptyProduct(response);
}

async validateEmptyStockList() {
    await expect(this.page.locator(this.stock_belum_ada_data_stock_icon)).toBeVisible();
    await expect(this.page.locator(this.stock_belum_ada_data_stock_title)).toHaveText('Belum ada data stok produk');
    await expect(this.page.locator(this.stock_tambah_master_title)).toHaveText('Tambah master produk kamu dan upload produkmu di berbagai marketplace');
    await expect(this.page.locator(this.stock_tambah_produk_button)).toBeEnabled();
}

async searchExactProductName(product_name) {
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.stock_cari_produk_title, product_name.name || product_name, {timeout:10000})
    await this.page.keyboard.press('Enter');
}

async searchWithProductName(product){
    await this.page.fill(this.stock_cari_produk_title, product.product_name, {timeout:20000});
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(2000);
}

async searchSimilarProductName(product_name) {
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.stock_cari_produk_title, product_name.name || product_name, {timeout:5000})
    await this.page.keyboard.press('Enter');
}

async searchExactSkuName(sku_name) {
    await this.page.waitForTimeout(1000);
    await this.page.fill(this.stock_cari_produk_title, sku_name.sku || sku_name, {timeout:5000})
    await this.page.keyboard.press('Enter');
}

async searchProduct(ProductData) {
    await this.page.waitForTimeout(500);
    await this.page.fill(this.stock_cari_produk_title, ProductData.product_name1, {timeout:10000})
    await this.page.waitForTimeout(2000);
}

async getStockBeforeOrder(ProductData){
    console.log('---------------- getStockBeforeOrder -----------------');
    const productStock = await this.page.locator(this.stock_product_value).nth(0).textContent();
    console.log(`Product Stock Before Order: ${productStock}`);
    ProductData.product_stock_before_order = productStock;
}

async validateStockAfterOrder(ProductData){
    console.log('---------------- validateStockAfterOrder -----------------');
    const currentProductStock = await this.page.locator(this.stock_product_value).nth(0).textContent();
    console.log(`Product Stock After Order: ${currentProductStock}`);

    const stock_calculation = parseInt(ProductData.product_stock_before_order) - parseInt(ProductData.quantity1)
    console.log(`Stock Calculation: ${stock_calculation}`);

    expect(currentProductStock).toEqual(stock_calculation.toString());
    console.log('Stock after order validated successfully');
}

async validateStockAfterOrderCancelled(ProductData){
    console.log('---------------- validateStockAfterOrderCancelled -----------------');
    const currentProductStock = await this.page.locator(this.stock_product_value).nth(0).textContent();
    console.log(`Product Stock After Order Cancelled: ${currentProductStock}`);

    expect(currentProductStock).toEqual(ProductData.product_stock_before_order);
    console.log('Stock after order cancelled validated successfully');
}

async validateProductName(product_name) {
    await expect(this.page.locator(this.stock_nama_produk_content_icon).nth(0)).toBeVisible();
    await expect(this.page.locator(this.stock_nama_produk_content_title).nth(0)).toHaveText(product_name.name);
    await expect(this.page.locator(this.stock_nama_produk_content_sku).nth(0)).toContainText(product_name.sku);
}

async validateVariation(variation) {
    let expand_variation = await this.page.locator(this.stock_lihat_variasi_title).isVisible();
    if (expand_variation) {
        await expect(this.page.locator(this.stock_lihat_variasi_icon).nth(0)).toBeVisible();
        await this.page.click(this.stock_lihat_variasi_title);
    }

    await expect(this.page.locator(this.stock_nama_produk_content_icon).nth(0)).toBeVisible();
    await expect(this.page.locator(this.stock_variasi_content_title).nth(0)).toHaveText(variation.name);
    await expect(this.page.locator(this.stock_variasi_content_sku).nth(0)).toContainText(variation.sku);
}

async validateOtherStokMarketplace() {
    let expand_marketplace = await this.page.locator(this.stock_lihat_lainnya_title).isVisible();
    if (expand_marketplace) {
        await expect(this.page.locator(this.stock_lihat_lainnya_icon).nth(0)).toBeVisible();
        await this.page.click(this.stock_lihat_lainnya_title);
    }
    await expect(this.page.locator(this.stock_lihat_lainnya_title).nth(0)).toBeVisible();
}

async validateLastMonthSold(last_month_sold) {
    await expect(this.page.locator(this.stock_penjualan_sebulan_terakhir_value).nth(0)).toHaveText(last_month_sold.last_month);
    await expect(this.page.locator(this.stock_terakhir_terjual_title).nth(0)).toBeVisible();
    await expect(this.page.locator(this.stock_terakhir_terjual_value).nth(0)).toHaveText(last_month_sold.last_sold);
}

async validateMasterStock(master_stock) {
    await expect(this.page.locator(this.stock_stok_master_value).nth(0)).toHaveText(master_stock.stock);
}

async getShopNameList() {
    let shop_names = [];
    await this.page.locator(this.stock_shop_name_title).first().waitFor();
    let shop_numbers = await this.page.locator(this.stock_shop_name_title).count();
    for (let a = 0; a < shop_numbers; a++)  {
        shop_names.push(await this.page.locator(this.stock_shop_name_title).nth(a).textContent());
    }
    return shop_names
}

async getShopStockList() {
    let shop_stocks = [];
    await this.page.locator(this.stock_shop_stock_title).first().waitFor();
    let stock_numbers = await this.page.locator(this.stock_shop_stock_title).count();
    for (let a = 0; a < stock_numbers; a++)  {
        shop_stocks.push(await this.page.locator(this.stock_shop_stock_title).nth(a).textContent());
    }
    return shop_stocks
}

async getShopStockMasterList() {
    let shop_stocks_master = [];
    await this.page.locator(this.stock_stok_master_value).first().waitFor();
    let stock_numbers = await this.page.locator(this.stock_stok_master_value).count();
    for (let a = 0; a < stock_numbers; a++)  {
        shop_stocks_master.push(await this.page.locator(this.stock_stok_master_value).nth(a).textContent());
    }
    return shop_stocks_master;
}

async validateShopNameAndStock() {
    let shop_names = await this.getShopNameList();
    let shop_stocks = await this.getShopStockList();
    for (let a = 0; a < shop_names.length; a++)  {
        await expect(this.page.locator(this.stock_shop_name_title).nth(a)).toHaveText(await shop_names[a]);
        await expect(this.page.locator(this.stock_shop_stock_title).nth(a)).toHaveText(await shop_stocks[a]);
    }
}

async validateStokMarketplaceOffline(...offlines) {
    for (let offline of offlines) {
        await this.page.waitForTimeout(1000);

        // Validate offline icon
        let offline_icon_count = await this.page.locator(this.stock_shop_offline_icon, {timeout:5000}).count();
        for (let a = 0; a < offline_icon_count; a++) {
            await expect(this.page.locator(this.stock_shop_offline_icon).nth(a)).toBeVisible({timeout:5000});
        }

        // Validate offline name
        let offline_title_count = await this.page.locator(this.stock_shop_offline_title, {timeout:5000}).count();
        for (let a = 0; a < offline_title_count; a++) {
            await expect(this.page.locator(this.stock_shop_offline_title).nth(a)).toHaveText(offlines[a], {timeout:5000});
        }

        // Validate offline stock
        let offline_stock_count = await this.page.locator(this.stock_shop_offline_stock, {timeout:5000}).count();
        for (let a = 0; a < offline_stock_count; a++) {
            await expect(this.page.locator(this.stock_shop_offline_stock).nth(a)).toBeVisible({timeout:5000});
        }
    }
}

async validateStokMarketplaceTokopedia(...tokopedias) {
    for (let tokopedia of tokopedias) {
        await this.page.waitForTimeout(1000);

        // Validate tokopedia icon
        let tokopedia_icon_count = await this.page.locator(this.stock_shop_tokopedia_icon, {timeout:5000}).count();
        for (let a = 0; a < tokopedia_icon_count; a++) {
            await expect(this.page.locator(this.stock_shop_tokopedia_icon).nth(a)).toBeVisible({timeout:5000});
        }

        // Validate tokopedia name
        let tokopedia_title_count = await this.page.locator(this.stock_shop_tokopedia_title, {timeout:5000}).count();
        for (let a = 0; a < tokopedia_title_count; a++) {
            await expect(this.page.locator(this.stock_shop_tokopedia_title).nth(a)).toHaveText(tokopedias[a], {timeout:5000});
        }

        // Validate tokopedia stock
        let tokopedia_stock_count = await this.page.locator(this.stock_shop_tokopedia_stock, {timeout:5000}).count();
        for (let a = 0; a < tokopedia_stock_count; a++) {
            await expect(this.page.locator(this.stock_shop_tokopedia_stock).nth(a)).toBeVisible({timeout:5000});
        }
    }
}

async validateStokMarketplaceShopee(...shopees) {
    for (let shopee of shopees) {
        await this.page.waitForTimeout(1000);

        // Validate shopee icon
        let shopee_icon_count = await this.page.locator(this.stock_shop_shopee_icon, {timeout:5000}).count();
        for (let a = 0; a < shopee_icon_count; a++) {
            await expect(this.page.locator(this.stock_shop_shopee_icon).nth(a)).toBeVisible({timeout:5000});
        }

        // Validate shopee name
        let shopee_title_count = await this.page.locator(this.stock_shop_shopee_title, {timeout:5000}).count();
        for (let a = 0; a < shopee_title_count; a++) {
            await expect(this.page.locator(this.stock_shop_shopee_title).nth(a)).toHaveText(shopees[a], {timeout:5000});
        }

        // Validate shopee stock
        let shopee_stock_count = await this.page.locator(this.stock_shop_shopee_stock, {timeout:5000}).count();
        for (let a = 0; a < shopee_stock_count; a++) {
            await expect(this.page.locator(this.stock_shop_shopee_stock).nth(a)).toBeVisible({timeout:5000});
        }
    }
}

async validateStokMarketplaceTiktok(...tiktoks) {
    for (let tiktok of tiktoks) {
        await this.page.waitForTimeout(1000);

        // Validate tiktok icon
        let tiktok_icon_count = await this.page.locator(this.stock_shop_tiktok_icon, {timeout:5000}).count();
        for (let a = 0; a < tiktok_icon_count; a++) {
            await expect(this.page.locator(this.stock_shop_tiktok_icon).nth(a)).toBeVisible({timeout:5000});
        }

        // Validate tiktok name
        let tiktok_title_count = await this.page.locator(this.stock_shop_tiktok_title, {timeout:5000}).count();
        for (let a = 0; a < tiktok_title_count; a++) {
            await expect(this.page.locator(this.stock_shop_tiktok_title).nth(a)).toHaveText(tiktoks[a], {timeout:5000});
        }

        // Validate tiktok stock
        let tiktok_stock_count = await this.page.locator(this.stock_shop_tiktok_stock, {timeout:5000}).count();
        for (let a = 0; a < tiktok_stock_count; a++) {
            await expect(this.page.locator(this.stock_shop_tiktok_stock).nth(a)).toBeVisible({timeout:5000});
        }
    }
}

async validateStokMarketplaceMelakaMarket(...melaka_markets) {
    for (let melaka_market of melaka_markets) {
        await this.page.waitForTimeout(1000);

        // Validate melaka market icon
        let melaka_market_icon_count = await this.page.locator(this.stock_shop_melaka_market_icon, {timeout:5000}).count();
        for (let a = 0; a < melaka_market_icon_count; a++) {
            await expect(this.page.locator(this.stock_shop_melaka_market_icon).nth(a)).toBeVisible({timeout:5000});
        }

        // Validate melaka market name
        let melaka_market_title_count = await this.page.locator(this.stock_shop_melaka_market_title, {timeout:5000}).count();
        for (let a = 0; a < melaka_market_title_count; a++) {
            await expect(this.page.locator(this.stock_shop_melaka_market_title).nth(a)).toHaveText(melaka_markets[a], {timeout:5000});
        }

        // Validate melaka market stock
        let melaka_market_stock_count = await this.page.locator(this.stock_shop_melaka_market_stock, {timeout:5000}).count();
        for (let a = 0; a < melaka_market_stock_count; a++) {
            await expect(this.page.locator(this.stock_shop_melaka_market_stock).nth(a)).toBeVisible({timeout:5000});
        }
    }
}

async validateDisplayProductPerPage(product, range) {
    await expect(this.page.locator(this.stock_dropdown_pagination_value)).toContainText(product, {timeout:5000});
    await expect(this.page.locator(this.stock_range_pagination_value)).toHaveText(range, {timeout:5000});
}

async changeDisplayProductPerPage(product) {
    await this.page.locator(this.stock_dropdown_pagination_value).selectOption(product, {timeout:5000});
}

async validateLeftArrowPageIsDisabled() {
    await expect(this.page.locator(this.stock_left_arrow_pagination_icon)).toBeDisabled();
}

async validateLeftArrowPageIsEnabled() {
    await expect(this.page.locator(this.stock_left_arrow_pagination_icon)).toBeEnabled();
}

async validateRightArrowPageIsDisabled() {
    await expect(this.page.locator(this.stock_right_arrow_pagination_icon)).toBeDisabled();
}

async validateRightArrowPageIsEnabled() {
    await expect(this.page.locator(this.stock_right_arrow_pagination_icon)).toBeEnabled();
}

async refreshPage() {
    await this.page.reload();
}

async selectCertainPage(page) {
    await this.page.locator(this.stock_current_pagination_index + ' span:has-text("'+page+'") >> visible = true').click({timeout:5000});
}

async selectLastPage() {
    await this.page.locator(this.stock_last_page).click({timeout:5000});
}

async selectFilterShop(...shop) {
    await this.page.click(this.stock_filter_button, {timeout:10000});
    await this.page.click(this.stock_filter_popup_dropdown, {timeout:5000});
    for (let a = 0; a < shop.length; a++) {
        await this.page.click(this.stock_filter_shop + '[text()="'+shop[a]+'"]', {timeout:5000});
    }
    await this.page.click(this.stock_filter_popup_apply, {timeout:5000});
}

async getStokMasterValue(){
    await expect(this.page.locator(this.stock_stok_master_value)).toBeVisible();
    let stokMaster = await this.page.textContent(this.stock_stok_master_value);
    return stokMaster;
}

async getStokTokoOfflineValue(){
    await expect(this.page.locator(this.stock_shop_offline_stock)).toBeVisible();
    let stokOffline = await this.page.textContent(this.stock_shop_offline_stock);
    return stokOffline;
}

async getStockTiktokList(){
    let tiktok_stocks = [];
    await this.page.locator(this.stock_shop_tiktok_stock).first().waitFor();
    let stock_numbers = await this.page.locator(this.stock_shop_tiktok_stock).count();
    for (let a = 0; a < stock_numbers; a++)  {
        tiktok_stocks.push(await this.page.locator(this.stock_shop_tiktok_stock).nth(a).textContent());
    }
    return tiktok_stocks;
}

async getStockTokopediaList(){
    let tokopedia_stocks = [];
    await this.page.locator(this.stock_shop_tokopedia_stock).first().waitFor();
    let stock_numbers = await this.page.locator(this.stock_shop_tokopedia_stock).count();
    for (let a = 0; a < stock_numbers; a++)  {
        tokopedia_stocks.push(await this.page.locator(this.stock_shop_tokopedia_stock).nth(a).textContent());
    }
    return tokopedia_stocks;
}

async getStockShopeeList(){
    let shopee_stocks = [];
    await this.page.locator(this.stock_shop_shopee_stock).first().waitFor();
    let stock_numbers = await this.page.locator(this.stock_shop_shopee_stock).count();
    for (let a = 0; a < stock_numbers; a++)  {
        shopee_stocks.push(await this.page.locator(this.stock_shop_shopee_stock).nth(a).textContent());
    }
    return shopee_stocks;
}

async clickLihatMarketplaceLainnya(){
    await this.page.click(this.stock_lihat_lainnya_title, {timeout:5000});
}

async validateAfterStockInTiktok(initialStokMaster, initialOfflineStok, initialStockTiktok){
    let currentStockMaster = await this.getShopStockMasterList()
    let currentStockOffline = await this.page.textContent(this.stock_shop_offline_stock);
    let currentStockTiktok = await this.getStockTiktokList();
    await expect(parseInt(currentStockOffline)).toBe(parseInt(initialOfflineStok) + 2);

    for (let i=0; i<currentStockMaster.length; i++){
        await expect(parseInt(currentStockMaster[i])).toBe(2 + parseInt(initialStokMaster[i]));
    }
    for (let j=0; j<currentStockTiktok.length; j++){
        await expect(parseInt(currentStockTiktok[j])).toBe(2 + parseInt(initialStockTiktok[j]));
    }
}

async validateAfterStockInTiktokWithVariant(initialStokMaster, initialOfflineStok, initialStockTiktok, numOfVariant){
    let currentStockMaster = await this.getShopStockMasterList()
    let currentStockOffline = await this.page.textContent(this.stock_shop_offline_stock);
    let currentStockTiktok = await this.getStockTiktokList();
    await expect(parseInt(currentStockOffline)).toBe(parseInt(initialOfflineStok) + (2 * numOfVariant));

    for (let i=0; i<currentStockMaster.length; i++){
        await expect(parseInt(currentStockMaster[i])).toBe(parseInt(2 + parseInt(initialStokMaster[i])));
    }
    for (let j=0; j<currentStockTiktok.length; j++){
        await expect(parseInt(currentStockTiktok[j])).toBe((parseInt(initialStockTiktok[j])) + (2 * numOfVariant));
    }
}

async validateAfterStockOutTiktok(initialStokMaster, initialOfflineStok, initialStockTiktok){
    let currentStockMaster = await this.getShopStockMasterList()
    let currentStockOffline = await this.page.textContent(this.stock_shop_offline_stock);
    let currentStockTiktok = await this.getStockTiktokList();
    await expect(parseInt(currentStockOffline)).toBe(parseInt(initialOfflineStok) - 2);

    for (let i=0; i<currentStockMaster.length; i++){
        await expect(parseInt(currentStockMaster[i])).toBe(parseInt(initialStokMaster[i]) - 2);
    }
    for (let j=0; j<currentStockTiktok.length; j++){
        await expect(parseInt(currentStockTiktok[j])).toBe(parseInt(initialStockTiktok[j]) - 2);
    }
}

async validateAfterStockOutTiktokWithVariant(initialStokMaster, initialOfflineStok, initialStockTiktok, numOfVariant){
    let currentStockMaster = await this.getShopStockMasterList()
    let currentStockOffline = await this.page.textContent(this.stock_shop_offline_stock);
    let currentStockTiktok = await this.getStockTiktokList();
    await expect(parseInt(currentStockOffline)).toBe(parseInt(initialOfflineStok) - (2 * numOfVariant));

    for (let i=0; i<currentStockMaster.length; i++){
        await expect(parseInt(currentStockMaster[i])).toBe(parseInt(parseInt(initialStokMaster[i]) - 2));
    }
    for (let j=0; j<currentStockTiktok.length; j++){
        await expect(parseInt(currentStockTiktok[j])).toBe((parseInt(initialStockTiktok[j])) - (2 * numOfVariant));
    }
}

async goToStockInFormPage(){
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.stock_pilih_button)).toBeVisible();
    await this.page.locator(this.stock_pilih_button).click()
    await expect(this.page.locator(this.stock_tambah_stok_baru_button)).toBeVisible();
    await this.page.locator(this.stock_tambah_stok_baru_button).click();
}

async goToStockOutFormPage(){
    await expect(this.page.locator(this.stock_pilih_button)).toBeVisible();
    await this.page.locator(this.stock_pilih_button).click()
    await expect(this.page.locator(this.stock_kurangi_stok_button)).toBeVisible();
    await this.page.locator(this.stock_kurangi_stok_button).click();
}

async validatePilihButton() {
    let pilih_button_count = await this.page.locator(this.stock_pilih_button).count();
    for (let a = 0; a < pilih_button_count; a++) {
        await expect(this.page.locator(this.stock_pilih_button).nth(a).toBeVisible({timeout:5000}));
    }
}

async validatePilihButtonDisabled() {
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.stock_pilih_button)).toBeDisabled({timeout:5000});
}

async clickPilihButton() {
    await this.page.waitForTimeout(3000);
    await this.page.click(this.stock_pilih_button, {timeout:5000});
}

async clickPemetaanStokButton() {
    await this.page.click(this.stock_pemetaan_stok_button, {timeout:15000});
}

async clickTambahStokBaruButton() {
    await this.page.waitForTimeout(3000);
    await this.page.click(this.stock_tambah_stok_baru_button, {timeout:5000});
}

async clickKurangiStokButton() {
    await this.page.waitForTimeout(3000);
    await this.page.click(this.stock_kurangi_stok_button, {timeout:5000});
}

async sortProductName() {
    await this.page.click(this.stock_nama_produk_sort_icon, {timeout:5000});
}

async sortLastSalesMonth() {
    await this.page.click(this.stock_penjualan_sebulan_terakhir_sort_icon, {timeout:5000});
}

async sortMaster() {
    await this.page.click(this.stock_stok_master_sort_icon, {timeout:5000});
}

async validateSortProductNameAscending() {
    await expect(this.page.getByText('Mengurutkan data berdasarkan Nama Produk A-Z berhasil')).toBeVisible({timeout:5000});
}

async validateSortProductNameDescending() {
    await expect(this.page.getByText('Mengurutkan data berdasarkan Nama Produk Z-A berhasil')).toBeVisible({timeout:5000});
}

async validateSortLastSalesMonthAscending() {
    await expect(this.page.getByText('Mengurutkan data berdasarkan Penjualan Sebulan Terakhir terkecil ke terbesar berhasil')).toBeVisible({timeout:5000});
}

async validateSortLastSalesMonthDescending() {
    await expect(this.page.getByText('Mengurutkan data berdasarkan Penjualan Sebulan Terakhir terbesar ke terkecil berhasil')).toBeVisible({timeout:5000});
}

async validateSortMasterStockAscending() {
    await expect(this.page.getByText('Mengurutkan data berdasarkan Stok Master terkecil ke terbesar berhasil')).toBeVisible({timeout:5000});
}

async validateSortMasterStockDescending() {
    await expect(this.page.getByText('Mengurutkan data berdasarkan Stok Master terbesar ke terkecil berhasil')).toBeVisible({timeout:5000});
}

async validateProblematicStockBanner() {
    await expect(this.page.locator(this.stock_problematic_banner_icon)).toBeVisible({timeout:5000});
    await expect(this.page.locator(this.stock_problematic_banner_title)).toHaveText('Peringatan! Masalah Stok Terdeteksi!');
    await expect(this.page.locator(this.stock_problematic_banner_text)).toBeVisible();
    await expect(this.page.locator(this.stock_problematic_banner_button)).toBeEnabled();
}

async clickProblematicStockButton() {
    await this.page.click(this.stock_problematic_banner_button, {timeout:5000});
}

async validateProblematicStockFilter() {
    await expect(this.page.locator(this.stock_problematic_filter_label)).toBeVisible({timeout:5000});
}

async validateProblematicStockFilterNotExist() {
    await expect(this.page.locator(this.stock_problematic_filter_label)).not.toBeVisible({timeout:5000});
}

async clickProblematicStockFilter() {
    await this.page.click(this.stock_problematic_filter_label_button, {timeout:5000});
}

async validateProblematicStockLabel() {
    await expect(this.page.getByText('Stok bermasalah').nth(0)).toBeVisible({timeout:5000});
}

async validateProductSyncEnabled() {
    await expect(this.page.locator(this.stock_sinkronisasi_button)).toBeVisible({timeout:5000});
    await expect(this.page.locator(this.stock_sinkronisasi_button)).toHaveText('Sinkronisasi Produk dengan Marketplace');
    await expect(this.page.locator(this.stock_sinkronisasi_button)).toBeEnabled();
}

async validateProductSyncDisabled() {
    await expect(this.page.locator(this.stock_sinkronisasi_button)).toBeDisabled({timeout:5000});
}

async clickProductSync() {
    await this.page.click(this.stock_sinkronisasi_button, {timeout:5000});
}

async hoverProductSync() {
    await this.page.hover(this.stock_sinkronisasi_button, {timeout:5000});
}

async validateProductSyncTooltip() {
    await expect(this.page.getByText('Ups, Ada sinkronisasi yang sedang berjalan.')).toBeVisible({timeout:5000});
    await expect(this.page.getByText('Mohon tunggu notifikasi selesai.')).toBeVisible();
}

async validateShowPopupBlanket() {
    await expect(this.page.locator(this.stock_popup_blanket_icon)).toBeVisible({timeout:5000});
    await expect(this.page.locator(this.stock_popup_blanket_title)).toHaveText('Rasakan Pengalaman Terbaik Menggunakan Fitur Ini di Desktop');
    await expect(this.page.locator(this.stock_popup_blanket_text)).toHaveText('Untuk mengakses fitur ini, kamu bisa membukanya melalui komputer / laptop (desktop web).');
    await expect(this.page.locator(this.stock_popup_blanket_button)).toHaveText('Kembali ke Beranda');
    await expect(this.page.locator(this.stock_popup_blanket_button)).toBeEnabled();
}

async clickPopupBlanketButton() {
    await this.page.click(this.stock_popup_blanket_button, {timeout:5000});
}

async validateAfterStockMappingSameLikeMasterWithoutVariant(marketplace){
    let stok_master = this.getShopStockMasterList();
    let stok_master_count = 0;

    for(let i=0; i<(await stok_master).length; i++){
        stok_master_count += stok_master[i];
    }
    switch(marketplace){
        case('tiktok'):
            let stok_tiktok = this.getStockTiktokList();
            let stok_tiktok_count = 0;
            for(let j=0; j<(await stok_tiktok).length; j++){
                stok_tiktok_count += stok_tiktok[j];
            }
            await expect(stok_master_count).toEqual(stok_tiktok_count);
            break;
        case('tokopedia'):
            let stok_tokopedia = this.getStockTokopediaList();
            let stok_tokopedia_count = 0;
            for(let j=0; j<(await stok_tokopedia).length; j++){
                stok_tokopedia_count += stok_tokopedia[j];
            }
            await expect(stok_master_count).toEqual(stok_tokopedia_count);
            break;
        case('shopee'):
            let stok_shopee = this.getStockShopeeList();
            let stok_shopee_count = 0;
            for(let j=0; j<(await stok_shopee).length; j++){
                stok_shopee_count += stok_shopee[j];
            }
            await expect(stok_master_count).toEqual(stok_shopee_count);
            break;
        default:
            throw Error('Please input : shopee, tokopedia, tiktok, or melaka');
    }
}

async getProductStock(product){
    product.product_name = await this.page.textContent(this.stock_nama_produk_content_title);
    product.product_sku = await this.page.textContent(this.stock_nama_produk_content_sku);
    product.initial_stock = await this.page.textContent(this.stock_stok_master_value);
    const to_low_stock = parseInt(await product.initial_stock) -1;
    product.using_stock = to_low_stock.toString();
}

async getStockHabisValue(){
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.stock_produk_habis_value)).toBeVisible();
    let stokHabis = await this.page.textContent(this.stock_produk_habis_value);
    return stokHabis;
}

async getStockHampirHabisValue(){
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator( this.stock_produk_mau_habis_value)).toBeVisible();
    let stokHampirHabis = await this.page.textContent(this.stock_produk_mau_habis_value);
    return stokHampirHabis;
}

async goToStockPage(){
    const pageUrl = this.url + '/inventory/stocks';
    await this.page.goto(pageUrl);
    await this.page.waitForTimeout(3000);
}

async validateAllButtonAreDisabled() {
    await expect(this.page.locator(this.stock_lihat_pergerakan_stok_title)).toBeDisabled();
    await expect(this.page.locator(this.stock_pilih_button).first()).toBeDisabled();
    await expect(this.page.locator(this.stock_sinkronisasi_button)).toBeDisabled();
}

async validateEmptyStateAllButtonsAreDisabled(){
    await expect(this.page.locator(this.stock_lihat_pergerakan_stok_title)).toBeDisabled();
    await expect(this.page.locator(this.stock_tambah_produk_button)).toBeDisabled();
}

async userFillNomorOrderField(stock_movement_data){
    await this.page.waitForLoadState('load');
    await this.page.fill(this.nomor_order_field, stock_movement_data.nomor_order, {timeout:50000});
}

async userFillDariField(stock_movement_data){
    await this.page.fill(this.dari_field, stock_movement_data.dari, {timeout:50000});
}

async userFillKepadaField(stock_movement_data){
    await this.page.fill(this.kepada_field, stock_movement_data.kepada, {timeout:50000});
}

async userFillCatatanField(stock_movement_data){
    await this.page.fill(this.catatan_field, stock_movement_data.catatan, {timeout:50000});
}

async userFillStockIn(stock_movement_data){
    await this.page.fill(this.stock_in_field, stock_movement_data.stock_in, {timeout:50000});
}

}
module.exports = {InventoryStockPage};