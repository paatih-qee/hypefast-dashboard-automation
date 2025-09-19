const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

let saaSDashboard, loginPage, homePage, salesAppsSetupApprovalPage, melakaCatalogPromotionBuyerPage, melakaCatalogOrderConfirmationPage, melakaCatalogBuyerDeliveryInfoPage, melakaCatalogBuyerPaymentInfoPage, salesAppsLoginPage, melakaCatalogPromotionOrderSuccess, salesAppsPesananPage, salesAppsCatalogPage, env;

//@sales-apps-setup-approval-smoketest

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    salesAppsSetupApprovalPage = saaSDashboard.getSalesAppsSetupApproval();
    salesAppsCatalogPage = saaSDashboard.getSalesAppsCatalogPage();
    melakaCatalogPromotionBuyerPage = saaSDashboard.getMelakaCatalogPromotionBuyerPage();
    melakaCatalogOrderConfirmationPage = saaSDashboard.getMelakaCatalogOrderConfirmationPage();
    melakaCatalogBuyerDeliveryInfoPage = saaSDashboard.getMelakaCatalogBuyerDeliveryInfoPage();
    melakaCatalogBuyerPaymentInfoPage = saaSDashboard.getMelakaCatalogBuyerPaymentInfoPage();
    salesAppsLoginPage = saaSDashboard.getSalesAppsLoginPage();
    melakaCatalogPromotionOrderSuccess = saaSDashboard.getMelakaCatalogPromotionOrderSuccess();
    salesAppsPesananPage = saaSDashboard.getSalesAppsPesananPage();
    env = process.env.ENV;
});

test('User validates B2B order when approval setup is toggle off and then setup the approval (without minimum) data when the toggle on ( tags: @sales-apps-setup-approval-smoketest @sales-apps-toggle-off)', async ({page})=>
{
    //approver account (should have access for Persetujuan Pesanan menu)
    const account = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123'}
    //salesperson account
    const sales = {email:'salesperson@mail.com', password:'Testingdev123!', name: 'Automation Salesperson'}
    const catalog_url = {url: 'https://c.market.staging.melaka.io/6144-automation-catalog-no-shipment', name:'Automation Catalog'}
    const sales_apps = {url: 'https://c.sales.staging.melaka.app'}
    const approval_data ={approver_name_1: 'Hypefast Admin', approver_name_2: 'Melaka Sub Jubelio', approver_name_3: 'Hypefast Admin 2'}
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

    test.slow();
    await loginPage.goToLoginPage();
    //login as approver who have access Persetujuan Pesanan menu
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    //Make sure Persetujuan Pesanan toggle is off
    await homePage.goToPengaturanMenu();
    await homePage.goToPersetujuanPesananSubmenu();
    await salesAppsSetupApprovalPage.userTurnOffPersetujuanPesanan();
    await homePage.clickKeluarMenu();

    //Create B2B order when Persetujuan Pesanan toggle is off
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.sellerSearchFScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChangeSecondProductPrice(priceUpdate)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.buyerClickOnBuatPesananBaruBtn()
    //logout as salesperson
    await melakaCatalogPromotionBuyerPage.buyerClickKeluarButton();

    //login as approver
    await salesAppsLoginPage.openSalesAppsURL(sales_apps.url);
    await salesAppsLoginPage.loginViaSalesAppsLoginPage(account);
    await salesAppsPesananPage.validateOrderNoNeedApprovalInList(OrderData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.validateOrderNoNeedApprovalInDetail(OrderData);

    //Setup approver
    await homePage.goToBerandaURL();
    await homePage.goToPengaturanMenu();
    await homePage.goToPersetujuanPesananSubmenu();
    await salesAppsSetupApprovalPage.userTurnOnPersetujuanPesanan();
    await salesAppsSetupApprovalPage.userChooseApproverNameLevel1(approval_data);
    await salesAppsSetupApprovalPage.userClickSimpanButton();
    await salesAppsSetupApprovalPage.userValidateApprovalSummaryLevel1(approval_data);
    await salesAppsSetupApprovalPage.userClickTambahLevelApproverButton();
    await salesAppsSetupApprovalPage.userChooseApproverNameLevel2(approval_data);
    await salesAppsSetupApprovalPage.userClickTambahLevelApproverButton();
    await salesAppsSetupApprovalPage.userChooseApproverNameLevel3(approval_data);
    await salesAppsSetupApprovalPage.userClickSimpanButton();
    await salesAppsSetupApprovalPage.userClickRemoveApproverLevel2();
    await salesAppsSetupApprovalPage.userClickSimpanButton();
    await salesAppsSetupApprovalPage.userTurnOffPersetujuanPesanan();
});

test('User setup approval data and apply minimum transaction in level 2 and level 3 ( tags: @sales-apps-setup-approval-smoketest @case-1-setup-approval)', async ({page})=>
{
    //approver account (should have access for persetujuan pesanan menu)
    const account = {email:'melaka-sub-jubelio@mailnesia.com', password:'admin123'}
    //sales account
    const sales = {email:'salesperson@mail.com', password:'Testingdev123!', name: 'Automation Salesperson'}
    const catalog_url = {url: 'https://c.market.staging.melaka.io/6144-automation-catalog-no-shipment', name:'Automation Catalog'}
    const approval_data ={approver_name_1: 'Hypefast Admin', approver_name_2: 'Melaka Sub Jubelio', approver_name_3: 'Hypefast Admin 2', min_transaction_level2: 100000, min_transaction_level3: 500000}
    
    test.slow();
    await loginPage.goToLoginPage();
    //login as approver
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToPersetujuanPesananSubmenu();
    await salesAppsSetupApprovalPage.userTurnOffPersetujuanPesanan();
    await salesAppsSetupApprovalPage.userTurnOnPersetujuanPesanan();
    await salesAppsSetupApprovalPage.userChooseApproverNameLevel1(approval_data);
    await salesAppsSetupApprovalPage.userValidateApprovalSummaryLevel1(approval_data);
    await salesAppsSetupApprovalPage.userClickSimpanButton();

    await salesAppsSetupApprovalPage.userClickTambahLevelApproverButton();
    await salesAppsSetupApprovalPage.userTurnOnAktifkanNilaiTransaksi();
    await salesAppsSetupApprovalPage.userChooseApproverNameLevel2(approval_data);
    await salesAppsSetupApprovalPage.userInputNilaiTransaksiLevel2(approval_data);
    await salesAppsSetupApprovalPage.userValidateApprovalSummaryLevel2(approval_data);

    await salesAppsSetupApprovalPage.userClickTambahLevelApproverButton();
    await salesAppsSetupApprovalPage.userChooseApproverNameLevel3(approval_data);
    await salesAppsSetupApprovalPage.userInputNilaiTransaksiLevel3(approval_data);
    await salesAppsSetupApprovalPage.userValidateApprovalSummaryLevel3(approval_data);
    await salesAppsSetupApprovalPage.userClickSimpanButton();
});