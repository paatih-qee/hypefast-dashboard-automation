const {test} = require('@playwright/test');
const {BohoD2C} = require('../../pages/d2c-bohopanna/BohoD2C');

let bohoMyAccountPage, bohoHomePage, bohoD2C, bohoProductDetailPage, bohoCartPage, bohoCheckoutpage, bohoOrderPaymentPage, bohoOrderReceivedPage;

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
    bohoMyAccountPage = bohoD2C.getBohoMyAccountPage();
    bohoOrderReceivedPage = bohoD2C.getBohoOrderReceivedPage();


});

test('Login Buyer buy single product ( tags: @bohoLogin @d2cBoho @BohoLogin1 )', async ({page})=>
{
    const d2c_boho_url = 'https://stagingbohopanna.kinsta.cloud/'
    const user_data = {username:'sdetautomation', password:'Masuk123!'}
    const buyer_data = {recipient_name:'jajang sodara', email:'jajang@gmail.com', phone_number: '8123456789', kode_pos: '17425', address: 'Jalan Raya No. 123', comment:'oke deh'}
    const product_data = { search: 'ANDY SET', name: 'ANDY SET', color: 'bronto', size: '11-12Y' };
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    const cart_data = {product_name :'',productName2:'', productName3:'', Product_qtt:'', Product_base_price:'', Product_subtotal_price:'', Product_total_base_price:'', product_sku:''}
    const checkout_data = {product_name:'', sub_total_price : '', shipping_fee:'', cod_fee: 0, discount_cod: 0, total_voucher_value:'', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', free_product_price:'', qtt_free_product:'', free_product_value:'', total_free_product_price:''}
    const voucher_code = {code:'bohoweb', discountValue:''}
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
    const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
    const payment_metode = {metode:'VA', bank_name : 'BCA'}
    const SucessOrderData = { order_number:'', transaction_date:'', order_total:'', email_order:'', payment_method:''}

    test.slow()
    await bohoHomePage.goToBohoPage(d2c_boho_url);
    await bohoHomePage.userCloseBannerImageOnHomepage();
    
    await bohoHomePage.userClickUserIcon();
    await bohoMyAccountPage.userInputUserName(user_data);
    await bohoMyAccountPage.userInputPassword(user_data);
    await bohoMyAccountPage.userClickLoginButton();

    await bohoProductDetailPage.userClickCartIcon();
    await bohoCartPage.userCheckCartIsEmpty();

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

    await bohoCheckoutpage.UserInputWilayahAddress(buyer_data);
    await bohoCheckoutpage.UserInputEmail(buyer_data);
    await bohoCheckoutpage.UserInputPhone(buyer_data);
    await bohoCheckoutpage.UserInputRecipientName(buyer_data);
    await bohoCheckoutpage.UserInputAddress(buyer_data);
    await bohoCheckoutpage.UserInputComment(buyer_data);

    await bohoCheckoutpage.userValidateFirstProduct(cart_data,checkout_data);
    await bohoCheckoutpage.userValidateFreeProductsInCheckout(promotion, checkout_data);
    await bohoCheckoutpage.userCheckSelectedShippingCategory(checkout_data);
    await bohoCheckoutpage.userValidateVoucherInCheckout(promotion, checkout_data);
    await bohoCheckoutpage.userValidateShippingFee(checkout_data);
    await bohoCheckoutpage.UserValidateSubTotalPrice(checkout_data)
    await bohoCheckoutpage.userValidateTotalPrice(checkout_data);
    
    await bohoCheckoutpage.userClickBayarSekarangButton();
    
    await bohoOrderPaymentPage.viewAllDataOrderInPopupPayment()
    await bohoOrderPaymentPage.validateFirstProductInPopupPayment(cart_data, order_payment_data);
    await bohoOrderPaymentPage.validatePromotionProductInPopupPayment(order_payment_data);
    await bohoOrderPaymentPage.userClickProcessPaymentButton();
    await bohoOrderPaymentPage.userChoosePaymentMetode(payment_metode);
    await bohoOrderPaymentPage.userChooceBankPayment(payment_metode);
    await bohoOrderPaymentPage.userClickPaymentSimulationButton();

    await bohoOrderReceivedPage.userSeeSucessOrderPage();
    await bohoOrderReceivedPage.getDataOrderReceivedPage(SucessOrderData);

    await bohoMyAccountPage.getdatacontainerOrderDetail(SucessOrderData);

});

test('Login Buyer buy single product using COD ( tags: @bohoLogin @d2cBoho @BohoLogin2 @Bohocod  )', async ({page})=>
    {
        const d2c_boho_url = 'https://stagingbohopanna.kinsta.cloud/'
        const user_data = {username:'sdetautomation', password:'Masuk123!'}
        const buyer_data = {recipient_name:'jajang sodara', email:'jajang@gmail.com', phone_number: '8123456789', kode_pos: '17425', address: 'Jalan Raya No. 123', comment:'oke deh'}
        const product_data = { search: 'ANDY SET', name: 'ANDY SET', color: 'bronto', size: '11-12Y' };
        const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
        const cart_data = {product_name :'',productName2:'', productName3:'', Product_qtt:'', Product_base_price:'', Product_subtotal_price:'', Product_total_base_price:'', product_sku:''}
        const checkout_data = {product_name:'', sub_total_price : '', shipping_fee:'', cod_fee: 0, discount_cod: 0, total_voucher_value:'', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', free_product_price:'', qtt_free_product:'', free_product_value:'', total_free_product_price:''}
        const voucher_code = {code:'bohoweb', discountValue:''}
        const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
        const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
        const payment_metode = {metode:'VA', bank_name : 'BCA'}
        const SucessOrderData = { order_number:'', transaction_date:'', order_total:'', email_order:'', payment_method:''}

        test.slow()
        await bohoHomePage.goToBohoPage(d2c_boho_url);
        await bohoHomePage.userCloseBannerImageOnHomepage();

        await bohoHomePage.userClickUserIcon();
        await bohoMyAccountPage.userInputUserName(user_data);
        await bohoMyAccountPage.userInputPassword(user_data);
        await bohoMyAccountPage.userClickLoginButton();

        await bohoProductDetailPage.userClickCartIcon();
        await bohoCartPage.userCheckCartIsEmpty();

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

        await bohoCheckoutpage.UserInputWilayahAddress(buyer_data);
        await bohoCheckoutpage.UserInputEmail(buyer_data);
        await bohoCheckoutpage.UserInputPhone(buyer_data);
        await bohoCheckoutpage.UserInputRecipientName(buyer_data);
        await bohoCheckoutpage.UserInputAddress(buyer_data);
        await bohoCheckoutpage.UserInputComment(buyer_data);

        await bohoCheckoutpage.userSelectShippingCategoryThatSupportCOD();
        await bohoCheckoutpage.userClickCODPaymentMethod();

        await bohoCheckoutpage.userValidateFirstProduct(cart_data,checkout_data);
        await bohoCheckoutpage.userValidateFreeProductsInCheckout(promotion, checkout_data);
        await bohoCheckoutpage.userCheckSelectedShippingCategory(checkout_data);
        await bohoCheckoutpage.userValidateVoucherInCheckout(promotion, checkout_data);
        await bohoCheckoutpage.userValidateShippingFee(checkout_data);
        await bohoCheckoutpage.userCheckandValidateCODPayment(checkout_data);
        await bohoCheckoutpage.UserValidateSubTotalPrice(checkout_data)
        await bohoCheckoutpage.userValidateTotalPrice(checkout_data);

        await bohoCheckoutpage.userClickBayarSekarangButton();
        await bohoCheckoutpage.userConfirmCODPaymentMethod();

        await bohoOrderReceivedPage.userSeeSucessOrderPage();
        await bohoOrderReceivedPage.getDataOrderReceivedPage(SucessOrderData);
        await bohoOrderReceivedPage.userValidateFirstProductInOrderReceivedPage(checkout_data)

        

    
    });

test('Login Buyer Batalkan Pesanan x  ( tags: @bohoLogin @d2cBoho @BohoLogin3 @bohoCancel1 )', async ({page})=>
    {
        const d2c_boho_url = 'https://stagingbohopanna.kinsta.cloud/'
        const user_data = {username:'sdetautomation', password:'Masuk123!'}
        const buyer_data = {recipient_name:'jajang sodara', email:'jajang@gmail.com', phone_number: '8123456789', kode_pos: '17425', address: 'Jalan Raya No. 123', comment:'oke deh'}
        const product_data = { search: 'ANDY SET', name: 'ANDY SET', color: 'bronto', size: '11-12Y' };
        const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
        const cart_data = {product_name :'',productName2:'', productName3:'', Product_qtt:'', Product_base_price:'', Product_subtotal_price:'', Product_total_base_price:'', product_sku:''}
        const checkout_data = {product_name:'', sub_total_price : '', shipping_fee:'', cod_fee: 0, discount_cod: 0, total_voucher_value:'', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', free_product_price:'', qtt_free_product:'', free_product_value:'', total_free_product_price:''}
        const voucher_code = {code:'bohoweb', discountValue:''}
        const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
        const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
        const payment_metode = {metode:'VA', bank_name : 'BCA'}
        const SucessOrderData = { order_number:'', transaction_date:'', order_total:'', email_order:'', payment_method:''}
    
        test.slow()
        await bohoHomePage.goToBohoPage(d2c_boho_url);
        await bohoHomePage.userCloseBannerImageOnHomepage();

        await bohoHomePage.userClickUserIcon();
        await bohoMyAccountPage.userInputUserName(user_data);
        await bohoMyAccountPage.userInputPassword(user_data);
        await bohoMyAccountPage.userClickLoginButton();

        await bohoProductDetailPage.userClickCartIcon();
        await bohoCartPage.userCheckCartIsEmpty();
    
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

        await bohoCheckoutpage.UserInputWilayahAddress(buyer_data);
        await bohoCheckoutpage.UserInputEmail(buyer_data);
        await bohoCheckoutpage.UserInputPhone(buyer_data);
        await bohoCheckoutpage.UserInputRecipientName(buyer_data);
        await bohoCheckoutpage.UserInputAddress(buyer_data);
        await bohoCheckoutpage.UserInputComment(buyer_data);

        await bohoCheckoutpage.userValidateFirstProduct(cart_data,checkout_data);
        await bohoCheckoutpage.userValidateFreeProductsInCheckout(promotion, checkout_data);
        await bohoCheckoutpage.userCheckSelectedShippingCategory(checkout_data);
        await bohoCheckoutpage.userValidateVoucherInCheckout(promotion, checkout_data);
        await bohoCheckoutpage.userValidateShippingFee(checkout_data);
        await bohoCheckoutpage.UserValidateSubTotalPrice(checkout_data)
        await bohoCheckoutpage.userValidateTotalPrice(checkout_data);

        await bohoCheckoutpage.userClickBayarSekarangButton();
        
        await bohoOrderPaymentPage.viewAllDataOrderInPopupPayment()
        await bohoOrderPaymentPage.validateFirstProductInPopupPayment(cart_data, order_payment_data);
        await bohoOrderPaymentPage.validatePromotionProductInPopupPayment(order_payment_data);
        await bohoOrderPaymentPage.userClickProcessPaymentButton();
        await bohoOrderPaymentPage.userChoosePaymentMetode(payment_metode);
        await bohoOrderPaymentPage.userChooceBankPayment(payment_metode);
        await bohoOrderPaymentPage.userClickPaymentSimulationButton()

        await bohoOrderReceivedPage.userSeeSucessOrderPage();
        await bohoOrderReceivedPage.getDataOrderReceivedPage(SucessOrderData)

        await bohoMyAccountPage.getdatacontainerOrderDetail(SucessOrderData);
        await bohoMyAccountPage.buyerGoToMyAccountPage();
        await bohoMyAccountPage.userClickLihatOrderanButton(SucessOrderData);
        await bohoMyAccountPage.userClickBatalkanOrderButton();
        await bohoMyAccountPage.userClickKonfirmasiBatalkanOrderButton();
        await bohoMyAccountPage.userValidateCanceledOrder(SucessOrderData, checkout_data);
        await bohoMyAccountPage.userClickFirstProductInOrderDetail();
        
        await bohoProductDetailPage.userValidateStockAfterCancelOrder(pdp_data);

    });


test('Login Buyer buy single product on prod ( tags: @d2cBoho @bohoProdLogin  @bohoProdLogin1 )', async ({page})=>
{
    const d2c_boho_url = 'https://bohopanna.com/'
    const user_data = {username:'muhamad.fatih@freelance.hypefast.id', password:'Masuk123!'}
    const product_data = { search: 'SHORT STRIPE SOCK', name: 'SHORT STRIPE SOCK', color: 'butter-cream', size: '1-2Y' };
    const buyer_data = {recipient_name:'TEST-BOHO-SDET-2025', email:'test-boho-sdet-2025@gmail.com', phone_number: '8123456789', kode_pos: '16120', address: 'Kota Ciseeng', comment:'ini untuk keperluan TESTING yaaa'}
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    const cart_data = {product_name :'',productName2:'', productName3:'', Product_qtt:'', Product_base_price:'', Product_subtotal_price:'', Product_total_base_price:'', product_sku:''}
    const checkout_data = {product_name:'', sub_total_price : '', shipping_fee:'', cod_fee: 0, discount_cod: 0, total_voucher_value:'', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', free_product_price:'', qtt_free_product:'', free_product_value:'', total_free_product_price:''}
    const voucher_code = {code:'bohoweb', discountValue:''}
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', voucher_name:'', voucher_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
    const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
    const payment_metode = {metode:'VA', bank_name : 'BCA'}
    const SucessOrderData = { order_number:'', transaction_date:'', order_total:'', email_order:'', payment_method:''}

    test.slow()
    await bohoHomePage.goToBohoPage(d2c_boho_url);
    await bohoHomePage.userCloseBannerImageOnHomepage();
    await bohoHomePage.userClickUserIcon();

    await bohoMyAccountPage.userInputUserName(user_data);
    await bohoMyAccountPage.userInputPassword(user_data);
    await bohoMyAccountPage.userClickLoginButton();

    await bohoProductDetailPage.userClickCartIcon();
    await bohoCartPage.userCheckCartIsEmpty();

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

    await bohoCheckoutpage.UserInputWilayahAddress(buyer_data);
    await bohoCheckoutpage.UserInputEmail(buyer_data);
    await bohoCheckoutpage.UserInputPhone(buyer_data);
    await bohoCheckoutpage.UserInputRecipientName(buyer_data);
    await bohoCheckoutpage.UserInputAddress(buyer_data);
    await bohoCheckoutpage.UserInputComment(buyer_data);

    await bohoCheckoutpage.userValidateFirstProduct(cart_data,checkout_data);
    await bohoCheckoutpage.userValidateFreeProductsInCheckout(promotion, checkout_data);
    await bohoCheckoutpage.userCheckSelectedShippingCategory(checkout_data);
    await bohoCheckoutpage.userValidateVoucherInCheckout(promotion, checkout_data);
    await bohoCheckoutpage.userValidateShippingFee(checkout_data);
    await bohoCheckoutpage.UserValidateSubTotalPrice(checkout_data)
    await bohoCheckoutpage.userValidateTotalPrice(checkout_data);

});
