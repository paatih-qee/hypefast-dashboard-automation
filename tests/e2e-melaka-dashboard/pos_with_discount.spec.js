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

test('create discount product pay with all point ( tags: @dekstop-e2e-pos-discount_prroduct-smoke-parallel @test321)', async ({page})=>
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

test('create discount product mix with discount auto apply and mix with onthefly not using point + pembulatan (tags : @dekstop-e2e-pos-discount_prroduct-smoke-parallel  @posdiskonprodak22)', async ({page})=>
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

test('create discount product + bundle mix with discount auto apply and mix with onthefly not using point + pembulatan (tags : @dekstop-e2e-pos-discount_prroduct-smoke-parallel  @bundling1', async ({page})=>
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
