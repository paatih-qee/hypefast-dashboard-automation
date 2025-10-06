const { expect } = require("@playwright/test");

class CessaCartPage{

    constructor(page){
        this.page = page;
        
        this.product_name = '[class="product-name"]'
        this.product_container = '[class="woocommerce-cart-form__cart-item cart_item"]'
        this.product_price = '[class="woocommerce-Price-amount amount"]'
        this.qtt = '[class="input-text qty text"]'
        this.voucher_field = '[class="input-text"]'
        this.sku = '[class="sku_wrapper"]'
        this.cart_icon = '[class="wc-block-mini-cart__quantity-badge"]'
        this.checkout_button = '[class="checkout-button button alt wc-forward"]'
        this.snackbar = '[class="content-wrapper"]'
        this.terapkan_voucher_button = 'button[name="apply_coupon"][value="Terapkan"]'
        this.voucher_value = '.cart-discount.coupon-'
        this.promotion_ongkir_value = '[class="cart-discount coupon-diskon-ongkir"]'
        this.free_product_value = '[class="variation-Discount"]'
        this.product_name_list = '.product-name a'
        this.product_qtt = '[class="product-quantity"]'
        this.delete_product_icon = '[class="remove"]'
        this.delete_coupon_icon = '[class="woocommerce-remove-coupon"]'
        this.minus_button = '[data-testid="quantity-decrease"]'
        this.confirm_delete_button = '[data-testid="qty-confirm-yes"]'
    }

    async userCheckCartIsEmpty(){
        console.log(`------------------------------------`);
        console.log(`User Check Cart Is Empty`);
        console.log(`------------------------------------`);

        await this.page.waitForLoadState('networkidle', { timeout: 20000 });

        // Hapus kupon diskon selain ongkir terlebih dahulu
        const deleteableCoupons = this.page.locator(this.delete_coupon_icon);
        const couponCount = await deleteableCoupons.count();

        if (couponCount > 1) {

            // Loop ini akan berjalan hingga hanya tersisa 1 kupon
            while (await deleteableCoupons.count() > 1) {
                await deleteableCoupons.last().click();
                await this.page.waitForLoadState('networkidle');
            }
            console.log('Kupon selain diskon ongkir udah dihapus, gas lanjut');

        } else if (couponCount === 1) {
            console.log('Cuma ada kupon diskon ongkir, aman gas lanjut');

        } else { // Ini mencakup kasus count === 0
            console.log('Ga ada kupon sama sekali???');
        }

        const productRowLocator = this.page.locator(this.product_container);
        const productCount = await productRowLocator.count();
        
        if (productCount > 0) {
            console.log(`Ada ${productCount} produk di keranjang, hapus dulu gess...`);

            // Loop akan terus berjalan selama masih ada produk di keranjang
            while (await productRowLocator.count() > 0) {
                const firstProductRow = productRowLocator.first();
                const qtyInput = firstProductRow.locator(this.qtt);
                const minusButton = firstProductRow.locator(this.minus_button);

                let currentQty = parseInt(await qtyInput.inputValue());
                while (currentQty > 1) {
                    await minusButton.click();
                    await expect(qtyInput).toHaveValue(String(--currentQty), { timeout: 5000 });
                }

                await minusButton.click();

                const confirmButton = this.page.locator(this.confirm_delete_button);
                await expect(confirmButton).toBeVisible();
                await confirmButton.click();

                await this.page.waitForLoadState('networkidle');
            }
            
            console.log('Keranjang udah kosong, gas lanjut');

        } else {
            // Jika tidak ada produk dari awal
            console.log('Ga ada produk di keranjang, gas lanjut');
        }
    }

    async userCheckfirstProductInCheckout(cart_data, pdp_data){
        console.log(`------------------------------------`); 
        console.log(`user Check first Product In Checkout`);
        console.log(`------------------------------------`);

        console.log(`steps : userCheckfirstProductInCheckout`);
        const product_name = await this.page.locator(this.product_name_list).nth(0).textContent();
        console.log(`first Product name   : ${product_name}`)
        
        const product_price = await this.page.locator(this.product_price).nth(0).textContent();
        console.log(`first Product price  : ${product_price}`)

        const product_qtt = await this.page.locator(this.qtt).nth(0).inputValue();
        console.log(`first Product qtt    : ${product_qtt}`)

        const total_price_first_product = await this.page.locator(this.product_price).nth(2).textContent();
        console.log(`first Product total price : ${total_price_first_product}`)

        const calculate_total_price = parseInt(product_price.replace(/\D/g, "")) * parseInt(product_qtt);
        console.log(`calculate total price : ${calculate_total_price}`) 

        expect(parseInt(total_price_first_product.replace(/\D/g, ""))).toBe(calculate_total_price);

        // memasukan data prodak pertama ke cart_data
        cart_data.product_name = product_name;
        cart_data.Product_base_price = parseInt(product_price.replace(/\D/g, ""));
        cart_data.Product_qtt = parseInt(product_qtt);
        cart_data.Product_subtotal_price = parseInt(total_price_first_product.replace(/\D/g, ""));
        cart_data.Product_total_base_price = parseInt(total_price_first_product.replace(/\D/g, ""));

        const normalize = str => str
            ? str.replace(/[\u2013\u2014\-]/g, '-') // semua dash jadi '-'
                .replace(/\s+/g, ' ')
                .trim()
            : '';

        //validate prodak di cart dengan data prodak
        expect(cart_data.product_name).toBe(normalize(pdp_data.product_name));
        expect(cart_data.Product_base_price).toBe(pdp_data.Product_base_price);
        expect(cart_data.Product_qtt).toBe(pdp_data.qtt_Value);
        console.log(`Cart data validated with product data`);   

    }

    async userCheckPromotionAplied(promotion){
        console.log(`--------------------------------`);
        console.log(`steps : userCheckPromotionAplied`);
        console.log(`------------------------------------`); 
        await this.page.waitForTimeout(3000);

        // cek apakah ada notifikasi diskon gratis prodak 
        await this.page.locator(this.snackbar).first().waitFor({ state: 'visible', timeout: 30000 });
        await this.page.waitForTimeout(2000);

        const snackbarCount = await this.page.locator(this.snackbar).count();
        console.log(`Total snackbars found: ${snackbarCount}`);
        
        let promoFound = false;

        for (let i = 0; i < snackbarCount; i++) {
            const snackbarText = await this.page.locator(this.snackbar).nth(i).textContent();
            console.log(`Snackbar ${i + 1} message: ${snackbarText}`);
            
            // Cek apakah snackbar ini mengandung promotion message
            if (snackbarText && snackbarText.includes('Promo Gratis Produk berhasil digunakan')) {
                console.log(`Promotion message found in snackbar ${i + 1}`);
                promoFound = true;
                break; // Keluar dari loop karena sudah ditemukan
            }
        }

        if (promoFound) {
            console.log(`Processing promotion data...`);
                    
            const locators_product_name_list = this.page.locator(this.product_name_list);
            const locators_product_price_list = this.page.locator(this.product_price);
            const locators_product_Qtt_list = this.page.locator(this.product_qtt);

            const count = await locators_product_name_list.count();
            console.log(count);

                if (count === 0) {
                    console.log("Tidak ada produk di cart.");
                    return;
                }
            const lastProductName = await locators_product_name_list.nth(count - 1).textContent();
            console.log(`Nama produk terakhir di cart: ${lastProductName ? lastProductName.trim() : ''}`);
            const product_free_name = lastProductName ? lastProductName.trim() : '';
            promotion.product_free_name = product_free_name;

            const lastProductPrice = await locators_product_price_list.nth(count - 1 ).textContent();
            console.log(`harga produk terakhir di cart: ${lastProductPrice ? lastProductPrice.trim() : ''}`);
            const lastProductPriceInt = parseInt(lastProductPrice.replace(/\D/g, ""));
            promotion.product_free_price = lastProductPriceInt;

            const lastTotalProductPrice = await locators_product_price_list.nth(count - 1).textContent();
            console.log(`harga produk terakhir di cart: ${lastTotalProductPrice ? lastTotalProductPrice.trim() : ''}`);
            const lastTotalProductPriceInt = parseInt(lastTotalProductPrice.replace(/\D/g, ""));
            promotion.product_free_total_price = lastTotalProductPriceInt;    

            const lastProductQtt = await locators_product_Qtt_list.nth(count - 1).textContent();
            console.log(`qtt free prodak : ${lastProductQtt ? lastProductQtt.trim() : ''}`);
            const product_free_qtt = lastProductQtt ? lastProductQtt.trim() : '';
            promotion.product_free_qtt = product_free_qtt;

            var free_product_value = await this.page.locator(this.free_product_value).nth(1).textContent();
            console.log(`discount free product  : `, free_product_value);
            promotion.free_product_value = free_product_value;
        }      
        else{
            console.log(`Promo Gratis Produk tidak ditemukan`);
        }
        // cek value diskon ongkir 
        if (promotion.diskon_ongkir = 'yes'){
            const promotion_ongkir_value = await this.page.locator(this.promotion_ongkir_value).textContent();
            promotion.diskon_ongkir_value = parseInt(promotion_ongkir_value.replace(/\D/g, ""));
            console.log(`Diskon ongkir value extracted : ${promotion.diskon_ongkir_value}`);
        }
        else { 
            console.log(`Diskon ongkir tidak ditemukan`);
            promotion.diskon_ongkir_value = 0;
        }
    }

    async userInputAndValidateVoucherCode(voucher_code) {
        console.log(`------------------------------------`); 
        console.log(`user Input And Validate Voucher Code`);
        console.log(`------------------------------------`);

        await this.page.locator(this.voucher_field).fill(voucher_code.code);
        console.log(`Voucher code filled: ${voucher_code}`);
        await this.page.locator(this.terapkan_voucher_button).click();
        console.log(`Voucher code applied`);

        await this.page.waitForTimeout(3000);

    //    await this.page.locator(this.snackbar).nth(2).waitFor({ state: 'visible', timeout: 30000 });
    //    const snackbarText = await this.page.locator(this.snackbar).nth(1).textContent();
    //    console.log(`Snackbar message: ${snackbarText}`);
    //    if (!snackbarText.includes('Kode kupon berhasil diterapkan.')) {
    //        throw new Error(`Snackbar message does not confirm voucher code application: ${snackbarText}`);
    //    }
    //    console.log(`Voucher code applied successfully`); 

        const discountLocator = this.page.locator(this.voucher_value + voucher_code.code);
        await discountLocator.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
        if (await discountLocator.count() > 0) {
            const getDiscountValue = await discountLocator.textContent();
            console.log(`Coupon discount value  : ${getDiscountValue}`);
            
            var discountValue_int = parseInt(getDiscountValue.replace(/\D/g, ""));
            voucher_code.discountValue = discountValue_int; 
            console.log(`Discount value extracted : ${voucher_code.discountValue}`)
        }

    }

    async userClickCheckoutButton(){
        console.log(`------------------------------------`); 
        console.log(`user Click Checkout Button`);
        console.log(`------------------------------------`);

        await this.page.locator(this.checkout_button).click();
        console.log(`Checkout button clicked`);
    }

    async UserClickProduct(){
        console.log(`------------------------------------`); 
        console.log(`User Click Product`);
        console.log(`------------------------------------`);
        await this.page.locator(this.product_list).click();
    }

    async getAllData(cart_data) {
        console.log(`--------------------------------`);
        console.log(`steps : getAllData`);  
        console.log(`------------------------------------`); 

        let rawText = await this.page.locator(this.product_name).textContent();
        // Hilangkan harga jika menempel di belakang nama produk
        let productName = rawText.replace(/Rp[\d.,]+.*/, '').trim();
        // Ganti tanda hubung biasa dengan en dash jika perlu
        productName = productName.replace(/ - /g, ' – ');
        cart_data.product_name = productName;
        console.log(`Product Name in Cart: ${cart_data.product_name}`);


        cart_data.Product_base_price = await this.page.locator(this.product_price).nth(1).textContent();
        console.log(`Product Base Price in Cart: ${cart_data.Product_base_price}`);

        cart_data.Product_total_base_price = await this.page.locator(this.product_price).nth(1).textContent();
        console.log(`total Product Base Price in Cart: ${cart_data.Product_total_base_price}`);

        cart_data.Product_subtotal_price = await this.page.locator(this.product_price).nth(2).textContent();
        console.log(`SubTotal Product Price in Cart: ${cart_data.Product_subtotal_price}`);

        cart_data.qtt = await this.page.locator(this.qtt).inputValue();
        console.log(`Quantity in Cart: ${cart_data.qtt}`);
        
    }
    async verifyProductInCart(pdp_data, cart_data) {
        console.log(`------------------------------------`); 
        console.log(`verify Product In Cart`);
        console.log(`------------------------------------`);
        
        expect(cart_data.product_name).toContain(pdp_data.product_name);
        expect(cart_data.Product_base_price).toContain(pdp_data.Product_base_price);
        expect(cart_data.qtt).toContain(pdp_data.qtt_Value);

        var totalBasePrice  = parseInt(pdp_data.Product_base_price.replace(/\D/g, ""));
        var totalPrice = totalBasePrice * cart_data.qtt
        var totalPriceint =  parseInt(totalPrice);
        console.log(`totalPrice = `, totalPrice);

        var Product_total_base_price = parseInt (cart_data.Product_total_base_price.replace(/\D/g, ""));
        expect(Product_total_base_price).toBe(totalPriceint);

        console.log(`Product verification in cart successful`);
    }

}

module.exports = {CessaCartPage};