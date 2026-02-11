const {expect} = require('@playwright/test');

class LuxcrimeMyAccountPage{
    constructor(page){
        this.page = page;

        this.username_field = 'input[name="username"].woocommerce-Input.woocommerce-Input--text.input-text';
        this.password_field = 'input[name="password"].woocommerce-Input.woocommerce-Input--text.input-text';
        this.login_button = '[class="woocommerce-button button woocommerce-form-login__submit"]';
        this.pesanan_saya = '[class="woocommerce-MyAccount-navigation-link woocommerce-MyAccount-navigation-link--orders"]';
        this.lihat_orderan_button = '[class="woocommerce-button button view"]';
        this.batalkan_order_button = '[class="woocommerce-button button cancel order-actions-button "]';
        this.penukaran_order_button = '[class="woocommerce-button button exchange"]';
        this.konfirmasi_batalkan_order_button = '[id="wc-cancel-order-confirm-btn"]';
        this.order_status = '[class="order-status"]';
        this.total_order_price = '[class="woocommerce-table woocommerce-table--order-details shop_table order_details"] tr:nth-last-child(3) span.woocommerce-Price-amount.amount';
        this.snackbar = '[class="content-wrapper"]';

        // order detail
        this.order_detail_order_number = '[class="order-number"]';
        this.order_list_order_number = '[class="woocommerce-orders-table__cell woocommerce-orders-table__cell-order-number"]';
        this.order_detail_transaction_date = '[class="order-date"]';
        this.order_detail_order_status = '[class="order-status"]';

        this.order_detail_product_name = '[class="order-detail-product-name"]';
        this.order_detail_product_price = '[class="woocommerce-Price-amount amount"]';
        this.order_detail_variant_name = '[class="product-variation"]';
        this.order_detail_product_qty = '[class="product-quantity"]';
        this.order_detail_email_order = '[class="woocommerce-customer-details--email"]';

        this.button_action_batalkan_order = '[class="woocommerce-button button cancel order-actions-button"]';
        this.button_action_penukaran_order = '[class="woocommerce-button button order-actions-button"]';
        this.container_order_detail = '[class="woocommerce-table woocommerce-table--order-details shop_table order_details"]';
    }

    async getdatacontainerOrderDetail(SucessOrderData) {
        console.log(`------------------------------------`);
        console.log(`Get Data Container Order Detail`);
        console.log(`------------------------------------`);         
        await this.page.goto('https://stg-luxcrime-staging.kinsta.cloud/my-account/view-order/'+SucessOrderData.order_number+'/', {timeout:60000});
        await this.page.locator(this.container_order_detail).waitFor({ state: 'visible', timeout: 10000 });
        const container = await this.page.locator(this.container_order_detail).textContent();
        // Ekstrak data dari Container Order Detail
        function extractOrderDetailData(containerText) {
        // Extract subtotal
        const subtotalMatch = containerText.match(/Subtotal:\s*Rp([\d.,]+)/);
        var subtotal = subtotalMatch ? subtotalMatch[1].replace(/[.,]/g, '') : '';

        // Extract diskon
        const diskonMatch = containerText.match(/Discount:\s*-Rp([\d.,]+)/);
        var diskon = diskonMatch ? diskonMatch[1].replace(/[.,]/g, '') : '';

        // Extract pengiriman before diskon
        const pengirimanMatch = containerText.match(/Delivery:\s*Rp([\d.,]+)/);
        var pengiriman_before_diskon = pengirimanMatch ? pengirimanMatch[1].replace(/[.,]/g, '') : '';

        // Extract pengiriman after diskon (Gratis!)
        const gratisMatch = containerText.match(/Rp[\d.,]+\s+(Free!)/);
        var pengiriman_setelah_diskon = gratisMatch ? gratisMatch[1] : '';

        // Extract shipping partner
        const partnerMatch = containerText.match(/(via [^\n]+)/);
        var shiping_partner = partnerMatch ? partnerMatch[1] : '';

        // Extract shipping insurance
        const insuranceMatch = containerText.match(/Shipping Insurance:\s*Rp([\d.,]+)/);
        var shipping_insurance = insuranceMatch ? insuranceMatch[1].replace(/[.,]/g, '') : '';

        // Extract total
        const totalMatch = containerText.match(/Total:\s*Rp([\d.,]+)/);
        var Total = totalMatch ? totalMatch[1].replace(/[.,]/g, '') : '';

        // Extract payment method
        const paymentMatch = containerText.match(/Payment method:\s*(.+)/);
        var payment_metode = paymentMatch ? paymentMatch[1].trim() : '';

    return {
        subtotal: subtotal,
        diskon: diskon,
        pengiriman_before_diskon: pengiriman_before_diskon,
        pengiriman_setelah_diskon: pengiriman_setelah_diskon,
        shiping_partner: shiping_partner,
        shipping_insurance: shipping_insurance,
        Total: Total,
        payment_metode: payment_metode
    };
        }
        // Ekstrak dan return data
        const orderDetailData = extractOrderDetailData(container);
        console.log(`Extracted Order Detail Data:`, orderDetailData);
        
        return orderDetailData;
    }

    async userInputUserName(user_data) {
        console.log(`------------------------------------`);
        console.log(`User Input User Name`);
        console.log(`------------------------------------`);

        await this.page.locator(this.username_field).waitFor({ state: 'visible', timeout: 10000 });
        await this.page.locator(this.username_field).fill(user_data.username);
        console.log(`Username inputted`);
    }

    async userInputPassword(user_data) {
        console.log(`------------------------------------`);
        console.log(`User Input Password`);
        console.log(`------------------------------------`);

        // Input password
        await this.page.locator(this.password_field).nth(0).fill(user_data.password);
        console.log(`password_field inputted`);
    }

    async userClickLoginButton() {
        console.log(`------------------------------------`);
        console.log(`User Click Login Button`);
        console.log(`------------------------------------`);
        
        // Wait for login button visibility
        await this.page.locator(this.login_button).waitFor({ state: 'visible', timeout: 10000 });
        console.log('Login button sudah visible');
        
        // Click the login button with navigation wait (increased timeout for CI)
        await Promise.all([
            this.page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 60000 }),
            this.page.locator(this.login_button).click({ timeout: 60000 })
        ]);
        console.log('Login button clicked');
        
        // Wait for post-login indicator element to be visible (deterministic confirmation)
        await this.page.locator('div.woocommerce-MyAccount-content').waitFor({ state: 'visible', timeout: 10000 });
        console.log(`Login button clicked and post-login content confirmed`);
    }

    async buyerGoToMyAccountPage() {   
        console.log(`------------------------------------`);
        console.log(`Buyer Go To My Account Page`);
        console.log(`------------------------------------`);

        await this.page.goto('https://stg-luxcrime-staging.kinsta.cloud/my-account/orders/');
        console.log(`Successfully open My Account page`);
    }

    async userClickLihatOrderanButton(success_order_data) {
        console.log(`------------------------------------`);
        console.log(`User Click Lihat Orderan Button`);
        console.log(`------------------------------------`);

        try {
            // Dapatkan semua order number yang ada
            const orderElements = await this.page.locator(this.order_list_order_number).all();
            const count = await this.page.locator(this.order_list_order_number).count();
            console.log(`Menghitung daftar order: ada ${count} order ditemukan.`);
            let targetOrderIndex = -1;

            // Cari order number yang sesuai
            for (let i = 0; i < orderElements.length; i++) {
                const orderText = await orderElements[i].textContent();
                if (orderText.includes(success_order_data.meta.order_number.toString())) {
                    targetOrderIndex = i;
                    console.log(`Order number target ditemukan pada baris: ${i+1}`);
                    break;
                }
            }

            if (targetOrderIndex === -1) {
                throw new Error(`Order number ${success_order_data.meta.order_number} tidak ditemukan!`);
            }
            
            // Ambil elemen nomor pesanan yang ditemukan berdasarkan index-nya
            const foundOrderElement = this.page.locator(this.order_list_order_number).nth(targetOrderIndex);
            const foundOrderText = await foundOrderElement.textContent();

            // Lakukan validasi untuk membandingkan nilainya
            await expect(foundOrderElement).toHaveText(new RegExp(success_order_data.meta.order_number.toString()));

            console.log(`Order number target: ${foundOrderText.trim().replace('#', '')}`);
            console.log(`Order number transaksi: ${success_order_data.meta.order_number}`);
            console.log(`Valid: Order number target dan order number transaksi cocok!`);
            
            // Click tombol Lihat Orderan yang sesuai dengan order number yang ditemukan
            const lihatOrderanButtons = await this.page.locator(this.lihat_orderan_button).all();
            await lihatOrderanButtons[targetOrderIndex].click();
            
            console.log(`Button lihat order untuk order #${success_order_data.meta.order_number} berhasil diklik`);

        } catch (error) {
            console.error('Gagal mengklik Lihat Orderan:', error);
            throw error;
        }
    }

    async userClickBatalkanOrderButton() {
        console.log(`------------------------------------`);
        console.log(`User Click Batalkan Order Button`);
        console.log(`------------------------------------`);        
        await this.page.locator(this.batalkan_order_button).click();
        console.log(`Batalkan Order clicked`);
    }

    async userClickKonfirmasiBatalkanOrderButton() {
        console.log(`------------------------------------`);
        console.log(`User Click Konfirmasi Batalkan Order Button`);
        console.log(`------------------------------------`);

        try {
            // Tunggu dialog muncul
            await this.page.waitForLoadState('networkidle');
            
            // Tunggu tombol konfirmasi muncul dan bisa diklik
            await this.page.locator(this.konfirmasi_batalkan_order_button).waitFor({
                state: 'visible',
                timeout: 30000
            });

            // Klik tombol
            await this.page.locator(this.konfirmasi_batalkan_order_button).click({
                timeout: 30000
            });

            // Memvalidasi jika konfirmasi batalkan order button berhasil diklik, snackbar akan muncul
            const cancellationSnackbar = this.page.locator(this.snackbar);
            expect(cancellationSnackbar).toHaveText('Your order has been cancelled. Our Admin will contact you to continue the refund process.');
            console.log(`Snackbar muncul: ${await cancellationSnackbar.textContent()}`);
            console.log(`Konfirmasi Batalkan Order berhasil diklik`);

        } catch (error) {
            console.error('Gagal mengklik tombol konfirmasi:', error);
            throw error;
        }
    }

    async userValidateCanceledOrder(success_order_data, checkout_item_data) {
        console.log(`------------------------------------`);
        console.log(`User Validate Canceled Order`);
        console.log(`------------------------------------`);

        // Normalize date "December 13, 2025" → ISO string
        const normalizeDateToISO = (dateText) => {
            const date = new Date(dateText);
            if (isNaN(date)) {
                throw new Error(`Invalid date format from UI: ${dateText}`);
            }
            return date.toISOString();
        };

        try {
            // Validasi Order Number
            const orderNumber = await this.page.locator(this.order_detail_order_number).textContent();
            expect(orderNumber).toContain(success_order_data.meta.order_number.toString());
            console.log(`✓ Order Number: ${orderNumber.trim()}`);

            // Validasi Transaction Date
            const transactionDate = await this.page.locator(this.order_detail_transaction_date).textContent();
            expect(normalizeDateToISO(transactionDate)).toContain(success_order_data.meta.order_date);
            console.log(`✓ Transaction Date: ${transactionDate.trim()}`);

            // Validasi Email Order
            const emailOrder = await this.page.locator(this.order_detail_email_order).textContent();
            expect(emailOrder).toContain(success_order_data.customer.email);
            console.log(`✓ Email Order: ${emailOrder.trim()}`);

            // Validasi Order Status
            const orderStatus = await this.page.locator(this.order_detail_order_status).textContent();
            expect(orderStatus.trim()).toBe('Cancelled');
            success_order_data.meta.order_status = 'cancelled'; // update status order di test data
            console.log(`✓ Order Status: ${orderStatus.trim()}`);

            // Validasi Total Order
            const totalOrder_text = await this.page.locator(this.total_order_price).textContent();
            const totalOrder = totalOrder_text.replace('Rp', '').replace(/\./g, '').trim();
            expect(parseInt(totalOrder)).toBe(parseInt(success_order_data.totals.total));
            console.log(`✓ Total Order: Rp${totalOrder}`);

            // ========== DYNAMIC PRODUCT VALIDATION LOOP ==========
            console.log(`\n--- Validating Products in Canceled Order ---\n`);

            if (!checkout_item_data.total_products || checkout_item_data.total_products === 0) {
                throw new Error('No products found in checkout_item_data. Ensure userValidateAllProductsInCheckout is called before this method.');
            }

            const productNames = await this.page.locator(this.order_detail_product_name).all();
            const productQties = await this.page.locator(this.order_detail_product_qty).all();

            console.log(`Found ${productNames.length} product rows in order detail\n`);

            // Validate that order detail product count matches checkout product count
            expect(productNames.length).toBe(checkout_item_data.total_products);
            console.log(`✓ Product count matches checkout data (${checkout_item_data.total_products} products)\n`);

            // Iterate through all products using dynamic suffix pattern
            for (let i = 1; i <= checkout_item_data.total_products; i++) {
                const suffix = `_${i}`;
                const productIndex = i - 1; // Array index is 0-based

                console.log(`--- Product ${i} ---`);

                // Get expected data from checkout_item_data
                const expectedName = checkout_item_data[`product${suffix}_name`];
                const expectedQty = checkout_item_data[`product${suffix}_qty`];
                const expectedType = checkout_item_data[`product${suffix}_type`];

                // Get actual data from order detail page
                const actualProductName = await productNames[productIndex].textContent();
                const actualProductQty_text = await productQties[productIndex].textContent();
                const actualProductQty = parseInt(actualProductQty_text.replace(/\D/g, ''));

                // Validate product name
                expect(expectedName).toContain(actualProductName);
                console.log(`Name    : ${actualProductName.trim()}`);
                console.log(`Expected: ${expectedName}`);
                console.log(`✓ Name matches`);

                // Validate product quantity
                expect(actualProductQty).toBe(expectedQty);
                console.log(`Quantity: ${actualProductQty}`);
                console.log(`Expected: ${expectedQty}`);
                console.log(`✓ Quantity matches`);

                // Log product type for reference
                console.log(`Type    : ${expectedType}\n`);
            }

            // ========== ORDER SUMMARY ==========
            console.log(`--- Canceled Order Summary ---\n`);
            console.log(`Order Number      : ${orderNumber.trim()}`);
            console.log(`Transaction Date  : ${transactionDate.trim()}`);
            console.log(`Email Order       : ${emailOrder.trim()}`);
            console.log(`Total Order       : Rp${totalOrder}`);
            console.log(`Order Status      : ${orderStatus.trim()}`);
            console.log(`\nTotal Products    : ${checkout_item_data.total_products}`);

            for (let i = 1; i <= checkout_item_data.total_products; i++) {
                const suffix = `_${i}`;
                const productName = checkout_item_data[`product${suffix}_name`];
                const productQty = checkout_item_data[`product${suffix}_qty`];
                const productType = checkout_item_data[`product${suffix}_type`];
                console.log(`  [${i}] ${productName} (Qty: ${productQty}) - Type: ${productType}`);
            }

            console.log(`\n--- All products in canceled order validated successfully ---`);

        } catch (error) {
            console.error('Error validating canceled order:', error);
            throw error;
        }
    }

    async userClickFirstProductInOrderDetail() {
        console.log(`------------------------------------`);
        console.log(`Navigate to First Product PDP from Order Detail`);
        console.log(`------------------------------------`);

        try {
            // Click produk pertama
            await this.page.locator(this.order_detail_product_name).nth(0).click();
            await this.page.waitForLoadState('networkidle');
            console.log('Berhasil navigasi ke PDP produk pertama');
        } catch (error) {
            console.error('Gagal navigasi ke PDP produk pertama:', error);
            throw error;
        }
    }
}

module.exports = {LuxcrimeMyAccountPage};