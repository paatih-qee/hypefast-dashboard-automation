const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {OrderAPI} = require('../../utils/api/api-marketing-promotion/order_list');
const randomizer = require('../../helper/randomizer_user_saas')

let apiContext1, login1, apiContext2, login2, apiContext3, login3, order
let pointOfSalesDraftOrderListpage, saaSDashboard, loginPage, homePage, pointOfSalesProductListpage, registerPage, editProfilePage, mailtrapPage, myOrderPage, env

test.describe.configure({ mode: 'parallel' });

//tag : @production-e2e-pos-draft-smoke-parallel @dekstop-e2e-pos-draft-smoke-parallel


test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    registerPage = saaSDashboard.getRegisterPage();
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    pointOfSalesProductListpage = saaSDashboard.getPointOfSalesProductListPage();
    myOrderPage = saaSDashboard.getMyOrderPage();
    pointOfSalesDraftOrderListpage = saaSDashboard.getPointOfSalesDraftOrderListpage();
    env = process.env.ENV;
});

test('Validate cashier save draft order with valid order name and notes and open draft until submit ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier save draft order without order notes ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier save draft order without order name and notes ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier save draft order with INVALID order name and notes ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier save draft order with existing order name & order notes ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier save draft order with and valid value and re-save again with updated value ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier save draft order with valid order name and notes and open draft to cancel order ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier withour draft order ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier save draft order and close cashier ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('validate draft deleted after close cashier (tag :  @draftkasirclose @dekstop-e2e-pos-draft-smoke-parallel )', async ({page})=>
{
/*
    bikin transaksi pake data customer yang udah di simpan dan 
    ada pointnya unlimit dan transaksinya jadi Rp.0 pake bayar cash
    */
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'test redem point', phone_number:'087733221177', email:'test_redem_point@mail.com', address:'jalan jalan', city:'KABUPATEN ACEH BARAT', zip_code:'17222', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}
    const loyalty_point = {list_popup_loyalty_point:''}
    const total_belanja_using_all_point = {total_harga:''}
    const loyalty_point_use_total_belanja = {total_loyalty_point_use_total_belanja:''}
    const draft_Name = 'jujuk'
    const draft_Note = 'simpan dulu'
    const get_Value_Product_Popup_Draft = {get_Value_Product_Popup_Draft_value:''}
    const get_Value_Barang_Popup_Draft = {get_Value_Barang_Popup_Draft_value:''}
    const get_Value_Total_Price_Order_Popup_Draft = {get_Value_Total_Price_Order_Popup_Draft_value:''}
    const Discount = {nominal:'1000', percentage:'10'}
    const Catatan_discount = 'test diskon '
    const totalPriceafterDiscountProduct1 = {totalPriceafterDiscountProduct1_value:''}
    const Price_Detail_Order1 = {Harga_Coret1:'' , Harga_Final1:''}
    const draftdata = {Product:'1'}
    const dataDetailOrder = {ProductName:'', hargaCoret:'', hargaPerprodakSesudahDiskon:'', hargaTotalPerprodakSesudahDiskon:''}


   // Go to login page
   await loginPage.goToPosLoginPage();
   // Login to POS
   await loginPage.loginWithValidEmailToPos(account.email, account.password);
   // Open cashier menu
   await pointOfSalesProductListpage.openCashier(open_cashier_balance);
   // validate menu kasir disable when open kasir
   await pointOfSalesProductListpage.validateMenuDraftDisable();
    // Open cashier menu
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductListOnDesktop(product_variant_1);
    // kasih diskon prodak
    await pointOfSalesProductListpage.addDiscountNominalProduct1(Discount, Catatan_discount, totalPriceafterDiscountProduct1, Price_Detail_Order1);
    
    await pointOfSalesProductListpage.getDataDetailOrderUsingDiscountProduct1(dataDetailOrder);


    await pointOfSalesProductListpage.clickSimpanDraftButton();
    //isi data draft popup 
    await pointOfSalesProductListpage.inputDraftPopup(draft_Name, draft_Note, get_Value_Product_Popup_Draft, get_Value_Barang_Popup_Draft, get_Value_Total_Price_Order_Popup_Draft)
    //go to menu draft
    await pointOfSalesProductListpage.goToDraftListkKasirMenu();
    // detail draft
    // search list yang udah di buat
    await pointOfSalesDraftOrderListpage.searchDraftOrder(draft_Name);
    // validasi data order
    await pointOfSalesDraftOrderListpage.validateDraftOrderData(draft_Name, draft_Note, get_Value_Product_Popup_Draft, get_Value_Barang_Popup_Draft, get_Value_Total_Price_Order_Popup_Draft)
    
    await pointOfSalesDraftOrderListpage.continueDraftOrder();

    await pointOfSalesProductListpage.validateDataDraftDetailOrder(dataDetailOrder, product_variant_1);
    
    // balik ke menu kasir dan close kasir
    await pointOfSalesProductListpage.goToMenuKasir();
    // close kasir
    await pointOfSalesProductListpage.goToMenuKasir();
    await pointOfSalesProductListpage.tutupKasir();
    // open kasir lagi biar bisa tau menu draft kedisable atau engga.
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    //validasi kalo menu draft kedisable karena session keapus
    await pointOfSalesProductListpage.validateMenuDraftDisable();

});

test('User save pos transaction as a draft and create transaction with add one more product and using point ( tags: @posdraft2 @dekstop-e2e-pos-draft-smoke-parallel )', async ({page})=>
{
    // have anomali di transaksi : 496244E8-FC75-4BE8-9047-276D033D56F1
    /*
    bikin transaksi pake data customer yang udah di simpan dan 
    ada pointnya unlimit dan transaksinya jadi Rp.0 pake bayar cash
    */
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'test redem point', phone_number:'087733221177', email:'test_redem_point@mail.com', address:'jalan jalan', city:'KABUPATEN ACEH BARAT', zip_code:'17222', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const loyalty_point = {list_popup_loyalty_point:''}
    const total_belanja_using_all_point = {total_harga:''}
    const loyalty_point_use_total_belanja = {total_loyalty_point_use_total_belanja:''}
    const draft_Name = 'jujuk'
    const draft_Note = 'simpan dulu'
    const get_Value_Product_Popup_Draft = {get_Value_Product_Popup_Draft_value:''}
    const get_Value_Barang_Popup_Draft = {get_Value_Barang_Popup_Draft_value:''}
    const get_Value_Total_Price_Order_Popup_Draft = {get_Value_Total_Price_Order_Popup_Draft_value:''}
    const Discount = {nominal:'1000', percentage:'10'}
    const Catatan_discount = 'test diskon '
    const totalPriceafterDiscountProduct1 = {totalPriceafterDiscountProduct1_value:''}
    const dataDetailOrder = {ProductName:'', hargaCoret:'', hargaPerprodakSesudahDiskon:'', hargaTotalPerprodakSesudahDiskon:''}
    const discount_data = {type:'Fixed Amount', value:'2000', discount_price:''}
    const Price_Detail_Order1 = {Harga_Coret1:'' , Harga_Final1:''}
    const Product = {name:'zuper'}
    const dataProduct = {productNameValue:'', productPriceValue:''}
    const totalPriceafterDiscountProduct2 = {totalPriceafterDiscountProduct2_value:''}
    const Price_Detail_Order2 = {Harga_Coret2:'' , Harga_Final2:''}
    const base_price = {base_price_value:''}
    const dataDiscount = {value_total_discount:''}
    const TotalPriceAfterDiscount = {valueTotalPriceAfterDiscount:''}

   // Go to login page
   await loginPage.goToPosLoginPage();
   // Login to POS
   await loginPage.loginWithValidEmailToPos(account.email, account.password);
   // Open cashier menu
   await pointOfSalesProductListpage.openCashier(open_cashier_balance);
   // validasi menu draft setiap buka kasir ga ada
   await pointOfSalesProductListpage.validateMenuDraftDisable();
    // Open cashier menu
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductListOnDesktop(product_variant_1);
    // chooce new regular customer yang ada loyalty pointnya
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrderOnDesktopThatHavePoint(recipient_data, loyalty_point);
    // add diskon prodak 1
    await pointOfSalesProductListpage.addDiscountNominalProduct1(Discount, Catatan_discount, totalPriceafterDiscountProduct1, Price_Detail_Order1);
    //ambil data prodak untuk di cek kembali abis dari draft
    await pointOfSalesProductListpage.getDataDetailOrderUsingDiscountProduct1(dataDetailOrder);
    //masukin diskon on the fly
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Validate user can change discount type from fixed amount to percentage
    await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    // Input discount and validate total payment
    await pointOfSalesProductListpage.inputDiscountAndValidateTotalPayment(discount_data, payment_data);
    //click draft button
    await pointOfSalesProductListpage.clickSimpanDraftButton();
    //isi data draft popup 
    await pointOfSalesProductListpage.inputDraftPopup(draft_Name, draft_Note, get_Value_Product_Popup_Draft, get_Value_Barang_Popup_Draft, get_Value_Total_Price_Order_Popup_Draft)
    //go to menu draft
    await pointOfSalesProductListpage.goToDraftListkKasirMenu();
    // detail draft
    // search list yang udah di buat
    await pointOfSalesDraftOrderListpage.searchDraftOrder(draft_Name);
    // validasi data order
    await pointOfSalesDraftOrderListpage.validateDraftOrderData(draft_Name, draft_Note, get_Value_Product_Popup_Draft, get_Value_Barang_Popup_Draft, get_Value_Total_Price_Order_Popup_Draft);
    // lanjutin draft ke transaksi
    await pointOfSalesDraftOrderListpage.continueDraftOrder();
    // validasi data yang di ambil (nama seller, dan loyalty point) tadi di simpen ke draft
    await pointOfSalesProductListpage.validateDataDraftInformasiTambahan(recipient_data, loyalty_point);
    // validasi data yang di ambil (diskon per prodak dan harga di list)
    await pointOfSalesProductListpage.validateDataDraftDetailOrder(dataDetailOrder,product_variant_1);
    // validasi diskon on the fly
    await pointOfSalesProductListpage.validateDataDraftDiscountOnTheFlyDetailOrder(discount_data);
    // add prodak lagi
    await pointOfSalesProductListpage.searchProductPos(Product);
    //masukin prodak ke 2
    await pointOfSalesProductListpage.chooseProduct(dataProduct);
    // nambah diskon prodak ke 2
    await pointOfSalesProductListpage.addDiscountPercentProduct2(Discount, Catatan_discount, totalPriceafterDiscountProduct2, Price_Detail_Order2);
    // cek perhitungan auto aply diskon, onthefly diskon, diskon per prodak
    await pointOfSalesProductListpage.validateTotalBelanja(Price_Detail_Order1, Price_Detail_Order2, discount_data)
     // ngecek untuk apply loyalty point dan includ cek harganya, jadi  jadi 0
     await pointOfSalesProductListpage.selectToglePaymentUsingallLoyaltyPoint(loyalty_point);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // ngecek untuk apply loyalty point dan includ cek harganya, jadi  jadi 0
    //await pointOfSalesProductListpage.selectToglePaymentUsingallLoyaltyPoint(loyalty_point);
    // bikin validasi ngecek harga popupnya
    await pointOfSalesProductListpage.totalBelanjaPopupValidationUsingAllPoint(total_belanja_using_all_point, loyalty_point_use_total_belanja);
    // click bayar langsung
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // validasi popup bayar
    await pointOfSalesProductListpage.validatePopupBayar(total_belanja_using_all_point);
    //Validate success transaction popup content
    //await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1);
    //validate point yang di gunakan di sucess popu
    await pointOfSalesProductListpage.CheckPointUseInSucessPopUp(loyalty_point_use_total_belanja);
    //pastiin menu kasir kesidable karena draftnya ilang
    await pointOfSalesProductListpage.validateMenuDraftDisable();
    // Validate pos order on my order
    await myOrderPage.directlyGoToPosMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSalesUsingAllPoint(total_belanja_using_all_point, loyalty_point_use_total_belanja);
    await myOrderPage.goToKasirMenu();
    //await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    //await pointOfSalesProductListpage.checkPointAfterTransaction(recipient_data, loyalty_point, loyalty_point_use_total_belanja);

    //await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    //await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1);
    //await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1);
    //await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

