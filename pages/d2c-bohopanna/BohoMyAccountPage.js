const { expect } = require("@playwright/test");

class BohoMyAccountPage{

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
        this.order_list_order_number = '[class="woocommerce-orders-table__cell woocommerce-orders-table__cell-order-number"]'; // Sesuaikan selector ini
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
        await this.page.goto('https://stagingbohopanna.kinsta.cloud/my-account/view-order/'+SucessOrderData.order_number+'/', {timeout:60000});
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
    async userClickPesananSaya() {
        console.log(`------------------------------------`);
        console.log(`User Click Pesanan Saya`);
        console.log(`------------------------------------`);        
        await this.page.locator(this.pesanan_saya).click();
        console.log(`Pesanan Saya clicked`);
    }

    async buyerGoToMyAccountPage() {   
        console.log(`------------------------------------`);
        console.log(`Buyer Go To My Account Page`);
        console.log(`------------------------------------`);

        await this.page.goto('https://stagingbohopanna.kinsta.cloud/my-account/orders/');
        console.log(`Successfully open My Account page`);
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

    async userClickLihatOrderanButton(SucessOrderData) {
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
                if (orderText.includes(SucessOrderData.order_number.toString())) {
                    targetOrderIndex = i;
                    console.log(`Order number target ditemukan pada baris: ${i+1}`);
                    break;
                }
            }

            if (targetOrderIndex === -1) {
                throw new Error(`Order number ${SucessOrderData.order_number} tidak ditemukan!`);
            }
            
            // Ambil elemen nomor pesanan yang ditemukan berdasarkan index-nya
            const foundOrderElement = this.page.locator(this.order_list_order_number).nth(targetOrderIndex);
            const foundOrderText = await foundOrderElement.textContent();

            // Lakukan validasi untuk membandingkan nilainya
            await expect(foundOrderElement).toHaveText(new RegExp(SucessOrderData.order_number.toString()));

            console.log(`Order number target: ${foundOrderText.trim().replace('#', '')}`);
            console.log(`Order number transaksi: ${SucessOrderData.order_number}`);
            console.log(`Valid: Order number target dan order number transaksi cocok!`);
            
            // Click tombol Lihat Orderan yang sesuai dengan order number yang ditemukan
            const lihatOrderanButtons = await this.page.locator(this.lihat_orderan_button).all();
            await lihatOrderanButtons[targetOrderIndex].click();
            
            console.log(`Button lihat order untuk order #${SucessOrderData.order_number} berhasil diklik`);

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
            expect(cancellationSnackbar).toHaveText('Pesanan Anda telah dibatalkan. Admin Kami akan menghubungi Anda untuk melanjutkan proses pengembalian dana.');
            console.log(`Snackbar muncul: ${await cancellationSnackbar.textContent()}`);
            console.log(`Konfirmasi Batalkan Order berhasil diklik`);

        } catch (error) {
            console.error('Gagal mengklik tombol konfirmasi:', error);
            throw error;
        }
    }

    async userValidateCanceledOrder(SucessOrderData, checkout_data) {
        console.log(`------------------------------------`);
        console.log(`User Validate Canceled Order`);
        console.log(`------------------------------------`);

        try {
            // Validasi Order Number
            const orderNumber = await this.page.locator(this.order_detail_order_number).textContent();
            expect(orderNumber).toContain(SucessOrderData.order_number.toString());

            // Validasi Transaction Date
            const transactionDate = await this.page.locator(this.order_detail_transaction_date).textContent();
            expect(transactionDate).toContain(SucessOrderData.transaction_date);

            // Validasi Total Order
            const totalOrder_text = await this.page.locator(this.total_order_price).nth(6).textContent();
            const totalOrder = totalOrder_text.replace('Rp', '').replace(/\./g, '').trim();
            expect(totalOrder).toContain(SucessOrderData.order_total);

            // Validasi Email Order
            const emailOrder = await this.page.locator(this.order_detail_email_order).textContent();
            expect(emailOrder).toContain(SucessOrderData.email_order);

            // Validasi Order Status
            const orderStatus = await this.page.locator(this.order_detail_order_status).textContent();
            expect(orderStatus.trim()).toBe('Dibatalkan');

            // Validasi Produk Pertama
            const productName = await this.page.locator(this.order_detail_product_name).nth(0).textContent();
            const variantName = await this.page.locator(this.order_detail_variant_name).nth(0).textContent();
            const variantName_clean = variantName.replace("Variasi: ", '').trim();
            const fullProductName = productName + ' - ' + variantName_clean;
            expect(fullProductName).toContain(checkout_data.product_name);

            // Validasi Quantity Produk Pertama
            const productQty_text = await this.page.locator(this.order_detail_product_qty).nth(0).textContent();
            const productQty = productQty_text.replace('×', '').trim();
            expect(productQty).toContain(checkout_data.qtt_first_product.toString());

            // Validasi Free Product
            const freeProductName = await this.page.locator(this.order_detail_product_name).nth(1).textContent();
            expect(freeProductName).toContain(checkout_data.product_Free_name);

            // Validasi Quantity Free Product
            const freeProductQty_text = await this.page.locator(this.order_detail_product_qty).nth(1).textContent();
            const freeProductQty = freeProductQty_text.replace('×', '').trim();
            expect(freeProductQty).toContain(checkout_data.qtt_free_product.toString());

            console.log("Data Pesanan Pembanding");
            console.log("");
            console.log(`Order Number     : ${SucessOrderData.order_number}`);
            console.log(`Transaction Date : ${SucessOrderData.transaction_date}`);
            console.log(`Email Order      : ${SucessOrderData.email_order}`);
            console.log(`First Product    : ${checkout_data.product_name}`);
            console.log(`First Product Qty: ${checkout_data.qtt_first_product}`);
            console.log(`Free Product     : ${checkout_data.product_Free_name}`);
            console.log(`Free Product Qty : ${checkout_data.qtt_free_product}`);
            console.log(`Total Order      : ${SucessOrderData.order_total}`);
            console.log("");

            console.log("Data Pesanan yang dibatalkan");
            console.log("");
            console.log(`Order Number     : ${orderNumber}`);
            console.log(`Transaction Date : ${transactionDate}`);
            console.log(`Email Order      : ${emailOrder}`);
            console.log(`First Product    : ${fullProductName}`);
            console.log(`First Product Qty: ${productQty}`);
            console.log(`Free Product     : ${freeProductName}`);
            console.log(`Free Product Qty : ${freeProductQty}`);
            console.log(`Total Order      : ${totalOrder}`);
            console.log("");

            console.log(`Order Status     : ${orderStatus}`);
            console.log("");

            console.log('-------------------------------- Pesanan yang dibatalkan sesuai --------------------------------');
        } catch (error) {
            console.error('-------------------------------- Pesanan yang dibatalkan tidak sesuai --------------------------------', error);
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

module.exports = {BohoMyAccountPage};