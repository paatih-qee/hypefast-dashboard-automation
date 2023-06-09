const { expect } = require("@playwright/test");

class ManagementInventoryChannelAndStockAllocationPage {

constructor(page) {
    this.page = page;
    this.channel_and_stock_allocation_title = '[data-testid="inventory-channel-and-stock__text__title"]';
    this.channel_and_stock_allocation_subtitle = '[data-testid="inventory-channel-and-stock___text__subtitle"]';
    this.see_stock_mapping_button = '[data-testid="inventory-channel-and-stock___button__stock-mapping"]';
    // tab setting
    this.channel_setting_tab = '[data-testid="inventory-channel-and-stock__tab__channel-setting"]';
    this.min_stock_setting_tab = '[data-testid="inventory-channel-and-stock__tab__min-stock-setting"]';
    // channel setting tab
    this.daftar_channel_title = '[data-testid="inventory-channel-and-stock__text__daftar-channel-title"]';
    this.semua_filter = '[data-testid="inventory-channel-and-stock__button__semua"]';
    this.online_filter = '[data-testid="inventory-channel-and-stock__button__online"]';
    this.offline_filter = '[data-testid="inventory-channel-and-stock__button__offline"]';
    this.add_new_connection_button = '[data-testid="inventory-channel-and-stock__button__add-new-connection"]';
    this.offline_channel_name = '[data-testid="inventory-channel-and-stock__text__offline-channel-name"]';
    this.tokopedia_channel_name = '[data-testid="inventory-channel-and-stock__text__tokopedia-channel-name"]';
    this.shopee_channel_name = '[data-testid="inventory-channel-and-stock__text__shopee-channel-name"]';
    this.tiktok_channel_name = '[data-testid="inventory-channel-and-stock__text__tiktok-channel-name"]';
    this.offline_channel_type = '[data-testid="inventory-channel-and-stock__text__offline-channel-type"]';
    this.tokopedia_channel_type = '[data-testid="inventory-channel-and-stock__text__tokopedia-channel-type"]';
    this.shopee_channel_type = '[data-testid="inventory-channel-and-stock__text__shopee-channel-type"]';
    this.tiktok_channel_type = '[data-testid="inventory-channel-and-stock__text__tiktok-channel-type"]';
    this.offline_channel_allocation = '[data-testid="inventory-channel-and-stock__text__offline-channel-allocation"]';
    this.tokopedia_channel_allocation = '[data-testid="inventory-channel-and-stock__text__tokopedia-channel-allocation"]';
    this.melaka_market_channel_allocation = '[data-testid="inventory-channel-and-stock__text__melaka_market-channel-allocation"]';
    this.shopee_channel_allocation = '[data-testid="inventory-channel-and-stock__text__shopee-channel-allocation"]';
    this.tiktok_channel_allocation = '[data-testid="inventory-channel-and-stock__text__tiktok-channel-allocation"]';
    this.offline_channel_priority = '[data-testid="inventory-channel-and-stock__button__offline-channel-priority"]';
    this.tokopedia_channel_priority = '[data-testid="inventory-channel-and-stock__button__tokopedia-channel-priority"]';
    this.melaka_market_channel_priority = '[data-testid="inventory-channel-and-stock__button__melaka_market-channel-priority"]';
    this.shopee_channel_priority = '[data-testid="inventory-channel-and-stock__button__shopee-channel-priority"]';
    this.tiktok_channel_priority = '[data-testid="inventory-channel-and-stock__button__tiktok-channel-priority"]';
    // cancel and save button
    this.cancel_button = '[data-testid="inventory-channel-and-stock__button__cancel"]';
    this.save_button = '[data-testid="inventory-channel-and-stock__button__save"]';
    // cancel popup
    this.popup_cancel_stock_allocation_title = '[data-testid="popup-cancel-stock-allocation__text__title"]';
    this.popup_cancel_stock_allocation_close = '[data-testid="popup-cancel-stock-allocation__icon__close"]';
    this.popup_cancel_stock_allocation_cancel = '[data-testid="popup-cancel-stock-allocation__button__cancel"]';
    this.popup_cancel_stock_allocation_save = '[data-testid="popup-cancel-stock-allocation__button__save"]';
    // save popup
    this.popup_save_stock_allocation_title = '[data-testid="popup-save-stock-allocation__text__title"]';
    this.popup_save_stock_allocation_close = '[data-testid="popup-save-stock-allocation__icon__close"]';
    this.popup_save_stock_allocation_cancel = '[data-testid="popup-save-stock-allocation__button__cancel"]';
    this.popup_save_stock_allocation_save = '[data-testid="popup-save-stock-allocation__button__save"]';
    // other menu popup
    this.popup_others_stock_allocation_title = '[data-testid="popup-others-stock-allocation__text__title"]';
    this.popup_others_stock_allocation_close = '[data-testid="popup-others-stock-allocation__icon__close"]';
    this.popup_others_stock_allocation_cancel = '[data-testid="popup-others-stock-allocation__button__cancel"]';
    this.popup_others_stock_allocation_save = '[data-testid="popup-others-stock-allocation__button__save"]';
    // priority change popup
    this.popup_priority_change_title = '[data-testid="popup-priority-change__text__title"]';
    this.popup_priority_change_close = '[data-testid="popup-priority-change__icon__close"]';
    this.popup_priority_change_cancel = '[data-testid="popup-priority-change__button__cancel"]';
    this.popup_priority_change_save = '[data-testid="popup-priority_change__button__save"]';
    this.popup_priority_change_previous_priority = '[data-testid="popup-priority_change__button__previous-priority"]';
    this.popup_priority_change_next_priority = '[data-testid="popup-priority_change__button__next-priority"]';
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
    await this.page.locator(this.daftar_channel_title).first().waitFor();
    await expect(this.page.locator(this.offline_channel_name)).toBeVisible();
    await expect(this.page.locator(this.tokopedia_channel_name)).toHaveText('tokopedia');
    await expect(this.page.locator(this.shopee_channel_name)).toHaveText('shopee');
    await expect(this.page.locator(this.tiktok_channel_name)).toHaveText('tiktok');
}

async channelAndAllocationTokopediaOnly(){
    await this.page.locator(this.daftar_channel_title).first().waitFor();
    await expect(this.page.locator(this.offline_channel_name)).toBeVisible();
    await expect(this.page.locator(this.tokopedia_channel_name)).toHaveText('Tokopedia');
    await expect(this.page.locator(this.shopee_channel_name)).not.toBeVisible();
    await expect(this.page.locator(this.tiktok_channel_name)).not.toBeVisible();
}

async channelAndAllocationShopeeOnly(){
    await this.page.locator(this.daftar_channel_title).first().waitFor();
    await expect(this.page.locator(this.offline_channel_name)).toBeVisible();
    await expect(this.page.locator(this.shopee_channel_name)).toHaveText('Shopee');
    await expect(this.page.locator(this.tokopedia_channel_name)).not.toBeVisible();
    await expect(this.page.locator(this.tiktok_channel_name)).not.toBeVisible();
}

async channelAndAllocationTiktokOnly(){
    await this.page.locator(this.daftar_channel_title).first().waitFor();
    await expect(this.page.locator(this.offline_channel_name)).toBeVisible();
    await expect(this.page.locator(this.tiktok_channel_name)).toHaveText('Tiktok');
    await expect(this.page.locator(this.shopee_channel_name)).not.toBeVisible();
    await expect(this.page.locator(this.tokopedia_channel_name)).not.toBeVisible();
}

async validateInitialStateStock(stock_allocation){
    await this.page.locator(this.offline_channel_allocation).first().waitFor();
    await expect(this.page.locator(this.tokopedia_channel_allocation)).toHaveValue(await stock_allocation.initial_stock);
    await expect(this.page.locator(this.offline_channel_allocation)).toHaveValue(await stock_allocation.initial_stock);
    await expect(this.page.locator(this.shopee_channel_allocation)).toHaveValue(await stock_allocation.initial_stock);
    await expect(this.page.locator(this.tiktok_channel_allocation)).toHaveValue("Akan Datang");
}

async changeOfflineChannelAllocation(stock_allocation){
    await this.page.locator(this.offline_channel_allocation).first().waitFor();
    await this.page.fill(this.offline_channel_allocation, await stock_allocation.offline_stock);
    await this.page.fill(this.tokopedia_channel_allocation, await stock_allocation.initial_stock);
}

async changeTokopediaAllocation(stock_allocation){
    await this.page.locator(this.tokopedia_channel_allocation).first().waitFor();
    await this.page.fill(this.tokopedia_channel_allocation, await stock_allocation.tokopedia_stock);
    await this.page.fill(this.offline_channel_allocation, await stock_allocation.initial_stock);
}

async changeShopeeAllocation(stock_allocation){
    await this.page.locator(this.shopee_channel_allocation).first().waitFor();
    await this.page.fill(this.shopee_channel_allocation, await stock_allocation.shopee_stock);
    await this.page.fill(this.offline_channel_allocation, await stock_allocation.initial_stock);
}

async changeTiktokAllocation(stock_allocation){
    await this.page.locator(this.tiktok_channel_allocation).first().waitFor();
    await expect(this.page.locator(this.tiktok_channel_allocation)).toHaveValue("Akan Datang");
    await this.page.fill(this.offline_channel_allocation, await stock_allocation.initial_stock);
}

async changeAllChannelAllocation(stock_allocation){
    await this.page.locator(this.offline_channel_allocation).first().waitFor();
    await this.page.fill(this.tokopedia_channel_allocation, await stock_allocation.tokopedia_stock);
    await this.page.fill(this.shopee_channel_allocation, await stock_allocation.shopee_stock);
    await this.page.fill(this.offline_channel_allocation, await stock_allocation.offline_stock);
}

async validateOfflineChannelAllocationChanges(stock_allocation){
    await this.page.locator(this.offline_channel_allocation).first().waitFor();
    await expect(this.page.locator(this.offline_channel_allocation)).toHaveValue(await stock_allocation.offline_stock);
}

async validateTokopediaAllocationChanges(stock_allocation){
    await this.page.locator(this.tokopedia_channel_allocation).first().waitFor();
    await expect(this.page.locator(this.tokopedia_channel_allocation)).toHaveValue(await stock_allocation.tokopedia_stock);
}

async validateShopeeAllocationChanges(stock_allocation){
    await this.page.locator(this.shopee_channel_allocation).first().waitFor();
    await expect(this.page.locator(this.shopee_channel_allocation)).toHaveValue(await stock_allocation.shopee_stock);
}

async validateTiktokAllocationChanges(stock_allocation){
    await this.page.locator(this.tiktok_channel_allocation).first().waitFor();
    await expect(this.page.locator(this.tiktok_channel_allocation)).toHaveValue("Akan Datang");
}

async changeAllChannelAllocationToInitialState(stock_allocation){
    await this.page.locator(this.offline_channel_allocation).first().waitFor();
    await this.page.fill(this.shopee_channel_allocation, await stock_allocation.initial_stock);
    await this.page.fill(this.offline_channel_allocation, await stock_allocation.initial_stock);
    await this.page.fill(this.tokopedia_channel_allocation, await stock_allocation.initial_stock);
    await this.page.keyboard.press('Tab');
}

async channelAndAllocationClickSave(){
    await this.page.locator(this.save_button).first().waitFor();
    await this.page.click(this.save_button);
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
    await this.page.waitForSelector(this.popup_others_stock_allocation_title,{timeout:10000});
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

async validateChangeTokopediaStockAllocation(stock_allocation){
    await this.validateInitialStateStock(stock_allocation);
    await this.changeTokopediaAllocation(stock_allocation);
    await this.channelAndAllocationClickSave();
}

async validateChangeShopeeStockAllocation(stock_allocation){
    await this.validateInitialStateStock(stock_allocation);
    await this.changeShopeeAllocation(stock_allocation);
    await this.channelAndAllocationClickSave();
}

async validateChangeTiktokStockAllocation(stock_allocation){
    await this.validateInitialStateStock(stock_allocation);
    await this.changeTiktokAllocation(stock_allocation);
}

async validateChangeAllStockAllocation(stock_allocation){
    await this.validateInitialStateStock(stock_allocation);
    await this.changeAllChannelAllocation(stock_allocation);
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
    await this.validateInitialStateStock(stock_allocation);
    await expect(this.page.locator(this.cancel_button)).toHaveText("Kembali");
    await expect(this.page.locator(this.save_button)).toBeDisabled({timeout:3000});
    await this.changeOfflineChannelAllocation(stock_allocation);
    await this.changeTokopediaAllocation(stock_allocation);
    await expect(this.page.locator(this.cancel_button)).toHaveText("Batalkan");
    await expect(this.page.locator(this.save_button)).toBeEnabled({timeout:3000});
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

async changePriorityFromNoneToTokped(){
    await this.page.locator(this.tokopedia_channel_priority).first().waitFor();
    await expect(this.page.locator(this.tokopedia_channel_priority)).toHaveAttribute('aria-checked', 'false');
    await this.page.click(this.tokopedia_channel_priority);
    await expect(this.page.locator(this.tokopedia_channel_priority)).toHaveAttribute('aria-checked', 'true');
    await this.channelAndAllocationClickSave();
}

async changePriorityFromNoneToShopee(){
    await this.page.locator(this.shopee_channel_priority).first().waitFor();
    await expect(this.page.locator(this.shopee_channel_priority)).toHaveAttribute('aria-checked', 'false');
    await this.page.click(this.shopee_channel_priority);
    await expect(this.page.locator(this.shopee_channel_priority)).toHaveAttribute('aria-checked', 'true');
    await this.channelAndAllocationClickSave();
}

async changePriorityFromTokpedToShope(){
    await expect(this.page.locator(this.shopee_channel_priority)).toHaveAttribute('aria-checked', 'false');
    await this.page.click(this.shopee_channel_priority);
    await this.page.locator(this.popup_priority_change_title).first().waitFor();
    await expect(this.page.locator(this.popup_priority_change_title)).toHaveText("Ubah channel prioritas?");
    await expect(this.page.locator(this.popup_priority_change_previous_priority)).toHaveText("Tokopedia");
    await expect(this.page.locator(this.popup_priority_change_next_priority)).toHaveText("Shopee");
    await this.page.click(this.popup_priority_change_save);
    await expect(this.page.locator(this.shopee_channel_priority)).toHaveAttribute('aria-checked', 'true');
}

async changePriorityFromShopeeToTokped(){
    await expect(this.page.locator(this.tokopedia_channel_priority)).toHaveAttribute('aria-checked', 'false');
    await this.page.click(this.tokopedia_channel_priority);
    await this.page.locator(this.popup_priority_change_title).first().waitFor();
    await expect(this.page.locator(this.popup_priority_change_title)).toHaveText("Ubah channel prioritas?");
    await expect(this.page.locator(this.popup_priority_change_previous_priority)).toHaveText("Shopee");
    await expect(this.page.locator(this.popup_priority_change_next_priority)).toHaveText("Tokopedia");
    await this.page.click(this.popup_priority_change_save);
    await expect(this.page.locator(this.tokopedia_channel_priority)).toHaveAttribute('aria-checked', 'true');
}

async validatePriorityChangeTokopedia(){
    await this.page.locator(this.tokopedia_channel_priority).first().waitFor();
    await expect(this.page.locator(this.tokopedia_channel_priority)).toHaveAttribute('aria-checked', 'true');
    await this.changePriorityFromTokpedToShope()
    await this.page.click(this.shopee_channel_priority);
    await expect(this.page.locator(this.shopee_channel_priority)).toHaveAttribute('aria-checked', 'false');
    await this.channelAndAllocationClickSave();
}

async validatePriorityChangeShopee(){
    await this.page.locator(this.shopee_channel_priority).first().waitFor();
    await expect(this.page.locator(this.shopee_channel_priority)).toHaveAttribute('aria-checked', 'true');
    await this.changePriorityFromShopeeToTokped()
    await this.page.click(this.tokopedia_channel_priority);
    await expect(this.page.locator(this.tokopedia_channel_priority)).toHaveAttribute('aria-checked', 'false');
    await this.channelAndAllocationClickSave();
}

async changePriorityFromNoneToMelakaMarket(){
    await this.page.locator(this.melaka_market_channel_priority).first().waitFor();
    await expect(this.page.locator(this.melaka_market_channel_priority)).toHaveAttribute('aria-checked', 'false');
    await this.page.click(this.melaka_market_channel_priority);
    await expect(this.page.locator(this.melaka_market_channel_priority)).toHaveAttribute('aria-checked', 'true');
    await this.channelAndAllocationClickSave();
}

async validatePriorityChangeMelakaMarket(){
    await this.page.locator(this.melaka_market_channel_priority).first().waitFor();
    await expect(this.page.locator(this.melaka_market_channel_priority)).toHaveAttribute('aria-checked', 'true');
    await this.page.click(this.melaka_market_channel_priority);
    await expect(this.page.locator(this.melaka_market_channel_priority)).toHaveAttribute('aria-checked', 'false');
    await this.channelAndAllocationClickSave();
}

async validateChangeMelakaMarketStockAllocation(stock_allocation){
    await this.validateMMInitialStateStock(stock_allocation);
    await this.changeMelakaMarketAllocation(stock_allocation);
    await this.channelAndAllocationClickSave();
}

async changeMelakaMarketAllocation(stock_allocation){
    await this.page.locator(this.melaka_market_channel_allocation).first().waitFor();
    await this.page.fill(this.melaka_market_channel_allocation, await stock_allocation.melaka_market_stock);
    await this.page.fill(this.offline_channel_allocation, await stock_allocation.initial_stock);
}

async validateMelakaMarketAllocationAndChangesItBack(stock_allocation){
    await this.validateMelakaMarketAllocationChanges(stock_allocation);
    await this.changeMelakaChannelAllocationToInitialState(stock_allocation);
    await this.channelAndAllocationClickSave();
}

async validateMelakaMarketAllocationChanges(stock_allocation){
    await this.page.locator(this.melaka_market_channel_allocation).first().waitFor();
    await expect(this.page.locator(this.melaka_market_channel_allocation)).toHaveValue(await stock_allocation.melaka_market_stock);
}

async changeMelakaChannelAllocationToInitialState(stock_allocation){
    await this.page.locator(this.offline_channel_allocation).first().waitFor();
    await this.page.fill(this.melaka_market_channel_allocation, await stock_allocation.initial_stock);
    await this.page.keyboard.press('Tab');
}

async validateMMInitialStateStock(stock_allocation){
    await this.page.locator(this.offline_channel_allocation).first().waitFor();
    await expect(this.page.locator(this.melaka_market_channel_allocation)).toHaveValue(await stock_allocation.initial_stock);
    await expect(this.page.locator(this.offline_channel_allocation)).toHaveValue(await stock_allocation.initial_stock);

}

}

module.exports = {ManagementInventoryChannelAndStockAllocationPage}
