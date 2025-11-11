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

test('Buyer buy single product non login from home page ( tags:@d2cBoho @bohoNonLogin @bohoNonLogin1)', async ({page})=>
{
    const d2c_boho_url = 'https://stagingbohopanna.kinsta.cloud/'
    const product_data = { search: 'ANDY SET', name: 'ANDY SET', color: 'bronto', size: '11-12Y' };
    const buyer_data = {recipient_name:'jajang sodara', email:'kuntulgandul@gmail.com', phone_number: '8123456789', kode_pos: '17425', address: 'Jalan Raya No. 123', comment:'oke deh'}
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    const cart_data = {product_name :'',productName2:'', productName3:'', Product_qtt:'', Product_base_price:'', Product_subtotal_price:'', Product_total_base_price:'', product_sku:''}
    const checkout_data = {product_name:'', sub_total_price : '', shipping_fee:'', cod_fee:'', total_voucher_value:'', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', free_product_price:'', qtt_free_product:'', free_product_value:'', total_free_product_price:''}
    const voucher_code = {code:'bohoweb', discountValue:''}
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
    const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
    const payment_metode = {metode:'VA', bank_name : 'BCA'}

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

    await bohoCartPage.userCheckfirstProductInCart(cart_data, pdp_data);
    await bohoCartPage.userCheckFreeProductInCart(promotion);
    await bohoCartPage.userInputAndValidateVoucherCode(voucher_code);
    await bohoCartPage.userCheckAppliedVoucherInCart(promotion);
    await bohoCartPage.userClickCheckoutButton();

    await bohoCheckoutpage.UserInputEmail(buyer_data);
    await bohoCheckoutpage.UserInputPhone(buyer_data);
    await bohoCheckoutpage.UserInputRecipientName(buyer_data);
    await bohoCheckoutpage.UserInputAddress(buyer_data);
    await bohoCheckoutpage.UserInputWilayahAddress(buyer_data);
    await bohoCheckoutpage.UserInputComment(buyer_data);

    await bohoCheckoutpage.userValidateFirstProduct(cart_data,checkout_data);
    await bohoCheckoutpage.userValidateFreeProductsInCheckout(promotion, checkout_data);
    await bohoCheckoutpage.userValidateVoucherInCheckout(promotion, checkout_data);
    await bohoCheckoutpage.userValidateShippingFee(promotion, checkout_data);
    await bohoCheckoutpage.UserValidateSubTotalPrice(checkout_data)
    await bohoCheckoutpage.userValidateTotalPrice(checkout_data);

    await bohoCheckoutpage.userClickTNC();
    await bohoCheckoutpage.userClickBayarSekarangButton();

    await bohoOrderPaymentPage.viewAllDataOrderInPopupPayment()
    await bohoOrderPaymentPage.validateFirstProductInPopupPayment(cart_data, order_payment_data);
    await bohoOrderPaymentPage.validatePromotionProductInPopupPayment(order_payment_data);
    await bohoOrderPaymentPage.userClickProcessPaymentButton();
    await bohoOrderPaymentPage.userChoosePaymentMetode(payment_metode);
    await bohoOrderPaymentPage.userChooceBankPayment(payment_metode);


    
    
});


test('Non Login Buyer Buy Single Product on Prod (tags: @d2cBoho @bohoProdNonLogin @bohoProdNonLogin1)', async ({page})=>
{
    const d2c_boho_url = 'https://bohopanna.com/'
    const product_data = { search: 'SHORT STRIPE SOCK', name: 'SHORT STRIPE SOCK', color: 'butter-cream', size: '1-2Y' };
    const buyer_data = {recipient_name:'TEST-BOHO-SDET-2025', email:'test-boho-sdet-2025@gmail.com', phone_number: '8123456789', kode_pos: '16120', address: 'Kota Ciseeng', comment:'ini untuk keperluan TESTING yaaa'}
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    const cart_data = {product_name :'',productName2:'', productName3:'', Product_qtt:'', Product_base_price:'', Product_subtotal_price:'', Product_total_base_price:'', product_sku:''}
    const checkout_data = {product_name:'', sub_total_price : '', shipping_fee:'', cod_fee:'', total_voucher_value:'', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', free_product_price:'', qtt_free_product:'', free_product_value:'', total_free_product_price:''}
    const voucher_code = {code:'bohoweb', discountValue:''}
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
    const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
    const payment_metode = {metode:'VA', bank_name : 'BCA'}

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

    await bohoCartPage.userCheckfirstProductInCart(cart_data, pdp_data);
    await bohoCartPage.userCheckFreeProductInCart(promotion);
    // await bohoCartPage.userInputAndValidateVoucherCode(voucher_code);
    await bohoCartPage.userCheckAppliedVoucherInCart(promotion);
    await bohoCartPage.userClickCheckoutButton();

    await bohoCheckoutpage.UserInputEmail(buyer_data);
    await bohoCheckoutpage.UserInputPhone(buyer_data);
    await bohoCheckoutpage.UserInputRecipientName(buyer_data);
    await bohoCheckoutpage.UserInputAddress(buyer_data);
    await bohoCheckoutpage.UserInputWilayahAddress(buyer_data);
    await bohoCheckoutpage.UserInputComment(buyer_data);
    await bohoCheckoutpage.userClickTNC();

    await bohoCheckoutpage.userValidateFirstProduct(cart_data,checkout_data);
    await bohoCheckoutpage.userValidateFreeProductsInCheckout(promotion, checkout_data);
    await bohoCheckoutpage.userValidateVoucherInCheckout(promotion, checkout_data);
    await bohoCheckoutpage.userValidateShippingFee(promotion, checkout_data);
    await bohoCheckoutpage.UserValidateSubTotalPrice(checkout_data)
    await bohoCheckoutpage.userValidateTotalPrice(checkout_data);

 
});

// ngetes aja 
test('Tes Promosi (tags: @testpromo1)', async ({page})=>
{
    const product_data = { search: 'ASHER SHORT HOODIE', name: 'ASHER SHORT HOODIE', color: 'fog', size: '1Y' };
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
    const checkout_data = {product_name:'', sub_total_price : '', total_first_product_price:'', qtt_first_product:'', product_Free_name:'', total_first_Free_product_price:'', qtt_free_product:'', free_product_value:''} 
    

    await page.goto('https://bohopanna.com/product/asher-short-hoodie/');
    await bohoProductDetailPage.UserChooseVarianWarna(product_data);
    await bohoProductDetailPage.UserChooseVarianSize(product_data);
    await bohoProductDetailPage.UseerAddQttButton();
    await bohoProductDetailPage.userClickTambahKeKeranjang(product_data, promotion);
    await bohoProductDetailPage.userClickCartIcon();

    await bohoCartPage.userCheckFreeProductInCart(promotion);
    await bohoCartPage.userCheckAppliedCoupon(promotion);
    await bohoCartPage.userClickCheckoutButton();

    await bohoCheckoutpage.userValidateFreeProductsInCheckout(promotion, checkout_data);
    

});

test('Test validasi (tags: @testvalidasi1)', async ({page})=> {
    const d2c_boho_url = 'https://stagingbohopanna.kinsta.cloud/'
    const product_data = { search: 'ANDY SET', name: 'ANDY SET', color: 'bronto', size: '11-12Y' };
    const buyer_data = {recipient_name:'jajang sodara', email:'kuntulgandul@gmail.com', phone_number: '8123456789', kode_pos: '17425', address: 'Jalan Raya No. 123', comment:'oke deh'}
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    const cart_data = {product_name :'',productName2:'', productName3:'', Product_qtt:'', Product_base_price:'', Product_subtotal_price:'', Product_total_base_price:'', product_sku:''}
    const checkout_data = {product_name:'', sub_total_price : '', shipping_fee:'', cod_fee:'', total_voucher_value:'', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', free_product_price:'', qtt_free_product:'', free_product_value:'', total_free_product_price:''}
    const voucher_code = {code:'bohoweb', discountValue:''}
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
    const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
    const payment_metode = {metode:'VA', bank_name : 'BCA'}

    await page.goto('https://stagingbohopanna.kinsta.cloud/product/andy-set/');

    await bohoProductDetailPage.UserChooseVarianWarna(product_data);
    await bohoProductDetailPage.UserChooseVarianSize(product_data);
    await bohoProductDetailPage.UseerAddQttButton();
    await bohoProductDetailPage.getAllData(pdp_data);
    await bohoProductDetailPage.userClickTambahKeKeranjang(product_data, promotion);
    await bohoProductDetailPage.userClickCartIcon();

    await bohoCartPage.userCheckfirstProductInCart(cart_data, pdp_data);
    await bohoCartPage.userCheckFreeProductInCart(promotion);
    await bohoCartPage.userInputAndValidateVoucherCode(voucher_code);
    await bohoCartPage.userCheckAppliedVoucherInCart(promotion);
    await bohoCartPage.userClickCheckoutButton();
    
    await bohoCheckoutpage.UserInputWilayahAddress(buyer_data);
    await bohoCheckoutpage.UserInputComment(buyer_data);
    await bohoCheckoutpage.userValidateFirstProduct(cart_data,checkout_data);
    await bohoCheckoutpage.userValidateFreeProductsInCheckout(promotion, checkout_data);
    await bohoCheckoutpage.userValidateVoucherInCheckout(promotion, checkout_data);
    await bohoCheckoutpage.userValidateShippingFee(promotion, checkout_data);
    await bohoCheckoutpage.UserValidateSubTotalPrice(checkout_data)
    await bohoCheckoutpage.userValidateTotalPrice(checkout_data);

});
