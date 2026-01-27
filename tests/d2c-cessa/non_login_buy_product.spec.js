const {test} = require('@playwright/test');
const {CessaD2C} = require('../../pages/d2c-cessa/CessaD2C');
const randomizer = require('../../helper/randomizer_user_saas');

let cessaCheckoutPage,cessaD2C, cessaHomePage, cessaCartPage, cessaProductDetailPage, env, cessaOrderPaymentPage;

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    cessaD2C = new CessaD2C(page);
    cessaHomePage = cessaD2C.getCessaHomePage();
    cessaProductDetailPage = cessaD2C.getCessaProductDetailPage();
    cessaCartPage = cessaD2C.getCessaCartPage();
    cessaCheckoutPage = cessaD2C.getCessaCheckoutPage();
    cessaOrderPaymentPage = cessaD2C.getCessaOrderPaymentPage();

    env = process.env.ENV;
});

test('NON-LOGIN | STAGING-01 | VISITOR BUY A SINGLE PRODUCT ( tags:@d2cCessa @cessaNonLogin1 @cessaNonLogin @d2c-flaky-test-only)', async ({page})=>
{
    // homepage test data
    const d2c_cessa_url = 'https://env-cessa-staging.kinsta.cloud'

    // plp or pdp test data
    const product_data = {search : 'Cessa Hair & Body Wash', name:'Cessa Hair & Body Wash – Healthy Skin & Silky Smooth Hair', name2:'', name3:''}
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    
    // cart test data
    const cart_item_data = {total_products: 0, product_1_name: '', product_1_price: 0, product_1_qty: 0, product_1_type: '', product_1_has_editable_quantity: false, product_1_has_free_info: false, product_1_has_cross_sell_signal: false};
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:''}

    // checkout test data
    const voucher_code = {code:'internaltest', discountValue:''}
    const buyer_data = {first_name:'jajang', last_name:'sodara', email:'kuntulgandul@gmail.com', phone_number: '8123456789', kode_pos: '17425', address: 'Jalan Raya No. 123', comment:'oke deh'}
    const checkout_data = {sub_total_price : 0, total_price: 0, shipping_fee:'', cod_fee: 0, discount_cod: 0, total_voucher_value: 0, shipping_discount_value: 0}
    const checkout_item_data = {total_products: 0, product_1_name: '', product_1_qty: 0, product_1_subtotal: 0, product_1_type: '', product_1_base_price: 0, product_1_cart_position: 0, product_1_cart_match: false};
    
    // popup payment test data
    const popup_payment_item_data = {total_products: 0, product_1_name: '', product_1_qty: 0, product_1_base_price: 0, product_1_total_price: 0, product_1_type: '', product_1_cart_position: 0, product_1_cart_match: false};
    const payment_metode = {metode:'VA', bank_name : 'BCA'}

    // test steps
    test.slow();
    await cessaHomePage.goToCessaPage(d2c_cessa_url);
    await cessaHomePage.userCloseBannerImageOnHomepage();

    await cessaHomePage.userClickSearchIcon();
    await cessaHomePage.userInputSearch(product_data);
    await cessaHomePage.userChooseProduct(product_data);

    await cessaProductDetailPage.UseerAddQttButton();
    await cessaProductDetailPage.getAllData(pdp_data);
    await cessaProductDetailPage.userClickTambahKeKeranjang(product_data, promotion);
    await cessaProductDetailPage.userClickCartIcon();

    await cessaCartPage.userCheckAllProductsInTheirCart(cart_item_data, promotion);
    await cessaCartPage.userAppliedVoucherCode(voucher_code)
    await cessaCartPage.userCheckAppliedVoucherInCart(promotion);
    await cessaCartPage.userClickCheckoutButton();

    await cessaCheckoutPage.UserInputWilayahAddress(buyer_data);
    await cessaCheckoutPage.UserInputFirstName(buyer_data);
    //await cessaCheckoutPage.UserInputLastName(buyer_data);
    await cessaCheckoutPage.UserInputEmail(buyer_data);
    await cessaCheckoutPage.UserInputPhone(buyer_data);
    await cessaCheckoutPage.UserInputAddress(buyer_data);
    await cessaCheckoutPage.UserInputComment(buyer_data);

    await cessaCheckoutPage.userValidateAllProductsInCheckout(cart_item_data, checkout_item_data);
    await cessaCheckoutPage.userCheckSelectedShippingCategory(checkout_data);
    await cessaCheckoutPage.userValidateVoucherInCheckout(promotion, checkout_data);
    await cessaCheckoutPage.userValidateShippingFee(checkout_data);
    await cessaCheckoutPage.UserValidateSubTotalPrice(checkout_item_data, checkout_data);
    await cessaCheckoutPage.userValidateTotalPrice(checkout_data);

    await cessaCheckoutPage.userClickTNC();
    await cessaCheckoutPage.userClickBayarSekarangButton();

    await cessaOrderPaymentPage.userValidateAllProductsInPopupPayment(cart_item_data, popup_payment_item_data);
    await cessaOrderPaymentPage.userClickProcessPaymentButton();
    await cessaOrderPaymentPage.userChoosePaymentMetode(payment_metode);
    await cessaOrderPaymentPage.userChooceBankPayment(payment_metode);

});

test('NON-LOGIN | PRODUCTION-01 | VISITOR BUY A SINGLE PRODUCT ( tags:@d2cCessa @cessaProdNonLogin @cessaProdNonLogin1)', async ({page})=>
{
    // homepage test data
    const d2c_cessa_url = 'https://cessanatural.com/'

    // plp or pdp test data
    const product_data = {search : 'Cessa Baby Itch Away', name:'Cessa Baby Itch Away – Natural Essential Oil Menghidari Nyamuk/Serangga', name2:'', name3:''}
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}

    // cart test data
    const cart_item_data = {total_products: 0, product_1_name: '', product_1_price: 0, product_1_qty: 0, product_1_type: '', product_1_has_editable_quantity: false, product_1_has_free_info: false, product_1_has_cross_sell_signal: false};
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:''}

    // checkout test data
    const voucher_code = {code:'internaltest', discountValue:''}
    const buyer_data = {first_name:'TEST-CES-SDET-2025', last_name:'', email:'muhamad.fatih@intern.hypefast.id', phone_number: '8123456789', kode_pos: '16120', address: 'Kota Ciseeng', comment:'ini untuk keperluan TESTING yaaa'}
    const checkout_data = {sub_total_price : 0, total_price: 0, shipping_fee:'', cod_fee: 0, discount_cod: 0, total_voucher_value: 0, shipping_discount_value: 0}
    const checkout_item_data = {total_products: 0, product_1_name: '', product_1_qty: 0, product_1_subtotal: 0, product_1_type: '', product_1_base_price: 0, product_1_cart_position: 0, product_1_cart_match: false};
    
    // test steps
    test.slow();
    await cessaHomePage.goToCessaPage(d2c_cessa_url);
    await cessaHomePage.userCloseBannerImageOnHomepage();
    await cessaHomePage.userClickSearchIcon();
    await cessaHomePage.userInputSearch(product_data);
    await cessaHomePage.userChooseProduct(product_data);

    await cessaProductDetailPage.UseerAddQttButton();
    await cessaProductDetailPage.getAllData(pdp_data);
    await cessaProductDetailPage.userClickTambahKeKeranjang(product_data, promotion);
    await cessaProductDetailPage.userClickCartIcon();

    await cessaCartPage.userCheckAllProductsInTheirCart(cart_item_data, promotion);
    // await cessaCartPage.userAppliedVoucherCode(voucher_code)
    await cessaCartPage.userCheckAppliedVoucherInCart(promotion);
    await cessaCartPage.userClickCheckoutButton();

    await cessaCheckoutPage.UserInputAddress(buyer_data);
    await cessaCheckoutPage.UserInputFirstName(buyer_data);
    //await cessaCheckoutPage.UserInputLastName(buyer_data);
    await cessaCheckoutPage.UserInputWilayahAddress(buyer_data);
    await cessaCheckoutPage.UserInputEmail(buyer_data);
    await cessaCheckoutPage.UserInputPhone(buyer_data);
    await cessaCheckoutPage.UserInputComment(buyer_data);
    await cessaCheckoutPage.userClickTNC();

    await cessaCheckoutPage.userValidateAllProductsInCheckout(cart_item_data, checkout_item_data);
    await cessaCheckoutPage.userCheckSelectedShippingCategory(checkout_data);
    await cessaCheckoutPage.userValidateVoucherInCheckout(promotion, checkout_data);
    await cessaCheckoutPage.userValidateShippingFee(checkout_data);
    await cessaCheckoutPage.UserValidateSubTotalPrice(checkout_item_data, checkout_data);
    await cessaCheckoutPage.userValidateTotalPrice(checkout_data);

});


