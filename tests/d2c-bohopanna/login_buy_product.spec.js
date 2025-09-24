const {test} = require('@playwright/test');
const {BohoD2C} = require('../../pages/d2c-bohopanna/BohoD2C');

let bohoMyAccountPage, bohoHomePage, bohoD2C, bohoProductDetailPage, bohoCartPage, bohoCheckoutpage, bohoOrderPaymentPage;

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


});

test('Login Buyer buy single product ( tags: @bohoLogin @d2cBoho @BohoLogin1 )', async ({page})=>
{
    const d2c_boho_url = 'https://stagingbohopanna.kinsta.cloud/'
    const user_data = {username:'sdetautomation', password:'Masuk123!'}
    const buyer_data = {first_name:'jajang', last_name:'sodara', email:'jajang@gmail.com', phone_number: '8123456789', kode_pos: '17425', address: 'Jalan Raya No. 123', comment:'oke deh'}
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

    await bohoHomePage.goToBohoPage(d2c_boho_url);
    await bohoHomePage.userChooseProduct(product_data);
    await bohoProductDetailPage.UserChooseVarianWarna(product_data);
    await bohoProductDetailPage.UserChooseVarianSize(product_data);

    ///
    await bohoProductDetailPage.UseerAddQttButton();
    await bohoProductDetailPage.getAllData(pdp_data);
    await bohoProductDetailPage.userClickTambahKeKeranjang(product_data, promotion);
    await bohoProductDetailPage.userClickCartIcon();

    await bohoCartPage.userCheckPromotionAplied(promotion);
    await bohoCartPage.userCheckfirstProductInCheckout(cart_data, pdp_data);
    await bohoCartPage.userInputAndValidateVoucherCode(voucher_code)
    await bohoCartPage.userClickCheckoutButton();

    await bohoCheckoutpage.UserInputFirstName(buyer_data);
    await bohoCheckoutpage.UserInputLastName(buyer_data);
    await bohoCheckoutpage.UserInputWilayahAddress(buyer_data);
    await bohoCheckoutpage.UserInputEmail(buyer_data);
    await bohoCheckoutpage.UserInputPhone(buyer_data);
    await bohoCheckoutpage.UserInputAddress(buyer_data);
    await bohoCheckoutpage.UserInputComment(buyer_data);
    await bohoCheckoutpage.userValidateFirstProduct(cart_data,checkout_data);
    await bohoCheckoutpage.userValidateFreeProduct(promotion,checkout_data);
    await bohoCheckoutpage.UserValidateSubTotalPrice(checkout_data)
    await bohoCheckoutpage.userValidateTotalPrice(checkout_data, voucher_code, promotion);
    //await bohoCheckoutpage.userClickTNC();

    await bohoCheckoutpage.userClickBayarSekarangButton();
    await bohoOrderPaymentPage.viewAllDataOrderInPopupPayment()
    await bohoOrderPaymentPage.validateFirstProductInPopupPayment(cart_data, order_payment_data);
    await bohoOrderPaymentPage.validatePromotionProductInPopupPayment(order_payment_data);
    await bohoOrderPaymentPage.userClickProcessPaymentButton();
    await bohoOrderPaymentPage.userChoosePaymentMetode(payment_metode);
    await bohoOrderPaymentPage.userChooceBankPayment(payment_metode);

    //await cessaOrderPaymentPage.userClickPaymentSimulationButton()

    //await cessaOrderReceivedPage.userSeeSucessOrderPage();
    //await cessaOrderReceivedPage.getDataOrderReceivedPage(SucessOrderData)

    //await cessaMyAccountPage.getdatacontainerOrderDetail(SucessOrderData)

});

test('Login Buyer buy single product using COD ( tags:  )', async ({page})=>
    {
        const d2c_cessa_url = 'https://env-cessa-staging.kinsta.cloud'
        const user_data = {username:'sdetautomation1', password:'Masuk123!'}
        const buyer_data = {first_name:'jajang', last_name:'sodara', email:'jajang@gmail.com', phone_number: '8123456789', kode_pos: '17425', address: 'Jalan Raya No. 123', comment:'oke deh'}
        const product_data = {search : 'Cessa Hair & Body Wash', name:'Cessa Hair & Body Wash – Healthy Skin & Silky Smooth Hair', name2:'', name3:''}
        const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
        const cart_data = {product_name :'',productName2:'', productName3:'', Product_qtt:'', Product_base_price:'', Product_subtotal_price:'', Product_total_base_price:'', product_sku:''}
        const checkout_data = {payment:'cod',product_name:'', sub_total_price : '', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', total_first_Free_product_price:'', qtt_free_product:''} 
        const voucher_code = {code:'internaltest', discountValue:''}
        const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
        const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
        const payment_metode = {metode:'VA', bank_name : 'BCA'}
        const SucessOrderData = { order_number:'', transaction_date:'', order_total:'', email_order:'', payment_method:''}

        test.slow()
        await cessaHomePage.goToCessaPage(d2c_cessa_url);
        await cessaHomePage.userClickUserIcon();
    
        await cessaMyAccountPage.userInputUserName(user_data);
        await cessaMyAccountPage.userInputPassword(user_data);
        await cessaMyAccountPage.userClickLoginButton();

        await cessaProductDetailPage.userClickCartIcon();
        await cessaCartPage.userCheckCartIsEmpty();

        await cessaHomePage.userClickSearchIcon();
        await cessaHomePage.userInputSearch(product_data);
        await cessaHomePage.userChooseProduct(product_data);
    
        await cessaProductDetailPage.UseerAddQttButton();
        await cessaProductDetailPage.getAllData(pdp_data);
        await cessaProductDetailPage.userClickTambahKeKeranjang(product_data, promotion);
        await cessaProductDetailPage.userClickCartIcon();
    
        await cessaCartPage.userCheckPromotionAplied(promotion);
        await cessaCartPage.userCheckfirstProductInCheckout(cart_data, pdp_data);
        await cessaCartPage.userInputAndValidateVoucherCode(voucher_code)
        await cessaCartPage.userClickCheckoutButton();

        await cessaCheckoutPage.UserInputFirstName(buyer_data);
        await cessaCheckoutPage.UserInputLastName(buyer_data);
        await cessaCheckoutPage.UserInputWilayahAddress(buyer_data);
        await cessaCheckoutPage.UserInputEmail(buyer_data);
        await cessaCheckoutPage.UserInputPhone(buyer_data);
        await cessaCheckoutPage.UserInputAddress(buyer_data);
        await cessaCheckoutPage.UserInputComment(buyer_data);

        await cessaCheckoutPage.userClickCODPaymentMethod();

        await cessaCheckoutPage.userValidateFirstProduct(cart_data,checkout_data);
        await cessaCheckoutPage.userValidateFreeProduct(promotion,checkout_data);
        await cessaCheckoutPage.UserValidateSubTotalPrice(checkout_data)
        await cessaCheckoutPage.userValidateTotalPrice(checkout_data, voucher_code, promotion);
        await cessaCheckoutPage.userClickBayarSekarangButton();
        await cessaCheckoutPage.userConfirmCODPaymentMethod();

        await cessaOrderReceivedPage.userSeeSucessOrderPage();
        await cessaOrderReceivedPage.getDataOrderReceivedPage(SucessOrderData);
        await cessaOrderReceivedPage.userValidateFirstProductInOrderReceivedPage(checkout_data)

        

    
    });

test('Login Buyer Batalkan Pesanan x  ( tags: )', async ({page})=>
    {
        const d2c_cessa_url = 'https://env-cessa-staging.kinsta.cloud'
        const user_data = {username:'sdetautomation2', password:'Masuk123!'}
        const buyer_data = {first_name:'leo', last_name:'messi', email:'testemail.leomessi@gmail.com', phone_number: '8123456789', kode_pos: '16120', address: 'Kota Ciseeng', comment:'oke deh'}
        const product_data = {search : 'Cessa Hair & Body Wash', name:'Cessa Hair & Body Wash – Healthy Skin & Silky Smooth Hair', name2:'', name3:''}
        const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
        const cart_data = {product_name :'',productName2:'', productName3:'', Product_qtt:'', Product_base_price:'', Product_subtotal_price:'', Product_total_base_price:'', product_sku:''}
        const checkout_data = {product_name:'', sub_total_price : '', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', total_first_Free_product_price:'', qtt_free_product:''} 
        const voucher_code = {code:'internaltest', discountValue:''}
        const promotion = {diskon_ongkir : '', diskon_ongkir_value:'', product_free_name:'', product_free_sku:'', product_free_qtt:'', product_free_price:'', product_free_total_price:'', free_product_value:''}
        const order_payment_data = {Product_name:'', Product_base_price:'', Product_qty:'', total_price:''}
        const payment_metode = {metode:'VA', bank_name : 'BRI'}
        const SucessOrderData = { order_number:'', transaction_date:'', order_total:'', email_order:'', payment_method:''}
    
        test.slow()
        await cessaHomePage.goToCessaPage(d2c_cessa_url);
        await cessaHomePage.userClickUserIcon();
    
        await cessaMyAccountPage.userInputUserName(user_data);
        await cessaMyAccountPage.userInputPassword(user_data);
        await cessaMyAccountPage.userClickLoginButton();

        await cessaProductDetailPage.userClickCartIcon();
        await cessaCartPage.userCheckCartIsEmpty();
    
        await cessaHomePage.userClickSearchIcon();
        await cessaHomePage.userInputSearch(product_data);
    
        await cessaHomePage.userChooseProduct(product_data);
    
        await cessaProductDetailPage.UseerAddQttButton();
        await cessaProductDetailPage.getAllData(pdp_data);
        await cessaProductDetailPage.userClickTambahKeKeranjang(product_data, promotion);
        await cessaProductDetailPage.userClickCartIcon();
    
        await cessaCartPage.userCheckPromotionAplied(promotion);
        await cessaCartPage.userCheckfirstProductInCheckout(cart_data, pdp_data);
        await cessaCartPage.userInputAndValidateVoucherCode(voucher_code)
        await cessaCartPage.userClickCheckoutButton();
    
        await cessaCheckoutPage.UserInputFirstName(buyer_data);
        await cessaCheckoutPage.UserInputLastName(buyer_data);
        await cessaCheckoutPage.UserInputWilayahAddress(buyer_data);
        await cessaCheckoutPage.UserInputEmail(buyer_data);
        await cessaCheckoutPage.UserInputPhone(buyer_data);
        await cessaCheckoutPage.UserInputAddress(buyer_data);
        await cessaCheckoutPage.UserInputComment(buyer_data);
        await cessaCheckoutPage.userValidateFirstProduct(cart_data,checkout_data);
        await cessaCheckoutPage.userValidateFreeProduct(promotion,checkout_data);
        await cessaCheckoutPage.UserValidateSubTotalPrice(checkout_data)
        await cessaCheckoutPage.userValidateTotalPrice(checkout_data, voucher_code, promotion);
        await cessaCheckoutPage.userClickBayarSekarangButton();
        
        await cessaOrderPaymentPage.viewAllDataOrderInPopupPayment()
        await cessaOrderPaymentPage.validateFirstProductInPopupPayment(cart_data, order_payment_data);
        await cessaOrderPaymentPage.validatePromotionProductInPopupPayment(order_payment_data);
        await cessaOrderPaymentPage.userClickProcessPaymentButton();
        await cessaOrderPaymentPage.userChoosePaymentMetode(payment_metode);
        await cessaOrderPaymentPage.userChooceBankPayment(payment_metode);
        await cessaOrderPaymentPage.userClickPaymentSimulationButton()

        await cessaOrderReceivedPage.userSeeSucessOrderPage();
        await cessaOrderReceivedPage.getDataOrderReceivedPage(SucessOrderData)

        await cessaMyAccountPage.getdatacontainerOrderDetail(SucessOrderData);
        await cessaMyAccountPage.buyerGoToMyAccountPage();
        await cessaMyAccountPage.userClickPesananSaya();
        await cessaMyAccountPage.userClickLihatOrderanButton(SucessOrderData);
        await cessaMyAccountPage.userClickBatalkanOrderButton();
        await cessaMyAccountPage.userClickKonfirmasiBatalkanOrderButton();
        await cessaMyAccountPage.userValidateCanceledOrder(SucessOrderData, checkout_data);
        await cessaMyAccountPage.userClickFirstProductInOrderDetail();
        
        await cessaProductDetailPage.userValidateStockAfterCancelOrder(pdp_data);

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