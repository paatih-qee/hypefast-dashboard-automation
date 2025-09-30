const { expect } = require("@playwright/test");

class salesAppsPesananPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];

        //Order List Page
        this.order_list_card = '[data-testid="sales-app__order-card"]';
        this.order_id_in_list = '[data-testid="sales-app__order-card__text__order-id"]';
        this.order_status_in_list = '[data-testid="sales-app__order-card__text__order-status"]';
        this.approve_button = '[data-testid="sales-app__order-card__button__approve"]';
        this.reject_button = '[data-testid="sales-app__order-card__button__reject"]';
        this.lihat_detail_button = '[data-testid="orders__button__view-details"]';
        this.search_field = '[data-testid="sales-app__orders__search__input"]';
        this.pending_tab = '[data-testid="sales-app__orders__tab__pending"]';
        this.disetujui_tab = '[data-testid="sales-app__orders__tab__approved"]';
        this.ditolak_tab = '[data-testid="sales-app__orders__tab__rejected"]';
        this.customer_name_in_list = '[data-testid="sales-app__order-card__text__customer-name"]';
        this.total_harga_in_list = '[data-testid="sales-app__order-card__text__total-price"]';
        this.total_diskon_in_list = '[data-testid="sales-app__order-card__text__total-discount"]';
        this.total_product_in_list = '[data-testid="sales-app__order-card__text__total-product"]';
        this.total_item_in_list = '[data-testid="sales-app__order-card__text__total-item"]';
        this.metode_pembayaran_in_list = '[data-testid="sales-app__order-card__text__payment-method"]';
        this.catatan_in_list = '[data-testid="sales-app__order-card__text__note"]';
        this.ongkos_kirim_in_list = '[data-testid="sales-app__order-card__text__ongkos-kirim"]';

        //Order Detail Page
        this.order_detail_modal = '[data-testid="order-detail-modal"]';
        this.order_id_in_detail = '[data-testid="order__detail__id"]';
        this.order_status_in_detail = '[data-testid="order__detail__status"]';
        this.salesperson_name_in_detail = '[data-testid="order__detail__salesperson-name"]';
        this.customer_name_in_detail = '[data-testid="order__detail__customer-name"]';
        this.no_telp_in_detail = '[data-testid="order__detail__customer-phone"]';
        this.address_in_detail = '[data-testid="order__detail__customer-address"]';
        this.metode_pembayaran_in_detail = '[data-testid="order__detail__payment-method"]';
        this.catatan_in_detail = '[data-testid="order__detail__note"]';
        this.subtotal_harga_in_detail = '[data-testid="order__detail__subtotal-price"]';
        this.total_diskon_promotion_in_list = '[data-testid="order__detail__total-discount--promotion"]';
        this.total_diskon_voucher_in_list = '[data-testid="order__detail__total-discount--voucher"]';
        this.voucher_code_in_list = '[data-testid="order__detail__voucher-code"]';
        this.total_pembayaran_in_detail = '[data-testid="order__detail__total-payment"]';
        this.product_detail_info = '[data-testid="order__detail__product-item"]';
        this.product_name_in_detail = '[data-testid="order__detail__product-name"]';
        this.product_qty_in_detail = '[data-testid="order__detail__product-quantity"]';
        this.base_price_before_discount_perproduct = '[data-testid="order__detail__product-original-price"]';
        this.original_price_product = '[data-testid="order__detail__product-original-price"]';
        this.harga_diubah_sales = '[data-testid="order__detail__product-initial-price"]';
        this.discount_perproduct = '[data-testid="order__detail__product-discount"]';
        this.detail_promo_per_product_price = '[data-testid="order__detail__product-promo"]';
        this.total_payment_perproduct = '[data-testid="order__detail__product-total-price"]';
        this.ongkos_kirim_in_detail = '[data-testid="order__detail__shipping-cost"]';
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
        expect(order_status).toEqual('Diproses');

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
        const order_status = await this.page.textContent(this.order_status_in_detail + '>> nth=0');
        console.log("Order Status in detail: " + order_status);
        expect(order_status).toEqual('Diproses');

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
    }

    async userClickDisetujuiTab() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userClickDisetujuiTab-----");
        console.log("=========================================");

        await this.page.click(this.disetujui_tab);
    }

    async userClickDitolakTab() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userClickDitolakTab-----");
        console.log("=========================================");

        await this.page.click(this.ditolak_tab);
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

        const order_status = await this.page.textContent(this.order_status_in_list);
        console.log("Order Status in list: " + order_status);
        expect(order_status).toEqual(`Menunggu Persetujuan: ${approval_data.approver_name_1}`);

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

            const promotionAutoApply = parseInt(OrderData.promotionAutoApply.replace(/\D/g, ""));
            const voucherAmount = parseInt(OrderData.voucherAmount.replace(/\D/g, ""));
            const voucherAmountProduct1 = parseInt(ProductData.voucherAmountProduct1.replace(/\D/g, ""));
            const voucherAmountProduct2 = parseInt(ProductData.voucherAmountProduct2.replace(/\D/g, ""));
            const discount_perproduct1 = parseInt(ProductData.discount_perproduct1.replace(/\D/g, ""));
            const discount_perproduct2 = parseInt(ProductData.discount_perproduct2.replace(/\D/g, ""));
            const based_price_product_1 = parseInt(ProductData.base_price_product_1.replace(/\D/g, ""));
            const based_price_product_2 = parseInt(ProductData.base_price_product_2.replace(/\D/g, ""));

            //calculate total harga before discount
            const total_harga_before_discount_calculation = based_price_product_1 + based_price_product_2;
            console.log("Total Harga before discount calculation: " + total_harga_before_discount_calculation);

            //calculate total discount
            const total_diskon_calculation = promotionAutoApply + voucherAmount + voucherAmountProduct1 + voucherAmountProduct2 + discount_perproduct1 + discount_perproduct2;
            console.log("Total Diskon calculation: " + total_diskon_calculation);

            //calculate total discount percentage
            const discount_percentage = (total_diskon_calculation / total_harga_before_discount_calculation) * 100;
            console.log("Discount percentage: " + discount_percentage);
            const discount_percentage_truncated = Math.floor(discount_percentage * 100) / 100; //memotong jadi 2 angka dibelakang koma tanpa pembulatan, misal 5.6789 jadi 5.67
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

    async userValidateOrderDetailInfoInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateOrderDetailInSalesApps-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });

        const order_status = await this.page.textContent(this.order_status_in_detail);
        console.log("Order Status in detail: " + order_status);
        expect(order_status).toEqual(`Menunggu Persetujuan: ${approval_data.approver_name_1}`); 

        const salesperson_name = await this.page.textContent(this.salesperson_name_in_detail);
        console.log("Salesperson Name in detail: " + salesperson_name);
        expect(salesperson_name).toEqual(CustomerData.sels_name);

        const customer_name = await this.page.textContent(this.customer_name_in_detail);
        console.log("Customer Name in list: " + customer_name);
        expect(customer_name).toEqual(CustomerData.name);

        const order_id = await this.page.textContent(this.order_id_in_detail);
        console.log("Order ID in detail: " + order_id);
        expect(order_id).toEqual(OrderData.Order_id);

        const no_telp = await this.page.textContent(this.no_telp_in_detail);
        console.log("No Telp in detail: " + no_telp);
        expect(no_telp).toEqual(CustomerData.no_tlp);

        const address = await this.page.textContent(this.address_in_detail);
        console.log("Address in detail: " + address);
        expect(address).toContain(CustomerData.addres)

        const metode_pembayaran = this.page.textContent(this.metode_pembayaran_in_detail);
        console.log("Metode Pembayaran in detail: " + metode_pembayaran);
        expect(metode_pembayaran).toEqual(PaymentMetode.type);

        const catatan_pembeli = this.page.textContent(this.catatan_in_detail);
        console.log("Catatan in detail: " + catatan_pembeli);
        expect(catatan_pembeli).toEqual(CustomerData.informasi_pesanan);
    }

    async userValidateFirstProductInSalesAppsDetail(ProductData) {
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
                var quantity_int = parseInt(quantity.replace(/\D/g, ""));
                console.log("product quantity 1 : ", quantity_int);
                expect(quantity_int).toEqual(parseInt(ProductData.quantity1));
            } else {
                console.log("product quantity tidak ditemukan.");
            }

            //harga coret
            const hargaSebelumDiskon = testIdValues[this.base_price_before_discount_perproduct];
            //karena id selalu ada walaupun valuenya kosong, jadi cek value ada atau tidak terlebih dahulu
            if (
                testIdValues.hasOwnProperty(this.base_price_before_discount_perproduct) &&
                hargaSebelumDiskon && hargaSebelumDiskon.trim() !== ""
            ) {
                var hargaSebelumDiskon_int = parseInt(hargaSebelumDiskon.replace(/\D/g, ""));
                console.log("harga coret product : ", hargaSebelumDiskon_int);
                expect(hargaSebelumDiskon_int).toEqual(parseInt(ProductData.base_price_before_discount1));
            } else {
                console.log("Produk tidak memiliki harga coret");
            }

            //original price
            const originalPrice = await container.$(this.original_price_product);
            if (originalPrice) {
                const originalPriceElement = await originalPrice.textContent();
                var original_price_int = parseInt(originalPriceElement.replace(/\D/g, ""));
                console.log("original price product : ", original_price_int);
            } else {
                console.log("Produk tidak memiliki original price");
            }
            
            //harga diubah oleh sales
            const hargaInisial = await container.$(this.harga_diubah_sales);
            if (hargaInisial) {
                const HargaInisialElement = await hargaInisial.textContent();
                
                var HargaInisial_int = parseInt(HargaInisialElement.replace(/\D/g, ""));
                console.log("harga inisial prodak (diubah oleh sales) : ", HargaInisial_int);
                expect(HargaInisial_int).toBe(Number(priceUpdate.product1))
            } else {
                console.log("Harga inisial prodak (diubah oleh sales) tidak ditemukan.");
            }
            
            //voucher per product
            const voucherElement = await container.$(this.discount_perproduct);
            if (voucherElement) {
                const discountPerproduct = await voucherElement.textContent();
                console.log("voucher product amount : ", discountPerproduct);
                var discountPerproduct_int = parseInt(discountPerproduct.replace(/\D/g, ""));
                expect(discountPerproduct_int.toString()).toEqual(OrderData.voucherAmount);
            } else {
                console.log("Produk tidak memiliki voucher per product");
            }

            //promo per product
            const promoElement = await container.$(this.detail_promo_per_product_price);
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

    async userValidateSecondProductInSalesAppsDetail(ProductData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateSecondProductInSalesAppsDetail-----");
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
            if (testIdValues.hasOwnProperty(this.product_qty_in_detail)) {
                var quantity = testIdValues[this.product_qty_in_detail];
                var quantity_int = parseInt(quantity.replace(/\D/g, ""));
                console.log("product quantity 2 : ", quantity_int);
                expect(quantity_int).toEqual(parseInt(ProductData.quantity2));
            } else {
                console.log("product quantity tidak ditemukan.");
            }

            //harga coret
            const hargaSebelumDiskon = testIdValues[this.base_price_before_discount_perproduct];
            //karena id selalu ada walaupun valuenya kosong, jadi cek value ada atau tidak terlebih dahulu
            if (
                testIdValues.hasOwnProperty(this.base_price_before_discount_perproduct) &&
                hargaSebelumDiskon && hargaSebelumDiskon.trim() !== ""
            ) {
                var hargaSebelumDiskon_int = parseInt(hargaSebelumDiskon.replace(/\D/g, ""));
                console.log("harga coret product : ", hargaSebelumDiskon_int);
                expect(hargaSebelumDiskon_int).toEqual(parseInt(ProductData.base_price_before_discount2));
            } else {
                console.log("Produk tidak memiliki harga coret");
            }

            //original price
            const originalPrice = await container.$(this.original_price_product);
            if (originalPrice) {
                const originalPriceElement = await originalPrice.textContent();
                var original_price_int = parseInt(originalPriceElement.replace(/\D/g, ""));
                console.log("original price product : ", original_price_int);
            } else {
                console.log("Produk tidak memiliki original price");
            }
            
            //harga diubah oleh sales
            const hargaInisial = await container.$(this.harga_diubah_sales);
            if (hargaInisial) {
                const HargaInisialElement = await hargaInisial.textContent();
                
                var HargaInisial_int = parseInt(HargaInisialElement.replace(/\D/g, ""));
                console.log("harga inisial prodak (diubah oleh sales) : ", HargaInisial_int);
                expect(HargaInisial_int).toBe(Number(priceUpdate.product1))
            } else {
                console.log("Harga inisial prodak (diubah oleh sales) tidak ditemukan.");
            }
            
            //voucher per product
            const voucherElement = await container.$(this.discount_perproduct);
            if (voucherElement) {
                const discountPerproduct = await voucherElement.textContent();
                console.log("voucher product amount : ", discountPerproduct);
                var discountPerproduct_int = parseInt(discountPerproduct.replace(/\D/g, ""));
                expect(discountPerproduct_int.toString()).toEqual(OrderData.voucherAmount);
            } else {
                console.log("Produk tidak memiliki voucher per product");
            }

            //promo per product
            const promoElement = await container.$(this.detail_promo_per_product_price);
            if (promoElement) {
                const promoProduct = await promoElement.textContent();
                console.log("promo product amount : ", promoProduct);
                var promoProduct_int = parseInt(promoProduct.replace(/\D/g, ""));
                expect(promoProduct_int).toBe(ProductData.discount_perproduct1)       
            } else {
                console.log("Produk tidak memiliki promo per product");
            }
            
            //checking total price per product
            if (testIdValues.hasOwnProperty(this.total_payment_perproduct)) {
                const totalPaymentPerproduct = testIdValues[this.total_payment_perproduct]
                console.log("total payment produk :", totalPaymentPerproduct);
                var totalPaymentPerproduct_int = parseInt(totalPaymentPerproduct.replace(/\D/g, ""));
                expect(parseInt(totalPaymentPerproduct_int)).toEqual(ProductData.initial_price_product1);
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
        const subtotal_harga_number = subtotal_harga.replace(/\D/g, "");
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
        const total_diskon_voucher = this.page.locator(this.total_diskon_voucher_in_list + ' >> nth=0');
        const isVoucherVisible = await total_diskon_voucher.isVisible();
        if (isVoucherVisible) {
            const diskon_voucher = await total_diskon_voucher.textContent();
            const diskon_voucher_number = diskon_voucher.replace(/\D/g, "");
            console.log("Diskon Voucher in detail: " + diskon_voucher_number);
            expect(diskon_voucher_number).toEqual(OrderData.voucherAmount);

            const voucher_code = await this.page.textContent(this.voucher_code_in_list);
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

        if (OrderData.coureer_fee > 0) {
            const ongkos_kirim = await this.page.textContent(this.ongkos_kirim_in_detail);
            const ongkos_kirim_number = ongkos_kirim.replace(/\D/g, "");
            console.log("Ongkos Kirim in detail: " + ongkos_kirim);
            expect(ongkos_kirim_number).toEqual(OrderData.coureer_fee);
        } else {
            console.log("Transaction does not have ongkos kirim");
            expect(this.ongkos_kirim_in_detail).toEqual('Rp0');
        }
    }

    async userValidateTotalPembayaranInSalesAppsDetail(OrderData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateTotalPembayaranInSalesAppsDetail-----");
        console.log("=========================================");
        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });

        const total_pembayaran = await this.page.textContent(this.total_pembayaran_in_detail);
        const total_pembayaran_number = total_pembayaran.replace(/\D/g, "");
        console.log("Total Pembayaran in detail: " + total_pembayaran);
        expect(total_pembayaran_number).toEqual(OrderData.total_price);
    }
}

module.exports = { salesAppsPesananPage };
