const { expect } = require("@playwright/test");
const { error, time } = require("console");

class CessaCheckoutpage{

    constructor(page){
        this.page = page;
        
        this.First_name_field = '[data-testid="checkout-input-billing-first-name"]'
        this.Last_name_field = '[data-testid="checkout-input-billing-first-name"]'
        this.Email_field = '[name="billing_email"]'
        this.Phone_field = '[name="billing_phone"]'
        this.Address_field = '[id="billing_full_address"]'
        this.City_droplist = '[id="select2-billing_address_search-container"]'
        this.City_field = '[class="select2-search__field"]'
        this.city_result = '[class="select2-results__option select2-results__option--highlighted"]'
        this.comment_field = '[name="order_comments"]'
        this.voucher_field = '[id="coupon_code"]'
        this.terapkan_voucher_button = '[class="heim-woocommerce-checkout-coupon-form-button button"]'
        this.tnc_radio_button = '[id="terms"]'

        this.product_name_list = '[class="product-name"]'
        this.product_name = '[data-testid="checkout-text-product-name"]'
        this.product_qtt = '[data-testid="checkout-product-quantity"]'
        this.base_price_product = '[class="product-total"]'

        this.sub_total_price = '[class="cart-subtotal"]'
        this.voucher_ammount = '[class="cart-discount"]'   
        this.voucher_value = '.cart-discount.coupon-'
        this.diskon_ongkir_value = '.shipping-total .woocommerce-Price-amount.amount bdi'
        this.total_price = '[class="order-total"]'
        this.biaya_layanan = '[class="fee"]'
        this.shipping_method = '[class="woocommerce-shipping-methods"]'
        this.fee_amount = '[class="woocommerce-Price-amount amount"]'
        this.total_product_price = '[class="product-total"] bdi'
        this.cart_name = 'tr[class="cart_ item"] td.product-name'
        this.free_product_value = '[class="variation-Discount"]'
        this.bayar_sekarang_Button = '[name="woocommerce_checkout_place_order"]'
        this.payment_cod = '[class="payment_method_container_cod"]'
        this.cod_confirm = '[class="button button-primary"]'
        this.payment_metode_section = '[class="input-radio"]'
        this.expand_product_list_section = '[class="expand-text"]'
        this.product_price = '[class="woocommerce-Price-amount amount"]'

        this.price_element = '.woocommerce-Price-amount.amount'

        this.shipping_fee_row_in_order_summary = 'td[data-title="Pengiriman"]'
        this.final_shipping_fee_if_its_free = 'span:has-text("Gratis")'
        this.crossed_shipping_fee = 'del .woocommerce-Price-amount.amount'

        this.shipping_category = '[data-testid="shipping-rates__category"]'
        this.shipping_name = '[data-testid="shipping-rates__category-title"]'
        this.shipping_base_price = '[data-testid="shipping-rates__category-base-price"]'
        this.shipping_final_price = '[data-testid="shipping-rates__category-final-price"]'
        this.shipping_with_cod_eligibility = '[data-testid="shipping-rates__cod-eligibility"]'

    }

    async userSelectShippingCategoryThatSupportCOD() {
        console.log(`------------------------------------`);
        console.log(`user select Shipping Category That Support COD`);
        console.log(`------------------------------------`);

        const shippingCategory = this.page
            .locator(this.shipping_category)
            .filter({ has: this.page.locator(this.shipping_with_cod_eligibility) })
            .first()
            .locator('input[type="radio"]');

        try {
            await shippingCategory.check({ timeout: 2000 });
            console.log(`Kategori COD dipilih!`);
        } catch {
            throw new Error('Tidak ada kategori shipping yang support COD');
        }
    }

    async userConfirmCODPaymentMethod(){
        console.log(`------------------------------------`);
        console.log(`user Confirm COD Payment Method`);
        console.log(`------------------------------------`);

        await this.page.locator(this.cod_confirm).click();
        await this.page.waitForTimeout(2000);
        console.log(`COD payment method confirmed`);
    }

    async userClickCODPaymentMethod(){  
        console.log(`------------------------------------`);
        console.log(`user Click COD Payment Method`);
        console.log(`------------------------------------`);
        await this.page.waitForLoadState('networkidle', { timeout: 30000 });
        await this.page.waitForTimeout(2000); 
        await this.page.locator(this.payment_metode_section).nth(1).click();
        await this.page.waitForTimeout(2000);
        console.log(`COD payment method clicked`);
    }

    async userClickBayarSekarangButton(){
        console.log(`------------------------------------`); 
        console.log(`user Click Bayar Sekarang Button`);
        console.log(`------------------------------------`);

        await this.page.locator(this.bayar_sekarang_Button).click();
    }

    async userValidateFreeProductsInCheckout(promotion, checkout_data) {
        console.log(`------------------------------------`); 
        console.log(`User Validate Free Products In Checkout`);
        console.log(`------------------------------------`);

        try {
            // hitung free product dari cart
            let freeProductsFromCart = 0;
            let i = 1;
            while (true) {
                const suffix = i === 1 ? '' : `_${i}`;
                if (!promotion[`product_free_name${suffix}`]) break;
                freeProductsFromCart++;
                i++;
            }
            console.log(`Produk gratis dari cart: ${freeProductsFromCart}`);

            // periksa free product di checkout
            const freeProductsInCheckout = this.page.locator(this.product_name_list).filter({ hasText: 'Free' });
            const freeProductsCount = await freeProductsInCheckout.count();
            console.log(`Produk gratis yang ada di checkout: ${freeProductsCount}`);

            // validasi jumlahnya
            expect(freeProductsCount).toBe(freeProductsFromCart);
            console.log(`Jumlah free products di checkout sesuai dengan cart.`);

            // ambil datanya dan validasi
            if (freeProductsCount > 0) {
                let totalValueFreeProductsPrice = 0;

                for (let i = 0; i < freeProductsCount; i++) {
                    const currentProduct = freeProductsInCheckout.nth(i);
                    const suffix = i === 0 ? '' : `_${i + 1}`;

                    // ambil data free product
                    const productNameText = await currentProduct.locator(this.product_name).textContent();
                    const productQtyText = await currentProduct.locator(this.product_qtt).textContent();
                    const totalPriceText = await currentProduct.locator(this.total_product_price).textContent();
                    const discountValueText = await currentProduct.locator(this.free_product_value).nth(1).textContent();

                    const product_name = productNameText.split('×')[0].trim();
                    const product_qty = parseInt(productQtyText.replace(/\D/g, ''));
                    const total_price = parseInt(totalPriceText.replace(/\D/g, ''));
                    const discount_value = discountValueText.trim();

                    // simpan ke data testing
                    checkout_data[`product_Free_name${suffix}`] = product_name;
                    checkout_data[`qtt_free_product${suffix}`] = product_qty;
                    checkout_data[`free_product_price${suffix}`] = total_price;
                    checkout_data[`free_product_value${suffix}`] = discount_value;

                    // validasi, compare dengan promotion data
                    console.log(`\nValidating free product ${i + 1}...`);
                    if (promotion[`product_free_name${suffix}`]) {
                        expect(checkout_data[`product_Free_name${suffix}`]).toBe(promotion[`product_free_name${suffix}`]);
                        expect(checkout_data[`qtt_free_product${suffix}`]).toBe(parseInt(promotion[`product_free_qtt${suffix}`]));
                        expect(checkout_data[`free_product_price${suffix}`]).toBe(promotion[`product_free_price${suffix}`]);
                        expect(checkout_data[`free_product_value${suffix}`]).toBe(promotion[`free_product_value${suffix}`]);

                        console.log(`Name     : ${checkout_data[`product_Free_name${suffix}`]}`);
                        console.log(`Quantity : ${checkout_data[`qtt_free_product${suffix}`]}`);
                        console.log(`Price    : ${checkout_data[`free_product_price${suffix}`]}`);
                        console.log(`Discount : ${checkout_data[`free_product_value${suffix}`]}`);
                    }

                    // hitung total harga free product (harusnya 0)
                    if (checkout_data[`free_product_price${suffix}`]) {
                        totalValueFreeProductsPrice += checkout_data[`free_product_price${suffix}`];
                    }
                }

                console.log(`\nTotal harga semua produk gratis: ${totalValueFreeProductsPrice}`);
                checkout_data.total_free_product_price = totalValueFreeProductsPrice;

                console.log(`\n--- Semua produk gratis di checkout sudah sesuai dengan produk gratis di cart. ---`);
            } else {
                console.log('Free products not found in checkout that matches cart.');
            }
        } catch (error) {
            console.error('Error validating free products:', error);
            throw error;
        }
    }

    async userValidateFirstProduct(cart_data, checkout_data){
        console.log(`------------------------------------`);
        console.log(`Validating first product in checkout`);
        console.log(`------------------------------------`);

        // Ambil semua elemen dengan class "product-name"
        const product_name = this.page.locator(this.product_name);
        const count = await product_name.count();
        const normalize = str => str
            ? str.replace(/[\u2013\u2014\-]/g, '-') // semua dash jadi '-'
                .replace(/\s+/g, ' ')
                .trim()
                .toLowerCase()
            : '';

        for (let i = 0; i < count; i++) {
            const text = await product_name.nth(i).textContent();
            const cleaned = text.replace(/\s+/g, ' ').trim();
            // Hilangkan "× angka" di akhir (misal: × 4)
            let Product_name = cleaned
                .replace(/Rp[\d.,\s]+/g, '')  // Hilangkan harga
                .replace(/×\s*\d+$/g, '')     // Hilangkan quantity
                .trim();            
            if (Product_name && normalize(Product_name).includes(normalize(cart_data.product_name))) {
                // Jika ditemukan yang mengandung string yang diinginkan, return text-nya
                console.log(`Product name found: ${Product_name}`);
                checkout_data.product_name = Product_name;
                console.log(`checkout_data.product_name found >>>> : ${checkout_data.product_name}`);
                // Ambil total harga produk pertama
                var fee_amount = await this.page.locator(this.total_product_price).nth(0).textContent();
                var fee_amount_int  = parseInt(fee_amount.replace(/\D/g, ""));
                checkout_data.total_first_product_price = fee_amount_int;
                console.log(`fee_amount_int = `, fee_amount_int);
                // ambil qtt produk
                console.log(`i disini = `, i);
                const qtt = await this.page.locator(this.product_qtt).nth(i).textContent();
                var product_qtt_int  = parseInt(qtt.replace(/\D/g, ""));
                checkout_data.qtt_first_product = product_qtt_int;
                console.log(`product_qtt_int = `, product_qtt_int);

                break
            }
        }
        //compare data checkout dengan cart_data
        expect(checkout_data.product_name).toBe(cart_data.product_name); 
        expect(checkout_data.qtt_first_product).toBe(cart_data.Product_qtt);
        expect(checkout_data.total_first_product_price).toBe(cart_data.Product_total_base_price);
        console.log(`checkout_data.product_name = ${checkout_data.product_name}`);
        console.log(`checkout_data.qtt_first_product = ${checkout_data.qtt_first_product}`);
        console.log(`checkout_data.total_first_product_price = ${checkout_data.total_first_product_price}`);

        console.log(`compare data checkout dengan cart_data sudah sesuai`);
    }

    async userValidateVoucherInCheckout(promotion, checkout_data){
        console.log(`------------------------------------`); 
        console.log(`user Validate Voucher In Checkout`);
        console.log(`------------------------------------`);

        try {
            // hitung jumlah voucher dari cart
            let voucherFromCart = 0;
            let i = 1;
            while (true) {
                const suffix = i === 1 ? '' : `_${i}`;
                if (!promotion[`voucher_name${suffix}`]) break;
                voucherFromCart++;
                i++;
            }

            await this.page.waitForTimeout(5000);

            // periksa dan hitung voucher di checkout
            const vouchers = this.page.locator('tr[class^="cart-discount coupon-"]');
            const voucherCount = await vouchers.count();

            // kalau ada voucher di cart, maka harus ada di checkout
            if (voucherFromCart > 0) {
                // validasi jumlah voucher di checkout
                console.log(`\n--- Validating Vouchers in Checkout ---`);
                console.log(`excluding ongkir vouchers`);
                console.log(`\nvouchers in checkout: ${voucherCount}, vouchers from cart: ${voucherFromCart}`);

                expect(voucherCount).toBe(voucherFromCart);
                console.log(`Number of voucher in checkout already validated`);
            }

            let totalVoucherValue = 0;
            if (voucherCount > 0) {

                // ambil data setiap voucher di checkout
                for (let i = 0; i < voucherCount; i++) {
                    const currentVoucher = vouchers.nth(i);
                    const suffix = i === 0 ? '' : `_${i + 1}`;

                    // dapetin nama voucher
                    const getVoucherName = await currentVoucher.locator('th').textContent();
                    const name = getVoucherName.trim();

                    // dapetin value voucher
                    const getVoucherValue = await currentVoucher.filter({hasText: name}).locator('span[class="woocommerce-Price-amount amount"]').textContent();
                    const valueStr = getVoucherValue.replace(/\D/g, "").trim();
                    const valueInt = parseInt(valueStr);

                    // simpan ke data testing
                    checkout_data[`voucher_name${suffix}`] = name;
                    checkout_data[`voucher_value${suffix}`] = valueInt;

                    // validasi, compare dengan promotion data
                    if(promotion[`voucher_name${suffix}`]) {
                        expect(checkout_data[`voucher_name${suffix}`]).toBe(promotion[`voucher_name${suffix}`]);
                        expect(checkout_data[`voucher_value${suffix}`]).toBe(promotion[`voucher_value${suffix}`]);

                        console.log(`\n--- Voucher ${i + 1} ---`);
                        console.log(`Name  : ${checkout_data[`voucher_name${suffix}`]}`);
                        console.log(`Value : ${checkout_data[`voucher_value${suffix}`]}`);
                    }

                    // hitung total value voucher (kecuali ongkir)
                    if (checkout_data[`voucher_value${suffix}`]) {
                        totalVoucherValue += checkout_data[`voucher_value${suffix}`];
                    }
                }

                console.log(`\nTotal voucher value (excluding ongkir): ${totalVoucherValue}`);
                
            } else {
                console.log(`No vouchers found in checkout.`);
            }
            
            checkout_data.total_voucher_value = totalVoucherValue;
            
        } catch (error) {
            console.error('Error validating vouchers:', error);
            throw error;
        }
    }

    async userCheckSelectedShippingCategory(checkout_data) {
        console.log(`---------------------------------------`); 
        console.log(`User Check Selected Shipping Category`);
        console.log(`---------------------------------------`);

        // buat waktu tunggu untuk load shipping options
        await this.page.waitForTimeout(5000);

        try {
            // periksa shipping category yang automatic selected
            const shippingCatgeory = this.page.locator(this.shipping_category);
            const selectedShipping = await shippingCatgeory.filter({ has: this.page.getByRole('radio', { checked: true }) }).first();
            console.log('\nKategori Pengiriman dipilih otomatis!')

            // ambil nama kategorinya
            const categoryName = await selectedShipping.locator(this.shipping_name).textContent();
            console.log('Kategori Pengiriman                : ' + categoryName);

            // ambil harga pengirimannya
            const shippingFeeText = await selectedShipping.locator(this.shipping_final_price).textContent();
            const shippingFeeInt = parseInt(shippingFeeText.replace(/\D/g, ""));
            console.log('Harga pengiriman akhir             : ' + shippingFeeInt);

            // periksa apakah ada diskon dengan memeriksa apakah ada base price
            const basePrice = selectedShipping.locator(this.shipping_base_price);
            const isBasePriceVisible = await basePrice.isVisible();

            // periksa juga apakah ada icon diskon di kategorinya
            const shippingDiscountIcon = selectedShipping.locator('svg');
            const isDiscountIconVisible = shippingDiscountIcon.isVisible();

            // periksa apakah mendukung COD
            const codEligibilityText = await selectedShipping.locator(this.shipping_with_cod_eligibility);
            const isCodEligible = codEligibilityText.isVisible();
            console.log('Mendukung COD                      : ' + (isCodEligible ? 'Ya, COD tersedia' : 'Tidak, COD tidak tersedia'));

            // karena gatau value diskonnya berapa, jadi hitung selisihnya
            let amountSaved = 0;

            if(isBasePriceVisible && isDiscountIconVisible) {
                const basePriceText = await basePrice.textContent();
                const basePriceInt = parseInt(basePriceText.replace(/\D/g, ""));

                console.log('Harga pengiriman before discount   : ' + basePriceInt);

                console.log('\nKategori Pengiriman ini memiliki diskon!\n')

                // kalkulasi penghematan
                amountSaved = basePriceInt - shippingFeeInt;
                console.log('User hemat biaya pengiriman sebesar ' + 'Rp. ' + amountSaved);

            } else {
                console.log('\nKategori Pengiriman ini tidak mendapatkan diskon!\n')
            }

            // simpan ke data testing
            checkout_data.shipping_fee = shippingFeeInt;
            amountSaved === 0 ? checkout_data.shipping_discount_value = 0 : checkout_data.shipping_discount_value = amountSaved;

        } catch (error) {
            console.error('Error checking and choosing shipping category:', error);
            throw error;
        }
        
    }

    async userValidateShippingFee(checkout_data) {
        console.log(`------------------------------------`);
        console.log(`User Validate Shipping Fee`);
        console.log(`------------------------------------`);

        // elemen baris ongkir di tabel ringkasan order
        const shippingFeeRow = this.page.locator(this.shipping_fee_row_in_order_summary);

        // helper untuk parsing harga
        const parsePrice = (text) => {
            if (!text) return null;
            if (text.trim().toLowerCase() === "gratis") return 0;
            return parseInt(text.replace(/\D/g, "")) || 0;
        };

        let finalShippingFee = null;
        let savedAmount = 0; // selisih harga pengiriman asli dan harga setelah diskon 

        // ambil final shipping fee
        try {
            const isGratis = await shippingFeeRow.locator(this.final_shipping_fee_if_its_free).isVisible(); // kalau gratis, locatornya beda, punya tag <span> dengan text "Free"

            if (isGratis) {
                finalShippingFee = 0;
            } else {
                const shippingFeeElements = shippingFeeRow.locator(this.price_element); // elemen harga shipping fee
                const feeCount = await shippingFeeElements.count();
                if (feeCount === 0) {
                    throw new Error(`Tidak menemukan elemen harga shipping.`);
                }

                const lastPriceText = await shippingFeeElements.nth(feeCount - 1).textContent(); // kalau tidak gratis, elemen harganya ada di posisi terakhir
                finalShippingFee = parsePrice(lastPriceText);
            }
        } catch (err) {
            throw new Error(`Gagal membaca final shipping fee: ${err.message}`);
        }

        // hitung saved amount jika ada diskon
        if (checkout_data.shipping_discount_value) {
            try {
                const crossedShippingFee = shippingFeeRow.locator(this.crossed_shipping_fee);

                if (!(await crossedShippingFee.isVisible())) {
                    throw new Error(`Data bilang ada diskon, tapi tag <del> tidak ditemukan di UI.`);
                }

                const originalShippingFee = parsePrice(await crossedShippingFee.textContent());
                savedAmount = originalShippingFee - finalShippingFee; // selisih harga asli dan harga final setelah diskon

                console.log(`Pengiriman memiliki diskon!`);
                console.log(`Harga pengiriman asli (sebelum diskon)  : ${originalShippingFee}`);
                console.log(`Harga pengiriman final (setelah diskon) : ${finalShippingFee}`);
                console.log(`Amount yang dihemat karena diskon       : ${savedAmount}`);

            } catch (err) {
                throw new Error(`Gagal menghitung diskon shipping: ${err.message}`);
            }
        } else {
            console.log(`Pengiriman tidak memiliki diskon.`);
            console.log(`Harga pengiriman final (tanpa diskon)      : ${finalShippingFee}`);
        }

        // validasi final shipping fee dan saved amount
        expect(finalShippingFee).toBe(checkout_data.shipping_fee);
        expect(savedAmount).toBe(checkout_data.shipping_discount_value);

        console.log(`\n--- Shipping Fee Validated ---\n`);

    }

    async userCheckandValidateCODPayment(checkout_data) {
        console.log(`------------------------------------`); 
        console.log(`User Validate COD Payment`);
        console.log(`------------------------------------`);
        
        let biaya_COD_int = 0;
        let discountCodInt =  0;

        const codLocator = this.page.locator('li.selected-payment-method').filter({ hasText: 'COD' });
        if (await codLocator.count() > 0) {
            // ambil biaya COD
            const getCODFee = await this.page.locator('[data-fees="biaya-coddiskon-cod"]').nth(1).textContent();
            biaya_COD_int = parseInt(getCODFee.replace(/\D/g, ""));

             // kalau di cessa ada diskon cod
            const discountCodRow = await this.page.locator('tr.fee').nth(1);
            const getDiscountCod = await discountCodRow.locator('span[class="woocommerce-Price-amount amount"]').textContent();
            const discountCodStr = getDiscountCod.replace(/\D/g, "").trim();
            discountCodInt = parseInt(discountCodStr);
        }

        console.log(`COD fee      : ${biaya_COD_int}`);
        console.log(`Discount COD : ${discountCodInt}`);

        // validasi
        if (biaya_COD_int > 0 && discountCodInt > 0) {
            console.log('COD Payment & Fee Validated');
        } else {
            throw new Error('COD Payment & Fee not valid');
        }

        // simpan ke data testing
        checkout_data.cod_fee = biaya_COD_int;
        checkout_data.discount_cod = discountCodInt;
        
    }

    async UserValidateSubTotalPrice(checkout_data){
        console.log(`------------------------------------`); 
        console.log(`User Validate SubTotal Price`);
        console.log(`------------------------------------`);

        const sub_total_price = await this.page.locator(this.sub_total_price).textContent();
    console.log(`Raw subtotal text: "${sub_total_price}"`);
    
    // Method 1: Extract semua digit dan gabungkan
    var sub_total_price_int = parseInt(sub_total_price.replace(/\D/g, ""));
    
    // Method 2: Extract hanya angka setelah "Rp"
    const rpMatch = sub_total_price.match(/Rp[\s\d.,]+/);
    if (rpMatch) {
        const rpValue = rpMatch[0].replace(/[^\d]/g, "");
        sub_total_price_int = parseInt(rpValue);
        console.log(`Extracted from Rp value: ${sub_total_price_int}`);
    }
    
    // Method 3: Split dan ambil bagian terakhir yang mengandung Rp
    const parts = sub_total_price.split(/\s+/);
    const rpPart = parts.find(part => part.includes('Rp'));
    if (rpPart) {
        sub_total_price_int = parseInt(rpPart.replace(/\D/g, ""));
        console.log(`Extracted from Rp part: ${sub_total_price_int}`);
    }

    console.log(`Final sub_total_price: ${sub_total_price_int}`);

    var total_price_int = parseInt(checkout_data.total_first_product_price) + 
                         parseInt(checkout_data.total_second_product_price || 0) + 
                         parseInt(checkout_data.total_third_product_price || 0) +
                         parseInt(checkout_data.total_free_product_price || 0)
    console.log(`total_price_int calculated: ${total_price_int}`);

    checkout_data.sub_total_price = sub_total_price_int;

    expect(sub_total_price_int).toBe(parseInt(total_price_int));
    }

    async userValidateTotalPrice(checkout_data){ // pisahin validasi buat cod nya, pake fungsinya di scenario yang pake cod
        console.log(`------------------------------------`); 
        console.log(`user Validate Total Price`);
        console.log(`------------------------------------`);        

        // tampilkan semua komponen harga
        console.log(`\n--- Price Components in Checkout ---\n`);
        console.log(`Subtotal Price         : ${checkout_data.sub_total_price}`);
        console.log(`Shipping Fee           : ${checkout_data.shipping_fee}`);
        console.log(`COD Fee                : ${checkout_data.cod_fee}`);
        console.log(`Discount COD           : ${checkout_data.discount_cod}`)
        console.log(`Voucher Value          : ${checkout_data.total_voucher_value}`);

        // hitung total price, total = subtotal + shipping fee + biaya cod jika ada - voucher value
        const total_price_calculated = (checkout_data.sub_total_price + checkout_data.shipping_fee + checkout_data.cod_fee) - (checkout_data.discount_cod  + checkout_data.total_voucher_value);
        console.log(`\nTotal price calculated : (${checkout_data.sub_total_price} + ${checkout_data.shipping_fee} + ${checkout_data.cod_fee}) - (${checkout_data.discount_cod} + ${checkout_data.total_voucher_value})`);
        console.log(`Total price calculated : ${total_price_calculated}`);

        // ambil total price di checkout UI
        const total_price_text = await this.page.locator(this.total_price).textContent();
        const total_price_int  = parseInt(total_price_text.replace(/\D/g, ""));

        // validasi total price
        expect(total_price_int).toBe(total_price_calculated);
        
        console.log(`Total price from UI    : ${total_price_int}`);
        console.log(`\n--- Total price already validated ---`);

    }

    async UserValidatePerproductPriceFirstProduct(pdp_data, checkout_data){
        console.log(`------------------------------------`); 
        console.log(`User Validate Perproduct Price First Product`);
        console.log(`------------------------------------`);

        const base_price_product = await this.page.locator(this.base_price_product).nth(1).textContent();
        var total_base_price_product_int  = parseInt(base_price_product.replace(/\D/g, ""));
        console.log(`total_base_price_product_int = `, total_base_price_product_int);

        const qtt = await this.page.locator(this.product_qtt).nth(0).textContent();
        var product_qtt_int  = parseInt(qtt.replace(/\D/g, ""));
        console.log(`product_qtt_int = `, product_qtt_int);

        expect(product_qtt_int).toBe(parseInt(pdp_data.qtt_Value));

        var base_prie_product_perproduct = total_base_price_product_int / product_qtt_int;
        console.log(`base_prie_product_perproduct = `, base_prie_product_perproduct);  

        expect(base_prie_product_perproduct).toBe(parseInt(pdp_data.Product_base_price));

        checkout_data.total_first_product_price = total_base_price_product_int
    }

    async UserInputFirstName(buyer_data){
        console.log(`------------------------------------`); 
        console.log(`User Input First Name`);
        console.log(`------------------------------------`);
        await this.page.waitForTimeout(2000); 
        await this.page.locator(this.First_name_field).fill(buyer_data.first_name);
        console.log(`First Name filled`);
    }
    async UserInputLastName(buyer_data){
        console.log(`------------------------------------`); 
        console.log(`User Input Last Name`);
        console.log(`------------------------------------`);

        await this.page.locator(this.Last_name_field).fill(buyer_data.last_name);
        console.log(`Last Name filled`);
    }

    async UserInputWilayahAddress(buyer_data){
        console.log(`------------------------------------`); 
        console.log(`User Input Wilayah Address`);
        console.log(`------------------------------------`);

        await this.page.locator(this.City_droplist).click();
        await this.page.locator(this.City_field).fill(buyer_data.kode_pos);
        await this.page.waitForTimeout(2000); 
        await this.page.locator(this.city_result).click();
        console.log(`City filled`);
    }
    async UserInputEmail(buyer_data){
        console.log(`------------------------------------`); 
        console.log(`User Input Email`);
        console.log(`------------------------------------`);

        await this.page.locator(this.Email_field).fill(buyer_data.email);
        console.log(`Email filled`);
    }
    async UserInputPhone(buyer_data){
        console.log(`------------------------------------`); 
        console.log(`User Input Phone`);
        console.log(`------------------------------------`);

        await this.page.locator(this.Phone_field).fill(buyer_data.phone_number);
        console.log(`Phone Number filled`);
    }
    async UserInputAddress(buyer_data){
        console.log(`------------------------------------`); 
        console.log(`User Input address`);
        console.log(`------------------------------------`);

        await this.page.locator(this.Address_field).fill(buyer_data.address);
        console.log(`Address filled`);
    }

    async UserInputComment(buyer_data)
    {
        console.log(`------------------------------------`); 
        console.log(`User Input comment`);
        console.log(`------------------------------------`);

        await this.page.locator(this.comment_field).fill(buyer_data.comment);
        console.log(`Comment filled`);
    }

    async userClickTNC() {
        console.log(`------------------------------------`); 
        console.log(`User click TnC`);
        console.log(`------------------------------------`);

        await this.page.locator(this.tnc_radio_button).check();
        console.log(`Terms and Conditions checked`);
    }

}

module.exports = {CessaCheckoutpage};