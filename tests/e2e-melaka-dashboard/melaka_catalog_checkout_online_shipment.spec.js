const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {CatalogAPI} = require('../../utils/api/api-marketing-promotion/catalog');
const randomizer = require('../../helper/randomizer_user_saas')

let apiContext1, login1, apiContext2, login2, catalog
let saaSDashboard, loginPage, homePage,melakaCatalogPromotionPage, melakaCatalogPromotionCreatePage, melakaCatalogPromotionBuyerPage,
melakaCatalogPromotionBuyerCheckoutPage, melakaCatalogPromotionBuyerPaymentPage, myOrderPage, env, melakaCatalogBuyerDeliveryInfoPage,
melakaCatalogBuyerShippingInfoPage, xenditPage, melakaCatalogBuyerOrderTrackingPage, melakaCatalogOrderConfirmationPage, melakaCatalogPromotionOrderSuccess, melakaCatalogBuyerPaymentInfoPage

//paralel
//staging only
//testnya bayu bisa palarel
//dekstop only
//flakyless
//@e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel

// test wahyu ada yang bisa di runing 
// palarel
// sama tahnya kaya puya bayu


test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    homePage = saaSDashboard.getHomePage();
    loginPage = saaSDashboard.getLoginPage();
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
});

test('Buyer buy product in catalog using promotio service fee dibayar oleh buyer(tags: @cate2 )', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7485-service-fee', name:'service fee'}
    const OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
    const account = {email:'pos1@sdet.com', password:'Testingdev123!'}
    
    const ProductData = {discount_perproduct1:'', discount_perproduct2:'',iconValue1 : '', base_price_product_1 : '', base_price_product_2 : '',initial_price_product1:'', initial_price_product2:'' ,product_name1:'[Pre Order] Arloji', varian_product_name1 : '[Pre Order] Arloji', product_sku1:'', quantity1:'1', product_name2:'Tong Kuning', varian_product_name2 : '', product_sku2:'', quantity2:'1'}
    const CustomerData = {post_code :'13420', city:'Jakarta Timur, DKI Jakarta', profinsi:'jakarta',kecamatan : 'Jatinegara', addres:'jalan wibawamukti residence', name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'kuntoro',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Virtual Account', payment_partner : 'BCA'}
    const OrderData = {awb :'',voucherCode : '', VoucherPercentage : '',  VoucherCalculation : '', Total_Pendapatan : '', paymenIncludeCoureerFee : '', serviceFee : '' , coureer_fee : '' , courier : 'Ninja CARGO', Order_id :'', shiping_cost : '', total_price : '', va_number : '', promo_product2 : '', service_fee : ''}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'', product2:''}

    
    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.buyerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerSearchScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()

    await melakaCatalogOrderConfirmationPage.buyerValidateFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyerValidateScondProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)


    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)

    // await melakaCatalogOrderConfirmationPage.buyerInputDetailPenerima(CustomerData)
    // //await melakaCatalogOrderConfirmationPage.buyerCheckSelsNameAutoInput(sales)
    // await melakaCatalogOrderConfirmationPage.buyerInputDetailAlamat(CustomerData)



    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.buyerValidateFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyerValidateScondProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerChooseShipingCourier(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateTotalPaymentIncludeShipingFee(OrderData )
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choice payment page
    await melakaCatalogOrderConfirmationPage.buyerValidateFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyerValidateScondProduct(ProductData, princeConfirmationPopup)

    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.buyerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    //await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderInSuccessPage(OrderData, ProductData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData)

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);

    await myOrderPage.syncdata(ProductData)

    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
    await myOrderPage.selsValidateTotalPendapatan(OrderData, PaymentMetode)
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData)
    await myOrderPage.selsValidateOngkosKirim(OrderData)
    await myOrderPage.selsValidateServiceFee(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
});

test('Buyer buy product in catalog using promotion + voucher service fee dibayar oleh seller (tags: @cate3)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7588-service-fee-by-seller-online', name:'service fee by seller online', serviceFee:'Gratis!'}
    const OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
    const ProductData = {discount_perproduct1:'', discount_perproduct2:'',iconValue1 : '', base_price_product_1 : '', base_price_product_2 : '',initial_price_product1:'', initial_price_product2:'' ,product_name1:'[Pre Order] Arloji', varian_product_name1 : '[Pre Order] Arloji', product_sku1:'', quantity1:'1', product_name2:'Tas Selempang', varian_product_name2 : '', product_sku2:'', quantity2:'1'}
    const CustomerData = {post_code :'13420', city:'Jakarta Timur, DKI Jakarta', profinsi:'jakarta',kecamatan : 'Jatinegara', addres:'jalan wibawamukti residence', name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'catalog1_a',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Virtual Account', payment_partner : 'BCA'}
    const OrderData = {awb :'', voucherCode : 'SER10', VoucherPercentage : '10',  VoucherCalculation : '',Total_Pendapatan : '', paymenIncludeCoureerFee : '', serviceFee : '' , coureer_fee : '' , courier : 'JNE OKE', Order_id :'', shiping_cost : '', total_price : '', va_number : '', promo_product2 : '', service_fee : ''}
    const account = {email:'catalog1_a@gmail.com', password:'Testingdev123!'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'', product2:''}

    
    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.buyerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerSearchScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()

    await melakaCatalogOrderConfirmationPage.buyerValidateFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyerValidateScondProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)

    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucher(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherCalculation(OrderData)

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.buyerValidateFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyerValidateScondProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerChooseShipingCourier(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateTotalPaymentIncludeShipingFee(OrderData )
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choice payment page
    await melakaCatalogOrderConfirmationPage.buyerValidateFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyerValidateScondProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.buyerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData)

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);


    await myOrderPage.syncdata(ProductData)


    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
    await myOrderPage.selsValidateTotalPendapatan(OrderData, PaymentMetode)
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatePrice(ProductData, price_perproduct, OrderData)


});

test('test scnario(tags: @xxxx )', async({page})=>{
    const OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
    const account = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123'}
    const priceUpdate= {product2:'', product1:''}
    const ProductData = 
    {
        discount_perproduct1: '5000',
        discount_perproduct2: '',
        iconValue1: '25',
        base_price_product_1: '20000',
        base_price_product_2: '600000',
        initial_price_product1: '15000',
        initial_price_product2: '600000',
        product_name1: 'Kopi Enak',
        varian_product_name1: 'Kopi Enak',
        product_sku1: '',
        quantity1: '1',
        product_name2: 'Cessa Wangi',
        varian_product_name2: 'Cessa Wangi',
        product_sku2: '',
        quantity2: '1',
        nominal_discount1: '5000',
        nominal_discount2: ''
      }
      const OrderData = 
    {
        voucherCode : 'VOUCHERONLINE',
        VoucherPercentage : '10',
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '' , 
        courier : 'JNE OKE', 
        Order_id :'1612105', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        awb :''
    }

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);

    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidateListOrderFirstProductInOmsxxx(ProductData);
    
    // await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage()
    // await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage()

}  );

test('Buyer buy product in catalog and sels person change price in promotion product (tags: @cateso @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7694-offline-automtaion', name:'offline automtaion', serviceFee:'Gratis!'}
    const OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
    const ProductData = 
    {
        haga_coret_int2:'',
        haga_coret_int1:'', 
        discount_perproduct1:'', 
        discount_perproduct2:'',
        iconValue1 : '',
        base_price_product_1 : '',
        base_price_product_2 : '',
        initial_price_product1:'',
        initial_price_product2:'' ,
        product_name1:'SKU tanpa variasi',
        varian_product_name1 : 'SKU tanpa variasi',
        product_sku1:'', quantity1:'1',
        product_name2:'Air Jordan 1 Low',
        varian_product_name2 : '',
        product_sku2:'',
        quantity2:'1'
    }
    const CustomerData = {post_code :'34813', city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : '', 
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '' , 
        courier : 'JNE OKE', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : ''
    }
    const account = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'5000', product2:''}
    const sales = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123', name: 'Point Grooming'}
    
    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)

    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);

    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()

    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()

    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    
    //await myOrderPage.syncdata(ProductData)

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup,OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)

    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)

    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    //await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderInSuccessPage(OrderData, ProductData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData)

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await myOrderPage.selsSearchOrder(OrderData);
    //await myOrderPage.syncdata(ProductData)
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)

    await myOrderPage.selsGoToDetailTransaction()
    //await myOrderPage.syncdata(ProductData)
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData)
    await myOrderPage.selsValidateOngkosKirim(OrderData)
    await myOrderPage.selsValidateServiceFee(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
});

test('PCI katalok buy product in catalog using promotion service fee dibayar oleh seller (tags: @catPCA @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7506-integration-catalog', name:'integration catalog', serviceFee:'Gratis!'}
    const OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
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
        name:'Jajang Nurjaman', 
        no_tlp:'899798765787',
        email:'kuntoro@mail.com',
        sels_name:'Budi Sales',
        informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'
    }
    const PaymentMetode = {type:'Virtual Account', payment_partner : 'BCA'}
    const OrderData = 
    {
        voucherCode : 'SER10', 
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
        awb :''
    }
    const account = {email:'budipca@gmail.com', password:'masuk123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'', product2:''}

    test.slow()
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    // search product 1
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

    // await myOrderPage.resetData(ProductData)
    //await myOrderPage.syncdata(ProductData)

    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData, princeConfirmationPopup)
  
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData, princeConfirmationPopup)
     await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)

    // //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerChooseShipingCourier(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateTotalPaymentIncludeShipingFee(OrderData )
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    // //choice payment page
    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucher(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherCalculation(OrderData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData, princeConfirmationPopup)
    
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.buyerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    //await myOrderPage.syncdata(ProductData)

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData)
    await melakaCatalogPromotionOrderSuccess.BuyyerValidateAWB(OrderData)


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
    
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData)
    await myOrderPage.selsValidateOngkosKirim(OrderData)
    await myOrderPage.selsValidateServiceFee(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)

    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)

});

test('JUBELIO Buyer buy product in catalog using promotion + Voucher service fee dibayar oleh seller (tags: @catJubelio @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7508-test-catalog-online', name:'test catalog online', serviceFee:'Gratis!'}
    const OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
    const ProductData = 
    {
        discount_perproduct1:'', 
        discount_perproduct2:'',
        iconValue1 : '',
        base_price_product_1 : '', 
        base_price_product_2 : '',
        initial_price_product1:'', 
        initial_price_product2:'',
        product_name1:'Kopi Enak', 
        varian_product_name1 : 'Kopi Enak', 
        product_sku1:'', 
        quantity1:'1', 
        product_name2:'Cessa Wangi', 
        varian_product_name2 : 'Cessa Wangi', 
        product_sku2:'', 
        quantity2:'1',
        nominal_discount1:'',
        nominal_discount2:''

    }
    const CustomerData = 
    {
        post_code :'13420', 
        city:'Jakarta Timur, DKI Jakarta', 
        profinsi:'jakarta',
        kecamatan : 'Jatinegara', 
        addres:'jalan wibawamukti residence', 
        name:'Jajang Nurjaman', 
        no_tlp:'899798765787',
        email:'kuntoro@mail.com',
        sels_name:'Point Grooming',
        informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'
    }
    const PaymentMetode = {type:'Virtual Account', payment_partner : 'BCA'}
    const OrderData = 
    {
        voucherCode : 'VOUCHERONLINE',
        VoucherPercentage : '10',
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '' , 
        courier : 'JNE OKE', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '',
        service_fee : '',
        awb :''
    }
    const account = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'', product2:''}
    
    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    
    // search product 1
    await melakaCatalogPromotionBuyerPage.buyerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerGoToDetailProduct()
    await melakaCatalogPromotionBuyerPage.buyerGoToChooseVarianPopup()
    await melakaCatalogPromotionBuyerPage.buyerInputQttVarian1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerAddVarianProduct()
    await melakaCatalogPromotionBuyerPage.buyerLanjutSearchAnotherProduct()
    await melakaCatalogPromotionBuyerPage.buyerGoToProductListFromPopupChooseVarian()
    // search product 2
    await melakaCatalogPromotionBuyerPage.buyerSearchScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerGoToDetailProduct()
    await melakaCatalogPromotionBuyerPage.buyerGoToChooseVarianPopup()
    await melakaCatalogPromotionBuyerPage.buyerInputQttVarian2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerAddVarianProduct()
    await melakaCatalogPromotionBuyerPage.buyerLanjutSearchAnotherProduct()
    await melakaCatalogPromotionBuyerPage.buyerGoToProductListFromPopupChooseVarian()

    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()

    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData, princeConfirmationPopup)
   
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerChooseShipingCourier(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateTotalPaymentIncludeShipingFee(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    //await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    // //choice payment page
    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.buyerChoosePaymentMetode(PaymentMetode)

    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucher(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherCalculation(OrderData)
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    await myOrderPage.syncdata(ProductData)

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData)
    await melakaCatalogPromotionOrderSuccess.BuyyerValidateAWB(OrderData)

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);


    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
    await myOrderPage.selsValidateTotalPendapatan(OrderData, PaymentMetode)

    await myOrderPage.selsGoToDetailTransaction()

    await myOrderPage.selsValidatingListOrderFirstProductInOms(ProductData);
    await myOrderPage.selsValidatingListOrderScondProductInOms(ProductData);

    await myOrderPage.selsValidateOngkosKirim(OrderData)
    await myOrderPage.selsValidateServiceFee(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)

    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
});


