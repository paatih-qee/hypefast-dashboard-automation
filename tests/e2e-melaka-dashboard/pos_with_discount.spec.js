const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {OrderAPI} = require('../../utils/api/api-marketing-promotion/order_list');
const randomizer = require('../../helper/randomizer_user_saas')

let apiContext1, login1, apiContext2, login2, apiContext3, login3, order
let saaSDashboard, loginPage, homePage, pointOfSalesProductListpage, registerPage, editProfilePage, mailtrapPage, myOrderPage, env

test.describe.configure({ mode: 'parallel' });
// tag @dekstop-e2e-pos-discount_prroduct-smoke-parallel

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
    env = process.env.ENV;
});

test('Validate cashier search by input barcode number ( tags: @pos-draft)', async ({page})=>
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

test('Validate hit directly cashier url omnichannel to open cashier web ( tags: @pos-draft)', async ({page})=>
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

test('[E2E] Validate cashier create order with product discount percentage ( tags: @pos-draft)', async ({page})=>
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

test('[E2E] Validate cashier create order with product discount nominal ( tags: @pos-draft)', async ({page})=>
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

test('[E2E] Validate cashier create order with one product item discount percentage 100% ( tags: @pos-draft)', async ({page})=>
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

test('[E2E] Validate cashier create order with one product item discount nominal same with original price ( tags: @pos-draft)', async ({page})=>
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

test('[E2E] Validate cashier create order with all product item discount percentage 100% ( tags: @pos-draft)', async ({page})=>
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

test('[E2E] Validate cashier create order with all product item discount nominal same with original price ( tags: @pos-draft)', async ({page})=>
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

test('[E2E] Validate cashier create order with product discount and multiple promo ( tags: @pos-draft)', async ({page})=>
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

test('[E2E] Validate cashier create order with product discount and multiple promo until total order amount is Rp.0 ( tags: @pos-draft)', async ({page})=>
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

test('Validate cashier save draft order with product discount and multiple promo and re-save again with updated value and continue to submit order ( tags: @pos-draft)', async ({page})=>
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

test('Validate create order with ref number and edit ref number ( tags: @pos-draft)', async ({page})=>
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

test('create discount product pay with all point ( tags: @dekstop-e2e-pos-discount_prroduct-smoke-parallel @POSDIS1)', async ({page})=>
{
    // include check get not get point because transaction not eligible when gwtet discount
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Amrin Siagian', phone_number:'08111111111', email:'adi@hypefast.id', address:'', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'testing'}
    const payment_data = {method:'Debit / Kartu Kredit, QRIS & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Toko ego !'
    const discount_data = {type:'Percentage', value:'10', discount_price:''}
    const loyalty_point = {list_popup_loyalty_point:'',}
    const Discount = {nominal:'1000', percentage:'10'}
    const Catatan_discount = 'test diskon '
    const totalPriceafterDiscountProduct1 = {totalPriceafterDiscountProduct1_value:''}
    const totalPriceafterDiscountProduct2 = {totalPriceafterDiscountProduct2_value:''}
    const Product = {name:'kebab'}
    const base_price = {base_price_value:''}
    const TotalPriceAfterDiscount = {valueTotalPriceAfterDiscount:''}
    const dataDiscount = {value_total_discount:''}
    const Price_Detail_Order1 = {Harga_Coret1:'' , Harga_Final1:''}
    const Price_Detail_Order2 = {Harga_Coret2:'' , Harga_Final2:''}
    const total_belanja_using_all_point = {total_harga:''}
    const loyalty_point_use_total_belanja = {total_loyalty_point_use_total_belanja:''}
    const voucher = {using:'no'}
    
    // Go to login page
    await loginPage.goToPosLoginPage();
    // Login to POS
    await loginPage.loginWithValidEmailToPos(account.email, account.password);
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductListOnDesktop(product_variant_1, product_variant_2);
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // add discount product 1 dan validasi price
    await pointOfSalesProductListpage.addDiscountNominalProduct1(Discount, Catatan_discount, totalPriceafterDiscountProduct1, Price_Detail_Order1);
    //add diskon prodak 2 dan validasi price
    await pointOfSalesProductListpage.addDiscountPercentProduct2(Discount, Catatan_discount, totalPriceafterDiscountProduct2, Price_Detail_Order2);
    // validasi total price diskon prodak 
    await pointOfSalesProductListpage.validateTotalProceDiscountPerProductcombination (totalPriceafterDiscountProduct1, totalPriceafterDiscountProduct2, TotalPriceAfterDiscount);
    //-----------------------//
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrderOnDesktop(recipient_data);

    await pointOfSalesProductListpage.selectToglePaymentUsingallLoyaltyPoint(loyalty_point);

    await pointOfSalesProductListpage.totalBelanjaPopupValidationUsingAllPoint(total_belanja_using_all_point, loyalty_point_use_total_belanja);

    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotesOnDesktop(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();

    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToPosMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSalesUsingAllPoint(total_belanja_using_all_point, loyalty_point_use_total_belanja);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetailOnDesktop(channel, recipient_data, payment_data);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetailUsingAllDiscountAndPoint(voucher, dataDiscount, TotalPriceAfterDiscount, Price_Detail_Order1, Price_Detail_Order2,loyalty_point_use_total_belanja);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('create discount product mix with discount auto apply and mix with onthefly not using point + pembulatan (tags : @POSDIS2)', async ({page})=>
{
    // include check get not get point because transaction not eligible when gwtet discount
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL_A'], password:process.env[env+'_SAAS_POS_1_PASSWORD_A']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Adi', phone_number:'6281281337228', email:'adi@hypefast.id', address:', Tambun Selatan, Kab. Bekasi, Jawa Barat, 17510', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Toko Toko Akun B'
    const discount_data = {type:'Percentage', value:'10', discount_price:''}
    const loyalty_point = {list_popup_loyalty_point:'',}
    const Discount = {nominal:'1000', percentage:'10'}
    const Catatan_discount = 'test diskon '
    const totalPriceafterDiscountProduct1 = {totalPriceafterDiscountProduct1_value:''}
    const totalPriceafterDiscountProduct2 = {totalPriceafterDiscountProduct2_value:''}
    const Product = {name:'kebab'}
    const base_price = {base_price_value:''}
    const TotalPriceAfterDiscount = {valueTotalPriceAfterDiscount:''}
    const dataDiscount = {value_total_discount:''}
    const Price_Detail_Order1 = {Harga_Coret1:'' , Harga_Final1:''}
    const Price_Detail_Order2 = {Harga_Coret2:'' , Harga_Final2:''}
    const voucher = {using:'yes'}
    const roundedPriceValue = {value:'', totalPriceincludeRoundValue:''}

    // Go to login page
    await loginPage.goToPosLoginPage();
    // Login to POS
    await loginPage.loginWithValidEmailToPos(account.email, account.password);
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // serarch product
    await pointOfSalesProductListpage.searchProductPos(Product);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductListOnDesktop(product_variant_1, product_variant_2);
    //get base price befor discount per product
    await pointOfSalesProductListpage.getTotalBasePrice(base_price);
    // add discount product 1 dan validasi price
    await pointOfSalesProductListpage.addDiscountNominalProduct1(Discount, Catatan_discount, totalPriceafterDiscountProduct1, Price_Detail_Order1);
    //add diskon prodak 2 dan validasi price
    await pointOfSalesProductListpage.addDiscountPercentProduct2(Discount, Catatan_discount, totalPriceafterDiscountProduct2, Price_Detail_Order2);
    // validasi total price diskon prodak 
     await pointOfSalesProductListpage.validateTotalProceDiscountPerProductallcombination (totalPriceafterDiscountProduct1, totalPriceafterDiscountProduct2, TotalPriceAfterDiscount);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrderOnDesktopThatHavePoint(recipient_data, loyalty_point);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Validate user can change discount type from fixed amount to percentage
    // buat diskon sendiri yang di promosi dan diskon
    await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    // cek perhitungan auto aply diskon, onthefly diskon, diskon per prodak
    await pointOfSalesProductListpage.inputDiscountAndValidateTotalPaymentWithAllDiscountApply(discount_data, payment_data,base_price, TotalPriceAfterDiscount, dataDiscount, roundedPriceValue);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToPosMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSalesWithRound(roundedPriceValue);
    //await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetailOnDesktop(channel, recipient_data, payment_data);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateRoundDetailOrder(roundedPriceValue);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetailUsingAllDiscount(voucher, dataDiscount, TotalPriceAfterDiscount, Price_Detail_Order1, Price_Detail_Order2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
    // expected hanya sampai transaksi selesai dengan benar
    await myOrderPage.closeDetailPopuptransaction();
    await myOrderPage.goToKasirMenu();
    await pointOfSalesProductListpage.validatePointInPilihPelanggan(loyalty_point, recipient_data );
});

test('create discount product + bundle mix with discount auto apply and mix with onthefly not using point + pembulatan (tags :  @POSDIS3', async ({page})=>
{
    // include check get not get point because transaction not eligible when gwtet discount
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL_A'], password:process.env[env+'_SAAS_POS_1_PASSWORD_A']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Adi', phone_number:'6281281337228', email:'adi@hypefast.id', address:', Tambun Selatan, Kab. Bekasi, Jawa Barat, 17510', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Toko Toko Akun B'
    const discount_data = {type:'Percentage', value:'10', discount_price:'', note : 'testing kombinasi'}
    const loyalty_point = {list_popup_loyalty_point:'',}
    const Discount = {nominal:'1000', percentage:'10'}
    const Catatan_discount = 'test diskon '
    const totalPriceafterDiscountProduct1 = {totalPriceafterDiscountProduct1_value:''}
    const totalPriceafterDiscountProduct2 = {totalPriceafterDiscountProduct2_value:''}
    const Product = {name:'zz1'}
    const base_price = {base_price_value:''}
    const TotalPriceAfterDiscount = {valueTotalPriceAfterDiscount:''}
    const dataDiscount = {value_total_discount:''}
    const Price_Detail_Order1 = {Harga_Coret1:'' , Harga_Final1:''}
    const Price_Detail_Order2 = {Harga_Coret2:'' , Harga_Final2:''}
    const voucher = {using:'yes'}
    const roundedPriceValue = {value:'', totalPriceincludeRoundValue:''}

    // Go to login page
    await loginPage.goToPosLoginPage();
    // Login to POS
    await loginPage.loginWithValidEmailToPos(account.email, account.password);
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // serarch product
    await pointOfSalesProductListpage.searchProductPos(Product);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductListOnDesktop(product_variant_1, product_variant_2);
    //get base price befor discount per product
    await pointOfSalesProductListpage.getTotalBasePrice(base_price);
    // add discount product 1 dan validasi price
    await pointOfSalesProductListpage.addDiscountNominalProduct1(Discount, Catatan_discount, totalPriceafterDiscountProduct1, Price_Detail_Order1);
    //add diskon prodak 2 dan validasi price
    await pointOfSalesProductListpage.addDiscountPercentProduct2(Discount, Catatan_discount, totalPriceafterDiscountProduct2, Price_Detail_Order2);
    // validasi total price diskon prodak 
     await pointOfSalesProductListpage.validateTotalProceDiscountPerProductallcombination (totalPriceafterDiscountProduct1, totalPriceafterDiscountProduct2, TotalPriceAfterDiscount);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrderOnDesktopThatHavePoint(recipient_data, loyalty_point);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Validate user can change discount type from fixed amount to percentage
    // buat diskon sendiri yang di promosi dan diskon
    await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    // cek perhitungan auto aply diskon, onthefly diskon, diskon per prodak
    await pointOfSalesProductListpage.inputDiscountAndValidateTotalPaymentWithAllDiscountApply(discount_data, payment_data,base_price, TotalPriceAfterDiscount, dataDiscount, roundedPriceValue);
    // cashier  input  note discount
    await pointOfSalesProductListpage.inputNoteOntheflyDiscount(discount_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToPosMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSalesWithRound(roundedPriceValue);
    //await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetailOnDesktop(channel, recipient_data, payment_data);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    //await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetailUsingAllDiscount(voucher, dataDiscount, TotalPriceAfterDiscount, Price_Detail_Order1, Price_Detail_Order2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
    // expected hanya sampai transaksi selesai dengan benar
    await myOrderPage.closeDetailPopuptransaction();
    await myOrderPage.goToKasirMenu();
    await pointOfSalesProductListpage.validatePointInPilihPelanggan(loyalty_point, recipient_data );
});

test('create discount product + bundle mix with discount auto apply and mix with onthefly not using point + pembulatan (tags :  @POSDIS4', async ({page})=>
{
    // include check get not get point because transaction not eligible when gwtet discount
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Adi', phone_number:'6281281337228', email:'adi@hypefast.id', address:', Tambun Selatan, Kab. Bekasi, Jawa Barat, 17510', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Toko Toko Akun B'
    const discount_data = {type:'Percentage', value:'10', discount_price:'', note : 'testing kombinasi'}
    const loyalty_point = {list_popup_loyalty_point:'',}
    const Discount = {nominal:'1000', percentage:'10'}
    const Catatan_discount = 'test diskon '
    const totalPriceafterDiscountProduct1 = {totalPriceafterDiscountProduct1_value:''}
    const totalPriceafterDiscountProduct2 = {totalPriceafterDiscountProduct2_value:''}
    const Product = {name:'bundling'}
    const base_price = {base_price_value:''}
    const TotalPriceAfterDiscount = {valueTotalPriceAfterDiscount:''}
    const dataDiscount = {value_total_discount:''}
    const Price_Detail_Order1 = {Harga_Coret1:'' , Harga_Final1:''}
    const Price_Detail_Order2 = {Harga_Coret2:'' , Harga_Final2:''}
    const voucher = {using:'yes'}
    const roundedPriceValue = {value:'', totalPriceincludeRoundValue:''}
    const Onthefly_discount_value = {percentage : '10' , nominal : '1000' , note : 'ini buat test'}

    // Go to login page
    await loginPage.goToPosLoginPage();
    // Login to POS
    await loginPage.loginWithValidEmailToPos(account.email, account.password);
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // serarch product
    await pointOfSalesProductListpage.searchProductPos(Product);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductListOnDesktop(product_variant_1, product_variant_2);
    //get base price befor discount per product
    await pointOfSalesProductListpage.getTotalBasePrice(base_price);
    // add discount product 1 dan validasi price
    await pointOfSalesProductListpage.addDiscountNominalProduct1(Discount, Catatan_discount, totalPriceafterDiscountProduct1, Price_Detail_Order1);
    //add diskon prodak 2 dan validasi price
    await pointOfSalesProductListpage.addDiscountPercentProduct2(Discount, Catatan_discount, totalPriceafterDiscountProduct2, Price_Detail_Order2);
    // validasi total price diskon prodak 
    await pointOfSalesProductListpage.validateTotalProceDiscountPerProductallcombination (totalPriceafterDiscountProduct1, totalPriceafterDiscountProduct2, TotalPriceAfterDiscount);
    // validate total price
    
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // user bikin diskon onthefly 1 pake persen
    await pointOfSalesProductListpage.kasirChooicepercentageDiscountOnthefly();
    //input diskon persentasi
    await pointOfSalesProductListpage.KasirInputDiscountPercentageValue(Onthefly_discount_value);
    // user input note diskon onthefly
    await pointOfSalesProductListpage.inputNoteOntheflyDiscount(Onthefly_discount_value);
    // user klik nambah diskon
    await pointOfSalesProductListpage.clickTambahDiskonOnthefly();
    // user bikin diskon onthe fly 2 pake nominal
    await pointOfSalesProductListpage.kasirChooiceNominalDiscountOntheflyForScondDiscount();
    // user masukin diskon ke dua nominalnya
    await pointOfSalesProductListpage.KasirInputDiscountNominalValueForSconfDiscount(Onthefly_discount_value);
    // user input note diskon onthefly
    await pointOfSalesProductListpage.inputScondNoteOntheflyDiscount(Onthefly_discount_value);
    // kasir simpan diskon onthefly
    await pointOfSalesProductListpage.KasriClickSimpanOntheflyDiscount()
    // validate diskon onthefly pertama berbanding harga
    await pointOfSalesProductListpage.ValidateDiscountOnthefly1Percentage(Onthefly_discount_value, TotalPriceAfterDiscount)
    // validate diskon onthefly kedua berbanding harga
    await pointOfSalesProductListpage.ValidateDiscountOnthefly2Nominal(Onthefly_discount_value)
    // klik kembali untuk apply discount
    await pointOfSalesProductListpage.kasirKlikKembaliToKasirPageFromPopupPromosi()
    
    // Choose payment method
   //await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Add new regular customer
    // await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrderOnDesktopThatHavePoint(recipient_data, loyalty_point);
   
    //await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    

});

test('POS USING CONBINATION ALL (tags : @dekstop-e2e-pos-discount_prroduct-smoke-parallel  @POSDIS5)', async ({page})=>
{
    // include check get not get point because transaction not eligible when gwtet discount
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const open_cashier_balance = '1000'
    const product = {product1:'z khusus POS DisVou', product2:'z POS DisVou', product3:'depan lx', product4:'belakang gts'}
    const product_qtt = {product1:'7', product2:'2', product3:'1', product4:'1'}
    const base_price_data_product = {base_price_product1:'', base_price_product2:'', base_price_product3:'', base_price_product4:''}
    const total_base_price_data_product = {total_base_price_product1:'', total_base_price_product2:'', total_base_price_product3:'', total_base_price_product4:'', cashier_preview_order_amount_value:''}
    const atur_discount_product = {percent:'5', nominal :'100', note: 'boleh lah'}
    const price_after_atur_discount_perproduct = {product1:'', product2:'', product3:'', product4:'', perproduct1:'', perproduct2:'', perproduct3:'', perproduct4:'',  total_belanja_after_add_qtt_and_discount_perproduct:''}
    const voucher = {voucher1 : 'NOMINALAUTO', voucher2:'AUTOPERSEN'}
    const onthefly_discount = {percent:'5', nominal :'10000', note: ' cek onthefly '}
    const promotion_and_discount_apply = {}
    const sels_data = {name:'kuncoro'}
    const order_note = {note:''}
    const recipient_data = {type:'Regular', name:'Adi Wibowo', phone_number:'+6281281337228', email:'adi@hypefast.id', address:'Jln jalan jalan', city:'KOTA JAKARTA PUSAT', zip_code:'175815', notes:'oke order'}
    const payment_data = {method:'Debit / Kartu Kredit, QRIS & Lainnya', spesific_payment:'BCA', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const transaction_data = {no_order:'', payment_metode : '',recipient : '', total_product_order:'' }


    // Go to login page
    await loginPage.goToPosLoginPage();
    // Login to POS
    await loginPage.loginWithValidEmailToPos(account.email, account.password);
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // serarch product and add product and set qtt
    //product1
    await pointOfSalesProductListpage.cashierAddToCartProduct1(product);
    await pointOfSalesProductListpage.addQttProduct1(product_qtt)
    // product 2
    await pointOfSalesProductListpage.cashierAddToCartProduct2(product);
    await pointOfSalesProductListpage.addQttProduct2(product_qtt)
    // product 3
    await pointOfSalesProductListpage.cashierAddToCartProduct3(product);
    // product 4
    await pointOfSalesProductListpage.cashierAddToCartProduct4(product);

    await pointOfSalesProductListpage.cashierCheckBasePrice(base_price_data_product, total_base_price_data_product, product_qtt)
    
    await pointOfSalesProductListpage.cashierAddAturDiscountProduct1UsingNominal(atur_discount_product);
    await pointOfSalesProductListpage.cashierInputNoteInAddDiscountProduct(atur_discount_product);
    await pointOfSalesProductListpage.CashierSetDiscountProduct();
    
    await pointOfSalesProductListpage.cashierAddAturDiscountProduct2UsingPercentage(atur_discount_product);
    await pointOfSalesProductListpage.cashierInputNoteInAddDiscountProduct(atur_discount_product);
    await pointOfSalesProductListpage.CashierSetDiscountProduct();
    
    await pointOfSalesProductListpage.cashierCheckPriceAfterAturDiscountProduct(price_after_atur_discount_perproduct)
    
    await pointOfSalesProductListpage.cashierChoicePromotiontPerproductManualApply();
    await pointOfSalesProductListpage.cashierAdd2Voucher(voucher);
    await pointOfSalesProductListpage.cashierAdd2DiscountOnTheFly(onthefly_discount);

    await pointOfSalesProductListpage.cashierValidatePromotionAndDiscount();
    await pointOfSalesProductListpage.cashierValidateTotalBelanjaInTotalBelanjaPopup(total_base_price_data_product, product_qtt);

    await pointOfSalesProductListpage.cashierbayarLangsung();

    await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data)

    await pointOfSalesProductListpage.cashierGoToOrderList();
   
    await myOrderPage.cashierSearchOrder(transaction_data);

    await myOrderPage.cahierValidateListMultipleTransaction(transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product)

    await myOrderPage.cashierGoToDetailTransaction(transaction_data);

    await myOrderPage.cashierValidateDetailMultipleTransaction(transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product);




    });

    test('POS USING CONBINATION ALL (tags : @dekstop-e2e-pos-discount_prroduct-smoke-parallel  @POSDIS6)', async ({page})=>
{
    // include check get not get point because transaction not eligible when gwtet discount
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const open_cashier_balance = '1000'
    const product = {product1:'z khusus POS DisVou', product2:'z POS DisVou', product3:'depan lx', product4:'belakang gts'}
    const product_qtt = {product1:'7', product2:'2', product3:'1', product4:'1'}
    const base_price_data_product = {base_price_product1:'', base_price_product2:'', base_price_product3:'', base_price_product4:''}
    const total_base_price_data_product = {total_base_price_product1:'', total_base_price_product2:'', total_base_price_product3:'', total_base_price_product4:''}
    const atur_discount_product = {percent:'5', nominal :'100', note: 'boleh lah'}
    const price_after_atur_discount_perproduct = {product1:'', product2:'', product3:'', product4:''}
    const voucher = {voucher1 : 'NOMINALAUTO', voucher2:'AUTOPERSEN'}
    const onthefly_discount = {percent:'5', nominal :'10000', note: ' cek onthefly '}
    const promotion_and_discount_apply = {}
    const sels_data = {name:'kuncoro'}
    const order_note = {note:''}
    const recipient_data = {type:'Regular', name:'Adi Wibowo', phone_number:'+6281281337228', email:'adi@hypefast.id', address:'Jln jalan jalan', city:'KOTA JAKARTA PUSAT', zip_code:'175815', notes:'oke order'}
    const payment_data = {method:'Debit / Kartu Kredit, QRIS & Lainnya', spesific_payment:'BCA', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const transaction_data = {no_order:'', payment_metode : '',recipient : '', total_product_order:'' }

    // Go to login page
    await loginPage.goToPosLoginPage();
    // Login to POS
    await loginPage.loginWithValidEmailToPos(account.email, account.password);
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // serarch product and add product and set qtt
    //product1
    await pointOfSalesProductListpage.cashierAddToCartProduct1(product);
    await pointOfSalesProductListpage.addQttProduct1(product_qtt);
    
    await pointOfSalesProductListpage.cashierAddAturDiscountProduct1UsingNominal(atur_discount_product);
    await pointOfSalesProductListpage.cashierInputNoteInAddDiscountProduct(atur_discount_product);
    await pointOfSalesProductListpage.CashierSetDiscountProduct();

    await pointOfSalesProductListpage.cashierChoicePromotiontPerproductManualApply();
    await pointOfSalesProductListpage.cashierAdd2Voucher(voucher);
    await pointOfSalesProductListpage.cashierAdd2DiscountOnTheFly(onthefly_discount);
    await pointOfSalesProductListpage.cashierClosePopupPromosi();

    await pointOfSalesProductListpage.cashierCheckBasePriceSingleTransaction(base_price_data_product, total_base_price_data_product, product_qtt);
    await pointOfSalesProductListpage.cashierValidateSingleTransactionTotalBelanjaInTotalBelanjaPopup(total_base_price_data_product, product_qtt);

    await pointOfSalesProductListpage.cashierbayarLangsung();

    await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data)

    await pointOfSalesProductListpage.cashierGoToOrderList();
   
    await myOrderPage.cashierSearchOrder(transaction_data);

    await myOrderPage.cahierValidateListTransaction(transaction_data, base_price_data_product)

    await myOrderPage.cashierGoToDetailTransaction(transaction_data);
    
    });

    test('POS USING CONBINATION ALL single payment debit (tags : @pos_split_payment @possplit1)', async ({page})=>
{
    // include check get not get point because transaction not eligible when gwtet discount
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const open_cashier_balance = '1000'
    const product = {product1:'z khusus POS DisVou', product2:'z POS DisVou', product3:'depan lx', product4:'belakang gts'}
    const product_qtt = {product1:'7', product2:'2', product3:'1', product4:'1'}
    const base_price_data_product = {base_price_product1:'', base_price_product2:'', base_price_product3:'', base_price_product4:''}
    const total_base_price_data_product = {total_payment: '', total_base_price_product1:'', total_base_price_product2:'', total_base_price_product3:'', total_base_price_product4:'', cashier_preview_order_amount_value:''}
    const atur_discount_product = {percent:'5', nominal :'100', note: 'boleh lah'}
    const price_after_atur_discount_perproduct = {product1:'', product2:'', product3:'', product4:'', perproduct1:'', perproduct2:'', perproduct3:'', perproduct4:'',  total_belanja_after_add_qtt_and_discount_perproduct:''}
    const voucher = {voucher1 : 'NOMINALAUTO', voucher2:'AUTOPERSEN'}
    const onthefly_discount = {percent:'5', nominal :'10000', note: ' cek onthefly '}
    const promotion_and_discount_apply = {}
    const sels_data = {name:'kuncoro'}
    const order_note = {note:''}
    const recipient_data = {type:'Regular', name:'Adi Wibowo', phone_number:'+6281281337228', email:'adi@hypefast.id', address:'Jln jalan jalan', city:'KOTA JAKARTA PUSAT', zip_code:'175815', notes:'oke order'}
    const payment_data = {reference :'1234567890', method:'Debit / Kartu Kredit, QRIS & Lainnya', spesific_payment1:'BCA', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const transaction_data = {no_order:'', payment_metode : '',recipient : '', total_product_order:'' }


    // Go to login page
    await loginPage.goToPosLoginPage();
    // Login to POS
    await loginPage.loginWithValidEmailToPos(account.email, account.password);
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // serarch product and add product and set qtt
    //product1
    await pointOfSalesProductListpage.cashierAddToCartProduct1(product);
    await pointOfSalesProductListpage.addQttProduct1(product_qtt)
    // product 2
    await pointOfSalesProductListpage.cashierAddToCartProduct2(product);
    await pointOfSalesProductListpage.addQttProduct2(product_qtt)
    // product 3
    await pointOfSalesProductListpage.cashierAddToCartProduct3(product);
    // product 4
    await pointOfSalesProductListpage.cashierAddToCartProduct4(product);

    await pointOfSalesProductListpage.cashierCheckBasePrice(base_price_data_product, total_base_price_data_product, product_qtt)
    
    await pointOfSalesProductListpage.cashierAddAturDiscountProduct1UsingNominal(atur_discount_product);
    await pointOfSalesProductListpage.cashierInputNoteInAddDiscountProduct(atur_discount_product);
    await pointOfSalesProductListpage.CashierSetDiscountProduct();
    
    await pointOfSalesProductListpage.cashierAddAturDiscountProduct2UsingPercentage(atur_discount_product);
    await pointOfSalesProductListpage.cashierInputNoteInAddDiscountProduct(atur_discount_product);
    await pointOfSalesProductListpage.CashierSetDiscountProduct();
    
    await pointOfSalesProductListpage.cashierCheckPriceAfterAturDiscountProduct(price_after_atur_discount_perproduct)
    
    await pointOfSalesProductListpage.cashierChoicePromotiontPerproductManualApply();
    await pointOfSalesProductListpage.cashierAdd2Voucher(voucher);
    await pointOfSalesProductListpage.cashierAdd2DiscountOnTheFly(onthefly_discount);

    await pointOfSalesProductListpage.cashierValidatePromotionAndDiscount();
    await pointOfSalesProductListpage.cashierValidateTotalBelanjaInTotalBelanjaPopup(total_base_price_data_product, product_qtt);

    await pointOfSalesProductListpage.cashierClickPilihPembayaran();

    await pointOfSalesProductListpage.cashierValidateTotalPembayaranInPopupPilihPayment(total_base_price_data_product);

    await pointOfSalesProductListpage.cashierChooicePaymentUsingDebit();
    await pointOfSalesProductListpage.cashierInputValueAmountSameWithTotalPayment(total_base_price_data_product);
    await pointOfSalesProductListpage.cashierInputCatatanBank(payment_data);
    await pointOfSalesProductListpage.cashierClickSimpanButton(payment_data);

    await pointOfSalesProductListpage.cashierValidateFinalPriceSinglePaymentUsingDebit();
    await pointOfSalesProductListpage.cashierInputReference(payment_data)
    await pointOfSalesProductListpage.cashierClickSelesaikanTransaksi()

    await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data)
    await pointOfSalesProductListpage.cashierGoToOrderList();
    await myOrderPage.cashierSearchOrder(transaction_data);
    await myOrderPage.cahierValidateListMultipleTransaction(transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product)
    await myOrderPage.cashierGoToDetailTransaction(transaction_data);
    await myOrderPage.cashierValidateDetailTransactionSinglePaymentMetode(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product);

    });

    test('POS USING CONBINATION ALL multiple payment debit and cash (tags : @pos_split_payment  @possplit2)', async ({page})=>
{
    // include check get not get point because transaction not eligible when gwtet discount
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const open_cashier_balance = '1000'
    const product = {product1:'z khusus POS DisVou', product2:'z POS DisVou', product3:'depan lx', product4:'belakang gts'}
    const product_qtt = {product1:'7', product2:'2', product3:'1', product4:'1'}
    const base_price_data_product = {base_price_product1:'', base_price_product2:'', base_price_product3:'', base_price_product4:''}
    const total_base_price_data_product = {total_payment: '', total_base_price_product1:'', total_base_price_product2:'', total_base_price_product3:'', total_base_price_product4:'', cashier_preview_order_amount_value:''}
    const atur_discount_product = {percent:'5', nominal :'100', note: 'boleh lah'}
    const price_after_atur_discount_perproduct = {product1:'', product2:'', product3:'', product4:'', perproduct1:'', perproduct2:'', perproduct3:'', perproduct4:'',  total_belanja_after_add_qtt_and_discount_perproduct:''}
    const voucher = {voucher1 : 'NOMINALAUTO', voucher2:'AUTOPERSEN'}
    const onthefly_discount = {percent:'5', nominal :'10000', note: ' cek onthefly '}
    const promotion_and_discount_apply = {}
    const sels_data = {name:'kuncoro'}
    const order_note = {note:''}
    const recipient_data = {type:'Regular', name:'Adi Wibowo', phone_number:'+6281281337228', email:'adi@hypefast.id', address:'Jln jalan jalan', city:'KOTA JAKARTA PUSAT', zip_code:'175815', notes:'oke order'}
    const payment_data = {sisa_pembayaran:'',scond_amount :'',first_amount :'1000000',reference :'1234567890', method:'Debit / Kartu Kredit, QRIS & Lainnya', spesific_payment1:'BCA', spesific_payment2:'Tunai', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const transaction_data = {no_order:'', payment_metode : '',recipient : '', total_product_order:'' }


    // Go to login page
    await loginPage.goToPosLoginPage();
    // Login to POS
    await loginPage.loginWithValidEmailToPos(account.email, account.password);
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // serarch product and add product and set qtt
    //product1
    await pointOfSalesProductListpage.cashierAddToCartProduct1(product);
    await pointOfSalesProductListpage.addQttProduct1(product_qtt)
    // product 2
    await pointOfSalesProductListpage.cashierAddToCartProduct2(product);
    await pointOfSalesProductListpage.addQttProduct2(product_qtt)
    // product 3
    await pointOfSalesProductListpage.cashierAddToCartProduct3(product);
    // product 4
    await pointOfSalesProductListpage.cashierAddToCartProduct4(product);

    await pointOfSalesProductListpage.cashierCheckBasePrice(base_price_data_product, total_base_price_data_product, product_qtt)
    
    await pointOfSalesProductListpage.cashierAddAturDiscountProduct1UsingNominal(atur_discount_product);
    await pointOfSalesProductListpage.cashierInputNoteInAddDiscountProduct(atur_discount_product);
    await pointOfSalesProductListpage.CashierSetDiscountProduct();
    
    await pointOfSalesProductListpage.cashierAddAturDiscountProduct2UsingPercentage(atur_discount_product);
    await pointOfSalesProductListpage.cashierInputNoteInAddDiscountProduct(atur_discount_product);
    await pointOfSalesProductListpage.CashierSetDiscountProduct();
    
    await pointOfSalesProductListpage.cashierCheckPriceAfterAturDiscountProduct(price_after_atur_discount_perproduct)
    
    await pointOfSalesProductListpage.cashierChoicePromotiontPerproductManualApply();
    await pointOfSalesProductListpage.cashierAdd2Voucher(voucher);
    await pointOfSalesProductListpage.cashierAdd2DiscountOnTheFly(onthefly_discount);

    await pointOfSalesProductListpage.cashierValidatePromotionAndDiscount();
    await pointOfSalesProductListpage.cashierValidateTotalBelanjaInTotalBelanjaPopup(total_base_price_data_product, product_qtt);

    await pointOfSalesProductListpage.cashierClickPilihPembayaran();

    await pointOfSalesProductListpage.cashierValidateTotalPembayaranInPopupPilihPayment(total_base_price_data_product);

   await pointOfSalesProductListpage.cashierChooicePaymentUsingDebit();
   await pointOfSalesProductListpage.cashierInputValueAmountNotFullFromTotalPayment(payment_data, total_base_price_data_product);
   await pointOfSalesProductListpage.cashierInputCatatanBank(payment_data);
   await pointOfSalesProductListpage.cashierClickSimpanButton(payment_data);

   await pointOfSalesProductListpage.cashierCheckSisaPembayaran(payment_data);

   await pointOfSalesProductListpage.cashierChooicePaymentUsingCash(payment_data);
   await pointOfSalesProductListpage.cashierInputTheRestValueAmountFromTotalPaymentUsingClickUangPasButton(payment_data, total_base_price_data_product);
   await pointOfSalesProductListpage.cashierClickSimpanButton(payment_data);

   await pointOfSalesProductListpage.cashierValidatemultiPayment(payment_data);
   await pointOfSalesProductListpage.cashierInputReference(payment_data)
   await pointOfSalesProductListpage.cashierClickSelesaikanTransaksi()
   
    await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data)
    await pointOfSalesProductListpage.cashierGoToOrderList();
    await myOrderPage.cashierSearchOrder(transaction_data);
    await myOrderPage.cahierValidateListMultipleTransaction(transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product)
    await myOrderPage.cashierGoToDetailTransaction(transaction_data);
    await myOrderPage.cashierValidateDetailTransactionUsingCashAndDebitPaymentMetode(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product);
    });
