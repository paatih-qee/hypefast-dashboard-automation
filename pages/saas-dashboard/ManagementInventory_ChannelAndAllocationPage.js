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
    // cancel popup
    this.popup_cancel_stock_allocation_title = '[data-testid="popup-cancel-stock-allocation__text__title]';
    this.popup_cancel_stock_allocation_close = '[data-testid="popup-cancel-stock-allocation__icon__close]';
    this.popup_cancel_stock_allocation_cancel = '[data-testid="popup-cancel-stock-allocation__button__cancel]';
    this.popup_cancel_stock_allocation_save = '[data-testid="popup-cancel-stock-allocation__button__save]';
    // save popup
    this.popup_save_stock_allocation_title = '[data-testid="popup-save-stock-allocation__text__title]';
    this.popup_save_stock_allocation_close = '[data-testid="popup-save-stock-allocation__icon__close]';
    this.popup_save_stock_allocation_cancel = '[data-testid="popup-save-stock-allocation__button__cancel]';
    this.popup_save_stock_allocation_save = '[data-testid="popup-save-stock-allocation__button__save]';
    // other menu popup
    this.popup_others_stock_allocation_title = '[data-testid="popup-others-stock-allocation__text__title]';
    this.popup_others_stock_allocation_close = '[data-testid="popup-others-stock-allocation__icon__close]';
    this.popup_others_stock_allocation_cancel = '[data-testid="popup-others-stock-allocation__button__cancel]';
    this.popup_others_stock_allocation_save = '[data-testid="popup-others-stock-allocation__button__save]';
}

async validateChannelAndAllocationStaticPage(){
    await this.page.locator(this.channel_and_stock_allocation_title).first().waitFor();
    await expect(this.page.locator(this.channel_and_stock_allocation_title)).toHaveText('Channel dan Alokasi Stok');
    await expect(this.page.locator(this.channel_and_stock_allocation_subtitle)).toHaveText('Pengaturan channel penjualan dan alokasi stok dimasing-masing channel.');
    await expect(this.page.locator(this.daftar_channel_title)).toHaveText('Daftar Channel');
    await expect(this.page.locator(this.see_stock_mapping_button)).toHaveText('Lihat Pemetaan Stok');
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

async validateInitialStateStock(stock_allocation){
    await this.page.locator(this.offline_channel_allocation).first().waitFor();
    await expect(this.page.locator(this.tokopedia_channel_allocation)).toHaveText(await stock_allocation.initial_stock);
    await expect(this.page.locator(this.offline_channel_allocation)).toHaveText(await stock_allocation.initial_stock);
    await expect(this.page.locator(this.shopee_channel_allocation)).toHaveText(await stock_allocation.initial_stock);
    await expect(this.page.locator(this.tiktok_channel_allocation)).toHaveText(await stock_allocation.initial_stock);
}

async changeOfflineChannelAllocation(stock_allocation){
    await this.page.locator(this.offline_channel_allocation).first().waitFor();
    await this.page.fill(this.offline_channel_allocation, await stock_allocation.offline_stock);
}

async changeTokopediaAllocation(stock_allocation){
    await this.page.locator(this.tokopedia_channel_allocation).first().waitFor();
    await this.page.fill(this.tokopedia_channel_allocation, await stock_allocation.tokopedia_stock);
}

async changeShopeeAllocation(stock_allocation){
    await this.page.locator(this.shopee_channel_allocation).first().waitFor();
    await this.page.fill(this.shopee_channel_allocation, await stock_allocation.shopee_stock);
}

async changeTiktokAllocation(stock_allocation){
    await this.page.locator(this.tiktok_channel_allocation).first().waitFor();
    await this.page.fill(this.tiktok_channel_allocation, await stock_allocation.tiktok_stock);
}

async validateOfflineChannelAllocationChanges(stock_allocation){
    await this.page.locator(this.offline_channel_allocation).first().waitFor();
    await expect(this.page.locator(this.offline_channel_allocation)).toHaveText(await stock_allocation.offline_stock);
}

async validateTokopediaAllocationChanges(stock_allocation){
    await this.page.locator(this.tokopedia_channel_allocation).first().waitFor();
    await expect(this.page.locator(this.tokopedia_channel_allocation)).toHaveText(await stock_allocation.tokopedia_stock);
}

async validateShopeeAllocationChanges(stock_allocation){
    await this.page.locator(this.shopee_channel_allocation).first().waitFor();
    await expect(this.page.locator(this.shopee_channel_allocation)).toHaveText(await stock_allocation.shopee_stock);
}

async validateTiktokAllocationChanges(stock_allocation){
    await this.page.locator(this.tiktok_channel_allocation).first().waitFor();
    await expect(this.page.locator(this.tiktok_channel_allocation)).toHaveText(await stock_allocation.tiktok_stock);
}

async changeAllChannelAllocationToInitialState(stock_allocation){
    await this.page.locator(this.offline_channel_allocation).first().waitFor();
    await this.page.fill(this.offline_channel_allocation, await stock_allocation.initial_stock);
    await this.page.fill(this.tokopedia_channel_allocation, await stock_allocation.initial_stock);
    await this.page.fill(this.shopee_channel_allocation, await stock_allocation.initial_stock);
}

async channelAndAllocationClickSave(){
    await this.page.locator(this.save_button).first().waitFor();
    await this.page.click(this.save_button);
    await this.page.locator(this.popup_save_stock_allocation_title).first().waitFor();
    await expect(this.page.locator(this.popup_save_stock_allocation_title)).toHaveText("Sudah yakin untuk simpan?");
    await expect(this.page(this.popup_save_stock_allocation_close)).toBeEnabled();
    await expect(this.page(this.popup_save_stock_allocation_cancel)).toBeEnabled();
    await this.page.click(this.popup_save_stock_allocation_save);
}

async channelAndAllocationClickCancel(){
    await this.page.locator(this.cancel_button).first().waitFor();
    await this.page.click(this.cancel_button);
    await this.page.locator(this.popup_cancel_stock_allocation_title).first().waitFor();
    await expect(this.page.locator(this.popup_save_stock_allocation_title)).toHaveText("Yakin batalkan perubahan?");
    await expect(this.page(this.popup_cancel_stock_allocation_close)).toBeEnabled();
    await expect(this.page(this.popup_cancel_stock_allocation_cancel)).toBeEnabled();
    await this.page.click(this.popup_save_stock_allocation_save);
}

async channelAndAllocationClickOtherMenu(){
    // click other menu
    await this.page.locator(this.popup_others_stock_allocation_title).first().waitFor();
    await expect(this.page.locator(this.popup_others_stock_allocation_title)).toHaveText("Yakin mau pindah halaman?");
    await expect(this.page(this.popup_others_stock_allocation_close)).toBeEnabled();
    await expect(this.page(this.popup_others_stock_allocation_cancel)).toBeEnabled();
    await this.page.click(this.popup_others_stock_allocation_save);
}

async validateChangeStockAllocation(stock_allocation){
    await this.validateInitialStateStock(stock_allocation);
    await this.changeOfflineChannelAllocation(stock_allocation);
    await this.channelAndAllocationClickSave();
}

async validateChangeTokopediaStockAllocation(){
    await this.validateInitialStateStock(stock_allocation);
    await this.changeTokopediaAllocation(stock_allocation);
    await this.channelAndAllocationClickSave();
}

async validateChangeShopeeStockAllocation(){
    await this.validateInitialStateStock(stock_allocation);
    await this.changeShopeeAllocation(stock_allocation);
    await this.channelAndAllocationClickSave();
}

async validateChangeTiktokStockAllocation(){
    await this.validateInitialStateStock(stock_allocation);
    await this.changeTiktokAllocation(stock_allocation);
    await this.channelAndAllocationClickSave();
}

async validateStockAllocationAndChangesItBack(stock_allocation){
    await this.validateOfflineChannelAllocationChanges(stock_allocation);
    await this.changeAllChannelAllocationToInitialState(stock_allocation);
    await this.channelAndAllocationClickSave();
}

async validateTokopediaAllocationAndChangesItBack(stock_allocation){
    await this.validateTokopediaAllocationChanges(stock_allocation);
    await this.changeAllChannelAllocationToInitialState(stock_allocation);
    await this.channelAndAllocationClickSave();
}

async validateShopeeAllocationAndChangesItBack(stock_allocation){
    await this.validateShopeeAllocationChanges(stock_allocation);
    await this.changeAllChannelAllocationToInitialState(stock_allocation);
    await this.channelAndAllocationClickSave();
}

async validateTiktokAllocationAndChangesItBack(stock_allocation){
    await this.validateTiktokAllocationChanges(stock_allocation);
    await this.changeAllChannelAllocationToInitialState(stock_allocation);
    await this.channelAndAllocationClickSave();
}

async validateAllChannelAllocationAndChangesItBack(stock_allocation){
    await this.validateOfflineChannelAllocationChanges(stock_allocation);
    await this.validateTokopediaAllocationChanges(stock_allocation);
    await this.validateShopeeAllocationChanges(stock_allocation);
    await this.validateTiktokAllocationChanges(stock_allocation);
    await this.changeAllChannelAllocationToInitialState(stock_allocation);
    await this.channelAndAllocationClickSave();
}

async validateCancelOnStockAllocation(stock_allocation){
    await this.validateChannelAndAllocationStaticPage();
    await this.channelAndAllocationAllChannel();
    await this.validateInitialStateStock();
    await expect(this.page.locator(this.cancel_button)).toHaveText("Kembali");
    await expect(this.page(this.save_button)).toBeDisabled({timeout:3000});
    await this.changeOfflineChannelAllocation(stock_allocation);
    await this.changeTokopediaAllocation(stock_allocation);
    await expect(this.page.locator(this.cancel_button)).toHaveText("Batalkan");
    await expect(this.page(this.save_button)).toBeEnabled({timeout:3000});
    await this.channelAndAllocationClickCancel();
}

async validateClickAnotherPageWhileEdit(stock_allocation){
    await this.validateChannelAndAllocationStaticPage();
    await this.channelAndAllocationAllChannel();
    await this.validateInitialStateStock();
    await this.changeOfflineChannelAllocation(stock_allocation);
    await this.changeTokopediaAllocation(stock_allocation);
    await expect(this.page.locator(this.cancel_button)).toHaveText("Batalkan");
    await expect(this.page(this.save_button)).toBeEnabled({timeout:3000});
    // validate user click another page
    await this.channelAndAllocationClickOtherMenu();
}

}

module.exports = {ManagementInventoryChannelAndStockAllocationPage}
