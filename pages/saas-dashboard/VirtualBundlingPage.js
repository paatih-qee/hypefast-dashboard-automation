const { expect } = require("@playwright/test");

class VirtualBundlingPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;

        this.Virtual_Bundling_Menu_Button = '[data-id="home__submenu__inventory_virtual_bundling"]';

        this.breadcrumb_title = '[data-testid="breadcrumbs"]';
        this.Header_menu_name = '[data-testid="virtual-bundling__text__title"]';
        this.add_virtual_bundling_button = '[data-testid="virtual-bundling__button__add-bundling"]';
        this.add_virtual_bundling_button_from_empt_state = '[data-testid="product-bundle-list__button__add-bundle"]'; 
        this.label_empty_state = '[data-testid="product-bundle-list__title__empty-state"]';
        this.label_add_empty_state = '[data-testid="product-bundle-list__description__empty-state"]';

        // list virtual bundling
        this.bundling_list = '[data-testid="product-bundle-list__text__bundle-title"]';

        // delete bundle
        this.delete_list_bundle = '[data-testid="product-bundle-list__button__bundle-delete"]';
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

        await this.page.click(this.delete_list_bundle+">> nth=0", { timeout: 10000 });
        await this.page.click(this.popup_delete_bundle_confirm_delete_button, { timeout: 10000 });

        
    }

}
module.exports = {VirtualBundlingPage};