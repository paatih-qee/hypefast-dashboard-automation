const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {CatalogAPI} = require('../../utils/api/api-marketing-promotion/catalog');
const randomizer = require('../../helper/randomizer_user_saas')

let apiContext1, login1, apiContext2, login2, catalog
let saaSDashboard, loginPage, homePage,melakaCatalogPromotionPage, melakaCatalogPromotionCreatePage, melakaCatalogPromotionBuyerPage,
melakaCatalogPromotionBuyerCheckoutPage, melakaCatalogPromotionBuyerPaymentPage, myOrderPage, env, melakaCatalogBuyerDeliveryInfoPage,
melakaCatalogBuyerShippingInfoPage, xenditPage, melakaCatalogBuyerPaymentInfoPage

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
    myOrderPage = saaSDashboard.getMyOrderPage();
    xenditPage = saaSDashboard.getXenditPage();
    env = process.env.ENV;
});

// catalog distribution cases
test('Validate available salesperson list when checkout catalog ( tags: )', async ({page})=>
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
    await melakaCatalogBuyerDeliveryInfoPage.validateSalespersonList();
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

test('Validate buyer select no shipment when checkout catalog ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
});

test('Validate buyer select manual shipment when checkout catalog ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
});

test('Validate buyer select manual shipment with no shipping fee and no shipping notes ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'
    const shipping_fee = ''
    const shipping_notes = ''

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee(shipping_fee);
    await melakaCatalogBuyerShippingInfoPage.validateShippingNotes(shipping_notes)
});

test('Validate buyer select manual shipment with has shipping fee and no shipping notes ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'
    const shipping_fee = ''
    const shipping_notes = ''

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee(shipping_fee)
    await melakaCatalogBuyerShippingInfoPage.validateShippingNotes(shipping_notes)
});

test('Validate buyer select manual shipment with no shipping fee and has shipping notes ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'
    const shipping_fee = ''
    const shipping_notes = ''

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee(shipping_fee)
    await melakaCatalogBuyerShippingInfoPage.validateShippingNotes(shipping_notes)
});

test('Validate buyer select manual shipment with has shipping fee and has shipping notes ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'
    const shipping_fee = ''
    const shipping_notes = ''

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee(shipping_fee)
    await melakaCatalogBuyerShippingInfoPage.validateShippingNotes(shipping_notes)
});

test('Validate cash payment instruction ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'
    const shipping_fee = ''
    const shipping_notes = ''

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee(shipping_fee)
    await melakaCatalogBuyerShippingInfoPage.validateShippingNotes(shipping_notes);
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validateCashInstructions();
});

test('Validate bank transfer payment instruction ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validateBankTransferInstructions();
});

test('Validate pembayaran tempo payment instruction ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePembayaranTempoInstructions();
});

test('Validate only cash payment available ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentAvailable(['Cash']);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentNotAvailable(['Bank Transfer','Pembayaran Tempo']);
});

test('Validate only bank transfer payment available ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentAvailable(['Bank Transfer']);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentNotAvailable(['Cash','Pembayaran Tempo']);
});

test('Validate only pembayaran tempo payment available ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentAvailable(['Pembayaran Tempo']);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentNotAvailable(['Cash','Bank Transfer']);
});

test('Validate only cash payment and bank transfer payment available ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentAvailable(['Cash','Bank Transfer']);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentNotAvailable(['Pembayaran Tempo']);

});

test('Validate only cash payment and pembayaran tempo payment available ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentAvailable(['Cash','Pembayaran Tempo']);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentNotAvailable(['Bank Transfer']);
});

test('Validate only bank transfer payment and pembayaran tempo payment available ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentAvailable(['Bank Transfer','Pembayaran Tempo']);
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentNotAvailable(['Cash']);
});

test('Validate all manual payment available ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentAvailable(['Cash','Bank Transfer','Pembayaran Tempo']);
});

test('Validate buyer select no shipment and cash payment when checkout catalog ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.selectPaymentMethod('Cash');
    await melakaCatalogBuyerPaymentInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerPaymentInfoPage.clickBayarSekarang();

});

test('Validate buyer select no shipment and bank transfer payment when checkout catalog ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.selectPaymentMethod('Bank Transfer');
    await melakaCatalogBuyerPaymentInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerPaymentInfoPage.clickBayarSekarang();
});

test('Validate buyer select no shipment and pembayaran tempo payment when checkout catalog ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('No Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('No Shipment');
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.selectPaymentMethod('Pembayaran Tempo');
    await melakaCatalogBuyerPaymentInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerPaymentInfoPage.clickBayarSekarang();
});

test('Validate buyer select manual shipment and cash payment when checkout catalog ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'
    const shipping_fee = ''
    const shipping_notes = ''

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee(shipping_fee)
    await melakaCatalogBuyerShippingInfoPage.validateShippingNotes(shipping_notes)
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.selectPaymentMethod('Cash');
    await melakaCatalogBuyerPaymentInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerPaymentInfoPage.clickBayarSekarang();
});

test('Validate buyer select manual shipment and bank transfer payment when checkout catalog ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'
    const shipping_fee = ''
    const shipping_notes = ''

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee(shipping_fee)
    await melakaCatalogBuyerShippingInfoPage.validateShippingNotes(shipping_notes)
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.selectPaymentMethod('Bank Transfer');
    await melakaCatalogBuyerPaymentInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerPaymentInfoPage.clickBayarSekarang();
});

test('Validate buyer select manual shipment and pembayaran tempo payment when checkout catalog ( tags: )', async ({page})=>
{
    const catalog_url = ''
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'', product_price:'Rp 5.000', quantity:'2'};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const discount = 'Rp 1.000'
    let total_payment = 'Rp 0'
    const shipping_fee = ''
    const shipping_notes = ''

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.selectShipment('Manual Shipment');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails(total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethod('Manual Shipment');
    await melakaCatalogBuyerShippingInfoPage.validateManualShippingFee(shipping_fee)
    await melakaCatalogBuyerShippingInfoPage.validateShippingNotes(shipping_notes)
    await melakaCatalogBuyerShippingInfoPage.clickContinueButton();
    await melakaCatalogBuyerPaymentInfoPage.validateDefaultPaymentInfoPageHeader();
    await melakaCatalogBuyerPaymentInfoPage.validatePaymentInfoSection();
    await melakaCatalogBuyerPaymentInfoPage.selectPaymentMethod('Pembayaran Tempo');
    await melakaCatalogBuyerPaymentInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerPaymentInfoPage.clickBayarSekarang();
});
