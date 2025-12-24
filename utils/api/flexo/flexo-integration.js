const { expect } = require("@playwright/test");

class FlexoIntegration {
    constructor(apiContext) {
        this.apiContext = apiContext;
        
    }

    // buat async fungsi untuk hit api dengan kredensial 
    async verifyFlexoConnection(flexo_config) {

        console.log("--------------------------------------------------");
        console.log("Try and Verify Connection to Flexo");
        console.log("--------------------------------------------------");

        // endpoint untuk verify connection
        //let endpoint = flexo_config.host + '/api/Stock/' + flexo_config.shop_code;
        let endpoint = flexo_config.host + '/api/Stock/' + flexo_config.shop_code + '/' + flexo_config.sku_id;
        //let endpoint = `${flexo_config.host}/api/Status/${flexo_config.connector_sales_id}8299`;

        // buat basic auth header
        const basicAuth = 'Basic ' + Buffer
            .from(`${flexo_config.username}:${flexo_config.password}`)
            .toString('base64');

        // timeout dan retry count
        const timeout = 60000; // 10 detik
        const maxRetries = 3;
        let attempt = 0;

        // loop retry
        while (attempt < maxRetries) {
            try {
                console.log(`[Flexo] Attempt ${attempt + 1} hitting ${endpoint}`);

                const response = await this.apiContext.get(endpoint, {
                    headers: {
                        'Authorization': basicAuth,
                        'Accept': 'application/json'
                    },
                    timeout
                });

                const status = response.status();

                // Case: Auth Fail → langsung stop, ga perlu retry
                if (status === 401 || status === 403) {
                    throw new Error(`Flexo Auth Failed: HTTP ${status}`);
                }

                // Case: Success
                if (status >= 200 && status < 300) {
                    let json;
                    try {
                        json = await response.json();
                    } catch (_) {
                        json = null;
                    }

                    if (!json || (Array.isArray(json) && json.length === 0)) {
                        throw new Error("Flexo connection OK but body empty.");
                    }

                    console.log("[Flexo] Connection & auth verified.");

                    return true;
                }

                // Case: Server error → retry
                if ([500, 502, 503].includes(status)) {
                    console.log(`[Flexo] Server error ${status}. Retrying...`);
                    attempt++;
                    continue;
                }

                // 
                if ([522, 524].includes(status)) {
                    throw new Error('[Flexo] BLOCKED - Flexo API unreachable (HTTP ${status})');
                }


                // Unexpected Status
                throw new Error(`Unexpected status code: ${status}`);

            } catch (err) {
                attempt++;

                if (attempt >= maxRetries) {
                    console.error("[Flexo] Connection failed:", err.message);
                    throw err;
                }

                console.log(`[Flexo] Error: ${err.message}. Retrying...`);
            }
        }
        return false;
    }

    async getLuxcrimeOrderStatusAndData(flexo_config, flexo_response_data, successOrderData) {

        console.log("--------------------------------------------------");
        console.log("Get Order Status and Data from Flexo");
        console.log("--------------------------------------------------");

        // define endpoint
        let endpoint = `${flexo_config.host}/api/Status/${flexo_config.connector_sales_id}${successOrderData.meta.orderNumber}`;
        console.log(`[Flexo] Hitting endpoint: ${endpoint}`);

        // buat basic auth header
        const basicAuth = 'Basic ' + Buffer
            .from(`${flexo_config.username}:${flexo_config.password}`)
            .toString('base64');
        
        try {
            // hit api untuk ambil order status dan data
            const response = await this.apiContext.get(endpoint, {
                headers: {
                    'Authorization': basicAuth,
                    'Accept': 'application/json'
                }
            })

            // pastikan status > 2xx dan < 3xx
            if (response.status() < 200 || response.status() >= 300) {
                throw new Error(`Unexpected status code: HTTP ${response.status()}`);
            }

            // parse response ke json
            const json = await response.json();
            
            // pastikan salesOrder ada di response
            if (!json.salesOrder) {
                throw new Error("salesOrder not found in Flexo response.");
            }

            // ambil bagian salesOrder dari response
            const salesOrder = json.salesOrder;

            const salesOrderLines = Array.isArray(salesOrder.salesOrderLines)
                ? salesOrder.salesOrderLines
                : [];

            // ambil item berdasarkan lineNum
            const mainItemLine = salesOrderLines.find(line => line.lineNum === 1);
            const freeItemLine = salesOrderLines.find(line => line.lineNum === 2);

            // formar data yang mau di-return
            const formattedOrderData = {
                orderMeta: {
                    orderId: salesOrder.salesOrderId,
                    connectorSalesId: json.connector_sales_id,
                    status: salesOrder.orderStatus,
                    reason: salesOrder.importLog,
                    orderDate: json.order_status_date
                },

                orderItem: {
                    firstItem: mainItemLine ? (mainItemLine.itemName) : null,
                    qtyFirstItem: mainItemLine ? (mainItemLine.qtyOrder) : 0,
                    freeItem: freeItemLine ? (freeItemLine.itemName) : null,
                    qtyFreeItem: freeItemLine ? (freeItemLine.qtyOrder) : 0
                },

                delivery: {
                    name: salesOrder.deliveryName,
                    address: salesOrder.deliveryAddress,
                    province: salesOrder.deliveryProvince,
                    city: salesOrder.deliveryCity,
                    zipcode: salesOrder.deliveryZipCode,
                    area: salesOrder.deliveryArea,
                    extra: salesOrder.deliveryExtra,
                    deliveryMode: salesOrder.deliveryMode,
                    courier: salesOrder.transporterCode
                },

                customer: {
                    id: salesOrder.custId,
                    name: salesOrder.custName,
                    phone: salesOrder.custPhone1,
                    email: salesOrder.custEmail
                },

                payment: {
                    type: salesOrder.paymentType,
                    source: salesOrder.paymentSource,
                    date: salesOrder.paymentDate
                },

                totals: {
                    grandTotal: salesOrder.grandTotal,
                    totalToBePaid: salesOrder.totalToBePaid,
                    discount: salesOrder.orderDiscount
                },
            }

            console.log(`\n[Flexo] Formatted order data:`);
            console.log(JSON.stringify(formattedOrderData, null, 2));

            console.log(`[Flexo] Successfully got and formatted data for ${flexo_config.connector_sales_id}${successOrderData.meta.orderNumber}`);

            flexo_response_data.orderMeta = formattedOrderData.orderMeta;
            flexo_response_data.orderItem = formattedOrderData.orderItem;
            flexo_response_data.delivery = formattedOrderData.delivery;
            flexo_response_data.customer = formattedOrderData.customer;
            flexo_response_data.payment = formattedOrderData.payment;
            flexo_response_data.totals = formattedOrderData.totals;

        } catch (err) {
            throw new Error(`[Flexo] Failed to get order status and data: ${err.message}`);
        }
    }

    async validateLuxcrimeOrderDataFromFlexo(flexo_response_data, successOrderData) {
        console.log("--------------------------------------------------");
        console.log("Validate Order Data from Flexo");
        console.log("--------------------------------------------------");

        /* =======================
            Helper functions
        ======================= */

        const normalizeText = (text = '') =>
            text.toLowerCase().replace(/\s+/g, ' ').trim();

        const normalizePhone = (phone = '') =>
            phone.replace(/[^\d]/g, '');

        const extractLocalDateOnly = (dateInput) => {
            const date = new Date(dateInput);
            return [
                date.getFullYear(),
                String(date.getMonth() + 1).padStart(2, '0'),
                String(date.getDate()).padStart(2, '0')
            ].join('-');
        };

        const ORDER_STATUS_MAPPING = {
            processing: ['order accepted'],
            failed: ['cancelled'],
            cancelled: ['cancelled'],
            'pending payment': ['unpaid']
        };

        /* =======================
            Guard clauses
        ======================= */

        if (!successOrderData) {
            throw new Error("Order Data from UI is missing");
        }

        if (!flexo_response_data) {
            throw new Error("Flexo Response is missing");
        }

        /* =======================
            META VALIDATION
        ======================= */

        console.log('[VALIDATION] Order Number');

        const uiOrderNumber = normalizeText(successOrderData.meta.orderNumber);
        const flexoConnectorId = normalizeText(flexo_response_data.orderMeta.connectorSalesId);

        console.log(`UI Order Number     : ${uiOrderNumber}`);
        console.log(`Flexo Connector ID  : ${flexoConnectorId}`);

        expect(flexoConnectorId).toContain(uiOrderNumber);
        console.log('✔ Order number matched\n');

        /* =======================
            STATUS VALIDATION
        ======================= */

        console.log('[VALIDATION] Order Status');

        const uiStatus = normalizeText(successOrderData.meta.orderStatus);
        const flexoStatus = normalizeText(flexo_response_data.orderMeta.status);

        console.log(`UI Status    : ${uiStatus}`);
        console.log(`Flexo Status : ${flexoStatus}`);

        const expectedFlexoStatuses = ORDER_STATUS_MAPPING[uiStatus];

        if (!expectedFlexoStatuses) {
            throw new Error(
                `[VALIDATION] No Flexo status mapping defined for UI status: ${uiStatus}`
            );
        }

        if (!expectedFlexoStatuses.includes(flexoStatus)) {
            throw new Error(
                `[VALIDATION] Order status mismatch.
                UI Status        : ${uiStatus}
                Flexo Status     : ${flexoStatus}
                Expected Flexo   : ${expectedFlexoStatuses.join(', ')}`
            );
        }

        console.log('✔ Order status mapping is valid\n');

        /* =======================
            ORDER DATE VALIDATION
        ======================= */

        console.log('[VALIDATION] Order Date');

        const uiOrderDate = extractLocalDateOnly(successOrderData.meta.orderDate);
        const flexoOrderDate = extractLocalDateOnly(flexo_response_data.orderMeta.orderDate);

        console.log(`UI Order Date     : ${uiOrderDate}`);
        console.log(`Flexo Order Date  : ${flexoOrderDate}`);

        expect(flexoOrderDate).toBe(uiOrderDate);
        console.log('✔ Order date matched\n');

        /* =======================
            ORDER ITEM VALIDATION
        ======================= */

        console.log('[VALIDATION] Order Items');

        // ---------- FIRST ITEM ----------
        console.log('• First Item');

        console.log(`UI Item Name     : ${successOrderData.orderItem.firstItem}`);
        console.log(`Flexo Item Name  : ${flexo_response_data.orderItem.firstItem}`);

        expect(
            normalizeText(flexo_response_data.orderItem.firstItem)
        ).toBe(
            normalizeText(successOrderData.orderItem.firstItem)
        );

        console.log(`UI Qty           : ${successOrderData.orderItem.qtyFirstItem}`);
        console.log(`Flexo Qty        : ${flexo_response_data.orderItem.qtyFirstItem}`);

        expect(
            flexo_response_data.orderItem.qtyFirstItem
        ).toBe(
            successOrderData.orderItem.qtyFirstItem
        );

        console.log('✔ First item name & quantity matched\n');

        // ---------- FREE ITEM ----------
        console.log('• Free Item');

        console.log(`UI Item Name     : ${successOrderData.orderItem.freeItem}`);
        console.log(`Flexo Item Name  : ${flexo_response_data.orderItem.freeItem}`);

        expect(
            normalizeText(flexo_response_data.orderItem.freeItem)
        ).toBe(
            normalizeText(successOrderData.orderItem.freeItem)
        );

        console.log(`UI Qty           : ${successOrderData.orderItem.qtyFreeItem}`);
        console.log(`Flexo Qty        : ${flexo_response_data.orderItem.qtyFreeItem}`);

        expect(
            flexo_response_data.orderItem.qtyFreeItem
        ).toBe(
            successOrderData.orderItem.qtyFreeItem
        );

        console.log('✔ Free item name & quantity matched\n');


        /* =======================
            DELIVERY VALIDATION
        ======================= */

        console.log('[VALIDATION] Delivery Information');

        console.log(`UI Address     : ${successOrderData.delivery.address}`);
        console.log(`Flexo Address  : ${flexo_response_data.delivery.address}`);

        expect(
            normalizeText(flexo_response_data.delivery.address)
        ).toContain(
            normalizeText(successOrderData.delivery.address)
        );

        console.log('✔ Delivery address matched');

        console.log(`UI Courier     : ${successOrderData.delivery.courier}`);
        console.log(`Flexo Courier  : ${flexo_response_data.delivery.courier}`);

        expect(
            normalizeText(flexo_response_data.delivery.courier)
        ).toBe(
            normalizeText(successOrderData.delivery.courier)
        );

        console.log('✔ Delivery courier matched\n');

        /* =======================
            CUSTOMER VALIDATION
        ======================= */

        console.log('[VALIDATION] Customer Information');

        console.log(`UI Name     : ${successOrderData.customer.name}`);
        console.log(`Flexo Name  : ${flexo_response_data.customer.name}`);

        expect(
            normalizeText(flexo_response_data.customer.name)
        ).toBe(
            normalizeText(successOrderData.customer.name)
        );

        console.log('✔ Customer name matched');

        console.log(`UI Phone     : ${successOrderData.customer.phone}`);
        console.log(`Flexo Phone  : ${flexo_response_data.customer.phone}`);

        expect(
            normalizePhone(flexo_response_data.customer.phone)
        ).toContain(
            normalizePhone(successOrderData.customer.phone)
        );

        console.log('✔ Customer phone matched');

        console.log(`UI Email     : ${successOrderData.customer.email}`);
        console.log(`Flexo Email  : ${flexo_response_data.customer.email}`);

        expect(
            normalizeText(flexo_response_data.customer.email)
        ).toBe(
            normalizeText(successOrderData.customer.email)
        );

        console.log('✔ Customer email matched\n');

        /* =======================
            TOTALS VALIDATION
        ======================= */

        console.log('[VALIDATION] Order Totals');

        console.log(`UI Subtotal        : ${successOrderData.totals.subtotal}`);
        console.log(`Flexo Grand Total  : ${flexo_response_data.totals.grandTotal}`);

        expect(
            flexo_response_data.totals.grandTotal
        ).toBe(
            successOrderData.totals.subtotal
        );

        console.log('✔ Subtotal / grand total matched\n');

        console.log(`UI Total           : ${successOrderData.totals.total}`);
        console.log(`Flexo Total Pay    : ${flexo_response_data.totals.totalToBePaid}`);

        expect(
            flexo_response_data.totals.totalToBePaid
        ).toBe(
            successOrderData.totals.total
        );

        console.log('✔ Total to be paid matched\n');

        console.log('✅ ALL FLEXO ORDER VALIDATIONS PASSED');

    }

    //MELAKA FUNCTIONS
    async getMelakaOrderStatusAndData(flexo_config, flexo_response_data, successOrderData, OrderData) {
        
        console.log("--------------------------------------------------");
        console.log("Get Order Status and Data from Flexo");
        console.log("--------------------------------------------------");
        // define endpoint
        
        const ref = `${flexo_config.connector_sales_id}/${OrderData.current_date}/${successOrderData.meta.orderNumber}`;
        let endpoint = `${flexo_config.host}/api/Status/${encodeURIComponent(ref)}`;

        console.log(`[Flexo] Hitting endpoint: ${endpoint}`);

        // buat basic auth header
        const basicAuth = 'Basic ' + Buffer
            .from(`${flexo_config.username}:${flexo_config.password}`)
            .toString('base64');
        
        try {
            // hit api untuk ambil order status dan data
            const response = await this.apiContext.get(endpoint, {
                headers: {
                    'Authorization': basicAuth,
                    'Accept': 'application/json'
                }
            })

            // pastikan status > 2xx dan < 3xx
            if (response.status() < 200 || response.status() >= 300) {
                throw new Error(`Unexpected status code: HTTP ${response.status()}`);
            }

            // parse response ke json
            const json = await response.json();
            
            // pastikan salesOrder ada di response
            if (!json.salesOrder) {
                throw new Error("salesOrder not found in Flexo response.");
            }

            // ambil bagian salesOrder dari response
            const salesOrder = json.salesOrder;

            const salesOrderLines = Array.isArray(salesOrder.salesOrderLines)
                ? salesOrder.salesOrderLines
                : [];

            // ambil item berdasarkan lineNum
            const mainItemLine = salesOrderLines.find(line => line.lineNum === 1);
            const secondItemLine = salesOrderLines.find(line => line.lineNum === 2);

            // formar data yang mau di-return
            const formattedOrderData = {
                orderMeta: {
                    orderId: salesOrder.salesOrderId,
                    connectorSalesId: json.connector_sales_id,
                    status: salesOrder.orderStatus,
                    reason: salesOrder.importLog,
                    orderDate: json.order_status_date
                },

                orderItem: {
                    firstItem: mainItemLine ? (mainItemLine.itemName) : null,
                    qtyFirstItem: mainItemLine ? (mainItemLine.qtyOrder) : 0,
                    skuFirstItem: mainItemLine ? (mainItemLine.itemSku) : null,

                    secondItem: secondItemLine ? (secondItemLine.itemName) : null,
                    qtySecondItem: secondItemLine ? (secondItemLine.qtyOrder) : 0,
                    skuSecondItem: secondItemLine ? (secondItemLine.itemSku) : null,
                },

                delivery: {
                    name: salesOrder.deliveryName,
                    address: salesOrder.deliveryAddress,
                    zipcode: salesOrder.deliveryZipCode
                },

                customer: {
                    id: salesOrder.custId,
                    name: salesOrder.custName,
                    phone: salesOrder.custPhone1,
                },

                payment: {
                    type: salesOrder.paymentType,
                    source: salesOrder.paymentSource,
                    date: salesOrder.paymentDate
                }
            }

            console.log(`\n[Flexo] Formatted order data:`);
            console.log(JSON.stringify(formattedOrderData, null, 2));

            console.log(`[Flexo] Successfully got and formatted data for ${flexo_config.connector_sales_id}${successOrderData.meta.orderNumber}`);

            flexo_response_data.orderMeta = formattedOrderData.orderMeta;
            flexo_response_data.orderItem = formattedOrderData.orderItem;
            flexo_response_data.delivery = formattedOrderData.delivery;
            flexo_response_data.customer = formattedOrderData.customer;
            flexo_response_data.payment = formattedOrderData.payment;

        } catch (err) {
            throw new Error(`[Flexo] Failed to get order status and data: ${err.message}`);
        }
    }

    async validateMelakaOrderDataFromFlexo(flexo_response_data, successOrderData) {
        console.log("--------------------------------------------------");
        console.log("Validate Order Data from Flexo");
        console.log("--------------------------------------------------");

        /* =======================
            Helper functions
        ======================= */

        const normalizeText = (text = '') =>
            text.toLowerCase().replace(/\s+/g, ' ').trim();

        const normalizePhone = (phone = '') =>
            phone.replace(/[^\d]/g, '');

        const extractLocalDateOnly = (dateInput) => {
            const date = new Date(dateInput);
            return [
                date.getFullYear(),
                String(date.getMonth() + 1).padStart(2, '0'),
                String(date.getDate()).padStart(2, '0')
            ].join('-');
        };

        const ORDER_STATUS_MAPPING = {
            'menunggu persetujuan' : ['unpaid'],
            'sudah dibayar': ['order accepted'],
            'pesanan ditolak': ['cancelled'],
            'batal': ['cancelled']
        };

        const PAYMENT_TYPE_MAPPING = {
            'pembayaran tunai': ['cash'],
            'bank transfer (pengecekan manual)': ['bank_transfer']
        };

        /* =======================
            Guard clauses
        ======================= */

        if (!successOrderData) {
            throw new Error("Order Data from UI is missing");
        }

        if (!flexo_response_data) {
            throw new Error("Flexo Response is missing");
        }

        /* =======================
            META VALIDATION
        ======================= */

        console.log('[VALIDATION] Order Number');

        const uiOrderNumber = normalizeText(successOrderData.meta.orderNumber);
        const flexoConnectorId = normalizeText(flexo_response_data.orderMeta.connectorSalesId);

        console.log(`UI Order Number     : ${uiOrderNumber}`);
        console.log(`Flexo Connector ID  : ${flexoConnectorId}`);

        expect(flexoConnectorId).toContain(uiOrderNumber);
        console.log('✔ Order number matched\n');

        /* =======================
            STATUS VALIDATION
        ======================= */

        console.log('[VALIDATION] Order Status');

        const uiStatus = normalizeText(successOrderData.meta.orderStatus);
        const flexoStatus = normalizeText(flexo_response_data.orderMeta.status);

        console.log(`UI Status    : ${uiStatus}`);
        console.log(`Flexo Status : ${flexoStatus}`);

        const expectedFlexoStatuses = ORDER_STATUS_MAPPING[uiStatus];

        if (!expectedFlexoStatuses) {
            throw new Error(
                `[VALIDATION] No Flexo status mapping defined for UI status: ${uiStatus}`
            );
        }

        if (!expectedFlexoStatuses.includes(flexoStatus)) {
            throw new Error(
                `[VALIDATION] Order status mismatch.
                UI Status        : ${uiStatus}
                Flexo Status     : ${flexoStatus}
                Expected Flexo   : ${expectedFlexoStatuses.join(', ')}`
            );
        }

        console.log('✔ Order status mapping is valid\n');

        /* =======================
            ORDER DATE VALIDATION
        ======================= */

        console.log('[VALIDATION] Order Date');

        const uiOrderDate = extractLocalDateOnly(successOrderData.meta.orderDate);
        const flexoOrderDate = extractLocalDateOnly(flexo_response_data.orderMeta.orderDate);

        console.log(`UI Order Date     : ${uiOrderDate}`);
        console.log(`Flexo Order Date  : ${flexoOrderDate}`);

        expect(flexoOrderDate).toBe(uiOrderDate);
        console.log('✔ Order date matched\n');

        /* =======================
            ORDER ITEM VALIDATION
        ======================= */

        console.log('[VALIDATION] Order Items');

        const uiItems = [];
        const flexoItems = [];

        // ---------- FIRST ITEM ----------
        if (successOrderData.orderItem.firstItem) {
            uiItems.push({
                name: successOrderData.orderItem.firstItem,
                sku: successOrderData.orderItem.skuFirstItem,
                qty: successOrderData.orderItem.qtyFirstItem
            });

            flexoItems.push({
                name: flexo_response_data.orderItem.firstItem,
                qty: flexo_response_data.orderItem.qtyFirstItem
            });
        }

        // ---------- SECOND ITEM ----------
        if (successOrderData.orderItem.secondItem) {
            uiItems.push({
                name: successOrderData.orderItem.secondItem,
                sku: successOrderData.orderItem.skuSecondItem,
                qty: successOrderData.orderItem.qtySecondItem
            });

            flexoItems.push({
                name: flexo_response_data.orderItem.secondItem,
                qty: flexo_response_data.orderItem.qtySecondItem
            });
        }

        // ---------- VALIDATION ----------
        expect(flexoItems.length).toBe(uiItems.length);

        uiItems.forEach((uiItem, index) => {
            const flexoItem = flexoItems[index];

            console.log(`• Item ${index + 1}`);
            console.log(`\n• Item ${index + 1}`);
            console.log(`UI Name  : ${uiItem.name}`);
            console.log(`UI SKU   : ${uiItem.sku}`);
            console.log(`UI Qty   : ${uiItem.qty}`);

            console.log(`Flexo Name : ${flexoItem.name}`);
            console.log(`Flexo Qty  : ${flexoItem.qty}`);

            const expectedItem = `${uiItem.name} ${uiItem.sku}`;

            expect(normalizeText(flexoItem.name))
                .toBe(normalizeText(expectedItem));

            expect(flexoItem.qty).toBe(uiItem.qty);
        });


        console.log('✔ First item name & quantity matched\n');

        /* =======================
            DELIVERY VALIDATION
        ======================= */

        console.log('[VALIDATION] Delivery Information');

        // ---------- ADDRESS ----------
        console.log(`UI Address     : ${successOrderData.delivery.address}`);
        console.log(`Flexo Address  : ${flexo_response_data.delivery.address}`);

        expect(
            normalizeText(flexo_response_data.delivery.address)
        ).toContain(
            normalizeText(successOrderData.delivery.address)
        );
        console.log('✔ Delivery address matched');
    
        // ---------- ZIP CODE ----------
        console.log('[VALIDATION] Zip Code Information');

        console.log(`UI Zip Code     : ${successOrderData.delivery.zipCode}`);
        console.log(`Flexo Zip Code  : ${flexo_response_data.delivery.zipcode}`);

        expect(
            normalizeText(flexo_response_data.delivery.zipcode)
        ).toContain(
            normalizeText(successOrderData.delivery.zipCode)
        );

        console.log('✔ Zip Code matched');


         /* =======================
            PAYMENT VALIDATION
        ======================= */

        console.log('[VALIDATION] Payment Type');

        const uiPaymentType = normalizeText(successOrderData.payment.type);
        const flexoPaymentType = normalizeText(flexo_response_data.payment.type);

        console.log(`UI Payment Type    : ${uiPaymentType}`);
        console.log(`Flexo Payment Type : ${flexoPaymentType}`);
        
        const expectedFlexoPayment = PAYMENT_TYPE_MAPPING[uiPaymentType];

        if (!expectedFlexoPayment) {
            throw new Error(
                `[VALIDATION] No Flexo payment type defined for UI payment type: ${uiPaymentType}`
            );
        }

        if (!expectedFlexoPayment.includes(flexoPaymentType)) {
            throw new Error(
                `[VALIDATION] Order payment type mismatch.
                UI Payment Type        : ${uiPaymentType}
                Flexo Payment Type     : ${flexoPaymentType}
                Expected Flexo   : ${expectedFlexoPayment.join(', ')}`
            );
        }

        console.log('✔ Payment type mapping is valid\n');

        /* =======================
            CUSTOMER VALIDATION
        ======================= */

        console.log('[VALIDATION] Customer Information');

        console.log(`UI Name     : ${successOrderData.customer.name}`);
        console.log(`Flexo Name  : ${flexo_response_data.customer.name}`);

        expect(
            normalizeText(flexo_response_data.customer.name)
        ).toBe(
            normalizeText(successOrderData.customer.name)
        );

        console.log('✔ Customer name matched');

        console.log(`UI Phone     : ${successOrderData.customer.phone}`);
        console.log(`Flexo Phone  : ${flexo_response_data.customer.phone}`);

        expect(
            normalizePhone(flexo_response_data.customer.phone)
        ).toContain(
            normalizePhone(successOrderData.customer.phone)
        );

        console.log('✔ Customer phone matched');

        console.log('✅ ALL FLEXO ORDER VALIDATIONS PASSED');

    }
    
}

module.exports = { FlexoIntegration };