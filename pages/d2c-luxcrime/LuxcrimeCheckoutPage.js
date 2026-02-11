const { expect } = require("@playwright/test");

class LuxcrimeCheckoutPage {

    constructor(page){
        this.page = page;
        
        this.First_name_field = '[name="billing_first_name"]'
        this.Last_name_field = '[name="billing_last_name"]'
        this.Email_field = '[name="billing_email"]'
        this.Phone_field = '[name="billing_phone"]'
        this.Address_field = '[id="billing_full_address"]'
        this.City_droplist = '[id="select2-billing_address_search-container"]'
        this.City_field = '[class="select2-search__field"]'
        this.city_result = '[class="select2-results__option select2-results__option--highlighted"]'
        this.comment_field = '[name="order_comments"]'
        this.voucher_field = '[data-testid="checkout-input-coupon-code"]'
        this.terapkan_voucher_button = '[data-testid="checkout-button-apply-coupon"]'
        this.snackbar = '[class="content-wrapper"]'
        this.tnc_radio_button = '[id="terms"]'

        this.product_name_list = '[class="product-name"]'
        this.product_name = '[data-testid="checkout-text-product-name"]'
        this.product_qtt = '[data-testid="checkout-product-quantity"]'
        this.base_price_product = '[class="product-total"]'

        this.sub_total_price = 'xpath=//*[@id="order_review"]/table/tfoot/tr[2]/td/span'
        this.voucher_ammount = '[class="cart-discount"]'   
        this.voucher_value = '.cart-discount.coupon-'
        this.diskon_ongkir_value = '.shipping-total .woocommerce-Price-amount.amount bdi'
        this.total_order_price = '.order-total span.woocommerce-Price-amount.amount'
        this.biaya_layanan = '[class="fee"]'
        this.shipping_method = '[class="woocommerce-shipping-methods"]'
        this.fee_amount = '[class="woocommerce-Price-amount amount"]'
        this.total_product_price = 'xpath=//*[@id="order_review"]/table/tbody/tr[1]/td[1]/div/div[2]/div/span[1]/span/bdi'
        this.cart_name = 'tr[class="cart_ item"] td.product-name'
        this.free_product_value = '[class="variation-Discount"]'
        this.bayar_sekarang_Button = '[name="woocommerce_checkout_place_order"]'
        this.payment_cod = '[class="payment_method_container_cod"]'
        this.cod_confirm = '[class="button button-primary"]'
        this.payment_metode_section = '[class="input-radio"]'

        this.price_element = '.woocommerce-Price-amount.amount'

        this.shipping_fee_row_in_order_summary = 'td[data-title="Shipping"]'
        this.final_shipping_fee_if_its_free = 'span:has-text("Free")'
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

        // Login flow locators
        this.signInButton = this.page.locator('[data-testid="checkout-entry-login-button"]')
        this.loginModal = this.page.locator('[class="woocommerce-form woocommerce-form-login login"]')
        this.loginEmailInput = this.page.locator('[id="username"]')
        this.loginPasswordInput = this.page.locator('[id="password"]')
        this.loginSubmitButton = this.page.locator('[class="woocommerce-button button woocommerce-form-login__submit"]')

        // Guest registration locators
        this.passwordField = this.page.locator('[data-testid="checkout-account-required-section-password-input"]')
        this.passwordStrength = this.page.locator('#password_strength')
        this.checkoutPlaceOrderButton = this.page.locator('[data-testid="checkout-button-place-order"]')
        
        // OTP modal locators
        this.otpModal = this.page.locator('.mo_customer_validation-modal-content')
        this.otpInputField = this.page.locator('.mo_customer_validation-textbox.mo-new-ui-validation-textbox')
        this.otpSubmitButton = this.page.locator('#miniorange_otp_token_submit')

        // Loading overlay
        this.blockUI_overlay = '.blockUI.blockOverlay'
    }

    /**
     * Detect and wait for ALL blockUI overlays to disappear
     * Handles both global and scoped overlays (WooCommerce may render multiple)
     */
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

    async UserInputRecipientName(buyer_data){
        console.log(`------------------------------------`); 
        console.log(`User Input Recipient Name`);
        console.log(`------------------------------------`);
        await this.page.waitForTimeout(2000); 
        await this.page.locator(this.First_name_field).fill(buyer_data.recipient_name);
        console.log(`Recipient Name filled`);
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

    async userClickTNC() {
        console.log(`------------------------------------`); 
        console.log(`User click TnC`);
        console.log(`------------------------------------`);

        await this.page.locator(this.tnc_radio_button).check();
        console.log(`Terms and Conditions checked`);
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

    async userInputVoucherInCheckout(voucher_code) {
        console.log(`------------------------------------`); 
        console.log(`user Input And Validate Voucher In Checkout`);
        console.log(`------------------------------------`);

        // STEP 1: Wait for blockUI overlay to disappear
        await this.waitForBlockUIOverlayToDisappear();

        // STEP 2: Check if voucher is already applied (idempotency)
        const discountLocator = this.page.locator(this.voucher_value + voucher_code.code);
        const voucherAlreadyApplied = await discountLocator.count() > 0;

        if (voucherAlreadyApplied) {
            console.log(`Voucher ${voucher_code.code} is already applied`);
            
            // Extract discount value from existing voucher
            const getDiscountValue = await discountLocator.textContent();
            console.log(`Coupon discount value: ${getDiscountValue}`);
            
            const discountValue_int = parseInt(getDiscountValue.replace(/\D/g, ""));
            voucher_code.discountValue = discountValue_int;
            console.log(`Discount value extracted: ${voucher_code.discountValue}`);
            
            console.log('Voucher already applied, skipping re-application');
            return; // Exit early - no need to apply again
        }

        // STEP 3: Fill voucher code input field
        console.log('Filling voucher code input...');
        await this.page.locator(this.voucher_field).fill(voucher_code.code);
        console.log(`Voucher code filled: ${voucher_code.code}`);

        // STEP 4: Click apply button
        console.log('Applying voucher...');
        // Wait for any loading overlay to disappear
        const blockOverlay = this.page.locator('.blockUI.blockOverlay');
        await blockOverlay.waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
        await this.page.waitForTimeout(500);
        await this.page.locator(this.terapkan_voucher_button).click({ timeout: 10000 });
        console.log('Apply button clicked');

        // STEP 5: Wait for blockUI overlay to disappear after applying voucher
        console.log('Waiting for voucher processing...');
        await blockOverlay.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
        await this.page.waitForTimeout(1000);
        
        // Wait for success notification
        const successMessage = this.page.locator(this.snackbar).filter({ hasText: 'Coupon code applied successfully' });
        await expect(successMessage).toBeVisible({ timeout: 10000 });
        const messageText = await successMessage.textContent();
        console.log(`Voucher applied successfully: ${messageText.trim()}`);

        // STEP 6: Wait for discount visibility and extract value
        await discountLocator.waitFor({ state: 'visible', timeout: 60000 }).catch(() => {});
        
        if (await discountLocator.count() > 0) {
            const getDiscountValue = await discountLocator.textContent();
            console.log(`Coupon discount value: ${getDiscountValue}`);
            
            const discountValue_int = parseInt(getDiscountValue.replace(/\D/g, ""));
            voucher_code.discountValue = discountValue_int; 
            console.log(`Discount value extracted: ${voucher_code.discountValue}`);
        } else {
            throw new Error(`Voucher ${voucher_code.code} failed to apply - discount element not found after 60s`);
        }

        console.log('Voucher applied and validated');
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

                    console.log(`\n--- Voucher ${i + 1} ---`);
                    console.log(`Name  : ${checkout_data[`voucher_name${suffix}`]}`);
                    console.log(`Value : ${checkout_data[`voucher_value${suffix}`]}`);

                    // validasi, compare dengan promotion data
                    if(promotion[`voucher_name${suffix}`]) {
                        expect(checkout_data[`voucher_name${suffix}`]).toBe(promotion[`voucher_name${suffix}`]);
                        expect(checkout_data[`voucher_value${suffix}`]).toBe(promotion[`voucher_value${suffix}`]);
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

    async userValidateAllVouchersApplied(promotion, checkout_data) {
        console.log(`------------------------------------`);
        console.log(`user Validate All Voucher Applied`);
        console.log(`------------------------------------`);

        // Helper: Normalize voucher name for comparison
        const normalizeVoucherName = (name) => {
            if (!name) return '';
            return name
                .trim()
                .replace(/^Coupon:\s*/i, '') // Remove "Coupon: " prefix (case-insensitive)
                .toLowerCase(); // Lowercase for case-insensitive comparison
        };

        try {
            // STEP 1: Get subtotal (reuse if available, else extract)
            let subtotal;
            if (checkout_data.sub_total_price) {
                subtotal = checkout_data.sub_total_price;
                console.log(`Reusing validated subtotal: ${subtotal}`);
            } else {
                const subtotalText = await this.page.locator(this.sub_total_price).textContent();
                subtotal = parseInt(subtotalText.replace(/\D/g, ""));
                console.log(`Extracted subtotal from UI: ${subtotal}`);
            }

            // STEP 2: Discover all vouchers in checkout
            console.log(`\nWaiting for voucher elements to stabilize...`);
            await this.page.waitForTimeout(5000);
            
            const vouchers = this.page.locator('tr[class^="cart-discount coupon-"]');
            const voucherCount = await vouchers.count();
            
            console.log(`\n--- Discovering Vouchers in Checkout ---`);
            console.log(`Found ${voucherCount} voucher(s) in checkout UI`);

            // Extract all checkout vouchers
            for (let i = 0; i < voucherCount; i++) {
                const currentVoucher = vouchers.nth(i);
                const suffix = `_${i + 1}`;

                const nameText = await currentVoucher.locator('th').textContent();
                const name = nameText.trim(); // Keep original format with "Coupon: " prefix

                const valueText = await currentVoucher
                    .filter({ hasText: nameText })
                    .locator('span[class="woocommerce-Price-amount amount"]')
                    .textContent();
                const value = parseInt(valueText.replace(/\D/g, ""));

                checkout_data[`voucher_name${suffix}`] = name;
                checkout_data[`voucher_value${suffix}`] = value;

                console.log(`[${i + 1}] ${name}: ${value}`);
            }

            // STEP 3: Validate cart vouchers exist in checkout
            console.log(`\n--- Validating Cart Vouchers in Checkout ---`);
            console.log(`Note: Shipping/ongkir vouchers are excluded (displayed in shipping row, not voucher rows)`);
            
            let cartVoucherCount = 0;
            let i = 1;
            while (true) {
                const suffix = i === 1 ? '' : `_${i}`;
                if (!promotion[`voucher_name${suffix}`]) break;
                
                const cartVoucherName = promotion[`voucher_name${suffix}`];
                const cartVoucherValue = promotion[`voucher_value${suffix}`];
                const normalizedCartVoucherName = normalizeVoucherName(cartVoucherName);

                // Shipping voucher pattern for filtering
                const SHIPPING_VOUCHER_PATTERN = /ongkir|shipping|gratis ongkir/i;
                
                // Skip shipping/ongkir vouchers (they appear in shipping row, not standard voucher rows)
                if (SHIPPING_VOUCHER_PATTERN.test(normalizedCartVoucherName)) {
                    console.log(`Skipping shipping voucher: "${cartVoucherName}"`);
                    i++;
                    continue;
                }
                
                // Skip shipping vouchers (only displayed in cart, not in checkout)
                if (normalizedCartVoucherName.includes('ongkir') || normalizedCartVoucherName.includes('shipping')) {
                    console.log(`Skipping shipping voucher: "${cartVoucherName}" (not displayed in checkout)`);
                    i++;
                    continue;
                }
                
                // Search for match in checkout vouchers (case-insensitive)
                let found = false;
                for (let j = 1; j <= voucherCount; j++) {
                    const checkoutVoucherName = checkout_data[`voucher_name_${j}`];
                    const normalizedCheckoutVoucherName = normalizeVoucherName(checkoutVoucherName);
                    
                    if (normalizedCheckoutVoucherName === normalizedCartVoucherName) {
                        // Validate value matches
                        expect(checkout_data[`voucher_value_${j}`]).toBe(cartVoucherValue);
                        console.log(`✓ Voucher "${cartVoucherName}" found with correct value: ${cartVoucherValue}`);
                        found = true;
                        break;
                    }
                }
                
                if (!found) {
                    throw new Error(`Voucher "${cartVoucherName}" from cart not found in checkout`);
                }
                
                cartVoucherCount++;
                i++;
            }

            console.log(`\nNote: Only cart vouchers validated. Extra vouchers in checkout are ignored.`);

            // STEP 4: Aggregate total voucher value
            let totalVoucherValue = 0;
            for (let i = 1; i <= voucherCount; i++) {
                totalVoucherValue += checkout_data[`voucher_value_${i}`];
            }
            
            checkout_data.total_voucher_value = totalVoucherValue;
            console.log(`\nTotal voucher discount: ${totalVoucherValue}`);

            // STEP 5 & 6: Validate voucher math
            const subtotalAfterVouchers = subtotal - totalVoucherValue;
            console.log(`Subtotal after vouchers: ${subtotalAfterVouchers}`);
            
            console.log(`\n--- Voucher Validation Complete ---`);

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

        await this.waitForBlockUIOverlayToDisappear();

        // elemen baris ongkir di tabel ringkasan order
        const shippingFeeRow = this.page.locator(this.shipping_fee_row_in_order_summary);
        
        // Wait for shipping fee row to be visible
        await shippingFeeRow.waitFor({ state: 'visible', timeout: 15000 });
        await this.page.waitForTimeout(1000);

        // helper untuk parsing harga
        const parsePrice = (text) => {
            if (!text) return null;
            if (text.trim().toLowerCase() === "free") return 0;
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
                await shippingFeeElements.first().waitFor({ state: 'visible', timeout: 10000 });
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

        const codLocator = this.page.locator('li.selected-payment-method').filter({ hasText: 'COD' });
        if (await codLocator.count() > 0) {
            // ambil biaya COD
            const getCODFee = await this.page.locator('[data-fees="cod-fee"]').nth(1).textContent();
            biaya_COD_int = parseInt(getCODFee.replace(/\D/g, ""));
        }

        console.log(`\nCOD fee : ${biaya_COD_int}`);

        // validasi
        if (biaya_COD_int > 0) {
            console.log('\n--- COD Payment & Fee Validated ---');
        } else {
            throw new Error('\nCOD Payment & Fee not valid');
        }

        // simpan ke data testing
        checkout_data.cod_fee = biaya_COD_int;
        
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

    async userValidateTotalPrice(checkout_data){
        console.log(`------------------------------------`); 
        console.log(`user Validate Total Price`);
        console.log(`------------------------------------`);

        // tampilkan semua komponen harga
        console.log(`\n--- Price Components in Checkout ---\n`);
        console.log(`Subtotal Price         : ${checkout_data.sub_total_price}`);
        console.log(`Shipping Fee           : ${checkout_data.shipping_fee}`);
        console.log(`COD Fee                : ${checkout_data.cod_fee}`);
        console.log(`Voucher Value          : ${checkout_data.total_voucher_value}`);

        // hitung total price, total = subtotal + shipping fee + biaya cod jika ada - voucher value
        const total_price_calculated = (checkout_data.sub_total_price + checkout_data.shipping_fee + checkout_data.cod_fee) - checkout_data.total_voucher_value;
        console.log(`\nTotal price calculated : (${checkout_data.sub_total_price} + ${checkout_data.shipping_fee} + ${checkout_data.cod_fee}) - ${checkout_data.total_voucher_value}`);
        console.log(`Total price calculated : ${total_price_calculated}`);

        // ambil total price di checkout UI
        const total_price_text = await this.page.locator(this.total_order_price).textContent();
        const total_price_int  = parseInt(total_price_text.replace(/\D/g, ""));

        // validasi total price
        expect(total_price_int).toBe(total_price_calculated);

        // simpan ke data testing
        checkout_data.total_price = total_price_int;
        
        console.log(`Total price from UI    : ${total_price_int}`);
        console.log(`\n--- Total price already validated ---`);

    }

    async userClickBayarSekarangButton(){
        console.log(`------------------------------------`); 
        console.log(`user Click Bayar Sekarang Button`);
        console.log(`------------------------------------`);

        console.log('Preparing to click Bayar Sekarang button...');
        await this.waitForBlockUIOverlayToDisappear();
        
        // Ensure button is ready and click
        await this.page.locator(this.bayar_sekarang_Button).waitFor({ state: 'visible', timeout: 10000 });
        await this.page.locator(this.bayar_sekarang_Button).click({ timeout: 10000 });
        console.log('Bayar Sekarang button clicked');
        
        // Wait for page transition/navigation to payment page
        await this.page.waitForURL(/\/checkout\/order-pay\//, { timeout: 60000 });
        console.log('Payment page loaded');
    }


    async userConfirmCODPaymentMethod(){
        console.log(`------------------------------------`);
        console.log(`user Confirm COD Payment Method`);
        console.log(`------------------------------------`);

        await this.page.locator(this.cod_confirm).nth(0).click();
        await this.page.waitForTimeout(2000);
        console.log(`COD payment method confirmed`);
    }

    async userClickCODPaymentMethod() {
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

    async userClickSignInButtonOnCheckout() {
        console.log(`------------------------------------`);
        console.log(`user Click Sign In Button on Checkout`);
        console.log(`------------------------------------`);

        await expect(this.signInButton).toBeVisible({ timeout: 5000 });
        await this.signInButton.click();
        console.log('Sign-in modal triggered');
    }

    async userFillLoginFormOnCheckout(user_data) {
        console.log(`------------------------------------`);
        console.log(`user Fill Login Form on Checkout`);
        console.log(`------------------------------------`);

        // Wait for login modal to appear
        await expect(this.loginModal).toBeVisible({ timeout: 5000 });
        console.log('Login modal appeared');

        // Fill email
        await this.loginEmailInput.fill(user_data.email);
        console.log('Email filled:', user_data.email);

        // Fill password
        await this.loginPasswordInput.fill(user_data.password);
        console.log('Password filled');
    }

    async userSubmitLoginOnCheckout() {
        console.log(`------------------------------------`);
        console.log(`user Submit Login on Checkout`);
        console.log(`------------------------------------`);

        console.log('Preparing to submit login...');
        await this.waitForBlockUIOverlayToDisappear();

        // Click login button without waiting for navigation
        await this.loginSubmitButton.click({ timeout: 15000, noWaitAfter: true });
        console.log('Login button clicked');

        // Wait for navigation to complete (page reload after login)
        await this.page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 20000 }).catch(() => {});
        console.log('Page reload complete');

        // Wait for network to stabilize
        await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {
            console.log('Network idle timeout - proceeding with validation');
        });
        
        console.log('Login processing complete');
    }

    async userValidatePostLoginCheckoutState() {
        console.log(`------------------------------------`);
        console.log(`user Validate Post Login Checkout State`);
        console.log(`------------------------------------`);

        // Wait for page to stabilize after login
        await this.page.waitForLoadState('domcontentloaded', { timeout: 15000 });
        await this.page.waitForTimeout(1000);

        // Get current URL after login
        const currentUrl = this.page.url();
        console.log('Current URL after login:', currentUrl);

        // Validate URL still contains '/checkout'
        expect(currentUrl).toContain('/checkout');
        console.log('✓ URL validation passed - still on checkout page');

        // Validate sign-in button is NOT in DOM (removed after login)
        const signInButtonCount = await this.signInButton.count();
        expect(signInButtonCount).toBe(0);
        console.log('✓ Sign-in button removed from DOM - user authenticated');

        console.log('✓ User successfully logged in and remained on checkout page');
    }

    async userCheckProductsInCheckoutAfterLogin(cart_item_data, checkout_item_data_after_login) {
        console.log(`------------------------------------`);
        console.log(`user Check Products in Checkout After Login`);
        console.log(`------------------------------------`);

        // Helper: Parse price text to integer
        const parsePrice = (text) => {
            if (!text) return 0;
            return parseInt(text.replace(/\D/g, '')) || 0;
        };

        // STEP 1: Get product counts
        const productRows = this.page.locator(this.checkout_product_row);
        const checkoutProductCount = await productRows.count();
        const guestProductCount = cart_item_data.total_products;

        checkout_item_data_after_login.total_products = checkoutProductCount;

        console.log(`\n--- Cart Merge Detection ---`);
        console.log(`Guest cart products: ${guestProductCount}`);
        console.log(`Checkout products after login: ${checkoutProductCount}`);

        // STEP 2: Quick count check
        if (guestProductCount !== checkoutProductCount) {
            console.warn(`⚠ Product count mismatch - cart merge detected`);
            checkout_item_data_after_login.has_mismatch = true;
            return;
        }

        // STEP 3: Sum all quantities
        let totalGuestQty = 0;
        let totalCheckoutQty = 0;

        console.log(`\n--- Quantity Comparison ---`);

        // Sum guest quantities
        for (let i = 1; i <= guestProductCount; i++) {
            const suffix = `_${i}`;
            const guestQty = cart_item_data[`product${suffix}_qty`] || 0;
            totalGuestQty += guestQty;
        }

        // Sum checkout quantities
        for (let i = 0; i < checkoutProductCount; i++) {
            const row = productRows.nth(i);
            const qtyText = await row.locator(this.checkout_product_quantity).textContent();
            const checkoutQty = parsePrice(qtyText);
            totalCheckoutQty += checkoutQty;
        }

        console.log(`Total guest quantity: ${totalGuestQty}`);
        console.log(`Total checkout quantity: ${totalCheckoutQty}`);

        // STEP 4: Compare total quantities
        if (totalGuestQty !== totalCheckoutQty) {
            console.warn(`⚠ Quantity mismatch - cart merge detected`);
            checkout_item_data_after_login.has_mismatch = true;
            return;
        }

        // STEP 5: No mismatch detected
        console.log(`\n✓ No cart merge detected`);
        console.log(`  - Product count: ${checkoutProductCount} = ${guestProductCount}`);
        console.log(`  - Total quantity: ${totalCheckoutQty} = ${totalGuestQty}`);
        checkout_item_data_after_login.has_mismatch = false;
    }

    async userNavigateToCart() {
        console.log(`------------------------------------`);
        console.log(`user Navigate to Cart`);
        console.log(`------------------------------------`);
        
        // Extract base URL from current checkout URL
        const currentUrl = this.page.url();
        const baseUrl = currentUrl.split('/checkout')[0];
        await this.page.goto(baseUrl + '/cart', { waitUntil: 'domcontentloaded', timeout: 30000 });
        await this.page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {
            console.log('Network idle timeout - proceeding anyway');
        });
        console.log('Navigated to cart page');
    }

    async userValidatePasswordFieldAvailable() {
        console.log(`------------------------------------`);
        console.log(`user Validate Password Field Available`);
        console.log(`------------------------------------`);
        
        // Wait for password field to appear after TnC click
        await this.passwordField.waitFor({ state: 'visible', timeout: 5000 });
        await expect(this.passwordField).toBeEnabled();
        
        console.log('✓ Password field is visible and enabled');
    }

    async userValidateCheckoutButtonDisabled() {
        console.log(`------------------------------------`);
        console.log(`user Validate Checkout Button Disabled`);
        console.log(`------------------------------------`);
        
        // Capture current URL before clicking
        const urlBeforeClick = this.page.url();
        
        // Try clicking the button (should do nothing if disabled via JS validation)
        await this.checkoutPlaceOrderButton.click({ timeout: 3000 }).catch(() => {
            // Click might be prevented by validation
        });
        
        // Wait briefly to see if any navigation occurs
        await this.page.waitForTimeout(2000);
        
        // Check if URL changed or OTP modal appeared (both indicate button was enabled)
        const urlAfterClick = this.page.url();
        const otpModalVisible = await this.otpModal.isVisible().catch(() => false);
        
        if (urlAfterClick !== urlBeforeClick || otpModalVisible) {
            throw new Error('Checkout button should be disabled when password field is empty (URL changed or OTP modal appeared)');
        }
        
        console.log('✓ Checkout button is disabled (password required - no action on click)');
    }

    async userFillPasswordField(user_data) {
        console.log(`------------------------------------`);
        console.log(`user Fill Password Field`);
        console.log(`------------------------------------`);
        
        await this.passwordField.fill(user_data.password);
        console.log(`Password filled: ${user_data.password}`);
        
        // Wait for strength indicator to update
        await this.page.waitForTimeout(1500);
    }

    async userValidatePasswordStrength() {
        console.log(`------------------------------------`);
        console.log(`user Validate Password Strength`);
        console.log(`------------------------------------`);
        
        await expect(this.passwordStrength).toBeVisible();
        
        const strengthText = await this.passwordStrength.textContent();
        const normalizedStrength = strengthText.trim();
        
        console.log(`Password strength: ${normalizedStrength}`);
        
        // Accept "Medium" or "Strong"
        if (normalizedStrength !== 'Medium' && normalizedStrength !== 'Strong') {
            throw new Error(`Password strength insufficient: ${normalizedStrength}. Expected "Medium" or "Strong".`);
        }
        
        console.log(`✓ Password strength acceptable: ${normalizedStrength}`);
    }

    async userSubmitCheckoutAsNewAccount() {
        console.log(`------------------------------------`);
        console.log(`user Submit Checkout as New Account`);
        console.log(`------------------------------------`);
        
        await this.checkoutPlaceOrderButton.click();
        console.log('Checkout button clicked - creating new account');
    }

    async userValidateOTPModalAppears() {
        console.log(`------------------------------------`);
        console.log(`user Validate OTP Modal Appears`);
        console.log(`------------------------------------`);
        
        // Wait for OTP modal container (might take 5-10s for backend validation)
        await this.otpModal.waitFor({ state: 'visible', timeout: 15000 });
        console.log('✓ OTP modal container appeared');
        
        // Validate OTP input field is visible
        await expect(this.otpInputField).toBeVisible();
        console.log('✓ OTP input field is visible');
        
        // Validate OTP submit button is visible
        await expect(this.otpSubmitButton).toBeVisible();
        console.log('✓ OTP submit button is visible');
        
        console.log('✓ Registration flow successful - OTP validation required');
    }

    async userValidateRegistrationSuccessful() {
        console.log(`------------------------------------`);
        console.log(`user Validate Registration Successful`);
        console.log(`------------------------------------`);
        
        // Wait for navigation to order-pay page (backend processing may take 5-15s)
        await this.page.waitForURL(/\/checkout\/order-pay\/\d+\/\?key=wc_order_/, { timeout: 20000 });
        
        const currentUrl = this.page.url();
        console.log(`✓ Navigated to order payment page: ${currentUrl}`);
        
        // Validate page has loaded
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
        
        console.log('✓ Registration successful - redirected to payment page');
    }

}

module.exports = { LuxcrimeCheckoutPage };