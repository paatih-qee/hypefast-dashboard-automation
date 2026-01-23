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

        // Add config validation
        if (!flexo_config.username || !flexo_config.password) {
            throw new Error("[Flexo] Missing username or password in flexo_config");
        }

        // endpoint untuk verify connection
        let endpoint = `${flexo_config.host}/api/Stock/${flexo_config.shop_code}`;

        // buat basic auth header
        const basicAuth = 'Basic ' + Buffer
            .from(`${flexo_config.username}:${flexo_config.password}`)
            .toString('base64');

        console.log(`[Flexo] Using endpoint: ${endpoint}`);
        console.log(`[Flexo] Using username: ${flexo_config.username}`);
        console.log(`[Flexo] Auth header length: ${basicAuth.length}`);

        // timeout dan retry count
        const timeout = 60000;
        const maxRetries = 3;
        let attempt = 0;

        // loop retry
        while (attempt < maxRetries) {
            try {
                console.log(`[Flexo] Attempt ${attempt + 1} hitting ${endpoint}`);

                const response = await this.apiContext.get(endpoint, {
                    headers: {
                        'Authorization': basicAuth,
                        'Accept': 'application/json',
                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
                    },
                    timeout
                });

                const status = response.status();

                // Case: Cloudflare Challenge → provide specific error
                if (status === 403) {
                    const responseText = await response.text().catch(() => 'Unable to read response');
                    
                    if (responseText.includes('Just a moment') || responseText.includes('cloudflare') || responseText.includes('__cf_chl_opt')) {
                        console.error(`[Flexo] BLOCKED by Cloudflare protection`);
                        console.error(`[Flexo] The API endpoint is protected by Cloudflare`);
                        console.error(`[Flexo] Contact API provider to whitelist your IP or disable challenge`);
                        throw new Error(`Flexo API is protected by Cloudflare - Cannot bypass programmatically`);
                    }
                    
                    // Regular 403 auth error
                    console.error(`[Flexo] Auth failed with status ${status}`);
                    console.error(`[Flexo] Response: ${responseText}`);
                    console.error(`[Flexo] Check credentials for user: ${flexo_config.username}`);
                    console.error(`[Flexo] Check permissions for endpoint: ${endpoint}`);
                    throw new Error(`Flexo Auth Failed: HTTP ${status} - Check credentials and permissions`);
                }

                // Case: Auth Fail → provide more details
                if (status === 401) {
                    const responseText = await response.text().catch(() => 'Unable to read response');
                    console.error(`[Flexo] Auth failed with status ${status}`);
                    console.error(`[Flexo] Response: ${responseText}`);
                    console.error(`[Flexo] Check credentials for user: ${flexo_config.username}`);
                    console.error(`[Flexo] Check permissions for endpoint: ${endpoint}`);
                    throw new Error(`Flexo Auth Failed: HTTP ${status} - Check credentials and permissions`);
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
                        console.log("[Flexo] Warning: Flexo connection OK but body empty.");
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

                if ([522, 524].includes(status)) {
                    throw new Error(`[Flexo] BLOCKED - Flexo API unreachable (HTTP ${status})`);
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

    async getLuxcrimeOrderStatusAndData(flexo_config, flexo_response_data, success_order_data) {

        console.log("--------------------------------------------------");
        console.log("Get Order Status and Data from Flexo");
        console.log("--------------------------------------------------");

        // define endpoint
        let endpoint = `${flexo_config.host}/api/Status/${flexo_config.connector_sales_id}${success_order_data.meta.order_number}`;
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

            // Sort by lineNum to ensure correct order
            salesOrderLines.sort((a, b) => a.lineNum - b.lineNum);

            // Dynamically build order items
            const orderItemsData = {};
            salesOrderLines.forEach((line, index) => {
                const itemIndex = index + 1;
                orderItemsData[`item_name_${itemIndex}`] = line.itemName || null;
                orderItemsData[`qty_item_${itemIndex}`] = line.qtyOrder || 0;
            });

            // formar data yang mau di-return
            const formattedOrderData = {
                orderMeta: {
                    orderId: salesOrder.salesOrderId,
                    connectorSalesId: json.connector_sales_id,
                    status: salesOrder.orderStatus,
                    reason: salesOrder.importLog,
                    orderDate: json.order_status_date
                },

                orderItem: orderItemsData,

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

            console.log(`[Flexo] Successfully got and formatted data for ${flexo_config.connector_sales_id}${success_order_data.meta.order_number}`);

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

    async validateLuxcrimeOrderDataFromFlexo(flexo_response_data, success_order_data) {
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

        if (!success_order_data) {
            throw new Error("Order Data from UI is missing");
        }

        if (!flexo_response_data) {
            throw new Error("Flexo Response is missing");
        }

        /* =======================
            META VALIDATION
        ======================= */

        console.log('[VALIDATION] Order Number');

        const uiOrderNumber = normalizeText(success_order_data.meta.order_number);
        const flexoConnectorId = normalizeText(flexo_response_data.orderMeta.connectorSalesId);

        console.log(`UI Order Number     : ${uiOrderNumber}`);
        console.log(`Flexo Connector ID  : ${flexoConnectorId}`);

        expect(flexoConnectorId).toContain(uiOrderNumber);
        console.log('✔ Order number matched\n');

        /* =======================
            STATUS VALIDATION
        ======================= */

        console.log('[VALIDATION] Order Status');

        const uiStatus = normalizeText(success_order_data.meta.order_status);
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

        const uiOrderDate = extractLocalDateOnly(success_order_data.meta.order_date);
        const flexoOrderDate = extractLocalDateOnly(flexo_response_data.orderMeta.orderDate);

        console.log(`UI Order Date     : ${uiOrderDate}`);
        console.log(`Flexo Order Date  : ${flexoOrderDate}`);

        expect(flexoOrderDate).toBe(uiOrderDate);
        console.log('✔ Order date matched\n');

        /* =======================
            ORDER ITEM VALIDATION
        ======================= */

        console.log('[VALIDATION] Order Items');

        // Get all UI items dynamically
        const uiItemKeys = Object.keys(success_order_data.order_item).filter(key => key.startsWith('item_name_'));
        const uiItemCount = uiItemKeys.length;

        // Get all Flexo items dynamically
        const flexoItemKeys = Object.keys(flexo_response_data.orderItem).filter(key => key.startsWith('item_name_'));
        const flexoItemCount = flexoItemKeys.length;

        console.log(`UI Item Count: ${uiItemCount}, Flexo Item Count: ${flexoItemCount}`);

        // Validate item count matches
        expect(flexoItemCount).toBe(uiItemCount);

        // Validate each item
        for (let i = 1; i <= uiItemCount; i++) {
            console.log(`\n• Item ${i}`);

            const uiItemName = success_order_data.order_item[`item_name_${i}`];
            const uiItemQty = success_order_data.order_item[`qty_item_${i}`];
            const flexoItemName = flexo_response_data.orderItem[`item_name_${i}`];
            const flexoItemQty = flexo_response_data.orderItem[`qty_item_${i}`];

            console.log(`UI Item Name     : ${uiItemName}`);
            console.log(`Flexo Item Name  : ${flexoItemName}`);

            expect(
                normalizeText(flexoItemName)
            ).toContain(
                normalizeText(uiItemName)
            );

            console.log(`UI Qty           : ${uiItemQty}`);
            console.log(`Flexo Qty        : ${flexoItemQty}`);

            expect(flexoItemQty).toBe(uiItemQty);

            console.log(`✔ Item ${i} name & quantity matched`);
        }

        console.log('');


        /* =======================
            DELIVERY VALIDATION
        ======================= */

        console.log('[VALIDATION] Delivery Information');

        console.log(`UI Address     : ${success_order_data.delivery.address}`);
        console.log(`Flexo Address  : ${flexo_response_data.delivery.address}`);

        expect(
            normalizeText(flexo_response_data.delivery.address)
        ).toContain(
            normalizeText(success_order_data.delivery.address)
        );

        console.log('✔ Delivery address matched');

        console.log(`UI Courier     : ${success_order_data.delivery.courier}`);
        console.log(`Flexo Courier  : ${flexo_response_data.delivery.courier}`);

        expect(
            normalizeText(flexo_response_data.delivery.courier)
        ).toBe(
            normalizeText(success_order_data.delivery.courier)
        );

        console.log('✔ Delivery courier matched\n');

        /* =======================
            CUSTOMER VALIDATION
        ======================= */

        console.log('[VALIDATION] Customer Information');

        console.log(`UI Name     : ${success_order_data.customer.name}`);
        console.log(`Flexo Name  : ${flexo_response_data.customer.name}`);

        expect(
            normalizeText(flexo_response_data.customer.name)
        ).toBe(
            normalizeText(success_order_data.customer.name)
        );

        console.log('✔ Customer name matched');

        console.log(`UI Phone     : ${success_order_data.customer.phone}`);
        console.log(`Flexo Phone  : ${flexo_response_data.customer.phone}`);

        expect(
            normalizePhone(flexo_response_data.customer.phone)
        ).toContain(
            normalizePhone(success_order_data.customer.phone)
        );

        console.log('✔ Customer phone matched');

        console.log(`UI Email     : ${success_order_data.customer.email}`);
        console.log(`Flexo Email  : ${flexo_response_data.customer.email}`);

        expect(
            normalizeText(flexo_response_data.customer.email)
        ).toBe(
            normalizeText(success_order_data.customer.email)
        );

        console.log('✔ Customer email matched\n');

        /* =======================
            TOTALS VALIDATION
        ======================= */

        console.log('[VALIDATION] Order Totals');

        console.log(`UI Subtotal        : ${success_order_data.totals.subtotal}`);
        console.log(`Flexo Grand Total  : ${flexo_response_data.totals.grandTotal}`);

        expect(
            flexo_response_data.totals.grandTotal
        ).toBe(
            success_order_data.totals.subtotal
        );

        console.log('✔ Subtotal / grand total matched\n');

        console.log(`UI Total           : ${success_order_data.totals.total}`);
        console.log(`Flexo Total Pay    : ${flexo_response_data.totals.totalToBePaid}`);

        expect(
            flexo_response_data.totals.totalToBePaid
        ).toBe(
            success_order_data.totals.total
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