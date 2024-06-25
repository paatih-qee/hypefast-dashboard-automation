const { expect } = require("@playwright/test");

class VoucherPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;

        this.add_vouvher_button = '[data-testid="melaka-voucher-list__button__add-voucher"]';
        this.filter_all = '[data-testid="melaka-voucher__filters__button__all"]';
        this.filter_by_aktif = '[data-testid="melaka-voucher__filters__button__active"]';
        this.filter_by_non_aktif = '[data-testid="melaka-voucher__filters__button__inactive"]';
        this.filter_by_expired = '[data-testid="melaka-voucher__filters__button__expired"]';
        this.callendar_start = '[data-testid="melaka-voucher__filters__input__start-date__text-field"]';
        this.callendar_end = '[data-testid="melaka-voucher__filters__input__end-date__text-field"]';
        this.terapkan_button = '[data-testid="melaka-voucher__filters__button__save"]';

        //voucher list
        this.nama_voucher_list = '[data-testid="melaka-voucher-list__column-name__text"]';
        this.description_voucher_list = '[data-testid="melaka-voucher-list__column-description__text"]';
        this.total_quota_voucher_list = '[data-testid="melaka-voucher-list__column-quota__text"]';
        this.voucher_terpakai_voucher_list = '[data-testid="melaka-voucher-list__column-used__text"]';
        this.besaran_voucher_list = '[data-testid="melaka-voucher-list__column-value__text"]';
        this.durasi_voucher_list = '[data-testid="melaka-voucher-list__column-duration__text"]';
        this.togle_status_voucher_list = '[data-testid="melaka-voucher-list"]';
        this.voucher_status_voucher_list = '[data-testid="melaka-voucher-list__text_promo-active-status-label"]';

    }

    async goToCreateBundle() {
        await this.page.click(this.add_virtual_bundling_button, { timeout: 10000 });
    }

    async checkBundlingCreate(name_bundle_create){
        await this.page.waitForTimeout(1000);
        var name_bundling = await this.page.textContent(this.bundling_list+">> nth=0");
        await expect(name_bundling).toEqual(name_bundle_create.names);
        console.log(name_bundling);
        console.log(name_bundle_create.names);
    }
    
    async goToBundlingPage() {
        await this.page.goto('https://dashboard.staging.melaka.io/inventory/bundling', {waitUntil:"domcontentloaded", timeout:15000});
        
        await this.page.click(this.Virtual_Bundling_Menu_Button, { timeout: 10000 });

    }

    async deleteBundle(name_bundle_create) {
        var name_bundling = await this.page.textContent(this.bundling_list+">> nth=0");
        await expect(name_bundling).toEqual(name_bundle_create.names);

        await this.page.click(this.pilih_action_bundle_list+">> nth=0", { timeout: 10000 });
        await this.page.click(this.delete_list_bundle, { timeout: 10000 });
        await this.page.click(this.popup_delete_bundle_confirm_delete_button, { timeout: 10000 });
    }

    async goToEditPage (){
        //var name_bundling = await this.page.textContent(this.bundling_list);
        //await expect(name_bundling).toEqual(bundle_data.name);

        await this.page.click(this.pilih_action_bundle_list, { timeout: 10000 });
        await this.page.click(this.ubah_bundle_list, { timeout: 10000 });
        await this.page.waitForTimeout(1000); 
    }

    async searchBundling(bundle_data){
        await this.page.fill(this.search_bundling_page, bundle_data.name);
        await this.page.waitForTimeout(1000); 
    }

    async searchEditBundling(bundle_data_edit){
        await this.page.fill(this.search_bundling_page, bundle_data_edit.name);
        await this.page.waitForTimeout(1000); 
    }

    async validateSearch(bundle_data){
        await expect(this.page.locator(this.bundling_list)).toHaveText(bundle_data.name);

    }

}
module.exports = {VoucherPage};