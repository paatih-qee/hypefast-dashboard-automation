const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

let saaSDashboard, loginPage, homePage,melakaCatalogPromotionPage, melakaCatalogPromotionCreatePage, melakaCatalogPromotionBuyerPage,
melakaCatalogPromotionBuyerCheckoutPage, melakaCatalogPromotionBuyerPaymentPage, myOrderPage, env, melakaCatalogBuyerDeliveryInfoPage,
melakaCatalogBuyerShippingInfoPage, xenditPage, melakaCatalogBuyerPaymentInfoPage, melakaCatalogBuyerOrderTrackingPage

test.describe.configure({ mode: 'parallel' });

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
    myOrderPage = saaSDashboard.getMyOrderPage();
    xenditPage = saaSDashboard.getXenditPage();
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

test('[E2E] Validate buyer select no shipment and cash payment when checkout catalog ( tags: @melaka-catalog-ds-multi-nigtly @melaka-smoke-test-parallel-new-mcp-e2e)', async ({page})=>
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

test('[E2E] Validate buyer select no shipment and pembayaran tempo payment when checkout catalog ( tags: @melaka-catalog-ds-multi-nigtly @melaka-smoke-test-parallel-new-mcp-e2e)', async ({page})=>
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
    const order_status = {value:'Pesanan selesai',desc:'Terima kasih sudah berbelanja.'}
    const order_data = {status:order_status, total_payment:total_payment,status_payment:'Sudah Dibayar',total_product:'5',payment_method:'Pembayaran Tempo',products:[product_1,product_2,product_3,product_4,product_5]}
    const shipping_fee = '0'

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
