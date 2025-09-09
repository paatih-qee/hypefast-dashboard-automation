const { expect } = require("@playwright/test");

class CessaOrderReceivedPage{

    constructor(page){
        this.page = page;
        
        this.success_notification_snacbar = '[class="woocommerce-notice woocommerce-notice--success woocommerce-thankyou-order-received"]'
        this.order_number = '[class="woocommerce-order-overview__order order"]'
        this.transaction_date = '[class="woocommerce-order-overview__date date"]'
        this.order_total = '[class="woocommerce-order-overview__total total"]'
        this.email_order = '[class="woocommerce-order-overview__email email"]'
        this.payment_method = '[class="woocommerce-order-overview__payment-method method"]'
        this.product_name = '[class="order-detail-product-name"]'
        this.variant_name = '[class="product-variation"]'
        this.product_quantity = '[class="product-quantity"]'
        this.product_price = '[class="woocommerce-table__product-total product-total"]'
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
    await this.page.waitForTimeout(25000);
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
    expect(successMessage).toContain('Terima kasih telah berbelanja dengan kami. Akun Anda telah ditagih dan transaksi Anda berhasil. Kami akan segera memproses pesanan Anda.');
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
        const transaction_date = transaction_date_text.replace('Tanggal:', '').trim();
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
        const payment_method = payment_method_text.replace('Metode pembayaran:', '').trim();
        console.log(`Payment Method: ${payment_method}`);
        SucessOrderData.payment_method = payment_method;
    }
}

module.exports = {CessaOrderReceivedPage};