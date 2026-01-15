const { expect } = require("@playwright/test");

class LuxcrimeOrderReceivedPage {

    constructor(page){
        this.page = page;
        
        this.success_notification_snacbar = '[class="woocommerce-notice woocommerce-notice--success woocommerce-thankyou-order-received"]'
        this.order_number = '[class="woocommerce-order-overview__order order"]'
        this.transaction_date = '[class="woocommerce-order-overview__date date"]'
        this.order_total = '[class="woocommerce-order-overview__total total"]'
        this.email_order = '[class="woocommerce-customer-details--email"]'
        this.payment_method = '[class="woocommerce-order-overview__payment-method method"]'
        this.product_name = '[class="order-detail-product-name"]'
        this.variant_name = '[class="product-variation"]'
        this.product_quantity = '[class="product-quantity"]'
        this.product_price = '[class="woocommerce-table__product-total product-total"]'
        this.customer_name_address = 'section.woocommerce-customer-details address'
        this.customer_street_address = 'section.woocommerce-customer-details address'
        this.customer_phone = '[class="woocommerce-customer-details--phone-new"]'
        this.shipped_via_courier = '[class="shipped_via"]'
        this.subtotal_order_price = 'table.woocommerce-table.woocommerce-table--order-details.shop_table.order_details'
        this.row_detail_order_container = 'table.woocommerce-table.woocommerce-table--order-details.shop_table.order_details tfoot tr'
        this.order_status_mark = '[class="order-status"]'
        this.price_element = 'td span.woocommerce-Price-amount.amount'
    }

    async userValidateFirstProductInOrderReceivedPage(checkout_data) {
        console.log(`------------------------------------`);
        console.log(`User Validate First Product In Order Received Page`);
        console.log(`------------------------------------`);      

        // Validasi data produk pertama dengan data yang diharapkan
        await this.page.locator(this.product_name).nth(0).waitFor({ state: 'visible', timeout: 10000 });    
        const first_product_name = await this.page.locator(this.product_name).nth(0).textContent();
        console.log(`First Product Name in Order Received Page: ${first_product_name}`);
        expect(checkout_data.product_name).toContain(first_product_name);


        const first_product_quantity_text = await this.page.locator(this.product_quantity).nth(0).textContent();
        const first_product_quantity = first_product_quantity_text.replace('×', '').trim();
        console.log(`First Product Quantity in Order Received Page: ${first_product_quantity}`);
        expect(parseInt(first_product_quantity)).toBe(checkout_data.qtt_first_product);

        const first_product_price_text = await this.page.locator(this.product_price).nth(0).textContent();
        const first_product_price = first_product_price_text.replace('Rp', '').replace(/\./g, '').trim();
        console.log(`First Product Price in Order Received Page: ${first_product_price}`);
        expect(parseInt(first_product_price)).toBe(checkout_data.total_first_product_price);
    }

    async userSeeSucessOrderPage() {
    console.log(`------------------------------------`);
    console.log(`User See Sucess Order Page`);
    console.log(`------------------------------------`);
    //await this.page.waitForTimeout(25000);
    await this.page.waitForLoadState('networkidle', { timeout: 45000 });
    await this.page.waitForURL('**/checkout/order-received/**', { timeout: 60000 });

    await this.page.waitForTimeout(5000);
        // Tunggu halaman selesai loading
        try {
            await this.page.waitForLoadState('networkidle', { timeout: 45000 });
            console.log('Network idle reached');
        } catch (error) {
            console.log('Network idle timeout, continuing anyway...');
            await this.page.waitForLoadState('load');
        }

    await this.page.locator(this.success_notification_snacbar).waitFor({ state: 'visible', timeout: 30000 });
    console.log('Success notification snackbar sudah muncul');
    
    // Ambil text dari notification untuk validasi
    const successMessage = await this.page.locator(this.success_notification_snacbar).textContent();
    console.log(`Success message: ${successMessage}`);
    expect(successMessage).toContain('Thank you for shopping at Luxcrime. We will immediately process your order.');
    }

    async getDataOrderReceivedPage(SucessOrderData) {
        console.log(`------------------------------------`);
        console.log(`Get Data Order Received Page`);
        console.log(`------------------------------------`);         
        await this.page.locator(this.order_number).waitFor({ state: 'visible', timeout: 10000 });

        const order_number_text = await this.page.locator(this.order_number).textContent();
        const order_number = order_number_text.replace('Order:', '').trim();
        var order_number_int = parseInt(order_number.replace(/\D/g, ""));
        console.log(`Order Number: ${order_number_int}`);
        SucessOrderData.order_number = order_number_int;

        const transaction_date_text = await this.page.locator(this.transaction_date).textContent();
        const transaction_date = transaction_date_text.replace('Date:', '').trim();
        console.log(`Transaction Date: ${transaction_date}`);
        SucessOrderData.transaction_date = transaction_date;

        const order_total_text = await this.page.locator(this.order_total).textContent();
        const order_total = order_total_text.replace('Total:', '').replace('Rp', '').replace(/\./g, '').trim();
        console.log(`Order Total: ${order_total}`);
        SucessOrderData.order_total = order_total;

        const email_order_text = await this.page.locator(this.email_order).textContent();
        const email_order = email_order_text.replace('Email:', '').trim();
        console.log(`Email Order: ${email_order}`);
        SucessOrderData.email_order = email_order;

        const payment_method_text = await this.page.locator(this.payment_method).textContent();
        const payment_method = payment_method_text.replace('Payment method:', '').trim();
        console.log(`Payment Method: ${payment_method}`);
        SucessOrderData.payment_method = payment_method;
    }

    async getAllSuccessfulOrderDetails(success_order_data) {
        console.log(`------------------------------------`);
        console.log(`Get All Successful Order Details`);
        console.log(`------------------------------------`);

         // Normalize currency "Rp 158.500" → 158500 (number)
        const normalizeCurrencyToNumber = (text) => {
            if (!text) return 0;
            return Number(
                text
                    .replace('Rp', '')
                    .replace(/\./g, '')
                    .replace(/,/g, '')
                    .trim()
            );
        };

        // Normalize date "December 13, 2025" → ISO string
        const normalizeDateToISO = (dateText) => {
            const date = new Date(dateText);
            if (isNaN(date)) {
                throw new Error(`Invalid date format from UI: ${dateText}`);
            }
            return date.toISOString();
        };

        // Normalize generic text
        function normalizeText(text) {
            return text
                .replace(/\s+/g, ' ')
                .replace(/\s-\s/g, ' - ')
                .trim()
                .toLowerCase();
        }

        // Normalize Address
        const normalizeAddress = (text) =>
        text
            .toLowerCase()
            .replace(/[,]/g, '')        // buang koma
            .replace(/\s+/g, ' ')        // rapihin spasi
            .trim();


        // ========== 1. Extract Order Metadata ==========
        console.log(`\n--- Extracting Order Metadata ---`);
        await this.page.locator(this.order_number).waitFor({ state: 'visible', timeout: 10000 });
        
        const order_number_raw = await this.page.locator(this.order_number).locator('strong').textContent();
        const order_number = normalizeText(order_number_raw);

        const order_date_raw = await this.page.locator(this.transaction_date).locator('strong').textContent();
        const order_date = normalizeDateToISO(order_date_raw);

        console.log('Order Metadata extracted successfully.');


        // ========== 2. Extract Order Items ==========
        console.log(`\n--- Extracting Order Items ---`);
        const item_count = await this.page.locator(this.product_name).count();
        console.log(`Total Items: ${item_count}`);
        
        const order_items = {};
        for (let i = 0; i < item_count; i++) {
            const item_name = await this.page.locator(this.product_name).nth(i).textContent();
            const qty_text = await this.page.locator(this.product_quantity).nth(i).textContent();
            const qty = parseInt(qty_text.replace('×', '').trim());
            
            const item_index = i + 1;
            order_items[`item_name_${item_index}`] = normalizeText(item_name);
            order_items[`qty_item_${item_index}`] = qty;
        }

        console.log('Order Items extracted successfully.');


        // ========== 3. Extract Delivery Data ==========
        console.log(`\n--- Extracting Delivery Data ---`);
        
        const street_address = await this.page.locator(this.customer_street_address).locator('div').nth(1).textContent();
        const city_address = await this.page.locator(this.customer_street_address).locator('div').nth(2).textContent();
        const combined_address = `${street_address} - ${city_address}`;
        const address = normalizeAddress(combined_address);

        const courier_raw = await this.page.locator(this.shipped_via_courier).textContent();
        const courier_cleaned = courier_raw.replace(/via/i, '').trim();
        const courier = normalizeAddress(courier_cleaned);

        console.log('Delivery Data extracted successfully.');


        // ========== 4. Extract Customer Data ==========
        console.log(`\n--- Extracting Customer Data ---`);
        
        const customer_name_raw = await this.page.locator(this.customer_name_address).locator('div').nth(0).textContent();
        const customer_name = normalizeText(customer_name_raw);

        const customer_phone_raw = await this.page.locator(this.customer_phone).textContent();
        const customer_phone = normalizeText(customer_phone_raw);

        const customer_email_raw = await this.page.locator(this.email_order).textContent();
        const customer_email = normalizeText(customer_email_raw);

        console.log('Customer Data extracted successfully.');
        

        // ========== 5. Extract Totals ==========
        console.log(`\n--- Extracting Totals ---`);
        
        const subtotal_text = await this.page.locator(this.row_detail_order_container).nth(1).locator(this.price_element).textContent();
        const subtotal = normalizeCurrencyToNumber(subtotal_text);

        const total_text = await this.page.locator(this.order_total).locator('strong').textContent();
        const total = normalizeCurrencyToNumber(total_text);

        console.log('Totals extracted successfully.');


        // ========== 6. Navigate and Extract Order Status ==========
        console.log(`\n--- Extracting Order Status ---`);
        const order_detail_url = `https://stg-luxcrime-staging.kinsta.cloud/my-account/view-order/${order_number}`;
        console.log(`Navigating to: ${order_detail_url}`);
        await this.page.goto(order_detail_url, { waitUntil: 'domcontentloaded', timeout: 15000 });
        await this.page.waitForTimeout(3000);
        console.log('Navigation success.');
        
        await this.page.locator(this.order_status_mark).waitFor({ state: 'visible', timeout: 10000 });
        const order_status_raw = await this.page.locator(this.order_status_mark).textContent();
        const order_status = normalizeText(order_status_raw);

        console.log('Order Status extracted successfully.');

        // ========== 7. Store Final Data ==========
        success_order_data.meta = {
            order_number: order_number,
            order_date: order_date,
            order_status: order_status
        };

        success_order_data.order_item = order_items;

        success_order_data.delivery = {
            address: address,
            courier: courier
        };

        success_order_data.customer = {
            name: customer_name,
            phone: customer_phone,
            email: customer_email
        };

        success_order_data.totals = {
            subtotal: subtotal,
            total: total
        };

        // print final success_order_data object
        console.log(`\n--- Final Extracted Order Data ---`);
        console.log(JSON.stringify(success_order_data, null, 2));

        console.log(`\n--- All Order Details Extracted Successfully ---`);
    }

}

module.exports = {LuxcrimeOrderReceivedPage}