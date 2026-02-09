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

test.use({
    permissions: ['clipboard-read', 'clipboard-write']
});

test('User validates B2B order when approval setup is toggle off and then setup the approval (without minimum) data when the toggle on ( tags: @sales-apps-setup-approval-smoketest @sales-apps-toggle-off  @flacky-test-only)', async ({page})=>
{
    //approver account (should have access for Persetujuan Pesanan menu)
    const account = {email:'akbar.jati+5@hypefast.id', password:'Masuk123!'}
    //salesperson account
    const sales = {email:'salessatu@gmail.com', password:'masuk123', name: 'sales satu'}
    const catalog_url = {url: 'https://c.market.staging.melaka.io/8141-b2b-automation-sales-apps-2', name:'B2B Automation Sales Apps 2'}
    const sales_apps_url = {url: 'https://sales.staging.melaka.io/orders'}
    const approval_data ={approver_name_1: 'approver one automation', approver_name_2: 'approver two automation', approver_name_3: 'approver three automation'}
    const OrderData = {
        voucherCode : '', 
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
        voucherCodeProductAmountNominal1: 0,
        voucherCodeProductAmountNominal2: 0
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
        product_name1:'Armor Berlian',
        varian_product_name1 : 'Armor Berlian',
        product_sku1:'', quantity1:'1',
        product_name2:'Air Jordan 1 Low',
        varian_product_name2 : 'Air Jordan 1 Low',
        product_sku2:'',
        quantity2:'1'
    }
    const priceUpdate= {product1:'5000', product2:''}
    const price_perproduct = {product1 : '', product2 : ''}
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
        informasi_pesanan:'buat testing sales apps toggle off'
    }
    const PaymentMetode = {type:'Tunai', payment_partner : 'BCA'}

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
    await melakaCatalogPromotionBuyerPage.selsChangeFirstProductPrice(priceUpdate, OrderData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    await melakaCatalogPromotionBuyerPage.BuyervalidateDataInKonfirmasiCheckout(OrderData, ProductData)
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogPromotionBuyerPage.salesValidateConfirmationPopUpCustomDiscount()

    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.salesChoosesDenganPengirimanShippingOption(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()
    await melakaCatalogBuyerPaymentInfoPage.sellerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogOrderConfirmationPage.BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData)
    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()
    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderDataInSucessPage(OrderData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.salesValidateOrderStatusB2BInSuccessPage(PaymentMetode)
    await melakaCatalogPromotionOrderSuccess.buyerClickOnBuatPesananBaruBtn()
    //logout as salesperson
    await melakaCatalogPromotionBuyerPage.buyerClickKeluarButton();

    //login as approver
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await salesAppsLoginPage.loginViaSalesAppsLoginPage(account);
    await salesAppsPesananPage.validateOrderNoNeedApprovalInList(OrderData);
    await salesAppsPesananPage.userClickLihatDetailButton();
    await salesAppsPesananPage.validateOrderNoNeedApprovalInDetail(OrderData);

    //Setup approver
    await homePage.goToDefaultPage();
    await homePage.goToPengaturanMenu();
    await homePage.goToPersetujuanPesananSubmenu();
    await salesAppsSetupApprovalPage.userTurnOnPersetujuanPesanan();
    await salesAppsSetupApprovalPage.userChooseApproverNameLevel1(approval_data);
    await salesAppsSetupApprovalPage.userClickSimpanButton();
    await salesAppsSetupApprovalPage.userValidateApprovalSummaryLevel1(approval_data);
    await salesAppsSetupApprovalPage.userClickTambahLevelApproverButton();
    await salesAppsSetupApprovalPage.userChooseApproverNameLevel2(approval_data);
    await salesAppsSetupApprovalPage.userValidateApprovalSummaryLevel2(approval_data);
    await salesAppsSetupApprovalPage.userClickTambahLevelApproverButton();
    await salesAppsSetupApprovalPage.userChooseApproverNameLevel3(approval_data);
    await salesAppsSetupApprovalPage.userValidateApprovalSummaryLevel3(approval_data);
    await salesAppsSetupApprovalPage.userRemovesApproverLevel2(approval_data);
    await salesAppsSetupApprovalPage.userClickSimpanButton();
    await salesAppsSetupApprovalPage.userTurnOffPersetujuanPesanan();
});

test('User setup approval data for branch and HQ and apply minimum transaction in level 2 and level 3 ( tags: @sales-apps-setup-approval-smoketest @case-2-setup-approval @flacky-test-only)', async ({page})=>
{
    //approver account (should have access for persetujuan pesanan menu)
    const account = {email:'akbar.jati+5@hypefast.id', password:'Masuk123!'}
    //sales account
    const sales = {email:'salessatu@gmail.com', password:'masuk123', name: 'sales satu'}
    const catalog_url = {url: 'https://c.market.staging.melaka.io/8029-b2b-automation-sales-apps', name:'B2B Automation Sales Apps'}
    const sales_apps_url = {url: 'https://sales.staging.melaka.io/orders'}
    const approval_data ={approver_name_1: 'approver one automation', approver_name_2: '(Pusat) HQ HDN Subacc 1', approver_name_3: '(Pusat) (Salesperson) HQ HDN Sales 2', nilai_transaksi_level2: '100000', nilai_transaksi_level3: '200000'}
    
    test.slow();
    await loginPage.goToLoginPage();
    //login as approver
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToPengaturanMenu();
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

test('User setup salesperson as approval and check when salesperson chosen as last approver ( tags: @sales-apps-setup-approval-smoketest @case-3-setup-salesperson-approval @flacky-test-only)', async ({page})=>
{
    //approver account (should have access for persetujuan pesanan menu)
    const account = {email:'akbar.jati+5@hypefast.id', password:'Masuk123!'}
    //sales account
    const approval_data ={approver_name_1: '(Salesperson) sales satu', approver_name_2: 'approver two automation', approver_name_3: 'approver three automation'}
    
    test.slow();
    await loginPage.goToLoginPage();
    //login as approver
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToPengaturanMenu();
    await homePage.goToPersetujuanPesananSubmenu();
    await salesAppsSetupApprovalPage.userTurnOffPersetujuanPesanan();
    await salesAppsSetupApprovalPage.userTurnOnPersetujuanPesanan();

    await salesAppsSetupApprovalPage.userClickTambahLevelApproverButton();
    await salesAppsSetupApprovalPage.userClickTambahLevelApproverButton();
    await salesAppsSetupApprovalPage.userChooseApproverNameLevel1(approval_data);
    await salesAppsSetupApprovalPage.userChooseApproverNameLevel2(approval_data);
    await salesAppsSetupApprovalPage.userChooseApproverNameLevel3(approval_data);

    await salesAppsSetupApprovalPage.userRemovesApproverLevel2(approval_data);
    await salesAppsSetupApprovalPage.userRemovesApproverLevel2(approval_data);
    await salesAppsSetupApprovalPage.userValidateErrorMessageSalespersonLastApprover();

    await salesAppsSetupApprovalPage.userClickTambahLevelApproverButton();
    await salesAppsSetupApprovalPage.userClickTambahLevelApproverButton();
    await salesAppsSetupApprovalPage.userValidateNoSalespersonInLastApprover();
});
