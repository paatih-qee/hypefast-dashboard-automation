const { expect } = require("@playwright/test");

class BohoHomePage{

    constructor(page){
        this.page = page;
        
        this.product_list = '[class="attachment-woocommerce_thumbnail size-woocommerce_thumbnail"]'
        this.product_name_list = '[class="has-text-align-center wp-block-post-title has-medium-font-size"]'
        this.user_icon = '[class="mbf-header__col mbf-col-right"]';
        this.search_icon = '[class="mbf-header__search-toggle"]';
        this.search_input = '[class="mbf-search__input"]';
        this.varian = '[class="variable-item-contents"]';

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
        await this.page.locator(this.search_input).press('Enter');
        console.log(`Search text inputted: ${product_data.name}`);
    }

    async userClickSearchIcon() {
        console.log(`------------------------------------`);
        console.log(`User Click Search Icon`);      
        console.log(`------------------------------------`);
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.search_icon).nth(1).click();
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

        console.log('Cessa D2C url = '+d2c_boho_url)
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
        await this.page.locator(this.product_name_list, { hasText: product_data.name }).click();
        console.log(`Product ${product_data.name} selected`);
    }

}

module.exports = {BohoHomePage};