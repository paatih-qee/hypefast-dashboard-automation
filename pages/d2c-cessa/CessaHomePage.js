const { expect } = require("@playwright/test");

class CessaHomePage{

    constructor(page){
        this.page = page;
        
        this.product_list = '[class="attachment-woocommerce_thumbnail size-woocommerce_thumbnail"]'
        this.product_name_list = '[class="wc-block-grid__product-title"]'
        this.user_icon = '[class="heim-icon-user"]';
    }

    async userClickUserIcon() {
        console.log(`------------------------------------`);
        console.log(`User Click User Icon`);
        console.log(`------------------------------------`);    
        // Click on the user icon
        await this.page.locator(this.user_icon).nth(0).click();
        await this.page.waitForLoadState('networkidle'); 
        console.log(`User icon clicked`);
    }

    async UserClickProduct(){
        console.log(`------------------------------------`);
        console.log(`User Click Product`);
        console.log(`------------------------------------`);

        // handle defect PORT-457
        await this.page.locator(this.product_list).click();
    }

    async goToCessaPage(d2c_cessa_url) {
        console.log(`------------------------------------`);
        console.log(`goTo Cessa Page`);
        console.log(`------------------------------------`);

        console.log('Cessa D2C url = '+d2c_cessa_url)
        await this.page.goto(d2c_cessa_url, {timeout:60000});
        console.log(`Successfully open URL`);
        await this.page.waitForLoadState('networkidle'); 
        await this.page.setViewportSize({ width: 1420, height: 1080 });
    }

    async userChooseProduct(product_data) {
        console.log(`------------------------------------`); 
        console.log(`user Choose Product`);
        console.log(`------------------------------------`);

        console.log(`User choose product: ${product_data.name}`);
        await this.page.locator(this.product_name_list, { hasText: product_data.name }).click();
        console.log(`Product ${product_data.name} selected`);
        await this.page.waitForLoadState('networkidle');
    }

}

module.exports = {CessaHomePage};