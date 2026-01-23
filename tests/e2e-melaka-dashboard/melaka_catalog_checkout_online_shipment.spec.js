const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {CatalogAPI} = require('../../utils/api/api-marketing-promotion/catalog');
const randomizer = require('../../helper/randomizer_user_saas');
const { InventoryStockPage } = require('../../pages/saas-dashboard/Inventory_StockPage');

let apiContext1, login1, apiContext2, login2, catalog
let saaSDashboard, loginPage, homePage,melakaCatalogPromotionPage, melakaCatalogPromotionCreatePage, melakaCatalogPromotionBuyerPage,
melakaCatalogPromotionBuyerCheckoutPage, melakaCatalogPromotionBuyerPaymentPage, myOrderPage, env, melakaCatalogBuyerDeliveryInfoPage,
melakaCatalogBuyerShippingInfoPage, xenditPage, melakaCatalogBuyerOrderTrackingPage, melakaCatalogOrderConfirmationPage, melakaCatalogPromotionOrderSuccess, melakaCatalogBuyerPaymentInfoPage, loyaltyLogin, loyaltyMainPage, salesAppsLoginPage, salesAppsPesananPage, flexoIntegration, inventoryStockPage;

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
    salesAppsLoginPage = saaSDashboard.getSalesAppsLoginPage();
    salesAppsPesananPage = saaSDashboard.getSalesAppsPesananPage();
    flexoIntegration = saaSDashboard.getFlexoIntegration();
    inventoryStockPage = saaSDashboard.getInventoryStockPage();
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
test('Buyer buy product in catalog and sels person change price in promotion and also apply promo per product - approval until level 3 (tags: @catesoSTG @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog1staging @flacky-test-only)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7694-offline-automtaion', name:'offline automtaion', serviceFee:'Gratis!'}
    const OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
    const ProductData = 
    {
        haga_coret_int2:'',
        haga_coret_int1:'', 
        discount_perproduct1:'', 
        discount_perproduct2: '', 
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
        base_price_before_discount1:'',
        base_price_before_discount2:'',
        original_price_product_1: '',
        original_price_product_2: ''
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
        courier : '', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        subtotal_harga_produk : '',
        total_product : '',
        promotionAutoApply: 0,
        voucherAmount : 0,
        voucherCodeProductAmountNominal1: 0,
        voucherCodeProductAmountNominal2: 0,
        voucherProductAmountAfterPercentage1: 0,
        voucherProductAmountAfterPercentage2: 0,
        price_gap_custom_price_product1: '',
        price_gap_custom_price_product2: '',

        order_discount_nominal_value : 1321,
        order_discount_amount_after_calculation_percentage : 0,
        // order_discount_note : 'diskon 10 ribu',
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0,
        base_price_before_discount1 : '',
        base_price_before_discount2 : '',
        custom_product_discount_nominal1 : 998,
        custom_product_discount_nominal2 : 0
    }
    const account = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'100000', product2:'980000'}
    const sales = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123', name: 'Point Grooming'}
    const sales_apps_url = {url: 'https://sales.staging.melaka.io/orders'}
    const approval_data = {
        approver_name_1: 'mudrik+1',
        approver_name_2: 'salesapprove2',
        approver_name_3: 'mudrik+2',
        approval_levels_completed : '3',
        approver_level_1_email: 'muhammad.mudrik+1@hypefast.id',
        approver_level_1_password: 'masuk123',
        approver_level_2_email: 'salesapprove2@gmail.com',
        approver_level_2_password: 'masuk123',
        approver_level_3_email: 'muhammad.mudrik+2@hypefast.id',
        approver_level_3_password: 'masuk123'
    }

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)

    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);

    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()

    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()

    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.salesApplyCustomDiscountNominalFirstProduct(OrderData)
    await melakaCatalogPromotionBuyerPage.salesApplyCustomOrderDiscountNominal(OrderData)

    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogPromotionBuyerPage.salesValidateConfirmationPopUpCustomDiscount()
    
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.salesValidateSalesNameField(CustomerData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDenganPengirimanShippingOption(OrderData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.salesValidateOngkosKirim(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)

    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)

    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)

    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BNeedApprovalInSuccessPage()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.userCountTotalProductInOrder(OrderData);
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);

    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateOngkosKirim(OrderData)
    // await myOrderPage.salesValidateCustomOrderDiscountInOMSDetail(OrderData)
    // await myOrderPage.selsValidateServiceFee(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)

    //Checking order in sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderDetailInfoInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode);
    //await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    //await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    //await salesAppsPesananPage.userValidateSubtotalHargaInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateOngkosKirimInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateTotalPembayaranInSalesAppsDetail(OrderData);
    //checking order approval status in OMS before approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.salesValidateStatusNeedApprovalForLevel1inOMS(approval_data);
    await homePage.clickKeluarMenu();

    //approve process level 1
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_1_email, approval_data.approver_level_1_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInDetail(approval_data);
    //await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    //await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userClickKembaliButtonInSalesAppsDetail();
    await salesAppsPesananPage.userApprovesOrderInLevel1(approval_data);
    await salesAppsPesananPage.userClickLevel2Tab();
    await salesAppsPesananPage.userValidateActionButtonNotVisible()

    //checking order approval status in OMS after level 1 approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.salesValidateStatusNeedApprovalForLevel2inOMS(approval_data);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
    await homePage.clickKeluarMenu();

    //approve process level 2
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_2_email, approval_data.approver_level_2_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
    await salesAppsPesananPage.userClickLevel2Tab();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel2StatusInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel2StatusInDetail(approval_data);
    //await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    //await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userClickKembaliButtonInSalesAppsDetail();
    await salesAppsPesananPage.userApprovesOrderInLevel2(approval_data);
    await salesAppsPesananPage.userClickLevel3Tab();
    await salesAppsPesananPage.userValidateActionButtonNotVisible()

    //checking order approval status in OMS after level 2 approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.salesValidateStatusNeedApprovalForLevel3inOMS(approval_data);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
    await homePage.clickKeluarMenu();

    //approve process level 3
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_3_email, approval_data.approver_level_3_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
    await salesAppsPesananPage.userClickLevel3Tab();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel3StatusInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel3StatusInDetail(approval_data);
    //await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    //await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userClickKembaliButtonInSalesAppsDetail();
    await salesAppsPesananPage.userApprovesOrderInLevel3(approval_data);
    await salesAppsPesananPage.userClickDisetujuiTab();
    await salesAppsPesananPage.userValidateStatusInListAfterAllLevelsApproved(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateStatusInDetailAfterAllLevelsApproved(approval_data);
    //await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    //await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);

    //checking order approval status in OMS after all level approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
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
        original_price_product_1: '',
        original_price_product_2: ''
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
        order_status : 'Menunggu Dikirim',
        voucherCodeProductAmountNominal1: 0,
        voucherCodeProductAmountNominal2: 0,
        voucherProductAmountAfterPercentage1 : 0,
        voucherProductAmountAfterPercentage2 : 0,
        subtotal_harga_produk : '',
        total_product : '',
        promotionAutoApply: 0,
        voucherAmount : 0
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

    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData)
  
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)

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
    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData)
    
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.buyerChoosePaymentMetode(PaymentMetode)

    //await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    //await myOrderPage.syncdata(ProductData)

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.buyerValidateOrderStatusB2CInSuccessPage()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyyerValidateAWB(OrderData)


    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);

    // //await myOrderPage.syncdata(ProductData)

    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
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
        original_price_product_1: '',
        original_price_product_2: ''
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
        order_status : 'Menunggu Dikirim',
        voucherCodeProductAmountNominal1: 0,
        voucherCodeProductAmountNominal2: 0,
        promotionAutoApply: 0,
        voucherAmount : 0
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
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)

    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData)
   
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerChooseShipingCourier(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateTotalPaymentIncludeShipingFee(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    //await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    // //choice payment page
    //await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.buyerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)


    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucher(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherCalculation(OrderData)
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

//     await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

//     await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
//     await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

//     //await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)

//     await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
//     await melakaCatalogPromotionOrderSuccess.buyerValidateOrderStatusB2CInSuccessPage()
//     await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
//     await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
//     await melakaCatalogPromotionOrderSuccess.BuyyerValidateAWB(OrderData)

//     await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

//     await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);


//     await myOrderPage.selsSearchOrder(OrderData);
//     await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
//     await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
//     await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
//     await myOrderPage.selsValidateTotalPendapatan(OrderData, PaymentMetode)

//     await myOrderPage.selsGoToDetailTransaction()

//     await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
//     await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)

//     await myOrderPage.selsValidateOngkosKirim(OrderData)
//     await myOrderPage.selsValidateServiceFee(OrderData)
//     await myOrderPage.selsValidateTotalPayment(OrderData)

//     await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
//     await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)
});

//CASE 4 STAGING
test('Buyer creates order on B2B catalog, modified price, apply promo all products and voucher all products, apply promotion transaction and modified shipping - approval until level 1 (tags: @catesoSTG @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog4staging  @flacky-test-only)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/8078-offline-automation-dua', name:'offline automtaion', serviceFee:'Gratis!'}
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
        product_sku1:'', 
        quantity1:'1',
        product_name2:'Armor Berlian',
        varian_product_name2 : 'Armor Berlian',
        product_sku2:'',
        quantity2:'1',
        product_name_include_varian1: '',
        base_price_before_discount1: '',
        base_price_before_discount2: '',
        original_price_product_1: '',
        original_price_product_2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: 'Jajang Nurjaman', no_tlp: '899798765787', email: 'kuntoro@mail.com', sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : '', 
        voucherCodeProduct : 'VOUCHERALLAUTOMATION4', //voucher rules: voucher for all products
        voucherAmount : 0,
        voucherCodeProductAmountNominal1: 50000,
        voucherCodeProductAmountNominal2: 50000,
        voucherProductAmountAfterPercentage1 : 0,
        voucherProductAmountAfterPercentage2 : 0,
        subtotal_after_discount : '',
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : 'Gratis!' , 
        coureer_fee : '10000' ,
        courier_modified : '', 
        courier : 'GOJEK', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        total_product : '',
        subtotal_harga_produk : '',
        promotionAutoApply: 5000,
        total_product: '',
        price_gap_custom_price_product1: '',
        price_gap_custom_price_product2: '',
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0,
        order_discount_amount_after_calculation_percentage : 0,
        order_discount_nominal_value : 0,
        custom_product_discount_nominal1 : 0,
        custom_product_discount_nominal2 : 0
    }
    const account = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'', product2:'90000'}
    const sales = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123', name: 'Point Grooming'}
    const sales_apps_url = {url: 'https://sales.staging.melaka.io/orders'}
    const approval_data = {
        approver_name_1: 'mudrik+1',
        approver_name_2: 'salesapprove2',
        approver_name_3: 'mudrik+2',
        approval_levels_completed : '1',
        approver_level_1_email: 'muhammad.mudrik+1@hypefast.id',
        approver_level_1_password: 'masuk123',
        approver_level_2_email: 'salesapprove2@gmail.com',
        approver_level_2_password: 'masuk123',
        approver_level_3_email: 'muhammad.mudrik+2@hypefast.id',
        approver_level_3_password: 'masuk123'
    }

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)

    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);

    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()

    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()

    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)

    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogPromotionBuyerPage.salesValidateConfirmationPopUpCustomDiscount()
    
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDenganPengirimanShippingOption(OrderData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.salesModifyOngkosKirim(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.salesValidateOngkosKirim(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)

    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)

    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherDetailAllProductsOnPopUp(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherAppliedInAllProducts(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherDetailProductOnPopUp(OrderData, ProductData, priceUpdate)    
    await melakaCatalogOrderConfirmationPage.salesValidateVoucherOnFirstProductInCheckout(OrderData, ProductData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.salesValidateVoucherOnSecondProductInCheckout(OrderData, ProductData)
    await melakaCatalogOrderConfirmationPage.buyerClosePopupVoucherDetail()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    //await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  
    
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()


//    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
//     await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BNeedApprovalInSuccessPage()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.userCountTotalProductInOrder(OrderData);

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)

    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);

    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateOngkosKirim(OrderData)
    // await myOrderPage.selsValidateServiceFee(OrderData)
    // await myOrderPage.selsValidateTotalPayment(OrderData)
    // await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    // await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)


    //Checking order in sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderDetailInfoInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode);
    //await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    //await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    // await salesAppsPesananPage.userValidateSubtotalHargaInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateOngkosKirimInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateTotalPembayaranInSalesAppsDetail(OrderData);

    //checking order approval status in OMS before approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.salesValidateStatusNeedApprovalForLevel1inOMS(approval_data);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
    await homePage.clickKeluarMenu();

    //approve process level 1
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_1_email, approval_data.approver_level_1_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInDetail(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    //await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    //await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userClickKembaliButtonInSalesAppsDetail();
    await salesAppsPesananPage.userApprovesOrderInLevel1(approval_data);
    await salesAppsPesananPage.userClickLevel2Tab();
    await salesAppsPesananPage.userValidateActionButtonNotVisible();
    await salesAppsPesananPage.userClickDisetujuiTab();
    await salesAppsPesananPage.userValidateStatusInListAfterAllLevelsApproved(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateStatusInDetailAfterAllLevelsApproved(approval_data);
    //await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    //await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);

    //checking order approval status in OMS after all level approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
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
        original_price_product_1: '',
        original_price_product_2: ''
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
        courier : 'Pengiriman Manual', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        voucherAmount : 0,
        voucherCodeProductAmountNominal1: 0,
        voucherCodeProductAmountNominal2: 0,
        voucherProductAmountAfterPercentage1 : 0,
        voucherProductAmountAfterPercentage2 : 0,
        order_discount_nominal_value : 0,
        order_discount_amount_after_calculation_percentage : 0,
        // order_discount_note : 'diskon 10 ribu',
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0,
        base_price_before_discount1 : '',
        base_price_before_discount2 : '',
        custom_product_discount_nominal1 : 0,
        custom_product_discount_nominal2 : 0
    }
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'1000', product2:''}
    const sales = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123', name: 'Point Grooming'}
    
    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)

    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);

    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()

    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()

    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogPromotionBuyerPage.salesValidateConfirmationPopUpCustomDiscount()
    
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)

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
    //await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)

    //await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()

    //await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    //await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()

    //await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    
    //await myOrderPage.syncdata(ProductData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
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
        original_price_product_1: '',
        original_price_product_2: ''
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
        order_status : 'Menunggu Dikirim',
        voucherAmount : 0,
        voucherCodeProductAmountNominal1: 0,
        voucherCodeProductAmountNominal2: 0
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

    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData)
  
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData) 
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData) 
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)

    // //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerChooseShipingCourier(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateTotalPaymentIncludeShipingFee(OrderData )
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    // //choice payment page
    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucher(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherCalculation(OrderData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData)
    

    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData) 
    await melakaCatalogBuyerPaymentInfoPage.buyerChoosePaymentMetode(PaymentMetode)
    //await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)

    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    //await myOrderPage.syncdata(ProductData)

    await melakaCatalogPromotionOrderSuccess.buyerValidateOrderStatusB2CInSuccessPage()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyyerValidateAWB(OrderData)

    await melakaCatalogBuyerOrderTrackingPage.verifyLoyaltyPointsReceivedMessage(OrderPointData);
    await loyaltyMainPage.goToRiwayatPoint()
    await loyaltyMainPage.verifyPointValue(OrderPointData);

});

//CASE 7 STAGING
test('Sales person change product price and apply voucher diskon produk nominal & percentage - approval until level 2 (tags: @catesoSTG @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog7staging  @flacky-test-only)', async({page})=>{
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
        base_price_before_discount1:'',
        base_price_before_discount2:'',
        original_price_product_1: '',
        original_price_product_2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: 'Jajang Nurjaman', no_tlp: '899798765787', email: 'kuntoro@mail.com', sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : '', 
        voucherAmount : 0,
        voucherCodeProduct : 'VOUCHERATUO7',
        voucherCodeProductAmountNominal1 : 5000,
        voucherCodeProductAmountNominal2 : 0,
        voucherCodeProductAmountPercentage1: 0,
        voucherCodeProductAmountPercentage2: 2, //misal 2%
        voucherProductAmountAfterPercentage1 : 0,
        voucherProductAmountAfterPercentage2 : 0,
        subtotal_after_discount : '',
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : 'Gratis!' , 
        coureer_fee : '' , 
        courier : '', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        subtotal_harga_produk : '',
        total_product : '',
        promotionAutoApply: 0,
        total_product: '',
        price_gap_custom_price_product1: '',
        price_gap_custom_price_product2: '',
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0,
        custom_product_discount_percentage1 : 3, //misal 5%
        custom_product_discount_percentage2 : 0,
        product_discount_amount_after_calculation_percentage_1 : 0, //diisi dengan hasil perhitungan
        product_discount_amount_after_calculation_percentage_2 : 0, //diisi dengan hasil perhitungan
        order_discount_nominal_value : 0,
        order_discount_amount_after_calculation_percentage : 0,
        // order_discount_note : 'diskon 10 ribu',
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0,
        base_price_before_discount1 : '',
        base_price_before_discount2 : '',
        custom_product_discount_nominal1 : 0,
        custom_product_discount_nominal2 : 0
    }
    const account = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'50000', product2:'100000'}
    const sales = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123', name: 'Point Grooming'}
    const sales_apps_url = {url: 'https://sales.staging.melaka.io/orders'}
    const approval_data = {
        approver_name_1: 'mudrik+1',
        approver_name_2: 'salesapprove2',
        approver_name_3: 'mudrik+2',
        approval_levels_completed : '2',
        approver_level_1_email: 'muhammad.mudrik+1@hypefast.id',
        approver_level_1_password: 'masuk123',
        approver_level_2_email: 'salesapprove2@gmail.com',
        approver_level_2_password: 'masuk123',
        approver_level_3_email: 'muhammad.mudrik+2@hypefast.id',
        approver_level_3_password: 'masuk123'
    }
   
    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.salesApplyCustomDiscountPercentageFirstProduct(OrderData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogPromotionBuyerPage.salesValidateConfirmationPopUpCustomDiscount()
    
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.userChooseSalesName(CustomerData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDenganPengirimanShippingOption(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.salesValidateOngkosKirim(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()
    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherDetailProductOnPopUp(OrderData, ProductData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.salesValidateVoucherOnFirstProductInCheckout(OrderData, ProductData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.salesValidateVoucherOnSecondProductInCheckout(OrderData, ProductData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerClosePopupVoucherDetail()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  
    
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BNeedApprovalInSuccessPage()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.userCountTotalProductInOrder(OrderData);
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData, approval_data);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateOngkosKirim(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)

    //Checking order in sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderDetailInfoInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode);
    await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSubtotalHargaInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateOngkosKirimInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateTotalPembayaranInSalesAppsDetail(OrderData);

    //checking order approval status in OMS before approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.salesValidateStatusNeedApprovalForLevel1inOMS(approval_data);
    await homePage.clickKeluarMenu();

    //approve process level 1
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_1_email, approval_data.approver_level_1_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInDetail(approval_data);
    await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userClickKembaliButtonInSalesAppsDetail();
    await salesAppsPesananPage.userApprovesOrderInLevel1(approval_data);
    await salesAppsPesananPage.userClickLevel2Tab();
    await salesAppsPesananPage.userValidateActionButtonNotVisible();
    
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    //checking order approval status in OMS after level 1 approved
    await myOrderPage.salesValidateStatusNeedApprovalForLevel2inOMS(approval_data);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
    await homePage.clickKeluarMenu();

    //approve process level 2
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_2_email, approval_data.approver_level_2_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
    await salesAppsPesananPage.userClickLevel2Tab();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel2StatusInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel2StatusInDetail(approval_data);
    await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userClickKembaliButtonInSalesAppsDetail();
    await salesAppsPesananPage.userApprovesOrderInLevel2(approval_data);
    await salesAppsPesananPage.userClickLevel3Tab();
    await salesAppsPesananPage.userValidateActionButtonNotVisible();
    await salesAppsPesananPage.userClickDisetujuiTab();
    await salesAppsPesananPage.userValidateStatusInListAfterAllLevelsApproved(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateStatusInDetailAfterAllLevelsApproved(approval_data);
    await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);

    //checking order approval status in OMS after all level approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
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
        original_price_product_1: '',
        original_price_product_2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: 'Jajang Nurjaman', no_tlp: '899798765787', email: 'kuntoro@mail.com', sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : '', 
        voucherAmount : 0,
        voucherCodeProductAmountNominal1: 0,
        voucherCodeProductAmountNominal2: 0,
        voucherCodeProductAmountPercentage1: 0,
        voucherCodeProductAmountPercentage2: 0,
        voucherProductAmountAfterPercentage1 : 0,
        voucherProductAmountAfterPercentage2 : 0,
        subtotal_after_discount : '',
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : 'Gratis!' , 
        coureer_fee : '' , 
        courier : '', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        dropshipper_location : 'HDN Akbar Jati +2',
        catalog_type : '',
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0
    }
    const account = {email:'salesautomation@gmail.com', password:'masuk123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'50000', product2:'50041'}
    const sales = {email:'salesautomation@gmail.com', password:'masuk123', name: 'Sales Dropship Automation'}
    const dropshipper = {email:'akbar.jati+2@hypefast.id', password:'Masuk123!', name: 'Test Jubelio Sub Account 2'}
    const sales_apps_url = {url: 'https://sales.staging.melaka.io/orders'}

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogPromotionBuyerPage.salesValidateConfirmationPopUpCustomDiscount()
    
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogOrderConfirmationPage.salesTurnOnDropshipperInInformasiPesanan(OrderData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDenganPengirimanShippingOption(OrderData)
 

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.salesValidateOngkosKirim(OrderData)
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
    
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BInSuccessPage(PaymentMetode)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)

    //Checking the order in sales apps supplier account
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.salesValidateDropshipperLabelsOnSupplierAccountSalesApp(OrderData); 

    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    
    await myOrderPage.salesValidateDropshipperLabelsOnSupplierAccount(OrderData); 
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);  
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
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url);
    await myOrderPage.salesGetDropshipOrderID(OrderData);
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.salesValidateDropshipperLabelsOnDropshipperAccount(); 
    //INI MASIH NGEBUG KARENA DROPSHIPPER BLM DI HANDLE JIKA CUSTOM DISC TOGGLE NYA ON
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateOngkosKirim(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)

    //Checking dropship order in sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.salesValidateDropshipperLabelsOnDropshipperAccountSalesApp(); 
    await salesAppsPesananPage.validateOrderNoNeedApprovalInList(OrderData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.validateOrderNoNeedApprovalInDetail(OrderData);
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
        original_price_product_1: '',
        original_price_product_2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: 'Jajang Nurjaman', no_tlp: '899798765787', email: 'kuntoro@mail.com', sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : '',
        voucherCodeProduct : 'VOUCHERSKUAUTOMATION1',
        voucherAmount : 0,
        subtotal_after_discount : '',
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : 'Gratis!' , 
        coureer_fee : '' , 
        courier : '', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        dropshipper_location : 'HDN Akbar Jati +2',
        voucherCodeProductAmountNominal1: 5000,
        voucherCodeProductAmountNominal2: 0,
        voucherCodeProductAmountPercentage1: 0,
        voucherCodeProductAmountPercentage2: 0,
        voucherProductAmountAfterPercentage1 : 0,
        voucherProductAmountAfterPercentage2 : 0,
        catalog_type : '',
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0
    }
    const account = {email:'salesautomation@gmail.com', password:'masuk123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'50000', product2:'43545'}
    const sales = {email:'salesautomation@gmail.com', password:'masuk123', name: 'Sales Dropship Automation'}
    const dropshipper = {email:'akbar.jati+2@hypefast.id', password:'Masuk123!', name: 'Test Jubelio Sub Account 2'}
    const sales_apps_url = {url: 'https://sales.staging.melaka.io/orders'}

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogPromotionBuyerPage.salesValidateConfirmationPopUpCustomDiscount()
    
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogOrderConfirmationPage.salesTurnOnDropshipperInInformasiPesanan(OrderData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDiterimaDitempatShippingOption(OrderData)
 

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.salesValidateOngkosKirim(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()
    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherDetailProductOnPopUp(OrderData, ProductData, priceUpdate)    
    await melakaCatalogOrderConfirmationPage.salesValidateVoucherOnFirstProductInCheckout(OrderData, ProductData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.salesValidateVoucherOnSecondProductInCheckout(OrderData, ProductData)
    await melakaCatalogOrderConfirmationPage.buyerClosePopupVoucherDetail()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    // await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    // await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  
    
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BInSuccessPage(PaymentMetode)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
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
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url);
    await myOrderPage.salesGetDropshipOrderID(OrderData);
    await myOrderPage.selsSearchOrder(OrderData);
    //INI MASIH NGEBUG KARENA DROPSHIPPER BLM DI HANDLE JIKA CUSTOM DISC TOGGLE NYA ON
    // await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    // await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
    // await myOrderPage.selsGoToDetailTransaction()
    // await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    // await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    // await myOrderPage.selsValidateTotalPayment(OrderData)
    // await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)

    //Checking dropship order in sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.validateOrderNoNeedApprovalInList(OrderData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.validateOrderNoNeedApprovalInDetail(OrderData);
});

//CASE 10 STAGING
test('Create B2B order, modified price and apply voucher transaction, modified shipping fee (FREE) - rejection in level 1 (tags: @catesoSTG @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog10staging  @flacky-test-only)', async({page})=>{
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
        base_price_before_discount1: '',
        base_price_before_discount2: '',
        original_price_product_1: 0,
        original_price_product_2: 0
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: 'Jajang Nurjaman', no_tlp: '899798765787', email: 'kuntoro@mail.com', sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : 'VOUCHERTRX', 
        voucherAmount : 1000,
        voucherCodeProductAmountNominal1: 0,
        voucherCodeProductAmountNominal2: 0,
        voucherCodeProductAmountPercentage1: 0,
        voucherCodeProductAmountPercentage2: 0,
        voucherProductAmountAfterPercentage1 : 0,
        voucherProductAmountAfterPercentage2 : 0,
        subtotal_after_discount : '',
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : 'Gratis!' , 
        coureer_fee : '0' , 
        courier : 'GRAB GRATIS', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        total_product : '',
        subtotal_harga_produk : '',
        promotionAutoApply: 0,
        total_product: '',
        price_gap_custom_price_product1: '',
        price_gap_custom_price_product2: '',
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0,
        order_discount_nominal_value : 0, //Rp
        order_discount_percentage_value : 5, //%
        order_discount_amount_after_calculation_percentage : 0, //discount amount percentage
        custom_product_discount_nominal1 : 0,
        custom_product_discount_nominal2 : 0
    }
    const account = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'5312', product2:'50000'}
    const sales = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123', name: 'Point Grooming'}
    const sales_apps_url = {url: 'https://sales.staging.melaka.io/orders'}
    const approval_data = {
        approver_name_1: 'mudrik+1',
        approver_name_2: 'salesapprove2',
        approver_name_3: 'mudrik+2',
        rejected_in_level : '1',
        reject_reason : 'ini alasan reject otomatis dari automation',
        approver_level_1_email: 'muhammad.mudrik+1@hypefast.id',
        approver_level_1_password: 'masuk123',
        approver_level_2_email: 'salesapprove2@gmail.com',
        approver_level_2_password: 'masuk123',
        approver_level_3_email: 'muhammad.mudrik+2@hypefast.id',
        approver_level_3_password: 'masuk123'
    }

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)

    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);

    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()

    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()

    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.salesApplyCustomOrderDiscountPercentage(OrderData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogPromotionBuyerPage.salesValidateConfirmationPopUpCustomDiscount()

    
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDenganPengirimanShippingOption(OrderData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.salesModifyOngkosKirim(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.salesValidateOngkosKirim(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)

    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)

    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucher(OrderData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    //await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  
    
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BNeedApprovalInSuccessPage()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.userCountTotalProductInOrder(OrderData);
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)

    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);

    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    //SKIP DULU KARENA DATA TESTID TIDAK UNIK
    //await myOrderPage.salesValidateCustomOrderDiscountInOMSDetail(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    await myOrderPage.selsValidateOngkosKirim(OrderData)

    //Checking order in sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderDetailInfoInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode);
    //await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    //await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    //await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSubtotalHargaInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateOngkosKirimInSalesAppsDetail(OrderData);
    // await salesAppsPesananPage.userValidateDiskonOrderInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateTotalPembayaranInSalesAppsDetail(OrderData);

    //reject process level 1
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await homePage.clickKeluarMenu();
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_1_email, approval_data.approver_level_1_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInDetail(approval_data);
    await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userClickKembaliButtonInSalesAppsDetail();
    await salesAppsPesananPage.userRejectOrder(approval_data);
    await salesAppsPesananPage.userClickLevel2Tab();
    await salesAppsPesananPage.userValidateActionButtonNotVisible();
    await salesAppsPesananPage.userClickDitolakTab();
    await salesAppsPesananPage.userValidateStatusAfterRejectedInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateStatusAfterRejectedInDetail(approval_data);
    await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);

    //checking order in OMS after rejected
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.salesValidateRejectedStatusInOMSOrderList(approval_data);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
});

//FLEXOFAST
//CASE 1 FLEXOFAST
test('Sales creates order and checking the flexofast - waiting for approval - payment Tunai (tags: @1-flexo-b2b-order)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/8142-new-b2b', name:'offline automtaion', serviceFee:'Gratis!'}
    const OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
    const ProductData = 
    {
        product_name1:'tint test',
        varian_product_name1 : 'tint test',
        product_sku1:'', 
        quantity1:'1',
        product_name2:'Krim Putih Test 1 edits',
        varian_product_name2 : 'Krim Putih Test 1 edits',
        product_sku2:'',
        quantity2:'1',
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: 'Jajang Nurjaman', no_tlp: '899798765787', email: 'kuntoro@mail.com', sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa', post_code: '34813'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        serviceFee : 'Gratis!' , 
        coureer_fee : '10000' ,
        courier_modified : '', 
        courier : 'GOJEK', 
        Order_id :'', 
        current_date: ''
    }
    const price_perproduct = {product1 : '', product2 : ''}
    const sales = {email:'budipca@gmail.com', password:'masuk123', name: 'Budi Sales'}
    const successOrderData = {
        meta: { orderNumber: '', orderStatus: '', orderDate: '' },
        orderItem: {firstItem: '', qtyFirstItem: '', skuFirstItem: '', secondItem: '', qtySecondItem: '', skuSecondItem: ''},
        delivery: { address: '', zipCode: ''},
        customer: { name: '', phone: ''},
        payment: { type: ''}
    };
    const flexo_config = {
        host: 'https://luxcrimedev.flexofast.com', // ini env staging
        username: 'microservices',
        password: 'flexo!jaya2021',
        shop_code: 'LUXCRIMEB2B',
        connector_sales_id: 'MLK',
        sku_id: 'LUX-123'
    }
    const flexo_response_data = {
        orderMeta: {},
        orderItem: {},
        delivery: {},
        customer: {},
        payment: {}
    };

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    
    //await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)

    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDenganPengirimanShippingOption(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choose payment page
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    
    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    //order success page validation
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BNeedApprovalInSuccessPage()
    await melakaCatalogPromotionOrderSuccess.salesGetOrderIDInSuccessPage(OrderData)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.getCurrentDate(OrderData)

    //Checking flexo data after order waiting for payment
    await myOrderPage.getAllSuccessfulOrderDetails(successOrderData)
    await flexoIntegration.verifyFlexoConnection(flexo_config);
    await flexoIntegration.getMelakaOrderStatusAndData(flexo_config, flexo_response_data, successOrderData, OrderData);
    await flexoIntegration.validateMelakaOrderDataFromFlexo(flexo_response_data, successOrderData);
});

//CASE 2 FLEXOFAST
test('Sales creates order and checking the flexofast when completed (final approved) - payment Tunai (tags: @2-flexo-b2b-order-completed)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/8142-new-b2b', name:'offline automtaion', serviceFee:'Gratis!'}
    const OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
    const ProductData = 
    {
        product_name1:'tint test',
        varian_product_name1 : 'tint test',
        product_sku1:'', 
        quantity1:'3',
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: 'Jajang Nurjaman', no_tlp: '899798765787', email: 'kuntoro@mail.com', sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa', post_code: '34813'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        serviceFee : 'Gratis!' , 
        coureer_fee : '10000' ,
        courier_modified : '', 
        courier : 'GOJEK', 
        Order_id :'', 
        current_date: ''
    }
    const price_perproduct = {product1 : '', product2 : ''}
    const sales = {email:'budipca@gmail.com', password:'masuk123', name: 'Budi Sales'}
    const sales_apps_url = {url: 'https://sales.staging.melaka.io/orders'}
    const approval_data = {
        approver_level_1_email: 'melakapcaapprover1@gmail.com',
        approver_level_1_password: 'masuk123',
        approval_levels_completed : '1',
        approver_name_1 : 'approver 1'
    }

    const successOrderData = {
        meta: { orderNumber: '', orderStatus: '', orderDate: '' },
        orderItem: {firstItem: '', qtyFirstItem: '', skuFirstItem: ''},
        delivery: { address: '', zipCode: ''},
        customer: { name: '', phone: ''},
        payment: { type: ''}
    };

    const flexo_config = {
        host: 'https://luxcrimedev.flexofast.com', // ini env staging
        username: 'microservices',
        password: 'flexo!jaya2021',
        shop_code: 'LUXCRIMEB2B',
        connector_sales_id: 'MLK',
        sku_id: 'LUX-123'
    }

    const flexo_response_data = {
        orderMeta: {},
        orderItem: {},
        delivery: {},
        customer: {},
        payment: {}
    };

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()

    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    //await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDenganPengirimanShippingOption(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choose payment page
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    
    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    //Order success page validation
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BNeedApprovalInSuccessPage()
    await melakaCatalogPromotionOrderSuccess.salesGetOrderIDInSuccessPage(OrderData)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData)

    await myOrderPage.getCurrentDate(OrderData)

    //Checking flexo data after order created
    await myOrderPage.getAllSuccessfulOrderDetails(successOrderData)
    await flexoIntegration.verifyFlexoConnection(flexo_config);
    await flexoIntegration.getMelakaOrderStatusAndData(flexo_config, flexo_response_data, successOrderData, OrderData);
    await flexoIntegration.validateMelakaOrderDataFromFlexo(flexo_response_data, successOrderData);

    await myOrderPage.selsCloseDetailPopupOrder()
    await homePage.clickKeluarMenu();

    //complete the order in Sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_1_email, approval_data.approver_level_1_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
    await salesAppsPesananPage.userApprovesOrderInLevel1(approval_data);

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);

    //Checking flexo data after order completed
    await myOrderPage.getAllSuccessfulOrderDetails(successOrderData)
    await flexoIntegration.verifyFlexoConnection(flexo_config);
    await flexoIntegration.getMelakaOrderStatusAndData(flexo_config, flexo_response_data, successOrderData, OrderData);
    await flexoIntegration.validateMelakaOrderDataFromFlexo(flexo_response_data, successOrderData);
});

//CASE 3 FLEXOFAST
test('Sales creates order, checking the stock and also the flexofast when rejected - payment Bank Transfer (tags: @3-flexo-b2b-order-rejected)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/8142-new-b2b', name:'offline automtaion', serviceFee:'Gratis!'}
    const OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
    const ProductData = 
    {
        product_name1:'tint test',
        varian_product_name1 : 'tint test',
        product_sku1:'', 
        quantity1:'2',
        product_stock_before_order : ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: 'Jajang Nurjaman', no_tlp: '899798765787', email: 'kuntoro@mail.com', sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa', post_code: '34813'}
    const PaymentMetode = {type:'Bank Transfer', payment_partner : 'BCA'}
    const OrderData = {
        serviceFee : 'Gratis!' , 
        coureer_fee : '10000' ,
        courier_modified : '', 
        courier : 'GOJEK', 
        Order_id :'', 
        current_date: ''
    }
    const price_perproduct = {product1 : '', product2 : ''}
    const sales = {email:'budipca@gmail.com', password:'masuk123', name: 'Budi Sales'}
    const sales_apps_url = {url: 'https://sales.staging.melaka.io/orders'}
    const approval_data = {
        approver_level_1_email: 'melakapcaapprover1@gmail.com',
        approver_level_1_password: 'masuk123',
        approver_name_1 : 'approver 1',
        rejected_in_level : '1',
        reject_reason : 'testing reject'
    }

    const successOrderData = {
        meta: { orderNumber: '', orderStatus: '', orderDate: '' },
        orderItem: {firstItem: '', qtyFirstItem: '', skuFirstItem: ''},
        delivery: { address: '', zipCode: ''},
        customer: { name: '', phone: ''},
        payment: { type: ''}
    };

    const flexo_config = {
        host: 'https://luxcrimedev.flexofast.com', // ini env staging
        username: 'microservices',
        password: 'flexo!jaya2021',
        shop_code: 'LUXCRIMEB2B',
        connector_sales_id: 'MLK',
        sku_id: 'LUX-123' //tint test, //15361
    }

    const flexo_response_data = {
        orderMeta: {},
        orderItem: {},
        delivery: {},
        customer: {},
        payment: {}
    };

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);

    //Check stock before order
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await homePage.goToStockURL();
    await inventoryStockPage.searchProduct(ProductData);
    await inventoryStockPage.getStockBeforeOrder(ProductData);

    //Create order
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    //await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDenganPengirimanShippingOption(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choose payment page
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    
    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    //Order success page validation
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BNeedApprovalInSuccessPage()
    await melakaCatalogPromotionOrderSuccess.salesGetOrderIDInSuccessPage(OrderData)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);

    await myOrderPage.getCurrentDate(OrderData)

    //Checking flexo data after order created
    await myOrderPage.getAllSuccessfulOrderDetails(successOrderData)
    await flexoIntegration.verifyFlexoConnection(flexo_config);
    await flexoIntegration.getMelakaOrderStatusAndData(flexo_config, flexo_response_data, successOrderData, OrderData);
    await flexoIntegration.validateMelakaOrderDataFromFlexo(flexo_response_data, successOrderData);

    await myOrderPage.selsCloseDetailPopupOrder()

    //Check stock after order
    await homePage.goToStockURL();
    await inventoryStockPage.searchProduct(ProductData);
    await inventoryStockPage.validateStockAfterOrder(ProductData);

    await homePage.clickKeluarMenu();

    //reject the order in Sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_1_email, approval_data.approver_level_1_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
     await salesAppsPesananPage.userRejectOrder(approval_data);;
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);

    //Checking flexo data after order rejected
    await myOrderPage.getAllSuccessfulOrderDetails(successOrderData)
    await flexoIntegration.verifyFlexoConnection(flexo_config);
    await flexoIntegration.getMelakaOrderStatusAndData(flexo_config, flexo_response_data, successOrderData, OrderData);
    await flexoIntegration.validateMelakaOrderDataFromFlexo(flexo_response_data, successOrderData);

    //Check stock after order rejected
    await homePage.goToStockURL();
    await inventoryStockPage.searchProduct(ProductData);
    await inventoryStockPage.validateStockAfterOrderCancelled(ProductData); //rejected
});

//CASE 4 FLEXOFAST
test('Sales creates order, checking stock and also the flexofast when cancelled (tags: @4-flexo-b2b-order-cancelled)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/8142-new-b2b', name:'offline automtaion', serviceFee:'Gratis!'}
    const OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
    const ProductData = 
    {
        product_name1:'tint test',
        varian_product_name1 : 'tint test',
        product_sku1:'', 
        quantity1:'1',
        product_stock_before_order : ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: 'Jajang Nurjaman', no_tlp: '899798765787', email: 'kuntoro@mail.com', sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa', post_code: '34813'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        serviceFee : 'Gratis!' , 
        coureer_fee : '10000' ,
        courier_modified : '', 
        courier : 'GOJEK', 
        Order_id :'', 
        current_date: ''
    }
    const price_perproduct = {product1 : '', product2 : ''}
    const sales = {email:'budipca@gmail.com', password:'masuk123', name: 'Budi Sales'}
    const sales_apps_url = {url: 'https://sales.staging.melaka.io/orders'}
    const approval_data = {
        approver_level_1_email: 'melakapcaapprover1@gmail.com',
        approver_level_1_password: 'masuk123',
    }
    const successOrderData = {
        meta: { orderNumber: '', orderStatus: '', orderDate: '' },
        orderItem: {firstItem: '', qtyFirstItem: '', freeItem: '', qtyFreeItem: ''},
        delivery: { address: '', courier: ''},
        customer: { name: '', phone: '', email: '' },
        totals: { subtotal: 0, total: 0 }
    };
    const flexo_config = {
        host: 'https://luxcrimedev.flexofast.com', // ini env staging
        username: 'microservices',
        password: 'flexo!jaya2021',
        shop_code: 'LUXCRIMEB2B',
        connector_sales_id: 'MLK',
        sku_id: 'LUX-123' //tint test, //15361
    }
    const flexo_response_data = {
        orderMeta: {},
        orderItem: {},
        delivery: {},
        customer: {},
        payment: {}
    };

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);

    //Check stock before order
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await homePage.goToStockURL();
    await inventoryStockPage.searchProduct(ProductData);
    await inventoryStockPage.getStockBeforeOrder(ProductData);

    //Back to catalog page to create order
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    //await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDenganPengirimanShippingOption(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choose payment page
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    
    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    //Order success page validation
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BNeedApprovalInSuccessPage()
    await melakaCatalogPromotionOrderSuccess.salesGetOrderIDInSuccessPage(OrderData)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);

    await myOrderPage.getCurrentDate(OrderData)

    //Checking flexo data after order created
    await myOrderPage.getAllSuccessfulOrderDetails(successOrderData)
    await flexoIntegration.verifyFlexoConnection(flexo_config);
    await flexoIntegration.getMelakaOrderStatusAndData(flexo_config, flexo_response_data, successOrderData, OrderData);
    await flexoIntegration.validateMelakaOrderDataFromFlexo(flexo_response_data, successOrderData);

    await myOrderPage.selsCloseDetailPopupOrder()

    //Check stock after order
    await homePage.goToStockURL();
    await inventoryStockPage.searchProduct(ProductData);
    await inventoryStockPage.validateStockAfterOrder(ProductData);

    await homePage.clickKeluarMenu();

    //cancel the order in Sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_1_email, approval_data.approver_level_1_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userCancelsOrder();
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);

    //Checking flexo data after order cancelled
    await myOrderPage.getAllSuccessfulOrderDetails(successOrderData)
    await flexoIntegration.verifyFlexoConnection(flexo_config);
    await flexoIntegration.getMelakaOrderStatusAndData(flexo_config, flexo_response_data, successOrderData, OrderData);
    await flexoIntegration.validateMelakaOrderDataFromFlexo(flexo_response_data, successOrderData);

    //Check stock after order cancelled
    await homePage.goToStockURL();
    await inventoryStockPage.searchProduct(ProductData);
    await inventoryStockPage.validateStockAfterOrderCancelled(ProductData);
});

//PRODUCTION
//CASE 1 PRODUCTION
test('Buyer buy product in catalog and sels person change price in promotion and also apply promo per product - approval until level 3 (tags: @cateso @e2e-catalog-checkout-online-support-brand-dekstop-production-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog1prod)', async({page})=>{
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
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0,
        order_discount_amount_after_calculation_percentage : 0,
        base_price_before_discount1: '',
        base_price_before_discount2: '',
        original_price_product_1: '',
        original_price_product_2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'Zura Testing',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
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
        courier : '', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        voucherAmount : 0,
        voucherCodeProductAmountNominal1: 0,
        voucherCodeProductAmountNominal2: 0,
        voucherProductAmountAfterPercentage1: 0,
        voucherProductAmountAfterPercentage2: 0,
        promotionAutoApply: 0,

        order_discount_nominal_value : 1329,
        order_discount_amount_after_calculation_percentage : 0,
        order_discount_note : 'diskon 10 ribu',
        price_gap_custom_price_product1: '',
        price_gap_custom_price_product2: '',
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0,
        // order_discount_note : 'diskon 10 ribu',
        base_price_before_discount1 : '',
        base_price_before_discount2 : '',
        custom_product_discount_nominal1 : 975,
        custom_product_discount_nominal2 : 0
    }
    const account = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'5000', product2:''}
    const sales = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123', name: 'Zura Testing'}
    const sales_apps_url = {url: 'https://sales.melaka.app/orders'}
    const approval_data = {
        approver_name_1: 'Zura Approver 1',
        approver_name_2: 'Zura Testing',
        approver_name_3: 'Zura Approver 3',
        approval_levels_completed : '3',
        approver_level_1_email: 'zurasyarifah+1@gmail.com',
        approver_level_1_password: 'masuk123',
        approver_level_2_email: 'syarifahzhuhra26@gmail.com',
        approver_level_2_password: 'zuratesting123',
        approver_level_3_email: 'zurasyarifah+3@gmail.com',
        approver_level_3_password: 'masuk123'
    }
    
    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)

    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);

    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()

    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()

    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.salesApplyCustomDiscountNominalFirstProduct(OrderData)
    await melakaCatalogPromotionBuyerPage.salesApplyCustomOrderDiscountNominal(OrderData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogPromotionBuyerPage.salesValidateConfirmationPopUpCustomDiscount()

    
    //await myOrderPage.syncdata(ProductData)

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDenganPengirimanShippingOption(OrderData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)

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

    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BNeedApprovalInSuccessPage()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.userCountTotalProductInOrder(OrderData);

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await myOrderPage.selsSearchOrder(OrderData);
    // await myOrderPage.syncdata(ProductData, priceUpdate)
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);

    await myOrderPage.selsGoToDetailTransaction()
    //await myOrderPage.syncdata(ProductData)
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData,OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateOngkosKirim(OrderData)
    //await myOrderPage.selsValidateServiceFee(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)

    //Checking order in sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderDetailInfoInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode);
    //await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    //await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSubtotalHargaInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateOngkosKirimInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateTotalPembayaranInSalesAppsDetail(OrderData);
    //checking order approval status in OMS before approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.salesValidateStatusNeedApprovalForLevel1inOMS(approval_data);
    await homePage.clickKeluarMenu();

    //approve process level 1
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_1_email, approval_data.approver_level_1_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInDetail(approval_data);
    // await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    // await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userClickKembaliButtonInSalesAppsDetail();
    await salesAppsPesananPage.userApprovesOrderInLevel1(approval_data);
    await salesAppsPesananPage.userClickLevel2Tab();
    await salesAppsPesananPage.userValidateActionButtonNotVisible()

    //checking order approval status in OMS after level 1 approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.salesValidateStatusNeedApprovalForLevel2inOMS(approval_data);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
    await homePage.clickKeluarMenu();

    //approve process level 2
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_2_email, approval_data.approver_level_2_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
    await salesAppsPesananPage.userClickLevel2Tab();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel2StatusInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel2StatusInDetail(approval_data);
    // await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    // await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userClickKembaliButtonInSalesAppsDetail();
    await salesAppsPesananPage.userApprovesOrderInLevel2(approval_data);
    await salesAppsPesananPage.userClickLevel3Tab();
    await salesAppsPesananPage.userValidateActionButtonNotVisible()

    //checking order approval status in OMS after level 2 approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.salesValidateStatusNeedApprovalForLevel3inOMS(approval_data);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
    await homePage.clickKeluarMenu();

    //approve process level 3
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_3_email, approval_data.approver_level_3_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
    await salesAppsPesananPage.userClickLevel3Tab();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel3StatusInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel3StatusInDetail(approval_data);
    // await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    // await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userClickKembaliButtonInSalesAppsDetail();
    await salesAppsPesananPage.userApprovesOrderInLevel3(approval_data);
    await salesAppsPesananPage.userClickDisetujuiTab();
    await salesAppsPesananPage.userValidateStatusInListAfterAllLevelsApproved(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateStatusInDetailAfterAllLevelsApproved(approval_data);
    // await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    // await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);

    //checking order approval status in OMS after all level approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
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
        email:'zurasyarifah@gmail.com',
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
        order_status : 'Menunggu Pembayaran',
        voucherAmount : 0,
        voucherCodeProductAmountNominal1: 0,
        voucherCodeProductAmountNominal2: 0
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

    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData)
  
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)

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
    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData)
    
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.buyerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)
    // await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    // await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    //await myOrderPage.syncdata(ProductData)

    //await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    // await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData)
    // await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData)
    // await melakaCatalogPromotionOrderSuccess.BuyyerValidateAWB(OrderData)

    //await melakaCatalogPromotionOrderSuccess.buyerValidateOrderStatusB2CInSuccessPage()
    //await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);

    // //await myOrderPage.syncdata(ProductData)

    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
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
        order_status : 'Menunggu Pembayaran',
        voucherAmount : 0,
        voucherCodeProductAmountNominal1: 0,
        voucherCodeProductAmountNominal2: 0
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

    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerinputCodePost(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData)
   
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerChooseShipingCourier(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateTotalPaymentIncludeShipingFee(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    //await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    // //choice payment page
    //await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingFirstProduct(ProductData)
    await melakaCatalogOrderConfirmationPage.buyervalidatingScondProduct(ProductData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.buyerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)


    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucher(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherCalculation(OrderData)
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    //await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    //await melakaCatalogPromotionOrderSuccess.buyerValidateOrderStatusB2CInSuccessPage()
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
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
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
test('Buyer creates order on B2B catalog, modified price, apply promo all products and voucher all products, apply promotion transaction and modified shipping - approval until level 1 (tags: @e2e-catalog-checkout-online-support-brand-dekstop-production-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog4prod)', async({page})=>{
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
        original_price_product_1: '',
        original_price_product_2: '',
        base_price_before_discount1: '',
        base_price_before_discount2: '',
        original_price_product_1: '',
        original_price_product_2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'Zura Testing',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : '', 
        voucherCodeProduct : 'VOUCHERPRC',
        voucherAmount : 0,
        voucherCodeProductAmountNominal1: 0,
        voucherCodeProductAmountNominal2: 0,
        voucherCodeProductAmountPercentage1: 10,
        voucherCodeProductAmountPercentage2: 10,
        voucherProductAmountAfterPercentage1 : 0,
        voucherProductAmountAfterPercentage2 : 0,
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '100' , 
        courier : 'GRAB', 
        courier_modified : '',
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        promotionAutoApply: 0,
        total_product: '',
        price_gap_custom_price_product1: '',
        price_gap_custom_price_product2: '',
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0,
        order_discount_amount_after_calculation_percentage : 0,
        order_discount_nominal_value : 0,
        custom_product_discount_nominal1 : 0,
        custom_product_discount_nominal2 : 0
    }
    const account = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'5000', product2:'50000'}
    const sales = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123', name: 'Zura Testing'}
    const sales_apps_url = {url: 'https://sales.melaka.app/orders'}
    const approval_data = {
        approver_name_1: 'Zura Approver 1',
        approver_name_2: 'Zura Testing',
        approver_name_3: 'Zura Approver 3',
        approval_levels_completed : '1',
        approver_level_1_email: 'zurasyarifah+1@gmail.com',
        approver_level_1_password: 'masuk123',
        approver_level_2_email: 'syarifahzhuhra26@gmail.com',
        approver_level_2_password: 'zuratesting123',
        approver_level_3_email: 'zurasyarifah+3@gmail.com',
        approver_level_3_password: 'masuk123'
    }
    
    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)

    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);

    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()

    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()

    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogPromotionBuyerPage.salesValidateConfirmationPopUpCustomDiscount()
    
    //await myOrderPage.syncdata(ProductData)

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDenganPengirimanShippingOption(OrderData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)

    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.salesModifyOngkosKirim(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.salesValidateOngkosKirim(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()

    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)

    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)

    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherDetailAllProductsOnPopUp(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherAppliedInAllProducts(OrderData)
    // await melakaCatalogOrderConfirmationPage.buyerValidateVoucherDetailProductOnPopUp(OrderData, ProductData)
    // await melakaCatalogOrderConfirmationPage.salesValidateVoucherOnFirstProductInCheckout(OrderData, ProductData, priceUpdate)
    // await melakaCatalogOrderConfirmationPage.salesValidateVoucherOnSecondProductInCheckout(OrderData, ProductData)
    await melakaCatalogOrderConfirmationPage.buyerClosePopupVoucherDetail()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  
    
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)


    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()


    //await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    //await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BNeedApprovalInSuccessPage()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.userCountTotalProductInOrder(OrderData);

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);

    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateOngkosKirim(OrderData)
    // await myOrderPage.selsValidateServiceFee(OrderData)
    // await myOrderPage.selsValidateTotalPayment(OrderData)
    // await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    // await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData)

    //Checking order in sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderDetailInfoInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode);
    //await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    //await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSubtotalHargaInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateOngkosKirimInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateTotalPembayaranInSalesAppsDetail(OrderData);

    //checking order approval status in OMS before approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.salesValidateStatusNeedApprovalForLevel1inOMS(approval_data);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
    await homePage.clickKeluarMenu();

    //approve process level 1
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_1_email, approval_data.approver_level_1_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInDetail(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    // await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    // await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userClickKembaliButtonInSalesAppsDetail();
    await salesAppsPesananPage.userApprovesOrderInLevel1(approval_data);
    await salesAppsPesananPage.userClickLevel2Tab();
    await salesAppsPesananPage.userValidateActionButtonNotVisible();
    await salesAppsPesananPage.userClickDisetujuiTab();
    await salesAppsPesananPage.userValidateStatusInListAfterAllLevelsApproved(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateStatusInDetailAfterAllLevelsApproved(approval_data);
    await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);

    //checking order approval status in OMS after all level approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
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
        original_price_product_1: '',
        original_price_product_2: ''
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
        courier : 'Pengiriman Manual', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        voucherAmount : 0,
        voucherCodeProductAmountNominal1: 0,
        voucherCodeProductAmountNominal2: 0,
        order_discount_nominal_value : 0,
        order_discount_amount_after_calculation_percentage : 0,
        // order_discount_note : 'diskon 10 ribu',
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0,
        base_price_before_discount1 : '',
        base_price_before_discount2 : '',
        custom_product_discount_nominal1 : 0,
        custom_product_discount_nominal2 : 0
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
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()

    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()

    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogPromotionBuyerPage.salesValidateConfirmationPopUpCustomDiscount()
    
    //await myOrderPage.syncdata(ProductData)

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)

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

    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)

    await melakaCatalogPromotionOrderSuccess.buyerClickOnBuatPesananBaruBtn()

    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)

    //await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()

    //await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()

    //await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogPromotionBuyerPage.salesValidateConfirmationPopUpCustomDiscount()
    
    //await myOrderPage.syncdata(ProductData)

    //Validate new customer data
    await melakaCatalogOrderConfirmationPage.buyerChoosePenerima(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerValidateDataAfterChooseCustomer(CustomerData)
});

//CASE 7 PRODUCTION
test('Sales person change product price and apply voucher diskon produk - approval until level 2 (tags: @e2e-catalog-checkout-online-support-brand-dekstop-production-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog7prod)', async({page})=>{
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
        product_name2:'Air Jordan 1 Low', 
        varian_product_name2 : 'Air Jordan 1 Low', 
        product_sku2:'', 
        quantity2:'1',
        nominal_discount1:'',
        nominal_discount2:''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'Zura Testing',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : '',
        voucherCodeProduct : 'VOUCHERDUAPRODUK',
        voucherAmount : 0,
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '0' , 
        courier : '', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        voucherCodeProductAmountNominal1: 1000,
        voucherCodeProductAmountNominal2: 0,
        voucherCodeProductAmountPercentage1: 0,
        voucherCodeProductAmountPercentage2: 0,
        voucherProductAmountAfterPercentage1 : 0,
        voucherProductAmountAfterPercentage2 : 0,
        promotionAutoApply: 0,
        total_product: '',
        price_gap_custom_price_product1: '',
        price_gap_custom_price_product2: ''
    }
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'5000', product2:'500000'}
    const sales = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123', name: 'Zura Testing'}
    const sales_apps_url = {url: 'https://sales.melaka.app/orders'}
    const approval_data = {
        approver_name_1: 'Zura Approver 1',
        approver_name_2: 'Zura Approver 2',
        approver_name_3: 'Zura Approver 3',
        approval_levels_completed : '2',
        approver_level_1_email: 'zurasyarifah+1@gmail.com',
        approver_level_1_password: 'masuk123',
        approver_level_2_email: 'zurasyarifah+2@gmail.com',
        approver_level_2_password: 'masuk123',
        approver_level_3_email: 'zurasyarifah+3@gmail.com',
        approver_level_3_password: 'masuk123'
    }

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDenganPengirimanShippingOption(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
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
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherDetailProductOnPopUp(OrderData, ProductData, priceUpdate)    
    await melakaCatalogOrderConfirmationPage.salesValidateVoucherOnFirstProductInCheckout(OrderData, ProductData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.salesValidateVoucherOnSecondProductInCheckout(OrderData, ProductData)
    await melakaCatalogOrderConfirmationPage.buyerClosePopupVoucherDetail()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  

    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    
    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BNeedApprovalInSuccessPage()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.userCountTotalProductInOrder(OrderData);
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    
    await myOrderPage.selsSearchOrder(OrderData);
    //await myOrderPage.syncdata(ProductData, priceUpdate)
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)
    
    //Checking order in sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderDetailInfoInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode);
    await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSubtotalHargaInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateOngkosKirimInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateTotalPembayaranInSalesAppsDetail(OrderData);

    //checking order approval status in OMS before approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.salesValidateStatusNeedApprovalForLevel1inOMS(approval_data);
    await homePage.clickKeluarMenu();

    //approve process level 1
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_1_email, approval_data.approver_level_1_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInDetail(approval_data);
    await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userClickKembaliButtonInSalesAppsDetail();
    await salesAppsPesananPage.userApprovesOrderInLevel1(approval_data);
    await salesAppsPesananPage.userClickLevel2Tab();
    await salesAppsPesananPage.userValidateActionButtonNotVisible();
    
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    //checking order approval status in OMS after level 1 approved
    await myOrderPage.salesValidateStatusNeedApprovalForLevel2inOMS(approval_data);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
    await homePage.clickKeluarMenu();

    //approve process level 2
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_2_email, approval_data.approver_level_2_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
    await salesAppsPesananPage.userClickLevel2Tab();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel2StatusInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel2StatusInDetail(approval_data);
    await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userClickKembaliButtonInSalesAppsDetail();
    await salesAppsPesananPage.userApprovesOrderInLevel2(approval_data);
    await salesAppsPesananPage.userClickLevel3Tab();
    await salesAppsPesananPage.userValidateActionButtonNotVisible();
    await salesAppsPesananPage.userClickDisetujuiTab();
    await salesAppsPesananPage.userValidateStatusInListAfterAllLevelsApproved(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateStatusInDetailAfterAllLevelsApproved(approval_data);
    await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);

    //checking order approval status in OMS after all level approved
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateOrderDataInOrderList(OrderData, CustomerData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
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
        nominal_discount2:''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : '', 
        voucherCodeProduct : 'VOUCHERPRODUKAUTOMATION2',
        voucherAmount : 0,
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '' , 
        courier : '', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        dropshipper_location: 'HDN TEST',
        voucherCodeProductAmountNominal1: 1000,
        voucherCodeProductAmountNominal2: 0,
        voucherCodeProductAmountPercentage1: 0,
        voucherCodeProductAmountPercentage2: 0,
        voucherProductAmountAfterPercentage1 : 0,
        voucherProductAmountAfterPercentage2 : 0,
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0
    }
    const account = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'5000', product2:'100000'}
    const sales = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123', name: 'Zura Testing'}
    const dropshipper = {email:'sdetproductionb@gmail.com', password:'Testingprod123!', name: 'SDET Production B'}
    const sales_apps_url = {url: 'https://sales.melaka.app/orders'}

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogPromotionBuyerPage.salesValidateConfirmationPopUpCustomDiscount()
    
    //await myOrderPage.syncdata(ProductData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogOrderConfirmationPage.salesTurnOnDropshipperInInformasiPesanan(OrderData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDenganPengirimanShippingOption(OrderData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.salesValidateOngkosKirim(OrderData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()
    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateaddressSendinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherDetailProductOnPopUp(OrderData, ProductData, priceUpdate)    
    await melakaCatalogOrderConfirmationPage.salesValidateVoucherOnFirstProductInCheckout(OrderData, ProductData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.salesValidateVoucherOnSecondProductInCheckout(OrderData, ProductData)
    await melakaCatalogOrderConfirmationPage.buyerClosePopupVoucherDetail()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  

    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    
    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BInSuccessPage(PaymentMetode)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)

    //Checking the order in sales apps supplier account
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.salesValidateDropshipperLabelsOnSupplierAccountSalesApp(OrderData); 

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    
    await myOrderPage.selsSearchOrder(OrderData);
    //await myOrderPage.syncdata(ProductData, priceUpdate)
    await myOrderPage.salesValidateDropshipperLabelsOnSupplierAccount(OrderData); 
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateOngkosKirim(OrderData)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData) 
    await myOrderPage.selsCloseDetailPopupOrder()
    //Checking the order in dropshipper account
    await homePage.clickKeluarMenu()

    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(dropshipper.email, dropshipper.password, catalog_url.url);
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url);
    await myOrderPage.salesGetDropshipOrderID(OrderData);
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.salesValidateDropshipperLabelsOnDropshipperAccount(); 
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)

    //Checking dropship order in sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.salesValidateDropshipperLabelsOnDropshipperAccountSalesApp(); 
    await salesAppsPesananPage.validateOrderNoNeedApprovalInList(OrderData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.validateOrderNoNeedApprovalInDetail(OrderData);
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
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'Point Grooming',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : '', 
        voucherCodeProduct : 'VOUCHERPRODUKAUTOMATION2',
        voucherAmount : 0,
        awb :'', 
        VoucherPercentage : '',  
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : '' , 
        coureer_fee : '0' , 
        courier : '', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        dropshipper_location: 'HDN TEST',
        voucherCodeProductAmountNominal1: 1000,
        voucherCodeProductAmountNominal2: 0,
        voucherCodeProductAmountPercentage1: 0,
        voucherCodeProductAmountPercentage2: 0,
        voucherProductAmountAfterPercentage1 : 0,
        voucherProductAmountAfterPercentage2 : 0,
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0
    }
    const account = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123'}
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'5000', product2:'10000'}
    const sales = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123', name: 'Zura Testing'}
    const dropshipper = {email:'sdetproductionb@gmail.com', password:'Testingprod123!', name: 'SDET Production B'}
    const sales_apps_url = {url: 'https://sales.melaka.app/orders'}

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogPromotionBuyerPage.salesValidateConfirmationPopUpCustomDiscount()
    
    //await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)

    await melakaCatalogOrderConfirmationPage.salesTurnOnDropshipperInInformasiPesanan(OrderData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDiterimaDitempatShippingOption(OrderData)
 

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    //shipping page
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.salesValidateOngkosKirim(OrderData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()
    //choice payment page
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogBuyerDeliveryInfoPage.buyerVlidateEmailinCheckoutPage(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucherProduct(OrderData)
    await melakaCatalogOrderConfirmationPage.buyerValidateVoucherDetailProductOnPopUp(OrderData, ProductData, priceUpdate)    
    await melakaCatalogOrderConfirmationPage.salesValidateVoucherOnFirstProductInCheckout(OrderData, ProductData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.salesValidateVoucherOnSecondProductInCheckout(OrderData, ProductData)
    await melakaCatalogOrderConfirmationPage.buyerClosePopupVoucherDetail()
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(OrderData)  
    await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  
    
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BInSuccessPage(PaymentMetode)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    //await myOrderPage.syncdata(ProductData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    
    //await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    //await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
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
    await myOrderPage.syncdata(ProductData, priceUpdate, OrderData)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url);
    await myOrderPage.salesGetDropshipOrderID(OrderData);
    await myOrderPage.selsSearchOrder(OrderData);
    //await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    //await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidateTotalPayment(OrderData)
    await myOrderPage.SelsValidateTotalPendapatanInDetailOMS(OrderData)

    //Checking dropship order in sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.validateOrderNoNeedApprovalInList(OrderData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.validateOrderNoNeedApprovalInDetail(OrderData);
});

//CASE 10 PRODUCTION
test('Buyer buy product in catalog and sels person change product price and apply voucher transaction - rejection in level 1 in production (tags: @e2e-catalog-checkout-online-support-brand-dekstop-production-paralel @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly @catalog10prod)', async({page})=>{
    const catalog_url = {url: 'https://c.market.melaka.app/293-catalog-offline-automation', name:'Catalog offline automation', serviceFee:''}
    const OMS_url = {url:'https://dashboard.melaka.app/order'}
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
        product_name1:'Kopi Enak',
        varian_product_name1 : 'Kopi Enak',
        product_sku1:'', 
        quantity1:'1',
        product_name2:'Armor Berlian',
        varian_product_name2 : 'Armor Berlian',
        product_sku2:'',
        quantity2:'1',
        product_name_include_varian1: '',
        base_price_before_discount1: '',
        base_price_before_discount2: '',
        original_price_product_1: '',
        original_price_product_2: ''
    }
    const CustomerData = {city:'Lampung Barat, Lampung', profinsi:'Lampung Barat, Lampung',kecamatan : 'Balik Bukit', addres:'jalan wibawamukti residence', name: 'Jajang Nurjaman', no_tlp: '899798765787', email: 'kuntoro@mail.com', sels_name:'Zura Testing',informasi_pesanan:'testing salesapps rejection'}
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}
    const OrderData = {
        voucherCode : 'VOUCHERTRANSAKSIPROD', 
        voucherAmount : 3000,
        voucherCodeProductAmountNominal1: 0,
        voucherCodeProductAmountNominal2: 0,
        voucherCodeProductAmountPercentage1: 0,
        voucherCodeProductAmountPercentage2: 0,
        voucherProductAmountAfterPercentage1: 0,
        voucherProductAmountAfterPercentage2: 0,
        subtotal_after_discount : '',
        awb : '',
        VoucherPercentage : '',
        VoucherCalculation : '',
        Total_Pendapatan : '', 
        paymenIncludeCoureerFee : '', 
        serviceFee : 'Gratis!' , 
        coureer_fee : '' , 
        courier : '', 
        Order_id :'', 
        shiping_cost : '', 
        total_price : '', 
        va_number : '', 
        promo_product2 : '', 
        service_fee : '',
        total_product : '',
        subtotal_harga_produk : '',
        promotionAutoApply: 0,
        total_product: '',
        price_gap_custom_price_product1: '',
        price_gap_custom_price_product2: '',
        harga_sebelum_diubah1 : 0,
        harga_sebelum_diubah2 : 0,
        order_discount_nominal_value : 0, //Rp
        order_discount_percentage_value : 2, //%
        order_discount_amount_after_calculation_percentage : 0, //discount amount percentage
        custom_product_discount_nominal1 : 0,
        custom_product_discount_nominal2 : 0
    }
    const price_perproduct = {product1 : '', product2 : ''}
    const princeConfirmationPopup = {product1 : '', product2 : ''}
    const priceUpdate= {product1:'5000', product2:'50000'}
    const sales = {email:'syarifahzhuhra26@gmail.com', password:'zuratesting123', name: 'Zura Testing'}
    const sales_apps_url = {url: 'https://sales.melaka.app/orders'}
    const approval_data = {
        approver_name_1: 'Zura Approver 1',
        approver_name_2: 'Zura Approver 2',
        approver_name_3: 'Zura Approver 3',
        rejected_in_level : '1',
        reject_reason : 'ini alasan reject otomatis dari automation',
        approver_level_1_email: 'zurasyarifah+1@gmail.com',
        approver_level_1_password: 'masuk123',
        approver_level_2_email: 'zuraapprover+2@gmail.com',
        approver_level_2_password: 'masuk123',
        approver_level_3_email: 'zurasyarifah+3@gmail.com',
        approver_level_3_password: 'masuk123'
    }

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)

    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);

    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)

    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(OrderData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()

    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()

    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.salesApplyCustomOrderDiscountPercentage(OrderData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogPromotionBuyerPage.salesValidateConfirmationPopUpCustomDiscount()
    
    //await myOrderPage.syncdata(ProductData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)

    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDenganPengirimanShippingOption(OrderData)

    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()

    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData)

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

    await melakaCatalogOrderConfirmationPage.buyerInputValidVoucher(OrderData)
    await melakaCatalogOrderConfirmationPage.selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate)
    await melakaCatalogOrderConfirmationPage.buyerValidateSubTotalHargaProdukInPayment(ProductData, OrderData)  
    //await melakaCatalogBuyerPaymentInfoPage.buyerValideteIncludepaymentFee(OrderData)  
    
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)

    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BNeedApprovalInSuccessPage()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate)
    await melakaCatalogPromotionOrderSuccess.userCountTotalProductInOrder(OrderData);

    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    //await myOrderPage.syncdata(ProductData, priceUpdate)

    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);

    await myOrderPage.selsGoToDetailTransaction()
    await myOrderPage.selsValidatFirstproductinDetailOMS(ProductData, OrderData, priceUpdate)
    await myOrderPage.selsValidatScondproductinDetailOMS(ProductData, OrderData, priceUpdate)

    //Checking order in sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderDetailInfoInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode);
    // await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    // await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userValidateSubtotalHargaInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateOngkosKirimInSalesAppsDetail(OrderData);
    //await salesAppsPesananPage.userValidateDiskonOrderInSalesAppsDetail(OrderData);
    await salesAppsPesananPage.userValidateTotalPembayaranInSalesAppsDetail(OrderData);

    //reject process level 1
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await homePage.clickKeluarMenu();
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginAsApproverInSalesAppsLoginPage(approval_data.approver_level_1_email, approval_data.approver_level_1_password);
    await salesAppsPesananPage.userSearchOrderByOrderID(OrderData);
    await salesAppsPesananPage.userClickPendingTab();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateOrderNeedApprovalLevel1StatusInDetail(approval_data);
    // await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    // await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    await salesAppsPesananPage.userClickKembaliButtonInSalesAppsDetail();
    await salesAppsPesananPage.userRejectOrder(approval_data);
    await salesAppsPesananPage.userClickLevel2Tab();
    await salesAppsPesananPage.userValidateActionButtonNotVisible();
    await salesAppsPesananPage.userClickDitolakTab();
    await salesAppsPesananPage.userValidateStatusAfterRejectedInList(approval_data);
    await salesAppsPesananPage.userValidateOrderListInSalesApps(OrderData, approval_data, CustomerData, PaymentMetode, ProductData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.userValidateStatusAfterRejectedInDetail(approval_data);
    // await salesAppsPesananPage.userValidateFirstProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);
    // await salesAppsPesananPage.userValidateSecondProductInSalesAppsDetail(ProductData, priceUpdate, OrderData);

    //checking order in OMS after rejected
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)
    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.salesValidateRejectedStatusInOMSOrderList(approval_data);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData, priceUpdate, OrderData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData, priceUpdate, OrderData);
});