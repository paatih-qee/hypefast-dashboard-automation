const { expect } = require("@playwright/test");
class InventoryStockPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env + '_SAAS_LANDINGPAGE_URL'];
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
    this.stock_filter_button = '[data-testid="product-list__button__filter-button"]';
    this.stock_filter_text = '[data-testid="product-list__text__filter-text"]';
    this.stock_sinkronisasi_button = '[data-testid="stock__button__sync-button"]';
    this.stock_sinkronisasi_title = '[data-testid="stock__text__sync-text"]';
    this.stock_produk_ditemukan_title = '[data-testid="stock__text__found-text"]';
    this.stock_produk_ditemukan_value = '[data-testid="stock__text__found-value"]';
    this.stock_cari_produk_icon = '[data-testid="stock__icon__keyword-search"]';
    this.stock_cari_produk_title = '[data-testid="product-list__field__keyword-search"]';
    this.stock_cari_reset_icon = '[data-testid="stock__icon__reset-search"]';
    // Filter Pop Up
    this.stock_filter_popup_title = '[data-testid="product-list__text__popup-filter-title"]';
    this.stock_filter_popup_close = '[data-testid="product-list__close"]';
    this.stock_filter_popup_dropdown = '[data-testid="product-list__field__popup-filter-online-shop"]';
    this.stock_filter_popup_dropdown_shopee = '[data-testid="product-list__text__popup-filter-online-shop-shopee"]';
    this.stock_filter_popup_dropdown_tokopedia = '[data-testid="product-list__text__popup-filter-online-shop-tokopedia"]';
    this.stock_filter_popup_dropdown_tiktok = '[data-testid="product-list__text__popup-filter-online-shop-tiktok"]';
    this.stock_filter_shop = '//input[@type]/following-sibling::*/*';
    this.stock_filter_popup_reset = '[data-testid="product-list__button__popup-filter-reset"]';
    this.stock_filter_popup_cancel = '[data-testid="product-list__button__popup-filter-cancel"]';
    this.stock_filter_popup_apply = '[data-testid="product-list__button__popup-filter-apply"]';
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
    this.stock_stok_master_value = '[data-testid="stock--master-stock__text__value"]';
    // Stok Marketplace
    this.stock_stok_marketplace_title = '[data-testid="stock-marketplace-stock__text__title"]';
    this.stock_marketplace_icon = '[data-testid="stock-marketplace-icon__image__icon"]';
    this.stock_shop_name_title = '[data-testid="stock-marketplace-name__text__title"]';
    this.stock_shop_stock_title = '[data-testid="stock-marketplace-stock__text__title"]';
    this.stock_lihat_lainnya_title = '[data-testid="stock-see-other__text__title"]';
    this.stock_lihat_lainnya_icon = '[data-testid="stock-see-other__image__icon"]';
    this.stock_shop_offline_icon = '[data-testid="stock-marketplace-offline__icon"]';
    this.stock_shop_offline_title = '[data-testid="stock-marketplace-offline__title"]';
    this.stock_shop_offline_stock = '[data-testid="stock-marketplace-offline__stock"]';
    this.stock_shop_tokopedia_icon = '[data-testid="stock-marketplace-tokopedia__icon"]';
    this.stock_shop_tokopedia_title = '[data-testid="stock-marketplace-tokopedia__title"]';
    this.stock_shop_tokopedia_stock = '[data-testid="stock-marketplace-tokopedia__stock"]';
    this.stock_shop_shopee_icon = '[data-testid="stock-marketplace-shopee__icon"]';
    this.stock_shop_shopee_title = '[data-testid="stock-marketplace-shopee__title"]';
    this.stock_shop_shopee_stock = '[data-testid="stock-marketplace-shopee__stock"]';
    this.stock_shop_tiktok_icon = '[data-testid="stock-marketplace-tiktok__icon"]';
    this.stock_shop_tiktok_title = '[data-testid="stock-marketplace-tiktok__title"]';
    this.stock_shop_tiktok_stock = '[data-testid="stock-marketplace-tiktok__stock"]';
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
    this.stock_problematic_banner_icon = '[data-testid="stock-problematic__banner__icon"]';
    this.stock_problematic_banner_title = '[data-testid="stock-problematic__banner__title"]'; // Peringatan! Masalah Stok
    this.stock_problematic_banner_text = '[data-testid="stock-problematic__banner__text"]'; // Terdapat produk mengalami masalah
    this.stock_problematic_banner_button = '[data-testid="stock-problematic__banner__button"]'; // Lihat Stok Produk Bermasalah
    // Filter problematic stock
    this.stock_problematic_filter_label = '[data-testid="stock-problematic__filter__label"]'; // Lihat Stok Produk Bermasalah
}

 async validateStockBreadcrumb() {
     await expect(this.page.locator(this.stock_breadcrumb_produk_stok)).toBeVisible();
     await expect(this.page.locator(this.stock_breadcrumb_stok_inventori)).toBeVisible();
}

async validateProductTotal(...quantity) {
    await expect(this.page.locator(this.stock_total_produk_title)).toBeVisible();
    if (quantity === '0') {
        await expect(this.page.locator(this.stock_total_produk_value)).toHaveText('0');
    } else {
        let product_total = await this.page.textContent(this.stock_total_produk_value, {timeout: 5000});
        await expect(this.page.locator(this.stock_total_produk_value)).toHaveText(product_total);
        await expect(product_total).toEqual((quantity[0].total_products).toString());
    }
}

async validateStockTotal(...quantity) {
    await expect(this.page.locator(this.stock_total_stok_title)).toBeVisible();
    if (quantity === '0') {
        await expect(this.page.locator(this.stock_total_stok_value)).toHaveText('0');
    } else {
        let stock_total = await this.page.textContent(this.stock_total_stok_value, {timeout: 5000});
        await expect(this.page.locator(this.stock_total_stok_value)).toHaveText(stock_total);
        await expect(stock_total).toEqual((quantity[0].total_stock).toString());
    }
}

async validateEmptyProduct(...quantity) {
    await expect(this.page.locator(this.stock_produk_habis_title)).toBeVisible();
    if (quantity === '0') {
        await expect(this.page.locator(this.stock_produk_habis_value)).toHaveText('0');
    } else {
        let empty_product = await this.page.textContent(this.stock_produk_habis_value, {timeout: 5000});
        await expect(this.page.locator(this.stock_produk_habis_value)).toHaveText(empty_product);
        await expect(empty_product).toEqual((quantity[0].out_of_stock).toString());
    }
}

async validateNearEmptyProduct(...quantity) {
    await expect(this.page.locator(this.stock_produk_mau_habis_title)).toBeVisible();
    if (quantity === '0') {
        await expect(this.page.locator(this.stock_produk_mau_habis_value)).toHaveText('0');
    } else {
        let near_empty_product = await this.page.textContent(this.stock_produk_mau_habis_value, {timeout: 5000});
        await expect(this.page.locator(this.stock_produk_mau_habis_value)).toHaveText(near_empty_product);
        await expect(near_empty_product).toEqual((quantity[0].low_stock).toString());
    }
}

async validateLihatPergerakanStok(state) {
    if (state || state.toLowerCase() === 'enabled') {
        await expect(this.page.locator(this.stock_lihat_pergerakan_stok_title)).toBeEnabled();
        await expect(this.page.locator(this.stock_lihat_pergerakan_stok_icon)).toBeEnabled();
    } else {
        await expect(this.page.locator(this.stock_lihat_pergerakan_stok_title)).toBeDisabled();
        await expect(this.page.locator(this.stock_lihat_pergerakan_stok_icon)).toBeDisabled();
    }
}

async clickLihatPergerakanStok() {
    await this.page.click(this.stock_lihat_pergerakan_stok_title, {timeout:5000});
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
    await this.page.pause();
    await this.page.fill(this.stock_cari_produk_title, product_name.name, {timeout:5000})
    await this.page.keyboard.press('Enter');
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
        await this.page.click(this.stock_lihat_variasi_title).nth(0);
    }

    await expect(this.page.locator(this.stock_nama_produk_content_icon).nth(0)).toBeVisible();
    await expect(this.page.locator(this.stock_variasi_content_title).nth(0)).toHaveText(variation.name);
    await expect(this.page.locator(this.stock_variasi_content_sku).nth(0)).toContainText(variation.sku);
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

async validateShopNameAndStock() {
    let shop_names = await this.getShopNameList();
    let shop_stocks = await this.getShopStockList();
    for (let a = 0; a < shop_names.length; a++)  {
        await expect(this.page.locator(this.stock_shop_name_title).nth(a)).toHaveText(await shop_names[a]);
        await expect(this.page.locator(this.stock_shop_stock_title).nth(a)).toHaveText(await shop_stocks[a]);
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
    await this.page.click(this.stock_filter_button, {timeout:5000});
    await this.page.click(this.stock_filter_popup_dropdown, {timeout:5000});
    for (let a = 0; a < shop.length; a++) {
        await this.page.pause();
        await this.page.click(this.stock_filter_shop + '[text()="'+shop[a]+'"]', {timeout:5000});
    }
    await this.page.click(this.stock_filter_popup_apply, {timeout:5000});
}

}
module.exports = {InventoryStockPage};