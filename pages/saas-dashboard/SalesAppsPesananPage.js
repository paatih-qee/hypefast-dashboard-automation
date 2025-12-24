const { expect } = require("@playwright/test");

class salesAppsPesananPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];

        //Order List Page
        this.order_list_card = 'xpath=/html/body/main/div/div/div/div/div[2]/div[1]'
        this.order_id_in_list = '[data-testid="sales-app__order-card___text__order-id"]';
        this.order_status_in_list = 'xpath=/html/body/main/div/div/div/div/div[2]/div[1]/div[2]/span';
        this.approve_button = '[data-testid="sales-app__order-card__button__approve"]';
        this.reject_button = '[data-testid="sales-app__order-card__button__reject"]';
        this.lihat_detail_button = '[data-testid="sales-app__order-card__button__view-detail"]';
        this.search_field = '[data-testid="sales-app__order-list__search"]';
        this.pending_tab = '[data-testid="sales-app__order-tabs__pending"]';
        this.disetujui_tab = '[data-testid="sales-app__order-tabs__approved"]';
        this.ditolak_tab = '[data-testid="sales-app__order-tabs__rejected"]';
        this.level2_tab = '[data-testid="sales-order-tabs__child__pending_level_2"]';
        this.level3_tab = '[data-testid="sales-order-tabs__child__pending_level_3"]';
        this.customer_name_in_list = '[data-testid="sales-app__order-card___text__customer-name"]';
        this.total_harga_in_list = '[data-testid="order-info__text__value-total-price"]';
        this.total_diskon_in_list = '[data-testid="order-info__text__value-total-discount"]';
        this.total_product_in_list = '[data-testid="order-info__text__value-total-product"]';
        this.total_item_in_list = '[data-testid="order-info__text__value-total-item"]';
        this.metode_pembayaran_in_list = '[data-testid="order-info__text__value-payment-method"]';
        this.catatan_in_list = '[data-testid="order-info__text__value-note"]';
        this.reject_reason_field = '[data-testid="sales-app__approval-modal__input__reason"]';
        this.reject_submit_button = '[data-testid="sales-app__approval-modal__button__reject"]';
        this.reject_confirm_modal = '[data-testid="sales-app__approval-modal"]';
        this.reject_confirm_button = '[data-testid="sales-app__order-reject-modal__button__confirm"]';
        this.approve_confirm_modal = '[data-testid="sales-app__approval-modal"]';
        this.approve_confirm_button = '[data-testid="sales-app__approval-modal__button__confirm"]';
        this.cancel_order_button = '[data-testid="sales-app__order-card__button__cancel"]';
        this.cancel_button_on_confirm_modal = '[data-testid="sales-app__approval-modal__button__cancel"]';
        
        //Order Detail Page
        this.order_detail_modal = '[data-testid="sales-order-detail-modal"]';
        this.order_id_in_detail = '[data-testid="sales-order-detail-modal__order-number__value"]';
        this.order_status_in_detail = '[data-testid="sales-order-detail-modal__approval-status"]';
        this.salesperson_name_in_detail = '[data-testid="sales-order-detail-modal__salesperson-info"]';
        this.customer_name_in_detail = '[data-testid="sales-order-detail-modal__customer-name"]';
        this.no_telp_in_detail = '[data-testid="sales-order-detail-modal__customer-phone__value"]';
        this.address_in_detail = '[data-testid="sales-order-detail-modal__customer-address__value"]';
        this.metode_pembayaran_in_detail = '[data-testid="sales-order-detail-modal__payment-method__value"]';
        this.subtotal_harga_in_detail = '[data-testid="sales-order-detail-modal__subtotal__value"]';
        this.total_diskon_promotion_in_list = '[data-testid="order__detail__total-discount--promotion"]';
        this.total_diskon_voucher_in_list = '[data-testid="order__detail__total-discount--voucher"]';
        this.catatan_in_detail = '[data-testid="sales-order-detail-modal__note-0"]';
        this.voucher_code_in_list = '[data-testid="order__detail__voucher-code"]';
        this.total_pembayaran_in_detail = '[data-testid="sales-order-detail-modal__total-payment__value"]';
        this.product_detail_info = '[data-testid="sales-order-detail-modal__products__product-0"]';
        this.product_detail_info_2 = '[data-testid="sales-order-detail-modal__products__product-1"]';
        this.product_name_in_detail = '[data-testid="sales-order-detail-modal__products__0-0__product-name"]';
        this.product_name_in_detail_2 = '[data-testid="sales-order-detail-modal__products__1-0__product-name"]';
        this.product_qty_in_detail = '[data-testid="sales-order-detail-modal__products__0-0__original-price__label"]';
        this.product_qty_in_detail_2 = '[data-testid="sales-order-detail-modal__products__1-0__original-price__label"]';
        this.original_price_product_1 = '[data-testid="sales-order-detail-modal__products__0-0__original-price__value"]';
        this.original_price_product_2 = '[data-testid="sales-order-detail-modal__products__1-0__original-price__value"]';
        this.harga_diubah_sales = '[data-testid="sales-order-detail-modal__products__0-0__discounted-price__value"]';
        this.harga_diubah_sales_2 = '[data-testid="sales-order-detail-modal__products__1-0__discounted-price__value"]';
        this.discount_perproduct = '[data-testid="sales-order-detail-modal__products__promo-0-0-0__value"]';
        this.discount_perproduct_2 = '[data-testid="sales-order-detail-modal__products__promo-1-0-0__value"]';
        this.promo_product_1_in_detail = '[data-testid="sales-order-detail-modal__products__0-0__promo__value"]';
        this.promo_product_2_in_detail = '[data-testid="sales-order-detail-modal__products__1-0__promo__value"]';
        this.total_payment_perproduct = '[data-testid="sales-order-detail-modal__products__0-0__total__value"]';
        this.total_payment_perproduct_2 = '[data-testid="sales-order-detail-modal__products__1-0__total__value"]';
        this.ongkos_kirim_in_detail = '[data-testid="sales-order-detail-modal__delivery-fee__value"]';
        this.voucher_transaction_in_detail = '[data-testid="sales-order-detail-modal__promo-0__value"]';
        this.voucher_transaction_code_in_detail = '[data-testid="sales-order-detail-modal__promo-0__label"]';
        this.voucher_product_1_in_detail = '[data-testid="sales-order-detail-modal__products__0-0__voucher__value"]';
        this.voucher_product_2_in_detail = '[data-testid="sales-order-detail-modal__products__1-0__voucher__value"]';
        this.kembali_button_in_detail = '[data-testid="sales-order-detail-modal__button__back"]';
        this.courier_in_detail = '[data-testid="sales-order-detail-modal__delivery-provider__value"]';
        this.voucher_product_1_code_in_detail = '[data-testid="sales-order-detail-modal__products__0-0__voucher__label"]';
        this.voucher_product_2_code_in_detail = '[data-testid="sales-order-detail-modal__products__1-0__voucher__label"]';
    }   

    async validateOrderNoNeedApprovalInList(OrderData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP validateOrderNoNeedApprovalInList-----");
        console.log("=========================================");

        await this.page.waitForSelector(this.order_list_card, { state: 'visible' });
        const order_id = await this.page.textContent(this.order_id_in_list + '>> nth=0');
        console.log("Order ID in list: " + order_id);
        expect(order_id).toEqual(OrderData.Order_id);
        const order_status = await this.page.textContent(this.order_status_in_list + '>> nth=0');
        console.log("Order Status in list: " + order_status);
        expect(order_status).toEqual('Disetujui');

        await expect(this.page.locator(this.approve_button + '>> nth=0')).not.toBeVisible();
        await expect(this.page.locator(this.reject_button + '>> nth=0')).not.toBeVisible();
        console.log("Order tidak perlu persetujuan, approve & reject button tidak ditampilkan");
    }

    async validateOrderNoNeedApprovalInDetail(OrderData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP validateOrderNoNeedApprovalInDetail-----");
        console.log("=========================================");

        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });
        const order_id = await this.page.textContent(this.order_id_in_detail + '>> nth=0');
        console.log("Order ID in detail: " + order_id);
        expect(order_id).toEqual(OrderData.Order_id);
        
        expect(this.page.locator(this.order_status_in_detail + '>> nth=0')).not.toBeVisible();
        expect(this.page.locator(this.approve_button + '>> nth=0')).not.toBeVisible();
        expect(this.page.locator(this.reject_button + '>> nth=0')).not.toBeVisible();
        console.log("Order tidak perlu persetujuan, approve & reject button tidak ditampilkan");
    }

    async userClickLihatDetailButton() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userClickLihatDetailButton-----");
        console.log("=========================================");

        await this.page.click(this.lihat_detail_button, { timeout: 10000 });
        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });
    }

    async userSearchOrderByOrderID(OrderData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userSearchOrderByOrderID-----");
        console.log("=========================================");

        await this.page.fill(this.search_field, OrderData.Order_id);
        await this.page.waitForTimeout(3000);
        await this.page.waitForSelector(this.order_list_card, { state: 'visible' });
        await expect(this.page.locator(this.order_id_in_list)).toContainText(OrderData.Order_id);
    }

    async userSearchOrderByCustomerName(CustomerData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userSearchOrderByCustomerName-----");
        console.log("=========================================");

        await this.page.fill(this.search_field, CustomerData.name);
        await this.page.waitForSelector(this.order_list_card, { state: 'visible' });
        await expect(this.page.locator(this.customer_name_in_list)).toContainText(CustomerData.name);
    }

    async userClickPendingTab() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userClickPendingTab-----");
        console.log("=========================================");

        await this.page.click(this.pending_tab);
        await this.page.waitForTimeout(2000);
    }

    async userClickDisetujuiTab() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userClickDisetujuiTab-----");
        console.log("=========================================");

        await this.page.click(this.disetujui_tab);
        await this.page.waitForTimeout(2000);
    }

    async userClickDitolakTab() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userClickDitolakTab-----");
        console.log("=========================================");

        await this.page.click(this.ditolak_tab);
        await this.page.waitForTimeout(2000);
    }

    async userClickLevel2Tab() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userClickLevel2Tab-----");
        console.log("=========================================");
        await this.page.click(this.level2_tab);
        await this.page.waitForTimeout(2000);
    }

    async userClickLevel3Tab() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userClickLevel3Tab-----");
        console.log("=========================================");
        await this.page.click(this.level3_tab);
        await this.page.waitForTimeout(2000);
    }

    async userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateOrderListInSalesApps-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_list_card, { state: 'visible' });

        const customer_name = await this.page.textContent(this.customer_name_in_list);
        console.log("Customer Name in list: " + customer_name);
        expect(customer_name).toEqual(CustomerData.name);

        const order_id = await this.page.textContent(this.order_id_in_list);
        console.log("Order ID in list: " + order_id);
        expect(order_id).toEqual(OrderData.Order_id);

        const total_harga = await this.page.textContent(this.total_harga_in_list);
        const total_harga_int = parseInt(total_harga.replace(/\D/g, ""));
        console.log("Total Harga in list: " + total_harga);
        expect(total_harga_int).toEqual(OrderData.total_price);

        const total_diskon_in_list = this.page.locator(this.total_diskon_in_list);
        const isVisible = await total_diskon_in_list.isVisible();
        if (isVisible) {
            const total_diskon = await total_diskon_in_list.textContent();
            console.log("Total Diskon in list: " + total_diskon);
            const total_diskon_clean = total_diskon.replace('%', '').replace(',', '.');
            const total_diskon_number = parseFloat(total_diskon_clean);
            console.log("Total Diskon number: " + total_diskon_number);

            //calculate total harga before discount
            const total_harga_before_discount_calculation = ProductData.base_price_before_discount1 + ProductData.base_price_before_discount2 + ProductData.original_price_product_1 + ProductData.original_price_product_2;
            console.log(typeof ProductData.base_price_before_discount1);
            console.log(typeof ProductData.base_price_before_discount2);
            console.log(typeof ProductData.original_price_product_1);
            console.log(typeof ProductData.original_price_product_2);
            console.log("Total Harga before discount calculation: " + total_harga_before_discount_calculation);

            //calculate total discount
            const total_diskon_calculation = OrderData.promotionAutoApply + OrderData.voucherAmount + OrderData.voucherCodeProductAmountNominal1 + OrderData.voucherCodeProductAmountNominal2 + OrderData.voucherProductAmountAfterPercentage1 + OrderData.voucherProductAmountAfterPercentage2 + ProductData.discount_perproduct1 + ProductData.discount_perproduct2 + OrderData.price_gap_custom_price_product1 + OrderData.price_gap_custom_price_product2;
            console.log(typeof OrderData.promotionAutoApply);
            console.log(typeof OrderData.voucherAmount);
            console.log(typeof OrderData.voucherCodeProductAmountNominal1);
            console.log(typeof OrderData.voucherCodeProductAmountNominal2);
            console.log(typeof ProductData.discount_perproduct1);
            console.log(typeof ProductData.discount_perproduct2);
            console.log(typeof OrderData.price_gap_custom_price_product1);
            console.log(typeof OrderData.price_gap_custom_price_product2);
            console.log(typeof OrderData.voucherProductAmountAfterPercentage1);
            console.log(typeof OrderData.voucherProductAmountAfterPercentage2);

            console.log("OrderData.promotionAutoApply: " + OrderData.promotionAutoApply);
            console.log("OrderData.voucherAmount: " + OrderData.voucherAmount);
            console.log("OrderData.voucherCodeProductAmountNominal1: " + OrderData.voucherCodeProductAmountNominal1);
            console.log("OrderData.voucherCodeProductAmountNominal2: " + OrderData.voucherCodeProductAmountNominal2);
            console.log("OrderData.voucherProductAmountAfterPercentage1: " + OrderData.voucherProductAmountAfterPercentage1);
            console.log("OrderData.voucherProductAmountAfterPercentage2: " + OrderData.voucherProductAmountAfterPercentage2);
            console.log("ProductData.discount_perproduct1: " + ProductData.discount_perproduct1);
            console.log("ProductData.discount_perproduct2: " + ProductData.discount_perproduct2);
            console.log("OrderData.price_gap_custom_price_product1: " + OrderData.price_gap_custom_price_product1);
            console.log("OrderData.price_gap_custom_price_product2: " + OrderData.price_gap_custom_price_product2);
    

            console.log("Total Diskon calculation: " + total_diskon_calculation);

            //calculate total discount percentage
            const discount_percentage = (total_diskon_calculation / total_harga_before_discount_calculation) * 100;
            console.log("Discount percentage: " + discount_percentage);
            const discount_percentage_truncated = Math.round(discount_percentage * 100) / 100; //memotong jadi 2 angka dibelakang koma dan pembulatan, misal 5.6789 jadi 5.67
            console.log("Discount percentage truncated: " + discount_percentage_truncated);
            expect(total_diskon_number).toEqual(discount_percentage_truncated);
            console.log("Total diskon is correct as calculated");
        } else {
            console.log("Transaction does not use discount");
        }

        const total_product = await this.page.textContent(this.total_product_in_list);
        console.log("Total Product in list: " + total_product);
        expect(total_product).toEqual(OrderData.total_product);

        const total_item = await this.page.textContent(this.total_item_in_list);
        console.log("Total Item in list: " + total_item);
        const total_item_int = parseInt(total_item.replace(/\D/g, ""));
        const total_item_calculation = parseInt(ProductData.quantity1) + parseInt(ProductData.quantity2);
        console.log("Total Item calculation: " + total_item_calculation);
        expect(total_item_int).toEqual(total_item_calculation);

        const metode_pembayaran = await this.page.textContent(this.metode_pembayaran_in_list);
        console.log("Metode Pembayaran in list: " + metode_pembayaran);
        expect(metode_pembayaran).toEqual(PaymentMetode.type);

        const catatan_pembeli = await this.page.textContent(this.catatan_in_list);
        console.log("Catatan in list: " + catatan_pembeli);
        expect(catatan_pembeli).toEqual(CustomerData.informasi_pesanan);
    }

    async userValidateOrderNeedApprovalLevel1StatusInList(approval_data){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateOrderNeedApprovalLevel1StatusInList-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_list_card, { state: 'visible' });

        const order_status = await this.page.textContent(this.order_status_in_list);
        console.log("Order Status in list: " + order_status);
        expect(order_status).toEqual(`Menunggu Persetujuan: ${approval_data.approver_name_1}`);
    }

    async userValidateOrderNeedApprovalLevel2StatusInList(approval_data){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateOrderNeedApprovalLevel2StatusInList-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_list_card, { state: 'visible' });

        const order_status = await this.page.textContent(this.order_status_in_list);
        console.log("Order Status in list: " + order_status);
        expect(order_status).toEqual(`Menunggu Persetujuan: ${approval_data.approver_name_2}`);
    }

    async userValidateOrderNeedApprovalLevel3StatusInList(approval_data){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateOrderNeedApprovalLevel3StatusInList-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_list_card, { state: 'visible' });

        const order_status = await this.page.textContent(this.order_status_in_list);
        console.log("Order Status in list: " + order_status);
        expect(order_status).toEqual(`Menunggu Persetujuan: ${approval_data.approver_name_3}`);
    }

    async userValidateOrderDetailInfoInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateOrderDetailInSalesApps-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });

        const salesperson_name = await this.page.textContent(this.salesperson_name_in_detail);
        console.log("Salesperson Name in detail: " + salesperson_name);
        expect(salesperson_name).toEqual(`Salesperson: ${CustomerData.sels_name}`);

        const customer_name = await this.page.textContent(this.customer_name_in_detail);
        console.log("Customer Name in list: " + customer_name);
        expect(customer_name).toEqual(CustomerData.name);

        const order_id = await this.page.textContent(this.order_id_in_detail);
        console.log("Order ID in detail: " + order_id);
        expect(order_id).toEqual(OrderData.Order_id);

        const no_telp = await this.page.textContent(this.no_telp_in_detail);
        const no_telp_without_country_code = no_telp.replace(/^\+62/, '');
        console.log("No Telp in detail: " + no_telp);
        expect(no_telp_without_country_code).toEqual(CustomerData.no_tlp);

        const address = await this.page.textContent(this.address_in_detail);
        console.log("Address in detail: " + address);
        expect(address).toContain(CustomerData.addres)

        const metode_pembayaran = await this.page.textContent(this.metode_pembayaran_in_detail);
        console.log("Metode Pembayaran in detail: " + metode_pembayaran);
        expect(metode_pembayaran).toEqual(PaymentMetode.type);

        const catatan_pembeli = await this.page.textContent(this.catatan_in_detail);
        console.log("Catatan in detail: " + catatan_pembeli);
        expect(catatan_pembeli).toEqual(CustomerData.informasi_pesanan);

        const courier = await this.page.textContent(this.courier_in_detail);
        console.log("Courier in detail: " + courier);
        expect(courier).toEqual(OrderData.courier);
    }

    async userValidateOrderNeedApprovalLevel1StatusInDetail(approval_data){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateOrderNeedApprovalLevel1StatusInDetail-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });

        const order_status = await this.page.textContent(this.order_status_in_detail);
        console.log("Order Status in detail: " + order_status);
        expect(order_status).toEqual(`Menunggu Persetujuan: ${approval_data.approver_name_1}`);
    }
    
    async userValidateOrderNeedApprovalLevel2StatusInDetail(approval_data){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateOrderNeedApprovalLevel2StatusInDetail-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });

        const order_status = await this.page.textContent(this.order_status_in_detail);
        console.log("Order Status in detail: " + order_status);
        expect(order_status).toEqual(`Menunggu Persetujuan: ${approval_data.approver_name_2}`);
    }

    async userValidateOrderNeedApprovalLevel3StatusInDetail(approval_data){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateOrderNeedApprovalLevel3StatusInDetail-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });

        const order_status = await this.page.textContent(this.order_status_in_detail);
        console.log("Order Status in detail: " + order_status);
        expect(order_status).toEqual(`Menunggu Persetujuan: ${approval_data.approver_name_3}`);
    }

    async userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateFirstProductInSalesAppsDetail-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });

        var i = "0"
        const containerElements = await this.page.$$(this.product_detail_info+">> nth="+i);
        for (const container of containerElements) {
            const testIdElements = await container.$$('[data-testid]');
            const testIdValues = {}
            for (const element of testIdElements) {
                const testId = await element.getAttribute('data-testid');
                const value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;
            }
            console.log(testIdValues)

            //product name
            if (testIdValues.hasOwnProperty(this.product_name_in_detail)) {
                var name = testIdValues[this.product_name_in_detail]
                var cleanProductName = name.replace(/[\s-]+/g, '');
                console.log("product Name :", cleanProductName);
                var productName1 = ProductData.product_name1.replace(/[\s-]+/g, '');
                console.log("ProductData.product_name1 : ", productName1)

                if(cleanProductName !== productName1)
                {
                    const name1 = name.replace(/[\s-]+/g, '');
                    const name_and_varian = ProductData.product_name_include_varian1.replace(/[\s-]+/g, '');
                    expect(name1).toEqual(name_and_varian);
                }
                else
                {
                    expect(cleanProductName).toEqual(productName1);
                }
            } else {
                console.log("product Name tidak ditemukan.");
            }

            //product qtt
            if (testIdValues.hasOwnProperty(this.product_qty_in_detail)) {
                var quantity = testIdValues[this.product_qty_in_detail];
                var match = quantity.match(/x\s*(\d+)/); //mengambil angka setelah x
                var quantity_int = parseInt(match[1]);
                console.log("product quantity 1 : ", quantity_int);
                expect(quantity_int).toEqual(parseInt(ProductData.quantity1));
            } else {
                console.log("product quantity tidak ditemukan.");
            }
            
            //harga diubah oleh sales
            const hargaInisial = await container.$(this.harga_diubah_sales);
            if (hargaInisial) {
                const HargaInisialElement = await hargaInisial.textContent();
                
                var HargaInisial_int = parseInt(HargaInisialElement.replace(/\D/g, ""));
                console.log("harga inisial prodak (diubah oleh sales) : ", HargaInisial_int);
                expect(HargaInisial_int).toBe(Number(priceUpdate.product1))

                const hargaCoret = await container.$(this.original_price_product_1);
                const hargaCoretElement = await hargaCoret.textContent();
                const hargaCoretElement_int = parseInt(hargaCoretElement.replace(/\D/g, ""));
                console.log("harga coret produk : ", hargaCoretElement_int);
                expect(hargaCoretElement_int).toBe(ProductData.base_price_before_discount1);
            } else {
                console.log("Harga inisial prodak (diubah oleh sales) tidak ditemukan.");
               
                const originalPrice = await container.$(this.original_price_product_1);
                const originalPriceElement = await originalPrice.textContent();
                const originalPrice_int = parseInt(originalPriceElement.replace(/\D/g, ""));
                console.log("harga original produk : ", originalPrice_int);
                expect(originalPrice_int).toBe(ProductData.original_price_product_1);
            }
            
            //voucher per product code and amount
            if (testIdValues.hasOwnProperty(this.voucher_product_1_code_in_detail)) {
                const voucher_product_code = testIdValues[this.voucher_product_1_code_in_detail];
                console.log("voucher product code :", voucher_product_code);
                expect(voucher_product_code).toContain(OrderData.voucherCodeProduct);

                const voucherElement = testIdValues[this.voucher_product_1_in_detail];
                var discountPerproduct_int = parseInt(voucherElement.replace(/\D/g, ""), 10);

                // Jika voucher berupa percentage
                if (OrderData.voucherCodeProductAmountPercentage1 > 0) {
                    console.log("voucher diskon produk amount after percentage :", discountPerproduct_int);
                    expect(discountPerproduct_int).toEqual(OrderData.voucherProductAmountAfterPercentage1);

                } else if (OrderData.voucherCodeProductAmountNominal1 > 0) {
                    // Jika voucher berupa nominal
                    console.log("voucher diskon produk amount nominal :", discountPerproduct_int);
                    expect(discountPerproduct_int).toEqual(OrderData.voucherCodeProductAmountNominal1);
                }
            } else {
                console.log("voucher diskon produk code tidak ditemukan");
                console.log("voucher diskon produk amount tidak ditemukan");
            }

            //promo per product
            const promoElement = await container.$(this.promo_product_1_in_detail);
            if (promoElement) {
                const promoProduct = await promoElement.textContent();
                console.log("promo product amount : ", promoProduct);
                var promoProduct_int = parseInt(promoProduct.replace(/\D/g, ""));
                expect(promoProduct_int).toBe(ProductData.discount_perproduct1)       
            } else {
                console.log("Produk tidak memiliki promo per product");
            }
            
            //total price per product
            if (testIdValues.hasOwnProperty(this.total_payment_perproduct)) {
                const totalPaymentPerproduct = testIdValues[this.total_payment_perproduct]
                console.log("total payment produk :", totalPaymentPerproduct);
                var totalPaymentPerproduct_int = parseInt(totalPaymentPerproduct.replace(/\D/g, ""));
                expect(parseInt(totalPaymentPerproduct_int)).toEqual(ProductData.initial_price_product1);
            } else {
                console.log("total price per product tidak ditemukan.");
            }
        }
    }

    async userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateSecondProductInSalesAppsDetail-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });

        var i = "0"
        const containerElements = await this.page.$$(this.product_detail_info_2+">> nth="+i);
        for (const container of containerElements) {
            const testIdElements = await container.$$('[data-testid]');
            const testIdValues = {}
            for (const element of testIdElements) {
                const testId = await element.getAttribute('data-testid');
                const value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;
            }
            console.log(testIdValues)

            //product name
            if (testIdValues.hasOwnProperty(this.product_name_in_detail_2)) {
                var name = testIdValues[this.product_name_in_detail_2]
                var cleanProductName = name.replace(/[\s-]+/g, '');
                console.log("product Name :", cleanProductName);
                var productName2 = ProductData.product_name2.replace(/[\s-]+/g, '');
                console.log("ProductData.product_name2 : ", productName2)

                if(cleanProductName !== productName2)
                {
                    const name2 = name.replace(/[\s-]+/g, '');
                    const name_and_varian = ProductData.product_name_include_varian2.replace(/[\s-]+/g, '');
                    expect(name2).toEqual(name_and_varian);
                }
                else
                {
                    expect(cleanProductName).toEqual(productName2);
                }
            } else {
                console.log("product Name tidak ditemukan.");
            }

            //product qtt
            if (testIdValues.hasOwnProperty(this.product_qty_in_detail_2)) {
                var quantity = testIdValues[this.product_qty_in_detail_2];
                var match = quantity.match(/x\s*(\d+)/); //mengambil angka setelah x
                var quantity_int = parseInt(match[1]);
                console.log("product quantity 2 : ", quantity_int);
                expect(quantity_int).toEqual(parseInt(ProductData.quantity2));
            } else {
                console.log("product quantity tidak ditemukan.");
            }
            
            //harga diubah oleh sales
            const hargaInisial = await container.$(this.harga_diubah_sales_2);
            if (hargaInisial) {
                const HargaInisialElement = await hargaInisial.textContent();
                
                var HargaInisial_int = parseInt(HargaInisialElement.replace(/\D/g, ""));
                console.log("harga inisial prodak (diubah oleh sales) : ", HargaInisial_int);
                console.log("Harga inisial prodak (diubah oleh sales) tidak ditemukan.");

                const hargaCoret = await container.$(this.original_price_product_2);
                const hargaCoretElement = await hargaCoret.textContent();
                const hargaCoretElement_int = parseInt(hargaCoretElement.replace(/\D/g, ""));
                console.log("harga coret produk : ", hargaCoretElement_int);
                expect(hargaCoretElement_int).toBe(ProductData.base_price_before_discount2);
            } else {
                console.log("Harga inisial prodak (diubah oleh sales) tidak ditemukan.");

                const originalPrice = await container.$(this.original_price_product_2);
                const originalPriceElement = await originalPrice.textContent();
                const originalPrice_int = parseInt(originalPriceElement.replace(/\D/g, ""));
                console.log("original price product : ", originalPrice_int);
                expect(originalPrice_int).toBe(ProductData.original_price_product_2);
            }
            
            //voucher per product
            if (testIdValues.hasOwnProperty(this.voucher_product_2_code_in_detail)) {
                const voucher_product_code = testIdValues[this.voucher_product_2_code_in_detail];
                console.log("voucher product code :", voucher_product_code);
                expect(voucher_product_code).toContain(OrderData.voucherCodeProduct);

                var voucherElement = testIdValues[this.voucher_product_2_in_detail];
                var discountPerproduct_int = parseInt(voucherElement.replace(/\D/g, ""));

                // Jika voucher berupa percentage
                if (OrderData.voucherCodeProductAmountPercentage2 > 0) {
                    console.log("voucher diskon produk amount after percentage :", discountPerproduct_int);
                    expect(discountPerproduct_int).toEqual(OrderData.voucherProductAmountAfterPercentage2);

                } else if (OrderData.voucherCodeProductAmountNominal2 > 0) {
                    // Jika voucher berupa nominal
                    console.log("voucher diskon produk amount nominal :", discountPerproduct_int);
                    expect(discountPerproduct_int).toEqual(OrderData.voucherCodeProductAmountNominal2);
                }
            } else {
                console.log("voucher diskon produk code tidak ditemukan");
                console.log("voucher diskon produk amount tidak ditemukan");
            }

            //promo per product
            const promoElement = await container.$(this.promo_product_2_in_detail);
            if (promoElement) {
                const promoProduct = await promoElement.textContent();
                console.log("promo product amount : ", promoProduct);
                var promoProduct_int = parseInt(promoProduct.replace(/\D/g, ""));
                expect(promoProduct_int).toBe(ProductData.discount_perproduct2);
            } else {
                console.log("Produk tidak memiliki promo per product");
            }
            
            //checking total price per product
            if (testIdValues.hasOwnProperty(this.total_payment_perproduct_2)) {
                const totalPaymentPerproduct = testIdValues[this.total_payment_perproduct_2]
                console.log("total payment produk :", totalPaymentPerproduct);
                var totalPaymentPerproduct_int = parseInt(totalPaymentPerproduct.replace(/\D/g, ""));
                expect(parseInt(totalPaymentPerproduct_int)).toEqual(ProductData.initial_price_product2);
            } else {
                console.log("total payment tidak ditemukan.");
            }
        }
    }

    async userValidateSubtotalHargaInSalesAppsDetail(OrderData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateSubtotalHargaInSalesAppsDetail-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });

        const subtotal_harga = await this.page.textContent(this.subtotal_harga_in_detail);
        const subtotal_harga_number = parseInt(subtotal_harga.replace(/\D/g, ""));
        console.log("Subtotal Harga in detail: " + subtotal_harga_number);
        expect(subtotal_harga_number).toEqual(OrderData.subtotal_harga_produk);
    }

    async userValidateDiskonOrderInSalesAppsDetail(OrderData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateDiskonOrderInSalesAppsDetail-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });

        //promotion transaction
        const total_diskon_promotion = this.page.locator(this.total_diskon_promotion_in_list + ' >> nth=0');
        const isPromotionVisible = await total_diskon_promotion.isVisible();
        if (isPromotionVisible) {
            const diskon_promotion = await total_diskon_promotion.textContent();
            const diskon_promotion_number = diskon_promotion.replace(/\D/g, "");
            console.log("Diskon Promotion in detail: " + diskon_promotion_number);
            expect(diskon_promotion_number).toEqual(OrderData.promotionAutoApply);
        } else {
            console.log("Transaction does not use promotion transaction");
        }

        //voucher transaction
        const voucher_transaction_in_detail = this.page.locator(this.voucher_transaction_in_detail + ' >> nth=0');
        const isVoucherVisible = await voucher_transaction_in_detail.isVisible();
        if (isVoucherVisible) {
            const diskon_voucher = await voucher_transaction_in_detail.textContent();
            const diskon_voucher_number = parseInt(diskon_voucher.replace(/\D/g, ""));
            console.log("Diskon Voucher in detail: " + diskon_voucher_number);
            expect(diskon_voucher_number).toEqual(OrderData.voucherAmount);

            const voucher_code = await this.page.textContent(this.voucher_transaction_code_in_detail);
            console.log("Voucher Code in detail: " + voucher_code);
            expect(voucher_code).toEqual(OrderData.voucherCode);
        } else {
            console.log("Transaction does not use voucher transaction");
        }
    }

    async userValidateOngkosKirimInSalesAppsDetail(OrderData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateOngkosKirimInSalesAppsDetail-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });
        
        const ongkos_kirim = await this.page.textContent(this.ongkos_kirim_in_detail);
        if (OrderData.coureer_fee > 0) {
            const ongkos_kirim_number = ongkos_kirim.replace(/\D/g, "");
            console.log("Ongkos Kirim in detail: " + ongkos_kirim);
            expect(ongkos_kirim_number).toEqual(OrderData.coureer_fee);
        } else {
            console.log("Transaction does not have ongkos kirim");
            expect(ongkos_kirim).toEqual('Rp0');
        }
    }

    async userValidateTotalPembayaranInSalesAppsDetail(OrderData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateTotalPembayaranInSalesAppsDetail-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });

        const total_pembayaran = await this.page.textContent(this.total_pembayaran_in_detail);
        const total_pembayaran_number = parseInt(total_pembayaran.replace(/\D/g, ""));
        console.log("Total Pembayaran in detail: " + total_pembayaran);
        expect(total_pembayaran_number).toEqual(OrderData.total_price);
    }
    async userApprovesOrderInLevel1(approval_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userApproveOrderInLevel1-----");
        console.log("=========================================");

        const order_status = await this.page.textContent(this.order_status_in_list);
        console.log("Order Status in list before approve: " + order_status);
        expect(order_status).toEqual(`Menunggu Persetujuan: ${approval_data.approver_name_1}`);

        await this.page.click(this.approve_button, { timeout: 10000 });
        await this.page.waitForTimeout(2000);
        const approve_confirm_popup = await this.page.locator(this.approve_confirm_modal);
        const isVisible = await approve_confirm_popup.isVisible();
        if (isVisible) {
            await this.page.click(this.approve_confirm_button);
            await this.page.waitForTimeout(2000);
            console.log("Order already approved in level 1");
            expect(this.page.locator(this.order_id_in_list)).not.toBeVisible();
        } else {
            throw new Error("Approve confirm popup level 1 tidak muncul");
        }
    }

    async userApprovesOrderInLevel2(approval_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userApproveOrderInLevel2-----");
        console.log("=========================================");

        const order_status = await this.page.textContent(this.order_status_in_list);
        console.log("Order Status in list before approve: " + order_status);
        expect(order_status).toEqual(`Menunggu Persetujuan: ${approval_data.approver_name_2}`);

        await this.page.click(this.approve_button, { timeout: 10000 });
        await this.page.waitForTimeout(2000);
        const approve_confirm_popup = await this.page.locator(this.approve_confirm_modal);
        const isVisible = await approve_confirm_popup.isVisible();
        if (isVisible) {
            await this.page.click(this.approve_confirm_button);
            await this.page.waitForTimeout(2000);
            console.log("Order already approved in level 2");
            expect(this.page.locator(this.order_id_in_list)).not.toBeVisible();
        } else {
            throw new Error("Approve confirm popup level 2 tidak muncul");
        }
    }

    async userApprovesOrderInLevel3(approval_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userApproveOrderInLevel3-----");
        console.log("=========================================");

        const order_status = await this.page.textContent(this.order_status_in_list);
        console.log("Order Status in list before approve: " + order_status);
        expect(order_status).toEqual(`Menunggu Persetujuan: ${approval_data.approver_name_3}`);

        await this.page.click(this.approve_button, { timeout: 10000 });
        await this.page.waitForTimeout(2000);
        const approve_confirm_popup = await this.page.locator(this.approve_confirm_modal);
        const isVisible = await approve_confirm_popup.isVisible();
        if (isVisible) {
            await this.page.click(this.approve_confirm_button);
            await this.page.waitForTimeout(2000);
            console.log("Order already approved in level 3");
            expect(this.page.locator(this.order_id_in_list)).not.toBeVisible();
        } else {
            throw new Error("Approve confirm popup level 3 tidak muncul");
        }
    }

    async userValidateStatusInListAfterAllLevelsApproved(approval_data) {
        // Validasi order list jika semua level approval untuk order tersebut sudah disetujui
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateStatusInListAfterAllLevelsApproved-----");
        console.log("=========================================");

        await this.page.waitForSelector(this.order_list_card, { state: 'visible' });
        const order_status = await this.page.textContent(this.order_status_in_list + '>> nth=0');
        console.log("Order Status in list after approve: " + order_status);

        switch (approval_data.approval_levels_completed) {
            case '1':
                expect(order_status).toEqual('Disetujui: ' + approval_data.approver_name_1);
                console.log("Approval levels completed is 1");
                break;
            case '2':
                expect(order_status).toEqual('Disetujui: ' + approval_data.approver_name_2);
                console.log("Approval levels completed is 2");
                break;
            case '3':
                expect(order_status).toEqual('Disetujui: ' + approval_data.approver_name_3);
                console.log("Approval levels completed is 3");
                break;
            default:
                throw new Error("Tidak ada approval level yang sesuai");
        }
        
        expect(this.page.locator(this.approve_button)).not.toBeVisible();
        expect(this.page.locator(this.reject_button)).not.toBeVisible();
        console.log("Approve & Reject button not visible after order approved");
    }

    async userRejectOrder(approval_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userRejectOrder-----");
        console.log("=========================================");

        await this.page.click(this.reject_button, { timeout: 10000 });
        await this.page.waitForTimeout(2000);
        const reject_modal = await this.page.locator(this.reject_confirm_modal);
        const isVisible = await reject_modal.isVisible();
        if (isVisible) {
            const reject_reason_field = await this.page.locator(this.reject_reason_field);
            await reject_reason_field.fill(approval_data.reject_reason);
            await this.page.click(this.reject_submit_button);
            await this.page.waitForTimeout(2000);
            console.log("Order already rejected");
            expect(this.page.locator(this.order_id_in_list)).not.toBeVisible();
        } else {
            throw new Error("Reject modal tidak muncul");
        }
    }

    async userValidateStatusAfterRejectedInList(approval_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateStatusAfterRejectedInList-----");
        console.log("=========================================");

        await this.page.waitForSelector(this.order_list_card, { state: 'visible' });
        const order_status = await this.page.textContent(this.order_status_in_list + '>> nth=0');
        console.log("Order Status in list after reject: " + order_status);

        switch (approval_data.rejected_in_level) {
            case '1':
                expect(order_status).toEqual('Ditolak: ' + approval_data.approver_name_1);
                console.log("Rejected in level 1");
                break;
            case '2':
                expect(order_status).toEqual('Ditolak: ' + approval_data.approver_name_2);
                console.log("Rejected in level 2");
                break;
            case '3':
                expect(order_status).toEqual('Ditolak: ' + approval_data.approver_name_3);
                console.log("Rejected in level 3");
                break;
            default:
                throw new Error("Tidak ada reject level yang sesuai");
        }
        
        expect(this.page.locator(this.approve_button)).not.toBeVisible();
        expect(this.page.locator(this.reject_button)).not.toBeVisible();
        console.log("Approve & Reject button not visible after order rejected");
    }

    async userValidateStatusAfterRejectedInDetail(approval_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateStatusAfterRejectedInDetail-----");
        console.log("=========================================");

        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });
        const order_status = await this.page.textContent(this.order_status_in_detail);
        console.log("Order Status in detail after reject: " + order_status);

        switch (approval_data.rejected_in_level) {
            case '1':
                expect(order_status).toEqual('Ditolak: ' + approval_data.approver_name_1);
                console.log("Rejected in level 1");
                break;
            case '2':
                expect(order_status).toEqual('Ditolak: ' + approval_data.approver_name_2);
                console.log("Rejected in level 2");
                break;
            case '3':
                expect(order_status).toEqual('Ditolak: ' + approval_data.approver_name_3);
                console.log("Rejected in level 3");
                break;
            default:
                throw new Error("Tidak ada reject level yang sesuai");
        }
        
        expect(this.page.locator(this.approve_button)).not.toBeVisible();
        expect(this.page.locator(this.reject_button)).not.toBeVisible();
        console.log("Approve & Reject button not visible after order rejected");
    }

    async userValidateStatusInDetailAfterAllLevelsApproved(approval_data) {
        // Validasi order detail jika semua level approval untuk order tersebut sudah disetujui
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateStatusInDetailAfterAllLevelsApproved-----");
        console.log("=========================================");

        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });
        const order_status = await this.page.textContent(this.order_status_in_detail);
        console.log("Order Status in detail after approve: " + order_status);

        switch (approval_data.approval_levels_completed) {
            case '1':
                expect(order_status).toEqual('Disetujui: ' + approval_data.approver_name_1);
                console.log("Approval levels completed is 1");
                break;
            case '2':
                expect(order_status).toEqual('Disetujui: ' + approval_data.approver_name_2);
                console.log("Approval levels completed is 2");
                break;
            case '3':
                expect(order_status).toEqual('Disetujui: ' + approval_data.approver_name_3);
                console.log("Approval levels completed is 3");
                break;
            default:
                throw new Error("Tidak ada approval level yang sesuai");
        }
        
        expect(this.page.locator(this.approve_button)).not.toBeVisible();
        expect(this.page.locator(this.reject_button)).not.toBeVisible();
        console.log("Approve & Reject button not visible after order approved");
    }

    async userValidateActionButtonNotVisible() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateActionButtonNotVisible-----");
        console.log("=========================================");

        await this.page.waitForSelector(this.order_list_card, { state: 'visible' });

        await expect(this.page.locator(this.approve_button)).not.toBeVisible();
        await expect(this.page.locator(this.reject_button)).not.toBeVisible();
        console.log("Approve and Reject button not visible as expected");
    }

    async userClickKembaliButtonInSalesAppsDetail() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userClickKembaliButtonInSalesAppsDetail-----");
        console.log("=========================================");

        await this.page.click(this.kembali_button_in_detail);
        await this.page.waitForSelector(this.order_detail_modal, { state: 'hidden' });
        console.log("Popup closed, back to order list page");
    }

    async userCancelsOrder(){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userCancelsOrder-----");
        console.log("=========================================");

        await this.page.click(this.cancel_order_button, { timeout: 10000 });
        await this.page.waitForTimeout(1000);
        const cancel_order_confirm_popup = await this.page.locator(this.reject_confirm_modal);
        if (await cancel_order_confirm_popup.isVisible()) {
            await this.page.click(this.cancel_button_on_confirm_modal);
            await this.page.waitForTimeout(1000);
            
            await expect(this.page.locator(this.order_status_in_list)).toHaveText('Pesanan Dibatalkan');
            console.log("Order already cancelled");
        } else {
            throw new Error("Cancel order confirm popup tidak muncul");
        }
    }
}
module.exports = { salesAppsPesananPage };
