const {expect} = require("@playwright/test");

class LuxcrimeCartPage{
    constructor(page){
        this.page = page;
        
        this.product_name = '[class="product-base-name"]'
        this.product_container = '[class="woocommerce-cart-form__cart-item cart_item"]'
        this.product_price = '[class="product-price hide-in-mobile"]'
        this.subtotal_price = '[class="product-subtotal hide-in-mobile"]'
        this.qtt = '[class="input-text qty text"]'
        this.voucher_field = '[class="input-text"]'
        this.sku = '[class="sku_wrapper"]'
        this.cart_icon = '[class="wc-block-mini-cart__quantity-badge"]'
        this.checkout_button = '[class="checkout-button button alt wc-forward"]'
        this.snackbar = '[class="content-wrapper"]'
        this.terapkan_voucher_button = 'button[name="apply_coupon"][value="Apply coupon"]'
        this.voucher_value = '.cart-discount.coupon-'
        this.promotion_ongkir_value = '[class="cart-discount coupon-free-shipping"]'
        this.free_product_value = '[class="variation-Discount"]'
        this.product_name_list = '[class="product-base-name"]'
        this.product_qtt = '[class="product-quantity hide-in-mobile"]'
        this.delete_product_icon = '[class="delete"]'
        this.delete_coupon_icon = '[class="woocommerce-remove-coupon"]'
        this.minus_button = '[data-testid="quantity-decrease"]'
        this.confirm_delete_button = '[data-testid="qty-confirm-yes"]'
    }

    async userCheckCartIsEmpty() {
        console.log(`------------------------------------`);
        console.log(`User Check Cart Is Empty`);
        console.log(`------------------------------------`);

        await this.page.waitForLoadState('networkidle', { timeout: 20000 });

        // Hapus kupon diskon selain ongkir terlebih dahulu
        // const deleteableCoupons = this.page.locator(this.delete_coupon_icon);
        // const couponCount = await deleteableCoupons.count();

        // if (couponCount > 1) {

        //     // Loop ini akan berjalan hingga hanya tersisa 1 kupon
        //     while (await deleteableCoupons.count() > 1) {
        //         await deleteableCoupons.last().click();
        //         await this.page.waitForLoadState('networkidle');
        //     }
        //     console.log('Kupon selain diskon ongkir udah dihapus, gas lanjut');

        // } else if (couponCount === 1) {
        //     console.log('Cuma ada kupon diskon ongkir, aman gas lanjut');

        // } else { // Ini mencakup kasus count === 0
        //     console.log('Ga ada kupon sama sekali???');
        // }

        const productRowLocator = this.page.locator(this.product_container);
        const productCount = await productRowLocator.count();

        if (productCount > 0) {
            while (await productRowLocator.count() > 0) {
                console.log(`Ada produknya, hapus dulu ges...`);

                const firstProductRow = productRowLocator.first();
                const qtyInput = firstProductRow.locator(this.qtt).nth(1);

                await qtyInput.click();

                await qtyInput.clear();

                await this.page.locator('body').click(); 
                
                const confirmButton = this.page.locator(this.confirm_delete_button);
                await expect(confirmButton).toBeVisible();
                console.log('Modal konfirmasi muncul, klik...');

                await confirmButton.click();

                await this.page.waitForTimeout(5000);
                console.log('Produknya udah dihapus, gas lanjut lagi...');
            }
        } else {
            console.log('Ga ada produk di cart, gas lanjut');
        }
    }

    async userCheckPromotionAplied(promotion){
        console.log(`--------------------------------`);
        console.log(`steps : userCheckPromotionAplied`);
        console.log(`------------------------------------`); 

        // cek apakah ada notifikasi diskon gratis prodak 
        await this.page.locator(this.snackbar).waitFor({ state: 'visible', timeout: 30000 });
        const snackbarText = await this.page.locator(this.snackbar).textContent();
        console.log(`Snackbar message: ${snackbarText}`);
        if (snackbarText.includes('Promo Freebies is applied in your cart')){
            
            const locators_product_name_list = this.page.locator(this.product_name_list);
            const locators_product_price_list = this.page.locator(this.product_price);
            const locators_product_subtotal_list = this.page.locator(this.subtotal_price);
            const locators_product_Qtt_list = this.page.locator(this.product_qtt);

            const count = await locators_product_name_list.count()
            console.log(count)

                if (count === 0) {
                    console.log("Tidak ada produk di cart.");
                    return;
                }
            const lastProductName = await locators_product_name_list.nth(count - 1).textContent();
            console.log(`Nama produk terakhir di cart: ${lastProductName ? lastProductName.trim() : ''}`);
            const product_free_name = lastProductName ? lastProductName.trim() : '';
            promotion.product_free_name = product_free_name;

            const lastProductPrice = await locators_product_price_list.last().textContent();
            console.log(`harga produk terakhir di cart: ${lastProductPrice ? lastProductPrice.trim() : ''}`);
            const lastProductPriceInt = parseInt(lastProductPrice.replace(/\D/g, ""));
            promotion.product_free_price = lastProductPriceInt;

            const lastTotalProductPrice = await locators_product_subtotal_list.last().textContent();
            console.log(`subtotal produk terakhir di cart: ${lastTotalProductPrice ? lastTotalProductPrice.trim() : ''}`);
            const lastTotalProductPriceInt = parseInt(lastTotalProductPrice.replace(/\D/g, ""));
            promotion.product_free_total_price = lastTotalProductPriceInt;    

            const lastProductQtt = await locators_product_Qtt_list.last().textContent();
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

    async userCheckFreeProductInCart(promotion){
        console.log(`------------------------------------`); 
        console.log(`user Check Free Product In Cart`);
        console.log(`------------------------------------`);
        
        try {
            // periksa snackbar free product
            const snackbarPromo = this.page.locator(this.snackbar, { hasText: 'Promo Freebies' });
            const snackbarPromoCount = await snackbarPromo.count();

            console.log(`Ada ${snackbarPromoCount} snackbar promo gratis produk ditemukan`);

            if (snackbarPromoCount > 0) {
                for (let i = 0; i < snackbarPromoCount; i++) {
                    const currentSnackbar = snackbarPromo.nth(i);
                    
                    const snackbarText = await currentSnackbar.textContent();
                    console.log(`Snackbar ${i+1} Text: ${snackbarText.trim()}`);
                }
            }

            // periksa free product dan ambil datanya
            const freeProducts = this.page.locator(this.product_container, { hasText: 'Free' });
            const freeProductCount = await freeProducts.count();

            if (freeProductCount === 0 && snackbarPromoCount > 0) {
                throw new Error('Inconsistent state: ada snackbar promo tapi gaada produk gratisnya');
            }

            if (freeProductCount > 0) {
                console.log(`\nAda ${freeProductCount} produk gratis nih, mengambil datanya...`);

                for (let i = 0; i < freeProductCount; i++) {
                    const currentProduct = freeProducts.nth(i);
                    const suffix = i === 0 ? '' : `_${i + 1}`;

                    // ambil product name
                    const nameElement = await currentProduct.locator(this.product_name + ' a:not(.delete)').count() > 0 
                        ? currentProduct.locator(this.product_name + ' a:not(.delete)')
                        : currentProduct.locator(this.product_name);
                    const name = (await nameElement.textContent()).split('Hapus')[0].trim();

                    // ambil data lainnya
                    const price = await currentProduct.locator(this.product_price).textContent();
                    const qty = await currentProduct.locator(this.product_qtt).textContent();
                    const subtotal = await currentProduct.locator(this.subtotal_price).textContent();
                    const discount = await currentProduct.getByRole('definition').textContent();

                    // simpen ke data testing
                    promotion[`product_free_name${suffix}`] = name;
                    promotion[`product_free_price${suffix}`] = parseInt(price.replace(/\D/g, ""));
                    promotion[`product_free_qtt${suffix}`] = parseInt(qty);
                    promotion[`product_free_total_price${suffix}`] = parseInt(subtotal.replace(/\D/g, ""));
                    promotion[`free_product_value${suffix}`] = discount.trim();

                    console.log(`\n--- Free Product ${i + 1} ---`);
                    console.log(`Name     : ${promotion[`product_free_name${suffix}`]}`);
                    console.log(`Price    : ${promotion[`product_free_price${suffix}`]}`);
                    console.log(`Quantity : ${promotion[`product_free_qtt${suffix}`]}`);
                    console.log(`Subtotal : ${promotion[`product_free_total_price${suffix}`]}`);
                    console.log(`Discount : ${promotion[`free_product_value${suffix}`]}`);
                }
            } else {
                console.log('Ga ada produk gratis nih?');
            }
        } catch (error) {
            console.log('Error checking free products:', error);
            throw error;
        }
    }

    async userCheckAppliedVoucherInCart(promotion) {
        console.log(`------------------------------------`); 
        console.log(`user Check Voucher Applied In Cart`); // term: voucher = coupon
        console.log(`------------------------------------`);

        try {
            // periksa voucher
            const vouchers = this.page.locator('tr[class^="cart-discount coupon-"]');
            const voucherCount = await vouchers.count();

            // jika ada voucher, ekstrak datanya
            if (voucherCount > 0) {
                console.log(`\nFound ${voucherCount} vouchers`);

                let nonOngkirVoucher = 0;
                let ongkirVoucher = 0;

                for (let i = 0; i < voucherCount; i++) {
                    const currentVoucher = vouchers.nth(i);

                    const getVoucherName = await currentVoucher.locator('th').textContent();
                    const name = getVoucherName.trim();

                    const getVoucherValue = await currentVoucher.locator(`[data-title='${name.trim()}']`).textContent();
                    const value = parseInt(getVoucherValue.replace(/\D/g, ""));

                    // cek apakah voucher diskon ongkir
                    const isOngkir = name.toLowerCase().includes('shipping');

                    console.log(`\n--- Voucher ${i + 1} ---`);

                    // simpan ke data testing, kecuali yang mengandung ongkir
                    if (!isOngkir) {
                        const suffix = nonOngkirVoucher === 0 ? '' : `_${nonOngkirVoucher + 1}`;
                        promotion[`voucher_name${suffix}`] = name;
                        promotion[`voucher_value${suffix}`] = value;

                        console.log(`Name  : ${promotion[`voucher_name${suffix}`]}`);
                        console.log(`Value : ${promotion[`voucher_value${suffix}`]}`);
                        console.log(`Type  : Non-Ongkir`);

                        nonOngkirVoucher++;
                    }

                    // yang mengandung ongkir disimpan terpisah
                    if (isOngkir) {
                        promotion.diskon_ongkir = name;
                        promotion.diskon_ongkir_value = value;

                        console.log(`Name  : ${promotion.diskon_ongkir}`);
                        console.log(`Value : ${promotion.diskon_ongkir_value}`);
                        console.log(`Type  : Ongkir`);

                        ongkirVoucher++;
                    }
                }

                console.log(`\n--- Summary of Vouchers ---`);
                console.log(`Total Non-Ongkir Vouchers : ${nonOngkirVoucher}`);
                console.log(`Total Ongkir Vouchers     : ${ongkirVoucher}`);
            } else {
                console.log('\nNo vouchers applied');
            }

            return promotion;

        } catch (error) {
            console.error('Error checking coupons:', error);
            throw error;
        }
    }

    async userCheckfirstProductInCart(cart_data, pdp_data){
        console.log(`------------------------------------`); 
        console.log(`user Check first Product In Cart`);
        console.log(`------------------------------------`);

        console.log(`steps : userCheckfirstProductInCart`);
        const product_name = await this.page.locator(this.product_name_list).nth(0).textContent();
        console.log(`first Product name   : ${product_name}`)
        
        const product_price = await this.page.locator(this.product_price).nth(0).textContent();
        console.log(`first Product price  : ${product_price.trim()}`)

        const product_qtt = await this.page.locator(this.qtt).nth(0).inputValue();
        console.log(`first Product qtt    : ${product_qtt}`)

        const total_price_first_product = await this.page.locator(this.subtotal_price).first().textContent();
        console.log(`first Product total price : ${total_price_first_product.trim()}`)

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

    async userInputAndValidateVoucherCode(voucher_code){
        console.log(`------------------------------------`); 
        console.log(`user Input And Validate Voucher Code`);
        console.log(`------------------------------------`);

        await this.page.locator(this.voucher_field).fill(voucher_code.code);
        console.log(`Voucher code: ${voucher_code}`);
        await this.page.locator(this.terapkan_voucher_button).click();
        console.log(`Voucher code applied`);

        await this.page.waitForTimeout(3000);

        await this.page.locator(this.snackbar).nth(1).waitFor({ state: 'visible', timeout: 30000 });
        const snackbarText = await this.page.locator(this.snackbar).nth(1).textContent();
        console.log(`Snackbar message: ${snackbarText}`);
        if (!snackbarText.includes('Coupon code applied successfully.')) {
            throw new Error(`Snackbar message does not confirm voucher code application: ${snackbarText}`);
        }
        console.log(`Voucher code applied successfully`); 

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

}
module.exports = {LuxcrimeCartPage};