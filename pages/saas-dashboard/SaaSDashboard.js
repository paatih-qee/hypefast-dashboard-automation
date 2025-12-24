const { LandingPage } = require('./LandingPage');
const { RegisterPage } = require('./RegisterPage');
const { LoginPage } = require('./LoginPage');
const { EditProfilePage } = require('./EditProfilePage');
const { EditProfileChangeEmailPage } = require('./EditProfile_ChangeEmailPage');
const { EditProfileChangePasswordPage } = require('./EditProfile_ChangePasswordPage');
const { HomePage } = require('./HomePage');
const { ForgotPasswordPage } = require('./ForgotPasswordPage');
const { ResetPasswordPage } = require('./ResetPasswordPage');
const { PromotionPage } = require('./PromotionPage');
const { VoucherBasicInfoPage } = require('./Promotion_Create_VoucherBasicInfoPage');
const { VoucherAddProductPage } = require('./Promotion_Create_VoucherAddProductPage');
const { VoucherPreviewPage } = require('./Promotion_Create_VoucherPreviewPage');
const { DiscountBasicInfoPage } = require('./Promotion_Create_DiscountBasicInfoPage');
const { DiscountAddProductPage } = require('./Promotion_Create_DiscountAddProductPage');
const { DiscountPreviewPage } = require('./Promotion_Create_DiscountPreviewPage');
const { DetailPromotion_LaporanPage } = require('./DetailPromotion_LaporanPage');
const { DetailPromotion_ProductUnderPromotionPage } = require('./DetailPromotion_ProductUnderPromotionPage');
const { MarketplaceConnectionPage } = require('./Marketplace_ConnectionPage');
const { MainDashboardPage } = require('./MainDashboardPage');
const { CustomerAnalysis_DemographyPage } = require('./CustomerAnalysis_DemographyPage');
const { CustomerAnalysisPage } = require('./CustomerAnalysisPage');
const { CustomerAnalysis_ImportPage } = require('./CustomerAnalysis_ImportPage');
const { CustomerAnalysis_SegmentationPage } = require('./CustomerAnalysis_SegmentationPage');
const { ProductListPage } = require('./ProductListPage');
const { EventsListPage } = require('./Events_ListPage');
const { EventsDetailsPage } = require('./Events_DetailsPage');
const { MyOrderPage } = require('./MyOrderPage');
const { ManagementInventoryProductListPage } = require('./ManagementInventory_ProductListPage');
const { ManagementInventoryStockInPage } = require('./ManagementInventory_StockInPage');
const { ManagementInventoryStockMappingPage } = require('./ManagementInventory_StockMappingPage');
const { ManagementInventoryChannelAndStockAllocationPage } = require('./ManagementInventory_ChannelAndAllocationPage');
const { SellingIdeaPage } = require('./SellingIdeaPage');
const { LoginPopupPage } = require('./LoginPopupPage');
const { ManagementInventoryStockOutPage } = require('./ManagementInventory_StockOutPage');
const { ManagementInventoryStockMovementPage } = require('./ManagementInventory_StockMovementPage');
const { AccountingJournalPage } = require('./AccountingJournalPage');
const { ManagementInventoryAddMelakaProductPage } = require('./ManagementInventory_AddMelakaProductPage');
const { ManagementInventorySkuMappingPage } = require('./ManagementInventory_SkuMappingPage');
const { ManagementInventoryStockMovementDetailsPage } = require('./ManagementInventory_StockMovementDetailsPage');
const { RegisterMelakaMarketPage } = require('./RegisterMelakaMarketPage');
const { MelakaMarketPage } = require('./MelakaMarketPage');
const { PriceMonitoringPage } = require('./PriceMonitoringPage');
const { PriceMonitoring_AddKeywordPage } = require('./PriceMonitoring_AddKeywordPage');
const { PriceMonitoring_KeywordDetailsPage } = require('./PriceMonitoring_KeywordDetailsPage');
const { PromotionWhatsappPage } = require('./PromotionWhatsappPage');
const { PromotionWhatsapp_PromotionPage } = require('./PromotionWhatsapp_PromotionPage');
const { PromotionWhatsapp_RecipientProductPage } = require('./PromotionWhatsapp_RecipientProductPage');
const { PromotionWhatsapp_BroadcastSettingPage } = require('./PromotionWhatsapp_BroadcastSettingPage');
const { MelakaCatalogPromotionPage } = require('./MelakaCatalogPromotionPage');
const { MelakaCatalogPromotionCreatePage } = require('./MelakaCatalogPromotionCreatePage');
const { MelakaCatalogPromotionBuyerPage } = require('./MelakaCatalogPromotionBuyerPage');
const { MelakaCatalogPromotionBuyerCheckoutPage } = require('./MelakaCatalogPromotionBuyerCheckoutPage');
const { MelakaCatalogPromotionBuyerPaymentPage } = require('./MelakaCatalogPromotionBuyerPaymentPage');
const { MelakaCatalogGeneralSettingPage } = require('./MelakaCatalogGeneralSettingPage');
const { MelakaCatalogBuyerDeliveryInfoPage } = require('./MelakaCatalogBuyerDeliveryInfoPage');
const { MelakaCatalogBuyerShippingInfoPage } = require('./MelakaCatalogBuyerShippingInfoPage');
const { MelakaCatalogBuyerPaymentInfoPage } = require('./MelakaCatalogBuyerPaymentInfoPage');
const { MelakaCatalogBuyerOrderTrackingPage } = require('./MelakaCatalogBuyerOrderTrackingPage');
const { ReportListPage } = require('./ReportListPage');
const { ReportDownloadHistoryPage } = require('./ReportDownloadHistoryPage');
const { MyBalancePage } = require('./MyBalancePage');
const { InventoryStockPage } = require('./Inventory_StockPage');
const { InventoryStockMappingPage } = require('./Inventory_StockMappingPage');
const { PointOfSalesProductListPage } = require('./PointOfSalesProductListpage');
const { InventoryProductPage } = require('./Inventory_ProductPage');
const { InventoryProductAddProductPage } = require('./Inventory_Product_AddProductPage');
const { MainDashboardRevampPage } = require('./UserActivation_MainDashboardPage');
const { SalespersonPage } = require('./SalespersonPage');
const { TermsofPaymentPage } = require('./TermsofPaymentPage');
const { PredefinedPromotionListPage } = require('./PredefinedPromotionListPage');
const { PredefinedPromotionCreatePage } = require('./PredefinedPromotionCreatePage');
const { EditProfileBuatAkunTambahanPage } = require('./EditProfile_BuatAkunTambahanPage');
const { ShopMonitoringListPage } = require('./ShopMonitoringListPage');
const { ShopMonitoringDetailPage } = require('./ShopMonitoringDetailPage');
const { SubAccountSetupPasswordPage } = require('./SubAccount_SetupPasswordPage');
const { EditAkunTambahanPage } = require('./EditProfile_EditAkunTambahanPage');
const { ActivityLogPage } = require('./EditProfile_ActivityLogPage');
const { NoAccessInfoPage } = require('./NoAccessInfoPage');
const { MelakaLoyaltyPointDetailPage } = require('./MelakaLoyaltyPointDetailPage');
const { MelakaLoyaltyPointCreatePage } = require('./MelakaLoyaltyPointCreatePage');
// partner
const { MailtrapPage } = require('../../helper/MailtrapPage');
const { XenditPage } = require('../../helper/XenditPage');
const { MelakaCrmPage } = require('./Melaka_CrmPage');
const { AccountActivationPage } = require('./AccountActivationPage');
const { BusinessInformationPage } = require('./BusinessInformationPage');

const { PointOfSalesDraftOrderListpage } = require('./PointOfSalesDraftOrderListpage');

const {VirtualBundlingPage} = require('./VirtualBundlingPage');
const {VirtualBundling_CreatePage} = require('./VirtualBundling_CreatePage');
const {VirtualBundling_EditPage} = require('./VirtualBundling_EditPage');

const {ProductCollectionPage} = require('./ProductCollectionPage');
const {ProductCollection_CreatePage} = require('./ProductCollection_CreatePage');
const {ProductCollection_EditPage} = require('./ProductCollection_EditPage');

const {VoucherPage} = require('./VoucherPage');
const {Voucher_CreatePage} = require('./Voucher_CreatePage');
const {Voucher_DetailPage} = require('./Voucher_DetailPage');

const {PromosiMelaka_Page} = require('./PromosiMelaka_Page');
const {PromosiMelaka_CreatePage} = require('./PromosiMelaka_CreatePage');

const {MelakaCatalogOrderConfirmationPage} = require('./MelakaCatalogOrderConfirmationPage');
const {MelakaCatalogPromotionOrderSuccess} = require('./MelakaCatalogPromotionOrderSuccess');

const {Loyalty_Register} = require('./Loyalty_Register');
const {Loyalty_Login} = require('./Loyalty_Login');
const {Loyalty_MainPage} = require('./Loyalty_MainPage');
const {salesAppsSetupApprovalPage} = require('./SalesAppsSetupApprovalPage');
const {salesAppsCatalogPage} = require('./SalesAppsCatalogPage');
const {salesAppsLoginPage} = require('./SalesAppsLoginPage');
const {salesAppsPesananPage} = require('./SalesAppsPesananPage');
const {FlexoIntegration} = require('../../utils/api/flexo/flexo-integration');

class SaaSDashboard {
  constructor(page) {
    this.page = page;
    this.loyalty_Register = new Loyalty_Register(this.page)
    this.loyalty_Login = new Loyalty_Login(this.page);
    this.loyalty_MainPage = new Loyalty_MainPage(this.page);
    this.melakaCatalogPromotionOrderSuccess = new MelakaCatalogPromotionOrderSuccess(this.page);
    this.melakaCatalogOrderConfirmationPage = new MelakaCatalogOrderConfirmationPage(this.page);
    this.promosiMelaka_CreatePage = new PromosiMelaka_CreatePage(this.page);
    this.promosiMelaka_Page = new PromosiMelaka_Page(this.page);
    this.voucher_DetailPage = new Voucher_DetailPage(this.page);
    this.voucher_CreatePage = new Voucher_CreatePage(this.page);
    this.voucherPage = new VoucherPage(this.page);
    this.productCollection_EditPage = new ProductCollection_EditPage(this.page);
    this.productCollection_CreatePage = new ProductCollection_CreatePage(this.page);
    this.productCollectionPage = new ProductCollectionPage(this.page);
    this.virtualBundling_EditPage = new VirtualBundling_EditPage(this.page);
    this.virtualBundling_CreatePage = new VirtualBundling_CreatePage(this.page);
    this.virtualBundlingPage = new VirtualBundlingPage(this.page);
    this.pointOfSalesDraftOrderListpage = new PointOfSalesDraftOrderListpage(this.page);
    this.landingPage = new LandingPage(this.page);
    this.registerPage = new RegisterPage(this.page);
    this.loginPage = new LoginPage(this.page);
    this.editProfilePage = new EditProfilePage(this.page);
    this.editProfile_changeEmailPage = new EditProfileChangeEmailPage(this.page);
    this.editProfile_changePasswordPage = new EditProfileChangePasswordPage(this.page);
    this.homePage = new HomePage(this.page);
    this.forgotPasswordPage = new ForgotPasswordPage(this.page);
    this.resetPasswordPage = new ResetPasswordPage(this.page);
    this.mailtrapPage = new MailtrapPage(this.page);
    this.promotionPage = new PromotionPage(this.page);
    this.voucherBasicInfoPage = new VoucherBasicInfoPage(this.page);
    this.voucherAddProductPage = new VoucherAddProductPage(this.page);
    this.voucherPreviewPage = new VoucherPreviewPage(this.page);
    this.discountBasicInfo = new DiscountBasicInfoPage(this.page);
    this.discountAddProduct = new DiscountAddProductPage(this.page);
    this.discountPreview = new DiscountPreviewPage(this.page);
    this.detailPromotionLaporan = new DetailPromotion_LaporanPage(this.page);
    this.detailPromotionProduct = new DetailPromotion_ProductUnderPromotionPage(this.page);
    this.marketplaceConnection = new MarketplaceConnectionPage(this.page);
    this.mainDashboard = new MainDashboardPage(this.page);
    this.customerAnalysisDemography = new CustomerAnalysis_DemographyPage(this.page);
    this.customerAnalysisSegmentation = new CustomerAnalysis_SegmentationPage(this.page);
    this.customerAnalysisImport = new CustomerAnalysis_ImportPage(this.page);
    this.customerAnalysis = new CustomerAnalysisPage(this.page);
    this.productList = new ProductListPage(this.page);
    this.eventList = new EventsListPage(this.page);
    this.detailEvents = new EventsDetailsPage(this.page);
    this.myOrder = new MyOrderPage(this.page);
    this.managementInventoryProductListPage = new ManagementInventoryProductListPage(this.page);
    this.managementInventoryStockInPage = new ManagementInventoryStockInPage(this.page);
    this.managementInventoryStockMappingPage = new ManagementInventoryStockMappingPage(this.page);
    this.managementInventoryChannelAndStockAllocationPage = new ManagementInventoryChannelAndStockAllocationPage(this.page);
    this.sellingIdeaPage = new SellingIdeaPage(this.page);
    this.loginPopupPage = new LoginPopupPage(this.page);
    this.managementInventoryStockOutPage = new ManagementInventoryStockOutPage(this.page);
    this.managementInventoryStockMovementPage = new ManagementInventoryStockMovementPage(this.page);
    this.accountingJournalPage = new AccountingJournalPage(this.page);
    this.ManagementInventoryAddMelakaProductPage = new ManagementInventoryAddMelakaProductPage(this.page);
    this.ManagementInventorySkuMappingPage = new ManagementInventorySkuMappingPage(this.page);
    this.managementInventoryStockMovementDetailsPage = new ManagementInventoryStockMovementDetailsPage(this.page);
    this.registerMelakaMarketPage = new RegisterMelakaMarketPage(this.page);
    this.melakaMarketPage = new MelakaMarketPage(this.page);
    this.priceMonitoringPage = new PriceMonitoringPage(this.page);
    this.priceMonitoring_AddKeywordPage = new PriceMonitoring_AddKeywordPage(this.page);
    this.priceMonitoring_KeywordDetailsPage = new PriceMonitoring_KeywordDetailsPage(this.page);
    this.shopMonitoringListPage = new ShopMonitoringListPage(this.page);
    this.shopMonitoringDetailPage = new ShopMonitoringDetailPage(this.page);
    this.promotionWhatsappPage = new PromotionWhatsappPage(this.page);
    this.promotionWhatsappPromotionPage = new PromotionWhatsapp_PromotionPage(this.page);
    this.promotionWhatsappRecipientProductPage = new PromotionWhatsapp_RecipientProductPage(this.page);
    this.promotionWhatsappBroadcastSettingPage = new PromotionWhatsapp_BroadcastSettingPage(this.page);
    this.melakaCatalogPromotionPage = new MelakaCatalogPromotionPage(this.page);
    this.melakaCatalogPromotionCreatePage = new MelakaCatalogPromotionCreatePage(this.page);
    this.melakaCatalogPromotionBuyerPage = new MelakaCatalogPromotionBuyerPage(this.page);
    this.melakaCatalogPromotionBuyerCheckoutPage = new MelakaCatalogPromotionBuyerCheckoutPage(this.page);
    this.melakaCatalogPromotionBuyerPaymentPage = new MelakaCatalogPromotionBuyerPaymentPage(this.page);
    this.melakaCatalogGeneralSettingPage = new MelakaCatalogGeneralSettingPage(this.page);
    this.melakaCatalogBuyerDeliveryInfoPage = new MelakaCatalogBuyerDeliveryInfoPage(this.page);
    this.melakaCatalogBuyerShippingInfoPage = new MelakaCatalogBuyerShippingInfoPage(this.page);
    this.melakaCatalogBuyerPaymentInfoPage = new MelakaCatalogBuyerPaymentInfoPage(this.page);
    this.melakaCatalogBuyerOrderTrackingPage = new MelakaCatalogBuyerOrderTrackingPage(this.page);
    this.reportListPage = new ReportListPage(this.page);
    this.reportDownloadHistoryPage = new ReportDownloadHistoryPage(this.page);
    this.myBalancePage = new MyBalancePage(this.page);
    this.inventoryStockPage = new InventoryStockPage(this.page);
    this.inventoryStockMappingPage = new InventoryStockMappingPage(this.page);
    this.pointOfSalesProductListpage = new PointOfSalesProductListPage(this.page);
    this.invetoryProductPage = new InventoryProductPage(this.page);
    this.inventoryProductAddProductPage = new InventoryProductAddProductPage(this.page);
    this.mainDashboardRevampPage = new MainDashboardRevampPage(this.page);
    this.xenditPage = new XenditPage(this.page);
    this.salespersonPage = new SalespersonPage(this.page);
    this.topPage = new TermsofPaymentPage(this.page);
    this.predefinedPromotionListPage = new PredefinedPromotionListPage(this.page);
    this.predefinedPromotionCreatePage = new PredefinedPromotionCreatePage(this.page);
    this.buatAkunTambahanPage = new EditProfileBuatAkunTambahanPage(this.page);
    this.subAccountSetupPasswordPage = new SubAccountSetupPasswordPage(this.page);
    this.editAkunTambahanPage = new EditAkunTambahanPage(this.page);
    this.activityLogPage = new ActivityLogPage(this.page);
    this.noAccessInfoPage = new NoAccessInfoPage(this.page);
    this.shopMonitoringListPage = new ShopMonitoringListPage(this.page);
    this.shopMonitoringDetailPage = new ShopMonitoringDetailPage(this.page);
    this.melakaCrmPage = new MelakaCrmPage(this.page);
    this.melakaLoyaltyPointDetailPage = new MelakaLoyaltyPointDetailPage(this.page);
    this.melakaLoyaltyPointCreatePage = new MelakaLoyaltyPointCreatePage(this.page);
    this.accountActivationPage = new AccountActivationPage(this.page);
    this.businessInformationPage = new BusinessInformationPage(this.page);
    this.salesAppsSetupApprovalPage = new salesAppsSetupApprovalPage(this.page);
    this.salesAppsCatalogPage = new salesAppsCatalogPage(this.page);
    this.salesAppsLoginPage = new salesAppsLoginPage(this.page);
    this.salesAppsPesananPage = new salesAppsPesananPage(this.page);
    this.flexoIntegration = new FlexoIntegration(this.page.request);
  }

  getLoyalty_Register(){
    return this.loyalty_Register;
  }

  getLoyalty_Login(){
    return this.loyalty_Login;
  }

  getLoyalty_MainPage(){
    return this.loyalty_MainPage;
  }

  getMelakaCatalogPromotionOrderSuccess(){
    return this.melakaCatalogPromotionOrderSuccess;
  }
  getMelakaCatalogOrderConfirmationPage(){
    return this.melakaCatalogOrderConfirmationPage;
  }
  
  getPromosiMelaka_CreatePage(){
    return this.promosiMelaka_CreatePage;
  }

  getPromosiMelaka_Page(){
    return this.promosiMelaka_Page;
  }

  getVoucher_DetailPage(){
    return this.voucher_DetailPage;
  }

  getVoucher_CreatePage(){
    return this.voucher_CreatePage;
  }
  
  getVoucherPage(){
    return this.voucherPage;
  }

  getProductCollection_EditPage(){
    return this.productCollection_EditPage;
  }

  getProductCollection_CreatePage(){
    return this.productCollection_CreatePage;
  }

  getProductCollectionPage(){
    return this.productCollectionPage;
  }

  getVirtualBundling_CreatePage(){
    return this.virtualBundling_CreatePage;
  }

  getVirtualBundling_EditPage(){
    return this.virtualBundling_EditPage;
  }

  getVirtualBundlingPage(){
    return this.virtualBundlingPage;
  }

  getPointOfSalesDraftOrderListpage(){
    return this.pointOfSalesDraftOrderListpage;
  }
  getLandingPage() {
    return this.landingPage;
  }

  getHomePage() {
    return this.homePage;
  }

  getRegisterPage() {
    return this.registerPage;
  }

  getEditProfilePage() {
    return this.editProfilePage;
  }

  getLoginPage() {
    return this.loginPage;
  }

  getChangeEmailPage() {
    return this.editProfile_changeEmailPage;
  }

  getChangePasswordPage() {
    return this.editProfile_changePasswordPage;
  }

  getForgotPasswordPage() {
    return this.forgotPasswordPage;
  }

  getResetPasswordPage() {
    return this.resetPasswordPage;
  }

  getMailtrapPage() {
    return this.mailtrapPage;
  }

  getPromotionPage() {
    return this.promotionPage;
  }

  getVoucherBasicInfoPage() {
    return this.voucherBasicInfoPage;
  }

  getVoucherAddProductPage() {
    return this.voucherAddProductPage;
  }

  getVoucherPreviewPage() {
    return this.voucherPreviewPage;
  }

  getDiscountBasicInfoPage() {
    return this.discountBasicInfo;
  }

  getDiscountAddProductPage() {
    return this.discountAddProduct;
  }

  getDiscountPreviewPage() {
    return this.discountPreview;
  }

  getDetailPromotionLaporan() {
    return this.detailPromotionLaporan;
  }

  getDetailPromotionProduct() {
    return this.detailPromotionProduct;
  }

  getMarketplaceConnectionPage() {
    return this.marketplaceConnection;
  }

  getMainDashboardPage() {
    return this.mainDashboard;
  }

  getCustomerAnalysis_DemographyPage() {
    return this.customerAnalysisDemography;
  }

  getCustomerAnalysis_SegmentationPage() {
    return this.customerAnalysisSegmentation;
  }

  getCustomerAnalysis_ImportPage() {
    return this.customerAnalysisImport;
  }

  getCustomerAnalysisPage() {
    return this.customerAnalysis;
  }

  getProductListPage() {
    return this.productList;
  }

  getEventListPage() {
    return this.eventList;
  }

  getDetailEventPage() {
    return this.detailEvents;
  }

  getMyOrderPage() {
    return this.myOrder;
  }

  getManagementInventoryProductListPage() {
    return this.managementInventoryProductListPage;
  }

  getManagementInventoryStockInPage() {
    return this.managementInventoryStockInPage;
  }

  getManagementInventoryStockMapping() {
    return this.managementInventoryStockMappingPage;
  }

  getManagementInventoryChannelAndStockAllocation() {
    return this.managementInventoryChannelAndStockAllocationPage;
  }

  getSellingIdeaPage() {
    return this.sellingIdeaPage;
  }

  getLoginPopupPage() {
    return this.loginPopupPage;
  }
  getAccountingJournalPage() {
    return this.accountingJournalPage;
  }

  getManagementInventoryStockOutPage() {
    return this.managementInventoryStockOutPage;
  }

  getManagementInventoryStockMovementPage() {
    return this.managementInventoryStockMovementPage;
  }

  getManagementInventoryAddMelakaProductPage() {
    return this.ManagementInventoryAddMelakaProductPage;
  }

  getManagementInventorySkuMappingPage() {
    return this.ManagementInventorySkuMappingPage;
  }

  getManagementInventoryStockMovementDetailsPage() {
    return this.managementInventoryStockMovementDetailsPage;
  }

  getRegisterMelakaMarketPage() {
    return this.registerMelakaMarketPage;
  }

  getMelakaMarketPage() {
    return this.melakaMarketPage;
  }

  getPriceMonitoringPage() {
    return this.priceMonitoringPage;
  }

  getPriceMonitoringAddKeywordPage() {
    return this.priceMonitoring_AddKeywordPage;
  }

  getPriceMonitoringKeywordDetailsPage() {
    return this.priceMonitoring_KeywordDetailsPage;
  }

  getShopMonitoringListPage() {
    return this.shopMonitoringListPage;
  }
  getShopMonitoringDetailPage() {
    return this.shopMonitoringDetailPage;
  }

  getPromotionWhatsappPage() {
    return this.promotionWhatsappPage;
  }

  getPromotionWhatsappRecipientProductPage() {
    return this.promotionWhatsappRecipientProductPage;
  }

  getPromotionWhatsappPromotionPage() {
    return this.promotionWhatsappPromotionPage;
  }

  getPromotionWhatsappBroadcastSettingPage() {
    return this.promotionWhatsappBroadcastSettingPage;
  }

  getMelakaCatalogPromotionPage() {
    return this.melakaCatalogPromotionPage;
  }

  getMelakaCatalogPromotionCreatePage() {
    return this.melakaCatalogPromotionCreatePage;
  }

  getMelakaCatalogPromotionBuyerPage() {
    return this.melakaCatalogPromotionBuyerPage;
  }

  getMelakaCatalogPromotionBuyerCheckoutPage() {
    return this.melakaCatalogPromotionBuyerCheckoutPage;
  }

  getMelakaCatalogPromotionBuyerPaymentPage() {
    return this.melakaCatalogPromotionBuyerPaymentPage;
  }

  getMelakaCatalogGeneralSettingPage() {
    return this.melakaCatalogGeneralSettingPage;
  }

  getMelakaCatalogBuyerDeliveryInfoPage() {
    return this.melakaCatalogBuyerDeliveryInfoPage;
  }

  getMelakaCatalogBuyerShippingInfoPage() {
    return this.melakaCatalogBuyerShippingInfoPage;
  }

  getMelakaCatalogBuyerPaymentInfoPage() {
    return this.melakaCatalogBuyerPaymentInfoPage;
  }

  getMelakaCatalogBuyerOrderTrackingPage() {
    return this.melakaCatalogBuyerOrderTrackingPage;
  }
  getReportListPage() {
    return this.reportListPage;
  }

  getReportDownloadHistoryPage() {
    return this.reportDownloadHistoryPage;
  }

  getMyBalancePage() {
    return this.myBalancePage;
  }

  getInventoryStockPage() {
    return this.inventoryStockPage;
  }

  getInventoryStockMappingPage() {
    return this.inventoryStockMappingPage;
  }

  getPointOfSalesProductListPage() {
    return this.pointOfSalesProductListpage;
  }

  getInventoryProductPage() {
    return this.invetoryProductPage;
  }

  getInventoryProductAddProductPage() {
    return this.inventoryProductAddProductPage;
  }

  getMainDashboardRevampPage() {
    return this.mainDashboardRevampPage;
  }

  getXenditPage() {
    return this.xenditPage;
  }

  getSalespersonPage() {
    return this.salespersonPage;
  }

  getTermsOfPaymentPage() {
    return this.topPage;
  }

  getPredefinedPromotionListPage() {
    return this.predefinedPromotionListPage;
  }

  getPredefinedPromotionCreatePage() {
    return this.predefinedPromotionCreatePage;
  }

  getBuatAkunTambahanPage() {
    return this.buatAkunTambahanPage;
  }

  getSubAccountSetupPasswordPage() {
    return this.subAccountSetupPasswordPage;
  }

  getEditAkunTambahanPage() {
    return this.editAkunTambahanPage;
  }
  getActivityLogPage() {
    return this.activityLogPage;
  }

  getNoAccessInfoPage() {
    return this.noAccessInfoPage;
  }

  getMelakaCrmPage() {
    return this.melakaCrmPage;
  }

  getMelakaLoyaltyPointDetailPage() {
    return this.melakaLoyaltyPointDetailPage;
  }

  getMelakaLoyaltyPointCreatePage() {
    return this.melakaLoyaltyPointCreatePage;
  }

  getAccountActivationPage() {
    return this.accountActivationPage;
  }

  getBusinessInformationPage() {
    return this.businessInformationPage;
  }

  getSalesAppsSetupApproval(){
    return this.salesAppsSetupApprovalPage;
  }

  getSalesAppsCatalogPage(){
    return this.salesAppsCatalogPage;
  }

  getSalesAppsLoginPage(){
    return this.salesAppsLoginPage;
  }

  getSalesAppsPesananPage(){
    return this.salesAppsPesananPage;
  }

  getFlexoIntegration(){
    return this.flexoIntegration;
  }
}
module.exports = { SaaSDashboard };
