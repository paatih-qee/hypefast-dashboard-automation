const { expect } = require("@playwright/test");

class LuxcrimeProductDetailPage{

    constructor(page){
        this.page = page;

        this.tambah_ke_keranjang_button = '[class="single_add_to_cart_button button alt"]'
        this.product_name = '[class="product_title entry-title"]'
        this.product_price = '[class="woocommerce-Price-amount amount"]'
        this.product_variant_size = '[class="variable-item-span variable-item-span-button"]'
        this.product_variant_selected_shade = '[class="woo-selected-variation-item-name"]'
        this.snackbar = '[class="content-wrapper"]'
        this.stock = '[class="stock in-stock"]'
        this.sku = '[class="sku_wrapper"]'
        this.cart_icon = '[class="mbf-header__cart-label"]'
        this.qtt_input_field = '[class="input-text qty text"]'
        this.add_qtt_button = '[data-testid="main-quantity-input-increase"]'
        this.reduce_qtt_button = '[class="heim-qty heim-qty-minus"]'
    }

    async userChooseVariantShade(product_data) {
        console.log(`------------------------------------`); 
        console.log(`User Choose Variant Shade`);
        console.log(`------------------------------------`);

        await this.page.waitForTimeout(3000);
        await this.page.getByRole('radio', { name: product_data.shade }).nth(0).click();

        const selectedShade = await this.page.locator(this.product_variant_selected_shade, { hasText: product_data.shade }).textContent(); 
        const trimmedShade = selectedShade.replace(": ", "").trim(); 
        if (trimmedShade !== product_data.shade) {
            throw new Error(`Shade yang dipilih (${trimmedShade}) tidak sesuai dengan yang diharapkan (${product_data.shade})`);
        } else {
            console.log(`Shade ${product_data.shade} selected`);
        }
    }

    async userChooseVariantSize(product_data) {
        console.log(`------------------------------------`); 
        console.log(`User Choose Variant Size`);
        console.log(`------------------------------------`);

        await this.page.waitForTimeout(3000);
        await this.page.locator(this.product_variant_size, { hasText: product_data.size }).click();
        console.log(`Size ${product_data.size} selected`);
    }

    async userAddQttButton() {
        console.log(`------------------------------------`); 
        console.log(`User Add Qtt Button`);
        console.log(`------------------------------------`);
        await this.page.waitForTimeout(3000);

        await this.page.locator(this.add_qtt_button).click();

        console.log(`User click add qtt button`);
    }

    async getAllData(pdp_data){
        console.log(`------------------------------------`); 
        console.log(`get All Data`);
        console.log(`------------------------------------`);

        pdp_data.product_name = await this.page.locator(this.product_name).textContent();
        console.log(`Product Name: ${pdp_data.product_name}`);

        pdp_data.Product_stock = await this.page.locator(this.stock).textContent();
        console.log(`Product Stock: ${pdp_data.Product_stock}`);

        var Product_base_price = await this.page.locator(this.product_price).nth(3).textContent();
        var Product_base_price_int = parseInt(Product_base_price.replace(/\D/g, ""));
        pdp_data.Product_base_price = Product_base_price_int
        console.log(`Product Base Price: ${pdp_data.Product_base_price}`);

        pdp_data.product_sku = await this.page.locator(this.sku).textContent();
        console.log(`Product SKU: ${pdp_data.product_sku}`);

        var qtt_Value = await this.page.locator(this.qtt_input_field).nth(0).inputValue();
        pdp_data.qtt_Value = parseInt(qtt_Value);
        console.log(`Quantity Input Value: ${pdp_data.qtt_Value}`);
    }

    async userClickTambahKeKeranjang(product_data, promotion){
        console.log(`------------------------------------`); 
        console.log(`user Click Tambah Ke Keranjang`);
        console.log(`------------------------------------`);
        await this.page.locator(this.tambah_ke_keranjang_button).waitFor({ state: 'visible', timeout: 15000 });
        await this.page.waitForTimeout(3000); 
        await this.page.locator(this.tambah_ke_keranjang_button).click({ 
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
            if (text && text.includes('Coupon code applied successfully')) {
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

    async userClickCartIcon(){
        console.log(`------------------------------------`); 
        console.log(`User Click Cart Icon`);
        console.log(`------------------------------------`);
        await this.page.locator(this.cart_icon).nth(0).click({ 
            force: true,
            timeout: 15000,
            trial: true  // Test click without performing it first
        });
        await this.page.waitForTimeout(3000);
        console.log(`User berhasil ke cart page`);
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

module.exports = {LuxcrimeProductDetailPage};