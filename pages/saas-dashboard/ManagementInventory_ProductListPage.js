const { expect } = require("@playwright/test");
const {ManagementInventoryStockMovementPage} = require('./ManagementInventory_StockMovementPage');

class ManagementInventoryProductListPage {

constructor(page) {
    this.page = page;
    this.access = new ManagementInventoryStockMovementPage(this.page);
    // Product list title
    this.product_list_title = '[data-testid="product-list__text__title"]';
    this.product_list_subtitle = '[data-testid="product-list__text__subtitle"]';
    // no connection placeholder
    this.no_connection_title = '[data-testid="inventory-product-list__text__no-connection__title"]';
    this.no_connection_subtitle = '[data-testid="inventory-product-list__text__no-connection__content"]';
    this.add_marketplace_connection = '[data-testid="inventory-product-list__text__add-marketplace-connection"]';
    // error stock notif bar
    this.product_list_problem_stock_button = '//*[@data-testid and contains(text(),"stok yang bermasalah")]/following::*[text()="LIHAT PEMETAAN STOK"]';
    // summary card section
    this.total_product_title = '[data-testid="inventory-product-list__text__total-product-label"]';
    this.total_product = '[data-testid="inventory-product-list__text__total-product-value"]';
    this.inventory_value_title = '[data-testid="inventory-product-list__text__inventory-label"]';
    this.inventory_value = '[data-testid="inventory-product-list__text__inventory-value"]';
    this.active_channel_title = '[data-testid="inventory-product-list__text__active-channel-title"]';
    this.active_channel_list = '[data-testid="inventory-product-list__text__active-channel-list"]';
    this.active_channel_tokopedia = '[data-testid="inventory-product-list__text__active-channel-tokopedia"]';
    this.active_channel_shopee = '[data-testid="inventory-product-list__text__active-channel-shopee"]';
    this.active_channel_tiktok = '[data-testid="inventory-product-list__text__active-channel-tiktok"]';
    this.channel_stock_setting = '[data-testid="inventory-product-list__icon__active-channel-settings"]';
    this.warehouse_location_unavailable = '[data-testid="inventory-product-list__text__warehouse-location-unavailable"]';
    // product list head section
    this.list_product_and_stock_title = '[data-testid="inventory-product-list__text__list-product-and-stock-title"]';
    this.total_stock_title = '[data-testid="inventory-product-list__text__total-stock-title"]';
    this.total_stock_value = '[data-testid="inventory-product-list__text__total-stock-value"]';
    this.stock_movement_button = '[data-testid="inventory-product-list__button__stock-movement"]';
    this.filter_button = '[data-testid="inventory-product-list__button__filter"]';
    this.sort_by_button = '[data-testid="inventory-product-list__button__sort-by"]';
    this.keyword_search_field = '[data-testid="inventory-product-list__field__keywoard-search"]';
    // filter popup
    this.filter_popup_title = '[data-testid="filter-popup__text__title"]';
    this.filter_popup_stock_in_title = '[data-testid="filter-popup__text__stock-in-title"]';
    this.filter_popup_stock_in_start_date = '[data-testid="filter-popup__field__stock-in-start-date"]';
    this.filter_popup_stock_in_end_date = '[data-testid="filter-popup__field__stock-in-end-date"]';
    this.filter_popup_stock_out_title = '[data-testid="filter-popup__text__stock-out-title"]';
    this.filter_popup_stock_out_start_date = '[data-testid="filter-popup__field__stock-out-start-date"]';
    this.filter_popup_stock_out_end_date = '[data-testid="filter-popup__field__stock-out-end-date"]';
    this.filter_popup_total_stock_title = '[data-testid="filter-popup__text__total-stock-title"]';
    this.filter_popup_total_stock_min = '[data-testid="filter-popup__field__total-stock-min"]';
    this.filter_popup_total_stock_max = '[data-testid="filter-popup__field__total-stock-max"]';
    this.filter_popup_close_icon = '[data-testid="filter-popup__icon__close"]';
    this.filter_popup_reset_filter_button = '[data-testid="filter-popup__button__reset-filter"]';
    this.filter_popup_apply_button = '[data-testid="filter-popup__button__apply"]';
    // sort by popup
    this.sort_by_popup_title = '[data-testid="sort-by-popup__text__title"]';
    this.sort_by_popup_sort_by_dropdown = '[data-testid="sort-by-popup__dropdown__title"]';
    this.sort_by_popup_sort_by_sales = '[data-testid="sort-by-popup__text__sales"]';
    this.sort_by_popup_sort_by_total_stock = '[data-testid="sort-by-popup__text__total-stock"]';
    this.sort_by_popup_sort_by_stock_duration = '[data-testid="sort-by-popup__text__stock-duration"]';
    this.sort_by_popup_sort_by_selling_time = '[data-testid="sort-by-popup__text__selling-time"]';
    this.sort_by_popup_most_radio_button = '[data-testid="sort-by-popup__radio-button__most"]';
    this.sort_by_popup_less_radio_button = '[data-testid="sort-by-popup__radio-button__less"]';
    this.sort_by_popup_reset_button = '[data-testid="sort-by-popup__button__reset"]';
    this.sort_by_popup_close_icon = '[data-testid="sort-by-popup__icon__close"]';
    this.sort_by_popup_apply_button = '[data-testid="sort-by-popup__button__apply"]';
    // product list product level
    this.error_stock_snackbar_title = '[data-testid="inventory-product-list__text__error-stock-snackbar"]';
    this.error_stock_snackbar_stock_mapping_button = '[data-testid="inventory-product-list__button__error-stock-snackbar-stock-mapping"]';
    this.product_list_product_new = '[data-testid="inventory-product-list__text__new-product"]';
    this.product_list_product_name = '[data-testid="inventory-product-list__text__product-name"]';
    this.product_list_product_sku = '[data-testid="inventory-product-list__text__product-sku"]';
    //this.product_list_available_stock = '[data-testid="inventory-product-list__text__available-stock"]';
    this.product_list_available_stock = '[data-testid="inventory-product-list__text__product-available-stock"]';
    this.product_list_error_stock = '[data-testid="inventory-product-list__text__error-stock"]';
    this.product_list_latest_capital_price = '[data-testid="inventory-product-list__text__latest-capital-price"]';
    this.product_list_latest_stock_in_date = '[data-testid="inventory-product-list__text__latest-stock-in-date"]';
    this.product_list_latest_stock_out_date = '[data-testid="inventory-product-list__text__latest-stock-out-date"]';
    this.product_list_product_action_button = '[data-testid="inventory-product-list__button__action"]';
    // product action button dropdown menu
    this.product_list_action_stock_movement = '[data-testid="inventory-product-list__button__action-stock-movement"]';
    this.product_list_action_stock_mapping = '[data-testid="inventory-product-list__button__action-stock-mapping"]';
    // product list variant level
    this.product_list_no_product_title = '[data-testid="inventory-product-list__text__no-product-title"]';
    this.product_list_no_product_subtitle = '[data-testid="inventory-product-list__text__no-product-subtitle"]';
    this.product_list_search_no_data = '[data-testid="inventory-product-list__text__search-no-data    "]';
    this.product_list_variant_total = '[data-testid="inventory-product-list__text__variant-total"]';
    this.product_list_variant_name = '[data-testid="inventory-product-list__text__variant-name"]';
    this.product_list_variant_sku = '[data-testid="inventory-product-list__text__variant-sku"]';
    this.product_list_variant_available_stock = '[data-testid="inventory-product-list__text__variant-available-stok"]';
    this.product_list_variant_latest_buying_price = '[data-testid="inventory-product-list__text__variant-latest-buying-price"]';
    this.product_list_variant_latest_stock_in_date = '[data-testid="inventory-product-list__text__variant-latest-stock-in-date"]';
    this.product_list_variant_latest_stock_out_date = '[data-testid="inventory-product-list__text__variant-latest-stock-out-date"]';
    // footer section
    this.product_list_next_page_icon = '[data-testid="inventory-product-list__icon__next-page"]';
    this.product_list_previous_page_icon = '[data-testid="inventory-product-list__icon__previous-page"]';
    // stock movement popup
    this.stock_movement_popup_title = '[data-testid="stock-movement-popup__text__title"]';
    this.stock_movement_popup_stock_in_content = '[data-testid="stock-movement-popup__text__stock-in-content"]';
    this.stock_movement_popup_stock_in_subcontent = '[data-testid="stock-movement-popup__text__stock-in-subcontent"]';
    this.stock_movement_popup_stock_out_content = '[data-testid="stock-movement-popup__text__stock-out-content"]';
    this.stock_movement_popup_stock_out_subcontent = '[data-testid="stock-movement-popup__text__stock-out-subcontent"]';
    this.stock_movement_popup_cancel = '[data-testid="stock-movement-popup__button__cancel"]';
    this.stock_movement_popup_continue = '[data-testid="stock-movement-popup__button__continue"]';
    // stock allocation snackbar
    this.stock_allocation_success_snackbar = '[data-testid="inventory-product-list__text__stock-allocation-success-snackbar"]';
    // breadcrumb
    this.breadcrumb_pergerakan_stok_link = '//*[@data-testid="breadcrumbs" and text()="Pergerakan Stok "]';
    this.breadcrumb_stok_masuk_link = '//*[@data-testid="breadcrumbs" and text()="Pergerakan Stok: Stok Masuk Baru"]';
    this.breadcrumb_stok_keluar_link = '//*[@data-testid="breadcrumbs" and text()="Pergerakan Stok: Stok Keluar Baru "]';
    this.create_new_entry = '[data-testid="promotion__button__buat_promosi_baru"]';
    // new entry popup
    this.new_entry_popup_title = '[data-testid="new-entry-popup__text__title"]';
    this.new_entry_popup_new_product = '[data-testid="new-entry-popup__radio-button__new-product"]';
    this.new_entry_popup_stock_movement = '[data-testid="new-entry-popup__radio-button__stock-movement"]';
    this.new_entry_popup_close = '[data-testid="new-entry-popup__icon__close"]';
    this.new_entry_popup_back = '[data-testid="new-entry-popup__button__back"]';
    this.new_entry_popup_continue = '[data-testid="new-entry-popup__button__continue"]';
    // access sku mapping page
    this.total_product_action_button = '[data-testid="action-total-product__button__action"]';
    this.total_product_sku_mapping = '[data-testid="action-total-product__button__sku-mapping"]';
}

async validateProductListPageStaticText(){
    await expect(this.page.locator(this.product_list_title)).toHaveText('Daftar Produk');
    await expect(this.page.locator(this.product_list_subtitle)).toHaveText('Seluruh produk berserta stok yang kamu miliki disemua channel penjualanmu.');
    await expect(this.page.locator(this.total_product_title)).toHaveText('Total Produk');
    await expect(this.page.locator(this.inventory_value_title)).toHaveText('Nilai Inventori');
    await expect(this.page.locator(this.total_stock_title)).toHaveText('Total Stok');
    await expect(this.page.locator(this.list_product_and_stock_title)).toHaveText('Daftar Produk dan Stok');
    await expect(this.page.locator(this.warehouse_location_unavailable)).toHaveText('Akan Datang');
    await expect(this.page.locator(this.total_product)).not.toBeEmpty();
    await expect(this.page.locator(this.inventory_value)).not.toBeEmpty();
    await expect(this.page.locator(this.total_stock_value)).not.toBeEmpty();
}

async validateNoConnectionEmptyProduct(){
    await this.validateProductListPageStaticText();
    await expect(this.page.locator(this.no_connection_title)).toHaveText('Belum ada toko online terkoneksi!');
    await expect(this.page.locator(this.no_connection_subtitle)).toHaveText('Koneksikan toko online untuk menampilkan data produk dan stok yang kamu miliki.');
    //await expect(this.page.locator(this.total_product)).toHaveText('-');
    //await expect(this.page.locator(this.inventory_value)).toHaveText('-');
    //await expect(this.page.locator(this.total_stock_value)).toHaveText('0');
    //await expect(this.page.locator(this.product_list_no_product_title)).toHaveText('Tidak ada data');
    //await expect(this.page.locator(this.product_list_no_product_subtitle)).toHaveText('Perlu melakukan koneksi ke toko online atau tambahkan produk.');
}

async validateNoConnectionHaveProduct(product, product_summary){
    await this.validateProductListPageStaticText();
    await expect(this.page.locator(this.no_connection_title)).toHaveText('Belum ada toko online terkoneksi!');
    await expect(this.page.locator(this.no_connection_subtitle)).toHaveText('Koneksikan toko online untuk menampilkan data produk dan stok yang kamu miliki.');
    //await expect(this.page.locator(this.total_product)).toHaveText(await product_summary.total_product); //development is not done yet
    //await expect(this.page.locator(this.inventory_value)).toHaveText(await product_summary.inventory_value); //development is not done yet
    //await expect(this.page.locator(this.total_stock_value)).toHaveText(await product_summary.total_stock_value); //development is not done yet
    //await this.validateTheProduct(product); //development is not done yet
}

async validateTheProduct(product){
    await this.page.fill(this.keyword_search_field, await product.product_name);
    await this.page.locator(this.search_field).press('Enter');
    await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product.product_name);
    await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product.product_sku);
    await expect(this.page.locator(this.product_list_available_stock)).toHaveText(await product.product_available_stock);
    await expect(this.page.locator(this.product_list_latest_capital_price)).toHaveText(await product.product_capital_price);
    await expect(this.page.locator(this.product_list_latest_stock_in_date)).toHaveText(await product.product_latest_stock_in_date);
    await expect(this.page.locator(this.product_list_latest_stock_out_date)).toHaveText(await product.product_latest_stock_out_date);
}

async clickAddMarketplaceConnection(){
    await this.page.click(this.add_marketplace_connection);
}

async validateOfflineChannel(new_user1, offline_channel){
    await this.validateProductListPageStaticText();
    offline_channel = await this.page.textContent(this.active_channel_list+">> nth=0")
    await expect(this.page.locator(this.active_channel_list)).toHaveText("Toko " + await new_user1.name[0]);
}

async revalidateOfflineChannel(offline_channel){
    await this.validateProductListPageStaticText();
    await expect(this.page.locator(this.active_channel_list)).toHaveText(await offline_channel);
}

async validateStockMovementPopup(){
    await this.page.locator(this.stock_movement_popup_title).first().waitFor();
    await expect(this.page.locator(this.stock_movement_popup_title)).toHaveText('Pergerakan Stok Baru');
    await expect(this.page.locator(this.stock_movement_popup_stock_in_content)).toHaveText('Stok Masuk');
    await expect(this.page.locator(this.stock_movement_popup_stock_in_subcontent)).toHaveText('Segala kegiatan yang menambah jumlah stok.');
    await expect(this.page.locator(this.stock_movement_popup_stock_out_content)).toHaveText('Stok Keluar');
    await expect(this.page.locator(this.stock_movement_popup_stock_out_subcontent)).toHaveText('Segala kegiatan yang mengurangi jumlah stok.');
}

async accessNewStockMovementStockIn(){
    var flag = process.env['NEW_ACCESS_STOCK_MOVEMENT'];

    if (flag === 'TRUE'){
        await this.accessStockMovement();
        await this.access.stockMovementClickStockIn();
        await this.page.waitForTimeout(1000);
        // await expect(this.page.locator(this.breadcrumb_pergerakan_stok_link)).toBeVisible({timeout:5000}); Defect SAAS-3992
        await expect(this.page.locator(this.breadcrumb_stok_masuk_link)).toBeVisible({timeout:5000});
    } else {
        await this.page.click(this.stock_movement_button);
        await this.validateStockMovementPopup();
        await expect(this.page.locator(this.stock_movement_popup_stock_out_content)).toBeEnabled(); 
        await this.page.click(this.stock_movement_popup_stock_in_content);
        await this.validateStockMovementPopup(); // Defect SAAS-3525
        await this.page.click(this.stock_movement_popup_continue);
        await this.page.waitForTimeout(1000);
        // await expect(this.page.locator(this.breadcrumb_pergerakan_stok_link)).toBeVisible({timeout:5000}); Defect SAAS-3992
        await expect(this.page.locator(this.breadcrumb_stok_masuk_link)).toBeVisible({timeout:5000});
    }
}

async accessNewStockMovementStockOut(){
    var flag = process.env['NEW_ACCESS_STOCK_MOVEMENT'];

    if (flag === 'TRUE'){
        await this.accessStockMovement();
        await this.access.stockMovementClickStockOut();
        await this.page.waitForTimeout(1000);
        // await expect(this.page.locator(this.breadcrumb_pergerakan_stok_link)).toBeVisible({timeout:5000}); Defect SAAS-3992
        await expect(this.page.locator(this.breadcrumb_stok_keluar_link)).toBeVisible({timeout:5000});
    } else {
        await this.page.click(this.stock_movement_button);
        await this.validateStockMovementPopup();
        await this.page.click(this.stock_movement_popup_stock_out_content);
        await this.page.click(this.stock_movement_popup_continue);
        await this.page.waitForTimeout(1000);
        // await expect(this.page.locator(this.breadcrumb_pergerakan_stok_link)).toBeVisible({timeout:5000}); Defect SAAS-3992
        await expect(this.page.locator(this.breadcrumb_stok_keluar_link)).toBeVisible({timeout:5000});
    }
}

async accessStockMovement(){
    await this.validateProductListPageStaticText();
    await this.page.click(this.stock_movement_button);
    await this.page.waitForSelector(this.breadcrumb_pergerakan_stok_link,{timeout:10000});
    await expect(this.page.locator(this.breadcrumb_pergerakan_stok_link)).toBeVisible({timeout:5000});
}

async searchProductAndClickStockMapping(product){
    await this.page.fill(this.keyword_search_field, await product.product_name);
    await this.page.locator(this.search_field).press('Enter');
    await this.page.click(this.product_list_product_action_button);
    await this.page.locator(this.product_list_action_stock_mapping).first().waitFor();
    await this.page.click(this.product_list_action_stock_mapping);
}

async firstProductClickStockMapping(product){
    product.product_name = await this.page.textContent(this.product_list_product_name+">> nth=0");
    product.product_sku = await this.page.textContent(this.product_list_product_sku+">> nth=0");
    product.product_available_stock = await this.page.textContent(this.product_list_available_stock+">> nth=0");
    console.log("product name= "+await product.product_name);
    console.log("product sku= "+await product.product_sku);
    console.log("product stok= "+await product.product_available_stock);
    await this.page.click(this.product_list_product_action_button+">> nth=0");
    await this.page.click(this.product_list_action_stock_mapping);
}

async validateBackToProductPage(product){
    await this.validateProductListPageStaticText();
    await this.validateTheProduct(product);
}

async productListClickProblemStockButton() {
    await this.page.locator(this.product_list_problem_stock_button).click();
}

async productListClickChannelAndStock(){
    await this.page.locator(this.channel_stock_setting).first().waitFor();
    await this.page.click(this.channel_stock_setting);
}

async productListClickPergerakanStock(){
    await this.page.click(this.stock_movement_button);
}

async productListTokopediaShopeeTiktok(){
    await this.page.locator(this.active_channel_title).first().waitFor();
    await expect(this.page.locator(this.active_channel_tokopedia)).toHaveText('Tokopedia');
    await expect(this.page.locator(this.active_channel_shopee)).toHaveText('Shopee');
    await expect(this.page.locator(this.active_channel_tiktok)).toHaveText('TikTok Shop');
}

async productListTokopediaOnly(){
    await this.page.locator(this.active_channel_title).first().waitFor();
    await expect(this.page.locator(this.active_channel_tokopedia)).toHaveText('Tokopedia');
    await expect(this.page.locator(this.active_channel_shopee)).not.toBeVisible();
    await expect(this.page.locator(this.active_channel_tiktok)).not.toBeVisible();
}

async productListShopeeOnly(){
    await this.page.locator(this.active_channel_title).first().waitFor();
    await expect(this.page.locator(this.active_channel_shopee)).toHaveText('Shopee');
    await expect(this.page.locator(this.active_channel_tokopedia)).not.toBeVisible();
    await expect(this.page.locator(this.active_channel_tiktok)).not.toBeVisible();
}

async productListTiktokOnly(){
    await this.page.locator(this.active_channel_title).first().waitFor();
    await expect(this.page.locator(this.active_channel_tiktok)).toHaveText('TikTok Shop');
    await expect(this.page.locator(this.active_channel_tokopedia)).not.toBeVisible();
    await expect(this.page.locator(this.active_channel_shopee)).not.toBeVisible();
}

async stockAllocationChanngeSuccess(){
    await expect(this.page.locator(this.stock_allocation_success_snackbar)).toHaveText('Berhasil update pengaturan channel!');
    await this.validateProductListPageStaticText();
}

async seeProblemStockMappingButton() {
    await this.page.log(this.error_stock_snackbar_stock_mapping_button).click({timeout:10000});
}

async accessSpecificStockMovement(product1){
    product1.product_name = await this.page.textContent(this.product_list_product_name+">>nth=2");
    product1.product_sku = await this.page.textContent(this.product_list_product_sku+">>nth=2");
    await this.page.click(this.product_list_product_action_button+">>nth=2");
    await this.page.locator(this.product_list_action_stock_movement).first().waitFor();
    await expect(this.page.locator(this.product_list_action_stock_movement)).toBeVisible();
    await expect(this.page.locator(this.product_list_action_stock_mapping)).toBeVisible();
    await this.page.click(this.product_list_action_stock_movement);
}

async accessAddProduct(){
    await this.page.click(this.create_new_entry);
    await this.page.locator(this.new_entry_popup_title).first().waitFor();
    await expect(this.page.locator(this.new_entry_popup_title)).toHaveText('Mau buat entri baru apa?');
    await expect(this.page.locator(this.new_entry_popup_continue)).not.toBeEnabled();
    await this.page.click(this.new_entry_popup_new_product);
    await expect(this.page.locator(this.new_entry_popup_continue)).toBeEnabled();
    await this.page.click(this.new_entry_popup_continue);
}

async accessSkuMappingPage(){
    await this.page.locator(this.total_product_action_button).first().waitFor();
    await this.page.click(this.total_product_action_button);
    await this.page.locator(this.total_product_sku_mapping).first().waitFor();
    await expect(this.page.locator(this.total_product_sku_mapping)).toHaveText('Pemetaan SKU');
    await this.page.click(this.total_product_sku_mapping);
}

async firstMMProductClickStockMapping(product1){
    product1.product_name = await this.page.textContent(this.product_list_product_name+">> nth=0");
    product1.product_sku = await this.page.textContent(this.product_list_product_sku+">> nth=0");
    product1.product_available_stock = await this.page.textContent(this.product_list_available_stock+">> nth=0");
    console.log("product name= "+await product1.product_name);
    console.log("product sku= "+await product1.product_sku);
    console.log("product stok= "+await product1.product_available_stock);
    await this.page.click(this.product_list_product_action_button+">> nth=0");
    await this.page.click(this.product_list_action_stock_mapping);
}

async productMMVariantClickStockMapping(product1){
    product1.product_name = await this.page.textContent(this.product_list_product_name+">> nth=3");
    product1.product_sku = await this.page.textContent(this.product_list_product_sku+">> nth=3");
    product1.product_available_stock = await this.page.textContent(this.product_list_available_stock+">> nth=3");
    console.log("product name= "+await product1.product_name);
    console.log("product sku= "+await product1.product_sku);
    console.log("product stok= "+await product1.product_available_stock);
    await this.page.click(this.product_list_product_action_button+">> nth=3");
    await this.page.click(this.product_list_action_stock_mapping);
}

async getProductStock(product){
    product.product_name = await this.page.textContent(this.product_list_product_name+">> nth=1");
    product.product_sku = await this.page.textContent(this.product_list_product_sku+">> nth=1");
    product.initial_stock = await this.page.textContent(this.product_list_available_stock+">> nth=1");
    const to_low_stock = parseInt(await product.initial_stock) -1;
    product.using_stock = to_low_stock.toString();
}

}

module.exports = {ManagementInventoryProductListPage};