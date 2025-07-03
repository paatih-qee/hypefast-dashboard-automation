const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {OrderAPI} = require('../../utils/api/api-marketing-promotion/order_list');
const randomizer = require('../../helper/randomizer_user_saas')

let apiContext1, login1, apiContext2, login2, apiContext3, login3, order
let saaSDashboard, loginPage, homePage, pointOfSalesProductListpage, registerPage, editProfilePage, mailtrapPage, myOrderPage, loyalty_Login, loyalty_MainPage, loyaltyMainPage, env

test.describe.configure({ mode: 'parallel' });
// tag @dekstop-e2e-pos-discount_prroduct-smoke-parallel
// @e2e-production-pos-desktop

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
    loyalty_Login = saaSDashboard.getLoyalty_Login();
    loyalty_MainPage = saaSDashboard.getLoyalty_MainPage();
    loyaltyMainPage = saaSDashboard.getLoyalty_MainPage();
    env = process.env.ENV;
});
    test('POS retur buy 1 product and retur 1  product using promotion pembelian minimum  single payment cash (tags : @dekstop-e2e-pos-discount_prroduct-smoke-parallel @pos_retur_payment @posretur1 @posretur1staging)', async ({page})=>
{
    // include check get not get point because transaction not eligible when gwtet discount
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const open_cashier_balance = '1000'
    const product = {product1:'pesanan sanity', product2:'z POS DisVou', product3:'depan lx', product4:'belakang gts'}
    const product_qtt = {product1:'3', product2:'2', product3:'1', product4:'1'}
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
    const payment_data = {reference :'1234567890', method:'Tunai', spesific_payment1:'', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0', total_harus_bayar: ''}
    const transaction_data = {no_order:'', payment_metode : '',recipient : '', total_product_order:'' }
    const retur_data = {qtt:'1', total_value_retur : '', retur_code : ''}
    const split_payment_data = {Credit_retur:'', Tunai:''}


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
    await pointOfSalesProductListpage.cashierValidatetotalPriceSingeProduct(total_base_price_data_product, base_price_data_product,product_qtt)
    await pointOfSalesProductListpage.cashierClickPilihPembayaran();
    await pointOfSalesProductListpage.cashierValidateTotalPembayaranInPopupPilihPayment(total_base_price_data_product);

    await pointOfSalesProductListpage.cashierChooicePaymentUsingCash(payment_data);
    await pointOfSalesProductListpage.cashierInputSinglePaymentTunaiUsingClickUangPasButton(payment_data);
    await pointOfSalesProductListpage.cashierClickSimpanButton(payment_data);

    await pointOfSalesProductListpage.cashierValidateSinglePaymentUsingTunai()
    await pointOfSalesProductListpage.cashierInputReference(payment_data)
    await pointOfSalesProductListpage.cashierClickSelesaikanTransaksi()

    await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data, recipient_data)
    await pointOfSalesProductListpage.cashierGoToOrderList();
    await myOrderPage.cashierSearchOrder(transaction_data);

    await myOrderPage.cashierValidateListOrdersingleProduct(product,total_base_price_data_product, payment_data);
    await myOrderPage.cashierGoToDetailTransaction();
    await myOrderPage.cashierValidateDetailOrdersingleProductWithNoPromotionAndDiscount(transaction_data,product,total_base_price_data_product, payment_data);
    await myOrderPage.cashierCloseDetailPopupOrder();

    await myOrderPage.cashierClickReturButton();
    await myOrderPage.CashierValidateDataSingleProductWithNoPromotionAndDiscountInReturPopup(transaction_data, product, base_price_data_product, product_qtt);

    await myOrderPage.cashierInputPartialReturQttInReturFieldSingleProduct(retur_data);
    await myOrderPage.cashierValidatePartialReturSingleProductInPopupRetur(retur_data, base_price_data_product);
    await myOrderPage.cashierClickReturButtonInReturPopup();

    await myOrderPage.cashierValidatePartialReturSingleProductInSucessReturPopup(transaction_data,retur_data);
    await myOrderPage.cashierCloseReturSucessPopup();

    await myOrderPage.cashierGoToReturtab();
    //await myOrderPage.cashierSearchReturOrder(transaction_data);
    //await myOrderPage.cashierValidateResultOrderSingleProduct();
    await myOrderPage.cashierValidateResultOrderReturSingleProduct(base_price_data_product, product,total_base_price_data_product, payment_data);
    await myOrderPage.cashierGoToDetailReturInformation()
    //await myOrderPage.cashierValidateDetailOrdersingleProductWithNoPromotionAndDiscount(transaction_data,product,total_base_price_data_product, payment_data);
    await myOrderPage.cashiervalidateReturSingleproduct(base_price_data_product)    
    await myOrderPage.cashierClosePopupRetur()
    await myOrderPage.goToCashierMenu()

    await pointOfSalesProductListpage.cashierAddToCartProduct1(product);
    await pointOfSalesProductListpage.addQttProduct1(product_qtt);
    await pointOfSalesProductListpage.cashierValidatetotalPriceSingeProduct(total_base_price_data_product, base_price_data_product,product_qtt)
    await pointOfSalesProductListpage.cashierClickPilihPembayaran();
    await pointOfSalesProductListpage.cashierValidateTotalPembayaranInPopupPilihPayment(total_base_price_data_product);

    await pointOfSalesProductListpage.cashierClickmasukNKodeKreditTokoButton()
    await pointOfSalesProductListpage.cashierInputCredit(retur_data)
    await pointOfSalesProductListpage.cashierValiateCreditTerpasang(retur_data)
    await pointOfSalesProductListpage.cashierApplyCredit()
    await pointOfSalesProductListpage.cashierChooicePaymentUsingCash(payment_data);
    await pointOfSalesProductListpage.cashierInputSinglePaymentTunaiUsingClickUangPasButton(payment_data);
    await pointOfSalesProductListpage.cashierClickSimpanButton(payment_data);

    await pointOfSalesProductListpage.cashierValidateTotalPembayarantUsingCreditAndTunai(split_payment_data, total_base_price_data_product, retur_data);

    await pointOfSalesProductListpage.cashierInputReference(payment_data)
    await pointOfSalesProductListpage.cashierClickSelesaikanTransaksi()

    await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data, recipient_data)
    await pointOfSalesProductListpage.cashierGoToOrderList();
    await myOrderPage.cashierSearchOrder(transaction_data);

    await myOrderPage.cashierValidateListOrdersingleProduct(product,total_base_price_data_product, payment_data);
    await myOrderPage.cashierGoToDetailTransaction();
    await myOrderPage.cashierValidateDetailTransactionUsingCreditAndCasPaymentMetodeSingleProduct(split_payment_data,transaction_data,product,total_base_price_data_product, payment_data);
    await myOrderPage.cashierCloseDetailPopupOrder();

    });

    test('POS USING CONBINATION ALL multiple payment debit and cash, then full return (tags : @dekstop-e2e-pos-discount_prroduct-smoke-parallel @pos_retur_payment  @posretur2 @posretur2staging)', async ({page})=>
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
    const promotion_perproduct = {promo_perproduct_value_1: '100', promo_perproduct_value_2: '0', promo_perproduct_value_3: '1000', promo_perproduct_value_4: '0'}
    const final_price_per_product = {final_price_product_1: '', final_price_product_2: '', final_price_product_3: '', final_price_product_4: ''}
    const sels_data = {name:'kuncoro'}
    const order_note = {note:''}
    const recipient_data = {type:'Regular', name:'Adi Wibowo', phone_number:'+6281281337228', email:'adi@hypefast.id', address:'Jln jalan jalan', city:'KOTA JAKARTA PUSAT', zip_code:'175815', notes:'oke order'}
    const payment_data = {sisa_pembayaran:'',scond_amount :'',first_amount :'1000000', status_order:'Order Selesai', reference :'1234567890', method:'Debit / Kartu Kredit, QRIS & Lainnya', spesific_payment1:'BCA', spesific_payment2:'Tunai', total_payment:'', no_order:'', payment_changes:'Rp 0'}
    const transaction_data = {no_order:'', payment_metode : '',recipient : '', total_product_order:'' }
    const retur_data = {qtt1:'7', total_value_retur1 : '', retur_code1 : '', qtt2:'2', total_value_retur2 : '', retur_code2 : '', qtt3:'1', total_value_retur3 : '', retur_code3 : '', qtt4:'1', total_value_retur4 : '', retur_code4 : '', total_retur_value : ''}
    test.slow();
    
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
    
    await pointOfSalesProductListpage.cashierCheckPriceAfterAturDiscountProduct(price_after_atur_discount_perproduct, promotion_perproduct, product_qtt)
    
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
   
    await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data, recipient_data)
    await pointOfSalesProductListpage.cashierGoToOrderList();
    await myOrderPage.cashierSearchOrder(transaction_data);
    await myOrderPage.cahierValidateListMultipleTransaction(transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product, promotion_perproduct, final_price_per_product)
    await myOrderPage.cashierGoToDetailTransaction();
    await myOrderPage.cashierValidateDetailTransactionUsingCashAndDebitPaymentMetode(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product);
    await myOrderPage.cashierCloseDetailPopupOrder();
    //RETUR
    await myOrderPage.cashierClickReturButton();
    await myOrderPage.CashierValidateDataMultipleProductInReturPopup(transaction_data, product, price_after_atur_discount_perproduct, product_qtt, final_price_per_product);

    await myOrderPage.cashierInputFullReturQttInReturFieldMultipleProducts(retur_data);

    await myOrderPage.cashierValidateFullReturMultipleProductsInPopupRetur(retur_data);
    await myOrderPage.cashierClickReturButtonInReturPopup();

    await myOrderPage.cashierValidatePartialReturSingleProductInSucessReturPopup(transaction_data,retur_data);
    await myOrderPage.cashierCloseReturSucessPopup();

    await myOrderPage.cashierGoToReturtab();
    await myOrderPage.cashierValidateResultOrderReturFullProduct(product,total_base_price_data_product, payment_data, base_price_data_product, retur_data, price_after_atur_discount_perproduct);
    await myOrderPage.cashierGoToDetailReturInformation()
    await myOrderPage.cashiervalidateReturFullproduct(base_price_data_product, product, total_base_price_data_product, retur_data)    
    await myOrderPage.cashierClosePopupRetur()
});

    test('POS retur single product using discount per product (tags : @dekstop-e2e-pos-discount_prroduct-smoke-parallel @pos_retur_payment  @posretur3 @posretur3staging)', async ({page})=>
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
    const promotion_perproduct = {promo_perproduct_value_1: '100', promo_perproduct_value_2: '0', promo_perproduct_value_3: '1000', promo_perproduct_value_4: '0'}
    const final_price_per_product = {final_price_product_1: '', final_price_product_2: '', final_price_product_3: '', final_price_product_4: ''}
    const promotion_and_discount_apply = {}
    const sels_data = {name:'kuncoro'}
    const order_note = {note:''}
    const recipient_data = {type:'Regular', name:'Adi Wibowo', phone_number:'+6281281337228', email:'adi@hypefast.id', address:'Jln jalan jalan', city:'KOTA JAKARTA PUSAT', zip_code:'175815', notes:'oke order'}
    const payment_data = {sisa_pembayaran:'',scond_amount :'',first_amount :'1000000',reference :'1234567890', method:'Debit / Kartu Kredit, QRIS & Lainnya', spesific_payment1:'BCA', spesific_payment2:'Tunai', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const transaction_data = {no_order:'', payment_metode : '',recipient : '', total_product_order:'' }
    const retur_data = {product_retur_name:'depan lx', qtt1:'1', total_value_retur1 : '', retur_code1 : '', product_retur_name2:'belakang gts', qtt2:'1', total_value_retur2 : '', retur_code2 : '', qtt3:'1', total_value_retur3 : '', retur_code3 : '', qtt4:'1', total_value_retur4 : '', retur_code4 : '', total_value_retur : '', totalValuePopUpRetur : '', total_retur_value : ''}
    const retur_data_2= {nominal_pengembalian_product_1: '', nominal_pengembalian_product_2: '', total_pengembalian: '', diskon_transaksi_return: '', store_credit: '', discounted_price_product_1: '', discounted_price_product_2: '', original_price_product_1: '', original_price_product_2: '', promo_perproduct_1: '', promo_perproduct_2: '', retur_product_name_1: '', retur_product_name_2: ''}
    test.slow();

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
    
    await pointOfSalesProductListpage.cashierCheckPriceAfterAturDiscountProduct(price_after_atur_discount_perproduct, promotion_perproduct, product_qtt)
    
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
   
    await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data, recipient_data)
    await pointOfSalesProductListpage.cashierGoToOrderList();
    await myOrderPage.cashierSearchOrder(transaction_data);
    await myOrderPage.cahierValidateListMultipleTransaction(transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product, promotion_perproduct, final_price_per_product)
    await myOrderPage.cashierGoToDetailTransaction(transaction_data);
    await myOrderPage.cashierValidateDetailTransactionUsingCashAndDebitPaymentMetode(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product);
    await myOrderPage.cashierCloseDetailPopupOrder();
    //RETUR
    await myOrderPage.cashierClickReturButton();
    await myOrderPage.cashierDoPartialRetur(retur_data);
    await myOrderPage.cashierDeleteUnReturProductFromList(retur_data);
    await myOrderPage.cashiervalidateReturPartialproductWithVoucher(retur_data);
    await myOrderPage.cashierClickReturButtonInReturPopup();
    await myOrderPage.cashierValidatePartialReturSingleProductInSucessReturPopup(transaction_data, retur_data);
    await myOrderPage.cashierCloseReturSucessPopup();
    await myOrderPage.cashierGoToReturtab();
    await myOrderPage.cashierValidateResultOrderReturPartialProduct(product,total_base_price_data_product, payment_data, base_price_data_product, retur_data, price_after_atur_discount_perproduct);
    await myOrderPage.cashierGoToDetailReturInformation()
    await myOrderPage.cashiervalidateReturFirstproduct(retur_data) 
    await myOrderPage.cashiervalidateReturSecondproduct(retur_data) 
    await myOrderPage.cashiervalidateReturDetails(base_price_data_product, product, total_base_price_data_product, retur_data) 
    await myOrderPage.cashierClosePopupRetur()
});

test('Customer get point from POS transaction (tags : @dekstop-e2e-pos-discount_prroduct-smoke-parallel @pos_loyalty_point @posretur4 @posretur4staging)', async ({page})=>
    {
        const account = {email:'melakapca@gmail.com', password:'masuk123'};
        const loyalty_url = { login:'https://luxcrime.loyalty.staging.melaka.io/login'}
        const UserData = {email : 'loyaltyautotiga@gmail.com', Password : 'masuk123'}
        const open_cashier_balance = '1000'
        const product = {product1:'Nona Rara Atasan Hijau'}
        const product_qtt = {product1:'1'}
       
        const PointData = {initial_point : '', after_claim_point : '', point_use : ''}
        const loyalty_point = {list_popup_loyalty_point:'', get_loyalty_point_value:'', total_point_after_transaction: '', total_point_after_retur: ''}
        const recipient_data = {type:'Regular', name:'loyalty auto tiga', name2:'Bambang Waluyo', phone_number:'+6289982101000', email:'loyaltyautotiga@gmail.com', address:'Jln jalan jalan', city:'KOTA JAKARTA PUSAT', zip_code:'175815', notes:'oke order'}
        const payment_data = {sisa_pembayaran:'',scond_amount :'',first_amount :'1000000',reference :'1234567890', method:'Debit / Kartu Kredit, QRIS & Lainnya', spesific_payment1:'BCA', spesific_payment2:'Tunai', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0', total_harus_bayar: ''}
        const transaction_data = {no_order:'', payment_metode : '',recipient : '', total_product_order:'' }
        
        const retur_data = {product_retur_name:'Nona Rara Atasan Hijau', qtt: '1', total_value_retur1 : '', retur_code1 : '', product_retur_name2:'belakang gts', qtt2:'1', total_value_retur2 : '', retur_code2 : '', qtt3:'1', total_value_retur3 : '', retur_code3 : '', qtt4:'1', total_value_retur4 : '', retur_code4 : '', total_value_retur : '', totalValuePopUpRetur : '', total_retur_value : ''}
        test.slow();

        await loyalty_Login.buyerGoToLoyaltyLoginPage(loyalty_url)
        await loyalty_Login.buyerLoginUsingValidEmail(UserData)
        await loyalty_MainPage.UserCheckInitialPointThatTheyHave(PointData)
        await loyalty_MainPage.userLogOut()

        // Go to login page
        await loginPage.goToPosLoginPage();
        // Login to POS
        await loginPage.loginWithValidEmailToPos(account.email, account.password);
        // Open cashier menu
        await pointOfSalesProductListpage.openCashier(open_cashier_balance);
        // serarch product and add product and set qtt
        await pointOfSalesProductListpage.cashierAddToCartProduct1(product);
        await pointOfSalesProductListpage.addQttProduct1(product_qtt);
        //Choose customer POS and do the transaction
        await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrderOnDesktopThatHavePoint(recipient_data, loyalty_point);
        await pointOfSalesProductListpage.cashierClickPilihPembayaran();
        await pointOfSalesProductListpage.cashierGetTotalHarusBayarInPopupPayment(payment_data);
        await pointOfSalesProductListpage.cashierChooicePaymentUsingCash(payment_data);
        await pointOfSalesProductListpage.cashierInputSinglePaymentTunaiUsingClickUangPasButton(payment_data);
        await pointOfSalesProductListpage.cashierClickSimpanButton(payment_data);
        await pointOfSalesProductListpage.cashierClickSelesaikanTransaksi()
        await pointOfSalesProductListpage.getpoinValidateSucessPopup(loyalty_point);
        //Validate calculation of points earned by customers
        await pointOfSalesProductListpage.validateCalculationOfPoint(payment_data, loyalty_point);
        
        await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data, recipient_data)
        
        await pointOfSalesProductListpage.cashierGoToOrderList();
        await myOrderPage.cashierSearchOrder(transaction_data);
        await myOrderPage.cashierGoToDetailTransaction();
        //Validate customer's point displayed in OMS
        await myOrderPage.cashierValidatePointInOMS(loyalty_point)
        
        await myOrderPage.cashierCloseDetailPopupOrder();
        await myOrderPage.goToKasirMenu();
        //Validate current total customer's point after transaction
        await pointOfSalesProductListpage.cashierSearchOtherCustomerName(recipient_data)
        await pointOfSalesProductListpage.cashierValidateTotalPointCustomer(recipient_data, loyalty_point); 
        await pointOfSalesProductListpage.cashierChooseCustomer();
        await pointOfSalesProductListpage.cashierClickInfoTambahan();
        await pointOfSalesProductListpage.cashierLogout();

        //Go to loyalty page to validate current total customer's point after transaction in loyalty main page and riwayat point page
        await loyalty_Login.buyerGoToLoyaltyLoginPage(loyalty_url)
        await loyalty_Login.buyerLoginUsingValidEmail(UserData)
        await loyalty_MainPage.buyerValidateTotalPointInLoyaltyPageAfterPosTransaction(loyalty_point)
        await loyaltyMainPage.goToRiwayatPoint()
        await loyalty_MainPage.buyerValidateRiwayatPointAfterPosTransaction(transaction_data, loyalty_point)
        await loyalty_MainPage.buyerClickBackButtonFromRiwayatPoint()

        await loyalty_MainPage.userLogOut()
        
        //Retur process
        // Go to login page
        await loginPage.goToPosLoginPage();
        // Login to POS
        await loginPage.loginWithValidEmailToPos(account.email, account.password);
        await pointOfSalesProductListpage.cashierGoToOrderList();
        await myOrderPage.cashierSearchOrder(transaction_data);
        await myOrderPage.cashierClickReturButton();

        await myOrderPage.cashierInputPartialReturQttInReturFieldSingleProduct(retur_data);
        await myOrderPage.cashierClickReturButtonInReturPopup();
        await myOrderPage.cashierCloseReturSucessPopup();
        
        await myOrderPage.goToKasirMenu();
        //Validate current total customer's point after return in POS
        await pointOfSalesProductListpage.cashierValidateTotalPointCustomerAfterFullRetur(recipient_data, loyalty_point); 

        await pointOfSalesProductListpage.cashierLogout();

        //Go to loyalty page to validate current total customer's point after return in loyalty main page and riwayat point page
        await loyalty_Login.buyerGoToLoyaltyLoginPage(loyalty_url)
        await loyalty_Login.buyerLoginUsingValidEmail(UserData)
        await loyalty_MainPage.buyerValidateTotalPointAfterPosFullReturn(loyalty_point, transaction_data)
    });

//POS Production
//Case 1
    test('POS retur buy 1 product and retur 1  product using promotion pembelian minimum  single payment cash (tags : @e2e-production-pos-desktop @dekstop-e2e-pos-discount_prroduct-production-parallel @pos_retur_payment @posretur1 @posretur1prod)', async ({page})=>
    {
        // include check get not get point because transaction not eligible when gwtet discount
        const account = {email:'zurasyarifah@gmail.com', password:'zuratesting123!'};
        const open_cashier_balance = '1000'
        const product = {product1:'Coffee Brown Sugar', product2:'z POS DisVou', product3:'depan lx', product4:'belakang gts'}
        const product_qtt = {product1:'3', product2:'2', product3:'1', product4:'1'}
        const base_price_data_product = {base_price_product1:'', base_price_product2:'', base_price_product3:'', base_price_product4:''}
        const total_base_price_data_product = {total_payment: '', total_base_price_product1:'', total_base_price_product2:'', total_base_price_product3:'', total_base_price_product4:'', cashier_preview_order_amount_value:''}
        const atur_discount_product = {percent:'5', nominal :'100', note: 'boleh lah'}
        const price_after_atur_discount_perproduct = {product1:'', product2:'', product3:'', product4:'', perproduct1:'', perproduct2:'', perproduct3:'', perproduct4:'',  total_belanja_after_add_qtt_and_discount_perproduct:''}
        const voucher = {voucher1 : 'NOMINALAUTO', voucher2:'AUTOPERSEN1'}
        const onthefly_discount = {percent:'5', nominal :'10000', note: ' cek onthefly '}
        const promotion_and_discount_apply = {}
        const sels_data = {name:'kuncoro'}
        const order_note = {note:''}
        const recipient_data = {type:'Regular', name:'Adi Wibowo', phone_number:'+6281281337228', email:'adi@hypefast.id', address:'Jln jalan jalan', city:'KOTA JAKARTA PUSAT', zip_code:'175815', notes:'oke order'}
        const payment_data = {reference :'1234567890', method:'Tunai', spesific_payment1:'', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0', total_harus_bayar: ''}
        const transaction_data = {no_order:'', payment_metode : '',recipient : '', total_product_order:'' }
        const retur_data = {qtt:'1', total_value_retur : '', retur_code : '', total_qtt_retur : ''}
        const split_payment_data = {Credit_retur:'', Tunai:''}


        // Go to login page
        await loginPage.goToPosproductionLoginPage();
        // Login to POS
        await loginPage.loginWithValidEmailToPos(account.email, account.password);
        // Open cashier menu
        await pointOfSalesProductListpage.openCashier(open_cashier_balance);
        // serarch product and add product and set qtt
        //product1
        await pointOfSalesProductListpage.cashierAddToCartProduct1(product);
        await pointOfSalesProductListpage.addQttProduct1(product_qtt);
        await pointOfSalesProductListpage.cashierValidatetotalPriceSingeProduct(total_base_price_data_product, base_price_data_product,product_qtt)
        await pointOfSalesProductListpage.cashierClickPilihPembayaran();
        await pointOfSalesProductListpage.cashierValidateTotalPembayaranInPopupPilihPayment(total_base_price_data_product);

        await pointOfSalesProductListpage.cashierChooicePaymentUsingCash(payment_data);
        await pointOfSalesProductListpage.cashierInputSinglePaymentTunaiUsingClickUangPasButton(payment_data);
        await pointOfSalesProductListpage.cashierClickSimpanButton(payment_data);

        await pointOfSalesProductListpage.cashierValidateSinglePaymentUsingTunai()
        await pointOfSalesProductListpage.cashierInputReference(payment_data)
        await pointOfSalesProductListpage.cashierClickSelesaikanTransaksi()

        await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data, recipient_data)
        await pointOfSalesProductListpage.cashierGoToOrderList();
        await myOrderPage.cashierSearchOrder(transaction_data);

        await myOrderPage.cashierValidateListOrdersingleProduct(product,total_base_price_data_product, payment_data);
        await myOrderPage.cashierGoToDetailTransaction();
        await myOrderPage.cashierValidateDetailOrdersingleProductWithNoPromotionAndDiscount(transaction_data,product,total_base_price_data_product, payment_data);
        await myOrderPage.cashierCloseDetailPopupOrder();

        await myOrderPage.cashierClickReturButton();
        await myOrderPage.CashierValidateDataSingleProductWithNoPromotionAndDiscountInReturPopup(transaction_data, product, base_price_data_product, product_qtt);

        await myOrderPage.cashierInputPartialReturQttInReturFieldSingleProduct(retur_data);
        await myOrderPage.cashierValidatePartialReturSingleProductInPopupRetur(retur_data, base_price_data_product);
        await myOrderPage.cashierClickReturButtonInReturPopup();

        await myOrderPage.cashierValidatePartialReturSingleProductInSucessReturPopup(transaction_data,retur_data);
        await myOrderPage.cashierCloseReturSucessPopup();

        await myOrderPage.cashierGoToReturtab();
        //await myOrderPage.cashierSearchReturOrder(transaction_data);
        //await myOrderPage.cashierValidateResultOrderSingleProduct();
        await myOrderPage.cashierValidateResultOrderReturSingleProduct(base_price_data_product, product,total_base_price_data_product, payment_data);
        await myOrderPage.cashierGoToDetailReturInformation()
        //await myOrderPage.cashierValidateDetailOrdersingleProductWithNoPromotionAndDiscount(transaction_data,product,total_base_price_data_product, payment_data);
        await myOrderPage.cashiervalidateReturSingleproduct(base_price_data_product)    
        await myOrderPage.cashierClosePopupRetur()
        await myOrderPage.goToCashierMenu()

        await pointOfSalesProductListpage.cashierAddToCartProduct1(product);
        await pointOfSalesProductListpage.addQttProduct1(product_qtt);
        await pointOfSalesProductListpage.cashierValidatetotalPriceSingeProduct(total_base_price_data_product, base_price_data_product,product_qtt)
        await pointOfSalesProductListpage.cashierClickPilihPembayaran();
        await pointOfSalesProductListpage.cashierValidateTotalPembayaranInPopupPilihPayment(total_base_price_data_product);

        await pointOfSalesProductListpage.cashierClickmasukNKodeKreditTokoButton()
        await pointOfSalesProductListpage.cashierInputCredit(retur_data)
        await pointOfSalesProductListpage.cashierValiateCreditTerpasang(retur_data)
        await pointOfSalesProductListpage.cashierApplyCredit()
        await pointOfSalesProductListpage.cashierChooicePaymentUsingCash(payment_data);
        await pointOfSalesProductListpage.cashierInputSinglePaymentTunaiUsingClickUangPasButton(payment_data);
        await pointOfSalesProductListpage.cashierClickSimpanButton(payment_data);

        await pointOfSalesProductListpage.cashierValidateTotalPembayarantUsingCreditAndTunai(split_payment_data, total_base_price_data_product, retur_data);

        await pointOfSalesProductListpage.cashierInputReference(payment_data)
        await pointOfSalesProductListpage.cashierClickSelesaikanTransaksi()

        await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data, recipient_data)
        await pointOfSalesProductListpage.cashierGoToOrderList();
        await myOrderPage.cashierSearchOrder(transaction_data);

        await myOrderPage.cashierValidateListOrdersingleProduct(product,total_base_price_data_product, payment_data);
        await myOrderPage.cashierGoToDetailTransaction();
        await myOrderPage.cashierValidateDetailTransactionUsingCreditAndCasPaymentMetodeSingleProduct(split_payment_data,transaction_data,product,total_base_price_data_product, payment_data);
        await myOrderPage.cashierCloseDetailPopupOrder();
        });    

    //CASE 2
    test('POS USING CONBINATION ALL multiple payment debit and cash (tags : @dekstop-e2e-pos-discount_prroduct-production-parallel @pos_retur_payment  @posretur2 @posretur2prod @e2e-production-pos-desktop)', async ({page})=>
        {
            // include check get not get point because transaction not eligible when get discount
            const account = {email:'zurasyarifah@gmail.com', password:'zuratesting123!'};
            const open_cashier_balance = '1000'
            const product = {product1:'Americano - Ice', product2:'Chocolate - Ice', product3:'Cappuccino - Ice', product4:'Ice Matcha Latte'}
            const product_qtt = {product1:'7', product2:'2', product3:'1', product4:'1'}
            const base_price_data_product = {base_price_product1:'', base_price_product2:'', base_price_product3:'', base_price_product4:''}
            const total_base_price_data_product = {total_payment: '', total_base_price_product1:'', total_base_price_product2:'', total_base_price_product3:'', total_base_price_product4:'', cashier_preview_order_amount_value:''}
            const atur_discount_product = {percent:'5', nominal :'100', note: 'boleh lah'}
            const price_after_atur_discount_perproduct = {product1:'', product2:'', product3:'', product4:'', perproduct1:'', perproduct2:'', perproduct3:'', perproduct4:'',  total_belanja_after_add_qtt_and_discount_perproduct:''}
            const voucher = {voucher1 : 'NOMINALAUTO', voucher2:'AUTOPERSEN1'}
            const onthefly_discount = {percent:'5', nominal :'10000', note: ' cek onthefly '}
            const promotion_perproduct = {promo_perproduct_value_1: '100', promo_perproduct_value_2: '0', promo_perproduct_value_3: '5000', promo_perproduct_value_4: '0'}
            const promotion_and_discount_apply = {}
            const sels_data = {name:'kuncoro'}
            const order_note = {note:''}
            const recipient_data = {type:'Regular', name:'Adi Wibowo', phone_number:'+6281281337228', email:'adi@hypefast.id', address:'Jln jalan jalan', city:'KOTA JAKARTA PUSAT', zip_code:'175815', notes:'oke order'}
            const payment_data = {sisa_pembayaran:'',scond_amount :'',first_amount :'100000',reference :'1234567890', method:'Debit / Kartu Kredit, QRIS & Lainnya', spesific_payment1:'BCA', spesific_payment2:'Tunai', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
            const transaction_data = {no_order:'', payment_metode : '',recipient : '', total_product_order:'' }
            const order_list = {product_name_1: '', product_name_2: '', product_name_3: '', product_name_4: '', product_variant_price_1: '', product_variant_price_2: '', product_variant_price_3: '', product_variant_price_4: '', product_price_1: '', product_price_2: '', product_price_3: '', product_price_4: '', product_variant_name_1: '', product_variant_name_2: '', product_variant_name_3: '', product_variant_name_4:''}
            const retur_list = {product_name_1: 'Chocolate - Ice', product_name_2: 'Cappuccino - Ice', product_name_3: 'Ice Matcha Latte', product_name_4: 'Americano - Ice'}
            const retur_data = {qtt1:'7', total_value_retur1 : '', retur_code1 : '', qtt2:'1', total_value_retur2 : '', retur_code2 : '', qtt3:'2', total_value_retur3 : '', retur_code3 : '', qtt4:'1', total_value_retur4 : '', retur_code4 : '', total_retur_value : ''}
            const retur_data_2= {nominal_pengembalian_product_1: '', nominal_pengembalian_product_2: '', nominal_pengembalian_product_3: '', nominal_pengembalian_product_4: '', total_pengembalian: '', diskon_transaksi_return: '', store_credit: '', discounted_price_product_1: '', discounted_price_product_2: '', discounted_price_product_3: '', discounted_price_product_4: '', original_price_product_1: '90000', original_price_product_2: '', original_price_product_3: '', original_price_product_4: '', promo_perproduct_1: '', promo_perproduct_2: '', promo_perproduct_3: '', promo_perproduct_4: '', retur_product_name_1: '', retur_product_name_2: '', retur_product_name_3: '', retur_product_name_4: ''}
            test.slow();
            
            // Go to login page
            await loginPage.goToPosproductionLoginPage();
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

            await pointOfSalesProductListpage.cashierCheckPriceAfterAturDiscountProduct(price_after_atur_discount_perproduct, promotion_perproduct, product_qtt)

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

            await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data, recipient_data)
            await pointOfSalesProductListpage.cashierGoToOrderList();
            await myOrderPage.cashierSearchOrder(transaction_data);
            await myOrderPage.cashierValidateFirstProductInOrderList(transaction_data, order_list);
            await myOrderPage.cahierValidateSecondProductInOrderList(transaction_data, order_list);
            await myOrderPage.cahierValidateThirdProductInOrderList(order_list, transaction_data);
            await myOrderPage.cahierValidateFourthProductInOrderList(transaction_data, order_list);
            await myOrderPage.cashierGoToDetailTransaction();
            await myOrderPage.cashierValidateDetailTransactionUsingCashAndDebitPaymentMetodeProd(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product);
            
            await myOrderPage.cashierCloseDetailPopupOrder();
            // //RETUR
            await myOrderPage.cashierClickReturButton();
            //await myOrderPage.CashierValidateDataMultipleProductInReturPopup(transaction_data, product, price_after_atur_discount_perproduct, product_qtt);
            await myOrderPage.cashierInputFullReturQttInReturFieldMultipleProducts(retur_data);
            await myOrderPage.cashierValidateFirstProductReturOnPopUpRetur(retur_data, order_list, retur_data_2);
            await myOrderPage.cashierValidateSecondProductReturOnPopUpRetur(retur_data, order_list, retur_data_2);
            await myOrderPage.cashierValidateThirdProductReturOnPopUpRetur(retur_data, order_list, retur_data_2);
            await myOrderPage.cashierValidateFourthProductReturOnPopUpRetur(retur_data, order_list, retur_data_2);
            await myOrderPage.cashierValidateTotalPengembalianFourProductsInPopUpRetur(retur_data, retur_data_2)
            await myOrderPage.cashierClickReturButtonInReturPopup();
            await myOrderPage.cashierValidatePopUpReturSuccess(transaction_data, retur_data_2);
            await myOrderPage.cashierCloseReturSucessPopup();
            await myOrderPage.cashierGoToReturtab();
            await myOrderPage.cashierValidateFirstProductInReturList(retur_data_2, retur_data, order_list, retur_list);
            await myOrderPage.cashierValidateSecondProductInReturList(retur_data_2, retur_data, order_list, retur_list);
            await myOrderPage.cashierValidateThirdProductInReturList(retur_data_2, retur_data, order_list, retur_list);
            await myOrderPage.cashierValidateFourthProductInReturList(retur_data_2, retur_data, order_list, retur_list);
            await myOrderPage.cashierValidateTotalPengembalianInReturList(retur_data_2);
            await myOrderPage.cashierGoToDetailReturInformation()
            await myOrderPage.cashierValidateFirstProductReturDetails(retur_data_2) 
            await myOrderPage.cashierValidateSecondProductReturDetails(retur_data_2) 
            await myOrderPage.cashierValidateThirdProductReturDetails(retur_data_2) 
            await myOrderPage.cashierValidateFourthProductReturDetails(retur_data_2) 
            await myOrderPage.cashierValidateDiskonTransaksiReturDetails(retur_data, retur_data_2)
            await myOrderPage.cashierValidateTotalReturInReturDetails(retur_data_2)
            await myOrderPage.cashierClosePopupRetur()
        });

// CASE 3
    test('POS retur single product using discount per product (tags : @dekstop-e2e-pos-discount_prroduct-production-parallel @pos_retur_payment @posretur3prod @e2e-production-pos-desktop)', async ({page})=>
        {
            // include check get not get point because transaction not eligible when get discount
            const account = {email:'zurasyarifah@gmail.com', password:'zuratesting123!'};
            const open_cashier_balance = '1000'
            const product = {product1:'Americano - Ice', product2:'Chocolate - Ice', product3:'Cappuccino - Ice', product4:'Ice Matcha Latte'}
            const product_qtt = {product1:'7', product2:'2', product3:'1', product4:'1'}
            const base_price_data_product = {base_price_product1:'', base_price_product2:'', base_price_product3:'', base_price_product4:''}
            const total_base_price_data_product = {total_payment: '', total_base_price_product1:'', total_base_price_product2:'', total_base_price_product3:'', total_base_price_product4:'', cashier_preview_order_amount_value:''}
            const atur_discount_product = {percent:'5', nominal :'100', note: 'boleh lah'}
            const price_after_atur_discount_perproduct = {product1:'', product2:'', product3:'', product4:'', perproduct1:'', perproduct2:'', perproduct3:'', perproduct4:'',  total_belanja_after_add_qtt_and_discount_perproduct:''}
            const voucher = {voucher1 : 'NOMINALAUTO', voucher2:'AUTOPERSEN1'}
            const onthefly_discount = {percent:'5', nominal :'10000', note: ' cek onthefly '}
            const promotion_perproduct = {promo_perproduct_value_1: '100', promo_perproduct_value_2: '0', promo_perproduct_value_3: '1000', promo_perproduct_value_4: '0'}
            const promotion_and_discount_apply = {}
            const sels_data = {name:'kuncoro'}
            const order_note = {note:''}
            const recipient_data = {type:'Regular', name:'Adi Wibowo', phone_number:'+6281281337228', email:'adi@hypefast.id', address:'Jln jalan jalan', city:'KOTA JAKARTA PUSAT', zip_code:'175815', notes:'oke order'}
            const payment_data = {sisa_pembayaran:'',scond_amount :'',first_amount :'100000',reference :'1234567890', method:'Debit / Kartu Kredit, QRIS & Lainnya', spesific_payment1:'BCA', spesific_payment2:'Tunai', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
            const transaction_data = {no_order:'', payment_metode : '',recipient : '', total_product_order:'', total_price_per_product_1: '', total_price_per_product_2: '', total_price_per_product_3: '', total_price_per_product_4: '', store_name: 'Toko Zura Testing'}
            const order_list = {product_name_1: '', product_name_2: '', product_name_3: '', product_name_4: '', product_variant_price_1: '', product_variant_price_2: '', product_variant_price_3: '', product_variant_price_4: ''}
            const retur_list = {product_retur_name_1: '', product_retur_name_2: '', product_retur_price_1: '', product_retur_price_2: ''}
            const retur_data = {product_retur_name:'Chocolate - Ice', qtt1:'1', total_value_retur1 : '', retur_code1 : '', product_retur_name2:'Cappuccino - Ice', qtt2:'1', total_value_retur2 : '', retur_code2 : '', qtt3:'1', total_value_retur3 : '', retur_code3 : '', qtt4:'1', total_value_retur4 : '', retur_code4 : '', total_value_retur : '', totalValuePopUpRetur : '', total_retur_value : '', total_qtt_diretur : '', return_price_product_1:''}
            const retur_data_2= {nominal_pengembalian_product_1: '', nominal_pengembalian_product_2: '', total_pengembalian: '', diskon_transaksi_return: '', store_credit: '', discounted_price_product_1: '', discounted_price_product_2: '', original_price_product_1: '', original_price_product_2: '', promo_perproduct_1: '', promo_perproduct_2: '', retur_product_name_1: '', retur_product_name_2: ''}
            test.slow();
        
            // Go to login page
            await loginPage.goToPosproductionLoginPage();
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
            
            await pointOfSalesProductListpage.cashierCheckPriceAfterAturDiscountProduct(price_after_atur_discount_perproduct, promotion_perproduct, product_qtt)
            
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
            
            await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data, recipient_data)
            await pointOfSalesProductListpage.cashierGoToOrderList();
            await myOrderPage.cashierSearchOrder(transaction_data);
            await myOrderPage.cahierValidateOrderInListTransaction(transaction_data, payment_data);
            await myOrderPage.cashierValidateFirstProductInOrderList(transaction_data, order_list);
            await myOrderPage.cahierValidateSecondProductInOrderList(transaction_data, order_list);
            await myOrderPage.cahierValidateThirdProductInOrderList(transaction_data, order_list);
            await myOrderPage.cahierValidateFourthProductInOrderList(transaction_data, order_list);
            await myOrderPage.cashierGoToDetailTransaction(transaction_data);
            await myOrderPage.cashierValidateOrderDetailsOnProd(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product);
            await myOrderPage.cashierValidateDetailTransactionUsingCashAndDebitPaymentMetodeProd(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product);
            await myOrderPage.cashierCloseDetailPopupOrder();
            //RETUR
            await myOrderPage.cashierClickReturButton();
            await myOrderPage.cashierDoPartialRetur(retur_data);
            await myOrderPage.cashierDeleteUnReturProductFromList(retur_data);
            await myOrderPage.cashierValidateFirstProductReturOnPopUpRetur(retur_data, order_list, retur_data_2);
            await myOrderPage.cashierValidateSecondProductReturOnPopUpRetur(retur_data, order_list, retur_data_2);
            await myOrderPage.cashierValidateDiskonTransaksiInPopUpRetur(retur_data, retur_data_2)
            await myOrderPage.cashierValidateTotalReturInPopUpRetur(retur_data_2)
            await myOrderPage.cashierClickReturButtonInReturPopup();
            await myOrderPage.cashierValidatePopUpReturSuccess(transaction_data, retur_data_2);
            await myOrderPage.cashierCloseReturSucessPopup();
            await myOrderPage.cashierGoToReturtab();
            await myOrderPage.cashierValidateFirstProductInReturList(retur_data_2, retur_data, order_list, retur_list);
            await myOrderPage.cashierValidateSecondProductInReturList(retur_data_2, retur_data, order_list, retur_list);
            await myOrderPage.cashierValidateTotalPengembalianInReturList(retur_data_2);
            await myOrderPage.cashierGoToDetailReturInformation()
            await myOrderPage.cashierValidateFirstProductReturDetails(retur_data_2) 
            await myOrderPage.cashierValidateSecondProductReturDetails(retur_data_2)
            await myOrderPage.cashierValidateDiskonTransaksiReturDetails(retur_data, retur_data_2)
            await myOrderPage.cashierValidateTotalReturInReturDetails(retur_data_2)
            await myOrderPage.cashierClosePopupRetur()
        });

    test('Customer get point from POS transaction in production (tags : @prod-pipeline-test @dekstop-e2e-pos-discount_prroduct-production-parallel @pos_loyalty_point_prod @posretur4 @posretur4prod)', async ({page})=>
        {
            const account = {email:'sdet-production-a@hypefast.id', password:'Testingprod123!'}
            const loyalty_url = { login:'https://tokosdet.loyalty.melaka.app/'}
            const UserData = {email : 'loyaltyautoprod2@gmail.com', Password : 'masuk123'}
            const open_cashier_balance = '1000'
            const product = {product1:'Nona Orange'}
            const product_qtt = {product1:'3'}
            
            const PointData = {initial_point : '', after_claim_point : '', point_use : ''}
            const loyalty_point = {list_popup_loyalty_point:'', get_loyalty_point_value:'', total_point_after_transaction: '', total_point_after_retur: ''}
            const recipient_data = {type:'Regular', name:'Loyalty Auto Prod 2', name2:'Catalog Buyer', phone_number:'+6281410635349', email:'loyaltyautoprod2@gmail.com', address:'Jln jalan jalan', city:'KOTA JAKARTA PUSAT', zip_code:'175815', notes:'oke order'}
            const payment_data = {sisa_pembayaran:'',scond_amount :'',first_amount :'1000000',reference :'1234567890', method:'Debit / Kartu Kredit, QRIS & Lainnya', spesific_payment1:'BCA', spesific_payment2:'Tunai', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0', total_harus_bayar: ''}
            const transaction_data = {no_order:'', payment_metode : '',recipient : '', total_product_order:'' }
            
            const retur_data = {product_retur_name:'Nona Orange', qtt:'3', total_value_retur1 : '', retur_code1 : '', product_retur_name2:'belakang gts', qtt2:'1', total_value_retur2 : '', retur_code2 : '', qtt3:'1', total_value_retur3 : '', retur_code3 : '', qtt4:'1', total_value_retur4 : '', retur_code4 : '', total_value_retur : '', totalValuePopUpRetur : '', total_retur_value : ''}
            test.slow();

            await loyalty_Login.buyerGoToLoyaltyLoginPage(loyalty_url)
            await loyalty_Login.buyerLoginUsingValidEmail(UserData)
            await loyalty_MainPage.UserCheckInitialPointThatTheyHave(PointData)
            await loyalty_MainPage.userLogOut()

            // Go to login page
            await loginPage.goToPosproductionLoginPage();
            // Login to POS
            await loginPage.loginWithValidEmailToPos(account.email, account.password);
            // Open cashier menu
            await pointOfSalesProductListpage.openCashier(open_cashier_balance);
            // serarch product and add product and set qtt
            await pointOfSalesProductListpage.cashierAddToCartProduct1(product);
            await pointOfSalesProductListpage.addQttProduct1(product_qtt);
            //Choose customer POS and do the transaction
            await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrderOnDesktopThatHavePoint(recipient_data, loyalty_point);
            await pointOfSalesProductListpage.cashierClickPilihPembayaran();
            await pointOfSalesProductListpage.cashierGetTotalHarusBayarInPopupPayment(payment_data);
            await pointOfSalesProductListpage.cashierChooicePaymentUsingCash(payment_data);
            await pointOfSalesProductListpage.cashierInputSinglePaymentTunaiUsingClickUangPasButton(payment_data);
            await pointOfSalesProductListpage.cashierClickSimpanButton(payment_data);
            await pointOfSalesProductListpage.cashierClickSelesaikanTransaksi()
            await pointOfSalesProductListpage.getpoinValidateSucessPopup(loyalty_point);
            //Validate calculation of points earned by customers
            await pointOfSalesProductListpage.validateCalculationOfPoint(payment_data, loyalty_point);
            
            await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data, recipient_data)
            
            await pointOfSalesProductListpage.cashierGoToOrderList();
            await myOrderPage.cashierSearchOrder(transaction_data);
            await myOrderPage.cashierGoToDetailTransaction();
            //Validate customer's point displayed in OMS
            await myOrderPage.cashierValidatePointInOMS(loyalty_point)
            
            await myOrderPage.cashierCloseDetailPopupOrder();
            await myOrderPage.goToKasirMenu();
            //Validate current total customer's point after transaction
            await pointOfSalesProductListpage.cashierSearchOtherCustomerName(recipient_data)
            await pointOfSalesProductListpage.cashierValidateTotalPointCustomer(recipient_data, loyalty_point); 
            await pointOfSalesProductListpage.cashierChooseCustomer();
            await pointOfSalesProductListpage.cashierClickInfoTambahan();
            await pointOfSalesProductListpage.cashierLogout();

            //Go to loyalty page to validate current total customer's point after transaction in loyalty main page and riwayat point page
            await loyalty_Login.buyerGoToLoyaltyLoginPage(loyalty_url)
            await loyalty_Login.buyerLoginUsingValidEmail(UserData)
            await loyalty_MainPage.buyerValidateTotalPointInLoyaltyPageAfterPosTransaction(loyalty_point)
            await loyaltyMainPage.goToRiwayatPoint()
            await loyalty_MainPage.buyerValidateRiwayatPointAfterPosTransaction(transaction_data, loyalty_point)
            await loyalty_MainPage.buyerClickBackButtonFromRiwayatPoint()

            await loyalty_MainPage.userLogOut()
        
            //Retur process
            // Go to login page
            await loginPage.goToPosLoginPage();
            // Login to POS
            await loginPage.loginWithValidEmailToPos(account.email, account.password);
            await pointOfSalesProductListpage.cashierGoToOrderList();
            await myOrderPage.cashierSearchOrder(transaction_data);
            await myOrderPage.cashierClickReturButton();
    
            await myOrderPage.cashierInputPartialReturQttInReturFieldSingleProduct(retur_data);
            await myOrderPage.cashierClickReturButtonInReturPopup();
            await myOrderPage.cashierCloseReturSucessPopup();
            
            await myOrderPage.goToKasirMenu();
            //Validate current total customer's point after return in POS
            await pointOfSalesProductListpage.cashierValidateTotalPointCustomerAfterFullRetur(recipient_data, loyalty_point); 
    
            await pointOfSalesProductListpage.cashierLogout();
    
            //Go to loyalty page to validate current total customer's point after return in loyalty main page and riwayat point page
            await loyalty_Login.buyerGoToLoyaltyLoginPage(loyalty_url)
            await loyalty_Login.buyerLoginUsingValidEmail(UserData)
            await loyalty_MainPage.buyerValidateTotalPointAfterPosFullReturn(loyalty_point, transaction_data)
        });
            
// Order
test('test scenario(tags: @xxxx )', async({page})=>{
    const account = {email:'zurasyarifah@gmail.com', password:'zuratesting123!'};
    const open_cashier_balance = '1000'
    const product = {product1:'Americano - Ice', product2:'Chocolate - Ice', product3:'Cappuccino - Ice', product4:'Ice Matcha Latte'}
    const product_qtt = {product1:'7', product2:'2', product3:'1', product4:'1'}
    const base_price_data_product = {base_price_product1:'', base_price_product2:'', base_price_product3:'', base_price_product4:''}
    const total_base_price_data_product = {total_payment: '', total_base_price_product1:'', total_base_price_product2:'', total_base_price_product3:'', total_base_price_product4:'', cashier_preview_order_amount_value:''}
    const atur_discount_product = {percent:'5', nominal :'100', note: 'boleh lah'}
    const price_after_atur_discount_perproduct = {product1:'', product2:'', product3:'', product4:'', perproduct1:'', perproduct2:'', perproduct3:'', perproduct4:'',  total_belanja_after_add_qtt_and_discount_perproduct:''}
    const voucher = {voucher1 : 'NOMINALAUTO', voucher2:'AUTOPERSEN1'}
    const onthefly_discount = {percent:'5', nominal :'10000', note: ' cek onthefly '}
    const promotion_and_discount_apply = {}
    const sels_data = {name:'kuncoro'}
    const order_note = {note:''}
    const recipient_data = {type:'Regular', name:'Adi Wibowo', phone_number:'+6281281337228', email:'adi@hypefast.id', address:'Jln jalan jalan', city:'KOTA JAKARTA PUSAT', zip_code:'175815', notes:'oke order'}
    const payment_data = {sisa_pembayaran:'',scond_amount :'',first_amount :'100000',reference :'1234567890', method:'Debit / Kartu Kredit, QRIS & Lainnya', spesific_payment1:'BCA', spesific_payment2:'Tunai', total_payment:'278506', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const transaction_data = {no_order:'E7552675-936F-4E46-A506-4D1189DD7E37', payment_metode : '',recipient : '', total_product_order:'', total_price_per_product_1: '', total_price_per_product_2: '', total_price_per_product_3: '', total_price_per_product_4: '', store_name: 'Toko Zura Testing'}
    const retur_data = {product_retur_name:'Cappuccino - Ice', qtt1:'1', total_value_retur1 : '', retur_code1 : '', product_retur_name2:'Cappuccino - Hot', qtt2:'1', total_value_retur2 : '', retur_code2 : '', qtt3:'1', total_value_retur3 : '', retur_code3 : '', qtt4:'1', total_value_retur4 : '', retur_code4 : '', total_value_retur : '', totalValuePopUpRetur : '', total_retur_value : ''}
    const order_list = {product_name_1:'', product_name_2:'', product_name_3:'', product_name_4:''}

    // Go to login page
    await loginPage.goToPosLoginPage();
    // Login to POS
    await loginPage.loginWithValidEmailToPos(account.email, account.password);
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // serarch product and add product and set qtt

    await pointOfSalesProductListpage.cashierGoToOrderList();
    await myOrderPage.cashierSearchOrder(transaction_data);
    await myOrderPage.cahierValidateOrderInListTransaction(transaction_data, payment_data);
    await myOrderPage.cashierValidateFirstProductInOrderList(transaction_data, order_list);
    // await myOrderPage.cahierValidateSecondProductInOrderList(transaction_data);
    // await myOrderPage.cahierValidateThirdProductInOrderList(transaction_data);
    // await myOrderPage.cahierValidateFourthProductInOrderList(transaction_data);
    await myOrderPage.cashierGoToDetailTransaction(transaction_data);
    //await myOrderPage.cashierValidateOrderDetailsOnProd(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product);
    await myOrderPage.cashierValidateDetailTransactionUsingCashAndDebitPaymentMetodeProd(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product);
    //await myOrderPage.cashierValidateFirstProductInOrderDetailsOnProd(order_list);

}  );
        