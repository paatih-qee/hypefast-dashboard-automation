const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const { MelakaCrmPage } = require('../../pages/saas-dashboard/Melaka_CrmPage');
const randomizer = require('../../helper/randomizer_user_saas');
let env = process.env.ENV;

let saaSDashboard, loginPage, homePage, mpConnectionPage, promotionPage, melakaCrmPage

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
    melakaCrmPage = saaSDashboard.getMelakaCrmPage();
    await loginPage.goToLoginPage();
});

// validate connect to shopee chat and shopee shop
test('User connect to shopee chat and validate chat page( tags: @crm @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done  )', async ({page})=>
{
    /* Test Cases Link :
        
    */

    const account = {email:'fiveshopee@sdet.com', password:'Testingdev123!'};
    const shop3 = 'Five Omni Dummy 3';
    const shop4 = 'Five Omni Dummy 4';

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateFiveShopeeShop();
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.validateNoChatOpen(newTab);
    await melakaCrmPage.accessChatChannel(newTab, shop3);
    await melakaCrmPage.validateNoChat(newTab);
    await melakaCrmPage.accessChatChannel(newTab, shop4);
    await melakaCrmPage.validateNoChatConnection(newTab, 'Shopee');
});

test('User validate connect to shopee chat, but have no chat( tags: @crm @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done)', async ({page})=>
{
    /* Test Cases Link :
        
    */

    const account = {email:'fiveshopee@sdet.com', password:'Testingdev123!'};
    const shop3 = 'Five Omni Dummy 3';

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateFiveShopeeShop();
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.validateNoChatOpen(newTab);
    await melakaCrmPage.accessChatChannel(newTab, shop3);
    await melakaCrmPage.validateNoChat(newTab);
});

test('User connect to more than 1 shopee chat and shop, validate channel that not connect to chat( tags: @crm @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
{
    /* Test Cases Link :
        
    */

    const account = {email:'fiveshopee@sdet.com', password:'Testingdev123!'};
    const shop4 = 'Five Omni Dummy 4';

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateFiveShopeeShop();
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.validateNoChatOpen(newTab);
    await melakaCrmPage.accessChatChannel(newTab, shop4);
    await melakaCrmPage.validateNoChatConnection(newTab, 'Shopee');
});

test('User connect chat, validate chat room list with empty order ( tags: @crm @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const sender = {sender_name:'abdullatifrizky',sender_shop:'Adii Shop'}

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.validateNoChatOpen(newTab);
    // search chat, still on defer task
    await melakaCrmPage.searchChatRoom(newTab, sender.sender_name)
    // open chat
    await melakaCrmPage.openChatRoom(newTab);
    await melakaCrmPage.validateOpenedChatRoom(newTab, sender);
    await melakaCrmPage.validateEmptyOrder(newTab);
});

test('User connect chat, validate chat room list and product tab ( tags: @crm @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
{
    const account = {email:'multia@sdet.com', password:'Testingdev123!'};
    const sender = {sender_name:'abdullatifrizky',sender_shop:'Hype 11'};
    const product = {product_name:'', product_price:''};
    const shop = 'Hype 11';

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    //await homePage.clickKoneksiTokoOnlineMenu();
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.validateNoChatOpen(newTab);
    await melakaCrmPage.accessChatChannel(newTab, shop);
    // search chat , still on defer task
    await melakaCrmPage.searchChatRoom(newTab, sender.sender_name)
    // open chat
    await melakaCrmPage.openChatRoom(newTab);
    await melakaCrmPage.accessProdTab(newTab);
    await melakaCrmPage.getAndSendProductFirst(newTab, product);
    // validate chat product
});

test('User connect chat, validate send image attachment ( tags: @crm @crm-error )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const sender = {sender_name:'abdullatifrizky',sender_shop:'Adii Shop'};
    const product = {product_name:'', product_price:''};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    //await homePage.clickKoneksiTokoOnlineMenu();
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.validateNoChatOpen(newTab);
    // search chat , still on defer task
    // await melakaCrmPage.searchChatRoom(newTab, sender)
    // open chat
    await melakaCrmPage.openChatRoom(newTab);
    await melakaCrmPage.sendImageAttachment(newTab);
    // validate chat image
});

test('User connect chat, validate send quick reply( tags: @crm @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const sender = {sender_name:'abdullatifrizky',sender_shop:'Adii Shop'};
    const product = {product_name:'', product_price:''};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    //await homePage.clickKoneksiTokoOnlineMenu();
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.validateNoChatOpen(newTab);
    // search chat , still on defer task
    await melakaCrmPage.searchChatRoom(newTab, sender.sender_name)
    // open chat
    await melakaCrmPage.openChatRoom(newTab);
    await melakaCrmPage.validateOpenedChatRoom(newTab, sender);
    await melakaCrmPage.sendQuickReply(newTab);
    // validate last chat using quick reply image
});

test('User connect chat, validate using quick reply and edit quick reply( tags: @crm @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const sender = {sender_name:'abdullatifrizky',sender_shop:'Adii Shop'};
    const product = {product_name:'', product_price:''};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    //await homePage.clickKoneksiTokoOnlineMenu();
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.validateNoChatOpen(newTab);
    // search chat , still on defer task
    await melakaCrmPage.searchChatRoom(newTab, sender.sender_name)
    // open chat
    await melakaCrmPage.openChatRoom(newTab);
    await melakaCrmPage.validateOpenedChatRoom(newTab, sender);
    await melakaCrmPage.validateEditChatQuick(newTab);
    // validate last chat using quick reply image
});

test('User only connect to 1 shopee shop , no chat connection ( tags: @crm @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
{
    const account = {email:'shopeeshoponly@sdet.com', password:'Testingdev123!'};
    const shopee = {name:'Shopee', shop_name:'tokohptest47', url:'/shop/1031865065'};
    const shop = 'tokohptest47';

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    // validate only connect to shopee shop no chat
    await mpConnectionPage.validateOnlyShopConnected(shopee);
    await homePage.validateInappChatNoChatConnection();
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.validateNoChatOpen(newTab);
    // user access channel
    await melakaCrmPage.accessChatChannel(newTab, shop);
    await melakaCrmPage.validateNoChatConnection(newTab, shopee.name);
});

test('User only connect to 1 shopee chat , no shop connection ( tags: @crm @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
{
    const account = {email:'shopeechatonly@sdet.com', password:'Testingdev123!'};
    const shopee = {name:'Shopee', shop_name:'tokohptest47', url:'/shop/1031865065'};
    const shop = 'tokohptest47';
    const sender = {sender_name:'abdullatifrizky',sender_shop:'tokohptest47'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    // validate only connect to shopee shop no chat
    await mpConnectionPage.validateOnlyChatConnected(shopee);
    await homePage.validateInappChatNoNotif();
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.validateNoChatOpen(newTab);
    // user access channel
    await melakaCrmPage.accessMPChatChannel(newTab, 'Shopee')
    await melakaCrmPage.accessChatChannel(newTab, shop);
    await melakaCrmPage.searchChatRoom(newTab, sender.sender_name)
    await melakaCrmPage.openChatRoom(newTab);
    await melakaCrmPage.validateOpenedChatRoom(newTab, sender);
    await melakaCrmPage.validateNoShopConnection(newTab, shopee);
});

test('Unverified user access chat page ( tags: @crm @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
{
    const account = {email:'unverified@mail.com', password:'Testingdev123!'};
    const shopee = {name:'Shopee', shop_name:'tokohptest47', url:'/shop/1031865065'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    // validate only connect to shopee shop no chat
    await mpConnectionPage.validateUnverifiedMPConnectionPage(shopee);
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.validateUnverifiedChatPage(newTab);
});

test('Validate connection chat automatically connected when tokopedia marketplace connection connected ( tags: @crm @crm-tokopedia @crm-tokopedia-nightly @crm-tokopedia-smoke )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to online store connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate tokopedia marketplace connection is connected
    await mpConnectionPage.validateStatusTokopediaMarketplaceAndChatConnection(0, 'Terkoneksi');
    // Validate tokopedia chat connection is connected
    await mpConnectionPage.validateStatusTokopediaMarketplaceAndChatConnection(1, 'Terkoneksi');
});

test('Validate user will see no connection state on chat page when there is no connection tokopedia ( tags: @crm @crm-tokopedia @crm-tokopedia-nightly @crm-tokopedia-smoke )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to online store connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate there is no tokopedia marketplace connection
    await mpConnectionPage.validateThereIsNoTokopediaMarketplaceConnection();
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.accessMPChatChannel(newTab, 'Tokopedia')
    // Validate user will see no connection state on chat page when there is no connection tokopedia
    await melakaCrmPage.validateNoChatConnection(newTab, 'Tokopedia');
});

test('Validate all shop channel connected list from tokopedia is shown when user click channel tokopedia from side bar chat page ( tags: @crm @crm-tokopedia @crm-tokopedia-nightly @crm-tokopedia-smoke )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const shop_name = 'SellerAPI-SaaS Staging'
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to manage chat page
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.accessMPChatChannel(newTab, 'Tokopedia')
    // Validate all shop channel connected list from tokopedia is shown when user click channel tokopedia from side bar chat page
    await melakaCrmPage.validateTokopediaShopChannelShown(newTab, shop_name);
});

test('Validate user will see empty state shown when user already connect to tokopedia marketplace and still there is no chat yet ( tags: @crm @crm-tokopedia )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const shop_name = 'SellerAPI-SaaS Staging'
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to manage chat page
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.accessMPChatChannel(newTab, 'Tokopedia')
    // Choose spesific shop
    await melakaCrmPage.accessChatChannel(newTab, shop_name);
    // Validate all shop channel connected list from tokopedia is shown when user click channel tokopedia from side bar chat page
    await melakaCrmPage.validateNoChat(newTab);
});

test('Validate send chat button will disable or enable ( tags: @crm @crm-tokopedia @crm-tokopedia-nightly @crm-tokopedia-smoke )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const shop_name = 'SellerAPI-SaaS Staging'
    const buyer_name = 'Tokopedia Seller'
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to manage chat page
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.accessMPChatChannel(newTab, 'Tokopedia')
    // Search buyer name on chat room list
    await melakaCrmPage.searchChatRoom(newTab, buyer_name)
    // Open chat from spesific chat channel
    await melakaCrmPage.openChatRoom(newTab);
    // Validate header chat room
    await melakaCrmPage.validateHeaderChatRoom(newTab, shop_name, buyer_name)
    // Validate send chat button will disable if there is no value on reply text area
    await melakaCrmPage.validateSendChatButtonWillDisableWhenReplyChatBoxIsEmpty(newTab);
    // Validate send chat button will disable if there is no value on reply text area
    await melakaCrmPage.validateSendChatButtonWillEnableWhenReplyChatBoxIsNotEmpty(newTab);
});

test('Validate empty state shown on order tab if there is no product yet from tokopedia ( tags: @crm @crm-tokopedia @crm-tokopedia-nightly @crm-tokopedia-smoke )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const shop_name = "SellerAPI-SaaS Staging"
    const buyer_name = "Joni Mustopa"
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to manage chat page
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.accessMPChatChannel(newTab, 'Tokopedia')
    // Search buyer name on chat room list
    await melakaCrmPage.searchChatRoom(newTab, buyer_name)
    // Open chat from spesific chat channel
    await melakaCrmPage.openChatRoom(newTab);
    // Validate header chat room
    await melakaCrmPage.validateHeaderChatRoom(newTab, shop_name, buyer_name)
    // Validate empty order on chat room order tab
    await melakaCrmPage.validateEmptyOrder(newTab);
});

test('Validate empty state shown on product tab if there is no product yet from tokopedia ( tags: @crm @crm-tokopedia )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const shop_name = 'SellerAPI-SaaS Staging'
    const buyer_name = 'Tokopedia Seller'
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to manage chat page
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.accessMPChatChannel(newTab, 'Tokopedia')
    // Search buyer name on chat room list
    await melakaCrmPage.searchChatRoom(newTab, buyer_name)
    // Open chat from spesific chat channel
    await melakaCrmPage.openChatRoom(newTab);
    // Validate header chat room
    await melakaCrmPage.validateHeaderChatRoom(newTab, shop_name, buyer_name)
    // Validate empty order on chat room order tab
    await melakaCrmPage.validateEmptyProduct(newTab);
});

test('Validate user can reply buyer chat using free text ( tags: @crm @crm-tokopedia @crm-tokopedia-nightly @crm-tokopedia-smoke )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const shop_name = "SellerAPI-SaaS Staging"
    const buyer_name = "PT HYPEFAST KARYA NUSANTARA's Seller API Test Account"
    const chat_text = {free_text: await randomizer.RandomChat()}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to manage chat page
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.accessMPChatChannel(newTab, 'Tokopedia')
    // Search buyer name on chat room list
    await melakaCrmPage.searchChatRoom(newTab, buyer_name)
    // Open chat from spesific chat channel
    await melakaCrmPage.openChatRoom(newTab);
    // Validate header chat room
    await melakaCrmPage.validateHeaderChatRoom(newTab, shop_name, buyer_name)
    // Validate user can reply buyer chat using free text
    await melakaCrmPage.replyBuyerChat(newTab, chat_text.free_text);
});
