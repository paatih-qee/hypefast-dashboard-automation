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
    const payment_data = {reference :'1234567890', method:'Tunai', spesific_payment1:'', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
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

    await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data)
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

    await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data)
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
    const sels_data = {name:'kuncoro'}
    const order_note = {note:''}
    const recipient_data = {type:'Regular', name:'Adi Wibowo', phone_number:'+6281281337228', email:'adi@hypefast.id', address:'Jln jalan jalan', city:'KOTA JAKARTA PUSAT', zip_code:'175815', notes:'oke order'}
    const payment_data = {sisa_pembayaran:'',scond_amount :'',first_amount :'1000000', status_order:'Order Selesai', reference :'1234567890', method:'Debit / Kartu Kredit, QRIS & Lainnya', spesific_payment1:'BCA', spesific_payment2:'Tunai', total_payment:'', no_order:'', payment_changes:'Rp 0'}
    const transaction_data = {no_order:'', payment_metode : '',recipient : '', total_product_order:'' }
    const retur_data = {qtt1:'7', total_value_retur1 : '', retur_code1 : '', qtt2:'2', total_value_retur2 : '', retur_code2 : '', qtt3:'1', total_value_retur3 : '', retur_code3 : '', qtt4:'1', total_value_retur4 : '', retur_code4 : '', total_retur_value : ''}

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
    await myOrderPage.cashierGoToDetailTransaction();
    await myOrderPage.cashierValidateDetailTransactionUsingCashAndDebitPaymentMetode(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product);
    await myOrderPage.cashierCloseDetailPopupOrder();
    //RETUR
    await myOrderPage.cashierClickReturButton();
    await myOrderPage.CashierValidateDataMultipleProductInReturPopup(transaction_data, product, price_after_atur_discount_perproduct, product_qtt);

    await myOrderPage.cashierInputFullReturQttInReturFieldMultipleProducts(retur_data);

    await myOrderPage.cashierValidateFullReturMultipleProductsInPopupRetur(retur_data);
    await myOrderPage.cashierClickReturButtonInReturPopup();

    await myOrderPage.cashierValidatePartialReturSingleProductInSucessReturPopup(transaction_data,retur_data);
    await myOrderPage.cashierCloseReturSucessPopup();

    await myOrderPage.cashierGoToReturtab();
    //await myOrderPage.cashierSearchReturOrder(transaction_data);
    //await myOrderPage.cashierValidateResultOrderSingleProduct();
    await myOrderPage.cashierValidateResultOrderReturFullProduct(product,total_base_price_data_product, payment_data, base_price_data_product, retur_data, price_after_atur_discount_perproduct);
    await myOrderPage.cashierGoToDetailReturInformation()
   //await myOrderPage.cashierValidateDetailOrdersingleProductWithNoPromotionAndDiscount(transaction_data,product,total_base_price_data_product, payment_data);
    //await myOrderPage.cashierCheckSingleReturDataInPopupDetailPesananRetur(product,retur_data)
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


//POS Production
//Case 1
    test('POS retur buy 1 product and retur 1  product using promotion pembelian minimum  single payment cash (tags : @dekstop-e2e-pos-discount_prroduct-production-parallel @pos_retur_payment @posretur1 @posretur1prod)', async ({page})=>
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
        const payment_data = {reference :'1234567890', method:'Tunai', spesific_payment1:'', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
        const transaction_data = {no_order:'', payment_metode : '',recipient : '', total_product_order:'' }
        const retur_data = {qtt:'1', total_value_retur : '', retur_code : '', total_qtt_retur : ''}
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

        await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data)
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

        await pointOfSalesProductListpage.cashierSeeSuccessTransactionPopup(transaction_data)
        await pointOfSalesProductListpage.cashierGoToOrderList();
        await myOrderPage.cashierSearchOrder(transaction_data);

        await myOrderPage.cashierValidateListOrdersingleProduct(product,total_base_price_data_product, payment_data);
        await myOrderPage.cashierGoToDetailTransaction();
        await myOrderPage.cashierValidateDetailTransactionUsingCreditAndCasPaymentMetodeSingleProduct(split_payment_data,transaction_data,product,total_base_price_data_product, payment_data);
        await myOrderPage.cashierCloseDetailPopupOrder();
        });    

    //CASE 2
    test('POS USING CONBINATION ALL multiple payment debit and cash (tags : @dekstop-e2e-pos-discount_prroduct-production-parallel @pos_retur_payment  @posretur2 @posretur2prod)', async ({page})=>
        {
            // include check get not get point because transaction not eligible when get discount
            const account = {email:'zurasyarifah@gmail.com', password:'zuratesting123!'};
            const open_cashier_balance = '1000'
            const product = {product1:'Americano - Ice', product2:'Cappuccino - Hot', product3:'Cappuccino - Ice', product4:'Chocolate - Ice'}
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
            const payment_data = {sisa_pembayaran:'',scond_amount :'',first_amount :'100000',reference :'1234567890', method:'Debit / Kartu Kredit, QRIS & Lainnya', spesific_payment1:'BCA', spesific_payment2:'Tunai', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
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
            await myOrderPage.cahierValidateListMultipleTransactionProduction(transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product)
            await myOrderPage.cashierGoToDetailTransaction();
            await myOrderPage.cashierValidateDetailTransactionUsingCashAndDebitPaymentMetodeProd(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product);
            });

// CASE 3
    test('POS retur single product using discount per product (tags : @dekstop-e2e-pos-discount_prroduct-production-parallel @pos_retur_payment @posretur3prod)', async ({page})=>
        {
            // include check get not get point because transaction not eligible when get discount
            const account = {email:'zurasyarifah@gmail.com', password:'zuratesting123!'};
            const open_cashier_balance = '1000'
            const product = {product1:'Americano - Ice', product2:'Cappuccino - Hot', product3:'Cappuccino - Ice', product4:'Chocolate - Ice'}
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
            const payment_data = {sisa_pembayaran:'',scond_amount :'',first_amount :'100000',reference :'1234567890', method:'Debit / Kartu Kredit, QRIS & Lainnya', spesific_payment1:'BCA', spesific_payment2:'Tunai', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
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
            await myOrderPage.cahierValidateListMultipleTransactionProduction(transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product)
            await myOrderPage.cashierGoToDetailTransaction(transaction_data);
            await myOrderPage.cashierValidateDetailTransactionUsingCashAndDebitPaymentMetodeProd(onthefly_discount, payment_data, transaction_data, price_after_atur_discount_perproduct, total_base_price_data_product);
            });