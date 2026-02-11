const {test, request} = require('@playwright/test');
const {LuxcrimeD2C} = require('../../pages/d2c-luxcrime/LuxcrimeD2C');

let luxcrimeD2C, luxcrimeHomePage, luxcrimeProductDetailPage, env, luxcrimeCartPage, luxcrimeCheckoutPage;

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

    env = process.env.ENV;
});

test('GUEST-TO-LOGIN | STAGING-01 | GUEST LOGS IN FROM CHECKOUT WITH CART RECONCILIATION ( tags: @d2cLuxcrime @luxcrimeNonLogin @luxcrimeGuestLogin @luxcrimeGuestLogin1)', async ({page})=> {
    // ===== homepage related data =====
    const d2c_luxcrime_url = 'https://stg-luxcrime-staging.kinsta.cloud/';
    
    // ===== login related data =====
    const user_data = {
        email: 'sdetautomation',
        password: 'Masuk123!'
    };
    
    // ===== plp or pdp related data =====
    const product_data = {
        search: 'Luxcrime Perfecting Cover Cushion',
        name: 'Luxcrime Perfecting Cover Cushion – Velvet Matte SPF 50 PA ++',
        shade: 'C01',
        size: 'Normal'
    };

    const pdp_data = {
        product_name: '',
        productName2: '',
        productName3: '',
        Product_stock: '',
        Product_base_price: '',
        product_sku: '',
        qtt_value: ''
    };
    
    // ===== cart related data (GUEST SNAPSHOT) =====
    const cart_item_data = {
        total_products: 0,
        product_1_name: '',
        product_1_price: 0,
        product_1_qty: 0,
        product_1_type: '',
        product_1_has_editable_quantity: false,
        product_1_has_free_info: false,
        product_1_has_cross_sell_signal: false
    };

    const promotion = {
        diskon_ongkir: '',
        diskon_ongkir_value: '',
        voucher_name: '',
        voucher_value: '',
        has_cross_sell_promo: false,
        has_cross_sell_product_added: false
    };
    
    // ===== checkout related data =====
    const buyer_data = {
        recipient_name: 'Arip Seluncur',
        email: 'aripseluncur02@gmail.com',
        phone_number: '8123456789',
        kode_pos: '16120',
        address: 'Kota Ciseeng',
        comment: 'oke deh'
    };

    const voucher_code = { 
        code:'promolimapuluh', 
        discountValue:'' 
    };

    const checkout_data = {
        sub_total_price: 0,
        total_price: 0,
        shipping_fee: '',
        cod_fee: 0,
        discount_cod: 0,
        total_voucher_value: 0,
        shipping_discount_value: 0
    };
    
    // ===== post-login checkout state (Phase 1b) =====
    const checkout_item_data_after_login = {
        total_products: 0,
        product_1_name: '',
        product_1_qty: 0,
        product_1_subtotal: 0,
        product_1_type: '',
        product_1_base_price: 0,
        product_1_cart_match: false,
        has_mismatch: false
    };

    // ===== post-login cart state (Phase 2) =====
    const cart_item_data_after_login = {
        total_products: 0,
        product_1_name: '',
        product_1_price: 0,
        product_1_qty: 0,
        has_mismatch: false
    };

    // ===== final checkout validation data =====
    const checkout_item_data = {
        total_products: 0,
        product_1_name: '',
        product_1_qty: 0,
        product_1_subtotal: 0,
        product_1_type: '',
        product_1_base_price: 0,
        product_1_cart_position: 0,
        product_1_cart_match: false
    };

    // ===== TEST FLOW =====
    test.slow();
    
    console.log('\n========================================');
    console.log('GUEST JOURNEY (PRE-LOGIN)');
    console.log('========================================\n');
    
    // ----- GUEST FLOW: PRODUCT SELECTION -----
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

    // ----- GUEST FLOW: CART VALIDATION (SNAPSHOT) -----
    await luxcrimeCartPage.userCheckAllProductsInTheirCart(cart_item_data, promotion);
    await luxcrimeCartPage.userCheckAppliedVoucherInCart(promotion);
    await luxcrimeCartPage.userClickCheckoutButton();

    console.log('\n========================================');
    console.log('LOGIN FLOW (FROM CHECKOUT)');
    console.log('========================================\n');

    // ----- LOGIN FLOW: SIGN IN FROM CHECKOUT -----
    await luxcrimeCheckoutPage.userClickSignInButtonOnCheckout();
    await luxcrimeCheckoutPage.userFillLoginFormOnCheckout(user_data);
    await luxcrimeCheckoutPage.userSubmitLoginOnCheckout();
    await luxcrimeCheckoutPage.userValidatePostLoginCheckoutState();

    console.log('\n========================================');
    console.log('POST-LOGIN VALIDATION');
    console.log('========================================\n');

    // ----- POST-LOGIN: CAPTURE CHECKOUT STATE -----
    await luxcrimeCheckoutPage.userCheckProductsInCheckoutAfterLogin(cart_item_data, checkout_item_data_after_login);
    
    // ----- CART RECONCILIATION (only if mismatch detected) -----
    if (checkout_item_data_after_login.has_mismatch) {
        console.log('\n========================================');
        console.log('CART RECONCILIATION (POST-LOGIN)');
        console.log('========================================\n');

        await luxcrimeCheckoutPage.userNavigateToCart();
        await luxcrimeCartPage.userCheckProductsInCartAfterLogin(checkout_item_data_after_login, cart_item_data_after_login);
        await luxcrimeCartPage.userRemoveUnexpectedProducts(cart_item_data, cart_item_data_after_login);
        
        // ---- CHECKOUT: FINAL VALIDATE PRODUCTS & PRICING -----
        await luxcrimeCartPage.userCheckAllProductsInTheirCart(cart_item_data, promotion);
        
        await luxcrimeCartPage.userClickCheckoutButton();
    }

    console.log('\n========================================');
    console.log('FINAL CHECKOUT VALIDATION');
    console.log('========================================\n');

    // ----- FILL CHECKOUT FORM -----
    await luxcrimeCheckoutPage.UserInputWilayahAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputEmail(buyer_data);
    await luxcrimeCheckoutPage.UserInputPhone(buyer_data);
    await luxcrimeCheckoutPage.UserInputRecipientName(buyer_data);
    await luxcrimeCheckoutPage.UserInputAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputComment(buyer_data);

    // ----- CHECKOUT: APPLY VOUCHER -----
    await luxcrimeCheckoutPage.userInputVoucherInCheckout(voucher_code);

    // ----- CHECKOUT: VALIDATE FINAL STATE -----
    await luxcrimeCheckoutPage.userValidateAllProductsInCheckout(cart_item_data, checkout_item_data);
    await luxcrimeCheckoutPage.userCheckSelectedShippingCategory(checkout_data);
    await luxcrimeCheckoutPage.userValidateAllVouchersApplied(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateShippingFee(checkout_data);
    await luxcrimeCheckoutPage.UserValidateSubTotalPrice(checkout_item_data, checkout_data);
    await luxcrimeCheckoutPage.userValidateTotalPrice(checkout_data);

    // 🛑 STOP HERE - No payment flow for initial version
    console.log('\n========================================');
    console.log('✅ GUEST-TO-LOGIN FLOW VALIDATION COMPLETE');
    console.log('========================================\n');
});

test('GUEST-REGISTER | STAGING-02 | GUEST CREATES ACCOUNT FROM CHECKOUT ( tags: @d2cLuxcrime @luxcrimeGuestRegister @luxcrimeGuestRegister1)', async ({page})=> {
    test.slow();
    
    // ===== homepage related data =====
    const d2c_luxcrime_url = 'https://stg-luxcrime-staging.kinsta.cloud/';

    // ===== plp or pdp related data =====
    const product_data = {
        search: 'Luxcrime Perfecting Cover Cushion',
        name: 'Luxcrime Perfecting Cover Cushion – Velvet Matte SPF 50 PA ++',
        shade: 'C01',
        size: 'Normal'
    };

    const pdp_data = {
        product_name: '',
        productName2: '',
        productName3: '',
        Product_stock: '',
        Product_base_price: '',
        product_sku: '',
        qtt_value: ''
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
    };

    const promotion = {
        diskon_ongkir: '',
        diskon_ongkir_value: '',
        voucher_name: '',
        voucher_value: '',
        has_cross_sell_promo: false,
        has_cross_sell_product_added: false
    };
    
    // ===== checkout related data =====
    const voucher_code = { 
        code: 'promolimapuluh', 
        discountValue: '' 
    };

    const buyer_data = {
        recipient_name: 'TEST-LUX-SDET-2025',
        email: `guest-register-${Date.now()}@test.com`,
        phone_number: '82122484581',
        kode_pos: '16120',
        address: 'Kota Ciseeng',
        comment: 'Register flow test'
    };

    const checkout_data = {
        sub_total_price: 0,
        total_price: 0,
        shipping_fee: '',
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
    };

    // ===== registration related data =====
    const user_data = {
        email: buyer_data.email,
        password: 'SecurePass123!'
    };

    console.log('\n========================================');
    console.log('PHASE A: GUEST JOURNEY');
    console.log('========================================\n');

    // ----- HOMEPAGE: SEARCH & SELECT PRODUCT -----
    await luxcrimeHomePage.goToLuxcrimePage(d2c_luxcrime_url);
    await luxcrimeHomePage.userCloseBannerImageOnHomepage();

    await luxcrimeHomePage.userClickSearchIcon();
    await luxcrimeHomePage.userInputSearch(product_data);
    await luxcrimeHomePage.userChooseProduct(product_data);

    // ----- PDP: SELECT VARIANT & ADD TO CART -----
    await luxcrimeProductDetailPage.userChooseVariantShade(product_data);
    await luxcrimeProductDetailPage.userChooseVariantSize(product_data);
    await luxcrimeProductDetailPage.userAddQttButton();
    await luxcrimeProductDetailPage.getAllData(pdp_data);
    await luxcrimeProductDetailPage.userClickTambahKeKeranjang(product_data, promotion);
    await luxcrimeProductDetailPage.userClickCartIcon();

    // ----- CART: VALIDATE & PROCEED TO CHECKOUT -----
    await luxcrimeCartPage.userCheckAllProductsInTheirCart(cart_item_data, promotion);
    await luxcrimeCartPage.userCheckAppliedVoucherInCart(promotion);
    await luxcrimeCartPage.userClickCheckoutButton();

    // ----- CHECKOUT: FILL FORM -----
    await luxcrimeCheckoutPage.userInputVoucherInCheckout(voucher_code);
    await luxcrimeCheckoutPage.UserInputWilayahAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputEmail(buyer_data);
    await luxcrimeCheckoutPage.UserInputPhone(buyer_data);
    await luxcrimeCheckoutPage.UserInputRecipientName(buyer_data);
    await luxcrimeCheckoutPage.UserInputAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputComment(buyer_data);

    console.log('\n========================================');
    console.log('PHASE B: CHECKOUT VALIDATION');
    console.log('========================================\n');

    // ----- CHECKOUT: VALIDATE PRODUCTS & PRICING -----
    await luxcrimeCheckoutPage.userValidateAllProductsInCheckout(cart_item_data, checkout_item_data);
    await luxcrimeCheckoutPage.userCheckSelectedShippingCategory(checkout_data);
    await luxcrimeCheckoutPage.userValidateAllVouchersApplied(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateShippingFee(checkout_data);
    await luxcrimeCheckoutPage.UserValidateSubTotalPrice(checkout_item_data, checkout_data);
    await luxcrimeCheckoutPage.userValidateTotalPrice(checkout_data);

    console.log('\n========================================');
    console.log('PHASE C: ACCEPT TERMS & CONDITIONS');
    console.log('========================================\n');

    // ----- CHECKOUT: CLICK TnC -----
    await luxcrimeCheckoutPage.userClickTNC();

    console.log('\n========================================');
    console.log('PHASE D: ACCOUNT CREATION (PASSWORD)');
    console.log('========================================\n');

    // ----- CHECKOUT: PASSWORD FIELD VALIDATION -----
    await luxcrimeCheckoutPage.userValidatePasswordFieldAvailable();
    
    // ----- CHECKOUT: FILL PASSWORD & VALIDATE STRENGTH -----
    await luxcrimeCheckoutPage.userFillPasswordField(user_data);
    await luxcrimeCheckoutPage.userValidatePasswordStrength();

    console.log('\n========================================');
    console.log('PHASE E: SUBMIT CHECKOUT AS NEW ACCOUNT');
    console.log('========================================\n');

    // ----- CHECKOUT: SUBMIT AS NEW ACCOUNT -----
    await luxcrimeCheckoutPage.userSubmitCheckoutAsNewAccount();
    
    // ----- VALIDATE: REGISTRATION SUCCESSFUL (URL NAVIGATION) -----
    await luxcrimeCheckoutPage.userValidateRegistrationSuccessful(); // kalo OTP sudah di-develop maka ini bisa di-comment

    // // ----- VALIDATE: OTP VERIFICATION PAGE -----
    // await luxcrimeCheckoutPage.userValidateOTPModalAppears(); // kalo OTP sudah di-develop maka ini bisa di-uncomment

    // 🛑 STOP HERE - OTP validation successful
    console.log('\n========================================');
    console.log('✅ GUEST REGISTRATION FLOW COMPLETE');
    console.log('========================================\n');
});

test('GUEST-TO-LOGIN | PRODUCTION-01 | GUEST LOGS IN FROM CHECKOUT WITH CART RECONCILIATION ( tags: @d2cLuxcrime @luxcrimeGuestLogin @luxcrimeGuestLoginProd)', async ({page})=> {
    // ===== homepage related data =====
    const d2c_luxcrime_url = 'https://luxcrime.com/';
    
    // ===== login related data =====
    const user_data = {
        email:'muhamad.fatih@freelance.hypefast.id',
        password:'Masuk123!'
    };
    
    // ===== plp or pdp related data =====
    const product_data = {
        search: 'Luxcrime Blur & Cover Two Way Cake Silk Glow',
        name: 'Luxcrime Blur & Cover Two Way Cake Silk Glow',
        shade: 'Buttercream',
        size: 'Normal Size',
    };

    const pdp_data = {
        product_name: '',
        productName2: '',
        productName3: '',
        Product_stock: '',
        Product_base_price: '',
        product_sku: '',
        qtt_value: ''
    };
    
    // ===== cart related data (GUEST SNAPSHOT) =====
    const cart_item_data = {
        total_products: 0,
        product_1_name: '',
        product_1_price: 0,
        product_1_qty: 0,
        product_1_type: '',
        product_1_has_editable_quantity: false,
        product_1_has_free_info: false,
        product_1_has_cross_sell_signal: false
    };

    const promotion = {
        diskon_ongkir: '',
        diskon_ongkir_value: '',
        voucher_name: '',
        voucher_value: '',
        has_cross_sell_promo: false,
        has_cross_sell_product_added: false
    };
    
    // ===== checkout related data =====
    const buyer_data = {
        recipient_name: 'TEST-LUX-SDET-2025',
        email:'test-lux-sdet-2025@gmail.com',
        phone_number: '8123456789',
        kode_pos: '16120',
        address: 'Kota Ciseeng',
        comment:'ini untuk keperluan TESTING yaaa'
    };

    // const voucher_code = { 
    //     code:'promolimapuluh', 
    //     discountValue:'' 
    // };

    const checkout_data = {
        sub_total_price: 0,
        total_price: 0,
        shipping_fee: '',
        cod_fee: 0,
        discount_cod: 0,
        total_voucher_value: 0,
        shipping_discount_value: 0
    };
    
    // ===== post-login checkout state (Phase 1b) =====
    const checkout_item_data_after_login = {
        total_products: 0,
        product_1_name: '',
        product_1_qty: 0,
        product_1_subtotal: 0,
        product_1_type: '',
        product_1_base_price: 0,
        product_1_cart_match: false,
        has_mismatch: false
    };

    // ===== post-login cart state (Phase 2) =====
    const cart_item_data_after_login = {
        total_products: 0,
        product_1_name: '',
        product_1_price: 0,
        product_1_qty: 0,
        has_mismatch: false
    };

    // ===== final checkout validation data =====
    const checkout_item_data = {
        total_products: 0,
        product_1_name: '',
        product_1_qty: 0,
        product_1_subtotal: 0,
        product_1_type: '',
        product_1_base_price: 0,
        product_1_cart_position: 0,
        product_1_cart_match: false
    };

    // ===== TEST FLOW =====
    test.slow();
    
    console.log('\n========================================');
    console.log('GUEST JOURNEY (PRE-LOGIN)');
    console.log('========================================\n');
    
    // ----- GUEST FLOW: PRODUCT SELECTION -----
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

    // ----- GUEST FLOW: CART VALIDATION (SNAPSHOT) -----
    await luxcrimeCartPage.userCheckAllProductsInTheirCart(cart_item_data, promotion);
    await luxcrimeCartPage.userCheckAppliedVoucherInCart(promotion);
    await luxcrimeCartPage.userClickCheckoutButton();

    // ----- GUEST FLOW: APPLY VOUCHER -----
    // await luxcrimeCheckoutPage.userInputVoucherInCheckout(voucher_code);

    console.log('\n========================================');
    console.log('LOGIN FLOW (FROM CHECKOUT)');
    console.log('========================================\n');

    // ----- LOGIN FLOW: SIGN IN FROM CHECKOUT -----
    await luxcrimeCheckoutPage.userClickSignInButtonOnCheckout();
    await luxcrimeCheckoutPage.userFillLoginFormOnCheckout(user_data);
    await luxcrimeCheckoutPage.userSubmitLoginOnCheckout();
    await luxcrimeCheckoutPage.userValidatePostLoginCheckoutState();

    console.log('\n========================================');
    console.log('POST-LOGIN VALIDATION');
    console.log('========================================\n');

    // ----- POST-LOGIN: CAPTURE CHECKOUT STATE -----
    await luxcrimeCheckoutPage.userCheckProductsInCheckoutAfterLogin(cart_item_data, checkout_item_data_after_login);
    
    // ----- CART RECONCILIATION (only if mismatch detected) -----
    if (checkout_item_data_after_login.has_mismatch) {
        console.log('\n========================================');
        console.log('CART RECONCILIATION (POST-LOGIN)');
        console.log('========================================\n');

        await luxcrimeCheckoutPage.userNavigateToCart();
        await luxcrimeCartPage.userCheckProductsInCartAfterLogin(checkout_item_data_after_login, cart_item_data_after_login);
        await luxcrimeCartPage.userRemoveUnexpectedProducts(cart_item_data, cart_item_data_after_login);
        await luxcrimeCartPage.userClickCheckoutButton();
    }

    // ----- POST-LOGIN: FILL CHECKOUT FORM -----
    await luxcrimeCheckoutPage.UserInputWilayahAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputEmail(buyer_data);
    await luxcrimeCheckoutPage.UserInputPhone(buyer_data);
    await luxcrimeCheckoutPage.UserInputRecipientName(buyer_data);
    await luxcrimeCheckoutPage.UserInputAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputComment(buyer_data);

    console.log('\n========================================');
    console.log('FINAL CHECKOUT VALIDATION');
    console.log('========================================\n');

    // ----- CHECKOUT: VALIDATE FINAL STATE -----
    await luxcrimeCheckoutPage.userValidateAllProductsInCheckout(cart_item_data, checkout_item_data);
    await luxcrimeCheckoutPage.userCheckSelectedShippingCategory(checkout_data);
    await luxcrimeCheckoutPage.userValidateAllVouchersApplied(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateShippingFee(checkout_data);
    await luxcrimeCheckoutPage.UserValidateSubTotalPrice(checkout_item_data, checkout_data);
    await luxcrimeCheckoutPage.userValidateTotalPrice(checkout_data);

    // 🛑 STOP HERE - No payment flow for initial version
    console.log('\n========================================');
    console.log('✅ GUEST-TO-LOGIN FLOW VALIDATION COMPLETE (PRODUCTION)');
    console.log('========================================\n');
});

test('GUEST-REGISTER | PRODUCTION-02 | GUEST CREATES ACCOUNT FROM CHECKOUT ( tags: @d2cLuxcrime @luxcrimeGuestRegister @luxcrimeGuestRegisterProd)', async ({page})=> {
    test.slow();
    
    // ===== homepage related data =====
    const d2c_luxcrime_url = 'https://luxcrime.com/';
    
    // ===== plp or pdp related data =====
    const product_data = {
        search: 'Luxcrime Blur & Cover Two Way Cake Silk Glow',
        name: 'Luxcrime Blur & Cover Two Way Cake Silk Glow',
        shade: 'Buttercream',
        size: 'Normal Size',
    };

    const pdp_data = {
        product_name: '',
        productName2: '',
        productName3: '',
        Product_stock: '',
        Product_base_price: '',
        product_sku: '',
        qtt_value: ''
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
    };

    const promotion = {
        diskon_ongkir: '',
        diskon_ongkir_value: '',
        voucher_name: '',
        voucher_value: '',
        has_cross_sell_promo: false,
        has_cross_sell_product_added: false
    };
    
    // ===== checkout related data =====
    // const voucher_code = { 
    //     code: 'promolimapuluh', 
    //     discountValue: '' 
    // };

    const buyer_data = {
        recipient_name: 'TEST-LUX-SDET-2025',
        email: `guest-register-${Date.now()}@test.com`,
        phone_number: '82122484581',
        kode_pos: '16120',
        address: 'Kota Ciseeng',
        comment: 'Register flow test'
    };

    const checkout_data = {
        sub_total_price: 0,
        total_price: 0,
        shipping_fee: '',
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
    };

    // ===== registration related data =====
    const user_data = {
        email: buyer_data.email,
        password: 'SecurePass123!'
    };

    console.log('\n========================================');
    console.log('PHASE A: GUEST JOURNEY');
    console.log('========================================\n');

    // ----- HOMEPAGE: SEARCH & SELECT PRODUCT -----
    await luxcrimeHomePage.goToLuxcrimePage(d2c_luxcrime_url);
    await luxcrimeHomePage.userCloseBannerImageOnHomepage();

    await luxcrimeHomePage.userClickSearchIcon();
    await luxcrimeHomePage.userInputSearch(product_data);
    await luxcrimeHomePage.userChooseProduct(product_data);

    // ----- PDP: SELECT VARIANT & ADD TO CART -----
    await luxcrimeProductDetailPage.userChooseVariantShade(product_data);
    await luxcrimeProductDetailPage.userChooseVariantSize(product_data);
    await luxcrimeProductDetailPage.userAddQttButton();
    await luxcrimeProductDetailPage.getAllData(pdp_data);
    await luxcrimeProductDetailPage.userClickTambahKeKeranjang(product_data, promotion);
    await luxcrimeProductDetailPage.userClickCartIcon();

    // ----- CART: VALIDATE & PROCEED TO CHECKOUT -----
    await luxcrimeCartPage.userCheckAllProductsInTheirCart(cart_item_data, promotion);
    await luxcrimeCartPage.userCheckAppliedVoucherInCart(promotion);
    await luxcrimeCartPage.userClickCheckoutButton();

    // ----- CHECKOUT: FILL FORM -----
    // await luxcrimeCheckoutPage.userInputVoucherInCheckout(voucher_code);
    await luxcrimeCheckoutPage.UserInputWilayahAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputEmail(buyer_data);
    await luxcrimeCheckoutPage.UserInputPhone(buyer_data);
    await luxcrimeCheckoutPage.UserInputRecipientName(buyer_data);
    await luxcrimeCheckoutPage.UserInputAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputComment(buyer_data);

    console.log('\n========================================');
    console.log('PHASE B: CHECKOUT VALIDATION');
    console.log('========================================\n');

    // ----- CHECKOUT: VALIDATE PRODUCTS & PRICING -----
    await luxcrimeCheckoutPage.userValidateAllProductsInCheckout(cart_item_data, checkout_item_data);
    await luxcrimeCheckoutPage.userCheckSelectedShippingCategory(checkout_data);
    await luxcrimeCheckoutPage.userValidateAllVouchersApplied(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateShippingFee(checkout_data);
    await luxcrimeCheckoutPage.UserValidateSubTotalPrice(checkout_item_data, checkout_data);
    await luxcrimeCheckoutPage.userValidateTotalPrice(checkout_data);

    console.log('\n========================================');
    console.log('PHASE C: ACCEPT TERMS & CONDITIONS');
    console.log('========================================\n');

    // ----- CHECKOUT: CLICK TnC -----
    await luxcrimeCheckoutPage.userClickTNC();

    // console.log('\n========================================');
    // console.log('PHASE D: ACCOUNT CREATION (PASSWORD)');
    // console.log('========================================\n');

    // // ----- CHECKOUT: PASSWORD FIELD VALIDATION -----
    // await luxcrimeCheckoutPage.userValidatePasswordFieldAvailable();
    
    // // ----- CHECKOUT: FILL PASSWORD & VALIDATE STRENGTH -----
    // await luxcrimeCheckoutPage.userFillPasswordField(user_data);
    // await luxcrimeCheckoutPage.userValidatePasswordStrength();

    // 🛑 STOP HERE - Do not submit checkout in production
    console.log('\n========================================');
    console.log('✅ GUEST REGISTRATION FLOW VALIDATION COMPLETE (PRODUCTION)');
    console.log('Note: Checkout not submitted (production environment)');
    console.log('========================================\n');
});
