const {test} = require('@playwright/test');
const {BohoD2C} = require('../../pages/d2c-bohopanna/BohoD2C');

let bohoHomePage, bohoD2C, bohoProductDetailPage, bohoCartPage, bohoCheckoutpage, bohoOrderPaymentPage;

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    bohoD2C = new BohoD2C(page);
    bohoHomePage = bohoD2C.getBohoHomePage();
    bohoProductDetailPage = bohoD2C.getBohoProductDetailPage();
    bohoCartPage = bohoD2C.getBohoCartPage();
    bohoCheckoutpage = bohoD2C.getBohoCheckoutpage();
    bohoOrderPaymentPage = bohoD2C.getBohoOrderPaymentPage();


});

test('NON-LOGIN | STAGING-01 | VISITOR BUY A SINGLE PRODUCT ( tags:@d2cBoho @bohoNonLogin @bohoNonLogin1)', async ({page})=>
{
    // homepage test data
    const d2c_boho_url = 'https://stagingbohopanna.kinsta.cloud/';

    // plp or pdp test data
    const product_data = { search: 'ANDY SET', name: 'ANDY SET', color: 'bronto', size: '11-12Y' };
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}

    // cart test data
    const cart_item_data = {total_products: 0, product_1_name: '', product_1_price: 0, product_1_qty: 0, product_1_type: '', product_1_has_editable_quantity: false, product_1_has_free_info: false, product_1_has_cross_sell_signal: false};
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', has_cross_sell_product_added: false, has_cross_sell_promo: false}

   
    const voucher_code = {code:'bohoweb', discountValue:''}
    const buyer_data = {recipient_name:'jajang sodara', email:'kuntulgandul@gmail.com', phone_number: '8123456789', kode_pos: '17425', address: 'Jalan Raya No. 123', comment:'oke deh'}
    const checkout_data = {sub_total_price : 0, total_price: 0, shipping_fee:'', cod_fee: 0, discount_cod: 0, total_voucher_value: 0, shipping_discount_value: 0}
    const checkout_item_data = {total_products: 0, product_1_name: '', product_1_qty: 0, product_1_subtotal: 0, product_1_type: '', product_1_base_price: 0, product_1_cart_position: 0, product_1_cart_match: false};

    // popup payment test data
    const popup_payment_item_data = {total_products: 0, product_1_name: '', product_1_qty: 0, product_1_base_price: 0, product_1_total_price: 0, product_1_type: '', product_1_cart_position: 0, product_1_cart_match: false};
    const payment_metode = {metode:'VA', bank_name : 'BCA'}

    // test steps
    test.slow();
    await bohoHomePage.goToBohoPage(d2c_boho_url);
    await bohoHomePage.userCloseBannerImageOnHomepage();
    
    await bohoHomePage.userClickSearchIcon();
    await bohoHomePage.userInputSearch(product_data);
    await bohoHomePage.userChooseProduct(product_data);

    await bohoProductDetailPage.UserChooseVarianWarna(product_data);
    await bohoProductDetailPage.UserChooseVarianSize(product_data);
    await bohoProductDetailPage.UseerAddQttButton();
    await bohoProductDetailPage.getAllData(pdp_data);
    await bohoProductDetailPage.userClickTambahKeKeranjang(product_data, promotion);
    await bohoProductDetailPage.userClickCartIcon();

    await bohoCartPage.userCheckAllProductsInTheirCart(cart_item_data, promotion);
    await bohoCartPage.userInputAndValidateVoucherCode(voucher_code);
    await bohoCartPage.userCheckAppliedVoucherInCart(promotion);
    await bohoCartPage.userClickCheckoutButton();

    await bohoCheckoutpage.UserInputWilayahAddress(buyer_data);
    await bohoCheckoutpage.UserInputEmail(buyer_data);
    await bohoCheckoutpage.UserInputPhone(buyer_data);
    await bohoCheckoutpage.UserInputRecipientName(buyer_data);
    await bohoCheckoutpage.UserInputAddress(buyer_data);
    await bohoCheckoutpage.UserInputComment(buyer_data);

    await bohoCheckoutpage.userValidateAllProductsInCheckout(cart_item_data, checkout_item_data);
    await bohoCheckoutpage.userCheckSelectedShippingCategory(checkout_data);
    await bohoCheckoutpage.userValidateVoucherInCheckout(promotion, checkout_data);
    await bohoCheckoutpage.userValidateShippingFee(checkout_data);
    await bohoCheckoutpage.UserValidateSubTotalPrice(checkout_item_data, checkout_data);
    await bohoCheckoutpage.userValidateTotalPrice(checkout_data);

    await bohoCheckoutpage.userClickTNC();
    await bohoCheckoutpage.userClickBayarSekarangButton();

    await bohoOrderPaymentPage.userValidateAllProductsInPopupPayment(cart_item_data, popup_payment_item_data);
    await bohoOrderPaymentPage.userClickProcessPaymentButton();
    await bohoOrderPaymentPage.userChoosePaymentMetode(payment_metode);
    await bohoOrderPaymentPage.userChooceBankPayment(payment_metode);

});


test('NON-LOGIN | PRODUCTION-01 | VISITOR BUY A SINGLE PRODUCT (tags: @d2cBoho @bohoProdNonLogin @bohoProdNonLogin1)', async ({page})=>
{
    // homepage test data
    const d2c_boho_url = 'https://bohopanna.com/';

    // plp or pdp test data
    const product_data = { search: 'SHORT STRIPE SOCK', name: 'SHORT STRIPE SOCK', color: 'butter-cream', size: '0-1Y' };
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    
    // cart test data
    const cart_item_data = {total_products: 0, product_1_name: '', product_1_price: 0, product_1_qty: 0, product_1_type: '', product_1_has_editable_quantity: false, product_1_has_free_info: false, product_1_has_cross_sell_signal: false};
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', has_cross_sell_product_added: false, has_cross_sell_promo: false}

    // checkout test data
    const voucher_code = {code:'bohoweb', discountValue:''};
    const buyer_data = {recipient_name:'TEST-BOHO-SDET-2025', email:'test-boho-sdet-2025@gmail.com', phone_number: '8123456789', kode_pos: '16120', address: 'Kota Ciseeng', comment:'ini untuk keperluan TESTING yaaa'}
    const checkout_data = {sub_total_price : 0, total_price: 0, shipping_fee:'', cod_fee: 0, discount_cod: 0, total_voucher_value: 0, shipping_discount_value: 0}
    const checkout_item_data = {total_products: 0, product_1_name: '', product_1_qty: 0, product_1_subtotal: 0, product_1_type: '', product_1_base_price: 0, product_1_cart_position: 0, product_1_cart_match: false};

    // test steps
    test.slow();
    await bohoHomePage.goToBohoPage(d2c_boho_url);
    await bohoHomePage.userCloseBannerImageOnHomepage();
    await bohoHomePage.userClickSearchIcon();
    await bohoHomePage.userInputSearch(product_data);
    await bohoHomePage.userChooseProduct(product_data);

    await bohoProductDetailPage.UserChooseVarianWarna(product_data);
    await bohoProductDetailPage.UserChooseVarianSize(product_data);
    await bohoProductDetailPage.UseerAddQttButton();
    await bohoProductDetailPage.getAllData(pdp_data);
    await bohoProductDetailPage.userClickTambahKeKeranjang(product_data, promotion);
    await bohoProductDetailPage.userClickCartIcon();

    await bohoCartPage.userCheckAllProductsInTheirCart(cart_item_data, promotion);
    // await bohoCartPage.userInputAndValidateVoucherCode(voucher_code);
    await bohoCartPage.userCheckAppliedVoucherInCart(promotion);
    await bohoCartPage.userClickCheckoutButton();

    await bohoCheckoutpage.UserInputWilayahAddress(buyer_data);
    await bohoCheckoutpage.UserInputEmail(buyer_data);
    await bohoCheckoutpage.UserInputPhone(buyer_data);
    await bohoCheckoutpage.UserInputRecipientName(buyer_data);
    await bohoCheckoutpage.UserInputAddress(buyer_data);
    await bohoCheckoutpage.UserInputComment(buyer_data);
    await bohoCheckoutpage.userClickTNC();

    await bohoCheckoutpage.userValidateAllProductsInCheckout(cart_item_data, checkout_item_data);
    await bohoCheckoutpage.userCheckSelectedShippingCategory(checkout_data);
    await bohoCheckoutpage.userValidateVoucherInCheckout(promotion, checkout_data);
    await bohoCheckoutpage.userValidateShippingFee(checkout_data);
    await bohoCheckoutpage.UserValidateSubTotalPrice(checkout_item_data, checkout_data);
    await bohoCheckoutpage.userValidateTotalPrice(checkout_data);

 
});

