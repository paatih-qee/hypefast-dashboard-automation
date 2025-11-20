const {test} = require('@playwright/test');
const {LuxcrimeD2C} = require('../../pages/d2c-luxcrime/LuxcrimeD2C');

let luxcrimeD2C, luxcrimeHomePage, luxcrimeProductDetailPage, env, luxcrimeCartPage, luxcrimeCheckoutPage, luxcrimeOrderPaymentPage;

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

    env = process.env.ENV;
});

test('Buyer buy single product non login ( tags:@d2cLuxcrime @luxcrime1 @luxcrimeNonLogin @luxcrimeNonLogin1)', async ({page})=>
{
    const d2c_luxcrime_url = 'https://stg-luxcrime-staging.kinsta.cloud/'
    const product_data = { search: 'Luxcrime Perfecting Cover Cushion', name: 'Luxcrime Perfecting Cover Cushion – Velvet Matte SPF 50 PA ++', shade: 'C01', size: 'Normal', name2:'', name3:'' };
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    const cart_data = { product_name: '', productName2: '', productName3: '', Product_qtt: '', Product_base_price: '', Product_subtotal_price: '', Product_total_base_price: '', product_sku: '' };
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
    const voucher_code = {code:'promolimapuluh', discountValue:''}
    const buyer_data = {recipient_name: 'Arip Seluncur', email:'aripseluncur@gmail.com', phone_number: '8123456789', kode_pos: '16120', address: 'Kota Ciseeng', comment:'oke deh'}
    const checkout_data = {product_name:'', sub_total_price : '', shipping_fee:'', cod_fee: 0, discount_cod: 0, total_voucher_value:'', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', free_product_price:'', qtt_free_product:'', free_product_value:'', total_free_product_price:''}
    const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
    const payment_metode = {metode:'VA', bank_name : 'BCA'}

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

    await luxcrimeCartPage.userCheckfirstProductInCart(cart_data, pdp_data);
    await luxcrimeCartPage.userCheckFreeProductInCart(promotion);
    await luxcrimeCartPage.userInputAndValidateVoucherCode(voucher_code);
    await luxcrimeCartPage.userCheckAppliedVoucherInCart(promotion);
    await luxcrimeCartPage.userClickCheckoutButton();

    await luxcrimeCheckoutPage.UserInputEmail(buyer_data);
    await luxcrimeCheckoutPage.UserInputPhone(buyer_data);
    await luxcrimeCheckoutPage.UserInputRecipientName(buyer_data);
    await luxcrimeCheckoutPage.UserInputAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputWilayahAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputComment(buyer_data);

    await luxcrimeCheckoutPage.userValidateFirstProduct(cart_data,checkout_data);
    await luxcrimeCheckoutPage.userValidateFreeProductsInCheckout(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateVoucherInCheckout(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateShippingDiscount(promotion, checkout_data);
    await luxcrimeCheckoutPage.UserValidateSubTotalPrice(checkout_data)
    await luxcrimeCheckoutPage.userValidateTotalPrice(checkout_data);

    await luxcrimeCheckoutPage.userClickTNC();
    await luxcrimeCheckoutPage.userClickBayarSekarangButton();

    await luxcrimeOrderPaymentPage.viewAllDataOrderInPopupPayment()
    await luxcrimeOrderPaymentPage.validateFirstProductInPopupPayment(cart_data, order_payment_data);
    await luxcrimeOrderPaymentPage.validatePromotionProductInPopupPayment(order_payment_data);
    await luxcrimeOrderPaymentPage.userClickProcessPaymentButton();
    await luxcrimeOrderPaymentPage.userChoosePaymentMetode(payment_metode);
    await luxcrimeOrderPaymentPage.userChooceBankPayment(payment_metode);
    // await luxcrimeOrderPaymentPage.userClickPaymentSimulationButton(); // payment success and order created

});

test('Non Login Buyer Buy Single Product on Prod (tags: @d2cLuxcrime @luxcrimeProdNonLogin @luxcrimeProdNonLogin1)', async ({page})=>{
    const d2c_luxcrime_url = 'https://luxcrime.com/'
    const product_data = { search: 'Luxcrime Blur & Cover Two Way Cake Silk Glow', name: 'Luxcrime Blur & Cover Two Way Cake Silk Glow', shade: 'Buttercream', size: 'Normal Size', name2:'', name3:'' };
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    const cart_data = { product_name: '', productName2: '', productName3: '', Product_qtt: '', Product_base_price: '', Product_subtotal_price: '', Product_total_base_price: '', product_sku: '' };
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
    const voucher_code = {code:'testkuponprod', discountValue:''}
    const buyer_data = {recipient_name: 'TEST-LUX-SDET-2025', email:'test-lux-sdet-2025@gmail.com', phone_number: '8123456789', kode_pos: '16120', address: 'Kota Ciseeng', comment:'ini untuk keperluan TESTING yaaa'}
    const checkout_data = {product_name:'', sub_total_price : '', shipping_fee:'', cod_fee: 0, discount_cod: 0, total_voucher_value:'', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', free_product_price:'', qtt_free_product:'', free_product_value:'', total_free_product_price:''}
    const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
    const payment_metode = {metode:'VA', bank_name : 'BCA'}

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

    await luxcrimeCartPage.userCheckfirstProductInCart(cart_data, pdp_data);
    await luxcrimeCartPage.userCheckFreeProductInCart(promotion);
    // await luxcrimeCartPage.userInputAndValidateVoucherCode(voucher_code);
    await luxcrimeCartPage.userCheckAppliedVoucherInCart(promotion);
    await luxcrimeCartPage.userClickCheckoutButton();

    await luxcrimeCheckoutPage.UserInputEmail(buyer_data);
    await luxcrimeCheckoutPage.UserInputPhone(buyer_data);
    await luxcrimeCheckoutPage.UserInputRecipientName(buyer_data);
    await luxcrimeCheckoutPage.UserInputAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputWilayahAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputComment(buyer_data);
    await luxcrimeCheckoutPage.userClickTNC();

    await luxcrimeCheckoutPage.userValidateFirstProduct(cart_data,checkout_data);
    await luxcrimeCheckoutPage.userValidateFreeProductsInCheckout(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateVoucherInCheckout(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateShippingDiscount(promotion, checkout_data);
    await luxcrimeCheckoutPage.UserValidateSubTotalPrice(checkout_data)
    await luxcrimeCheckoutPage.userValidateTotalPrice(checkout_data);

});

test('Non Login buyer buy single product without diskon ongkir ( tags:@d2cLuxcrime @luxcrimeNonLogin2 @luxcrimeNonLogin @luxcrimeNonOngkir )', async ({page})=>
{
    const d2c_luxcrime_url = 'https://stg-luxcrime-staging.kinsta.cloud/'
    const product_data = { search: 'Luxcrime Retractable Eyeliner Gel', name: 'Luxcrime Retractable Eyeliner Gel', shade: 'Ivory', size: '', name2:'', name3:'' };
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    const cart_data = { product_name: '', productName2: '', productName3: '', Product_qtt: '', Product_base_price: '', Product_subtotal_price: '', Product_total_base_price: '', product_sku: '' };
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
    const voucher_code = {code:'promolimapuluh', discountValue:''}
    const buyer_data = {recipient_name: 'Arip Seluncur', email:'aripseluncur@gmail.com', phone_number: '8123456789', kode_pos: '16120', address: 'Kota Ciseeng', comment:'oke deh'}
    const checkout_data = {product_name:'', sub_total_price : '', shipping_fee:'', cod_fee: 0, discount_cod: 0, total_voucher_value:'', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', free_product_price:'', qtt_free_product:'', free_product_value:'', total_free_product_price:''}
    const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
    const payment_metode = {metode:'VA', bank_name : 'BCA'}

    test.slow();
    await luxcrimeHomePage.goToLuxcrimePage(d2c_luxcrime_url);
    await luxcrimeHomePage.userCloseBannerImageOnHomepage();

    await luxcrimeHomePage.userClickSearchIcon();
    await luxcrimeHomePage.userInputSearch(product_data);
    await luxcrimeHomePage.userChooseProduct(product_data);

    await luxcrimeProductDetailPage.userChooseVariantShade(product_data);
    //await luxcrimeProductDetailPage.userChooseVariantSize(product_data);
    await luxcrimeProductDetailPage.userAddQttButton();
    await luxcrimeProductDetailPage.getAllData(pdp_data);
    await luxcrimeProductDetailPage.userClickTambahKeKeranjang(product_data, promotion);
    await luxcrimeProductDetailPage.userClickCartIcon();

    await luxcrimeCartPage.userCheckfirstProductInCart(cart_data, pdp_data);
    await luxcrimeCartPage.userCheckFreeProductInCart(promotion);
    await luxcrimeCartPage.userInputAndValidateVoucherCode(voucher_code);
    await luxcrimeCartPage.userCheckAppliedVoucherInCart(promotion);
    await luxcrimeCartPage.userClickCheckoutButton();

    await luxcrimeCheckoutPage.UserInputWilayahAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputEmail(buyer_data);
    await luxcrimeCheckoutPage.UserInputPhone(buyer_data);
    await luxcrimeCheckoutPage.UserInputRecipientName(buyer_data);
    await luxcrimeCheckoutPage.UserInputAddress(buyer_data);
    await luxcrimeCheckoutPage.UserInputComment(buyer_data);

    await luxcrimeCheckoutPage.userValidateFirstProduct(cart_data,checkout_data);
    await luxcrimeCheckoutPage.userValidateFreeProductsInCheckout(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateVoucherInCheckout(promotion, checkout_data);
    await luxcrimeCheckoutPage.userValidateShippingFee(promotion, checkout_data);
    await luxcrimeCheckoutPage.UserValidateSubTotalPrice(checkout_data)
    await luxcrimeCheckoutPage.userValidateTotalPrice(checkout_data);

    await luxcrimeCheckoutPage.userClickTNC();
    await luxcrimeCheckoutPage.userClickBayarSekarangButton();

    await luxcrimeOrderPaymentPage.validateFirstProductInPopupPayment(cart_data, order_payment_data);
    await luxcrimeOrderPaymentPage.userClickProcessPaymentButton();
    await luxcrimeOrderPaymentPage.userChoosePaymentMetode(payment_metode);
    await luxcrimeOrderPaymentPage.userChooceBankPayment(payment_metode);
    // await luxcrimeOrderPaymentPage.userClickPaymentSimulationButton(); // payment success and order created

});