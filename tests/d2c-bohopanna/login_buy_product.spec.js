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
    const checkout_data = {payment:'', product_name:'', sub_total_price : '', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', total_first_Free_product_price:'', qtt_free_product:''} 
    const voucher_code = {code:'bohoweb', discountValue:''}
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
    const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
    const payment_metode = {metode:'VA', bank_name : 'BCA'}
    const SucessOrderData = { order_number:'', transaction_date:'', order_total:'', email_order:'', payment_method:''}

    test.slow()
    await bohoHomePage.goToBohoPage(d2c_boho_url);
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

    await bohoCartPage.userCheckPromotionAplied(promotion);
    await bohoCartPage.userCheckfirstProductInCart(cart_data, pdp_data);
    await bohoCartPage.userInputAndValidateVoucherCode(voucher_code)
    await bohoCartPage.userClickCheckoutButton();

    await bohoCheckoutpage.UserInputEmail(buyer_data);
    await bohoCheckoutpage.UserInputPhone(buyer_data);
    await bohoCheckoutpage.UserInputRecipientName(buyer_data);
    await bohoCheckoutpage.UserInputAddress(buyer_data);
    await bohoCheckoutpage.UserInputWilayahAddress(buyer_data);
    await bohoCheckoutpage.UserInputComment(buyer_data);
    await bohoCheckoutpage.userValidateFirstProduct(cart_data,checkout_data);
    await bohoCheckoutpage.userValidateFreeProduct(promotion,checkout_data);
    await bohoCheckoutpage.UserValidateSubTotalPrice(checkout_data)
    await bohoCheckoutpage.userValidateTotalPrice(checkout_data, voucher_code, promotion);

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
        const checkout_data = {payment:'', product_name:'', sub_total_price : '', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', total_first_Free_product_price:'', qtt_free_product:''} 
        const voucher_code = {code:'bohoweb', discountValue:''}
        const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
        const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
        const payment_metode = {metode:'VA', bank_name : 'BCA'}
        const SucessOrderData = { order_number:'', transaction_date:'', order_total:'', email_order:'', payment_method:''}

        test.slow()
        await bohoHomePage.goToBohoPage(d2c_boho_url);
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
    
        await bohoCartPage.userCheckPromotionAplied(promotion);
        await bohoCartPage.userCheckfirstProductInCart(cart_data, pdp_data);
        await bohoCartPage.userInputAndValidateVoucherCode(voucher_code)
        await bohoCartPage.userClickCheckoutButton();

        await bohoCheckoutpage.UserInputEmail(buyer_data);
        await bohoCheckoutpage.UserInputPhone(buyer_data);
        await bohoCheckoutpage.UserInputRecipientName(buyer_data);
        await bohoCheckoutpage.UserInputAddress(buyer_data);
        await bohoCheckoutpage.UserInputWilayahAddress(buyer_data);
        await bohoCheckoutpage.UserInputComment(buyer_data);

        await bohoCheckoutpage.userChooseCodSupportedShippingOption();
        await bohoCheckoutpage.userClickCODPaymentMethod();

        await bohoCheckoutpage.userValidateFirstProduct(cart_data,checkout_data);
        await bohoCheckoutpage.userValidateFreeProduct(promotion,checkout_data);
        await bohoCheckoutpage.UserValidateSubTotalPrice(checkout_data)
        await bohoCheckoutpage.userValidateTotalPrice(checkout_data, voucher_code, promotion);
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
        const checkout_data = {payment:'', product_name:'', sub_total_price : '', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', total_first_Free_product_price:'', qtt_free_product:''} 
        const voucher_code = {code:'bohoweb', discountValue:''}
        const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
        const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
        const payment_metode = {metode:'VA', bank_name : 'BCA'}
        const SucessOrderData = { order_number:'', transaction_date:'', order_total:'', email_order:'', payment_method:''}
    
        test.slow()
        await bohoHomePage.goToBohoPage(d2c_boho_url);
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
    
        await bohoCartPage.userCheckPromotionAplied(promotion);
        await bohoCartPage.userCheckfirstProductInCart(cart_data, pdp_data);
        await bohoCartPage.userInputAndValidateVoucherCode(voucher_code)
        await bohoCartPage.userClickCheckoutButton();

        await bohoCheckoutpage.UserInputEmail(buyer_data);
        await bohoCheckoutpage.UserInputPhone(buyer_data);
        await bohoCheckoutpage.UserInputRecipientName(buyer_data);
        await bohoCheckoutpage.UserInputAddress(buyer_data);
        await bohoCheckoutpage.UserInputWilayahAddress(buyer_data);
        await bohoCheckoutpage.UserInputComment(buyer_data);
        await bohoCheckoutpage.userValidateFirstProduct(cart_data,checkout_data);
        await bohoCheckoutpage.userValidateFreeProduct(promotion,checkout_data);
        await bohoCheckoutpage.UserValidateSubTotalPrice(checkout_data)
        await bohoCheckoutpage.userValidateTotalPrice(checkout_data, voucher_code, promotion);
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


test('Login Buyer buy single product on prod ( tags: @bohoLogin @bohoProdLogin @d2cBoho @bohoProdLogin1 )', async ({page})=>
{
    const d2c_boho_url = 'https://bohopanna.com/'
    const user_data = {username:'muhamad.fatih@freelance.hypefast.id', password:'Masuk123!'}
    const product_data = { search: 'SHORT STRIPE SOCK', name: 'SHORT STRIPE SOCK', color: 'butter-cream', size: '1-2Y' };
    const buyer_data = {recipient_name:'TEST-BOHO-SDET-2025', email:'test-boho-sdet-2025@gmail.com', phone_number: '8123456789', kode_pos: '16120', address: 'Kota Ciseeng', comment:'ini untuk keperluan TESTING yaaa'}
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    const cart_data = {product_name :'',productName2:'', productName3:'', Product_qtt:'', Product_base_price:'', Product_subtotal_price:'', Product_total_base_price:'', product_sku:''}
    const checkout_data = {product_name:'', sub_total_price : '', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', total_first_Free_product_price:'', qtt_free_product:''} 
    const voucher_code = {code:'bohoweb22', discountValue:''}
    const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
    const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
    const payment_metode = {metode:'VA', bank_name : 'BCA'}
    const SucessOrderData = { order_number:'', transaction_date:'', order_total:'', email_order:'', payment_method:''}

    test.slow()
    await bohoHomePage.goToBohoPage(d2c_boho_url);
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

    await bohoCartPage.userCheckPromotionAplied(promotion);
    await bohoCartPage.userCheckfirstProductInCart(cart_data, pdp_data);
    // await bohoCartPage.userInputAndValidateVoucherCode(voucher_code)
    await bohoCartPage.userClickCheckoutButton();

    await bohoCheckoutpage.UserInputEmail(buyer_data);
    await bohoCheckoutpage.UserInputPhone(buyer_data);
    await bohoCheckoutpage.UserInputRecipientName(buyer_data);
    await bohoCheckoutpage.UserInputAddress(buyer_data);
    await bohoCheckoutpage.UserInputWilayahAddress(buyer_data);
    await bohoCheckoutpage.UserInputComment(buyer_data);
    await bohoCheckoutpage.userValidateFirstProduct(cart_data,checkout_data);
    await bohoCheckoutpage.userValidateFreeProduct(promotion,checkout_data);
    await bohoCheckoutpage.UserValidateSubTotalPrice(checkout_data)
    await bohoCheckoutpage.userValidateTotalPrice(checkout_data, voucher_code, promotion);

});

test('Login Buyer Batalkan Pesanan xx  ( tags: )', async ({page})=>
        {
            const d2c_cessa_url = 'https://stg-cessa-stgcessa.kinsta.cloud/'
            const user_data = {username:'sdetautomation', password:'Masuk123!'}
            
            await cessaHomePage.goToCessaPage(d2c_cessa_url);
            await cessaHomePage.userClickUserIcon();
        
            await cessaMyAccountPage.userInputUserName(user_data);
            await cessaMyAccountPage.userInputPassword(user_data);
            await cessaMyAccountPage.userClickLoginButton();
            await cessaMyAccountPage.getdatacontainerOrderDetail()
});

test('Login Buyer Melihat Pesanan xxx ( tags: )', async ({page})=>
        {
            const d2c_cessa_url = 'https://env-cessa-staging.kinsta.cloud/'
            const user_data = {username:'sdetautomation2', password:'Masuk123!'}
            const SucessOrderData = { order_number:'4278', transaction_date:'', order_total:'', email_order:'', payment_method:''}

            await cessaHomePage.goToCessaPage(d2c_cessa_url);
            await cessaHomePage.userClickUserIcon();

            await cessaMyAccountPage.userInputUserName(user_data);
            await cessaMyAccountPage.userInputPassword(user_data);
            await cessaMyAccountPage.userClickLoginButton();
            await cessaMyAccountPage.buyerGoToMyAccountPage();
            await cessaMyAccountPage.userClickPesananSaya();
            await cessaMyAccountPage.userClickLihatOrderanButton(SucessOrderData);
    });