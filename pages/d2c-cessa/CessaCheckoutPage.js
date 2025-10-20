const { expect } = require("@playwright/test");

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

        this.product_name = '[class="product-name"]'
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

    async userValidateFreeProduct(promotion, checkout_data){
        console.log(`------------------------------------`);
        console.log(`user Validate Free Product`);
        console.log(`------------------------------------`);
        await this.page.waitForTimeout(2000); 
        await this.page.locator(this.expand_product_list_section).click();

        // Ambil semua elemen dengan class "product-name"
        const product_name = this.page.locator(this.product_name);
        const count = await product_name.count();
        console.log(`Total products in checkout: ${count}`);

        const normalize = str => {
            if (!str) return '';
        
            // Hilangkan harga (termasuk Rp0, Rp dengan angka, dsb)
            let cleaned = str
                .replace(/Rp\s*[\d.,]*\s*/g, '')     // Hilangkan Rp0, Rp100, Rp dengan angka apapun
                .replace(/×\s*\d+.*$/i, '')          // Hilangkan × quantity dan apapun setelahnya
                .replace(/\s+/g, ' ')                // Multiple spaces jadi single space
                .replace(/[\u2013\u2014\-]/g, '-')   // Normalize dashes
                .trim();
                
            console.log(`Original: "${str}"`);
            console.log(`Normalized: "${cleaned}"`);
            return cleaned;
        };

        for (let i = 0; i < count; i++) {
            const text = await product_name.nth(i).textContent();
            const cleaned = text.replace(/\s+/g, ' ').trim();
            // Hilangkan "× angka" di akhir (misal: × 4)
            const Product_name = cleaned.replace(/×\s*\d+$/, '').trim();
            if (Product_name && normalize(Product_name).includes(normalize(promotion.product_free_name))) {
                // Jika ditemukan yang mengandung string yang diinginkan, return text-nya
                console.log(`Product Free name found: ${Product_name}`);
                checkout_data.product_Free_name = normalize(Product_name);
                console.log(`checkout_data.product_free_name found >>>> : ${checkout_data.product_Free_name}`);
                // Ambil total harga produk pertama
                var fee_amount = await this.page.locator(this.product_price).nth(1).textContent();
                var fee_amount_int  = parseInt(fee_amount.replace(/\D/g, ""));
                checkout_data.total_first_Free_product_price = fee_amount_int;
                console.log(`total_first_Free_product_price = `, checkout_data.total_first_Free_product_price);
                // ambil qtt produk
                const qtt = await this.page.locator(this.product_qtt).nth(1).textContent();
                var product_qtt_int  = parseInt(qtt.replace(/\D/g, ""));
                checkout_data.qtt_free_product = product_qtt_int;
                console.log(`qtt_free_product = `, checkout_data.qtt_free_product);

                const free_product_value = await this.page.locator(this.free_product_value).nth(1).textContent();
                console.log(`free_product_value = `, free_product_value);
                checkout_data.free_product_value = free_product_value;
                break
            }
        }

        //compare data checkout dengan cart_data
        expect(checkout_data.product_Free_name).toBe(promotion.product_free_name); 
        expect(checkout_data.qtt_free_product).toBe(parseInt(promotion.product_free_qtt));
        expect(checkout_data.total_first_Free_product_price).toBe(promotion.product_free_total_price);
        expect(checkout_data.free_product_value).toBe(promotion.free_product_value);

        console.log(`------------compare data checkout dengan cart_data sudah sesuai------------`);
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
                const qtt = await this.page.locator(this.product_qtt).nth(i-1).textContent();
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

    async userValidateTotalPrice(checkout_data, voucher_code, promotion){
        console.log(`------------------------------------`); 
        console.log(`user Validate Total Price`);
        console.log(`------------------------------------`);

        const discountLocator = this.page.locator(this.voucher_value + voucher_code.code);
        await discountLocator.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
        if (await discountLocator.count() > 0) {
            // Ambil value/teks dari elemen tersebut
            const getDiscountValue = await discountLocator.textContent();
            console.log(`Coupon discount value  : ${getDiscountValue}`);
            var discountValue_int = parseInt(getDiscountValue.replace(/\D/g, ""));
            expect(discountValue_int).toBe(parseInt(voucher_code.discountValue));
            console.log(`Discount value extracted : ${voucher_code.discountValue}`)
        }

        if (promotion.diskon_ongkir = 'yes'){
            const diskon_ongkir =  this.page.locator(this.diskon_ongkir_value);
            await diskon_ongkir.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});

            // Ambil value/teks dari elemen tersebut
            const getDiskonOngkirValue = await diskon_ongkir.textContent();
            console.log(`Diskon ongkir value  : ${getDiskonOngkirValue}`);
            var diskonOngkirValue_int = parseInt(getDiskonOngkirValue.replace(/\D/g, ""));
            console.log(`Diskon ongkir value extracted : ${diskonOngkirValue_int}`)
        } else {
            diskonOngkirValue_int = 0;
            console.log(`Diskon ongkir not found, set to 0`);
        }

        await this.page.locator(this.shipping_method).waitFor({ state: 'visible', timeout: 25000 });
        console.log('Shipping methods loaded');
        await this.page.waitForTimeout(3000); 

        if (diskonOngkirValue_int == 0) {
        const shiping_fee = await this.page.locator(this.fee_amount).nth(0).textContent();
        var shiping_fee_int  = parseInt(shiping_fee.replace(/\D/g, ""));
        console.log(`shiping_fee = `, shiping_fee_int);
        } else {
        const shiping_fee = await this.page.locator(this.fee_amount).nth(1).textContent();
        var shiping_fee_int  = parseInt(shiping_fee.replace(/\D/g, ""));
        console.log(`shiping_fee = `, shiping_fee_int);
        }

        const biayaLayananLocator = this.page.locator(this.biaya_layanan);
        //harusnnya bikin parameter di bayar pembeli apa penjual
        if (await biayaLayananLocator.count() > 0) {
            if (checkout_data.payment = 'cod'){
                const biaya_COD = await this.page.locator(this.biaya_layanan).nth(0).textContent();
                var biaya_COD_int = parseInt(biaya_COD.replace(/\D/g, ""));
                console.log(`biaya_COD_int = `, biaya_COD_int);

                const diskon_biaya_COD = await this.page.locator(this.biaya_layanan).nth(1).textContent();
                var diskon_biaya_COD_int = parseInt(diskon_biaya_COD.replace(/\D/g, ""));
                console.log(`biaya_COD_int = `, diskon_biaya_COD_int);

                var biaya_layanan_int = biaya_COD_int - diskon_biaya_COD_int
                console.log(`biaya_layanan_int dengan  COD = `, biaya_layanan_int);
            }
            else{
            const biaya_layanan = await biayaLayananLocator.textContent();
            var biaya_layanan_int = parseInt(biaya_layanan.replace(/\D/g, ""));
            console.log(`biaya_layanan_int = `, biaya_layanan_int);
            // lanjutkan proses dengan biaya_layanan_int
            }
        
        } else {
            console.log('Biaya layanan tidak ditemukan, lanjut ke step berikutnya');
            // lanjutkan ke step berikutnya
            var biaya_layanan_int = '0'
        }

        const total_price = await this.page.locator(this.total_price).textContent();
        var total_price_int  = parseInt(total_price.replace(/\D/g, ""));
        console.log(`total_price_int = `, total_price_int);

        console.log(`checkout_data.total_first_product_price = `, checkout_data.sub_total_price);

        //calculate total price
        //bikin juga perhitungan kalo di bayar pembeli atau penjual
        // if (checkout_data.payment = 'cod'){
        //     var biaya_layanan_int = biaya_COD_int - diskon_biaya_COD_int
        //     console.log(`Total biaya layanan after COD = `, biaya_layanan_int);
        // }   
        var total_price_calculated =  (checkout_data.sub_total_price + shiping_fee_int) - (biaya_layanan_int + voucher_code.discountValue)
        
        expect(total_price_calculated).toBe(parseInt(total_price_int));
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
                         parseInt(checkout_data.total_third_product_price || 0);
    console.log(`total_price_int calculated: ${total_price_int}`);

    checkout_data.sub_total_price = sub_total_price_int;

    expect(sub_total_price_int).toBe(parseInt(total_price_int));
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