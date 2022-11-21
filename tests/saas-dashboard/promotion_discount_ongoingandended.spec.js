const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    landingPage = saasDashboard.getLandingPage();
    loginPage = saasDashboard.getLoginPage();
    homePage = saasDashboard.getHomePage();
    mailtrapPage = saasDashboard.getMailtrapPage();
    promotionPage = saasDashboard.getPromotionPage();
    discountBasicInfoPage = saasDashboard.getDiscountBasicInfoPage();
    discountAddProductPage = saasDashboard.getDiscountAddProductPage();
    discountPreviewPage = saasDashboard.getDiscountPreviewPage();
});

test.skip('Discount - Create tokopedia discount for ended cases ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:'Diskon tokopedia for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createForEndedBasicInfoTokopedia(promotion_data);
    // Complete add tokopedia with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductTokopediaDiscountNominal(product1,product2);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteTokopediaDiscount();
    // verify promotion detail on promotion list page
    await promotionPage.verifySinglePromotionData(promotion_data)
});

test.skip('Discount - Duplicate tokopedia scheduled promotion ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon Tokopedia for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Sedang Berlangsung'};
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_promotion_data = {promotion_name:'Duplicated Scheduled Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};
    const new_product1 = {product_name:'Produk C', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_product2 = {product_name:'Produk D', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on scheduled status and assert promotion list only scheduled status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('tokopedia');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with scheduled status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible(); //ganti ekspektasi jadi bisa di delete, delete visible
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    await discountBasicInfoPage.changeDuplicatedPrefilledDiscountBasicInfoValue(new_promotion_data);
    // Duplicate scheduled discount promotion - products
    await discountAddProductPage.verifyDuplicatedPrefilledDiscountProducts(product1,product2);
    await discountAddProductPage.changeDuplicatedPrefilledDiscountProductsValue(new_product1,new_product2);
    // Preview duplicated discount promotion
    await discountPreviewPage.previewCompleteShopeeDiscount(new_promotion_data,new_product1,new_product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion();
});

test.skip('Discount - Create shopee discount for ended cases ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:'Diskon Shopee for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createForEndedBasicInfoMulti(promotion_data);
    // Complete add shopee with discount percentage and klik lanjutkan
    await discountAddProductPage.addProductShopeeDiscountPercentage(product1,product2);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteShopeeDiscount();
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
});

test.skip('Discount - Duplicate scheduled shopee promotion ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon Shopee for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const new_promotion_data = {promotion_name:'Duplicated Scheduled Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};
    const new_product1 = {product_name:'Produk C', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_product2 = {product_name:'Produk D', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on scheduled status and assert promotion list only scheduled status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('shopee');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with scheduled status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    await discountBasicInfoPage.changeDuplicatedPrefilledDiscountBasicInfoValue(new_promotion_data);
    // Duplicate scheduled discount promotion - products
    await discountAddProductPage.verifyDuplicatedPrefilledDiscountProducts(product1,product2);
    await discountAddProductPage.changeDuplicatedPrefilledDiscountProductsValue(new_product1,new_product2);
    // Preview duplicated discount promotion
    await discountPreviewPage.previewCompleteShopeeDiscount(new_promotion_data,new_product1,new_product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(new_promotion_data);
});

test.skip('Discount - Create tokped & shopee for ended cases( tags: @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:'Diskon Multi for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1_tokped = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createForEndedBasicInfoMulti(promotion_data);
    // Complete add shopee with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductMultiDiscountNominal(product1_tokped,product1_shopee, product2_tokped, product2_shopee);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteMultiDiscount();
    // verify promotion detail for multi
    await promotionPage.verifyMultiplePromotionData(promotion_data);
});

test.skip('Discount - Duplicate tokopedia ongoing promotion ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon Tokopedia for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Sedang Berlangsung'};
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_promotion_data = {promotion_name:'Duplicated Ongoing Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};
    const new_product1 = {product_name:'Produk C', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_product2 = {product_name:'Produk D', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('tokopedia');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    await discountBasicInfoPage.changeDuplicatedPrefilledDiscountBasicInfoValue(new_promotion_data);
    // Duplicate ongoing discount promotion - products
    await discountAddProductPage.verifyDuplicatedPrefilledDiscountProducts(product1,product2);
    await discountAddProductPage.changeDuplicatedPrefilledDiscountProductsValue(new_product1,new_product2);
    // Preview duplicated discount promotion
    await discountPreviewPage.previewCompleteShopeeDiscount(new_promotion_data,new_product1,new_product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion();
});

test.skip('Discount - Tokopedia discount End promotion ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon Tokopedia for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Sedang Berlangsung'}
    promotion_data.promotion_start_time = await discountBasicInfoPage.setDateAndTime(0)
    promotion_data.promotion_end_time = await discountBasicInfoPage.setDateAndTime(1)

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('tokopedia');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Change ongoing status to be ended status
    await promotionPage.endSinglePromotion();
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Validate end promotion button should be disabled for ended voucher
    await promotionPage.verifyEndButtonNotVisible();
    // Verify end date will be updated with current datetime
    await promotionPage.verifyPromotionDateUpdatedToCurrentDate();
});

test.skip('Discount - Duplicate tokopedia ended promotion ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon Tokopedia for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Sedang Berlangsung'}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_promotion_data = {promotion_name:'Duplicated Ended Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};
    const new_product1 = {product_name:'Produk C', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_product2 = {product_name:'Produk D', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('tokopedia');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    await discountBasicInfoPage.changeDuplicatedPrefilledDiscountBasicInfoValue(new_promotion_data);
    // Duplicate ended discount promotion - products
    await discountAddProductPage.verifyDuplicatedPrefilledDiscountProducts(product1,product2);
    await discountAddProductPage.changeDuplicatedPrefilledDiscountProductsValue(new_product1,new_product2);
    // Preview duplicated discount promotion
    await discountPreviewPage.previewCompleteShopeeDiscount(new_promotion_data,new_product1,new_product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ended
    await promotionPage.deleteSinglePromotion();
});

// beda job
test.skip('Discount - Duplicate ongoing shopee promotion ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon Shopee for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const new_promotion_data = {promotion_name:'Duplicated Ongoing Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};
    const new_product1 = {product_name:'Produk C', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_product2 = {product_name:'Produk D', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('shopee');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    await discountBasicInfoPage.changeDuplicatedPrefilledDiscountBasicInfoValue(new_promotion_data);
    // Duplicate ongoing discount promotion - products
    await discountAddProductPage.verifyDuplicatedPrefilledDiscountProducts(product1,product2);
    await discountAddProductPage.changeDuplicatedPrefilledDiscountProductsValue(new_product1,new_product2);
    // Preview duplicated discount promotion
    await discountPreviewPage.previewCompleteShopeeDiscount(new_promotion_data,new_product1,new_product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion();
});

test.skip('Discount - Shopee discount End promotion ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon Shopee for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Sedang Berlangsung'}
    promotion_data.promotion_start_time = await discountBasicInfoPage.setDateAndTime(0)
    promotion_data.promotion_end_time = await discountBasicInfoPage.setDateAndTime(1)

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('shopee');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Change ongoing status to be ended status
    await promotionPage.endSinglePromotion();
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Validate end promotion button should be disabled for ended voucher
    await promotionPage.verifyEndButtonNotVisible();
    // Verify end date will be updated with current datetime
    await promotionPage.verifyPromotionDateUpdatedToCurrentDate();
});

test.skip('Discount - Duplicate ended shopee promotion ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon Shopee for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const new_promotion_data = {promotion_name:'Duplicated Ended Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};
    const new_product1 = {product_name:'Produk C', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_product2 = {product_name:'Produk D', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};


    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('shopee');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    await discountBasicInfoPage.changeDuplicatedPrefilledDiscountBasicInfoValue(new_promotion_data);
    // Duplicate ended discount promotion - products
    await discountAddProductPage.verifyDuplicatedPrefilledDiscountProducts(product1,product2);
    await discountAddProductPage.changeDuplicatedPrefilledDiscountProductsValue(new_product1,new_product2);
    // Preview duplicated discount promotion
    await discountPreviewPage.previewCompleteShopeeDiscount(new_promotion_data,new_product1,new_product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ended
    await promotionPage.deleteSinglePromotion();
});

test.skip('Discount - Multi discount End promotion ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Tokopedia');
    // End tokopedia from multi
    await promotionPage.endSinglePromotion();
    // Verify tokopedia end date will be updated with current datetime
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Shopee');
    // end shopee from multi
    await promotionPage.endSinglePromotion();
    // Verify shopee end date will be updated with current datetime
});

test.skip('Discount - Duplicate with overlaped product from bundle tokopedia ongoing promotion ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:'Diskon Multi for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''};
    const product1_tokped = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''};
    const product2_tokped = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''};
    const new_promotion_data = {promotion_name:'Duplicated Ongoing Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('tokopedia');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    // Set start time and end time as overlaped
    await discountBasicIndoPage.changeDuplicatedPrefilledDiscountDateToOverlaped(new_promotion_data);
    // Duplicate ongoing discount promotion - products should be empty
    await discountAddProductPage.verifyDuplicatedPrefilledDiscountProductsIsEmpty();
    await discountAddProductPage.addProductClickDraft();
    // verify promotion detail as a draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion();
    // Reset Filter - Duplicate Shopee
    await promotionPage.clickResetButton();
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('shopee');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    // Set start time and end time as overlaped
    await discountBasicIndoPage.changeDuplicatedPrefilledDiscountDateToOverlaped(new_promotion_data);
    // Duplicate ongoing discount promotion - products
    await discountAddProductPage.verifyDuplicatedPrefilledDiscountProducts(product1_shopee,product2_shopee);
    await discountAddProductPage.addProductClickLanjutkan();
    // Preview duplicated discount promotion
    await discountPreviewPage.previewCompleteShopeeDiscount(new_promotion_data,product1_tokped,product2_tokped);
    // verify email for failed creation discount
    // verify promotion detail as a draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion();
});
