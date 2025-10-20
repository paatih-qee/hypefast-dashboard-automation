const {test} = require('@playwright/test');
const {CessaD2C} = require('../../pages/d2c-cessa/CessaD2C');
const randomizer = require('../../helper/randomizer_user_saas');

let cessaOrderReceivedPage, cessaCheckoutPage,cessaD2C, cessaHomePage, cessaCartPage, cessaProductDetailPage, env, cessaOrderPaymentPage, cessaMyAccountPage;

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
    cessaMyAccountPage = cessaD2C.getCessaMyAccountPage();
    cessaOrderReceivedPage = cessaD2C.getCessaOrderReceivedPage();

    env = process.env.ENV;
});

test('Login Buyer buy single product ( tags: @cessaLogin @d2cCessa @cessaLogin1 )', async ({page})=>
{
    const d2c_cessa_url = 'https://env-cessa-staging.kinsta.cloud'
    const user_data = {username:'sdetautomation', password:'Masuk123!'}
    const buyer_data = {first_name:'jajang', last_name:'sodara', email:'jajang@gmail.com', phone_number: '8123456789', kode_pos: '17425', address: 'Jalan Raya No. 123', comment:'oke deh'}
    const product_data = {search : 'Cessa Hair & Body Wash', name:'Cessa Hair & Body Wash – Healthy Skin & Silky Smooth Hair', name2:'', name3:''}
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    const cart_data = {product_name :'',productName2:'', productName3:'', Product_qtt:'', Product_base_price:'', Product_subtotal_price:'', Product_total_base_price:'', product_sku:''}
    const checkout_data = {payment:'', product_name:'', sub_total_price : '', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', total_first_Free_product_price:'', qtt_free_product:''} 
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
    //await cessaCheckoutPage.UserInputLastName(buyer_data);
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

    await cessaMyAccountPage.getdatacontainerOrderDetail(SucessOrderData)

});

test('Login Buyer buy single product using COD ( tags: @cessaLogin @d2cCessa @cessaLogin3 @cessacod )', async ({page})=>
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
        //await cessaCheckoutPage.UserInputLastName(buyer_data);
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

test('Login Buyer Batalkan Pesanan  ( tags: @cessaLogin @d2cCessa @cessaLogin2 @cessaCancel1 )', async ({page})=>
    {
        const d2c_cessa_url = 'https://env-cessa-staging.kinsta.cloud'
        const user_data = {username:'sdetautomation2', password:'Masuk123!'}
        const buyer_data = {first_name:'leo', last_name:'messi', email:'testemail.leomessi@gmail.com', phone_number: '8123456789', kode_pos: '16120', address: 'Kota Ciseeng', comment:'oke deh'}
        const product_data = {search : 'Cessa Moms Breathe Easy', name:'Cessa Moms Breathe Easy – Melegakan Pernapasan', name2:'', name3:''}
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
        //await cessaCheckoutPage.UserInputLastName(buyer_data);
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

    test('Login Buyer Batalkan Pesanan  ( tags: @detaillog )', async ({page})=>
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


test('Login Buyer buy single product on prod ( tags: @cessaLogin @d2cCessa @cessaProdLogin @cessaProdLogin1 )', async ({page})=>
{
    const d2c_cessa_url = 'https://cessanatural.com/'
    const user_data = {username:'muhamad.fatih@freelance.hypefast.id', password:'Masuk123!'}
    const buyer_data = {first_name:'TEST-CES-SDET-2025', last_name:'', email:'test-ces-sdet-2025@gmail.com', phone_number: '8123456789', kode_pos: '16120', address: 'Kota Ciseeng', comment:'ini untuk keperluan TESTING yaaa'}
    const product_data = {search : 'Cessa Paket Baby New Born Mini 5ml', name:'Cessa Paket Baby New Born Mini 5ml', name2:'', name3:''}
    const pdp_data = {product_name :'', productName2:'', productName3:'', Product_stock:'', Product_base_price:'', product_sku:'', qtt_value:''}
    const cart_data = {product_name :'',productName2:'', productName3:'', Product_qtt:'', Product_base_price:'', Product_subtotal_price:'', Product_total_base_price:'', product_sku:''}
    const checkout_data = {product_name:'', sub_total_price : '', total_first_product_price:'', qtt_first_product:'',total_second_product_price:'0' , total_third_product_price:'0', product_Free_name:'', total_first_Free_product_price:'', qtt_free_product:''} 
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
    //await cessaCartPage.userInputAndValidateVoucherCode(voucher_code)
    await cessaCartPage.userClickCheckoutButton();

    await cessaCheckoutPage.UserInputFirstName(buyer_data);
    //await cessaCheckoutPage.UserInputLastName(buyer_data);
    await cessaCheckoutPage.UserInputWilayahAddress(buyer_data);
    await cessaCheckoutPage.UserInputEmail(buyer_data);
    await cessaCheckoutPage.UserInputPhone(buyer_data);
    await cessaCheckoutPage.UserInputAddress(buyer_data);
    await cessaCheckoutPage.UserInputComment(buyer_data);
    await cessaCheckoutPage.userValidateFirstProduct(cart_data,checkout_data);
    await cessaCheckoutPage.userValidateFreeProduct(promotion,checkout_data);
    await cessaCheckoutPage.UserValidateSubTotalPrice(checkout_data)
    await cessaCheckoutPage.userValidateTotalPrice(checkout_data, voucher_code, promotion);

});


    test('Login Buyer Melihat Pesanan ( tags: @cessaLihatOrder )', async ({page})=>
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