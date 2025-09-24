const { expect } = require("@playwright/test");

class BohoProductDetailPage{

    constructor(page){
        this.page = page;
        
        this.varian = '[class="variable-item image-variable-item image-variable-item-';
        this.add_qtt_product = '[data-testid="main-quantity-input-increase"]';
        this.reduce_qtt_product = '[data-testid="main-quantity-input-decrease"]';
        this.input_qtt_product = '[data-testid="main-quantity-input"]';
        this.add_to_cart_btn = '[data-testid="main-add-to-cart-button"]';
        this.product_name = '[class="product_title entry-title"]';
        this.product_sku = '[class="sku"]';
        this.product_base_price = '[class="woocommerce-Price-amount amount"]';
        this.product_stock = '[class="stock in-stock"]';
        this.cart = '[class="mbf-header__cart-link"]';

       
    }

    async UseerAddQttButton() {
        console.log(`------------------------------------`); 
        console.log(`User Add Qtt Product`);
        console.log(`------------------------------------`);
        await this.page.waitForTimeout(3000);
    
        await this.page.locator(this.add_qtt_product).click();
        await this.page.waitForTimeout(2000);

        const qtt_value = await this.page.locator(this.input_qtt_product).inputValue();
        console.log(`Product Qtt value is ${qtt_value}`);
    }

    async getAllData(pdp_data) {
        console.log(`------------------------------------`); 
        console.log(`Get All Data Product Detail Page`);
        console.log(`------------------------------------`);
        await this.page.waitForTimeout(3000);
    
        pdp_data.product_name = await this.page.locator(this.product_name).innerText();
        pdp_data.product_sku = await this.page.locator(this.product_sku).innerText();
        pdp_data.Product_stock = await this.page.locator(this.product_stock).innerText();
        pdp_data.Product_base_price = await this.page.locator(this.product_base_price).nth(2).innerText();
        pdp_data.qtt_value = await this.page.locator(this.input_qtt_product).inputValue();

        console.log(`Product Name : ${pdp_data.product_name}`);
        console.log(`Product SKU : ${pdp_data.product_sku}`);
        console.log(`Product Stock : ${pdp_data.Product_stock}`);
        console.log(`Product Base Price : ${pdp_data.Product_base_price}`);
        console.log(`Product Qtt Value : ${pdp_data.qtt_value}`);
    }
    
    async userClickTambahKeKeranjang(product_data, promotion) { 
        console.log(`------------------------------------`); 
        console.log(`User Click Tambah Ke Keranjang Button`);
        console.log(`------------------------------------`);
        await this.page.waitForTimeout(3000);
    
        await this.page.locator(this.add_to_cart_btn).click();
        await this.page.waitForTimeout(3000);

        if(promotion.product_free_name != ''){
            console.log(`Product Free : ${promotion.product_free_name} added to cart`);
        } else {
            console.log(`No Free Product added to cart`);
        }

        console.log(`Product ${product_data.name} added to cart`);
    }
        async userClickCartIcon() {
        console.log(`------------------------------------`); 
        console.log(`User Click Cart Icon`);
        console.log(`------------------------------------`);
        await this.page.waitForTimeout(3000);

        // Menunggu sampai cart icon siap diklik
        await this.page.locator(this.cart).nth(0).waitFor({ state: 'visible', timeout: 15000 });
        console.log('Cart icon is visible');
    
        // Pastikan element sudah attached dan bisa diklik
        await this.page.locator(this.cart).nth(0).waitFor({ state: 'attached', timeout: 5000 });
    
        await this.page.locator(this.cart).nth(0).click();
        await this.page.waitForTimeout(3000);

        console.log(`User in Cart Page`);
    }

    async UserChooseVarianWarna(product_data) {
        console.log(`------------------------------------`); 
        console.log(`User Choose Varian Warna`);
        console.log(`------------------------------------`);
        await this.page.waitForTimeout(3000);
    
        await this.page.locator(`[data-value="${product_data.color}"]`).click();

        console.log(`Product ${product_data.color} selected`);
    }

    async UserChooseVarianSize(product_data) {
        console.log(`------------------------------------`); 
        console.log(`User Choose Varian Size`);
        console.log(`------------------------------------`);
    
        await this.page.waitForTimeout(3000);
        await this.page.locator(`[data-title="${product_data.size}"]`).nth(0).click();

        console.log(`Product ${product_data.size} selected`);

    }
}

module.exports = {BohoProductDetailPage};