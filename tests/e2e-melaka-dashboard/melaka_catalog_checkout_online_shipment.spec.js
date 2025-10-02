const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {CatalogAPI} = require('../../utils/api/api-marketing-promotion/catalog');
const randomizer = require('../../helper/randomizer_user_saas')

let apiContext1, login1, apiContext2, login2, catalog
let saaSDashboard, loginPage, homePage,melakaCatalogPromotionPage, melakaCatalogPromotionCreatePage, melakaCatalogPromotionBuyerPage,
melakaCatalogPromotionBuyerCheckoutPage, melakaCatalogPromotionBuyerPaymentPage, myOrderPage, env, melakaCatalogBuyerDeliveryInfoPage,
melakaCatalogBuyerShippingInfoPage, xenditPage, melakaCatalogBuyerOrderTrackingPage, melakaCatalogOrderConfirmationPage, melakaCatalogPromotionOrderSuccess, melakaCatalogBuyerPaymentInfoPage, loyaltyLogin, loyaltyMainPage

//paralel
//staging only
//testnya bayu bisa palarel
//dekstop only
//flakyless
//@e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel



test.describe.configure({ mode: 'parallel' });

test.use({
    permissions: ['clipboard-read', 'clipboard-write']
});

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
    loyaltyLogin = saaSDashboard.getLoyalty_Login();
    loyaltyMainPage = saaSDashboard.getLoyalty_MainPage();
    env = process.env.ENV;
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

//CASE 1 STAGING
test('Buyer buy product in catalog and sels person change price in promotion and also apply promo per product (tags: @catesoSTG @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog1staging)', async({page})=>{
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
        product_name2:'Armor Berlian',
        varian_product_name2 : 'Armor Berlian',
        product_sku2:'',
        quantity2:'1',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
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
        service_fee : '',
        subtotal_harga_produk : '',
        total_product : '',
        //approval_need : 'yes',
        promotionAutoApply: '',
        voucherAmount : ''
    }
    const account = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'5000', product2:''}
    const sales = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123', name: 'Point Grooming'}
    const sales_apps = {url: 'https://c.sales.staging.melaka.app'}
    const approval_data ={approver_name_1: 'Hypefast Admin', approver_name_2: 'Melaka Sub Jubelio', approver_name_3: 'Hypefast Admin 2'}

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
    
    await myOrderPage.syncdata(ProductData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup,OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)

    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)

    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)

    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()


    //await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    // await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await myOrderPage.syncdata(ProductData, priceUpdate)

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)

    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    // await myOrderPage.selsValidateOngkosKirim(OrderData)
    // await myOrderPage.selsValidateServiceFee(OrderData)
    // await myOrderPage.selsValidateTotalPayment(OrderData)
    // await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    // await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)

    // //Checking order in sales apps
    // await salesAppsLoginPage.openSalesAppsURL(sales_apps.url);
    // await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    // await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    // await salesAppsPesananPage.userClickLihatDetailButton();
    // await salesAppsPesananPage.userValidateOrderDetailInfoInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode);
    // await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData);
    // await salesAppsPesananPage.userValidateScondProductInSalesAppsDetail(ProductData);
    // await salesAppsPesananPage.userValidateSubtotalHargaInSalesAppsDetail(OrderData);
    // await salesAppsPesananPage.userValidateDiskonOrderInSalesAppsDetail(OrderData);
    // await salesAppsPesananPage.userValidateOngkosKirimInSalesAppsDetail(OrderData);
    // await salesAppsPesananPage.userValidateTotalPembayaranInSalesAppsDetail(OrderData);
});

//CASE 2 STAGING
test('PCI katalok buy product in catalog using promotion service fee dibayar oleh seller (tags: @catPCAstg @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog2staging)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7506-integration-catalog', name:'integration catalog', serviceFee:''}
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
        quantity2:'1',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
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
        awb :'',
        order_status : 'Menunggu Dikirim'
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
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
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

    //await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    //await myOrderPage.syncdata(ProductData)

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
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
    
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData,OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateOngkosKirim(OrderData)
    await myOrderPage.selsValidateServiceFee(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)

    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)

});

//CASE 3 STAGING
test('JUBELIO Buyer buy product in catalog using promotion + Voucher service fee dibayar oleh seller (tags: @catJubeliostg @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog3staging)', async({page})=>{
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
        nominal_discount2:'',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''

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
        serviceFee : 'Gratis!' , 
        coureer_fee : '' , 
        courier : 'JNE Reguler', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '',
        service_fee : '',
        awb :'',
        order_status : 'Menunggu Dikirim'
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
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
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
    await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.buyerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)


    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucher(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherCalculation(OrderData)
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    //await myOrderPage.syncdata(ProductData, priceUpdate)

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyyerValidateAWB(OrderData)

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);


    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
    await myOrderPage.selsValidateTotalPendapatan(OrderData, PaymentMetode)

    await myOrderPage.selsGoToDetailTransaction()

    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)

    await myOrderPage.selsValidateOngkosKirim(OrderData)
    await myOrderPage.selsValidateServiceFee(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)

    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
});

//CASE 4 STAGING
test('Buyer buy product in catalog and sels person change price in promotion product and apply voucher diskon produk (tags: @catesoSTG @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog4staging)', async({page})=>{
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
        varian_product_name2 : 'Air Jordan 1 Low',
        product_sku2:'',
        quantity2:'1',
        product_name_include_varian1: '',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: 'Jajang Nurjaman', no_tlp: '899798765787', email: 'kuntoro@mail.com', sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : 'DISKONAIRJORDAN', 
        voucherAmount : '2000',
        subtotal_after_discount : '',
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : 'Gratis!' , 
        coureer_fee : '' , 
        courier : 'JNE OKE', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        total_product : '',
        subtotal_harga_produk : '',
        //approval_need : 'yes',
        promotionAutoApply: ''
    }
    const account = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'5000', product2:''}
    const sales = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123', name: 'Point Grooming'}
    const sales_apps = {url: 'https://c.sales.staging.melaka.app'}
    const approval_data ={approver_name_1: 'Hypefast Admin', approver_name_2: 'Melaka Sub Jubelio', approver_name_3: 'Hypefast Admin 2'}    
    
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
    
    await myOrderPage.syncdata(ProductData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup,OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)

    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)

    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    //await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  
    
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()


//    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
//     await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.syncdata(ProductData, priceUpdate)

    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)

    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    // await myOrderPage.selsValidateOngkosKirim(OrderData)
    // await myOrderPage.selsValidateServiceFee(OrderData)
    // await myOrderPage.selsValidateTotalPayment(OrderData)
    // await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    // await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)


    // //Checking order in sales apps
    // await salesAppsLoginPage.openSalesAppsURL(sales_apps.url);
    // await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    // await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    // await salesAppsPesananPage.userClickLihatDetailButton();
    // await salesAppsPesananPage.userValidateOrderDetailInfoInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode);
    // await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData);
    // await salesAppsPesananPage.userValidateScondProductInSalesAppsDetail(ProductData);
    // await salesAppsPesananPage.userValidateSubtotalHargaInSalesAppsDetail(OrderData);
    // await salesAppsPesananPage.userValidateDiskonOrderInSalesAppsDetail(OrderData);
    // await salesAppsPesananPage.userValidateOngkosKirimInSalesAppsDetail(OrderData);
    // await salesAppsPesananPage.userValidateTotalPembayaranInSalesAppsDetail(OrderData);
});

//CASE 5 STAGING
test('Sales person buy product for new customer in catalog B2B and customer data will be saved on customer list(tags: @catesoSTG @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog5staging)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7694-offline-automtaion', name:'offline automtaion', serviceFee:'Gratis!'}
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
        product_name2:'Armor Berlian',
        varian_product_name2 : '',
        product_sku2:'',
        quantity2:'1',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: await randomizer.RandomName(), no_tlp: await randomizer.RandomNewPhoneNumber(), email:await randomizer.RandomEmail(), sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : '', 
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : 'Gratis!' , 
        coureer_fee : '' , 
        courier : 'JNE OKE', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : ''
    }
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
    
    await myOrderPage.syncdata(ProductData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup,OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)

    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)

    await melakaCatalogPromotionOrderSuccess.buyerClickOnBuatPesananBaruBtn()

    //await myOrderPage.resetData(ProductData)

    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)

    //await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()

    //await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()

    //await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    
    //await myOrderPage.syncdata(ProductData, priceUpdate)

    //await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup,OrderData)
    //Validate new customer data
    await melakaCatalogOrderConfirmationPage.buyerChoosePenerima(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerValidateDataAfterChooseCustomer(CustomerData)


    //Scenario di atas di comment karena menggunakan 'await myOrderPage.syncdata(ProductData, priceUpdate)', sehingga data product kedua yang di add tertukar
});

//CASE 6 STAGING
test('Buyer validate potential points info on catalog and loyalty page (tags: @catPCAstg @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog6staging)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7506-integration-catalog', name:'integration catalog', serviceFee:''}
    const UserData = {email : 'loyaltyauto@gmail.com', Password : 'masuk123'}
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
        quantity2:'1',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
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
        email:'',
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
        awb :'',
        order_status : 'Menunggu Dikirim'
    }
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const OrderPointData = {pointEarned : '', orderId : ''}
    const priceUpdate = {product1: '', product2: ''}

    test.slow()
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.buyerGoToLoginPage();
    await loyaltyLogin.buyerLoginUsingValidEmail(UserData)

    //search product 1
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
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData, princeConfirmationPopup)
     await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)

    // //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerChooseShipingCourier(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateTotalPaymentIncludeShipingFee(OrderData )
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    // //choice payment page
    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucher(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherCalculation(OrderData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData, princeConfirmationPopup)
    

    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData) 
    await melakaCatalogBuyerPaymentInfoPage.buyerChoosePaymentMetode(PaymentMetode)
    //await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)

    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    //await myOrderPage.syncdata(ProductData)

    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyyerValidateAWB(OrderData)

    await melakaCatalogBuyerOrderTrackingPage.verifyLoyaltyPointsReceivedMessage(OrderPointData);
    await loyaltyMainPage.goToRiwayatPoint()
    await loyaltyMainPage.verifyPointValue(OrderPointData);

});

//CASE 7 STAGING
test('Sales person change product price and apply voucher diskon produk (tags: @catesoSTG @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog7staging)', async({page})=>{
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
        varian_product_name2 : 'Air Jordan 1 Low',
        product_sku2:'',
        quantity2:'1',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: 'Jajang Nurjaman', no_tlp: '899798765787', email: 'kuntoro@mail.com', sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : 'VOUCHERSKUAUTOMATION1', 
        voucherAmount : '5000',
        subtotal_after_discount : '',
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : 'Gratis!' , 
        coureer_fee : '' , 
        courier : 'JNE OKE', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        subtotal_harga_produk : '',
        total_product : '',
        //approval_need : 'yes',
        promotionAutoApply: ''
    }
    const account = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'50000', product2:'100000'}
    const sales = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123', name: 'Point Grooming'}
    const sales_apps = {url: 'https://c.sales.staging.melaka.app'}
    const approval_data ={approver_name_1: 'Hypefast Admin', approver_name_2: 'Melaka Sub Jubelio', approver_name_3: 'Hypefast Admin 2'}

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    
    await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup,OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)
    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()
    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  
    
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)

    // //Checking order in sales apps
    // await salesAppsLoginPage.openSalesAppsURL(sales_apps.url);
    // await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    // await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    // await salesAppsPesananPage.userClickLihatDetailButton();
    // await salesAppsPesananPage.userValidateOrderDetailInfoInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode);
    // await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData);
    // await salesAppsPesananPage.userValidateScondProductInSalesAppsDetail(ProductData);
    // await salesAppsPesananPage.userValidateSubtotalHargaInSalesAppsDetail(OrderData);
    // await salesAppsPesananPage.userValidateDiskonOrderInSalesAppsDetail(OrderData);
    // await salesAppsPesananPage.userValidateOngkosKirimInSalesAppsDetail(OrderData);
    // await salesAppsPesananPage.userValidateTotalPembayaranInSalesAppsDetail(OrderData);
});

//CASE 8 STAGING
test('Salesperson create order in dropship catalog - Dengan Pengiriman (tags: @catesoSTG @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog8staging)', async({page})=>{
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
        varian_product_name2 : 'Air Jordan 1 Low',
        product_sku2:'',
        quantity2:'1',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: 'Jajang Nurjaman', no_tlp: '899798765787', email: 'kuntoro@mail.com', sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : 'VOUCHERSKUAUTOMATION1', 
        voucherAmount : '5000',
        subtotal_after_discount : '',
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : 'Gratis!' , 
        coureer_fee : '' , 
        courier : 'JNE OKE', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        dropshipper_location : 'HDN Akbar Jati +2',
        shipping_method_b2b : 'Dengan Pengiriman',
    }
    const account = {email:'salesautomation@gmail.com', password:'masuk123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'50000', product2:'100000'}
    const sales = {email:'salesautomation@gmail.com', password:'masuk123', name: 'Sales Dropship Automation'}
    const dropshipper = {email:'akbar.jati+2@hypefast.id', password:'Masuk123!', name: 'Test Jubelio Sub Account 2'}
    
    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    
    await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup,OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogOrderConfirmationPage.salesTurnOnDropshipperInInformasiPesanan(OrderData)
    await melakaCatalogOrderConfirmationPage.salesChooseB2BShippingMethod(OrderData)
 

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)
    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()
    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    // await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  
    
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    await myOrderPage.selsCloseDetailPopupOrder()
    //Checking the order in dropshipper account
    await homePage.clickKeluarMenu()

    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(dropshipper.email, dropshipper.password, catalog_url.url);
    await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url);
    await myOrderPage.salesGetDropshipOrderID(OrderData);
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
});

//CASE 9 STAGING
test('Salesperson create order in dropship catalog - Diterima Ditempat (tags: @catesoSTG @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog9staging)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7694-offline-automtaion', name:'B2B Test 1', serviceFee:'Gratis!'}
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
        varian_product_name2 : 'Air Jordan 1 Low',
        product_sku2:'',
        quantity2:'1',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: 'Jajang Nurjaman', no_tlp: '899798765787', email: 'kuntoro@mail.com', sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : 'VOUCHERSKUAUTOMATION1', 
        voucherAmount : '5000',
        subtotal_after_discount : '',
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : 'Gratis!' , 
        coureer_fee : '' , 
        courier : 'JNE OKE', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        dropshipper_location : 'HDN Akbar Jati +2',
        shipping_method_b2b : 'Diterima Ditempat'
    }
    const account = {email:'salesautomation@gmail.com', password:'masuk123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'50000', product2:'100000'}
    const sales = {email:'salesautomation@gmail.com', password:'masuk123', name: 'Sales Dropship Automation'}
    const dropshipper = {email:'akbar.jati+2@hypefast.id', password:'Masuk123!', name: 'Test Jubelio Sub Account 2'}

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    
    await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup,OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogOrderConfirmationPage.salesTurnOnDropshipperInInformasiPesanan(OrderData)
    await melakaCatalogOrderConfirmationPage.salesChooseB2BShippingMethod(OrderData)
 

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)
    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()
    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  
    
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)

    await myOrderPage.selsCloseDetailPopupOrder()
    //Checking the order in dropshipper account
    await homePage.clickKeluarMenu()

    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(dropshipper.email, dropshipper.password, catalog_url.url);
    await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url);
    await myOrderPage.salesGetDropshipOrderID(OrderData);
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
});


//PRODUCTION
//CASE 1 PRODUCTION
test('Buyer buy product in catalog and sels person change price in promotion product (tags: @cateso @e2e-catalog-checkout-online-support-brand-dekstop-production-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog1prod)', async({page})=>{
    const catalog_url = {url: 'https://c.market.melaka.app/293-catalog-offline-automation', name:'Catalog offline automation', serviceFee:''}
    const OMS_url = {url:'https://dashboard.melaka.app/order'}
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
        product_name2:'Armor Berlian', 
        varian_product_name2 : 'Armor Berlian', 
        product_sku2:'', 
        quantity2:'1',
        nominal_discount1:'',
        nominal_discount2:'',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : '', 
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '0' , 
        courier : 'JNE OKE', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : ''
    }
    const account = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'5000', product2:''}
    const sales = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123', name: 'Zura Testing'}
    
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

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup,OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)

    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)

    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)

    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData)

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await myOrderPage.selsSearchOrder(OrderData);
    // await myOrderPage.syncdata(ProductData, priceUpdate)
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)

    await myOrderPage.selsGoToDetailTransaction()
    //await myOrderPage.syncdata(ProductData)
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData,OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateOngkosKirim(OrderData)
    //await myOrderPage.selsValidateServiceFee(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
});


//CASE 2 PRODUCTION
test('PCI katalok buy product in catalog using promotion service fee dibayar oleh seller (tags: @catPCAprod @e2e-catalog-checkout-online-support-brand-dekstop-production-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @test2prod @catalog2prod)', async({page})=>{
    const catalog_url = {url: 'https://c.market.melaka.app/272-automation-catalog-case-2', name:'automation catalog case 2', serviceFee:'Gratis!'}
    const OMS_url = {url:'https://dashboard.melaka.app/order'}
    const ProductData = 
    {
        discount_perproduct1:'',
        discount_perproduct2:'',
        iconValue1 : '',
        base_price_product_1 : '',
        base_price_product_2 : '',
        initial_price_product1:'', 
        initial_price_product2:'' ,
        product_name1:'Nona Rara Dress', 
        varian_product_name1 : 'M',
        product_name_include_varian1:'Nona Rara Dress - M', 
        product_sku1:'', 
        quantity1:'1', 
        product_name2:'Nona Rara Outer', 
        varian_product_name2 : 'L/XL', 
        product_name_include_varian2:'Nona Rara Outer - L/XL',
        product_sku2:'', 
        quantity2:'1',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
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
        sels_name:'SDET Production 1',
        informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'
    }
    const PaymentMetode = {type:'Virtual Account', payment_partner : 'BCA'}
    const OrderData = 
    {
        voucherCode : 'VOUCHERYA', 
        VoucherPercentage : '10',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : 'Gratis!' , 
        courier : 'JNE Reguler', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        awb :'',
        order_status : 'Menunggu Pembayaran'
    }
    const account = {email:'sdet-production-a@hypefast.id', password:'Testingprod123!'}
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
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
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
    // await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    // await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    //await myOrderPage.syncdata(ProductData)

    //await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    // await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData)
    // await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData)
    // await melakaCatalogPromotionOrderSuccess.BuyyerValidateAWB(OrderData)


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
    
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData,OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateOngkosKirim(OrderData)
    await myOrderPage.selsValidateServiceFee(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)

    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)

});

//CASE 3 PRODUCTION
test('JUBELIO Buyer buy product in catalog using promotion + Voucher service fee dibayar oleh seller (tags: @catJubelio @e2e-catalog-checkout-online-support-brand-dekstop-production-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog3prod)', async({page})=>{
    const catalog_url = {url: 'https://c.market.melaka.app/271-online-catalog-automation', name:'online catalog automation', serviceFee:''}
    const OMS_url = {url:'https://dashboard.melaka.app/order'}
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
        nominal_discount2:'',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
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
        sels_name:'Zura Testing',
        informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'
    }
    const PaymentMetode = {type:'Virtual Account', payment_partner : 'BCA'}
    const OrderData = 
    {
        voucherCode : 'VOUCHERSEPULUH',
        VoucherPercentage : '10',
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '' , 
        courier : 'JNE Reguler', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        awb :'',
        order_status : 'Menunggu Pembayaran'
    }
    const account = {email:'zurasyarifah@gmail.com', password:'zuratesting123!'}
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
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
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
    await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData, princeConfirmationPopup)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.buyerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)


    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucher(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherCalculation(OrderData)
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    // await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    //await myOrderPage.syncdata(ProductData, priceUpdate)

    // await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    // await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData)
    // await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData)
    // await melakaCatalogPromotionOrderSuccess.BuyyerValidateAWB(OrderData)

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);


    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
    await myOrderPage.selsValidateTotalPendapatan(OrderData, PaymentMetode)

    await myOrderPage.selsGoToDetailTransaction()

    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)

    await myOrderPage.selsValidateOngkosKirim(OrderData)
    await myOrderPage.selsValidateServiceFee(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)

    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
});

//CASE 4 PRODUCTION
test('Buyer buy product in catalog and sels person change price in promotion product and apply voucher diskon produk (tags: @e2e-catalog-checkout-online-support-brand-dekstop-production-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog4prod)', async({page})=>{
    const catalog_url = {url: 'https://c.market.melaka.app/293-catalog-offline-automation', name:'Catalog offline automation', serviceFee:''}
    const OMS_url = {url:'https://dashboard.melaka.app/order'}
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
        product_name2:'Armor Berlian', 
        varian_product_name2 : 'Armor Berlian', 
        product_sku2:'', 
        quantity2:'1',
        nominal_discount1:'',
        nominal_discount2:'',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : 'DISKONARMORDUA', 
        voucherAmount : '2000',
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '0' , 
        courier : 'JNE OKE', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : ''
    }
    const account = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'5000', product2:''}
    const sales = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123', name: 'Zura Testing'}
    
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

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup,OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)

    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)

    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  
    
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)


    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()


    //await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    //await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)

    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    // await myOrderPage.selsValidateOngkosKirim(OrderData)
    // await myOrderPage.selsValidateServiceFee(OrderData)
    // await myOrderPage.selsValidateTotalPayment(OrderData)
    // await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    // await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
});

//CASE 5 PRODUCTION
test('Sales person buy product for new customer in catalog B2B and customer data will be saved on customer list(tags: @catesoSTG @e2e-catalog-checkout-online-support-brand-dekstop-production-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog5prod)', async({page})=>{
    const catalog_url = {url: 'https://c.market.melaka.app/293-catalog-offline-automation', name:'Catalog offline automation', serviceFee:''}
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
        product_name2:'Armor Berlian', 
        varian_product_name2 : 'Armor Berlian', 
        product_sku2:'', 
        quantity2:'1',
        nominal_discount1:'',
        nominal_discount2:'',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: await randomizer.RandomName(), no_tlp: await randomizer.RandomNewPhoneNumber(), email:await randomizer.RandomEmail(), sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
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
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'5000', product2:''}
    const sales = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123', name: 'Zura Testing'}
    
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

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup,OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)

    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)

    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)

    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)

    await melakaCatalogPromotionOrderSuccess.buyerClickOnBuatPesananBaruBtn()

    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)

    //await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()

    //await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()

    //await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    
    //await myOrderPage.syncdata(ProductData)

    //await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup,OrderData)
    //Validate new customer data
    await melakaCatalogOrderConfirmationPage.buyerChoosePenerima(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerValidateDataAfterChooseCustomer(CustomerData)
});

//CASE 7 PRODUCTION
test('Sales person change product price and apply voucher diskon produk (tags: @e2e-catalog-checkout-online-support-brand-dekstop-production-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog7prod)', async({page})=>{
    const catalog_url = {url: 'https://c.market.melaka.app/293-catalog-offline-automation', name:'Catalog offline automation', serviceFee:''}
    const OMS_url = {url:'https://dashboard.melaka.app/order'}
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
        product_name2:'Armor Berlian', 
        varian_product_name2 : 'Armor Berlian', 
        product_sku2:'', 
        quantity2:'1',
        nominal_discount1:'',
        nominal_discount2:'',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : 'VOUCHERPRODUKAUTOMATION', 
        voucherAmount : '1000',
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '0' , 
        courier : 'JNE OKE', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : ''
    }
    const account = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'5000', product2:'1000000'}
    const sales = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123', name: 'Zura Testing'}
    
    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    
    //await myOrderPage.syncdata(ProductData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup,OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)
    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()
    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  

    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)

    
    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    
    await myOrderPage.selsSearchOrder(OrderData);
    //await myOrderPage.syncdata(ProductData, priceUpdate)
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)   
});

//CASE 8 PRODUCTION
test('Salesperson create order in dropship catalog production - Dengan Pengiriman (tags: @e2e-catalog-checkout-online-support-brand-dekstop-production-paralel @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog8prod)', async({page})=>{
    const catalog_url = {url: 'https://c.market.melaka.app/293-catalog-offline-automation', name:'Catalog offline automation', serviceFee:''}
    const OMS_url = {url:'https://dashboard.melaka.app/order'}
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
        product_name2:'Armor Berlian', 
        varian_product_name2 : 'Armor Berlian', 
        product_sku2:'', 
        quantity2:'1',
        nominal_discount1:'',
        nominal_discount2:'',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : 'VOUCHERPRODUKAUTOMATION', 
        voucherAmount : '1000',
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '0' , 
        courier : 'JNE OKE', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        dropshipper_location: 'HDN TEST',
        shipping_method_b2b : 'Dengan Pengiriman'
    }
    const account = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'50000', product2:'100000'}
    const sales = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123', name: 'Zura Testing'}
    const dropshipper = {email:'sdetproductionb@gmail.com', password:'Testingprod123!', name: 'SDET Production B'}
    
    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    
    //await myOrderPage.syncdata(ProductData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup,OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogOrderConfirmationPage.salesTurnOnDropshipperInInformasiPesanan(OrderData)
    await melakaCatalogOrderConfirmationPage.salesChooseB2BShippingMethod(OrderData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)
    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()
    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  

    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)

    
    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    
    await myOrderPage.selsSearchOrder(OrderData);
    //await myOrderPage.syncdata(ProductData, priceUpdate)
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData) 
    await myOrderPage.selsCloseDetailPopupOrder()
    //Checking the order in dropshipper account
    await homePage.clickKeluarMenu()

    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(dropshipper.email, dropshipper.password, catalog_url.url);
    await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url);
    await myOrderPage.salesGetDropshipOrderID(OrderData);
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
});

//CASE 9 PRODUCTION
test('Salesperson create order in dropship catalog production - Diterima Ditempat (tags: @e2e-catalog-checkout-online-support-brand-dekstop-production-paralel @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog9prod)', async({page})=>{
    const catalog_url = {url: 'https://c.market.melaka.app/293-catalog-offline-automation', name:'Catalog offline automation', serviceFee:''}
    const OMS_url = {url:'https://dashboard.melaka.app/order'}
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
        product_name2:'Armor Berlian', 
        varian_product_name2 : 'Armor Berlian', 
        product_sku2:'', 
        quantity2:'1',
        nominal_discount1:'',
        nominal_discount2:'',
        voucherAmountProduct1: '',
        voucherAmountProduct2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : 'VOUCHERPRODUKAUTOMATION', 
        voucherAmount : '1000',
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '0' , 
        courier : 'JNE OKE', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        dropshipper_location: 'HDN TEST',
        shipping_method_b2b : 'Diterima Ditempat'
    }
    const account = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'50000', product2:'100000'}
    const sales = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123', name: 'Zura Testing'}
    const dropshipper = {email:'sdetproductionb@gmail.com', password:'Testingprod123!', name: 'SDET Production B'}
    
    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    
    //await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup,OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogOrderConfirmationPage.salesTurnOnDropshipperInInformasiPesanan(OrderData)
    await melakaCatalogOrderConfirmationPage.salesChooseB2BShippingMethod(OrderData)
 

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(princeConfirmationPopup, OrderData)
    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()
    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  
    
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    //await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate)
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)

    await myOrderPage.selsCloseDetailPopupOrder()
    //Checking the order in dropshipper account
    await homePage.clickKeluarMenu()

    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(dropshipper.email, dropshipper.password, catalog_url.url);
    await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url);
    await myOrderPage.salesGetDropshipOrderID(OrderData);
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate);
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
});