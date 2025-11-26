const { expect } = require("@playwright/test");

class ManagementInventoryStockMovementPage{

constructor(page){
    this.page = page;
    this.stock_movement_title = '[data-testid="inventory-stock-movement__text__title"]';
    this.stock_movement_subtitle = '[data-testid="inventory-stock-movement__text__subtitle"]';
    this.add_stock_movement = '[data-testid="inventory-stock-movement__button__add-stock-movement"]';
    this.all_stock_movement_filter = '[data-testid="inventory-stock-movement__tab"]:nth-child(1)';
    this.stock_in_stock_movement_filter = '[data-testid="inventory-stock-movement__tab"]:nth-child(2)';
    this.stock_out_stock_movement_filter = '[data-testid="inventory-stock-movement__tab"]:nth-child(3)';
    this.all_stock_in_stock_movement_filter = '[data-testid="inventory-stock-movement__text__all-stock-in-filter"]';
    this.purchasing_stock_in_stock_movement_filter = '[data-testid="inventory-stock-movement__text__purchasing-stock-in-filter"]';
    this.returning_stock_in_stock_movement_filter = '[data-testid="inventory-stock-movement__text__returning-stock-in-filter"]';
    this.all_stock_out_stock_movement_filter = '[data-testid="inventory-stock-movement__text__all-stock-out-filter"]';
    this.selling_stock_out_stock_movement_filter = '[data-testid="inventory-stock-movement__text__selling-stock-out-filter"]';
    this.damage_and_lost_stock_out_stock_movement_filter = '[data-testid="inventory-stock-movement__text__damage-and-lost-stock-out-filter"]';
    // movement list
    this.stock_type_movement_list = '[data-testid="inventory-stock-movement__text__stock-type"]';
    this.stock_category_movement_list = '[data-testid="inventory-stock-movement__text__stock-category"]';
    this.activity_date_movement_list = '[data-testid="inventory-stock-movement__text__activity-date"]';
    this.total_product_movement_list = '[data-testid="inventory-stock-movement__text__total-product"]';
    this.see_detail_movement_list = '[data-testid="inventory-stock-movement__text-link__see-detail"]';
    this.channel_movement_list = '[data-testid="inventory-stock-movement__text__channel"]';
    this.movement_id_movement_list = '[data-testid="inventory-stock-movement__text__movement-id]';
    // product level
    this.product_name_movement_list = '[data-testid="inventory-stock-movement__text__product-name"]';
    this.product_sku_movement_list = '[data-testid="inventory-stock-movement__text__product-sku"]';
    this.saving_notes_movement_list = '[data-testid="inventory-stock-movement__text__saving-notes"]';
    this.total_stock_in_movement_list = '[data-testid="inventory-stock-movement__text__total-stock-in"]';
    this.total_stock_out_movement_list = '[data-testid="inventory-stock-movement__text__total-stock-out"]';
    this.cost_price_movement_list = '[data-testid="inventory-stock-movement__text__cost-price"]';
    this.total_cost_price_movement_list = '[data-testid="inventory-stock-movement__text__total-cost-price"]';
    this.selling_price_movement_list = '[data-testid="inventory-stock-movement__text__selling-price"]';
    this.total_selling_price_movement_list = '[data-testid="inventory-stock-movement__text__total-selling-price"]';
    this.purchasing_price_movement_list = '[data-testid="inventory-stock-movement__text__purchasing-price"]';
    this.purchasing_price_movement_s_list = '[data-testid="inventory-stock-movement__field__purchasing-price"]';
    this.total_purchasing_price_movement_list = '[data-testid="inventory-stock-movement__text__total-purchasing-price"]';
    this.expand_another_product_movement_list = '[data-testid="inventory-stock-movement__text__more-product"]';
    // variant level
    // this.available_variant_movement_list = '[data-testid="inventory-stock-movement__text__available-variant"]';
    this.available_variant_movement_list = '[data-testid="inventory-stock-movement__text__expand-another-product"]';
    this.variant_name_movement_list = '[data-testid="inventory-stock-movement__text__variant-name"]';
    this.variant_sku_movement_list = '[data-testid="inventory-stock-movement__text__variant-sku"]';
    this.variant_total_stock_in_movement_list = '[data-testid="inventory-stock-movement__text__variant-total-stock-in"]';
    this.variant_total_stock_out_movement_list = '[data-testid="inventory-stock-movement__text__variant-total-stock-out"]';
    this.variant_selling_price_movement_list = '[data-testid="inventory-stock-movement__text__variant-selling-price"]';
    this.variant_total_selling_price_movement_list = '[data-testid="inventory-stock-movement__text__variant-total-selling-price"]';
    this.variant_purchasing_price_movement_list = '[data-testid="inventory-stock-movement__text__variant-purchasing-price"]';
    this.variant_total_purchasing_price_movement_list = '[data-testid="inventory-stock-movement__text__variant-total-purchasing-price"]';
    // stock movement popup
    this.stock_movement_popup_title = '[data-testid="stock-movement-popup__text__title"]';
    this.stock_movement_popup_stock_in_content = '[data-testid="stock-movement-popup__text__stock-in-content"]';
    this.stock_movement_popup_stock_in_subcontent = '[data-testid="stock-movement-popup__text__stock-in-subcontent"]';
    this.stock_movement_popup_stock_out_content = '[data-testid="stock-movement-popup__text__stock-out-content"]';
    this.stock_movement_popup_stock_out_subcontent = '[data-testid="stock-movement-popup__text__stock-out-subcontent"]';
    this.stock_movement_popup_cancel = '[data-testid="stock-movement-popup__button__cancel"]';
    this.stock_movement_popup_continue = '[data-testid="stock-movement-popup__button__continue"]';
    // search and filter
    this.stock_movement_search_keyword = '[data-testid="inventory-stock-movementfield__keyword-search"]';
    this.not_found_data = '[data-testid="inventory-stock-movementtext__search-not-found"]';
    this.stock_movement_filter = '[data-testid="stock-movement-filter-modal__button__open-modal"]';
    // filter popup
    this.popup_filter_title = '[data-testid="stock-movement-filter-modal__text__title"]';
    this.popup_filter_reset = '[data-testid="stock-movement-filter-modal__button__secondary"]';
    this.popup_filter_apply = '[data-testid="stock-movement-filter-modal__button__primary"]';
    this.popup_end_date_error = '[data-testid="undefined__error"]';
    this.popup_close_icon = '[data-testid="__close"]';
    this.popup_start_date = '[data-testid="stock-movement-filter-modal__start_date-input"]';
    this.popup_end_date = '[data-testid="stock-movement-filter-modal__end_date-input"]';
    this.stock_movement_button = '[data-testid="stock-see-stock-movement__text__title"]';
}

async stockMovementPageStaticText(){
    await this.page.waitForSelector(this.stock_movement_title,{timeout:10000});
    await expect(this.page.locator(this.stock_movement_title)).toHaveText('Pergerakan Stok');
    await expect(this.page.locator(this.stock_movement_subtitle)).toHaveText('Seluruh pergerakan stok masuk dan stok keluar produk-produkmu.');
    await expect(this.page.locator(this.all_stock_movement_filter)).toHaveText('Semua');
    await expect(this.page.locator(this.stock_in_stock_movement_filter)).toHaveText('Stok Masuk');
    await expect(this.page.locator(this.stock_out_stock_movement_filter)).toHaveText('Stok Keluar');
    await expect(this.page.locator(this.add_stock_movement)).toBeEnabled();
}

async validateClickStockInFilter(){
    await this.page.click(this.stock_in_stock_movement_filter);
    await this.page.locator(this.all_stock_in_stock_movement_filter).first().waitFor();
    await expect(this.page.locator(this.all_stock_in_stock_movement_filter)).toBeEnabled();
    await expect(this.page.locator(this.returning_stock_in_stock_movement_filter)).toBeEnabled();
    await expect(this.page.locator(this.purchasing_stock_in_stock_movement_filter)).toBeEnabled();
}

async validateClickStockOutFilter(){
    await this.page.locator(this.all_stock_movement_filter).first().waitFor();
    await this.page.click(this.stock_out_stock_movement_filter);
    await this.page.locator(this.all_stock_out_stock_movement_filter).first().waitFor();
    await expect(this.page.locator(this.all_stock_out_stock_movement_filter)).toBeEnabled();
    await expect(this.page.locator(this.selling_stock_out_stock_movement_filter)).toBeEnabled();
    await expect(this.page.locator(this.damage_and_lost_stock_out_stock_movement_filter)).toBeEnabled();
}

async validateProductStockInPembelian(product){
    await expect(this.page.locator(this.stock_type_movement_list+">> nth=0")).toHaveText("Stok Masuk");
    await expect(this.page.locator(this.stock_category_movement_list+">> nth=0")).toHaveText("Pembelian");
    product.product_name = await this.page.textContent(this.product_name_movement_list+">> nth=0");
    product.product_sku = await this.page.textContent(this.product_sku_movement_list+">> nth=0");
    product.total_stock_in = await this.page.textContent(this.total_product_movement_list+">> nth=0");
    product.initial_cost_price = await this.page.textContent(this.purchasing_price_movement_list+">> nth=0");
    product.total_cost_price = await this.page.textContent(this.total_purchasing_price_movement_list+">> nth=0");
}

async validateProductStockInPengembalian(product){
    await expect(this.page.locator(this.stock_type_movement_list+">> nth=0")).toHaveText("Stok Masuk");
    await expect(this.page.locator(this.stock_category_movement_list+">> nth=0")).toHaveText("Pengembalian");
    product.product_name = await this.page.textContent(this.product_name_movement_list+">> nth=0");
    product.product_sku = await this.page.textContent(this.product_sku_movement_list+">> nth=0");
    product.total_stock_in = await this.page.textContent(this.total_product_movement_list+">> nth=0");
    product.initial_cost_price = await this.page.textContent(this.purchasing_price_movement_list+">> nth=0");
    product.total_cost_price = await this.page.textContent(this.total_purchasing_price_movement_list+">> nth=0");
}

async getProductVarianNameInList(){
    let product_varian_names = [];
    // get product varian name in list
    let productVariantNumbers = await this.page.locator(this.variant_name_movement_list).count();
    for (let i = 0; i < productVariantNumbers; i++)  {
        product_varian_names.push(await this.page.locator(this.variant_name_movement_list).nth(i).textContent());
    }
    return product_varian_names
}

async validatePembelianProductWithVariantStockMovement(product, ...product_variant){
    await expect(this.page.locator(this.stock_type_movement_list+">> nth=0")).toHaveText("Stok Masuk");
    await expect(this.page.locator(this.stock_category_movement_list+">> nth=0")).toHaveText("Pembelian");
    await expect(this.page.locator(this.product_name_movement_list+">> nth=0")).toHaveText(product.product_name);
    //await expect(this.page.locator(this.product_sku_movement_list+">> nth=0")).toHaveText(product.product_sku); // Low defect SAAS-3869
    // click expand variant
    await this.page.click(this.available_variant_movement_list);
    await this.page.locator(this.variant_name_movement_list).first().waitFor();
    let product_varian_names = await this.getProductVarianNameInList();
    for (let y = 0; y < product_variant.length; y++) {
        let index = product_varian_names.indexOf(await product_variant[y].variant_name);
        await expect(this.page.locator(this.variant_name_movement_list).nth(index)).toHaveText(await product_variant[y].variant_name);
        await expect(this.page.locator(this.variant_sku_movement_list).nth(index)).toHaveText("SKU: " +await product_variant[y].variant_sku);
        await expect(this.page.locator(this.variant_total_stock_in_movement_list).nth(index)).toHaveText(await product_variant[y].variant_total_stock_in);
        // await expect(this.page.locator(this.variant_purchasing_price_movement_list).nth(index)).toHaveText(await product_variant[y].variant_modal_price); // missing test-id
        //await expect(this.page.locator(this.variant_total_purchasing_price_movement_list).nth(index)).toHaveText(await product_variant[y].variant_total_modal_price);
        await expect(this.page.locator(this.variant_total_purchasing_price_movement_list).nth(index)).toHaveText(await product_variant[y].variant_total_cost_price);
    }
    // await expect(this.page.locator(this.total_purchasing_price_movement_list+">> nth=0")).toHaveText(await product.product_total_cost_price); // Defect SAAS-3866
    // click expand variant
    await this.page.click(this.available_variant_movement_list);
}

async validateDamageAndLostProductStockMovement(movement_info,product){
    await expect(this.page.locator(this.stock_type_movement_list+">> nth=0")).toHaveText("Stok Keluar");
    await expect(this.page.locator(this.stock_category_movement_list+">> nth=0")).toHaveText("Barang Rusak atau Hilang");
    await expect(this.page.locator(this.product_name_movement_list+">> nth=0")).toHaveText(await product.product_name);
    const product_sku = await this.page.textContent(this.product_sku_movement_list+">> nth=0");
    product.product_sku = product_sku.replace("SKU: ",'');
    var activity = await this.page.textContent(this.activity_date_movement_list+">> nth=0");
    movement_info.activity_date = activity.replace(' WIB','');
    //await expect(this.page.locator(this.product_sku_movement_list+">> nth=0")).toHaveText(product.product_sku);
    await expect(this.page.locator(this.total_stock_out_movement_list+">> nth=0")).toHaveText(await product.total_stock_out);
    //await expect(this.page.locator(this.selling_price_movement_list+">> nth=0")).toHaveText(product.cost_price); //missing test-ID
    await expect(this.page.locator(this.total_purchasing_price_movement_list+">> nth=0")).toHaveText(await product.total_cost_price); // defect SAAS-3866
    // await this.page.click(this.available_variant_movement_list+">> nth=0"); // missing test-ID
    // await expect(this.page.locator(this.variant_name_movement_list+">> nth=0")).not.toHaveText(await product.product_name); // defect SAAS-3867
}

async validateDamageAndLostProductWithVariantStockMovement(product, ...product_variant){
    await expect(this.page.locator(this.stock_type_movement_list+">> nth=0")).toHaveText("Stok Keluar");
    await expect(this.page.locator(this.stock_category_movement_list+">> nth=0")).toHaveText("Barang Rusak atau Hilang");
    await expect(this.page.locator(this.product_name_movement_list+">> nth=0")).toHaveText(product.product_name);
    // await expect(this.page.locator(this.product_sku_movement_list+">> nth=0")).toHaveText(product.product_sku); // defect saas-3869
    // click expand variant
    await this.page.click(this.available_variant_movement_list);
    await this.page.locator(this.variant_name_movement_list).first().waitFor();
    let product_varian_names = await this.getProductVarianNameInList();
    for (let y = 0; y < product_variant.length; y++) {
        let index = product_varian_names.indexOf(await product_variant[y].variant_name);
        await expect(this.page.locator(this.variant_name_movement_list).nth(index)).toHaveText(await product_variant[y].variant_name);
        await expect(this.page.locator(this.variant_sku_movement_list).nth(index)).toHaveText("SKU: "+await product_variant[y].variant_sku);
        await expect(this.page.locator(this.variant_total_stock_out_movement_list).nth(index)).toHaveText(await product_variant[y].variant_total_stock_out);
        //await expect(this.page.locator(this.variant_selling_price_movement_list).nth(index)).toHaveText("Rp "+await product_variant[y].variant_cost_price); //missing test-id
        //await expect(this.page.locator(this.variant_total_selling_price_movement_list).nth(index)).toHaveText(await product_variant[y].variant_total_cost_price);  // missing test-id  
        await expect(this.page.locator(this.variant_total_purchasing_price_movement_list).nth(index)).toHaveText(await product_variant[y].variant_total_cost_price);    
    }
    // click expand variant
    await this.page.click(this.available_variant_movement_list);
}

async validateProductStockoutDamageAndLost(product){
    await expect(this.page.locator(this.stock_type_movement_list+">> nth=0")).toHaveText("Stok Keluar");
    await expect(this.page.locator(this.stock_category_movement_list+">> nth=0")).toHaveText("Barang Rusak atau Hilang");
    product.product_name = await this.page.textContent(this.product_name_movement_list+">> nth=0");
    product.product_sku = await this.page.textContent(this.product_sku_movement_list+">> nth=0");
    product.total_stock_out = await this.page.textContent(this.total_stock_out_movement_list+">> nth=0");
    product.initial_selling_price = await this.page.textContent(this.selling_price_movement_list+">> nth=0");
    product.total_selling_price = await this.page.textContent(this.total_selling_price_movement_list+">> nth=0");
}

async validateProductStockOutSelling(product){
    await expect(this.page.locator(this.stock_type_movement_list+">> nth=0")).toHaveText("Stok Masuk");
    await expect(this.page.locator(this.stock_category_movement_list+">> nth=0")).toHaveText("Penjualan");
    product.product_name = await this.page.textContent(this.product_name_movement_list+">> nth=0");
    product.product_sku = await this.page.textContent(this.product_sku_movement_list+">> nth=0");
    product.total_stock_out = await this.page.textContent(this.total_stock_out_movement_list+">> nth=0");
    product.initial_selling_price = await this.page.textContent(this.selling_price_movement_list+">> nth=0");
    product.total_selling_price = await this.page.textContent(this.total_selling_price_movement_list+">> nth=0");
}

async validateStockInFilter(product){
    await this.validateClickStockInFilter();
    await this.page.click(this.purchasing_stock_in_stock_movement_filter);
    await this.validateProductStockInPembelian(product);
    await this.page.click(this.returning_stock_in_stock_movement_filter);
    await this.validateProductStockInPengembalian(product);
}

async validateStaticStockInFilter(){
    await this.validateClickStockInFilter();
    await expect(this.page.locator(this.all_stock_in_stock_movement_filter)).toHaveAttribute('aria-current', 'true');
    await expect(this.page.locator(this.purchasing_stock_in_stock_movement_filter)).toHaveAttribute('aria-current', 'false');
    await expect(this.page.locator(this.returning_stock_in_stock_movement_filter)).toHaveAttribute('aria-current', 'false');
    await this.page.click(this.purchasing_stock_in_stock_movement_filter);
    await expect(this.page.locator(this.purchasing_stock_in_stock_movement_filter)).toHaveAttribute('aria-current', 'true');
    await this.page.click(this.returning_stock_in_stock_movement_filter);
    await expect(this.page.locator(this.returning_stock_in_stock_movement_filter)).toHaveAttribute('aria-current', 'true');
}

async validateStockOutFilter(product){
    await this.validateClickStockOutFilter();
    await this.page.click(this.damage_and_lost_stock_out_stock_movement_filter);
    await this.validateProductStockoutDamageAndLost(product);
    await this.page.click(this.selling_stock_out_stock_movement_filter);
    await this.validateProductStockOutSelling(product);
}

async validateStaticStockOutFilter(product){
    await this.validateClickStockOutFilter();
    await expect(this.page.locator(this.all_stock_out_stock_movement_filter)).toHaveAttribute('aria-current', 'true');
    await expect(this.page.locator(this.damage_and_lost_stock_out_stock_movement_filter)).toHaveAttribute('aria-current', 'false');
    await expect(this.page.locator(this.selling_stock_out_stock_movement_filter)).toHaveAttribute('aria-current', 'false');
    await this.page.click(this.damage_and_lost_stock_out_stock_movement_filter);
    await expect(this.page.locator(this.damage_and_lost_stock_out_stock_movement_filter)).toHaveAttribute('aria-current', 'true');
    await this.page.click(this.selling_stock_out_stock_movement_filter);
    await expect(this.page.locator(this.selling_stock_out_stock_movement_filter)).toHaveAttribute('aria-current', 'true');
}

async validateNewMovementPopUp(){
    await this.page.locator(this.stock_movement_popup_title).first().waitFor();
    await expect(this.page.locator(this.stock_movement_popup_title)).toHaveText('Pergerakan Stok Baru');
    await expect(this.page.locator(this.stock_movement_popup_stock_in_content)).toHaveText('Stok Masuk');
    await expect(this.page.locator(this.stock_movement_popup_stock_in_subcontent)).toHaveText('Segala kegiatan yang menambah jumlah stok.');
    await expect(this.page.locator(this.stock_movement_popup_stock_out_content)).toHaveText('Stok Keluar');
    await expect(this.page.locator(this.stock_movement_popup_stock_out_subcontent)).toHaveText('Segala kegiatan yang mengurangi jumlah stok.');
}

async validateStockInPembelianWithVariant(product, product_variant1, product_variant2){
    await this.validateClickStockInFilter();
    await this.page.click(this.purchasing_stock_in_stock_movement_filter);
    await this.validatePembelianProductWithVariantStockMovement(product, product_variant1, product_variant2);
}

async stockMovementClickStockIn(){
    await this.stockMovementPageStaticText();
    await this.page.click(this.add_stock_movement);
    await this.validateNewMovementPopUp();
    await this.page.click(this.stock_movement_popup_stock_in_content);
    await this.validateNewMovementPopUp();
    await this.page.click(this.stock_movement_popup_continue);
}

async stockMovementClickStockOut(){
    await this.stockMovementPageStaticText();
    await this.page.click(this.add_stock_movement);
    await this.validateNewMovementPopUp();
    await this.page.click(this.stock_movement_popup_stock_out_content);
    await this.validateNewMovementPopUp();
    await this.page.click(this.stock_movement_popup_continue);
}

async validateStockOutProductDamageAndLost(movement_info,product){
    await this.validateClickStockOutFilter();
    await this.page.click(this.damage_and_lost_stock_out_stock_movement_filter);
    await this.validateDamageAndLostProductStockMovement(movement_info,product);
}

async stockMovementClickLihatDetail(){
    await this.page.click(this.see_detail_movement_list+">> nth=0");
}

async validateStockOutDamageLostWithVariant(product, product_variant1, product_variant2){
    await this.validateClickStockOutFilter();
    await this.page.click(this.damage_and_lost_stock_out_stock_movement_filter);
    await this.validateDamageAndLostProductWithVariantStockMovement(product, product_variant1, product_variant2);
}

async validateStockOutMoreProduct(product,movement){
    await expect(this.page.locator(this.stock_type_movement_list+">> nth=0")).toHaveText("Stok Keluar");
    await expect(this.page.locator(this.stock_category_movement_list+">> nth=0")).toHaveText("Barang Rusak atau Hilang");
    movement.total_product = await this.page.textContent(this.total_product_movement_list+">> nth=0");
    // because link text is xx product, xx is equal to total product minus by 3
    const tot_prod = parseInt(await movement.total_product) - 3;
    console.log("total produk = " +tot_prod);
    await expect(this.page.locator(this.see_detail_movement_list+">> nth=0")).toHaveText("Lihat Detail");
    await expect(this.page.locator(this.expand_another_product_movement_list+">> nth=0")).toHaveText("Lihat "+tot_prod+" Produk Lainnya"); // defect saas-3868
}

async validateFiveProductStockOut(product,movement){
    await this.stockMovementPageStaticText();
    await this.validateClickStockOutFilter();
    await this.page.click(this.damage_and_lost_stock_out_stock_movement_filter);
    await this.validateStockOutMoreProduct(product,movement);
}

async stockMovementMMAccessStockInPembelian(product1, product2){
    await this.stockMovementPageStaticText();
    await this.validateClickStockInFilter();
    await this.page.click(this.purchasing_stock_in_stock_movement_filter);
    await this.validateMMProductStockInPembelian(product1, product2);
}

async stockMovementAccessStockInPembelian(...product){
    await this.stockMovementPageStaticText();
    await this.validateClickStockInFilter();
    await this.page.click(this.purchasing_stock_in_stock_movement_filter);
    await this.validateProductStockInPembelianUsability(...product);
}

async validateMMProductStockInPembelian(product1, product2){
    await expect(this.page.locator(this.stock_type_movement_list+">> nth=0")).toHaveText("Stok Masuk");
    await expect(this.page.locator(this.stock_category_movement_list+">> nth=0")).toHaveText("Pembelian");
    product1.product_name = await this.page.textContent(this.product_name_movement_list+">> nth=0");
    product1.product_sku = await this.page.textContent(this.product_sku_movement_list+">> nth=0");
    product1.total_stock_in = await this.page.textContent(this.total_stock_in_movement_list+">> nth=0");
    product1.initial_cost_price = await this.page.inputValue(this.purchasing_price_movement_s_list+">> nth=0");
    product1.total_cost_price = await this.page.textContent(this.total_purchasing_price_movement_list+">> nth=0");
    product2.product_name = await this.page.textContent(this.product_name_movement_list+">> nth=1");
    product2.product_sku = await this.page.textContent(this.product_sku_movement_list+">> nth=1");
    product2.total_stock_in = await this.page.textContent(this.total_stock_in_movement_list+">> nth=1");
    product2.initial_cost_price = await this.page.inputValue(this.purchasing_price_movement_s_list+">> nth=1");
    product2.total_cost_price = await this.page.textContent(this.total_purchasing_price_movement_list+">> nth=1");
}

async validateProductStockInPembelianUsability(...product){
    for (let a = 0; a < product.length; a++) {
        await expect(this.page.locator(this.stock_type_movement_list).nth(a)).toHaveText("Stok Masuk");
        await expect(this.page.locator(this.stock_category_movement_list).nth(a)).toHaveText("Pembelian");
        await expect (this.page.locator(this.product_name_movement_list).nth(a)).toBeVisible();
        await expect (this.page.locator(this.product_sku_movement_list).nth(a)).toBeVisible();
        await expect (this.page.locator(this.total_stock_in_movement_list).nth(a)).toBeVisible();
        await expect (this.page.locator(this.purchasing_price_movement_s_list).nth(a)).toBeVisible();
        await expect (this.page.locator(this.total_purchasing_price_movement_list).nth(a)).toBeVisible();
    }
}

async stockMovementMMAccessStockInPembelianVariant(product, product_variant1, product_variant2, product_variant3, product_variant4){
    await this.acceessToStockMovement();
    await this.validateClickStockInFilter();
    await this.page.click(this.purchasing_stock_in_stock_movement_filter);
    await this.validateMMProductStockInPembelianVariant(product, product_variant1, product_variant2, product_variant3, product_variant4);
}

async validateMMProductStockInPembelianVariant(product, ...product_variant){
    await expect(this.page.locator(this.stock_type_movement_list+">> nth=0")).toHaveText("Stok Masuk");
    await expect(this.page.locator(this.stock_category_movement_list+">> nth=0")).toHaveText("Pembelian");
    product.product_name = await this.page.textContent(this.product_name_movement_list+">> nth=0");
    product.product_sku = await this.page.textContent(this.product_sku_movement_list+">> nth=0");
    product.total_stock_in = await this.page.textContent(this.total_stock_in_movement_list+">> nth=0");
    product.initial_cost_price = await this.page.textContent(this.purchasing_price_movement_list+">> nth=0");
    product.total_cost_price = await this.page.textContent(this.total_purchasing_price_movement_list+">> nth=0");
    
    await this.page.click(this.available_variant_movement_list);
    await this.page.locator(this.variant_name_movement_list).first().waitFor();
    let product_varian_names = await this.getProductVarianNameInList();
    for (let y = 0; y < product_variant.length; y++) {
        let index = product_varian_names.indexOf(await product_variant[y].variant_name);
        await expect(this.page.locator(this.variant_name_movement_list).nth(index)).toHaveText(await product_variant[y].variant_name);
        await expect(this.page.locator(this.variant_sku_movement_list).nth(index)).toHaveText("SKU: " +await product_variant[y].variant_sku);
        await expect(this.page.locator(this.variant_total_stock_in_movement_list).nth(index)).toHaveText(await product_variant[y].variant_total_stock_in);
        product_variant[y].initial_cost_price = await this.page.inputValue(this.purchasing_price_movement_s_list+">> nth="+index);
        product_variant[y].total_cost_price = await this.page.textContent(this.total_purchasing_price_movement_list+">> nth="+index);
        console.log(product_variant[y].variant_name+" "+product_variant[y].variant_sku+" "+product_variant[y].initial_cost_price);
    }
     
}

async searchMovementNameAndValidate(...product){
    await expect(this.page.locator(this.stock_movement_search_keyword)).toBeVisible();
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.stock_movement_search_keyword,await product[x].product_name);
        await this.page.keyboard.press('Enter');
        try {
            await expect(this.page.locator(this.product_name_movement_list).nth(0)).toHaveText(await product[x].product_name);
            console.log("one time search");
        } catch (error) {
            await this.page.fill(this.stock_movement_search_keyword,await product[x].product_name);
            await this.page.keyboard.press('Enter');
            console.log("re-search");
        }
        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.product_name_movement_list).nth(0)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_sku_movement_list).nth(0)).toHaveText('SKU: ' +await product[x].product_sku);
    }
}

async searchMovementSkuAndValidate(...product){
    await expect(this.page.locator(this.stock_movement_search_keyword)).toBeVisible();
    for (let x = 0; x < product.length; x++)  {
        await this.page.fill(this.stock_movement_search_keyword,await product[x].product_sku);
        await this.page.keyboard.press('Enter');
        try {
            await expect(this.page.locator(this.product_sku_movement_list).nth(0)).toHaveText(await product[x].product_sku);
            console.log("one time search");
        } catch (error) {
            await this.page.fill(this.stock_movement_search_keyword,await product[x].product_sku);
            await this.page.keyboard.press('Enter');
            console.log("re-search");
        }
        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.product_name_movement_list).nth(0)).toHaveText(await product[x].product_name);
        await expect(this.page.locator(this.product_sku_movement_list).nth(0)).toHaveText('SKU: ' +await product[x].product_sku);
    }
}

async searchMovementNotFound(){
    await expect(this.page.locator(this.stock_movement_search_keyword)).toBeVisible();
    await this.page.fill(this.stock_movement_search_keyword,'rrrr');
    await this.page.keyboard.press('Enter');
    await expect(this.page.locator(this.not_found_data)).toHaveText('Maaf, tidak ada hasil sesuai filter.Ubah filtermu untuk menampilkan data.');
}
/*
    
    
    
    popup_end_date_error 
    popup_close_icon 
    popup_start_date
    popup_start_date
 */

async validateFilterMovement(){
    await expect(this.page.locator(this.stock_movement_filter)).toBeVisible();
    await this.page.click(this.stock_movement_filter);
    await expect(this.page.locator(this.popup_filter_title)).toBeVisible({timeout:10000});
    await expect(this.page.locator(this.popup_filter_apply)).toBeDisabled();
    await expect(this.page.locator(this.popup_filter_reset)).toBeEnabled();
    await expect(this.page.locator(this.popup_filter_reset)).toBeVisible();
    await expect(this.page.locator(this.popup_end_date)).toBeVisible();
    await expect(this.page.locator(this.popup_start_date)).toBeVisible();
    await this.page.click(this.popup_close_icon);
    await expect(this.page.locator(this.popup_filter_title)).not.toBeVisible({timeout:10000});
}

async validateFilterEmptyEnd(){
    await this.page.click(this.stock_movement_filter);
    await expect(this.page.locator(this.popup_filter_title)).toBeVisible({timeout:10000});
    await this.page.fill(this.stock_movement_search_keyword,await product[x].product_name);
}

async acceessToStockMovement(){
    await this.page.waitForSelector(this.stock_movement_button,{timeout:10000});
    await this.page.click(this.stock_movement_button);
    await this.stockMovementPageStaticText();
}

async validateStockInPembelianData(product, stock_movement_data){
    await this.page.waitForTimeout(2000);
    await this.page.waitForSelector(this.stock_type_movement_list, { state: 'visible' });

    await expect(this.page.locator(this.stock_type_movement_list+">> nth=0")).toHaveText("Stok Masuk");
    await expect(this.page.locator(this.stock_category_movement_list+">> nth=0")).toHaveText("Pembelian");

    const product_name = await this.page.textContent(this.product_name_movement_list+">> nth=0");
    console.log("product name: " + product_name);
    expect(product_name).toBe(product.product_name);

    const stock_in = await this.page.textContent(this.total_stock_in_movement_list+">> nth=0");
    console.log("stock in: " + stock_in);
    expect(stock_in).toBe(stock_movement_data.stock_in);

    const catatan_stock_movement = await this.page.textContent(this.saving_notes_movement_list+">> nth=0");
    console.log("catatan: " + catatan_stock_movement);
    expect(catatan_stock_movement).toBe(stock_movement_data.catatan);
}

}

module.exports = {ManagementInventoryStockMovementPage}