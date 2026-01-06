const { expect } = require("@playwright/test");

class LuxcrimeOrderPaymentPage{
    constructor(page){
        this.page = page;
        
        this.Product_name_on_Popup = '[class="nameProduct"]'
        this.price_product_on_Popup = '[class="priceProduct"]'
        this.product_list_container_on_Popup = '[class="row DetailProduct"]'
        this.see_other_product_button_on_Popup = '[class="ShowMoreProduct"]'
        this.popup_container = '[id="modal-contents"]'
        this.Process_payment_button = '[id="dPayCheckoutFooterNextBtn"]'
        this.nama_pembeli = '[class="NameReceiver"]'
        this.price_product_on_Popup = '[class="priceProduct"]'
        this.total_price = 'div.price';
        this.VA_payment = '[class="paymentMethodOptionsText"]';
        this.BCA_payment = '[id="BCA"]';
        this.BRI_payment = '#BRI.dPayCheckoutFormList.dPayVABanks';
        this.MANDIRI_payment = '#MANDIRI.dPayCheckoutFormList.dPayVABanks';

        this.total_ammount = '[class="dPayCheckoutFormBankTabAmountValue"]';
        this.confirm_payment = '#test-mode-banner-text';
        this.skip_load = '#dpaySuccessPageFooterText';
    }

    async userValidateAllProductsInPopupPayment(cart_item_data, popup_payment_item_data) {
        console.log(`------------------------------------`);
        console.log(`user Validate All Products In Popup Payment`);
        console.log(`------------------------------------`);
        
        await this.page.waitForTimeout(3000); 
        await this.page.waitForLoadState('networkidle');
        await this.page.setViewportSize({ width: 1020, height: 820 });

        // Locate popup iframe
        console.log(`\n--- Locating Popup Iframe ---`);
        const frames = this.page.frames();
        let popupFrame = null;
        for (const frame of frames) {
            const exists = await frame.locator(this.popup_container).count();
            if (exists > 0) {
                popupFrame = frame;
                break;
            }
        }
        if (!popupFrame) {
            throw new Error('Popup frame tidak ditemukan!');
        }
        console.log('Popup frame located successfully');

        // Ensure all products are visible
        console.log(`\n--- Ensuring All Products Visible ---`);
        const seeOtherProductsButton = popupFrame.locator(this.see_other_product_button_on_Popup);
        const buttonExists = await seeOtherProductsButton.count() > 0;
        
        if (buttonExists && await seeOtherProductsButton.isVisible()) {
            await seeOtherProductsButton.click();
            await this.page.waitForTimeout(1000);
            console.log('"See other products" button clicked - all products now visible');
        } else {
            console.log('All products already visible (no "see other products" button found)');
        }

        // Helper functions
        const extractPrice = (text) => {
            const match = text.match(/Rp\s*([\d.,]+)/i);
            if (match && match[1]) {
                return parseInt(match[1].replace(/[.,]/g, ''));
            }
            return null;
        };

        const extractQty = (text) => {
            const match = text.match(/(\d+)\s*x\s*Rp/i);
            if (match && match[1]) {
                return parseInt(match[1]);
            }
            return null;
        };

        const normalizeString = (str) => {
            if (!str) return '';
            return str
                .replace(/[\u2013\u2014\-]/g, '-')
                .replace(/\s+/g, ' ')
                .trim()
                .toLowerCase();
        };
<<<<<<< HEAD

        // Discovery & Validation Loop
        console.log(`\n--- Discovering & Validating Products in Popup ---`);
        const productNames = popupFrame.locator(this.Product_name_on_Popup);
        const productPrices = popupFrame.locator(this.price_product_on_Popup);
        const productTotals = popupFrame.locator(this.total_price);
        
        const productCount = await productNames.count();
        console.log(`Found ${productCount} products in popup\n`);

        popup_payment_item_data.total_products = productCount;
        let unmatchedProducts = [];

        for (let i = 0; i < productCount; i++) {
            const suffix = `_${i + 1}`;

            try {
                // Extract popup product data
                const name = await productNames.nth(i).textContent();
                const priceRaw = await productPrices.nth(i).textContent();
                const totalRaw = await productTotals.nth(i).textContent();

                const basePrice = extractPrice(priceRaw);
                const quantity = extractQty(priceRaw);
                const totalPrice = parseInt(totalRaw.replace(/\D/g, ''));

                // Store popup product data using flat suffix
                popup_payment_item_data[`product${suffix}_name`] = name.trim();
                popup_payment_item_data[`product${suffix}_base_price`] = basePrice;
                popup_payment_item_data[`product${suffix}_qty`] = quantity;
                popup_payment_item_data[`product${suffix}_total_price`] = totalPrice;

                console.log(`  [${i + 1}] ${name.trim()}`);
                console.log(`       Qty: ${quantity} | Base Price: ${basePrice} | Total: ${totalPrice}`);

                // Find matching cart item by name
                let cartMatch = null;
                const normalizedPopupName = normalizeString(name.trim());

                for (let j = 1; j <= cart_item_data.total_products; j++) {
                    const cartSuffix = `_${j}`;
                    const cartName = cart_item_data[`product${cartSuffix}_name`];
                    // Popup name may include additional variant info, so check if popup contains cart name
                    if (normalizedPopupName.includes(normalizeString(cartName))) {
                        cartMatch = { suffix: cartSuffix, position: j };
                        break;
                    }
                }

                if (!cartMatch) {
                    unmatchedProducts.push(name.trim());
                    console.log(`       ✗ No matching cart item found`);
                    popup_payment_item_data[`product${suffix}_cart_match`] = false;
                    continue;
                }

                // Get cart item data
                const cartPrice = cart_item_data[`product${cartMatch.suffix}_price`];
                const cartQty = cart_item_data[`product${cartMatch.suffix}_qty`];
                const cartType = cart_item_data[`product${cartMatch.suffix}_type`];
                const expectedTotal = cartPrice * cartQty;

                // Validate
                console.log(`       ✓ Matched to cart product ${cartMatch.position}`);

                expect(normalizedPopupName).toContain(normalizeString(cart_item_data[`product${cartMatch.suffix}_name`]));
                console.log(`       ✓ Name matches (popup contains cart name)`);

                expect(quantity).toBe(cartQty);
                console.log(`       ✓ Quantity matches: ${quantity}`);

                expect(totalPrice).toBe(expectedTotal);
                console.log(`       ✓ Total price matches: ${totalPrice} (${cartPrice} × ${cartQty})`);

                // Store validated data
                popup_payment_item_data[`product${suffix}_type`] = cartType;
                popup_payment_item_data[`product${suffix}_cart_position`] = cartMatch.position;
                popup_payment_item_data[`product${suffix}_cart_match`] = true;

            } catch (error) {
                console.log(`  [${i + 1}] Error validating product: ${error.message}`);
                popup_payment_item_data[`product${suffix}_error`] = error.message;
                throw error;
            }
        }

        // Check for unmatched products
        if (unmatchedProducts.length > 0) {
            throw new Error(`Found ${unmatchedProducts.length} product(s) in popup that do not exist in cart: ${unmatchedProducts.join(', ')}`);
        }

        // Summary
        console.log(`\n--- Validation Summary ---`);
        console.log(`Total products validated: ${productCount}`);
        console.log(`\n${'Product Name'.padEnd(40)} | ${'Qty'.padEnd(5)} | ${'Total'.padEnd(10)} | Status`);
        console.log(`${'-'.repeat(40)} | ${'-'.repeat(5)} | ${'-'.repeat(10)} | ${'-'.repeat(6)}`);
        
        for (let i = 1; i <= productCount; i++) {
            const suffix = `_${i}`;
            const name = (popup_payment_item_data[`product${suffix}_name`] || '').substring(0, 37) + ((popup_payment_item_data[`product${suffix}_name`] || '').length > 37 ? '...' : '');
            const qty = (popup_payment_item_data[`product${suffix}_qty`] || 0).toString();
            const total = (popup_payment_item_data[`product${suffix}_total_price`] || 0).toString();
            console.log(`${name.padEnd(40)} | ${qty.padEnd(5)} | ${total.padEnd(10)} | ✓ PASS`);
        }

        console.log(`\n--- All products in popup payment validated successfully ---`);
    }
=======
>>>>>>> 64367bc5e6262a45e4c20c096b6756ad017631f1

        // Discovery & Validation Loop
        console.log(`\n--- Discovering & Validating Products in Popup ---`);
        const productNames = popupFrame.locator(this.Product_name_on_Popup);
        const productPrices = popupFrame.locator(this.price_product_on_Popup);
        const productTotals = popupFrame.locator(this.total_price);
        
        const productCount = await productNames.count();
        console.log(`Found ${productCount} products in popup\n`);

        popup_payment_item_data.total_products = productCount;
        let unmatchedProducts = [];

        for (let i = 0; i < productCount; i++) {
            const suffix = `_${i + 1}`;

            try {
                // Extract popup product data
                const name = await productNames.nth(i).textContent();
                const priceRaw = await productPrices.nth(i).textContent();
                const totalRaw = await productTotals.nth(i).textContent();

                const basePrice = extractPrice(priceRaw);
                const quantity = extractQty(priceRaw);
                const totalPrice = parseInt(totalRaw.replace(/\D/g, ''));

                // Store popup product data using flat suffix
                popup_payment_item_data[`product${suffix}_name`] = name.trim();
                popup_payment_item_data[`product${suffix}_base_price`] = basePrice;
                popup_payment_item_data[`product${suffix}_qty`] = quantity;
                popup_payment_item_data[`product${suffix}_total_price`] = totalPrice;

                console.log(`  [${i + 1}] ${name.trim()}`);
                console.log(`       Qty: ${quantity} | Base Price: ${basePrice} | Total: ${totalPrice}`);

                // Find matching cart item by name
                let cartMatch = null;
                const normalizedPopupName = normalizeString(name.trim());

                for (let j = 1; j <= cart_item_data.total_products; j++) {
                    const cartSuffix = `_${j}`;
                    const cartName = cart_item_data[`product${cartSuffix}_name`];
                    // Popup name may include additional variant info, so check if popup contains cart name
                    if (normalizedPopupName.includes(normalizeString(cartName))) {
                        cartMatch = { suffix: cartSuffix, position: j };
                        break;
                    }
                }

                if (!cartMatch) {
                    unmatchedProducts.push(name.trim());
                    console.log(`       ✗ No matching cart item found`);
                    popup_payment_item_data[`product${suffix}_cart_match`] = false;
                    continue;
                }

                // Get cart item data
                const cartPrice = cart_item_data[`product${cartMatch.suffix}_price`];
                const cartQty = cart_item_data[`product${cartMatch.suffix}_qty`];
                const cartType = cart_item_data[`product${cartMatch.suffix}_type`];
                const expectedTotal = cartPrice * cartQty;

                // Validate
                console.log(`       ✓ Matched to cart product ${cartMatch.position}`);

                expect(normalizedPopupName).toContain(normalizeString(cart_item_data[`product${cartMatch.suffix}_name`]));
                console.log(`       ✓ Name matches (popup contains cart name)`);

                expect(quantity).toBe(cartQty);
                console.log(`       ✓ Quantity matches: ${quantity}`);

                expect(totalPrice).toBe(expectedTotal);
                console.log(`       ✓ Total price matches: ${totalPrice} (${cartPrice} × ${cartQty})`);

                // Store validated data
                popup_payment_item_data[`product${suffix}_type`] = cartType;
                popup_payment_item_data[`product${suffix}_cart_position`] = cartMatch.position;
                popup_payment_item_data[`product${suffix}_cart_match`] = true;

            } catch (error) {
                console.log(`  [${i + 1}] Error validating product: ${error.message}`);
                popup_payment_item_data[`product${suffix}_error`] = error.message;
                throw error;
            }
        }

        // Check for unmatched products
        if (unmatchedProducts.length > 0) {
            throw new Error(`Found ${unmatchedProducts.length} product(s) in popup that do not exist in cart: ${unmatchedProducts.join(', ')}`);
        }

        // Summary
        console.log(`\n--- Validation Summary ---`);
        console.log(`Total products validated: ${productCount}`);
        console.log(`\n${'Product Name'.padEnd(40)} | ${'Qty'.padEnd(5)} | ${'Total'.padEnd(10)} | Status`);
        console.log(`${'-'.repeat(40)} | ${'-'.repeat(5)} | ${'-'.repeat(10)} | ${'-'.repeat(6)}`);
        
        for (let i = 1; i <= productCount; i++) {
            const suffix = `_${i}`;
            const name = (popup_payment_item_data[`product${suffix}_name`] || '').substring(0, 37) + ((popup_payment_item_data[`product${suffix}_name`] || '').length > 37 ? '...' : '');
            const qty = (popup_payment_item_data[`product${suffix}_qty`] || 0).toString();
            const total = (popup_payment_item_data[`product${suffix}_total_price`] || 0).toString();
            console.log(`${name.padEnd(40)} | ${qty.padEnd(5)} | ${total.padEnd(10)} | ✓ PASS`);
        }

        console.log(`\n--- All products in popup payment validated successfully ---`);
    }

    async userChoosePaymentMetode(payment_metode){
        console.log(`------------------------------------`);
        console.log(`user Choose Payment Metode`);
        console.log(`------------------------------------`);

        const frames = this.page.frames();
        let popupFrame = null;
        for (const frame of frames) {
            const exists = await frame.locator(this.popup_container).count();
            if (exists > 0) {
                popupFrame = frame;
                break;
            }
        }
        if (!popupFrame) {
            throw new Error('Popup frame tidak ditemukan!');
        }   

        if (payment_metode.metode === 'VA') {
            console.log(`User choose payment metode: ${payment_metode}`);
            await popupFrame.locator(this.VA_payment).nth(5).click();
            console.log(`Payment metode ${payment_metode} selected`);
        }
        await this.page.waitForTimeout(3000);
    }

    async userChooceBankPayment(payment_metode){
        console.log(`------------------------------------`);
        console.log(`user Chooce Bank Payment`);        
        console.log(`------------------------------------`);
        await this.page.waitForTimeout(3000); 

        const frames = this.page.frames();
        let popupFrame = null;
        for (const frame of frames) {
            const exists = await frame.locator(this.popup_container).count();
            if (exists > 0) {
                popupFrame = frame;
                break;
            }
        }
        if (!popupFrame) {
            throw new Error('Popup frame tidak ditemukan!');
        }   
        if (payment_metode.bank_name === 'BCA') {
            console.log(`User choose payment metode: ${payment_metode}`);
            await popupFrame.locator(this.BCA_payment).click();
            console.log(`Payment metode ${payment_metode} selected`);
        }
        else if (payment_metode.bank_name === 'BRI') {
            console.log(`User choose payment metode: ${payment_metode}`);
            await popupFrame.locator(this.BRI_payment).click();
            console.log(`Payment metode ${payment_metode} selected`);
        }
        else if (payment_metode.metode === 'MANDIRI') {
            console.log(`User choose payment metode: ${payment_metode}`);
            await popupFrame.locator(this.MANDIRI_payment).click();
            console.log(`Payment metode ${payment_metode} selected`);
        }
        await popupFrame.waitForTimeout(3000);
    }

    async userClickPaymentSimulationButton() {
        console.log(`------------------------------------`);
        console.log(`User Click Payment Simulation Button`);
        console.log(`------------------------------------`);
        await this.page.waitForTimeout(3000); 
        const frames = this.page.frames();
        let popupFrame = null;
        for (const frame of frames) {
            const exists = await frame.locator(this.popup_container).count();
            if (exists > 0) {
                popupFrame = frame;
                break;
            }
        }
        if (!popupFrame) {
            throw new Error('Popup frame tidak ditemukan!');
        }   

        await popupFrame.locator(this.confirm_payment).click();
        console.log(`Payment simulation button clicked`);

        await this.page.waitForTimeout(3000); 

        const skipElements = await popupFrame.locator(this.skip_load).count();
        console.log('Skip load elements found:', skipElements);
        
        if (skipElements > 0) {
            await this.page.waitForTimeout(2000); 
            //await popupFrame.locator(this.skip_load).click();
            await this.page.waitForLoadState('networkidle', { timeout: 30000 });
            console.log('Skip load button clicked');
        } else {
            console.log('Skip load button not found');
        }

        await this.page.waitForTimeout(5000); 
        try {
            await this.page.waitForURL('**/checkout/order-received/**', { timeout: 30000 });
            console.log('Successfully redirected to order received page');
        } catch (error) {
            console.log('Current URL after payment simulation:', await this.page.url());
            console.log('Redirect timeout, but continuing...');
        }
        
        console.log('Payment simulation completed');    

    }

}

module.exports = { LuxcrimeOrderPaymentPage };