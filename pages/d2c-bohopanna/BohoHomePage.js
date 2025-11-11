const { expect } = require("@playwright/test");

class BohoHomePage{

    constructor(page){
        this.page = page;
        
        this.product_list = '[class="attachment-woocommerce_thumbnail size-woocommerce_thumbnail"]';
        this.product_name_list = '[class="woocommerce-loop-product__title"]';
        this.user_icon = '[alt="myaccount"]';
        this.search_icon = '[class="mbf-header__search-toggle"]';
        this.search_input = '[class="mbf-search__input"]';
        this.varian = '[class="variable-item-contents"]';

    }

    async userCloseBannerImageOnHomepage() {
        console.log(`------------------------------------`); 
        console.log(`user Close Banner Image on Homepage`);
        console.log(`------------------------------------`);

        const bannerCloseButton = this.page.getByRole('button', { name: 'Close this module' });

        // cek apakah close button ada dan terlihat
        if (await bannerCloseButton.isVisible()) {
            await bannerCloseButton.click();
            console.log("Banner Image Closed")
        } else {
            console.log("Banner Image not found or already closed");
            return;
        }
    }

    async userChooseProduct(product_data) {
        console.log(`------------------------------------`); 
        console.log(`user Choose Product`);
        console.log(`------------------------------------`);
    
        console.log(`User choose product: ${product_data.name}`);
        await this.page.waitForTimeout(3000);
        
        // Mencari dan klik produk berdasarkan nama
        await this.page.locator(this.product_name_list, { hasText: product_data.name }).click();
        console.log(`Product ${product_data.name} selected`);
    }

    async userInputSearch(product_data) {
        console.log(`------------------------------------`);
        console.log(`User Input Search`);       
        console.log(`------------------------------------`);
        await this.page.locator(this.search_input).waitFor({ state: 'visible', timeout: 10000 });
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.search_input).fill(product_data.search);
        await this.page.locator(this.search_input).press('Enter', {
            timeout: 15000
        });
        console.log(`Search text inputted: ${product_data.name}`);
    }

    async userClickSearchIcon() {
        console.log(`------------------------------------`);
        console.log(`User Click Search Icon`);      
        console.log(`------------------------------------`);
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.search_icon).nth(0).click();
        console.log(`Search icon clicked`);
    }

    async userClickUserIcon() {
        console.log(`------------------------------------`);
        console.log(`User Click User Icon`);
        console.log(`------------------------------------`);    
        await this.page.locator(this.user_icon).first().waitFor({ state: 'visible', timeout: 60000 });
        await this.page.locator(this.user_icon).nth(0).click();
        console.log(`User icon clicked`);
    }

    async UserClickProduct(){
        console.log(`------------------------------------`);
        console.log(`User Click Product`);
        console.log(`------------------------------------`);

        await this.page.locator(this.product_list).click();
    }

    async goToBohoPage(d2c_boho_url) {
        console.log(`------------------------------------`);
        console.log(`goTo Boho Page`);
        console.log(`------------------------------------`);

        console.log('Bohopanna D2C url = '+d2c_boho_url)
        await this.page.goto(d2c_boho_url, {timeout:60000});
        await this.page.waitForTimeout(3000);
        console.log(`Successfully open URL`);
        await this.page.setViewportSize({ width: 1220, height: 1080 });
    }

    async userChooseProduct(product_data) {
        console.log(`------------------------------------`); 
        console.log(`user Choose Product`);
        console.log(`------------------------------------`);

        console.log(`User choose product: ${product_data.name}`);
        await this.page.waitForTimeout(3000);
        await this.page.locator(this.product_name_list, { hasText: product_data.name }).nth(0).click({
            force: true,
            timeout: 15000,
            trial: true
        });
        console.log(`Product ${product_data.name} selected`);
    }

}

module.exports = {BohoHomePage};