const { expect } = require("@playwright/test");

/**
 * url ../
 */

class SalesDashboardPage {

constructor(page) {
    this.page = page;
    //locators
    //sidebar menu
    this.sales_dashboard_menu = '[data-cy="sidebar-Sales Dashboard"]';
    this.product_transaction_menu = '[data-cy="sidebar-Product Transaction"]';
    this.product_transaction_online_submenu = '[data-cy="sidebar-Product Transaction-Online"]';
    this.product_transaction_offline_submenu = '[data-cy="sidebar-Product Transaction-Offline"]';
    this.warehouse_menu = '[data-cy="sidebar-Warehouse"]';
    this.warehouse_overview_submenu = '[data-cy="sidebar-Warehouse-Overview"]';
    this.warehouse_inventory_by_qty_submenu = '[data-cy="sidebar-Warehouse-Inventory by Quantity"]';
    this.warehouse_inventory_by_amount_submenu = '[data-cy="sidebar-Warehouse-Inventory by Amount (RSP)"]';
    this.warehouse_ssr_submenu = '[data-cy="sidebar-Warehouse-Sales to Stock Ratio (SSR)"]';
    this.warehouse_fulfillment_sla_submenu = '[data-cy="sidebar-Warehouse-Fulfillment SLA"]';
    this.master_data_sku_menu = '[data-cy="sidebar-Master Data SKU"]';
    this.setting_menu = '[data-cy="sidebar-Settings"]';
}

async OpenSalesDashboardMenu() {
    await this.page.click(this.sales_dashboard_menu);
    await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/');
}

async OpenProductTransactionMenu() {
    await this.page.click(this.product_transaction_menu);
    await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/product-online');
}

async OpenProductTransactionOnlineSubmenu() {
    await this.page.click(this.product_transaction_online_submenu);
    await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/product-online');
}

async OpenProductTransactionOfflineSubmenu() {
    await this.page.click(this.product_transaction_offline_submenu);
    await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/product-offline');
}

async OpenWarehouseMenu() {
    await this.page.click(this.warehouse_menu);
    await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/warehouse');
}

async OpenWarehouseOverviewSubmenu() {
    await this.page.click(this.warehouse_overview_submenu);
    await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/warehouse');
}

async OpenWarehouseInventoryByQtySubmenu() {
    await this.page.click(this.warehouse_inventory_by_qty_submenu);
    await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/warehouse/quantity');
}

async OpenWarehouseInventoryByAmountSubmenu() {
    await this.page.click(this.warehouse_inventory_by_amount_submenu);
    await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/warehouse/amount');
}

async OpenWarehouseSSRSubmenu() {
    await this.page.click(this.warehouse_ssr_submenu);
    await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/warehouse/ssr');

}

async OpenWarehouseFulfillmentSLASubmenu() {
    await this.page.click(this.warehouse_fulfillment_sla_submenu);
    await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/warehouse/sla');

}

async OpenMasterDataSKUMenu() {
    await this.page.click(this.master_data_sku_menu);
    await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/sku');
}

async OpenSettingMenu() {
    await this.page.click(this.setting_menu);
    await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/setting');
}
}
module.exports = {SalesDashboardPage};
