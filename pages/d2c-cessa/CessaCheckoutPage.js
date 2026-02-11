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

        this.sub_total_price = 'xpath=//*[@id="order_review"]/table/tfoot/tr[2]/td/span'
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

        // Locators for checkout product validation
        this.checkout_product_row = '[class="cart_item"], [class="cart_item expandable-hidden-product"]'
        this.checkout_product_name = '[data-testid="checkout-text-product-name"]'
        this.checkout_product_quantity = '[data-testid="checkout-product-quantity"]'
        this.checkout_product_subtotal = '[data-testid="checkout-amount-product-total"]'

        // Loading overlay
        this.blockUI_overlay = '.blockUI.blockOverlay'

    }

    async waitForBlockUIOverlayToDisappear(timeout = 60000) {
        console.log('Checking for blockUI overlays...');
        const blockOverlay = this.page.locator(this.blockUI_overlay);
        
        // Check if overlay exists
        const overlayCount = await blockOverlay.count();
        
        if (overlayCount > 0) {
            console.log(`BlockUI overlay detected (${overlayCount}), waiting for all to disappear...`);
            
            // Wait for the last overlay to be removed (ensures all are gone)
            await blockOverlay.last().waitFor({ state: 'detached', timeout }).catch(() => {
                console.log('Timeout waiting for overlays, verifying status...');
            });
            
            // Double-check all overlays are gone
            const remainingOverlays = await this.page.locator(this.blockUI_overlay).count();
            if (remainingOverlays > 0) {
                console.log(`Warning: ${remainingOverlays} overlay(s) still present, waiting additional time...`);
                await this.page.waitForTimeout(15000);
            } else {
                console.log('All blockUI overlays disappeared');
            }
        } else {
            console.log('No blockUI overlay found');
        }
    }

    async userSelectShippingCategoryThatSupportCOD() {
        console.log(`------------------------------------`);
        console.log(`user select Shipping Category That Support COD`);
        console.log(`------------------------------------`);

        await this.page.waitForTimeout(2000); // Wait for shipping options to render

        const shippingCategories = this.page.locator(this.shipping_category);
        const categoryCount = await shippingCategories.count();
        
        console.log(`Found ${categoryCount} shipping categories`);

        if (categoryCount === 0) {
            throw new Error('No shipping categories found on page');
        }

        let codCategoryFound = false;

        for (let i = 0; i < categoryCount; i++) {
            const category = shippingCategories.nth(i);
            const categoryName = await category.locator(this.shipping_name).textContent();
            console.log(`[${i + 1}] Checking: ${categoryName}`);

            // Check if COD eligibility text is visible in this category
            const codEligibility = category.locator(this.shipping_with_cod_eligibility);
            const isCodEligible = await codEligibility.isVisible({ timeout: 2000 }).catch(() => false);

            console.log(`    COD Eligible: ${isCodEligible ? 'Yes' : 'No'}`);

            if (isCodEligible) {
                const radioButton = category.locator('input[type="radio"]');
                await radioButton.check({ timeout: 5000 });
                console.log(`    ✓ Selected!`);
                codCategoryFound = true;
                break;
            }
        }

        if (!codCategoryFound) {
            throw new Error('Tidak ada kategori shipping yang support COD');
        }

        console.log(`Kategori COD dipilih!`);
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

        const paymentSection = this.page.locator('#payment');
        const paymentOverlay = paymentSection.locator('.blockUI.blockOverlay');

        // Pastikan tidak ada overlay sebelum interaksi
        await paymentOverlay.waitFor({ state: 'detached', timeout: 15000 });

        // Target COD secara eksplisit, bukan posisi
        const codPaymentRadio = this.page.locator(this.payment_cod).locator(this.payment_metode_section).first();

        // Pastikan COD benar-benar bisa diklik
        await codPaymentRadio.waitFor({ state: 'visible', timeout: 10000 });
        await codPaymentRadio.click();

        // Setelah klik, biasanya overlay muncul lagi (recalculation)
        await paymentOverlay.waitFor({ state: 'detached', timeout: 15000 });

        console.log(`COD payment method clicked and confirmed`);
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

    async userValidateAllProductsInCheckout(cart_item_data, checkout_item_data) {
        console.log(`------------------------------------`);
        console.log(`user Validate All Products In Checkout`);
        console.log(`------------------------------------`);

        // Helper: Normalize string for comparison
        const normalizeString = (str) => {
            if (!str) return '';
            return str
                .replace(/[\u2013\u2014\-]/g, '-')
                .replace(/\s+/g, ' ')
                .trim()
                .toLowerCase();
        };

        // Helper: Parse price text to integer
        const parsePrice = (text) => {
            if (!text) return 0;
            return parseInt(text.replace(/\D/g, '')) || 0;
        };

        // Discovery & Validation Loop
        console.log(`\n--- Discovering & Validating Products in Checkout ---`);
        const productRows = this.page.locator(this.checkout_product_row);
        const rowCount = await productRows.count();
        console.log(`Found ${rowCount} product rows in checkout\n`);

        checkout_item_data.total_products = rowCount;
        let unmatchedProducts = [];

        for (let i = 0; i < rowCount; i++) {
            const row = productRows.nth(i);
            const suffix = `_${i + 1}`;

            try {
                // Extract product name (remove × quantity suffix)
                const nameText = await row.locator(this.checkout_product_name).textContent();
                const cleanedName = nameText.replace(/\s+/g, ' ').trim().replace(/×\s*\d+$/, '').trim();

                // Extract quantity
                const qtyText = await row.locator(this.checkout_product_quantity).textContent();
                const quantity = parsePrice(qtyText);

                // Extract displayed subtotal using semantic DOM rules
                const productTotalContainer = row.locator(this.checkout_product_subtotal);

                // Step 1: Collect all price elements within the container
                const allPriceElements = productTotalContainer.locator(this.price_element);
                const priceCount = await allPriceElements.count();

                // Step 2: Filter out prices with <del> ancestor and build valid price list
                const validPrices = [];
                for (let j = 0; j < priceCount; j++) {
                    const priceEl = allPriceElements.nth(j);
                    const hasDelAncestor = await priceEl.locator('xpath=ancestor::del').count() > 0;

                    if (!hasDelAncestor) {
                        const priceText = await priceEl.textContent();
                        validPrices.push({
                            index: j,
                            element: priceEl,
                            text: priceText,
                            value: parsePrice(priceText)
                        });
                    }
                }

                // Step 3: Check for "You Save" delimiter
                const containerText = await productTotalContainer.textContent();
                const hasYouSave = /you\s+save/i.test(containerText);

                let displayedSubtotal;

                if (hasYouSave) {
                    // Step 3a: Find the price before "You Save" text
                    let selectedPrice = null;

                    for (const priceData of validPrices) {
                        const elementHandle = await priceData.element.elementHandle();
                        const htmlBeforePrice = await elementHandle.evaluate((el) => {
                            let html = '';
                            let node = el.previousSibling;
                            while (node) {
                                if (node.nodeType === Node.TEXT_NODE) {
                                    html = node.textContent + html;
                                } else if (node.nodeType === Node.ELEMENT_NODE) {
                                    html = node.outerHTML + html;
                                }
                                node = node.previousSibling;
                            }
                            return html;
                        });

                        const htmlAfterPrice = await elementHandle.evaluate((el) => {
                            let html = '';
                            let node = el.nextSibling;
                            while (node) {
                                if (node.nodeType === Node.TEXT_NODE) {
                                    html += node.textContent;
                                } else if (node.nodeType === Node.ELEMENT_NODE) {
                                    html += node.outerHTML;
                                }
                                node = node.nextSibling;
                            }
                            return html;
                        });

                        // Check if "You Save" appears after this price element
                        if (/you\s+save/i.test(htmlAfterPrice) && !/you\s+save/i.test(htmlBeforePrice)) {
                            selectedPrice = priceData;
                            break;
                        }
                    }

                    if (selectedPrice) {
                        displayedSubtotal = selectedPrice.value;
                    } else {
                        throw new Error(`Product "${cleanedName}": Found "You Save" text but could not determine which price appears before it`);
                    }

                } else if (validPrices.length === 1) {
                    // Step 4: No "You Save" and only one valid price
                    displayedSubtotal = validPrices[0].value;

                } else if (validPrices.length === 0) {
                    throw new Error(`Product "${cleanedName}": No valid price elements found in checkout product total container`);

                } else {
                    // Step 5: Multiple valid prices without "You Save" delimiter - fail explicitly
                    const priceValues = validPrices.map(p => p.value).join(', ');
                    throw new Error(`Product "${cleanedName}": Found ${validPrices.length} valid price elements (${priceValues}) without "You Save" delimiter. Cannot determine payable subtotal.`);
                }

                // Store checkout product data using flat suffix
                checkout_item_data[`product${suffix}_name`] = cleanedName;
                checkout_item_data[`product${suffix}_qty`] = quantity;
                checkout_item_data[`product${suffix}_subtotal`] = displayedSubtotal;

                console.log(`  [${i + 1}] ${cleanedName}`);
                console.log(`       Quantity: ${quantity} | Displayed Subtotal: ${displayedSubtotal}`);

                // Find matching cart item by name
                let cartMatch = null;
                const normalizedCheckoutName = normalizeString(cleanedName);

                for (let j = 1; j <= cart_item_data.total_products; j++) {
                    const cartSuffix = `_${j}`;
                    const cartName = cart_item_data[`product${cartSuffix}_name`];
                    if (normalizeString(cartName) === normalizedCheckoutName) {
                        cartMatch = { suffix: cartSuffix, position: j };
                        break;
                    }
                }

                if (!cartMatch) {
                    unmatchedProducts.push(cleanedName);
                    console.log(`       ✗ No matching cart item found`);
                    checkout_item_data[`product${suffix}_cart_match`] = false;
                    continue;
                }

                // Get cart item data
                const cartPrice = cart_item_data[`product${cartMatch.suffix}_price`];
                const cartQty = cart_item_data[`product${cartMatch.suffix}_qty`];
                const cartType = cart_item_data[`product${cartMatch.suffix}_type`];
                const expectedSubtotal = cartPrice * cartQty;

                // Validate
                console.log(`       ✓ Matched to cart product ${cartMatch.position}`);

                expect(normalizedCheckoutName).toBe(normalizeString(cart_item_data[`product${cartMatch.suffix}_name`]));
                console.log(`       ✓ Name matches`);

                expect(quantity).toBe(cartQty);
                console.log(`       ✓ Quantity matches: ${quantity}`);

                expect(displayedSubtotal).toBe(expectedSubtotal);
                console.log(`       ✓ Subtotal matches: ${displayedSubtotal} (${cartPrice} × ${cartQty})`);

                // Store validated data
                checkout_item_data[`product${suffix}_type`] = cartType;
                checkout_item_data[`product${suffix}_base_price`] = cartPrice;
                checkout_item_data[`product${suffix}_cart_position`] = cartMatch.position;
                checkout_item_data[`product${suffix}_cart_match`] = true;

            } catch (error) {
                console.log(`  [${i + 1}] Error validating product: ${error.message}`);
                checkout_item_data[`product${suffix}_error`] = error.message;
                throw error;
            }
        }

        // Check for unmatched products
        if (unmatchedProducts.length > 0) {
            throw new Error(`Found ${unmatchedProducts.length} product(s) in checkout that do not exist in cart: ${unmatchedProducts.join(', ')}`);
        }

        // Summary
        console.log(`\n--- Validation Summary ---`);
        console.log(`Total products validated: ${rowCount}`);
        console.log(`\n${'Product Name'.padEnd(40)} | ${'Qty'.padEnd(5)} | ${'Subtotal'.padEnd(10)} | Status`);
        console.log(`${'-'.repeat(40)} | ${'-'.repeat(5)} | ${'-'.repeat(10)} | ${'-'.repeat(6)}`);

        for (let i = 1; i <= rowCount; i++) {
            const suffix = `_${i}`;
            const name = (checkout_item_data[`product${suffix}_name`] || '').substring(0, 37) + ((checkout_item_data[`product${suffix}_name`] || '').length > 37 ? '...' : '');
            const qty = (checkout_item_data[`product${suffix}_qty`] || 0).toString();
            const subtotal = (checkout_item_data[`product${suffix}_subtotal`] || 0).toString();
            console.log(`${name.padEnd(40)} | ${qty.padEnd(5)} | ${subtotal.padEnd(10)} | ✓ PASS`);
        }

        console.log(`\n--- All products in checkout validated successfully ---`);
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

            console.log(`Memeriksa kategori pengiriman yang dipilih...`);
            await this.page.waitForTimeout(15000); // tunggu sebentar biar yakin shipping options udah load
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
        
        console.log(`Menunggu overlay loading hilang...`);
        await this.waitForBlockUIOverlayToDisappear();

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
        // expect(savedAmount).toBe(checkout_data.shipping_discount_value);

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

    async UserValidateSubTotalPrice(checkout_item_data, checkout_data){
        console.log(`------------------------------------`); 
        console.log(`User Validate SubTotal Price`);
        console.log(`------------------------------------`);

        // Extract subtotal from checkout UI
        const sub_total_price = await this.page.locator(this.sub_total_price).textContent();
        const sub_total_price_int = parseInt(sub_total_price.replace(/\D/g, ""));
        console.log(`\nSubtotal from checkout UI: ${sub_total_price_int}`);

        // Aggregate subtotals from checkout_item_data using flat suffix pattern
        let calculated_subtotal = 0;
        
        if (checkout_item_data.total_products > 0) {
            console.log(`\nAggregating subtotals from validated products:`);
            
            for (let i = 1; i <= checkout_item_data.total_products; i++) {
                const suffix = `_${i}`;
                const productName = checkout_item_data[`product${suffix}_name`];
                const productSubtotal = checkout_item_data[`product${suffix}_subtotal`];
                
                if (productName && productSubtotal !== undefined) {
                    console.log(`  [${i}] ${productName}: ${productSubtotal}`);
                    calculated_subtotal += productSubtotal;
                }
            }
            
            console.log(`\nTotal calculated subtotal from products: ${calculated_subtotal}`);
        } else {
            throw new Error('No validated products found in checkout_item_data. Ensure userValidateAllProductsInCheckout is called before this method.');
        }

        // Store aggregated subtotal in checkout_item_data
        checkout_item_data.aggregated_subtotal = calculated_subtotal;

        // Store UI subtotal in checkout_data for order-level total price calculation
        checkout_data.sub_total_price = sub_total_price_int;

        // Validate UI subtotal matches calculated subtotal from products
        expect(sub_total_price_int).toBe(calculated_subtotal);
        console.log(`\n--- Subtotal validated successfully ---`);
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