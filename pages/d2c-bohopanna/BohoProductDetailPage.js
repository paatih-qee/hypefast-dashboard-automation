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
        this.stock = '[class="stock in-stock"]';
        this.snackbar = '[class="content-wrapper"]';

       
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
        console.log(`user Click Tambah Ke Keranjang Button`);
        console.log(`------------------------------------`);
        await this.page.locator(this.add_to_cart_btn).waitFor({ state: 'visible', timeout: 15000 });
        await this.page.waitForTimeout(3000); 
        await this.page.locator(this.add_to_cart_btn).click({ 
            force: true,
            timeout: 15000,
            trial: true  // Test click without performing it first
        });
        //await this.page.waitForTimeout(1000); 
        //await this.page.locator(this.snackbar).nth(0).waitFor({ state: 'visible', timeout: 30000 });
        await this.page.waitForLoadState('networkidle', { timeout: 30000 });
        await this.page.waitForTimeout(500);
        const elements = this.page.locator(this.snackbar);
        const count = await elements.count();
        let sucessAddProductNotif = false;
        for (let i = 0; i < count; i++) {
            const text = await elements.nth(i).textContent();
            if (text && text.includes(product_data.name)) {
                sucessAddProductNotif = true;
                break;
            }
        }
        if (!sucessAddProductNotif) {
            throw new Error(`Tidak ada elemen dengan text yang mengandung nama produk: ${product_data.name}`);
        }
        console.log(`Nama produk "${product_data.name}" ditemukan di salah satu elemen.`);

        let PromotionOngkirNotif = false;
        for (let i = 0; i < count; i++) {
            const text = await elements.nth(i).textContent();
            if (text && text.includes('Kupon berhasil dipakai')) {
                PromotionOngkirNotif = true;
                break;
            }

        }
        if (PromotionOngkirNotif) {
            console.log(`Kupon berhasil dipakai : Diskon Ongkir ditemukan`);
            promotion.diskon_ongkir = 'yes';
        } else {
            console.log(`Kupon berhasil dipakai : Diskon Ongkir tidak ditemukan`);
            promotion.diskon_ongkir = 'No';
        }
    }
        async userClickCartIcon() {
        console.log(`------------------------------------`); 
        console.log(`User Click Cart Icon`);
        console.log(`------------------------------------`);
        await this.page.locator(this.cart).nth(0).click({ 
            force: true,
            timeout: 15000,
            trial: true  // Test click without performing it first
        });
        await this.page.waitForTimeout(3000);
        console.log(`User berhasil ke cart page`);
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

    async userValidateStockAfterCancelOrder(pdp_data) {
        console.log(`------------------------------------`); 
        console.log(`User Validate Stock After Cancel Order`);
        console.log(`------------------------------------`);

        try {
            const stock_before_order = pdp_data.Product_stock;
            let stock_after_cancel_order;

            console.log(`Refresh halaman...`);

            for (let i = 0; i < 10; i++) {
                
                // Refresh dan tunggu page load
                await this.page.reload();
                await this.page.waitForLoadState('networkidle');
                stock_after_cancel_order = await this.page.locator(this.stock).textContent();

                // Check if stock matches
                if (stock_after_cancel_order === stock_before_order) {
                    console.log(`✅ Stock valid pada percobaan ke-${i + 1}`);
                    console.log(`Stock before order: ${stock_before_order}`);
                    console.log(`Stock after cancel: ${stock_after_cancel_order}`);
                    return true; // Exit if stock matches
                }

                console.log(`Stock belum sama, refresh lagi ...`);
                await this.page.waitForTimeout(3000);
            }

            // If we get here, stock never matched
            throw new Error(`❌ Stock tidak kembali ke nilai awal (${stock_before_order}) setelah 10 kali percobaan. Current stock: ${stock_after_cancel_order}`);

        } catch (error) {
            console.error(`Error validating stock:`, error);
            throw error;
        }
    }
}

module.exports = {BohoProductDetailPage};