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
        this.total_order_price = '[class="woocommerce-Price-amount amount"]';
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
        const diskonMatch = containerText.match(/Diskon:\s*-Rp([\d.,]+)/);
        var diskon = diskonMatch ? diskonMatch[1].replace(/[.,]/g, '') : '';

        // Extract pengiriman before diskon
        const pengirimanMatch = containerText.match(/Pengiriman:\s*Rp([\d.,]+)/);
        var pengiriman_before_diskon = pengirimanMatch ? pengirimanMatch[1].replace(/[.,]/g, '') : '';

        // Extract pengiriman after diskon (Gratis!)
        const gratisMatch = containerText.match(/Rp[\d.,]+\s+(Gratis!)/);
        var pengiriman_setelah_diskon = gratisMatch ? gratisMatch[1] : '';

        // Extract shipping partner
        const partnerMatch = containerText.match(/(via [^\n]+)/);
        var shiping_partner = partnerMatch ? partnerMatch[1] : '';

        // Extract shipping insurance
        const insuranceMatch = containerText.match(/Asuransi Pengiriman:\s*Rp([\d.,]+)/);
        var shipping_insurance = insuranceMatch ? insuranceMatch[1].replace(/[.,]/g, '') : '';

        // Extract total
        const totalMatch = containerText.match(/Total:\s*Rp([\d.,]+)/);
        var Total = totalMatch ? totalMatch[1].replace(/[.,]/g, '') : '';

        // Extract payment method
        const paymentMatch = containerText.match(/Metode pembayaran:\s*(.+)/);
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
          // Menunggu hingga elemen login_button bisa diklik
        await this.page.locator(this.login_button).waitFor({ state: 'visible', timeout: 10000 });
        console.log('Login button sudah visible');
        
        // Pastikan button enabled dan bisa diklik
        await this.page.locator(this.login_button).waitFor({ state: 'attached', timeout: 5000 });
    
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.login_button).click();
        await this.page.waitForTimeout(2000);
        await this.page.waitForLoadState('networkidle');
        console.log(`Login button clicked`);
    }
}

module.exports = {LuxcrimeMyAccountPage};