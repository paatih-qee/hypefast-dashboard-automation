const {test} = require('@playwright/test');
const {LuxcrimeD2C} = require('../../pages/d2c-luxcrime/LuxcrimeD2C');

let luxcrimeD2C, luxcrimeHomePage, luxcrimeProductDetailPage, env, luxcrimeCartPage, luxcrimeCheckoutPage, luxcrimeOrderPaymentPage, luxcrimeMyAccountPage, luxcrimeOrderReceivedPage;

test.describe.configure({ mode: 'parallel' });
test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    luxcrimeD2C = new LuxcrimeD2C(page);
    luxcrimeHomePage = luxcrimeD2C.getLuxcrimeHomePage();
    luxcrimeMyAccountPage = luxcrimeD2C.getLuxcrimeMyAccountPage();
    luxcrimeProductDetailPage = luxcrimeD2C.getLuxcrimeProductDetailPage();
    luxcrimeCartPage = luxcrimeD2C.getLuxcrimeCartPage();
    luxcrimeCheckoutPage = luxcrimeD2C.getLuxcrimeCheckoutPage();
    luxcrimeOrderPaymentPage = luxcrimeD2C.getLuxcrimeOrderPaymentPage();
    luxcrimeOrderReceivedPage = luxcrimeD2C.getLuxcrimeOrderReceivedPage();

    env = process.env.ENV;
});

test('LOGIN | STAGING-01 | USER BUY A SINGLE PRODUCT ( tags: @luxcrimeLogin @d2cLuxcrime @luxcrimeLogin1 )', async ({page})=>
{
    // homepage test data
    const d2c_luxcrime_url = 'https://stg-luxcrime-staging.kinsta.cloud/'

    // login test data
    const user_data = {username:'sdetautomation1', password:'Masuk123!'}
    
    // plp or pdp test data
    const product_data = { search: 'Luxcrime Perfecting Cover Cushion', name: 'Luxcrime Perfecting Cover Cushion – Velvet Matte SPF 50 PA ++', shade: 'C01', size: 'Normal', name2:'', name3:'' };
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    
    // cart test data
    const cart_item_data = {total_products: 0, product_1_name: '', product_1_price: 0, product_1_qty: 0, product_1_type: '', product_1_has_editable_quantity: false, product_1_has_free_info: false, product_1_has_cross_sell_signal: false};
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', has_cross_sell_promo: false, has_cross_sell_product_added: false}
    
    // checkout test data
    const voucher_code = {code:'promolimapuluh', discountValue:''}
    const buyer_data = {recipient_name: 'Arip Seluncur', email:'aripseluncur@gmail.com', phone_number: '8123456789', kode_pos: '16120', address: 'Kota Ciseeng', comment:'oke deh'}
    const checkout_data = {sub_total_price : 0, total_price: 0, shipping_fee:'', cod_fee: 0, discount_cod: 0, total_voucher_value: 0, shipping_discount_value: 0}
    const checkout_item_data = {total_products: 0, product_1_name: '', product_1_qty: 0, product_1_subtotal: 0, product_1_type: '', product_1_base_price: 0, product_1_cart_position: 0, product_1_cart_match: false};

    // popup payment test data
    const popup_payment_item_data = {total_products: 0, product_1_name: '', product_1_qty: 0, product_1_base_price: 0, product_1_total_price: 0, product_1_type: '', product_1_cart_position: 0, product_1_cart_match: false};
    const payment_metode = {metode:'VA', bank_name : 'BCA'}
    
    // order received test data
    const SucessOrderData = { order_number:'', transaction_date:'', order_total:'', email_order:'', payment_method:''}

    // test steps
    test.slow();
    await luxcrimeHomePage.goToLuxcrimePage(d2c_luxcrime_url);
    await luxcrimeHomePage.userCloseBannerImageOnHomepage();

    await luxcrimeHomePage.userClickUserIcon();

    await luxcrimeMyAccountPage.userInputUserName(user_data);
    await luxcrimeMyAccountPage.userInputPassword(user_data);
    await luxcrimeMyAccountPage.userClickLoginButton();

    await luxcrimeProductDetailPage.userClickCartIcon();
    await luxcrimeCartPage.userCheckCartIsEmpty();

    await luxcrimeHomePage.userClickSearchIcon();
    await luxcrimeHomePage.userInputSearch(product_data);
    await luxcrimeHomePage.userChooseProduct(product_data);

    await luxcrimeProductDetailPage.userChooseVariantShade(product_data);
    await luxcrimeProductDetailPage.userChooseVariantSize(product_data);
    await luxcrimeProductDetailPage.userAddQttButton();
    await luxcrimeProductDetailPage.getAllData(pdp_data);
    await luxcrimeProductDetailPage.userClickTambahKeKeranjang(product_data, promotion);
    await luxcrimeProductDetailPage.userClickCartIcon();

    await luxcrimeCartPage.userCheckCrossSellingPromoAvailability(promotion);
    await luxcrimeCartPage.userAddCrossSellingPromoProduct(promotion);
    await luxcrimeCartPage.userCheckAllProductsInTheirCart(cart_item_data, promotion);
    await luxcrimeCartPage.userCheckAppliedVoucherInCart(promotion);
    await luxcrimeCartPage.userClickCheckoutButton();

    await luxcrimeCheckoutPage.userInputAndValidateVoucherInCheckout(voucher_code);
    await luxcrimeCheckoutPage.UserInputWilayahAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputEmail(buyer_data);
    await luxcrimeCheckoutPage.UserInputPhone(buyer_data);
    await luxcrimeCheckoutPage.UserInputRecipientName(buyer_data);
    await luxcrimeCheckoutPage.UserInputAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputComment(buyer_data);
    
    await luxcrimeCheckoutPage.userValidateAllProductsInCheckout(cart_item_data, checkout_item_data);
    await luxcrimeCheckoutPage.userCheckSelectedShippingCategory(checkout_data);
    await luxcrimeCheckoutPage.userValidateVoucherInCheckout(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateShippingFee(checkout_data);
    await luxcrimeCheckoutPage.UserValidateSubTotalPrice(checkout_item_data, checkout_data);
    await luxcrimeCheckoutPage.userValidateTotalPrice(checkout_data);

    await luxcrimeCheckoutPage.userClickBayarSekarangButton();

    await luxcrimeOrderPaymentPage.userValidateAllProductsInPopupPayment(cart_item_data, popup_payment_item_data);
    await luxcrimeOrderPaymentPage.userClickProcessPaymentButton();
    await luxcrimeOrderPaymentPage.userChoosePaymentMetode(payment_metode);
    await luxcrimeOrderPaymentPage.userChooceBankPayment(payment_metode);
    await luxcrimeOrderPaymentPage.userClickPaymentSimulationButton();

    await luxcrimeOrderReceivedPage.userSeeSucessOrderPage();
    await luxcrimeOrderReceivedPage.getDataOrderReceivedPage(SucessOrderData);

    await luxcrimeMyAccountPage.getdatacontainerOrderDetail(SucessOrderData);
});

test('LOGIN | STAGING-02 | USER BUY A SINGLE PRODUCT WITH COD PAYMENT ( tags: @luxcrimeLogin @d2cLuxcrime @luxcrimeLogin2 @luxcrimecod )', async ({page})=>
{
    // homepage test data
    const d2c_luxcrime_url = 'https://stg-luxcrime-staging.kinsta.cloud/'

    // login test data
    const user_data = {username:'sdetautomation1', password:'Masuk123!'}
    
    // plp or pdp test data
    const product_data = { search: 'Luxcrime Perfecting Cover Cushion', name: 'Luxcrime Perfecting Cover Cushion – Velvet Matte SPF 50 PA ++', shade: 'C01', size: 'Normal', name2:'', name3:'' };
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    
    // cart test data
    const cart_item_data = { total_products: 0, product_1_name: '', product_1_price: 0, product_1_qty: 0, product_1_type: '', product_1_has_editable_quantity: false, product_1_has_free_info: false, product_1_has_cross_sell_signal: false};
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', has_cross_sell_promo: false, has_cross_sell_product_added: false}
    
    // checkout test data
    const voucher_code = {code:'promolimapuluh', discountValue:''}
    const buyer_data = {recipient_name: 'Arip Seluncur', email:'aripseluncur@gmail.com', phone_number: '8123456789', kode_pos: '16120', address: 'Kota Ciseeng', comment:'oke deh'}
    const checkout_data = {sub_total_price : 0, total_price: 0, shipping_fee:'', cod_fee: 0, discount_cod: 0, total_voucher_value: 0, shipping_discount_value: 0}
    const checkout_item_data = {total_products: 0, product_1_name: '', product_1_qty: 0, product_1_subtotal: 0, product_1_type: '', product_1_base_price: 0, product_1_cart_position: 0, product_1_cart_match: false};

    // popup payment test data
    const popup_payment_item_data = {total_products: 0, product_1_name: '', product_1_qty: 0, product_1_base_price: 0, product_1_total_price: 0, product_1_type: '', product_1_cart_position: 0, product_1_cart_match: false};
    const payment_metode = {metode:'VA', bank_name : 'BCA'}
    
    // order received test data
    const SucessOrderData = { order_number:'', transaction_date:'', order_total:'', email_order:'', payment_method:''}

    // test steps
    test.slow()
    await luxcrimeHomePage.goToLuxcrimePage(d2c_luxcrime_url);
    await luxcrimeHomePage.userCloseBannerImageOnHomepage();

    await luxcrimeHomePage.userClickUserIcon();

    await luxcrimeMyAccountPage.userInputUserName(user_data);
    await luxcrimeMyAccountPage.userInputPassword(user_data);
    await luxcrimeMyAccountPage.userClickLoginButton();

    await luxcrimeProductDetailPage.userClickCartIcon();
    await luxcrimeCartPage.userCheckCartIsEmpty();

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

    await luxcrimeCheckoutPage.userInputAndValidateVoucherInCheckout(voucher_code);
    await luxcrimeCheckoutPage.UserInputWilayahAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputEmail(buyer_data);
    await luxcrimeCheckoutPage.UserInputPhone(buyer_data);
    await luxcrimeCheckoutPage.UserInputRecipientName(buyer_data);
    await luxcrimeCheckoutPage.UserInputAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputComment(buyer_data);
    
    await luxcrimeCheckoutPage.userSelectShippingCategoryThatSupportCOD();
    await luxcrimeCheckoutPage.userClickCODPaymentMethod();

    await luxcrimeCheckoutPage.userValidateAllProductsInCheckout(cart_item_data, checkout_item_data);
    await luxcrimeCheckoutPage.userCheckSelectedShippingCategory(checkout_data);
    await luxcrimeCheckoutPage.userValidateVoucherInCheckout(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateShippingFee(checkout_data);
    await luxcrimeCheckoutPage.userCheckandValidateCODPayment(checkout_data);
    await luxcrimeCheckoutPage.UserValidateSubTotalPrice(checkout_item_data, checkout_data);
    await luxcrimeCheckoutPage.userValidateTotalPrice(checkout_data);

    await luxcrimeCheckoutPage.userClickBayarSekarangButton();
    await luxcrimeCheckoutPage.userConfirmCODPaymentMethod();

    await luxcrimeOrderReceivedPage.userSeeSucessOrderPage();
    await luxcrimeOrderReceivedPage.getDataOrderReceivedPage(SucessOrderData);

    await luxcrimeMyAccountPage.getdatacontainerOrderDetail(SucessOrderData);


});

test('LOGIN | STAGING-03 | USER BUY A SINGLE PRODUCT THEN CANCEL THE ORDER ( tags: @luxcrimeLogin @d2cLuxcrime @luxcrimeLogin3 @luxcrimeCancel1 )', async ({page})=>
{
    // homepage test data
    const d2c_luxcrime_url = 'https://stg-luxcrime-staging.kinsta.cloud/'

    // login test data
    const user_data = {username:'sdetautomation1', password:'Masuk123!'}
    
    // plp or pdp test data
    const product_data = { search: 'Luxcrime Perfecting Cover Cushion', name: 'Luxcrime Perfecting Cover Cushion – Velvet Matte SPF 50 PA ++', shade: 'C01', size: 'Normal', name2:'', name3:'' };
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    
    // cart test data
    const cart_item_data = {total_products: 0, product_1_name: '', product_1_price: 0, product_1_qty: 0, product_1_type: '', product_1_has_editable_quantity: false, product_1_has_free_info: false, product_1_has_cross_sell_signal: false};
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', has_cross_sell_promo: false, has_cross_sell_product_added: false}
    
    // checkout test data
    const voucher_code = {code:'promolimapuluh', discountValue:''}
    const buyer_data = {recipient_name: 'Arip Seluncur', email:'aripseluncur@gmail.com', phone_number: '8123456789', kode_pos: '16120', address: 'Kota Ciseeng', comment:'oke deh'}
    const checkout_data = {sub_total_price : 0, total_price: 0, shipping_fee:'', cod_fee: 0, discount_cod: 0, total_voucher_value: 0, shipping_discount_value: 0}
    const checkout_item_data = {total_products: 0, product_1_name: '', product_1_qty: 0, product_1_subtotal: 0, product_1_type: '', product_1_base_price: 0, product_1_cart_position: 0, product_1_cart_match: false};

    // popup payment test data
    const popup_payment_item_data = {total_products: 0, product_1_name: '', product_1_qty: 0, product_1_base_price: 0, product_1_total_price: 0, product_1_type: '', product_1_cart_position: 0, product_1_cart_match: false};
    const payment_metode = {metode:'VA', bank_name : 'BCA'}
    
    // order received test data
    const SucessOrderData = { order_number:'', transaction_date:'', order_total:'', email_order:'', payment_method:''}

    test.slow()
    await luxcrimeHomePage.goToLuxcrimePage(d2c_luxcrime_url);
    await luxcrimeHomePage.userCloseBannerImageOnHomepage();

    await luxcrimeHomePage.userClickUserIcon();

    await luxcrimeMyAccountPage.userInputUserName(user_data);
    await luxcrimeMyAccountPage.userInputPassword(user_data);
    await luxcrimeMyAccountPage.userClickLoginButton();

    await luxcrimeProductDetailPage.userClickCartIcon();
    await luxcrimeCartPage.userCheckCartIsEmpty();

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

    await luxcrimeCheckoutPage.userInputAndValidateVoucherInCheckout(voucher_code);
    await luxcrimeCheckoutPage.UserInputWilayahAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputEmail(buyer_data);
    await luxcrimeCheckoutPage.UserInputPhone(buyer_data);
    await luxcrimeCheckoutPage.UserInputRecipientName(buyer_data);
    await luxcrimeCheckoutPage.UserInputAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputComment(buyer_data);

    await luxcrimeCheckoutPage.userValidateAllProductsInCheckout(cart_item_data, checkout_item_data);
    await luxcrimeCheckoutPage.userCheckSelectedShippingCategory(checkout_data);
    await luxcrimeCheckoutPage.userValidateVoucherInCheckout(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateShippingFee(checkout_data);
    await luxcrimeCheckoutPage.UserValidateSubTotalPrice(checkout_item_data, checkout_data);
    await luxcrimeCheckoutPage.userValidateTotalPrice(checkout_data);

    await luxcrimeCheckoutPage.userClickBayarSekarangButton();

    await luxcrimeOrderPaymentPage.userValidateAllProductsInPopupPayment(cart_item_data, popup_payment_item_data);
    await luxcrimeOrderPaymentPage.userClickProcessPaymentButton();
    await luxcrimeOrderPaymentPage.userChoosePaymentMetode(payment_metode);
    await luxcrimeOrderPaymentPage.userChooceBankPayment(payment_metode);
    await luxcrimeOrderPaymentPage.userClickPaymentSimulationButton();

    await luxcrimeOrderReceivedPage.userSeeSucessOrderPage();
    await luxcrimeOrderReceivedPage.getDataOrderReceivedPage(SucessOrderData);

    await luxcrimeMyAccountPage.getdatacontainerOrderDetail(SucessOrderData);
    await luxcrimeMyAccountPage.buyerGoToMyAccountPage();
    await luxcrimeMyAccountPage.userClickLihatOrderanButton(SucessOrderData);
    await luxcrimeMyAccountPage.userClickBatalkanOrderButton();
    await luxcrimeMyAccountPage.userClickKonfirmasiBatalkanOrderButton();
    await luxcrimeMyAccountPage.userValidateCanceledOrder(SucessOrderData, checkout_item_data);

    await luxcrimeMyAccountPage.userClickFirstProductInOrderDetail();
        
    await luxcrimeProductDetailPage.userValidateStockAfterCancelOrder(pdp_data);


});

test('LOGIN | PRODUCTION-01 | USER BUY A SINGLE PRODUCT ( tags: @d2cLuxcrime @luxcrimeProdLogin @luxcrimeProdLogin1 )', async ({page})=>
{
    // homepage test data
    const d2c_luxcrime_url = 'https://luxcrime.com/'

    // login test data
    const user_data = {username:'muhamad.fatih@freelance.hypefast.id', password:'Masuk123!'}

    // plp or pdp test data
    const product_data = { search: 'Luxcrime Blur & Cover Two Way Cake Silk Glow', name: 'Luxcrime Blur & Cover Two Way Cake Silk Glow', shade: 'Buttercream', size: 'Normal Size', name2:'', name3:'' };
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}

    // cart test data
    const cart_item_data = {total_products: 0, product_1_name: '', product_1_price: 0, product_1_qty: 0, product_1_type: '', product_1_has_editable_quantity: false, product_1_has_free_info: false, product_1_has_cross_sell_signal: false};
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', has_cross_sell_promo: false, has_cross_sell_product_added: false}

    // checkout test data
    const voucher_code = {code:'', discountValue:''}
    const buyer_data = {recipient_name: 'TEST-LUX-SDET-2025', email:'test-lux-sdet-2025@gmail.com', phone_number: '8123456789', kode_pos: '16120', address: 'Kota Ciseeng', comment:'ini untuk keperluan TESTING yaaa'}
    const checkout_data = {sub_total_price : 0, total_price: 0, shipping_fee:'', cod_fee: 0, discount_cod: 0, total_voucher_value: 0, shipping_discount_value: 0}
    const checkout_item_data = {total_products: 0, product_1_name: '', product_1_qty: 0, product_1_subtotal: 0, product_1_type: '', product_1_base_price: 0, product_1_cart_position: 0, product_1_cart_match: false};

    // test steps
    test.slow();
    await luxcrimeHomePage.goToLuxcrimePage(d2c_luxcrime_url);
    await luxcrimeHomePage.userCloseBannerImageOnHomepage();
    
    await luxcrimeHomePage.userClickUserIcon();

    await luxcrimeMyAccountPage.userInputUserName(user_data);
    await luxcrimeMyAccountPage.userInputPassword(user_data);
    await luxcrimeMyAccountPage.userClickLoginButton();

    await luxcrimeProductDetailPage.userClickCartIcon();
    await luxcrimeCartPage.userCheckCartIsEmpty();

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

    await luxcrimeCheckoutPage.userValidateAllProductsInCheckout(cart_item_data, checkout_item_data);
    await luxcrimeCheckoutPage.userCheckSelectedShippingCategory(checkout_data);
    await luxcrimeCheckoutPage.userValidateVoucherInCheckout(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateShippingFee(checkout_data);
    await luxcrimeCheckoutPage.UserValidateSubTotalPrice(checkout_item_data, checkout_data);
    await luxcrimeCheckoutPage.userValidateTotalPrice(checkout_data);


});