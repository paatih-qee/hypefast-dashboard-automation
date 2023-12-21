const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const { MelakaCrmPage } = require('../../pages/saas-dashboard/Melaka_CrmPage');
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
test('User connect to shopee chat and validate chat page( tags: @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done  )', async ({page})=>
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
    await melakaCrmPage.validateNoChatConnection(newTab);
});

test('User validate connect to shopee chat, but have no chat( tags: @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done)', async ({page})=>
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

test('User connect to more than 1 shopee chat and shop, validate channel that not connect to chat( tags: @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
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
    await melakaCrmPage.validateNoChatConnection(newTab);
});

test('User connect chat, validate chat room list with empty order ( tags: @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const sender = {sender_name:'abdullatifrizky',sender_shop:'Adii Shop'}

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.validateNoChatOpen(newTab);
    // search chat, still on defer task
    await melakaCrmPage.searchChatRoom(newTab, sender)
    // open chat
    await melakaCrmPage.openChatRoom(newTab);
    await melakaCrmPage.validateOpenedChatRoom(newTab, sender);
    await melakaCrmPage.validateEmptyOrder(newTab);
});

test('User connect chat, validate chat room list and product tab ( tags: @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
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
    await melakaCrmPage.searchChatRoom(newTab, sender)
    // open chat
    await melakaCrmPage.openChatRoom(newTab);
    await melakaCrmPage.accessProdTab(newTab);
    await melakaCrmPage.getAndSendProductFirst(newTab, product);
    // validate chat product
});

test('User connect chat, validate send image attachment ( tags: @crm-error )', async ({page})=>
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

test('User connect chat, validate send quick reply( tags: @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const sender = {sender_name:'abdullatifrizky',sender_shop:'Adii Shop'};
    const product = {product_name:'', product_price:''};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    //await homePage.clickKoneksiTokoOnlineMenu();
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.validateNoChatOpen(newTab);
    // search chat , still on defer task
    await melakaCrmPage.searchChatRoom(newTab, sender)
    // open chat
    await melakaCrmPage.openChatRoom(newTab);
    await melakaCrmPage.validateOpenedChatRoom(newTab, sender);
    await melakaCrmPage.sendQuickReply(newTab);
    // validate last chat using quick reply image
});

test('User connect chat, validate using quick reply and edit quick reply( tags: @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const sender = {sender_name:'abdullatifrizky',sender_shop:'Adii Shop'};
    const product = {product_name:'', product_price:''};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    //await homePage.clickKoneksiTokoOnlineMenu();
    const newTab = await homePage.clickKelolaChatMenu();
    await melakaCrmPage.validateNoChatOpen(newTab);
    // search chat , still on defer task
    await melakaCrmPage.searchChatRoom(newTab, sender)
    // open chat
    await melakaCrmPage.openChatRoom(newTab);
    await melakaCrmPage.validateOpenedChatRoom(newTab, sender);
    await melakaCrmPage.validateEditChatQuick(newTab);
    // validate last chat using quick reply image
});

test('User only connect to 1 shopee shop , no chat connection ( tags:@crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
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
    await melakaCrmPage.validateNoChatConnection(newTab, shopee);
});

test('User only connect to 1 shopee chat , no shop connection ( tags: @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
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
    await melakaCrmPage.accessMPChatChannel(newTab, 'shopee')
    await melakaCrmPage.accessChatChannel(newTab, shop);
    await melakaCrmPage.searchChatRoom(newTab, sender)
    await melakaCrmPage.openChatRoom(newTab);
    await melakaCrmPage.validateOpenedChatRoom(newTab, sender);
    await melakaCrmPage.validateNoShopConnection(newTab, shopee);
});

test('Unverified user access chat page ( tags: @crm-shopee-nightly-paralel @crm-shopee-smoke-paralel @crm-done )', async ({page})=>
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

