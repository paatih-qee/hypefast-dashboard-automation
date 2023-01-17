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
}

}

module.exports = {MyOrderPage};
