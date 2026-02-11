const {expect} = require("@playwright/test");

class LuxcrimeCartPage{
    constructor(page){
        this.page = page;
        
        this.product_name = '[class="product-name-wrapper not-sold-individually"]'
        this.product_container = '[class="woocommerce-cart-form__cart-item cart_item"]'
        this.product_price = '[data-title="Price"] span[class="woocommerce-Price-amount amount"]'
        this.subtotal_price = '[class="cart-subtotal"] span[class="woocommerce-Price-amount amount"]'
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
        this.product_qtt = '[data-title="Quantity"]'
        this.delete_product_icon = '[class="delete"]'
        this.delete_coupon_icon = '[class="woocommerce-remove-coupon"]'
        this.minus_button = '[data-testid="quantity-decrease"]'
        this.confirm_delete_button = '[data-testid="qty-confirm-yes"]'
        
        this.product_name_link = 'a:not(.delete)'
        this.editable_quantity_input = '[class="input-text qty text"]'
        this.static_quantity_text = '[data-title="Quantity"]'
        this.free_info_label = '[class="variation-Discount"]'
        this.cross_sell_rule_label = '[class="cross-sell-rule-label"], [data-testid="rule-label"]'
        this.price_crossed_out_parent = 'xpath=ancestor::del'
        this.cross_sell_section = '[class="cross-sells cross-sells-by-rule"]'
        this.cross_sell_ineligible_message = '[class="cross-sells-promotion-message"]'
        this.cross_sell_product_item = 'ul.products.columns-2 > li'
        this.cross_sell_simple_add_to_cart_button = 'a.button.product_type_simple.add_to_cart_button.ajax_add_to_cart'
        this.cross_sell_variable_choose_variant_button = 'a.button.sp-wqv-view-button.after_add_to_cart'
        this.quick_view_popup_container = '[class="mfp-content"]'
        this.quick_view_variations_table = '[class="variations"]'
        this.quick_view_variant_row = 'tr'
        this.quick_view_variant_label = 'th.label'
        this.quick_view_variant_swatch_wrapper = 'td.value.woo-variation-items-wrapper'
        this.quick_view_variant_swatch_item = 'li'
        this.quick_view_out_of_stock_attribute = '[data-wvstooltip-out-of-stock="(Unavailable)"]'
        this.quick_view_add_to_cart_button = '[data-testid="main-add-to-cart-button"]'
    }

    async userCheckCartState(cart_item_data) {
        console.log(`------------------------------------`);
        console.log(`user Check Cart State`);
        console.log(`------------------------------------`);

        // Wait for the page to fully load and become stable before inspecting DOM
        await this.page.waitForLoadState('networkidle', { timeout: 20000 });

        // Locate all product rows in the cart using the product container selector
        const productRowLocator = this.page.locator(this.product_container);
        const productCount = await productRowLocator.count();

        // Set cart state based on DOM observation only
        // This is a snapshot - used as an initial hint for subsequent actions
        if (productCount > 0) {
            cart_item_data.has_products = true;
            cart_item_data.initial_product_count = productCount;
            console.log(`Cart contains ${productCount} product(s)`);
        } else {
            cart_item_data.has_products = false;
            console.log(`Cart has no products`);
        }
    }

    async userClearProductsInTheirCart(cart_item_data) {
        const log = (msg) => console.log('[CART CLEANUP] ' + msg);

        log('Starting cart cleanup \n');

        // STEP 1 — Preconditions
        if (!cart_item_data.has_products) {
            log('Cart already empty - skipping cleanup');
            return;
        }

        const currentUrl = this.page.url();
        if (!currentUrl.includes('/cart/')) {
            throw new Error(`Not on cart page. Current URL: ${currentUrl}`);
        }

        await this.page.waitForLoadState('networkidle', { timeout: 20000 });

        let iteration = 0;
        const maxIterations = 50;

        while (iteration < maxIterations) {
            iteration++;

            // STEP 2 — Product existence validation
            const productRows = this.page.locator(this.product_container);
            const productCount = await productRows.count();

            if (productCount === 0) {
                log('Cart is empty - cleanup successful');
                cart_item_data.has_products = false;
                break;
            }

            log(`Iteration ${iteration}: ${productCount} product(s) in cart`);

            // STEP 3 — Product selection
            let editableProductIndex = -1;
            let editableProductFound = false;

            for (let i = 0; i < productCount; i++) {
                const row = productRows.nth(i);
                const qtyInput = row.locator(this.qtt);
                const isEditable = await qtyInput.count() > 0;

                if (isEditable) {
                    editableProductIndex = i;
                    editableProductFound = true;
                    break;
                }
            }

            if (!editableProductFound) {
                throw new Error(`[STEP 3] INVALID CART STATE: All ${productCount} products are FIXED (non-editable). This should be impossible.`);
            }

            // STEP 4 — Product removal via quantity input
            const targetRow = productRows.nth(editableProductIndex);
            const qtyInput = targetRow.locator(this.qtt);
            const currentQtyValue = await qtyInput.inputValue();
            const currentQty = parseInt(currentQtyValue) || 0;

            if (currentQty <= 0) {
                throw new Error(`[STEP 4] Product has invalid quantity: ${currentQty}`);
            }

            log(`Iteration ${iteration}: removing editable product (qty=${currentQty})`);

            // Set quantity to 0 using real user input events
            await qtyInput.focus();
            await this.page.keyboard.press('Control+A');
            await this.page.keyboard.press('Backspace');
            await qtyInput.type('0');
            await this.page.keyboard.press('Enter');

            // Wait briefly for confirmation modal to appear
            await this.page.waitForTimeout(500);

            // STEP 4 — Confirmation modal validation
            const confirmButton = this.page.locator(this.confirm_delete_button);
            const confirmButtonVisible = await confirmButton.count() > 0 && await confirmButton.isVisible().catch(() => false);

            if (!confirmButtonVisible) {
                throw new Error(`[STEP 4] MODAL ERROR: Confirmation modal did NOT appear after setting quantity to 0 and pressing Enter. This should be impossible.`);
            }

            // STEP 5 — Confirm deletion
            const productCountBeforeConfirm = await this.page.locator(this.product_container).count();

            await confirmButton.click({ timeout: 8000, noWaitAfter: true });

            // allow potential navigation to settle
            await this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }).catch(() => {});
            await this.page.waitForLoadState('domcontentloaded');

            // STEP 6 — Post-confirmation synchronization
            const productCountAfterClick = await this.page.locator(this.product_container).count();
            
            if (productCountAfterClick < productCountBeforeConfirm) {
                log(`Iteration ${iteration}: product removed (${productCountBeforeConfirm} → ${productCountAfterClick}) \n`);
            } else {
                log(`Iteration ${iteration}: waiting for cart recalculation (networkidle)`);
                
                let networkIdleSuccess = false;
                try {
                    await this.page.waitForLoadState('networkidle', { timeout: 20000 });
                    networkIdleSuccess = true;
                    
                    await this.page.waitForTimeout(500);
                    await this.page.waitForLoadState('domcontentloaded', { timeout: 5000 });
                } catch (error) {
                    log(`Iteration ${iteration}: network idle timeout - checking DOM state`);
                }

                if (!networkIdleSuccess) {
                    const productCountAfterWait = await this.page.locator(this.product_container).count();

                    if (productCountAfterWait < productCountBeforeConfirm) {
                        log(`Iteration ${iteration}: product removed after timeout (${productCountBeforeConfirm} → ${productCountAfterWait})`);
                    } else {
                        log(`Iteration ${iteration}: cart unchanged - refreshing page`);
                        await this.page.reload({ waitUntil: 'networkidle', timeout: 20000 });

                        // STEP 7 — Refresh validation
                        const productRowsAfterRefresh = this.page.locator(this.product_container);
                        const productCountAfterRefresh = await productRowsAfterRefresh.count();

                        log(`Iteration ${iteration}: product count after refresh: ${productCountAfterRefresh}`);

                        if (productCountAfterRefresh === 0) {
                            log('Cart is empty after refresh - cleanup successful');
                            cart_item_data.has_products = false;
                            break;
                        }

                        // Check if only fixed products remain after refresh
                        let hasEditableAfterRefresh = false;
                        for (let i = 0; i < productCountAfterRefresh; i++) {
                            const row = productRowsAfterRefresh.nth(i);
                            const qty = row.locator(this.qtt);
                            if (await qty.count() > 0) {
                                hasEditableAfterRefresh = true;
                                break;
                            }
                        }

                        if (!hasEditableAfterRefresh) {
                            throw new Error(`[STEP 7] INVALID STATE AFTER REFRESH: All ${productCountAfterRefresh} products are FIXED. This should be impossible.`);
                        }

                        log(`Iteration ${iteration}: continuing cleanup with editable products \n`);
                    }
                }
            }

            // STEP 8 — Loop continuation check
            if (iteration >= maxIterations) {
                throw new Error(`[STEP 8] Reached maximum iterations (${maxIterations}) - cleanup FAILED`);
            }
        }

        // Final validation
        const finalProductRows = this.page.locator(this.product_container);
        const finalProductCount = await finalProductRows.count();

        if (finalProductCount > 0) {
            throw new Error(`Cleanup FAILED: Cart still contains ${finalProductCount} product(s)`);
        }

        cart_item_data.has_products = false;
        log('Cleanup completed successfully - cart is empty');
    }

    async userCheckCartIsEmpty() {
        console.log(`------------------------------------`);
        console.log(`User Check Cart Is Empty`);
        console.log(`------------------------------------`);

        await this.page.waitForLoadState('networkidle', { timeout: 20000 });

        const productRowLocator = this.page.locator(this.product_container);
        const productCount = await productRowLocator.count();

        if (productCount > 0) {
            while (await productRowLocator.count() > 0) {
                console.log(`Ada produknya, hapus dulu ges...`);

                const firstProductRow = productRowLocator.first();
                const qtyInput = firstProductRow.locator(this.qtt);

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

    async userCheckAllProductsInTheirCart(cart_item_data, promotion) {
        console.log(`------------------------------------`);
        console.log(`user Check All Products In Their Cart`);
        console.log(`------------------------------------`);

        await this.page.waitForLoadState('networkidle', { timeout: 20000 });

        const productRows = this.page.locator(this.product_container);
        const rowCount = await productRows.count();

        console.log(`Found ${rowCount} product rows in cart\n`);

        cart_item_data.total_products = rowCount;

        for (let i = 0; i < rowCount; i++) {
            const row = productRows.nth(i);
            const suffix = `_${i + 1}`;

            try {
                // Extract product name
                const nameElement = await row.locator(this.product_name + ' ' + this.product_name_link).count() > 0
                    ? row.locator(this.product_name + ' ' + this.product_name_link)
                    : row.locator(this.product_name);
                const nameText = await nameElement.textContent();
                cart_item_data[`product${suffix}_name`] = nameText.split(/Delete|Congratulations!/)[0].trim();

                // Extract base price (exclude crossed-out prices in del tags)
                const allPrices = row.locator(this.product_price);
                const priceCount = await allPrices.count();
                let priceText = '';
                if (priceCount === 1) {
                    priceText = await allPrices.textContent();
                } else {
                    // Multiple prices found, select the one not inside <del> tag
                    for (let j = 0; j < priceCount; j++) {
                        const currentPrice = allPrices.nth(j);
                        const parentDel = currentPrice.locator(this.price_crossed_out_parent);
                        if (await parentDel.count() === 0) {
                            priceText = await currentPrice.textContent();
                            break;
                        }
                    }
                }
                cart_item_data[`product${suffix}_price`] = parseInt(priceText.replace(/\D/g, "")) || 0;

                // Extract quantity and check if editable
                const qtyInputExists = await row.locator(this.editable_quantity_input).count() > 0;
                let qtyValue = null;
                
                if (qtyInputExists) {
                    qtyValue = await row.locator(this.editable_quantity_input).inputValue();
                    cart_item_data[`product${suffix}_has_editable_quantity`] = true;
                } else {
                    const qtyTextElement = row.locator(this.static_quantity_text);
                    if (await qtyTextElement.count() > 0) {
                        qtyValue = await qtyTextElement.textContent();
                        cart_item_data[`product${suffix}_has_editable_quantity`] = false;
                    }
                }
                
                cart_item_data[`product${suffix}_qty`] = parseInt(qtyValue) || 0;

                // Check for free product info
                const hasFreeInfo = await row.locator(this.free_info_label).count() > 0;
                cart_item_data[`product${suffix}_has_free_info`] = hasFreeInfo;

                // Check for explicit cross-selling signals
                const hasCrossSellSignal = await row.locator(this.cross_sell_rule_label).count() > 0;
                cart_item_data[`product${suffix}_has_cross_sell_signal`] = hasCrossSellSignal;

                // Classify product type based on UI signals
                if (cart_item_data[`product${suffix}_price`] === 0 || cart_item_data[`product${suffix}_has_free_info`] || !cart_item_data[`product${suffix}_has_editable_quantity`]) {
                    cart_item_data[`product${suffix}_type`] = 'freebies';
                    console.log(`  [${i+1}] ${cart_item_data[`product${suffix}_name`]}`);
                    console.log(`       Type: freebies | Price: 0 | Qty: ${cart_item_data[`product${suffix}_qty`]} (non-editable)`);

                } else if (cart_item_data[`product${suffix}_has_editable_quantity`] && cart_item_data[`product${suffix}_price`] > 0 && cart_item_data[`product${suffix}_has_cross_sell_signal`]) {
                    cart_item_data[`product${suffix}_type`] = 'cross-selling';
                    console.log(`  [${i+1}] ${cart_item_data[`product${suffix}_name`]}`);
                    console.log(`       Type: cross-selling | Price: ${cart_item_data[`product${suffix}_price`]} | Qty: ${cart_item_data[`product${suffix}_qty`]} (editable)`);

                } else if (cart_item_data[`product${suffix}_has_editable_quantity`] && cart_item_data[`product${suffix}_price`] > 0 && !cart_item_data[`product${suffix}_has_cross_sell_signal`]) {
                    cart_item_data[`product${suffix}_type`] = 'regular';
                    console.log(`  [${i+1}] ${cart_item_data[`product${suffix}_name`]}`);
                    console.log(`       Type: regular | Price: ${cart_item_data[`product${suffix}_price`]} | Qty: ${cart_item_data[`product${suffix}_qty`]} (editable)`);
                    
                } else {
                    cart_item_data[`product${suffix}_type`] = 'unknown';
                    console.log(`  [${i+1}] ${cart_item_data[`product${suffix}_name`]}`);
                    console.log(`       Type: unknown | Could not classify with available signals`);
                }

            } catch (error) {
                console.log(`  [${i+1}] Error discovering item: ${error.message}`);
                cart_item_data[`product${suffix}_type`] = 'error';
                cart_item_data[`product${suffix}_error`] = error.message;
            }
        }

        console.log(`\n--- Cart Discovery Summary ---`);
        
        let typeCount = {
            regular: 0,
            crossSelling: 0,
            freebies: 0,
            unknown: 0,
            error: 0
        };

        for (let i = 0; i < rowCount; i++) {
            const suffix = `_${i + 1}`;
            const type = cart_item_data[`product${suffix}_type`];
            
            if (type === 'regular') typeCount.regular++;
            else if (type === 'cross-selling') typeCount.crossSelling++;
            else if (type === 'freebies') typeCount.freebies++;
            else if (type === 'unknown') typeCount.unknown++;
            else if (type === 'error') typeCount.error++;
        }

        console.log(`Regular      : ${typeCount.regular}`);
        console.log(`Cross-selling: ${typeCount.crossSelling}`);
        console.log(`Freebies     : ${typeCount.freebies}`);
        if (typeCount.unknown > 0) console.log(`Unknown      : ${typeCount.unknown}`);
        if (typeCount.error > 0) console.log(`Error        : ${typeCount.error}`);

        // Validate cross-selling product if expected
        if (promotion.has_cross_sell_product_added === true) {
            if (typeCount.crossSelling === 0) {
                console.log(`ERROR: Cross-selling product was added but NOT detected in cart`);
                throw new Error('Cross-selling product validation failed: Product was added but not found in cart');
            }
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

    async userCheckCrossSellingPromoAvailability(promotion) {
        console.log(`------------------------------------`);
        console.log(`user Check Cross Selling Promo Availability`);
        console.log(`------------------------------------`);

        try {
            // Check if cross-selling promo section exists
            const crossSellSection = this.page.locator(this.cross_sell_section);
            const sectionExists = await crossSellSection.count() > 0;

            if (!sectionExists) {
                promotion.has_cross_sell_promo = false;
                console.log(`\nCross-selling promo section not found`);
                console.log(`Cart is NOT eligible for cross-selling promo`);
                console.log(`Reason: Cross-selling promo section does not exist`);
                return;
            }

            console.log(`\nCross-selling promo section found`);

            // Check if ineligible message exists within the section
            const ineligibleMessage = crossSellSection.locator(this.cross_sell_ineligible_message);
            const messageExists = await ineligibleMessage.count() > 0;

            if (messageExists) {
                promotion.has_cross_sell_promo = false;
                console.log(`Cross-selling ineligibility message detected`);
                console.log(`Cart is NOT eligible for cross-selling promo`);
                console.log(`Reason: Cart does not meet cross-selling promo requirements`);
            } else {
                promotion.has_cross_sell_promo = true;
                console.log(`No ineligibility message found`);
                console.log(`Cart IS eligible for cross-selling promo`);
            }

        } catch (error) {
            console.error('Error checking cross-selling promo availability:', error);
            promotion.has_cross_sell_promo = false;
            throw error;
        }
    }

    async userAddCrossSellingPromoProduct(promotion) {
        console.log(`------------------------------------`);
        console.log(`user Add Cross Selling Promo Product`);
        console.log(`------------------------------------`);

        // Check eligibility first
        if (!promotion.has_cross_sell_promo) {
            console.log(`\nCross-selling promo is not eligible`);
            console.log(`Skipping cross-selling product addition`);
            return;
        }

        try {
            console.log(`\nCross-selling promo is eligible, proceeding to add product`);

            // Locate cross-selling section
            const crossSellSection = this.page.locator(this.cross_sell_section).last();
            await crossSellSection.waitFor({ state: 'visible', timeout: 10000 });

            // Get all cross-selling products
            const products = crossSellSection.locator(this.cross_sell_product_item);
            const productCount = await products.count();

            if (productCount === 0) {
                console.log(`No cross-selling products available`);
                return;
            }

            console.log(`Found ${productCount} cross-selling product(s)`);
            console.log(`Selecting the FIRST product`);

            // Select the first product
            const selectedProduct = products.first();

            // Detect product type by checking button type
            const simpleButton = selectedProduct.locator(this.cross_sell_simple_add_to_cart_button);
            const variableButton = selectedProduct.locator(this.cross_sell_variable_choose_variant_button);

            const isSimple = await simpleButton.count() > 0;
            const isVariable = await variableButton.count() > 0;

            if (isSimple) {
                console.log(`\nProduct type: Simple`);
                console.log(`Clicking ADD TO CART button`);

                await simpleButton.click();
                // await this.page.waitForLoadState('networkidle', { timeout: 20000 });
                await this.page.waitForTimeout(5000);
                await this.page.reload();

                console.log(`Simple product added to cart`);

                promotion.has_cross_sell_product_added = true;

            } else if (isVariable) {
                console.log(`\nProduct type: Variable`);
                console.log(`Clicking CHOOSE VARIANT button`);

                await variableButton.click();
                await this.page.waitForTimeout(2000);

                // Wait for quick view popup to appear
                const popup = this.page.locator(this.quick_view_popup_container);
                await popup.waitFor({ state: 'visible', timeout: 10000 });
                console.log(`Quick view popup opened`);

                // Locate variations table
                const variationsTable = popup.locator(this.quick_view_variations_table);
                const tbody = variationsTable.locator('tbody');
                const variantRows = tbody.locator(this.quick_view_variant_row);
                const variantCount = await variantRows.count();

                console.log(`\nFound ${variantCount} variant type(s) to select`);

                // Select variants
                for (let i = 0; i < variantCount; i++) {
                    const row = variantRows.nth(i);

                    // Get variant type name
                    const variantLabel = row.locator(this.quick_view_variant_label);
                    const variantName = await variantLabel.textContent();
                    console.log(`\n--- Variant ${i + 1}: ${variantName.trim()} ---`);

                    // Get swatch wrapper
                    const swatchWrapper = row.locator(this.quick_view_variant_swatch_wrapper);
                    const swatches = swatchWrapper.locator(this.quick_view_variant_swatch_item);
                    const swatchCount = await swatches.count();

                    console.log(`Available options: ${swatchCount}`);

                    // Find and select first in-stock option
                    let selected = false;
                    for (let j = 0; j < swatchCount; j++) {
                        const swatch = swatches.nth(j);

                        // Check if out of stock by checking if attribute value is "(Unavailable)"
                        const outOfStockAttr = await swatch.getAttribute('data-wvstooltip-out-of-stock');
                        const isOutOfStock = outOfStockAttr === '(Unavailable)';

                        if (!isOutOfStock) {
                            const swatchValue = await swatch.getAttribute('data-value') || await swatch.textContent();
                            console.log(`Selecting option: ${swatchValue.trim()}`);

                            await swatch.click();
                            await this.page.waitForTimeout(1000);

                            selected = true;
                            break;
                        } else {
                            const swatchValue = await swatch.getAttribute('data-value') || await swatch.textContent();
                            console.log(`Skipping out-of-stock option: ${swatchValue.trim()}`);
                        }
                    }

                    if (!selected) {
                        console.log(`Warning: No in-stock option found for ${variantName.trim()}`);
                    }
                }

                // Click add to cart button in popup
                console.log(`\nAll variants selected, adding to cart`);
                const addToCartButton = popup.locator(this.quick_view_add_to_cart_button);
                await addToCartButton.click();
                await popup.waitFor({ state: 'hidden', timeout: 15000 });
                // await this.page.waitForLoadState('networkidle', { timeout: 20000 });
                await this.page.waitForTimeout(5000);
                await this.page.reload();

                promotion.has_cross_sell_product_added = true;

                console.log(`Variable product added to cart`);

            } else {
                console.log(`\nWarning: Could not determine product type (neither simple nor variable)`);
                return;
            }

            // Validate success by checking for cross-sell rule label
            console.log(`\nValidating cross-selling product addition...`);
            await this.page.waitForLoadState('networkidle', { timeout: 10000 });
            const successLabel = this.page.locator(this.cross_sell_rule_label);
            const labelExists = await successLabel.count() > 0;

            if (labelExists) {
                console.log(`Cross-selling product successfully added and labeled in cart`);
            } else {
                console.log(`Warning: Cross-sell rule label not found, but product may still be added`);
            }

        } catch (error) {
            console.error('Error adding cross-selling promo product:', error);
            throw error;
        }
    }

    async userClickCheckoutButton(){
        console.log(`------------------------------------`); 
        console.log(`user Click Checkout Button`);
        console.log(`------------------------------------`);

        const checkoutBtn = this.page.locator(this.checkout_button);
        await checkoutBtn.click({ force: true, timeout: 30000 });
        
        console.log('Checkout button clicked, waiting for navigation...');
        await this.page.waitForURL(/checkout/, { timeout: 30000 });
        await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
        await this.page.waitForTimeout(1000);

        console.log('Successfully navigated to checkout page');
    }

    async userCheckProductsInCartAfterLogin(checkout_item_data_after_login, cart_item_data_after_login) {
        console.log(`------------------------------------`);
        console.log(`user Check Products in Cart After Login`);
        console.log(`------------------------------------`);

        await this.page.waitForLoadState('networkidle', { timeout: 20000 });

        const productRows = this.page.locator(this.product_container);
        const rowCount = await productRows.count();

        cart_item_data_after_login.total_products = rowCount;

        console.log(`\n--- Cart State After Login ---`);
        console.log(`Products in cart: ${rowCount}`);
        console.log(`Expected (from checkout): ${checkout_item_data_after_login.total_products}`);
        console.log(``);

        // Extract all cart products
        const products = [];
        for (let i = 0; i < rowCount; i++) {
            const row = productRows.nth(i);
            const suffix = `_${i + 1}`;

            // Extract product name
            const nameElement = await row.locator(this.product_name + ' ' + this.product_name_link).count() > 0
                ? row.locator(this.product_name + ' ' + this.product_name_link)
                : row.locator(this.product_name);
            const nameText = await nameElement.textContent();
            const cleanedName = nameText.split('Delete')[0].trim();

            // Extract base price
            const allPrices = row.locator(this.product_price);
            const priceCount = await allPrices.count();
            let priceText = '';
            if (priceCount === 1) {
                priceText = await allPrices.textContent();
            } else {
                for (let j = 0; j < priceCount; j++) {
                    const currentPrice = allPrices.nth(j);
                    const parentDel = currentPrice.locator(this.price_crossed_out_parent);
                    if (await parentDel.count() === 0) {
                        priceText = await currentPrice.textContent();
                        break;
                    }
                }
            }
            const price = parseInt(priceText.replace(/\D/g, "")) || 0;

            // Extract quantity
            const qtyInputExists = await row.locator(this.editable_quantity_input).count() > 0;
            let qtyValue = null;
            if (qtyInputExists) {
                qtyValue = await row.locator(this.editable_quantity_input).inputValue();
            } else {
                const qtyTextElement = row.locator(this.static_quantity_text);
                if (await qtyTextElement.count() > 0) {
                    qtyValue = await qtyTextElement.textContent();
                }
            }
            const qty = parseInt(qtyValue) || 0;

            // Store in cart_item_data_after_login
            cart_item_data_after_login[`product${suffix}_name`] = cleanedName;
            cart_item_data_after_login[`product${suffix}_price`] = price;
            cart_item_data_after_login[`product${suffix}_qty`] = qty;

            // Collect for table display
            products.push({ index: i + 1, name: cleanedName, qty, price });
        }

        // Display products in table format
        console.log(`${'#'.padEnd(3)} | ${'Product Name'.padEnd(50)} | ${'Qty'.padEnd(4)} | ${'Price'.padEnd(12)}`);
        console.log(`${'-'.repeat(3)} | ${'-'.repeat(50)} | ${'-'.repeat(4)} | ${'-'.repeat(12)}`);
        products.forEach(p => {
            const truncatedName = p.name.length > 50 ? p.name.substring(0, 47) + '...' : p.name;
            console.log(`${String(p.index).padEnd(3)} | ${truncatedName.padEnd(50)} | ${String(p.qty).padEnd(4)} | Rp ${p.price.toLocaleString('id-ID')}`);
        });

        // Inherit mismatch flag from checkout validation
        cart_item_data_after_login.has_mismatch = checkout_item_data_after_login.has_mismatch;

        console.log(`\n--- Cart Validation Result ---`);
        if (cart_item_data_after_login.has_mismatch) {
            console.warn(`⚠️  MISMATCH DETECTED - Cart merge occurred during login`);
            console.warn(`⚠️  Reconciliation required to remove unexpected products`);
        } else {
            console.log(`✅ CART CONSISTENT - No reconciliation needed`);
        }
        console.log(``);
    }

    async userRemoveUnexpectedProducts(cart_item_data, cart_item_data_after_login) {
        console.log(`------------------------------------`);
        console.log(`user Remove Unexpected Products`);
        console.log(`------------------------------------`);

        // Build whitelist from original guest cart
        const expectedProducts = [];
        for (let i = 1; i <= cart_item_data.total_products; i++) {
            const suffix = `_${i}`;
            const productName = cart_item_data[`product${suffix}_name`];
            if (productName) {
                expectedProducts.push(productName.trim().toLowerCase());
            }
        }

        console.log(`\n--- Guest Cart Whitelist (${expectedProducts.length} products) ---`);
        expectedProducts.forEach((name, i) => {
            console.log(`  ${i + 1}. ${name}`);
        });

        // Fetch all current cart items
        const productRows = this.page.locator(this.product_container);
        const rowCount = await productRows.count();

        console.log(`\n--- Reconciliation Process ---`);
        console.log(`Current cart: ${rowCount} products`);
        console.log(`Processing from bottom to top...\n`);

        let removedCount = 0;
        let keptCount = 0;

        for (let i = rowCount - 1; i >= 0; i--) {
            // Re-fetch product rows on each iteration to avoid stale element references
            const currentRows = this.page.locator(this.product_container);
            const currentCount = await currentRows.count();
            
            if (i >= currentCount) {
                continue;
            }

            const row = currentRows.nth(i);

            // Extract product name
            const nameElement = await row.locator(this.product_name + ' ' + this.product_name_link).count() > 0
                ? row.locator(this.product_name + ' ' + this.product_name_link)
                : row.locator(this.product_name);
            const nameText = await nameElement.textContent();
            const productName = nameText.split('Delete')[0].trim();
            const normalizedName = productName.trim().toLowerCase();

            // Check if product is in whitelist
            const isExpected = expectedProducts.includes(normalizedName);
            const displayName = productName.length > 60 ? productName.substring(0, 57) + '...' : productName;

            if (!isExpected) {
                console.warn(`\n❌ REMOVING: ${displayName}`);
                console.log(`   Reason: Not in guest cart`);

                // Check if product has editable quantity field
                const qtyInput = row.locator(this.qtt);
                const hasEditableQty = await qtyInput.count() > 0;

                if (!hasEditableQty) {
                    console.warn(`   ⚠️ Product has non-editable quantity (freebie/promo) - SKIPPING`);
                    console.log(`   Note: Non-editable products cannot be removed automatically`);
                    keptCount++;
                    continue;
                }

                // Use quantity-to-zero approach (same as userClearProductsInTheirCart)
                await qtyInput.focus();
                await this.page.keyboard.press('Control+A');
                await this.page.keyboard.press('Backspace');
                await qtyInput.type('0');
                await this.page.keyboard.press('Enter');
                await this.page.waitForTimeout(500);

                const confirmButton = this.page.locator(this.confirm_delete_button);
                await confirmButton.waitFor({ state: 'visible', timeout: 5000 });
                
                // Capture product count before deletion
                const countBeforeDelete = currentCount;
                
                await confirmButton.click({ timeout: 8000, noWaitAfter: true });

                await this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }).catch(() => {});
                await this.page.waitForLoadState('domcontentloaded');
                await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});

                // VALIDATION: Verify product was actually removed
                const currentRowsAfterDelete = this.page.locator(this.product_container);
                const countAfterDelete = await currentRowsAfterDelete.count();

                if (countAfterDelete >= countBeforeDelete) {
                    console.warn(`   ❌ FAILED: Product count unchanged (${countBeforeDelete} → ${countAfterDelete})`);
                    console.warn(`   Product "${displayName}" may still exist in cart`);
                    throw new Error(`Product deletion failed: ${displayName}`);
                } else {
                    console.log(`   ✅ Successfully removed (${countBeforeDelete} → ${countAfterDelete})`);
                    removedCount++;
                }
            } else {
                console.log(`✅ KEEPING: ${displayName}`);
                keptCount++;
            }
        }

        console.log(`\n--- Reconciliation Summary ---`);
        console.log(`Products removed: ${removedCount}`);
        console.log(`Products kept: ${keptCount}`);
        console.log(`Cart reconciliation complete\n`);
    }
}
module.exports = {LuxcrimeCartPage};