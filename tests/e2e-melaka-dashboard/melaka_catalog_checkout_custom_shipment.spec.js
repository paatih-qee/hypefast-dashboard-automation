const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

let saaSDashboard, loginPage, homePage,melakaCatalogPromotionPage, melakaCatalogPromotionCreatePage, melakaCatalogPromotionBuyerPage,
melakaCatalogPromotionBuyerCheckoutPage, melakaCatalogPromotionBuyerPaymentPage, myOrderPage, env, melakaCatalogBuyerDeliveryInfoPage,
melakaCatalogBuyerShippingInfoPage, xenditPage, melakaCatalogBuyerPaymentInfoPage, melakaCatalogBuyerOrderTrackingPage, topPage, melakaCatalogOrderConfirmationPage, melakaCatalogPromotionOrderSuccess

test.describe.configure({ mode: 'parallel' });

//paralel
//staging only
//testnya bayu bisa palarel
//dekstop only
//flakyless
//@e2e-catalog-checkout-support-brand-dekstop-staging-paralel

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
    melakaCatalogBuyerPaymentInfoPage = saaSDashboard.getMelakaCatalogBuyerPaymentInfoPage();
    melakaCatalogBuyerOrderTrackingPage = saaSDashboard.getMelakaCatalogBuyerOrderTrackingPage();
    melakaCatalogPromotionOrderSuccess = saaSDashboard.getMelakaCatalogPromotionOrderSuccess()
    myOrderPage = saaSDashboard.getMyOrderPage();
    xenditPage = saaSDashboard.getXenditPage();
    topPage = saaSDashboard.getTermsOfPaymentPage();
    melakaCatalogOrderConfirmationPage = saaSDashboard.getMelakaCatalogOrderConfirmationPage();
    env = process.env.ENV;
});

// catalog distribution cases
test('Validate available salesperson list when checkout catalog ( tags: @melaka-catalog-ds-multi-nigtly)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5142-catalog-manual-auto'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Catalog Manual Auto', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const salesperson = ['Abu Ubaidillah','Heidi Chambers','Asnawi','Egy','Sudirman','Mandra','Azis']

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.validateSalespersonNameList(salesperson);
});

test('Validate no salesperson list when checkout catalog ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const salesperson = ''

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.validateNoSalespersonList();
});

test('Validate salesperson selections ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const salesperson = ''

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputSalesperson(salesperson);
    await melakaCatalogBuyerDeliveryInfoPage.inputSalesperson('Tanpa Sales');
});

test('Validate buyer select no shipment when checkout catalog ( tags: @melaka-catalog-ds-multi-nigtly )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5142-catalog-manual-auto'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Catalog Manual Auto', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('No Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultNoShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
});

test('Validate buyer select manual shipment when checkout catalog ( tags: @melaka-catalog-ds-multi-nigtly )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5142-catalog-manual-auto'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Catalog Manual Auto', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('Manual Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
});

test('Validate buyer select manual shipment with no shipping fee and no shipping notes ( tags: @melaka-catalog-ds-multi-nigtly)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5202-only-bank-transfer-catalog'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Only Bank Transfer Catalog', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    const shipping_fee = 'Rp0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('Manual Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultManualShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee(shipping_fee)
});

test('Validate buyer select manual shipment with has shipping fee and no shipping notes ( tags: @melaka-catalog-ds-multi-nigtly)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5200-only-cash-catalog'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Only Cash Catalog', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    const shipping_fee = 'Rp10.000'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetailsManualWithShippingFee('Manual Shipment',total_payment,discount,shipping_fee,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultManualShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee(shipping_fee);
});

test('Validate buyer select manual shipment with no shipping fee and has shipping notes ( tags: @melaka-catalog-ds-multi-nigtly )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5142-catalog-manual-auto'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Catalog Manual Auto', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    const shipping_fee = 'Rp0'
    const shipping_notes = 'Gratis'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('Manual Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultManualShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee(shipping_fee)
    await melakaCatalogBuyerShippingInfoPage.validateShippingNotes(shipping_notes)
});

test('Validate buyer select manual shipment with has shipping fee and has shipping notes ( tags: @melaka-catalog-ds-multi-nigtly)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5200-only-cash-catalog'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Only Cash Catalog', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    const shipping_fee = 'Rp10.000'
    const shipping_notes = 'Pengiriman Kurir Toko'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetailsManualWithShippingFee('Manual Shipment',total_payment,discount,shipping_fee,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultManualShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee(shipping_fee)
    await melakaCatalogBuyerShippingInfoPage.validateShippingNotes(shipping_notes)
});

test('Validate cash payment instruction ( tags: @melaka-catalog-ds-multi-nigtly)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5142-catalog-manual-auto'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Catalog Manual Auto', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    const shipping_fee = 'Rp0'
    const shipping_notes = 'Gratis'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('Manual Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultManualShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee(shipping_fee)
    await melakaCatalogBuyerShippingInfoPage.validateShippingNotes(shipping_notes)
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('Manual Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validateCashInstructions();
});

test('Validate bank transfer payment instruction ( tags: @melaka-catalog-ds-multi-nigtly)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5142-catalog-manual-auto'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Catalog Manual Auto', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    const seller_phone = '+628567676767'
    const seller_bank_account = {bank:'Bank Rakyat Indonesia (BRI)',account_number:'8578757857',holder_name:'Testing Account'}

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('No Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultNoShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('No Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validateBankTransferInstructions(seller_phone, seller_bank_account);
});

test('Validate pembayaran tempo payment instruction ( tags: @melaka-catalog-ds-multi-nigtly )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5142-catalog-manual-auto'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Catalog Manual Auto', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('No Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultNoShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('No Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePembayaranTempoInstructions();
});

test('Validate only cash payment available ( tags: @melaka-catalog-ds-multi-nigtly )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5200-only-cash-catalog'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Only Cash Catalog', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('No Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultNoShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('No Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentAvailable(['Cash']);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentNotAvailable(['Bank Transfer','Pembayaran Tempo']);
});

test('Validate only bank transfer payment available ( tags: @melaka-catalog-ds-multi-nigtly )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5202-only-bank-transfer-catalog'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Only Bank Transfer Catalog', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('No Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultNoShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('No Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentAvailable(['Bank Transfer']);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentNotAvailable(['Cash','Pembayaran Tempo']);
});

test('Validate only pembayaran tempo payment available ( tags: @melaka-catalog-ds-multi-nigtly)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5203-only-tempo-catalog'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Only Tempo Catalog', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('No Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultNoShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('No Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentAvailable(['Pembayaran Tempo']);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentNotAvailable(['Cash','Bank Transfer']);
});

test('Validate only cash payment and bank transfer payment available ( tags: @melaka-catalog-ds-multi-nigtly)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5209-only-cash-bank-transfer'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Only Cash & Bank Transfer', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('No Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultNoShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('No Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentAvailable(['Cash','Bank Transfer']);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentNotAvailable(['Pembayaran Tempo']);

});

test('Validate only cash payment and pembayaran tempo payment available ( tags: @melaka-catalog-ds-multi-nigtly)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5210-only-cash-tempo'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Only Cash & Tempo', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('No Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultNoShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('No Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentAvailable(['Cash','Pembayaran Tempo']);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentNotAvailable(['Bank Transfer']);
});

test('Validate only bank transfer payment and pembayaran tempo payment available ( tags: @melaka-catalog-ds-multi-nigtly)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5212-only-bank-transfer-tempo'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Only Bank Transfer & Tempo', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('No Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultNoShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('No Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentAvailable(['Bank Transfer','Pembayaran Tempo']);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentNotAvailable(['Cash']);
});

test('Validate all manual payment available ( tags: @melaka-catalog-ds-multi-nigtly )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5142-catalog-manual-auto'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Catalog Manual Auto', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('No Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultNoShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('No Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentAvailable(['Cash','Bank Transfer','Pembayaran Tempo']);
});

test('[E2E] Validate buyer select no shipment and cash payment when checkout catalog ( tags: @cat1 @melaka-catalog-ds-multi-nigtly @melaka-smoke-test-parallel-new-mcp-e2e)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5142-catalog-manual-auto'
    const shop_info = {store_name:'TOKO AKUN A',catalog_name:'Catalog Manual Auto', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    // seller
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    let order_id_mcp_unpaid = ''
    const order_status = {value:'Pesanan selesai',desc:'Terima kasih sudah berbelanja.'}
    const order_data = {status:order_status, total_payment:total_payment,status_payment:'Sudah Dibayar',total_product:'5',payment_method:'Tunai',products:[product_1,product_2,product_3,product_4,product_5]}
    const shipping_fee = '0'

    test.slow();
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    //total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('No Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5);
    order_data.total_payment = total_payment
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultNoShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('No Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validateCashInstructions();
    await melakaCatalogBuyerPaymentInfoPage.selectPaymentMethod('Cash');
    await melakaCatalogBuyerPaymentInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerPaymentInfoPage.clickBayarSekarang();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingPageDisplayed();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderSummaryPage(order_data)
    order_id_mcp_unpaid = await melakaCatalogBuyerOrderTrackingPage.copyOrderId()
    let catalog_data = {order_id:order_id_mcp_unpaid, status:order_status.value, total_payment:total_payment, name:shop_info.catalog_name}
    // Login to Melaka dashboard
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', order_id_mcp_unpaid);
    // Validate order card
    await myOrderPage.validateOrderCardMelakacatalog(catalog_data, recepient_data,  product_1, product_2, product_3, product_4, product_5);
    await myOrderPage.clickSeeOrderDetailButton();
    await myOrderPage.validateOrderDetailMelakaCatalogManual('No Shipment','Order Selesai', catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4, product_5);
});

test('[E2E] Validate buyer select no shipment and bank transfer payment when checkout catalog ( tags: @melaka-catalog-ds-multi-nigtly @melaka-smoke-test-parallel-new-mcp-e2e)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5142-catalog-manual-auto'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Catalog Manual Auto', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    const seller_phone = '+628567676767'
    const seller_bank_account = {bank:'Bank Rakyat Indonesia (BRI)',account_number:'8578757857',holder_name:'Testing Account'}
    // seller
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    let order_id_mcp_unpaid = ''
    const order_status = {value:'Menunggu pembayaran dari pembeli',desc:'Harap selesaikan pembayaran sebelum'}
    const order_data = {status:order_status, total_payment:total_payment,status_payment:'Menunggu Pembayaran',total_product:'5',payment_method:'Bank Transfer',products:[product_1,product_2,product_3,product_4,product_5]}
    const shipping_fee = '0'

    test.slow();
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('No Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5);
    order_data.total_payment = total_payment
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultNoShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('No Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validateBankTransferInstructions(seller_phone, seller_bank_account);
    await melakaCatalogBuyerPaymentInfoPage.selectPaymentMethod('Bank Transfer');
    await melakaCatalogBuyerPaymentInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerPaymentInfoPage.clickBayarSekarang();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingPageDisplayed();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderSummaryPage(order_data,seller_phone, seller_bank_account)
    order_id_mcp_unpaid = await melakaCatalogBuyerOrderTrackingPage.copyOrderId()
    let catalog_data = {order_id:order_id_mcp_unpaid, status:order_status.value, total_payment:total_payment, name:shop_info.catalog_name}
    // Login to Melaka dashboard
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', order_id_mcp_unpaid);
    // Validate order card
    await myOrderPage.validateOrderCardMelakacatalog(catalog_data, recepient_data,  product_1, product_2, product_3, product_4, product_5);
    await myOrderPage.clickSeeOrderDetailButton();
    await myOrderPage.validateOrderDetailMelakaCatalogManual('No Shipment','Menunggu Pembayaran', catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4, product_5);
});

test('[E2E] Validate buyer select no shipment and pembayaran tempo payment when checkout catalog (tags: @fail1234 @melaka-catalog-ds-multi-nigtly @melaka-smoke-test-parallel-new-mcp-e2e)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5142-catalog-manual-auto'
    const shop_info = {store_name:'TOKO AKUN A',catalog_name:'Catalog Manual Auto', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    // seller
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    let order_id_mcp_unpaid = ''
    const order_status = {value:'Pesanan selesai',desc:'Terima kasih sudah berbelanja.'}
    const order_data = {status:order_status, total_payment:total_payment,status_payment:'Sudah Dibayar',total_product:'5',payment_method:'Pembayaran Tempo',products:[product_1,product_2,product_3,product_4,product_5]}
    const shipping_fee = '0'
    const settlement = {buyer_name:'Catalog Buyer Auto',order_number:'',total_bill:''}

    test.slow()
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('No Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5);
    order_data.total_payment = total_payment
    settlement.total_bill = total_payment
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultNoShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    //await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('No Shipment');
    //await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePembayaranTempoInstructions();
    await melakaCatalogBuyerPaymentInfoPage.selectPaymentMethod('Pembayaran Tempo');
    await melakaCatalogBuyerPaymentInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerPaymentInfoPage.clickBayarSekarang();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingPageDisplayed();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderSummaryPage(order_data)
    order_id_mcp_unpaid = await melakaCatalogBuyerOrderTrackingPage.copyOrderId()
    let catalog_data = {order_id:order_id_mcp_unpaid, status:order_status.value, total_payment:total_payment, name:shop_info.catalog_name}
    // Login to Melaka dashboard
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Pay settlement
    settlement.order_number = order_id_mcp_unpaid
    await homePage.goToTermOfPaymentMenu();
    await topPage.validateFilterByUnpaid();
    await topPage.goToLastPage();
    await topPage.clickPaidSettlement(settlement.order_number);
    await topPage.confirmToPaidSettlement(settlement);
    await topPage.filterByAllAndReload();
    await topPage.validateSettlementIsPaid(settlement.order_number);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', order_id_mcp_unpaid);
    // Validate order card
    await myOrderPage.validateOrderCardMelakacatalog(catalog_data, recepient_data,  product_1, product_2, product_3, product_4, product_5);
    await myOrderPage.clickSeeOrderDetailButton();
    await myOrderPage.validateOrderDetailMelakaCatalogManual('No Shipment','Order Selesai', catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4, product_5);
});

test('[E2E] Validate buyer select manual shipment and cash payment when checkout catalog ( tags: @melaka-catalog-ds-multi-nigtly @melaka-smoke-test-parallel-new-mcp-e2e)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5142-catalog-manual-auto'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Catalog Manual Auto', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    // seller
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    let order_id_mcp_unpaid = ''
    const order_status = {value:'Pesanan menunggu dikirim',desc:'Terima kasih telah melakukan pembayaran! Pesananmu sedang disiapkan untuk pengiriman.'}
    const order_data = {status:order_status, total_payment:total_payment,status_payment:'Sudah Dibayar',total_product:'5',payment_method:'Tunai',products:[product_1,product_2,product_3,product_4,product_5]}
    const shipping_fee = '0'
    const shipping_notes = 'Gratis'

    test.slow()
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('Manual Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5);
    order_data.total_payment = total_payment
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultManualShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee('Rp'+shipping_fee)
    await melakaCatalogBuyerShippingInfoPage.validateShippingNotes(shipping_notes)
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('Manual Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validateCashInstructions();
    await melakaCatalogBuyerPaymentInfoPage.selectPaymentMethod('Cash');
    await melakaCatalogBuyerPaymentInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerPaymentInfoPage.clickBayarSekarang();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingPageDisplayed();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderSummaryPage(order_data)
    order_id_mcp_unpaid = await melakaCatalogBuyerOrderTrackingPage.copyOrderId()
    let catalog_data = {order_id:order_id_mcp_unpaid, status:order_status.value, total_payment:total_payment, name:shop_info.catalog_name}
    // Login to Melaka dashboard
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', order_id_mcp_unpaid);
    // Validate order card
    await myOrderPage.validateOrderCardMelakacatalog(catalog_data, recepient_data,  product_1, product_2, product_3, product_4, product_5);
    await myOrderPage.clickSeeOrderDetailButton();
    await myOrderPage.validateOrderDetailMelakaCatalogManual('Manual Shipment','Sudah Dibayar', catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4, product_5);
});

test('[E2E] Validate buyer select manual shipment and bank transfer payment when checkout catalog ( tags: @melaka-catalog-ds-multi-nigtly @melaka-smoke-test-parallel-new-mcp-e2e)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5142-catalog-manual-auto'
    const shop_info = {store_name:'TOKO AKUN A',catalog_name:'Catalog Manual Auto', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    const seller_phone = '+6281281337228'
    const seller_bank_account = {bank:'Bank Rakyat Indonesia (BRI)',account_number:'8578757857',holder_name:'Testing Account'}
    // seller
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    let order_id_mcp_unpaid = ''
    const order_status = {value:'Menunggu pembayaran dari pembeli',desc:'Harap selesaikan pembayaran sebelum'}
    const order_data = {status:order_status, total_payment:total_payment,status_payment:'Menunggu Pembayaran',total_product:'5',payment_method:'Bank Transfer',products:[product_1,product_2,product_3,product_4,product_5]}
    const shipping_fee = '0'
    const shipping_notes = 'Gratis'

    test.slow()
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);;
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('Manual Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5);
    order_data.total_payment = total_payment
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultManualShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee('Rp'+shipping_fee)
    await melakaCatalogBuyerShippingInfoPage.validateShippingNotes(shipping_notes)
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('Manual Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validateBankTransferInstructions(seller_phone, seller_bank_account);
    await melakaCatalogBuyerPaymentInfoPage.selectPaymentMethod('Bank Transfer');
    await melakaCatalogBuyerPaymentInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerPaymentInfoPage.clickBayarSekarang();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingPageDisplayed();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderSummaryPage(order_data,seller_phone, seller_bank_account)
    order_id_mcp_unpaid = await melakaCatalogBuyerOrderTrackingPage.copyOrderId()
    let catalog_data = {order_id:order_id_mcp_unpaid, status:order_status.value, total_payment:total_payment, name:shop_info.catalog_name}
    // Login to Melaka dashboard
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', order_id_mcp_unpaid);
    // Validate order card
    await myOrderPage.validateOrderCardMelakacatalog(catalog_data, recepient_data,  product_1, product_2, product_3, product_4, product_5);
    await myOrderPage.clickSeeOrderDetailButton();
    await myOrderPage.validateOrderDetailMelakaCatalogManual('Manual Shipment','Menunggu Pembayaran', catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4, product_5);
});

test('[E2E] Validate buyer select manual shipment and pembayaran tempo payment when checkout catalog ( tags: @melaka-catalog-ds-multi-nigtly @melaka-smoke-test-parallel-new-mcp-e2e)', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/5142-catalog-manual-auto'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Catalog Manual Auto', total_sku:'5', total_product:'1'}
    const product_1 = {product_name:'Automation Product', product_variant:'merah', product_sku:'AUT-M-54712', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Automation Product', product_variant:'kuning', product_sku:'AUT-K-76863', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Automation Product', product_variant:'hijau', product_sku:'AUT-H-99923', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Automation Product', product_variant:'biru', product_sku:'AUT-B-02185', product_price:'Rp 1.000', quantity:'1'};
    const product_5 = {product_name:'Automation Product', product_variant:'orange', product_sku:'AUT-O-29368', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Automation Product', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'1', variants:[product_1, product_2, product_3, product_4, product_5]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    // seller
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    let order_id_mcp_unpaid = ''
    const order_status = {value:'Pesanan menunggu dikirim',desc:'Terima kasih telah melakukan pembayaran! Pesananmu sedang disiapkan untuk pengiriman.'}
    const order_data = {status:order_status, total_payment:total_payment, status_payment:'Sudah Dibayar',total_product:'5',payment_method:'Pembayaran Tempo',products:[product_1,product_2,product_3,product_4,product_5]}
    const shipping_fee = '0'
    const shipping_notes = 'Gratis'

    test.slow()
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4, product_5);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('Manual Shipment',total_payment,discount,product_1, product_2, product_3, product_4, product_5);
    order_data.total_payment = total_payment
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4, product_5);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultManualShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee('Rp'+shipping_fee)
    await melakaCatalogBuyerShippingInfoPage.validateShippingNotes(shipping_notes)
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('Manual Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePembayaranTempoInstructions();
    await melakaCatalogBuyerPaymentInfoPage.selectPaymentMethod('Pembayaran Tempo');
    await melakaCatalogBuyerPaymentInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerPaymentInfoPage.clickBayarSekarang();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingPageDisplayed();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderSummaryPage(order_data)
    order_id_mcp_unpaid = await melakaCatalogBuyerOrderTrackingPage.copyOrderId()
    let catalog_data = {order_id:order_id_mcp_unpaid, status:order_status.value, total_payment:total_payment, name:shop_info.catalog_name}
    // Login to Melaka dashboard
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', order_id_mcp_unpaid);
    // Validate order card
    await myOrderPage.validateOrderCardMelakacatalog(catalog_data, recepient_data,  product_1, product_2, product_3, product_4, product_5);
    await myOrderPage.clickSeeOrderDetailButton();
    await myOrderPage.validateOrderDetailMelakaCatalogManual('Manual Shipment','Sudah Dibayar', catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4, product_5);
});

test('Salesperson see checkout with change product price in single product on Catalog Buyer Page (tags: @cat4 @e2e-catalog-checkout-support-brand-dekstop-staging-paralel @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/6144-automation-catalog-no-shipment', name:'Automation Catalog (No Shipment)'}
    const sales = {email:'salesperson@mail.com', password:'Testingdev123!', name: 'Automation Salesperson'}
    const single_product_a = {product_name:'Automation Single Product 2',product_variant:'Automation Single Product 2', product_sku:'AUT-Z-71568', discount:'15000', ori_price:'30000', quantity:'1', default_qty:'0', product_price: 'Rp 15.000'}
    const single_product_b = {product_name:'Automation Single Product',product_variant:'Automation Single Product', product_sku:'AUT-Z-05442', discount:'10000', ori_price:'20000', quantity:'1', default_qty:'0', product_price: 'Rp 10.000'}
    const footer_price = {default: 'Rp 0', step_1: 'Rp 15.000', step_2:'Rp 20.000', step_3:'Rp 10.000', step_4: 'Rp 25.000'}
    const isCheckout = "yes"
    const discount = 'Rp 0'
    let total_payment = footer_price.step_4

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_url.url)
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('general')
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('show')
    // edit price -> save price -> validate strikethroug price
    await melakaCatalogPromotionBuyerPage.fillDiscountPriceProduct(single_product_a.product_sku, single_product_a.discount)
    await melakaCatalogPromotionBuyerPage.saveDiscountPriceProduct()
    await melakaCatalogPromotionBuyerPage.validateStrikePrice()
    // add qty -> validate footer price -> remove qty
    await melakaCatalogPromotionBuyerPage.fillQuantityProduct(single_product_a.quantity);
    await melakaCatalogPromotionBuyerPage.validateFooterPrice(footer_price.step_1);
    await melakaCatalogPromotionBuyerPage.fillQuantityProduct(single_product_a.default_qty);
    await melakaCatalogPromotionBuyerPage.validateFooterPrice(footer_price.default);
    // add qty product B -> edit price (unfinish) -> validate footer price -> refresh
    await melakaCatalogPromotionBuyerPage.fillDiscountPriceProduct(single_product_b.product_sku, single_product_b.discount)
    await melakaCatalogPromotionBuyerPage.fillQuantityProduct(single_product_b.quantity);
    await melakaCatalogPromotionBuyerPage.validateFooterPrice(footer_price.step_2);
    await homePage.refreshPage();
    // validate product B price (ori) -> add qty product B -> edit price (saved) -> validate footer price -> refresh
    await melakaCatalogPromotionBuyerPage.fillDiscountPriceProduct(single_product_b.product_sku, single_product_b.discount)
    await melakaCatalogPromotionBuyerPage.fillQuantityProduct(single_product_b.quantity);
    await melakaCatalogPromotionBuyerPage.saveDiscountPriceProduct()
    await melakaCatalogPromotionBuyerPage.validateFooterPrice(footer_price.step_3);
    await homePage.refreshPage();
    // back to original price product A -> validate footer price -> add product A -> go to pop up
    await melakaCatalogPromotionBuyerPage.fillDiscountPriceProduct(single_product_a.product_sku, single_product_a.ori_price)
    await melakaCatalogPromotionBuyerPage.fillQuantityProduct(single_product_a.quantity);
    await melakaCatalogPromotionBuyerPage.saveDiscountPriceProduct()
    await melakaCatalogPromotionBuyerPage.validateFooterPrice(footer_price.step_4);
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // go to change price pop up -> checkout page
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.confirmCheckout(isCheckout);
    // validate subtotal price, product name, and product price -> back into catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,single_product_a,single_product_b);
    await melakaCatalogBuyerDeliveryInfoPage.backToCatalogBuyerPage()
})

test('[Defect SANS-677] Salesperson see checkout page with change product price in variant product on Catalog Buyer Page (tags:@catalog-support-r2-defect)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/6144-automation-catalog-no-shipment', name:'Automation Catalog (No Shipment)'}
    const sales = {email:'salesperson@mail.com', password:'Testingdev123!', name: 'Automation Salesperson'}
    const parent_product = {product_name:'Automation Variation Product',product_variant:'-', product_sku:'AUT-Z-05155', range_price:'Rp5.000 - Rp50.000', single_price: 'Rp5.000'}
    const variant_product_a = {product_name:'Automation Variation Product',product_variant:'Variation 1', product_sku:'AUT-V-94138', discount:'5000', ori_price:'30000', quantity:'1', default_qty:'0', product_price: 'Rp 30.000'}
    const variant_product_b = {product_name:'Automation Variation Product',product_variant:'Variation 2', product_sku:'AUT-V-30271', discount:'5000', ori_price:'50000', quantity:'1', default_qty:'0', product_price: 'Rp 50.000'}
    const variant_product_c = {product_name:'Automation Variation Product',product_variant:'Variation 3', product_sku:'AUT-V-32300', discount:'5000', ori_price:'10000', quantity:'1', default_qty:'0', product_price: 'Rp 10.000'}
    const footer_price = {default: 'Rp 0', step_1: 'Rp 5.000', step_2:'Rp 50.000', step_3:'Rp 5.000', step_4: 'Rp 10.000'}
    const isCheckout = "yes"
    const discount = 'Rp 0'
    let total_payment = footer_price.step_4

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_url.url)
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('general')
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('show')
    // edit price -> save price -> validate strikethroug price
    await melakaCatalogPromotionBuyerPage.clickVariantButton(parent_product)
    await melakaCatalogPromotionBuyerPage.editPriceProductVariant(variant_product_c, variant_product_c.discount)
    await melakaCatalogPromotionBuyerPage.saveDiscountPriceVariantProduct()
    await melakaCatalogPromotionBuyerPage.clickSubmitOnVariantProduct()
    await melakaCatalogPromotionBuyerPage.validateStrikePrice()
    await melakaCatalogPromotionBuyerPage.validateUpdatedPriceVariantProduct(parent_product.range_price)
    // add qty -> validate footer price -> remove qty
    await melakaCatalogPromotionBuyerPage.clickVariantButton(parent_product)
    await melakaCatalogPromotionBuyerPage.fillQuantityVariantProduct(variant_product_c, variant_product_c.quantity);
    await melakaCatalogPromotionBuyerPage.validateFooterPrice(footer_price.step_1);
    await melakaCatalogPromotionBuyerPage.fillQuantityVariantProduct(variant_product_c, variant_product_c.default_qty);
    await melakaCatalogPromotionBuyerPage.validateFooterPrice(footer_price.default);
    // add qty product B -> edit price (unfinish) -> validate footer price -> refresh
    await melakaCatalogPromotionBuyerPage.editPriceProductVariant(variant_product_b, variant_product_b.discount)
    await melakaCatalogPromotionBuyerPage.fillQuantityVariantProduct(variant_product_b, variant_product_b.quantity);
    await melakaCatalogPromotionBuyerPage.validateFooterPrice(footer_price.step_2);
    await homePage.refreshPage();
    await melakaCatalogPromotionBuyerPage.clickVariantButton(parent_product)
    // validate product B price (ori) -> add qty product B -> edit price (saved) -> validate footer price -> refresh
    await melakaCatalogPromotionBuyerPage.editPriceProductVariant(variant_product_b, variant_product_b.discount)
    await melakaCatalogPromotionBuyerPage.saveDiscountPriceVariantProduct()
    await melakaCatalogPromotionBuyerPage.fillQuantityVariantProduct(variant_product_b, variant_product_b.quantity);
    await melakaCatalogPromotionBuyerPage.validateFooterPrice(footer_price.step_3);
    await homePage.refreshPage();
    // validate single price -> add product a -> go to pop up
    await melakaCatalogPromotionBuyerPage.clickVariantButton(parent_product)
    await melakaCatalogPromotionBuyerPage.editPriceProductVariant(variant_product_a, variant_product_a.discount)
    await melakaCatalogPromotionBuyerPage.saveDiscountPriceVariantProduct()
    await melakaCatalogPromotionBuyerPage.fillQuantityVariantProduct(variant_product_a, variant_product_a.quantity);
    await melakaCatalogPromotionBuyerPage.validateFooterPrice(footer_price.step_4);
    await melakaCatalogPromotionBuyerPage.clickSubmitOnVariantProduct()
    await melakaCatalogPromotionBuyerPage.validateUpdatedPriceVariantProduct(parent_product.single_price) //defect
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // go to change price pop up -> checkout page
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.confirmCheckout(isCheckout);
    // validate subtotal price, product name, and product price -> back into catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,variant_product_a,variant_product_b);
    await melakaCatalogBuyerDeliveryInfoPage.backToCatalogBuyerPage()
    // Reset Harga
    await melakaCatalogPromotionBuyerPage.clickResetPriceButton()
    await melakaCatalogPromotionBuyerPage.validateResetPricePopup()
    await melakaCatalogPromotionBuyerPage.clickBackResetPricePopup()
    await melakaCatalogPromotionBuyerPage.clickResetPriceButton()
    await melakaCatalogPromotionBuyerPage.clickSubmitResetPricePopup()
})


test('Salesperson make an order catalog with discount price and original price with notes on Manual Payment ( tags: @cos1 @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly)', async ({page})=>
{
    test.slow();
    const catalog_url = {url: 'https://c.market.staging.melaka.io/6148-automation-catalog-manual-payment'}
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Automation Catalog Manual Payment', total_sku:'5', total_product:'3'}
    const sales = {email:'salesperson@mail.com', password:'Testingdev123!', name: 'Automation Salesperson'}
    const variant_product_a = {product_name:'Automation Variation Product',product_variant:'Variation 1', product_sku:'AUT-V-94138', discount:'10000', ori_price:'30000', quantity:'1', default_qty:'0', product_price: 'Rp 10.000'}
    const variant_product_b = {product_name:'Automation Variation Product',product_variant:'Variation 2', product_sku:'AUT-V-30271', discount:'10000', ori_price:'50000', quantity:'1', default_qty:'0', product_price: 'Rp 10.000'}
    const variant_product_c = {product_name:'Automation Variation Product',product_variant:'Variation 3', product_sku:'AUT-V-32300', discount:'5000', ori_price:'10000', quantity:'1', default_qty:'0', product_price: 'Rp 10.000'}
    const parent_product = {product_name:'Automation Variation Product',product_variant:'-', product_sku:'AUT-Z-05155', quantity:'1', range_price:'Rp5.000 - Rp50.000', variants:[variant_product_a, variant_product_b, variant_product_c]}
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const notes = {
        correct_case:'Tolong Jangan Sampai Salah Productnya',
        null_case: ''
    }
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    const isCheckout = "yes"
    const shipping_fee = '0'
    const shipping_notes = 'gratis'
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    let order_id_mcp_unpaid = ''
    const order_status = {value:'Pesanan menunggu dikirim',desc:'Terima kasih telah melakukan pembayaran! Pesananmu sedang disiapkan untuk pengiriman.'}
    const order_data = {status:order_status, total_payment:total_payment, status_payment:'Sudah Dibayar',total_product:'3',payment_method:'Pembayaran Tempo',products:[variant_product_a, variant_product_b,variant_product_c]}

    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_url.url)
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('general')
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('show')
    // edit price -> save price -> validate strikethroug price
    await melakaCatalogPromotionBuyerPage.clickVariantButton(parent_product)
    await melakaCatalogPromotionBuyerPage.editPriceProductVariant(variant_product_a, variant_product_a.discount)
    await melakaCatalogPromotionBuyerPage.saveDiscountPriceVariantProduct()
    await melakaCatalogPromotionBuyerPage.fillQuantityVariantProduct(variant_product_a, variant_product_a.quantity);
    await melakaCatalogPromotionBuyerPage.editPriceProductVariant(variant_product_b, variant_product_b.discount)
    await melakaCatalogPromotionBuyerPage.saveDiscountPriceVariantProduct()
    await melakaCatalogPromotionBuyerPage.fillQuantityVariantProduct(variant_product_b, variant_product_b.quantity);
    await melakaCatalogPromotionBuyerPage.fillQuantityVariantProduct(variant_product_c, variant_product_c.quantity);
    await melakaCatalogPromotionBuyerPage.clickSubmitOnVariantProduct()
    await melakaCatalogPromotionBuyerPage.validateStrikePrice()
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(variant_product_a, variant_product_b, variant_product_c);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.confirmCheckout(isCheckout);
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('Manual Shipment',total_payment,discount,variant_product_a, variant_product_b,variant_product_c);
    order_data.total_payment = total_payment
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,variant_product_a, variant_product_b,variant_product_c);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultManualShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateManualDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee('Rp'+shipping_fee)
    await melakaCatalogBuyerShippingInfoPage.validateShippingNotes(shipping_notes)
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader('Manual Shipment');
    await melakaCatalogBuyerPaymentInfoPage.validateRecipientDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePembayaranTempoInstructions();
    await melakaCatalogBuyerPaymentInfoPage.selectPaymentMethod('Pembayaran Tempo');
    await melakaCatalogBuyerPaymentInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerPaymentInfoPage.clickBayarSekarang();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingPageDisplayed();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderSummaryPage(order_data);
    await melakaCatalogBuyerOrderTrackingPage.validateBuyerNotesEmpty();
    order_id_mcp_unpaid = await melakaCatalogBuyerOrderTrackingPage.copyOrderId()
    let catalog_data = {order_id:order_id_mcp_unpaid, status:order_status.value, total_payment:total_payment, name:shop_info.catalog_name}
    // Login to Melaka dashboard
    await loginPage.goToLoginPage();
    await homePage.refreshPage();
    await homePage.clickKeluarMenu();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.refreshPage();
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', order_id_mcp_unpaid);
    // Validate order card
    await myOrderPage.validateOrderCardMelakacatalog(catalog_data, recepient_data,variant_product_a, variant_product_b,variant_product_c);
    await myOrderPage.clickSeeOrderDetailButton();
    await myOrderPage.cancelInputNewNotesFromEmpty(notes.correct_case);
    await myOrderPage.validateMaximumCharacterNotes();
    await myOrderPage.cancelInputNotes();
    await myOrderPage.inputNewNotesFromEmpty(notes.correct_case);
    await myOrderPage.historyNotes(notes.correct_case);
    await myOrderPage.validateOrderDetailMelakaCatalogManual('Manual Shipment','Sudah Dibayar', catalog_data, recepient_data, shipping_fee,variant_product_a, variant_product_b,variant_product_c);

});

test('Salesperson update price and buy product(tags: @cate1 @e2e-catalog-checkout-support-brand-dekstop-staging-paralel @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7493-sanity-7-august', name:'service fee'}
    const OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
    const sales = {email:'kuntoro@mail.com', password:'Testingdev123!', name: 'kuntoro'}
    const ProductData = {initial_price_product1:'', initial_price_product2:'' ,product_name1:'Tong Kuning', product_sku1:'TON-Z-39620', quantity1:'1', product_name2:'Soft Case Handphone', varian_product_name2 : 'Hitam', product_sku2:'SOF-H-34294', quantity2:'1'}
    const DiscountPrice = {discount1:'5000',discount2:'3000' }
    const CustomerData = {name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'kuntoro',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Tunai'}
    const OrderData = {Order_id :''}

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('general')
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('show')
    // search product -> edit price -> save price -> validate strikethroug price
    await melakaCatalogPromotionBuyerPage.selsSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.salesChangePriceProduct1(DiscountPrice, ProductData)
    await melakaCatalogPromotionBuyerPage.salesAddQttProduct1(ProductData)
    await melakaCatalogPromotionBuyerPage.selsSearch2ndProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChooiceVarian()
    await melakaCatalogPromotionBuyerPage.salesChangePriceProduct2(DiscountPrice,ProductData)
    await melakaCatalogPromotionBuyerPage.salesAddQttProduct2(ProductData)
    await melakaCatalogPromotionBuyerPage.salesCheckTotalPembayaran(DiscountPrice)
    await melakaCatalogPromotionBuyerPage.selsGoToCheckOutPage(DiscountPrice)

    await melakaCatalogOrderConfirmationPage.selsValidatePrice(DiscountPrice,ProductData)
    await melakaCatalogOrderConfirmationPage.selsInputDataCustomer(CustomerData)
    await melakaCatalogOrderConfirmationPage.selsClicklanjutkanButton()

    await melakaCatalogPromotionBuyerPaymentPage.selsValidateCustomerData(CustomerData)
    await melakaCatalogPromotionBuyerPaymentPage.selsValidatePrice(DiscountPrice,ProductData)
    await melakaCatalogPromotionBuyerPaymentPage.selsClickTnC()
    await melakaCatalogPromotionBuyerPaymentPage.selsClickLanjutkanButton()
    await melakaCatalogPromotionBuyerPaymentPage.selsValidatePrice(DiscountPrice,ProductData)
    await melakaCatalogPromotionBuyerPaymentPage.selsValidateInformationShiping(CustomerData)
    await melakaCatalogPromotionBuyerPaymentPage.selsChoosePaymentMetode(PaymentMetode)
    await melakaCatalogPromotionBuyerPaymentPage.selsClickButtonKonfirmasiButton()

    await melakaCatalogPromotionOrderSuccess.selsValidateOrderInSuccessPage(OrderData, DiscountPrice, ProductData)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderInOms(ProductData);
    await myOrderPage.selsGoToDetailTransaction();
    await myOrderPage.selsValidateDetailorderInOms(sales, ProductData, DiscountPrice, OrderData, CustomerData); 

})

test('Salesperson update price and buy product using bank transfer (tags: @cateofliinetransfer2 @e2e-catalog-checkout-support-brand-dekstop-staging-paralel @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7493-sanity-7-august', name:'service fee'}
    const OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
    const sales = {email:'kuntoro@mail.com', password:'Testingdev123!', name: 'kuntoro'}
    const ProductData = {initial_price_product1:'', initial_price_product2:'' ,product_name1:'Tong Kuning', product_sku1:'TON-Z-39620', quantity1:'1', product_name2:'Soft Case Handphone', varian_product_name2 : 'Hitam', product_sku2:'SOF-H-34294', quantity2:'1'}
    const DiscountPrice = {discount1:'5000',discount2:'3000' }
    const CustomerData = {name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'kuntoro',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Transfer'}
    const OrderData = {Order_id :''}

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('general')
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('show')
    // search product -> edit price -> save price -> validate strikethroug price
    await melakaCatalogPromotionBuyerPage.selsSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.salesChangePriceProduct1(DiscountPrice, ProductData)
    await melakaCatalogPromotionBuyerPage.salesAddQttProduct1(ProductData)
    await melakaCatalogPromotionBuyerPage.selsSearch2ndProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.selsChooiceVarian()
    await melakaCatalogPromotionBuyerPage.salesChangePriceProduct2(DiscountPrice,ProductData)
    await melakaCatalogPromotionBuyerPage.salesAddQttProduct2(ProductData)
    await melakaCatalogPromotionBuyerPage.salesCheckTotalPembayaran(DiscountPrice)
    await melakaCatalogPromotionBuyerPage.selsGoToCheckOutPage(DiscountPrice)

    await melakaCatalogOrderConfirmationPage.selsValidatePrice(DiscountPrice,ProductData)
    await melakaCatalogOrderConfirmationPage.selsInputDataCustomer(CustomerData)
    await melakaCatalogOrderConfirmationPage.selsClicklanjutkanButton()

    await melakaCatalogPromotionBuyerPaymentPage.selsValidateCustomerData(CustomerData)
    await melakaCatalogPromotionBuyerPaymentPage.selsValidatePrice(DiscountPrice,ProductData)
    await melakaCatalogPromotionBuyerPaymentPage.selsClickTnC()
    await melakaCatalogPromotionBuyerPaymentPage.selsClickLanjutkanButton()
    await melakaCatalogPromotionBuyerPaymentPage.selsValidatePrice(DiscountPrice,ProductData)
    await melakaCatalogPromotionBuyerPaymentPage.selsValidateInformationShiping(CustomerData)
    await melakaCatalogPromotionBuyerPaymentPage.selsChoosePaymentMetode(PaymentMetode)
    await melakaCatalogPromotionBuyerPaymentPage.selsClickButtonKonfirmasiButton()

    await melakaCatalogPromotionOrderSuccess.selsValidateOrderUsingTransferInSuccessPage(OrderData, DiscountPrice, ProductData)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderInOms(ProductData);
    await myOrderPage.selsGoToDetailTransaction();
    await myOrderPage.selsValidateDetailorderOflineTransferInOms(sales, ProductData, DiscountPrice, OrderData, CustomerData); 

    // please add cases to approve confirm transaction sehingga transaksi jadi sukses statusmya
})