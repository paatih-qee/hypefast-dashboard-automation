const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
let env = process.env.ENV;

let saaSDashboard, loginPage, homePage, mpConnectionPage, promotionPage

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    promotionPage = saaSDashboard.getPromotionPage();
    await loginPage.goToLoginPage();
});

test('(X - Tooltip) Access marketplace connection from campaign when user unverified ( tags: @melaka-mp-connection @melaka-multi-connection-regression-paralel @multi-connection)', async ({page})=>
{
    const unverified_account = {email:'unverified@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(unverified_account.email, unverified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectedforUnverifiedUser();
});

test('Access marketplace connection from campaign when user have no marketplace connection ( tags: @melaka-mp-connection @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.clickCreateNewPromotionButton();
    await promotionPage.verifyPopupAddMarketplaceConnectionAndStayOnPromotionPage();
    await promotionPage.clickCreateNewPromotionButton();
    await promotionPage.verifyPopupAddMarketplaceConnectionAndAccessMarketplaceConnectionPage();
    await mpConnectionPage.verifyNoMarketplaceConnected();
});

test('Add marketplace connection when user have no marketplace connection ( tags: @melaka-mp-connection @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyNoMarketplaceConnected();
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Tokopedia', 'Shopee', 'TikTok Shop');
});

test('Access marketplace connection from campaign when user have 1 marketplace connection ( tags: @melaka-mp-connection @melaka-multi-connection-regression-paralel @multi-connection)', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.clickCreateNewPromotionButton();
    await promotionPage.verifyPopupNoAddMarketplaceConnection();
});

// tc dropped because user can add more than 1 shope per marketplace
test('Add marketplace connection when user only have Tokopedia connection ( tags:  @tc-dropped)', async ({page})=>
{
    const account = {email:process.env[env+'_REGISTERED_EMAIL'], password:process.env[env+'_REGISTERED_PASSWORD']}

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateTotalConnectedStores();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('connected', 'Tokopedia');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Shopee');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'TikTok Shop');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Shopee', 'TikTok Shop');
    await mpConnectionPage.verifyMarketplaceConnectionDisableToBeAdded('Tokopedia');
});

// tc dropped because user can add more than 1 shope per marketplace
test('Add marketplace connection when user only have Shopee connection ( tags:  @tc-dropped)', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateTotalConnectedStores();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('connected', 'Shopee');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'TikTok Shop');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Tokopedia', 'TikTok Shop');
    await mpConnectionPage.verifyMarketplaceConnectionDisableToBeAdded('Shopee');
});

// tc dropped because user can add more than 1 shope per marketplace
test('Add marketplace connection when user only have TikTok Shop connection ( tags: @tc-dropped)', async ({page})=>
{
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateTotalConnectedStores();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Shopee');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('connected', 'TikTok Shop');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Tokopedia', 'Shopee');
    await mpConnectionPage.verifyMarketplaceConnectionDisableToBeAdded('TikTok Shop');
});

// Will be added later to create Melaka account that can connect to dummy account Tokopedia and Tiktok
test.skip('Add marketplace connection when user have both Tokopedia and TikTok Shop connection ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:'Testingdev123!'};
    const tokopedia = {name:'Tokopedia', shop_name:'', url:''};
    const tiktok = {name:'TikTok Shop', shop_name:'', url:''};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyListMarketplaceConnected(tokopedia, tiktok);
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Shopee');
    await mpConnectionPage.verifyMarketplaceConnectionDisableToBeAdded('Tokopedia', 'TikTok Shop');
});

// Will be added later to create Melaka account that can connect to dummy account Shopee and Tiktok
test.skip('Add marketplace connection when user have both Shopee and TikTok Shop connection ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'', password:'Testingdev123!'};
    const shopee = {name:'Shopee', shop_name:'', url:''};
    const tiktok = {name:'TikTok Shop', shop_name:'', url:''};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyListMarketplaceConnected(shopee, tiktok);
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Tokopedia');
    await mpConnectionPage.verifyMarketplaceConnectionDisableToBeAdded('Shopee', 'TikTok Shop');
});

test('Add marketplace connection when user have both Tokopedia, Shopee and TikTok Shop connection ( tags: @melaka-mp-connection @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const tokopedia = {name:'Tokopedia', shop_name:'SellerAPI-SaaS Staging', url:'/sellerapi-saasstaging'};
    const shopee = {name:'Shopee', shop_name:'Adii Shop', url:'/shop/859209688'};
    const tiktok = {name:'TikTok Shop', shop_name:'hypetest50', url:''};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateTotalConnectedStores();
    await mpConnectionPage.verifyTokopediaShop(tokopedia);
    await mpConnectionPage.verifyShopeeShop(shopee);
    await mpConnectionPage.verifyTiktokShop(tiktok);
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Tokopedia','Shopee','TikTok Shop');
});

// new test case from multi connection

test('User validate select tokopedia as marketplace and validate labels ( tags: @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/multi-connection-mp/add-connection/validate input labels for tokopedia.txt
        - testcase/melaka/multi-connection-mp/add-connection/validate it show labels after user select tokopedia as marketplace.tx
        - testcase/melaka/multi-connection-mp/add-connection/validate add connection form, user select tokopedia.txt
        - testcase/melaka/multi-connection-mp/add-connection/user click add new marketplace connection, validate add connection popup.txt
    */

    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.validateTokopediaLabel();
});

test('User validate account with 5 shopee shop connection ( tags: @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection @done-test )', async ({page})=>
{
    /* Test Cases Link :
        
    */

    const account = {email:'fiveshopee@sdet.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateFiveShopeeShop();
    await mpConnectionPage.validateZeroTokopediaShop();
    await mpConnectionPage.validateZeroTiktokShop();
    await mpConnectionPage.validateShopeeMainShop();
});

test('User validate account with 5 tokopedia shop connection ( tags: @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection @done-test)', async ({page})=>
{
    /* Test Cases Link :
        
    */

    const account = {email:'fivetokped@sdet.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateFiveTokopediaShop();
    await mpConnectionPage.validateZeroShopeeShop();
    await mpConnectionPage.validateZeroTiktokShop();
    await mpConnectionPage.validateTokopediaMainShop();
});

test('User validate account with 5 tiktok shop connection ( tags: @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection @done-test)', async ({page})=>
{
    /* Test Cases Link :
        
    */

    const account = {email:'fivetiktok@sdet.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateFiveTiktokShop();
    await mpConnectionPage.validateZeroTokopediaShop();
    await mpConnectionPage.validateZeroShopeeShop();
    await mpConnectionPage.validateTiktokMainShop();
    
});

test('User validate account with 5 omni shop connection ( tags: @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection @done-test)', async ({page})=>
{
    /* Test Cases Link :
        
    */

    const account = {email:'fiveomni@sdet.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateFiveTiktokShop();
    await mpConnectionPage.validateFiveTokopediaShop();
    await mpConnectionPage.validateFiveShopeeShop();
    await mpConnectionPage.validateOmniMainShop();
});

test('User validate account with no shopee quota ( tags: @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection @done-test )', async ({page})=>
{
    /* Test Cases Link :
        
    */

    const account = {email:'fiveshopee@sdet.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.noShopeeQuota();
});

test('User validate account with no tokopedia quota ( tags: @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection @done-test)', async ({page})=>
{
    /* Test Cases Link :
        
    */

    const account = {email:'fivetokped@sdet.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.noTokopediaQuota();
});

test('User validate account with no tiktok quota ( tags: @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection @done-test)', async ({page})=>
{
    /* Test Cases Link :
        
    */

    const account = {email:'fivetiktok@sdet.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.noTiktokQuota();
});

test('User validate account with no connection to any shop ( tags:@done-test @melaka-multi-connection-regression-paralel @multi-connection )', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateEmptyConnection();
});

test.skip('User validate tokopedia connection "dalam proses" ( tags: @multi-connection)', async ({page})=>
{
    /* Test Cases Link :
        
    */

    const account = {email:'expiredomni@sdet.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    // validate tokopedia dalam proses
});

test.skip('User validate tokopedia connection "menunggu dihapus" ( tags: @multi-connection)', async ({page})=>
{
    /* Test Cases Link :
        
    */

    const account = {email:'expiredomni@sdet.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    // validate tokopedia menunggu dihapus
});

test('User validate tokopedia connection count and label ( tags: @melaka-multi-connection-regression-paralel @multi-connection @done-test)', async ({page})=>
{
    /* Test Cases Link :
        
    */

    const account = {email:'expiredomni@sdet.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    // validate tokopedia connection count and quota
    await mpConnectionPage.validateTokpedCount();
});

test('User validate shopee expired and shopee connection count ( tags: @melaka-multi-connection-regression-paralel @multi-connection @done-test)', async ({page})=>
{
    /* Test Cases Link :
        
    */

    const account = {email:'expiredomni@sdet.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    // validate shopeee expired and count connection
    await mpConnectionPage.validateShopeeExpired();
});

test('User validate tiktok expired and conection count ( tags: @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection @done-test)', async ({page})=>
{
    /* Test Cases Link :
        
    */

    const account = {email:'expiredomni@sdet.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    // validate shopeee expired
    await mpConnectionPage.validateTiktokExpired();
});

test('Validate new initial page for Koneksi Toko Online when user does not have any connection to Marketplace ( tags: )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/user-activation-revamp/[SAAS-10037] User goes to Toko Online page when not yet connect to any Marketplace/Validate new initial page for Koneksi Toko Online when user does not have any connection to Marketplace.txt
    */

    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
});

test('Validate Whatsapp CS Melaka in no connection marketplace page ( tags: )', async ({page}) => 
{
    /* Test Cases Link :
        - testcase/melaka/user-activation-revamp/[SAAS-10037] User goes to Toko Online page when not yet connect to any Marketplace/User click hubungi CS Melaka, validate user redirect to wa.me.txt
    */
    
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    //click Whatsapp CS and validate the redirection
});
