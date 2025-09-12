const { expect } = require("@playwright/test");

class BohoProductDetailPage{

    constructor(page){
        this.page = page;
        
        this.varian = '[class="variable-item-contents"]';

    }

    async UserChooseVarianWarna(product_data) {
        console.log(`------------------------------------`); 
        console.log(`User Choose Varian Warna`);
        console.log(`------------------------------------`);
    
        await this.page.waitForTimeout(3000);
        await this.page.locator(this.varian, { hasText: product_data.color }).click();
        console.log(`Product ${product_data.color} selected`);
    }

    async UserChooseVarianSize(product_data) {
        console.log(`------------------------------------`); 
        console.log(`User Choose Varian Size`);
        console.log(`------------------------------------`);
    
        await this.page.waitForTimeout(3000);
        await this.page.locator(this.varian, { hasText: product_data.size }).nth(1).click();
        console.log(`Product ${product_data.size} selected`);

    }
}

module.exports = {BohoProductDetailPage};