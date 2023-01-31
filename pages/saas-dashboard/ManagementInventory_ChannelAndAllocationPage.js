const { expect } = require("@playwright/test");

class ManagementInventoryChannelAndStockAllocationPage {

constructor(page) {
    this.page = page;
    this.channel_and_stock_allocation_title = '[data-testid="inventory-channel-and-stock__text__title"]';
    this.channel_and_stock_allocation_subtitle = '[data-testid="inventory-channel-and-stock___text__subtitle"]';
    this.see_stock_mapping_button = '[data-testid="inventory-channel-and-stock___button__stock-mapping"]';
    // tab setting
    this.channel_setting_tab = '[data-testid="inventory-channel-and-stock___tab__channel-setting"]';
    this.min_stock_setting_tab = '[data-testid="inventory-channel-and-stock___tab__min-stock-setting"]';
    // channel setting tab
    this.daftar_channel_title = '[data-testid="inventory-channel-and-stock___text__daftar-channel-title"]';
    this.semua_filter = '[data-testid="inventory-channel-and-stock___button__semua"]';
    this.online_filter = '[data-testid="inventory-channel-and-stock___button__online"]';
    this.offline_filter = '[data-testid="inventory-channel-and-stock___button__offline"]';
    this.add_new_connection_button = '[data-testid="inventory-channel-and-stock___button__add-new-connection"]';
    this.offline_channel_name = '[data-testid="inventory-channel-and-stock___text__offline-channel-name"]';
    this.tokopedia_channel_name = '[data-testid="inventory-channel-and-stock___text__tokopedia-channel-name"]';
    this.shopee_channel_name = '[data-testid="inventory-channel-and-stock___text__shopee-channel-name"]';
    this.tiktok_channel_name = '[data-testid="inventory-channel-and-stock___text__tiktok-channel-name"]';
    this.offline_channel_type = '[data-testid="inventory-channel-and-stock___text__offline-channel-type"]';
    this.tokopedia_channel_type = '[data-testid="inventory-channel-and-stock___text__tokopedia-channel-type"]';
    this.shopee_channel_type = '[data-testid="inventory-channel-and-stock___text__shopee-channel-type"]';
    this.tiktok_channel_type = '[data-testid="inventory-channel-and-stock___text__tiktok-channel-type"]';
    this.offline_channel_allocation = '[data-testid="inventory-channel-and-stock___text__offline-channel-allocation"]';
    this.tokopedia_channel_allocation = '[data-testid="inventory-channel-and-stock___text__tokopedia-channel-allocation"]';
    this.shopee_channel_allocation = '[data-testid="inventory-channel-and-stock___text__shopee-channel-allocation"]';
    this.tiktok_channel_allocation = '[data-testid="inventory-channel-and-stock___text__tiktok-channel-allocation"]';
    // cancel and save button
    this.cancel_button = '[data-testid="inventory-channel-and-stock__button__cancel]';
    this.save_button = '[data-testid="inventory-channel-and-stock__button__save]';
}

async validateChannelAndAllocationStaticPage(){
    await this.page.locator(this.channel_stock_setting).first().waitFor();
    await expect(this.page.locator(this.channel_and_stock_allocation_title)).toHaveText('Channel dan Alokasi Stok');
    await expect(this.page.locator(this.channel_and_stock_allocation_subtitle)).toHaveText('Pengaturan channel penjualan dan alokasi stok dimasing-masing channel');
}

async channelAndAllocationClickSeeStockMapping(){
    await this.page.locator(this.see_stock_mapping_button).first().waitFor();
    await this.page.click(this.see_stock_mapping_button);
}

async channelAndAllocationAllChannel(){
    await this.page.locator(this.active_channel_title).first().waitFor();
    await expect(this.page.locator(this.offline_channel_name)).toBeVisible();
    await expect(this.page.locator(this.tokopedia_channel_name)).toHaveText('Tokopedia');
    await expect(this.page.locator(this.shopee_channel_name)).toHaveText('Shopee');
    await expect(this.page.locator(this.tiktok_channel_name)).toHaveText('Tiktok');
}

async channelAndAllocationTokopediaOnly(){
    await this.page.locator(this.active_channel_title).first().waitFor();
    await expect(this.page.locator(this.offline_channel_name)).toBeVisible();
    await expect(this.page.locator(this.tokopedia_channel_name)).toHaveText('Tokopedia');
    await expect(this.page.locator(this.shopee_channel_name)).not.toBeVisible();
    await expect(this.page.locator(this.tiktok_channel_name)).not.toBeVisible();
}

async channelAndAllocationShopeeOnly(){
    await this.page.locator(this.active_channel_title).first().waitFor();
    await expect(this.page.locator(this.offline_channel_name)).toBeVisible();
    await expect(this.page.locator(this.shopee_channel_name)).toHaveText('Shopee');
    await expect(this.page.locator(this.tokopedia_channel_name)).not.toBeVisible();
    await expect(this.page.locator(this.tiktok_channel_name)).not.toBeVisible();
}

async channelAndAllocationTiktokOnly(){
    await this.page.locator(this.active_channel_title).first().waitFor();
    await expect(this.page.locator(this.offline_channel_name)).toBeVisible();
    await expect(this.page.locator(this.tiktok_channel_name)).toHaveText('Tiktok');
    await expect(this.page.locator(this.shopee_channel_name)).not.toBeVisible();
    await expect(this.page.locator(this.tokopedia_channel_name)).not.toBeVisible();
}

}

module.exports = {ManagementInventoryChannelAndStockAllocationPage}
