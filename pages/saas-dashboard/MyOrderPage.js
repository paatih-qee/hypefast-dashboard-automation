const { expect } = require("@playwright/test");

class MyOrderPage {

constructor(page) {
    this.page = page;
    //locators
    this.no_marketplace_popup = '[data-testid="my-order__popup__no-marketplace-connection"]';
    this.goto_mp_connection_button = '[data-testid="my-order__button__goto-mp-connection"]'
    this.no_marketplace_popup_title = 'text="Belum ada toko online terkoneksi"';
    this.no_marketplace_popup_highlight = 'text="Koneksikan toko online untuk menampilkan order."';
    this.download_data_button = '[data-testid="my-order__button__download-data"]'
    this.sync_order_button = '[data-testid="my-order__button__sync-order"]'
    this.search_order_field = '[data-testid="my-order__field__search-order"]'
    this.packaging_speed_label = '[data-testid="my-order__text__packaging-speed__label"]'
    this.packaging_speed_value = '[data-testid="my-order__text__packaging-speed__value"]'
    this.packaging_speed_value = '[data-testid="my-order__text__packaging-speed__highlight"]'
    this.need_processing_label = '[data-testid="my-order__text__need-processing__label"]'
    this.need_processing_value = '[data-testid="my-order__text__need-processing__value"]'
    this.total_order_label = '[data-testid="my-order__text__total-order__label"]'
    this.total_order_label = '[data-testid="my-order__text__total-order__value"]'
    this.order_completed_label = '[data-testid="my-order__text__order-completed__label"]'
    this.order_completed_value = '[data-testid="my-order__text__order-completed__value"]'
    this.all_tab = '[data-testid="my-order__text__all-tab"]'
    this.new_order_tab = '[data-testid="my-order__text__new-order-tab"]'
    this.sent_tab = '[data-testid="my-order__text__sent-tab"]'
    this.finished_tab = '[data-testid="my-order__text__finished-tab"]'
    this.filter_icon = '[data-testid="my-order__icon__filter"]'
    this.sort_icon = '[data-testid="my-order__icon__sort"]'
    this.cancelled_tab = '[data-testid="my-order__text__cancelled-tab"]'
    this.waiting_for_payment_child_tab = '[data-testid="my-order__text__waiting-for-payment-child-tab"]'
    this.unprocessed_child_tab = '[data-testid="my-order__text__unprocessed-child-tab"]'
    this.set_delivery_child_tab = '[data-testid="my-order__text__set-delivery-child-tab"]'
    this.no_order_information = 'text="Belum ada order masuk."'
    this.my_order_page_header_title = '[data-testid="my-order__text__my-order-page-header-title"]'
    this.my_order_page_header_highlight = '[data-testid="my-order__text__my-order-page-header-highlight"]'
    this.order_list_status = '[data-testid="my-order__text__order-list-status"]'
    this.order_list_time = '[data-testid="my-order__text__order-list-time"]'
    this.order_list_orderid = '[data-testid="my-order__text__order-list-orderid"]'
    this.order_list_marketplace_name = '[data-testid="my-order__text__order-list-marketplace-name"]'
    this.order_list_marketplace_store_name = '[data-testid="my-order__text__order-list-marketplace-store-name"]'
    this.order_list_courier_name = '[data-testid="my-order__text__order-list--courier-name"]'
    this.order_list_product_name = '[data-testid="my-order__text__order-list-marketplace-product-name"]'
    this.order_list_product_variant_sku_label = '[data-testid="my-order__text__order-list--product-variant-sku__label"]'
    this.order_list_product_variant_sku_value = '[data-testid="my-order__text__order-list-product-variant-sku__value"]'
    this.order_list_product_variant_name = '[data-testid="my-order__text__order-list-product-variant-name"]'
    this.order_list_product_variant_price = '[data-testid="my-order__text__order-list-product-variant-price"]'
    this.order_list_product_variant_total = '[data-testid="my-order__text__order-list-product-variant-total"]'
    this.order_list_detail_order_base_button_text = '[data-testid="promotion__base_button_text__order-detail"]';
    this.order_list_product_order_price_label = '[data-testid="my-order__text__order-list--order-price__label"]'
    this.order_list_product_order_price_value = '[data-testid="my-order__text__order-list--order-price__value"]'
}

async verifyNoMPConnected() {
    await expect(this.page.locator(this.no_marketplace_popup)).toBeVisible();
    await expect(this.page.locator(this.no_marketplace_popup_title)).toBeVisible();
    await expect(this.page.locator(this.no_marketplace_popup_highlight)).toBeVisible();
    // Validate goto mp connection button working well
    await this.page.click(this.goto_mp_connection_button);
}

async verifyHeaderOrderPage() {
    // Verify title header on header page
    await expect(this.page.locator(this.my_order_page_header_title)).toHaveText("Order");
    await expect(this.page.locator(this.my_order_page_header_highlight)).toHaveText("Seluruh order dari toko online kamu.");
}

async verifyNoOrderInTheList() {
    // Verify title header on header page
    await this.verifyHeaderOrderPage();
    // Verify all content in the order page
    await expect(this.page.locator(this.download_data_button)).toBeDisabled();
    await expect(this.page.locator(this.sync_order_button)).toBeEnabled();
    await expect(this.page.locator(this.search_order_field)).toBeVisible();
    await expect(this.page.locator(this.packaging_speed_label)).toHaveText("Kecepatan Pengemasan");
    await expect(this.page.locator(this.packaging_speed_value)).toHaveText("Tidak ada data");
    await expect(this.page.locator(this.packaging_speed_val)).toHaveText("Semangat, kamu bisa lebih baik lagi!");
    await expect(this.page.locator(this.need_processing_label)).toHaveText("Butuh Diproses");
    await expect(this.page.locator(this.need_processing_value)).toHaveText("0");
    await expect(this.page.locator(this.total_order_label)).toHaveText("Total Order");
    await expect(this.page.locator(this.total_order_value)).toHaveText("0");
    await expect(this.page.locator(this.total_order_label)).toHaveText("Order Selesai");
    await expect(this.page.locator(this.total_order_value)).toHaveText("0");
    // Verify all tab is visible
    await expect(this.page.locator(this.all_tab)).toBeVisible();
    await expect(this.page.locator(this.new_order_tab)).toBeVisible();
    await expect(this.page.locator(this.sent_tab)).toBeVisible();
    await expect(this.page.locator(this.finished_tab)).toBeVisible();
    // Verify no order info
    await expect(this.page.locator(this.no_order_information)).toBeVisible();
}

async verifyOrderListOnlyDisplaySpesificMarketplace(marketplace_name) {
    let total_list = await this.page.locator(this.order_list_marketplace_name).count();
    if (total_list != 0) {
        for (let x = 0; x < total_list; x++)  {
            await expect(this.page.locator(this.order_list_marketplace_name).nth(x)).toHaveText(marketplace_name);
        }
    } else {
        await expect(this.page.locator(this.no_order_information)).toBeVisible();
    }
}

async verifyOrderListOnlyParticularStatus(...status) {
    await this.page.locator(this.order_list_status).first().waitFor();
    let total_status_order_list = await this.page.locator(this.order_list_status).count();
    // get product name in list
    let get_status = await this.getStatusInOrderList();
    // verify status in the list
    for (let x = 0; x < total_status_order_list; x++)  {
        let index = get_status.indexOf(await status[x]);
        await expect(this.page.locator(this.order_list_status).nth(index)).toContainText(await status[x]);
    }
}

async getStatusInOrderList(){
    let get_status = [];
    await this.page.locator(this.order_list_status).first().waitFor();
    let statusNumbers = await this.page.locator(this.order_list_status).count();
    // get status in the list order
    for (let i = 0; i < statusNumbers; i++)  {
        get_status.push(await this.page.locator(this.order_list_status).nth(i).textContent());
    }
    return get_status
}

async selectSpesificTab(tab) {
        if (tab == 'All'){
            await this.page.click(this.all_tab);
        } else if (tab == 'New Order'){
            await this.page.click(this.new_order_tab);
        } else if (tab == 'Sent'){
            await this.page.click(this.sent_tab);
        } else if (tab == 'Finished'){
            await this.page.click(this.finished_tab);
        } else if (tab == 'Cancelled'){
            await this.page.click(this.cancelled_tab);
        }
}

async selectSpesificChildTab(child_tab) {
    if (child_tab == 'Menunggu Pembayaran'){
        await this.page.click(this.waiting_for_payment_child_tab);
    } else if (child_tab == 'Belum Diproses'){
        await this.page.click(this.unprocessed_child_tab);
    } else if (child_tab == 'Atur Pengiriman'){
        await this.page.click(this.set_delivery_child_tab);
    }
}

async verifyProductName(marketplace_data, ...product) {
    await expect(this.page.locator(this.order_list_marketplace_name)).toHaveText(marketplace_data.marketplace_name)
    await expect(this.page.locator(this.order_list_marketplace_store_name)).toHaveText(marketplace_data.store_name)
    let total_product = product.length;
    let product_names = await this.getProductNameInList();
    for (let i = 0; i < total_product; i++)  {
        let index = product_names.indexOf(await product[i].name);
        await expect(this.page.locator(this.order_list_product_name).nth(index)).toHaveText(await product[i].name);
    }
}

async getProductNameInList(){
    let product_names = [];
    // get product name in list
    let productTotal = await this.page.locator(this.order_list_product_name).count();
    for (let i = 0; i < productTotal; i++)  {
        product_names.push(await this.page.locator(this.order_list_product_name).nth(i).textContent());
    }
    return product_names
}

async verifyProductVariantData(...variant) {
    let total_product_variant = variant.length;
    let product_variant_data = await this.getProductVariantNameInList();
    for (let i = 0; i < total_product_variant; i++)  {
        let index = product_variant_data.indexOf(await variant[i].name);
        await expect(this.page.locator(this.order_list_product_variant_name).nth(index)).toHaveText(await variant[i].name);
        await expect(this.page.locator(this.order_list_product_variant_sku_value).nth(index)).toHaveText(await variant[i].sku);
        await expect(this.page.locator(this.order_list_product_order_price_value).nth(index)).toHaveText(await variant[i].price);
        await expect(this.page.locator(this.order_list_product_variant_total).nth(index)).toHaveText(await variant[i].total);
    }
}

async getProductVariantNameInList(){
    let product_variant_data = [];
    // get product variant in list
    let variantTotal = await this.page.locator(this.order_list_product_variant_name).count();
    for (let i = 0; i < variantTotal; i++)  {
        product_variant_data.push(await this.page.locator(this.order_list_product_variant_name).nth(i).textContent());
    }
    return product_variant_names
}

}

module.exports = {MyOrderPage};
