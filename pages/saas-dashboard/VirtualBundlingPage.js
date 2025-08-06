const { expect } = require("@playwright/test");
const { VirtualBundling_EditPage } = require('./VirtualBundling_EditPage');

class VirtualBundlingPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;
        this.virtualBundlingEditPage = new VirtualBundling_EditPage(page);

        this.Virtual_Bundling_Menu_Button = '[data-id="home__submenu__inventory_virtual_bundling"]';

        this.breadcrumb_title = '[data-testid="breadcrumbs"]';
        this.Header_menu_name = '[data-testid="virtual-bundling__text__title"]';
        this.add_virtual_bundling_button = '[data-testid="virtual-bundling__button__add-bundling"]';
        this.add_virtual_bundling_button_from_empt_state = '[data-testid="product-bundle-list__button__add-bundle"]'; 
        this.label_empty_state = '[data-testid="product-bundle-list__title__empty-state"]';
        this.label_add_empty_state = '[data-testid="product-bundle-list__description__empty-state"]';

        // list virtual bundling
        this.bundling_list = '[data-testid="product-bundle-list__text__bundle-title"]';

        // search 
        this.search_bundling_page = '[data-testid="product-bundle-list__field__search"]';

        // delete and edit bundle
        this.pilih_action_bundle_list = '[data-testid="product-bundle-list__button__select-action"]';
        this.ubah_bundle_list = '[data-testid="product-bundle-list__button__update-bundle"]';
        this.delete_list_bundle = '[data-testid="product-bundle-list__button__delete-action"]';
        
        //delete bundle popup
        this.popup_delete_bundle_batalkan_button = '[data-testid="product-bundle-list__button__secondary"]';
        this.popup_delete_bundle_confirm_delete_button = '[data-testid="product-bundle-list__button__negative"]';

        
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

    async searchBundling(bundle_data, bundle_data_edit){
        console.log('Bundle data name =', bundle_data.name)

        await this.page.fill(this.search_bundling_page, bundle_data.name);
        await this.page.waitForTimeout(1000);

        const isVisible = await this.page.isVisible(this.bundling_list);
        
        if(isVisible){
            await this.page.waitForTimeout(2000); 
            const listText = await this.page.textContent(this.bundling_list);
            console.log('Text dari bundling list:', listText);
        }else{
            console.log('Bundling list tidak ditemukan pada pencarian pertama');
            console.log('Pencarian ulang dengan bundle_data_edit.name');
            await this.page.fill(this.search_bundling_page, bundle_data_edit.name);
            await this.page.waitForTimeout(1000); 

            await this.goToEditPage();
            await this.virtualBundlingEditPage.resetDataEdit(bundle_data);
            await this.virtualBundlingEditPage.clickSimpan();
            await this.page.fill(this.search_bundling_page, bundle_data.name);
            console.log('SEHARUSNYA CLICK EDIT');
            await this.page.waitForTimeout(5000);
        }
    }

    async searchEditBundling(bundle_data_edit){
        await this.page.waitForTimeout(2000); 
        await this.page.fill(this.search_bundling_page, bundle_data_edit.name);
        await this.page.waitForTimeout(1000); 
    }

    async validateSearch(bundle_data){
        await expect(this.page.locator(this.bundling_list)).toHaveText(bundle_data.name);

    }

}
module.exports = {VirtualBundlingPage};