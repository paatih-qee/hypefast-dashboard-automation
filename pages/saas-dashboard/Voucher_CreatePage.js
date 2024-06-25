const { expect } = require("@playwright/test");

class Voucher_CreatePage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;

        this.voucher_location_droplist = '[data-testid="melaka-voucher__field__dropdown-channel"]';
        this.Voucher_name = '[data-testid="melaka-voucher__field__info__input-name__text-field"]';
        this.voucher_description = '[data-testid="melaka-voucher__field__info__input-description__text-field"]';
        this.voucher_percentage_radiobutton = '[data-testid="melaka-voucher__field__value__input-percentage__radio"]';
        this.voucher_nominal_radiobutton = '[data-testid="melaka-voucher__field__value__input-nominal__radio"]';
        this.maximun_potongan_voucher_togle = '[data-testid="melaka-voucher__field__value__input-maximum__toggle"]';
        this.potongan_voucher_field = '[data-testid="melaka-voucher__field__value__input-nominal__input"]';
        this.callendar_start_date= '[data-testid="melaka-voucher__field__value__input-duration-start__text-field"]';
        this.callendar_start_date_error = '[data-testid="melaka-voucher__field__value__input-duration-start__text-field__error"]';
        this.callendar_end_date= '[data-testid="melaka-voucher__field__value__input-duration-end__text-field"]';
        this.callendar_end_date_error = '[data-testid="melaka-voucher__field__value__input-duration-end__text-field__error"]';
        this.minimum_pembelian_field = '[data-testid="melaka-voucher__field__settings__input-schema-min-amount__text-field"]';
        this.manual_code_radiobuton = '[data-testid="melaka-voucher__field__settings__input-code-multi-use-manual__radio"]';
        this.unic_code_radiobutton = '[data-testid="melaka-voucher__field__settings__input-code-single-use-manual__radio"]';
        this.voucher_rerbatas_radiobutton = '[data-testid="melaka-voucher__field__settings__input-code-single-use-manual__radio"]';
        this.voucher_tidfak_terbatas_radiobutton = '[data-testid="melaka-voucher__field__settings__input-code-single-use-manual__radio"]';
        this.quota_voucher_field = '[data-testid="melaka-voucher__field__settings__input-quota__text-field"]';
        this.voucher_coode_field = '[data-testid="melaka-voucher__field__settings__input-codes__text-field"]';
        this.kembali_button = '[data-testid="melaka-voucher__field__button__cancel"]';
        this.simpan_button = '[data-testid="melaka-voucher__field__button__submit"]';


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
module.exports = {Voucher_CreatePage};