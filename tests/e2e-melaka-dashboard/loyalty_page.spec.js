const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {test, request} = require('@playwright/test');
const randomizer = require('../../helper/randomizer_user_saas');

let saaSDashboard, loginPage,homePage, loyalty_Login, loyalty_MainPage, melakaCatalogPromotionPage, melakaCatalogPromotionCreatePage, melakaCatalogPromotionBuyerPage, loyalty_Register,
melakaCatalogPromotionBuyerCheckoutPage, melakaCatalogPromotionBuyerPaymentPage, myOrderPage, env, melakaCatalogBuyerDeliveryInfoPage,
melakaCatalogBuyerShippingInfoPage, xenditPage, melakaCatalogBuyerOrderTrackingPage, melakaCatalogOrderConfirmationPage, melakaCatalogPromotionOrderSuccess, melakaCatalogBuyerPaymentInfoPage


test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    loyalty_Register = saaSDashboard.getLoyalty_Register();
    loyalty_Login = saaSDashboard.getLoyalty_Login();
    loyalty_MainPage = saaSDashboard.getLoyalty_MainPage();
    melakaCatalogPromotionPage = saaSDashboard.getMelakaCatalogPromotionPage();
    melakaCatalogPromotionCreatePage = saaSDashboard.getMelakaCatalogPromotionCreatePage();
    melakaCatalogPromotionBuyerPage = saaSDashboard.getMelakaCatalogPromotionBuyerPage();
    melakaCatalogPromotionBuyerCheckoutPage = saaSDashboard.getMelakaCatalogPromotionBuyerCheckoutPage();
    melakaCatalogPromotionBuyerPaymentPage = saaSDashboard.getMelakaCatalogPromotionBuyerPaymentPage();
    melakaCatalogBuyerDeliveryInfoPage = saaSDashboard.getMelakaCatalogBuyerDeliveryInfoPage();
    melakaCatalogBuyerShippingInfoPage = saaSDashboard.getMelakaCatalogBuyerShippingInfoPage();
    melakaCatalogBuyerOrderTrackingPage = saaSDashboard.getMelakaCatalogBuyerOrderTrackingPage();
    melakaCatalogOrderConfirmationPage = saaSDashboard.getMelakaCatalogOrderConfirmationPage();
    melakaCatalogPromotionOrderSuccess = saaSDashboard.getMelakaCatalogPromotionOrderSuccess()
    melakaCatalogBuyerPaymentInfoPage = saaSDashboard.getMelakaCatalogBuyerPaymentInfoPage()
    myOrderPage = saaSDashboard.getMyOrderPage();
    xenditPage = saaSDashboard.getXenditPage();
    env = process.env.ENV;

    env = process.env.ENV;
});

test('WIP Loyalty (tags: @Loyaltyxx)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7506-integration-catalog', name:'integration catalog', serviceFee:'Gratis!'}
    const OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
    const loyalty_url = { login:'https://luxcrime.loyalty.staging.melaka.io/login'}
    const UserData = {email : 'loyaltyauto@gmail.com', Password : 'masuk123'}
    const PointData = {initial_point : '', after_claim_point : '', point_use : ''}
    const VoucherData = { voucher_name : 'VOUCHERAUTOMATION', required_point : '', total_initial_voucher : '', total_voucher : '', voucher_amount : ''}
    const ProductData = 
    {
        discount_perproduct1:'',
        discount_perproduct2:'',
        iconValue1 : '',
        base_price_product_1 : '',
        base_price_product_2 : '',
        initial_price_product1:'', 
        initial_price_product2:'' ,
        product_name1:'NONA RARA - Slavia Encim', 
        varian_product_name1 : 'M',
        product_name_include_varian1:'NONA RARA - Slavia Encim  - M', 
        product_sku1:'', 
        quantity1:'1', 
        product_name2:'NONA RARA - Fogia Dobi', 
        varian_product_name2 : 'S', 
        product_name_include_varian2:'NONA RARA - Fogia Dobi - S',
        product_sku2:'', 
        quantity2:'1'
    }
    const CustomerData = 
    {
        post_code :'13420', 
        city:'Jakarta Timur, DKI Jakarta', 
        profinsi:'jakarta',
        kecamatan : 'Jatinegara', 
        addres:'jalan wibawamukti residence', 
        name:'Loyalty Auto', 
        no_tlp:'899798765787',
        email:'kuntoro@mail.com',
        sels_name:'Budi Sales',
        informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'
    }
    const PaymentMetode = {type:'Virtual Account', payment_partner : 'BCA'}
    const OrderData = 
    {
        voucherCode : '', 
        VoucherPercentage : '10',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '' , 
        courier : 'Ninja Express Reguler', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        awb :'',
        order_status : 'Menunggu Dikirim'
    }
    const account = {email:'budipca@gmail.com', password:'masuk123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'', product2:''}

    test.slow()
    await loyalty_Login.buyerGoToLoyaltyLoginPage(loyalty_url)
    await loyalty_Login.buyerLoginUsingValidEmail(UserData)
    await loyalty_MainPage.userLogOut()
    
    await loyalty_MainPage.UserUseVoucher(VoucherData, OrderData)

    // await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    // // search product 1
    await melakaCatalogPromotionBuyerPage.userCheckOnLoginSession(CustomerData)

    await melakaCatalogPromotionBuyerPage.userGoToLoyaltyPage()
    await loyalty_MainPage.userLogOut()


    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await homePage.checkNotificationReminder()

    await loginPage.UserLogout()
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);

    // //await myOrderPage.syncdata(ProductData)
    
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
    await myOrderPage.selsValidateTotalPendapatan(OrderData, PaymentMetode)
    await myOrderPage.selsGoToDetailTransaction()

    // //await myOrderPage.resetData(ProductData)
    
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData,priceUpdate)
    await myOrderPage.selsValidateOngkosKirim(OrderData)
    await myOrderPage.selsValidateServiceFee(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)

    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)

});

test('WIP Loyalty (tags: @Loyalty1 @LoyaltySmokeTest)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7506-integration-catalog', name:'integration catalog', serviceFee:'Gratis!'}
    const  OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
    const loyalty_url = { login:'https://luxcrime.loyalty.staging.melaka.io/login'}
    const UserData = {email : 'loyaltyauto@gmail.com', Password : 'masuk123'}
    const PointData = {initial_point : '', after_claim_point : '', point_use : ''}
    const VoucherData = { voucher_name : 'VOUCHERAUTOMATION', required_point : '', total_initial_voucher : '', total_voucher : '', voucher_amount : ''}
    const ProductData = 
    {
        discount_perproduct1:'',
        discount_perproduct2:'',
        iconValue1 : '',
        base_price_product_1 : '',
        base_price_product_2 : '',
        initial_price_product1:'', 
        initial_price_product2:'' ,
        product_name1:'NONA RARA - Slavia Encim', 
        varian_product_name1 : 'M',
        product_name_include_varian1:'NONA RARA - Slavia Encim  - M', 
        product_sku1:'', 
        quantity1:'1', 
        product_name2:'NONA RARA - Fogia Dobi', 
        varian_product_name2 : 'S', 
        product_name_include_varian2:'NONA RARA - Fogia Dobi - S',
        product_sku2:'', 
        quantity2:'1'
    }
    const CustomerData = 
    {
        post_code :'13420', 
        city:'Jakarta Timur, DKI Jakarta', 
        profinsi:'jakarta',
        kecamatan : 'Jatinegara', 
        addres:'jalan wibawamukti residence', 
        name:'Loyalty Auto', 
        no_tlp:'899798765787',
        email:'loyaltyauto@gmail.com',
        sels_name:'Budi Sales',
        informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'
    }
    const PaymentMetode = {type:'Virtual Account', payment_partner : 'BCA'}
    const OrderData = 
    {
        catalog_order : 'B2C',
        voucherCode : '', 
        VoucherPercentage : '10',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '' , 
        courier : 'Ninja Express Reguler', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product : '', 
        service_fee : '',
        awb :'',
        order_status : 'Menunggu Dikirim'
    }
    const account = {email:'budipca@gmail.com', password:'masuk123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'', product2:''}

    test.slow()
    await loyalty_Login.buyerGoToLoyaltyLoginPage(loyalty_url)
    await loyalty_Login.buyerLoginUsingValidEmail(UserData)
    await loyalty_MainPage.UserCheckInitialPointThatTheyHave(PointData)
    //await loyalty_MainPage.UserCheckRiwayatPointBeforeClaim(PointData)
    await loyalty_MainPage.UserCheckVoucherSayaBeforeClaim(VoucherData)
    await loyalty_MainPage.UserGoToVoucherTersediaTab()
    await loyalty_MainPage.UserClaimVoucher(VoucherData)
    await loyalty_MainPage.UserCheckPointAfterClaim(PointData, VoucherData)
    await loyalty_MainPage.UserCheckVoucherSucessClaim(VoucherData)
    await loyalty_MainPage.UserCheckRiwayatPointAfterClaim(VoucherData)
    await loyalty_MainPage.UserUseVoucher(VoucherData, OrderData)

    // // search product 1
    await melakaCatalogPromotionBuyerPage.userCheckOnLoginSession(CustomerData)
    await melakaCatalogPromotionBuyerPage.buyerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerGoToDetailProduct()
    await melakaCatalogPromotionBuyerPage.buyerGoToChooseVarianPopup()
    await melakaCatalogPromotionBuyerPage.buyerChooseVarian1(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerInputQttVarian1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerAddVarianProduct()
    await melakaCatalogPromotionBuyerPage.buyerLanjutSearchAnotherProduct()
    await melakaCatalogPromotionBuyerPage.buyerGoToProductListFromPopupChooseVarian()
    // search product 2
    await melakaCatalogPromotionBuyerPage.buyerSearchScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerGoToDetailProduct()
    await melakaCatalogPromotionBuyerPage.buyerGoToChooseVarianPopup()
    await melakaCatalogPromotionBuyerPage.buyerChooseVarian2(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerInputQttVarian2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerAddVarianProduct()
    await melakaCatalogPromotionBuyerPage.buyerLanjutSearchAnotherProduct()
    await melakaCatalogPromotionBuyerPage.buyerGoToProductListFromPopupChooseVarian()

    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()

    await melakaCatalogOrderConfirmationPage.buyerLoyaltyInputAddress(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerChooseShipingCourier(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherAutoApply(OrderData, VoucherData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData, princeConfirmationPopup)
    
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.buyerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)
    await melakaCatalogOrderConfirmationPage.calculatetotalDiscount(VoucherData, OrderData, PaymentMetode)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    //await myOrderPage.syncdata(ProductData)

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyyerValidateAWB(OrderData)

    await melakaCatalogBuyerOrderTrackingPage.verifyLoyaltyRewardMessageNotPresent();

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await loyalty_MainPage.userLogOut()

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.checkNotificationReminder()

    
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
    await myOrderPage.selsValidateTotalPendapatan(OrderData, PaymentMetode)
    await myOrderPage.selsGoToDetailTransaction()
    
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData,priceUpdate)
    await myOrderPage.selsValidateOngkosKirim(OrderData)
    await myOrderPage.selsValidateServiceFee(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)

    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)

});

test('User Register Loyalty (tags: @LoyaltyRegister @LoyaltySmokeTest)', async({page})=>{

    const loyalty_url = { register:'https://luxcrime.loyalty.staging.melaka.io/register'}

    const userData = 
    {
        name : await randomizer.RandomName(),
        email :  await randomizer.RandomEmail(),
        password : 'masuk123',
        confirmPassword : 'masuk123',
        phoneNumber : await randomizer.generateRandomPhoneNumber(),
        dateOfBirth : '1990-03-19',
        otpCode : '777777'

    }

    test.slow()
    await loyalty_Register.buyerGoToLoyaltyRegisterPage(loyalty_url)
    await loyalty_Register.userInputNameField(userData)
    await loyalty_Register.userInputEmailField(userData)
    await loyalty_Register.userInputPasswordField(userData)
    await loyalty_Register.userInputConfirmPasswordField(userData)
    await loyalty_Register.userInputPhoneNumberField(userData)
    await loyalty_Register.userInputDateOfBirthField(userData)
    await loyalty_Register.userClickCheckBoxRegister()
    await loyalty_Register.userClickRegisterButton()
    await loyalty_Register.userClickContinueLoginButton()
    await loyalty_MainPage.userVerifyPhoneNumberFromAccountRedirectLink()
    await loyalty_MainPage.userInputVerificationCode(userData)
    await loyalty_MainPage.verifySuccesMessageOtp()
    await loyalty_MainPage.verifyDataUser(userData)

});   


test('Validate total loyalty voucher between voucher saya and catalog list (tags: @Loyalty2 @LoyaltySmokeTest)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7753-katalog-automation-voucher', name:'Katalog automation voucher', serviceFee:'Gratis!'}
    const loyalty_url = { login:'https://luxcrime.loyalty.staging.melaka.io/login'}
    const VoucherData = { voucher_name : 'Voucher Automation Bank', required_point : '', total_initial_voucher : '', total_voucher : '', voucher_amount : '', total_voucher : '', voucher_count_in_list: '', voucher_count_in_loyalty: '', total_voucher_digunakan: ''}
    const account = {email:'loyaltyauto2@gmail.com', password:'masuk123'}

    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url) 
    await melakaCatalogPromotionBuyerPage.buyerGoToLoginPage(catalog_url.url)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await melakaCatalogPromotionBuyerPage.buyerClickOnPromotionDiscBtnInHomepage()
    await melakaCatalogPromotionBuyerPage.buyerValidateVoucherInVoucherList(VoucherData)
    await melakaCatalogPromotionBuyerPage.buyerClickOnCloseBtnInPromotionListModal()
    await melakaCatalogPromotionBuyerPage.buyerCheckTotalVoucherDigunakan(VoucherData)
    await loyalty_Login.buyerGoToLoyaltyLoginPage(loyalty_url)
    await loyalty_MainPage.UserGoToVoucherSayaTab()
    await loyalty_MainPage.buyerValidateVoucherInVoucherSaya(VoucherData)
    await loyalty_MainPage.validateVoucherCounts(VoucherData)
});