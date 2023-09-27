const { expect } = require("@playwright/test");

class ManagementInventoryStockMovementDetailsPage {

    constructor(page) {
        this.page = page;
        this.movement_detail_title = '[data-testid="movement-detail__text__title"]';
        this.warehouse_title = '[data-testid="movement-detail__text__warehouse-title"]';
        this.warehouse_value = '[data-testid="movement-detail__text-field__warehouse-value"]';
        this.category_activity_title = '[data-testid="movement-detail__text__category-activity-title"]';
        // this.category_activity_value = '[data-testid="movement-detail__text__category-activity-value"]';
        this.category_activity_value = '[data-testid="movement-detail__text__category-activity-title"]~span';
        this.activity_date_title = '[data-testid="movement-detail__text__activity-date-title"]';
        this.activity_date_value = '[data-testid="movement-detail__text__activity-date"]';
        this.target_channel_title = '[data-testid="movement-detail__text__target-channel-title"]';
        this.target_channel_list_offline = '[data-testid="movement-detail__text__target-channel-offline"]';
        this.target_channel_list_tokopedia = '[data-testid="movement-detail__text__target-channel-tokopedia"]';
        this.target_channel_list_shopee = '[data-testid="movement-detail__text__target-channel-shopee"]';
        this.saving_notes_title = '[data-testid="movement-detail__text__saving-notes-title"]';
        this.saving_notes_value = '[data-testid="movement-detail__text_saving-notes"]';
        this.order_id_title = '[data-testid="movement-detail__text__order-id-title"]';
        this.order_id_value = '[data-testid="movement-detail__text_order-id-value"]';
        this.order_channel_title = '[data-testid="movement-detail__text__order-channel-title"]';
        this.order_channel_value = '[data-testid="movement-detail__text_order-channel-value"]';
        // product list
        this.product_list_product_name = '[data-testid="movement-detail-product-list__text__product-name"]';
        this.product_list_product_sku = '[data-testid="movement-detail-product-list__text__product-sku"]~span';
        this.product_list_available_stock = '[data-testid="movement-detail-product-list__field__available-stock"]';
        //this.product_list_modal_price = '[data-testid="movement-detail-product-list__field__cost-price"]';
        this.product_list_modal_price = '[data-testid="movement-detail-product-list__field__sales-price"]>span~span';
        this.product_list_sales_price = '[data-testid="movement-detail-product-list__field__sales-price"]';
        this.product_list_total_stock_in = '[data-testid="movement-detail-product-list__field__total-stock-in"]';
        this.product_list_total_stock_out = '[data-testid="movement-detail-product-list__field__total-stock-out"]';
        // this.product_list_total_modal_price = '[data-testid="movement-detail-product-list__field__total-cost-price"]';
        this.product_list_total_modal_price = '[data-testid="movement-detail-product-list__total-sales-price"]';
        this.product_list_total_cost_price = '[data-testid="movement-detail-product-list__total-cost-price"]';
        this.product_list_total_sales_price = '[data-testid="movement-detail-product-list__field__total-sales-price"]';
        this.product_list_available_variant = '[data-testid="movement-detail-product-list__text__available-variant"]';
        // variant level
        this.product_list_variant_name = '[data-testid="movement-detail-product-list__text__variant-name"]';
        //this.product_list_variant_sku = '[data-testid="movement-detail-product-list__text__variant-sku"]';
        this.product_list_variant_sku = '[data-testid="inventory-stock-movement__text__variant-sku"]';
        this.product_list_variant_available_stock = '[data-testid="movement-detail-product-list__field__variant-available-stock"]';
        //this.product_list_variant_modal_price = '[data-testid="movement-detail-product-list__field__variant-cost-price"]';
        this.product_list_variant_modal_price = '[data-testid="inventory-stock-movement__field__purchasing-price"]';
        this.product_list_variant_sales_price = '[data-testid="movement-detail-product-list__field__variant-sales-price"]';
        // this.product_list_variant_total_stock_in = '[data-testid="movement-detail-product-list__field__variant-total-stock-in"]';
        this.product_list_variant_total_stock_in = '[data-testid="inventory-stock-movement__text__variant-total-stock-in"]';
        this.product_list_variant_total_stock_out = '[data-testid="movement-detail-product-list__field__variant-total-stock-out"]';
        // this.product_list_variant_total_modal_price = '[data-testid="movement-detail-product-list__field__variant-total-cost-price"]';
        this.product_list_variant_total_modal_price = '[data-testid="inventory-stock-movement__text__variant-total-purchasing-price"]';
        this.product_list_variant_total_sales_price = '[data-testid="movement-detail-product-list__field__variant-total-sales-price"]';
        // footer
        this.back_button = '[data-testid="movement-detail__button__back"]';
    }

    async validateMovementDetailInitialPage() {
        await this.page.locator(this.movement_detail_title).first().waitFor();
        await expect(this.page.locator(this.movement_detail_title)).toHaveText('Detail Pergerakan Stok');
        await expect(this.page.locator(this.warehouse_title)).toHaveText('Gudang Penyimpanan');
        await expect(this.page.locator(this.category_activity_title)).toHaveText('Kategori Aktivitas');
        await expect(this.page.locator(this.activity_date_title)).toHaveText('Tanggal Aktivitas');
        await expect(this.page.locator(this.back_button)).toBeEnabled();
        await expect(this.page.locator(this.back_button)).toHaveText('Kembali');
    }

    async validateMovementDetailInfo(movement_info) {
        await expect(this.page.locator(this.movement_detail_title)).toHaveText('Detail Pergerakan Stok');
        await expect(this.page.locator(this.warehouse_value)).toHaveText('Gudang Toko');
        // await expect(this.page.locator(this.category_activity_value)).toHaveText(await movement_info.category_activity);
        // await expect(this.page.locator(this.activity_date_value)).toHaveText(await movement_info.activity_date); // Defect SAAS-4153
        // await expect(this.page.locator(this.saving_notes_value)).toHaveText(await movement_info.saving_notes); // Defect SAAS-4154
        await expect(this.page.locator(this.back_button)).toBeEnabled();
        await expect(this.page.locator(this.back_button)).toHaveText('Kembali');
    }

    async validateStockOutProductWithoutVariant(product) {
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product.product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product.product_sku);
        await expect(this.page.locator(this.product_list_modal_price)).toHaveText("Rp " + await product.cost_price);
        await expect(this.page.locator(this.product_list_total_modal_price)).toHaveText(await product.total_cost_price);
        await expect(this.page.locator(this.product_list_total_stock_out)).toHaveText(await product.total_stock_out);
    }

    async validateStockInProductWithVariant(product, ...product_variant) {
        await expect(this.page.locator(this.product_list_product_name)).toHaveText(await product.product_name);
        await expect(this.page.locator(this.product_list_product_sku)).toHaveText(await product.product_sku);
        //await expect(this.page.locator(this.product_list_total_cost_price)).toHaveText(await product.total_cost_price);
        //await expect(this.page.locator(this.product_list_total_stock_in)).toHaveText(await product.total_stock_in);
        await this.page.click(this.product_list_available_variant);
        await this.page.locator(this.product_list_variant_name + ">> nth=0").first().waitFor();
        let product_varian_names = await this.getProductVarianNameInList();
        for (let y = 0; y < product_variant.length; y++) {
            let index = product_varian_names.indexOf(await product_variant[y].variant_name);
            console.log("variant ke = " + y)
            await expect(this.page.locator(this.product_list_variant_name).nth(index)).toHaveText(await product_variant[y].variant_name);
            // await expect(this.page.locator(this.product_list_variant_sku).nth(index)).toHaveText(await product_variant[y].variant_sku);
            // await expect(this.page.locator(this.product_list_variant_total_stock_in).nth(index)).toHaveText(await product_variant[y].variant_total_stock_in);
            // await expect(this.page.locator(this.product_list_variant_modal_price).nth(index)).toHaveValue(await product_variant[y].variant_cost_price);
            // await expect(this.page.locator(this.product_list_variant_total_modal_price).nth(index)).toHaveText(await product_variant[y].variant_total_cost_price);
        }
    }

    async getProductVarianNameInList() {
        let product_varian_names = [];
        // get product varian name in list
        let productVariantNumbers = await this.page.locator(this.product_list_variant_name).count();
        for (let i = 0; i < productVariantNumbers; i++) {
            product_varian_names.push(await this.page.locator(this.product_list_variant_name).nth(i).textContent());
        }
        return product_varian_names
    }

    async validateDetailStockOutProduct(movement_info, product) {
        await this.validateMovementDetailInitialPage();
        await this.validateMovementDetailInfo(movement_info);
        await this.validateStockOutProductWithoutVariant(product);
    }

    async validateDetailStockInVariantProduct(movement_info, product, product_variant1, product_variant2) {
        await this.validateMovementDetailInitialPage();
        await this.validateMovementDetailInfo(movement_info);
        await this.validateStockInProductWithVariant(product, product_variant1, product_variant2)
    }

    async validateMMDetailStockInProduct(product1, product2) {
        await this.validateMovementDetailInitialPage();
        await this.validateMMStockInPembelian(product1, product2);
    }

    async validateDetailStockInProduct(...product) {
        await this.validateMovementDetailInitialPage();
        await this.validateStockInPembelian(...product);
    }

    async validateMMStockInPembelian(product1, product2) {
        const sku1 = await product1.product_sku.replace("SKU:", '');
        const sku2 = await product2.product_sku.replace("SKU:", '');
        await expect(this.page.locator(this.product_list_product_name + ">> nth=0")).toHaveText(await product1.product_name);
        await expect(this.page.locator(this.product_list_product_sku + ">> nth=0")).toHaveText(await sku1);
        //await expect(this.page.locator(this.product_list_modal_price+">> nth=0")).toHaveText("Rp "+await product1.cost_price);
        await expect(this.page.locator(this.product_list_total_cost_price + ">> nth=0")).toHaveText(await product1.total_cost_price);
        await expect(this.page.locator(this.product_list_total_stock_in + ">> nth=0")).toHaveText(await product1.total_stock_in);
        await expect(this.page.locator(this.product_list_product_name + ">> nth=1")).toHaveText(await product2.product_name);
        await expect(this.page.locator(this.product_list_product_sku + ">> nth=1")).toHaveText(sku2);
        //await expect(this.page.locator(this.product_list_modal_price+">> nth=1")).toHaveText("Rp "+await product2.cost_price);
        await expect(this.page.locator(this.product_list_total_cost_price + ">> nth=1")).toHaveText(await product2.total_cost_price);
        await expect(this.page.locator(this.product_list_total_stock_in + ">> nth=1")).toHaveText(await product2.total_stock_in);
    }

    async validateStockInPembelian(...product) {
        for (let a = 0; a < product.length; a++) {
            const sku = await product[a].product_sku.replace("SKU:", '');
            await expect(this.page.locator(this.product_list_product_name).nth(a)).toHaveText(await product[a].product_name);
            await expect(this.page.locator(this.product_list_product_sku).nth(a)).toHaveText(await sku);
        }
    }
}

module.exports = {ManagementInventoryStockMovementDetailsPage}
