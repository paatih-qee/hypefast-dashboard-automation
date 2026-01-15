const {test, request} = require('@playwright/test');
const {LuxcrimeD2C} = require('../../pages/d2c-luxcrime/LuxcrimeD2C');
const {FlexoIntegration} = require('../../utils/api/flexo/flexo-integration');

let luxcrimeD2C, luxcrimeHomePage, luxcrimeProductDetailPage, env, luxcrimeCartPage, luxcrimeCheckoutPage, luxcrimeOrderPaymentPage, luxcrimeOrderReceivedPage, flexoIntegration;

test.describe.configure({ mode: 'parallel' });
test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    luxcrimeD2C = new LuxcrimeD2C(page);
    luxcrimeHomePage = luxcrimeD2C.getLuxcrimeHomePage();
    luxcrimeProductDetailPage = luxcrimeD2C.getLuxcrimeProductDetailPage();
    luxcrimeCartPage = luxcrimeD2C.getLuxcrimeCartPage();
    luxcrimeCheckoutPage = luxcrimeD2C.getLuxcrimeCheckoutPage();
    luxcrimeOrderPaymentPage = luxcrimeD2C.getLuxcrimeOrderPaymentPage();
    luxcrimeOrderReceivedPage = luxcrimeD2C.getLuxcrimeOrderReceivedPage();
    const apiContext = await request.newContext();
    flexoIntegration = new FlexoIntegration(apiContext);

    env = process.env.ENV;
});

test('NON-LOGIN | STAGING-01 | BUYER AS A GUEST BUY A SINGLE PRODUCT ( tags:@d2cLuxcrime @luxcrime1 @luxcrimeNonLogin @luxcrimeNonLogin1)', async ({page})=>
{
    // ===== homepage related data =====
    const d2c_luxcrime_url = 'https://stg-luxcrime-staging.kinsta.cloud/'
    
    // ===== plp or pdp related data =====
    const product_data = {
        search: 'Luxcrime Perfecting Cover Cushion',
        name: 'Luxcrime Perfecting Cover Cushion – Velvet Matte SPF 50 PA ++',
        shade: 'C01', size: 'Normal'
    };

    const pdp_data = {
        product_name :'',
        productName2:'',
        productName3:'',
        Product_stock:'',
        Product_base_price:'',
        product_sku:'',
        qtt_value:''
    };
    
    // ===== cart related data =====
    const cart_item_data = {
        total_products: 0,
        product_1_name: '',
        product_1_price: 0,
        product_1_qty: 0,
        product_1_type: '',
        product_1_has_editable_quantity: false,
        product_1_has_free_info: false,
        product_1_has_cross_sell_signal: false

        // another products remain, but are not listed for brevity
    };

    const promotion = {
        diskon_ongkir : '',
        diskon_ongkir_value:'',
        voucher_name:'',
        voucher_value:'',
        has_cross_sell_promo: false,
        has_cross_sell_product_added: false
    }
    
    // ===== checkout related data =====
    const voucher_code = { code:'promolimapuluh', discountValue:'' };

    const buyer_data = {
        recipient_name: 'Arip Seluncur',
        email:'aripseluncur02@gmail.com',
        phone_number: '8123456789',
        kode_pos: '16120',
        address: 'Kota Ciseeng',
        comment:'oke deh'
    };

    const checkout_data = {
        sub_total_price : 0,
        total_price: 0,
        shipping_fee:'',
        cod_fee: 0,
        discount_cod: 0,
        total_voucher_value: 0,
        shipping_discount_value: 0
    };
    
    const checkout_item_data = {
        total_products: 0,
        product_1_name: '',
        product_1_qty: 0,
        product_1_subtotal: 0,
        product_1_type: '',
        product_1_base_price: 0,
        product_1_cart_position: 0,
        product_1_cart_match: false

        // another products remain, but are not listed for brevity
    };

    // ====== popup payment related data =====
    const popup_payment_item_data = {
        total_products: 0,
        product_1_name: '',
        product_1_qty: 0,
        product_1_base_price: 0,
        product_1_total_price: 0,
        product_1_type: '',
        product_1_cart_position: 0,
        product_1_cart_match: false

        // another products remain, but are not listed for brevity
    };

    const payment_metode = { metode:'VA', bank_name : 'BCA' }
    
    // ====== order received related data =====
    const success_order_data = {
        meta: {},
        order_item: {},
        delivery: {},
        customer: {},
        totals: {},
    }

    // ====== flexo related data ======
    const flexo_config = {
        host: process.env.FLEXO_HOST_STG,
        username: process.env.FLEXO_USERNAME_STG,
        password: process.env.FLEXO_PASSWORD_STG,
        shop_code: 'LUXCRIME',
        connector_sales_id: 'TESTING-WOO-LUXCRIME-',
        sku_id: 'LXC-0000434-2'
    };
    
    const flexo_response_data = {
        orderMeta: {},
        orderItem: {},
        delivery: {},
        customer: {},
        payment: {},
        totals: {}
    };

    // test steps
    test.slow();
    await luxcrimeHomePage.goToLuxcrimePage(d2c_luxcrime_url);
    await luxcrimeHomePage.userCloseBannerImageOnHomepage();

    await luxcrimeHomePage.userClickSearchIcon();
    await luxcrimeHomePage.userInputSearch(product_data);
    await luxcrimeHomePage.userChooseProduct(product_data);

    await luxcrimeProductDetailPage.userChooseVariantShade(product_data);
    await luxcrimeProductDetailPage.userChooseVariantSize(product_data);
    await luxcrimeProductDetailPage.userAddQttButton();
    await luxcrimeProductDetailPage.getAllData(pdp_data);
    await luxcrimeProductDetailPage.userClickTambahKeKeranjang(product_data, promotion);
    await luxcrimeProductDetailPage.userClickCartIcon();

    await luxcrimeCartPage.userCheckAllProductsInTheirCart(cart_item_data, promotion);
    // await luxcrimeCartPage.userCheckAppliedVoucherInCart(promotion);
    await luxcrimeCartPage.userClickCheckoutButton();

    // await luxcrimeCheckoutPage.userInputAndValidateVoucherInCheckout(voucher_code);
    await luxcrimeCheckoutPage.UserInputWilayahAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputEmail(buyer_data);
    await luxcrimeCheckoutPage.UserInputPhone(buyer_data);
    await luxcrimeCheckoutPage.UserInputRecipientName(buyer_data);
    await luxcrimeCheckoutPage.UserInputAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputComment(buyer_data);

    await luxcrimeCheckoutPage.userValidateAllProductsInCheckout(cart_item_data, checkout_item_data);
    await luxcrimeCheckoutPage.userCheckSelectedShippingCategory(checkout_data);
    // await luxcrimeCheckoutPage.userValidateVoucherInCheckout(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateShippingFee(checkout_data);
    await luxcrimeCheckoutPage.UserValidateSubTotalPrice(checkout_item_data, checkout_data);
    await luxcrimeCheckoutPage.userValidateTotalPrice(checkout_data);

    await luxcrimeCheckoutPage.userClickTNC();
    await luxcrimeCheckoutPage.userClickBayarSekarangButton();

    await luxcrimeOrderPaymentPage.userValidateAllProductsInPopupPayment(cart_item_data, popup_payment_item_data);
    await luxcrimeOrderPaymentPage.userClickProcessPaymentButton();
    await luxcrimeOrderPaymentPage.userChoosePaymentMetode(payment_metode);
    await luxcrimeOrderPaymentPage.userChooceBankPayment(payment_metode);
    await luxcrimeOrderPaymentPage.userClickPaymentSimulationButton();

    await luxcrimeOrderReceivedPage.userSeeSucessOrderPage();
    await luxcrimeOrderReceivedPage.getAllSuccessfulOrderDetails(success_order_data);

    // await flexoIntegration.verifyFlexoConnection(flexo_config);
    await flexoIntegration.getLuxcrimeOrderStatusAndData(flexo_config, flexo_response_data, success_order_data);
    await flexoIntegration.validateLuxcrimeOrderDataFromFlexo(flexo_response_data, success_order_data);

});

test('NON-LOGIN | PRODUCTION-01 | BUYER AS A GUEST BUY A SINGLE PRODUCT (tags: @d2cLuxcrime @luxcrimeProdNonLogin @luxcrimeProdNonLogin1)', async ({page})=>{

    // ====== homepage related data ======
    const d2c_luxcrime_url = 'https://luxcrime.com/'

    // ====== login related data ======
    const user_data = {
        username:'muhamad.fatih@freelance.hypefast.id',
        password:'Masuk123!'
    }

    // ====== plp or pdp related data ======
    const product_data = {
        search: 'Luxcrime Blur & Cover Two Way Cake Silk Glow',
        name: 'Luxcrime Blur & Cover Two Way Cake Silk Glow',
        shade: 'Buttercream',
        size: 'Normal Size',
    };

    const pdp_data = {
        product_name :'',
        productName2:'',
        productName3:'',
        Product_stock:'',
        Product_base_price:'',
        product_sku:'',
        qtt_value:''
    };

    // ====== cart related data ======
    const cart_item_data = {
        total_products: 0,
        product_1_name: '',
        product_1_price: 0,
        product_1_qty: 0,
        product_1_type: '',
        product_1_has_editable_quantity: false,
        product_1_has_free_info: false,
        product_1_has_cross_sell_signal: false
        // another products remain, but are not listed for brevity
    };

    const promotion = {
        diskon_ongkir : '',
        diskon_ongkir_value:'',
        voucher_name:'',
        voucher_value:'',
        has_cross_sell_promo: false,
        has_cross_sell_product_added: false
    };

    // ====== checkout related data ======
    const voucher_code = {code:'', discountValue:''}

    const buyer_data = {
        recipient_name: 'TEST-LUX-SDET-2025',
        email:'test-lux-sdet-2025@gmail.com',
        phone_number: '8123456789',
        kode_pos: '16120',
        address: 'Kota Ciseeng',
        comment:'ini untuk keperluan TESTING yaaa'
    };
    
    const checkout_data = {
        sub_total_price : 0,
        total_price: 0,
        shipping_fee:'',
        cod_fee: 0,
        discount_cod: 0,
        total_voucher_value: 0,
        shipping_discount_value: 0
    };
    
    const checkout_item_data = {
        total_products: 0,
        product_1_name: '',
        product_1_qty: 0,
        product_1_subtotal: 0,
        product_1_type: '',
        product_1_base_price: 0,
        product_1_cart_position: 0,
        product_1_cart_match: false

        // another products remain, but are not listed for brevity
    };

    // test steps
    test.slow();
    await luxcrimeHomePage.goToLuxcrimePage(d2c_luxcrime_url);
    await luxcrimeHomePage.userCloseBannerImageOnHomepage();
    
    await luxcrimeHomePage.userClickSearchIcon();
    await luxcrimeHomePage.userInputSearch(product_data);
    await luxcrimeHomePage.userChooseProduct(product_data);
    
    await luxcrimeProductDetailPage.userChooseVariantShade(product_data);
    await luxcrimeProductDetailPage.userChooseVariantSize(product_data);
    await luxcrimeProductDetailPage.userAddQttButton();
    await luxcrimeProductDetailPage.getAllData(pdp_data);
    await luxcrimeProductDetailPage.userClickTambahKeKeranjang(product_data, promotion);
    await luxcrimeProductDetailPage.userClickCartIcon();

    await luxcrimeCartPage.userCheckAllProductsInTheirCart(cart_item_data, promotion);
    await luxcrimeCartPage.userCheckAppliedVoucherInCart(promotion);
    await luxcrimeCartPage.userClickCheckoutButton();

    // await luxcrimeCheckoutPage.userInputAndValidateVoucherInCheckout(voucher_code);
    await luxcrimeCheckoutPage.UserInputWilayahAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputEmail(buyer_data);
    await luxcrimeCheckoutPage.UserInputPhone(buyer_data);
    await luxcrimeCheckoutPage.UserInputRecipientName(buyer_data);
    await luxcrimeCheckoutPage.UserInputAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputComment(buyer_data);
    await luxcrimeCheckoutPage.userClickTNC();

    await luxcrimeCheckoutPage.userValidateAllProductsInCheckout(cart_item_data, checkout_item_data);
    await luxcrimeCheckoutPage.userCheckSelectedShippingCategory(checkout_data);
    await luxcrimeCheckoutPage.userValidateVoucherInCheckout(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateShippingFee(checkout_data);
    await luxcrimeCheckoutPage.UserValidateSubTotalPrice(checkout_item_data, checkout_data)
    await luxcrimeCheckoutPage.userValidateTotalPrice(checkout_data);

});