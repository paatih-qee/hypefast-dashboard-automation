const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    homePage = saaSDashboard.getHomePage();
    loginPage = saaSDashboard.getLoginPage();
    sellingIdeaPage = saaSDashboard.getSellingIdeaPage();
    loginPopupPage = saaSDashboard.getLoginPopupPage();
});

test('Selling Idea from validation as a Guest User ( tags: @melaka-selling-idea )', async ({page})=>
{
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const inquiry_241 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan hijau. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const inquiry_9 = 'Baju polo';
    const inquiry_10 = 'Baju polos';

    await landingPage.goToLandingpage();
    // https://hypefast-it.atlassian.net/browse/QB-1393 https://hypefast-it.atlassian.net/browse/QB-1397
    await landingPage.goToSellingIdeasPageFromHeader();
    // https://hypefast-it.atlassian.net/browse/QB-1446
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selecTopic();
    await landingPage.goToHomePage();
    // https://hypefast-it.atlassian.net/browse/QB-1394
    await landingPage.goToSellingIdeasPageFromBanner();
    // https://hypefast-it.atlassian.net/browse/QB-1446
    await sellingIdeaPage.validateShowingTopicPopup();
    // https://hypefast-it.atlassian.net/browse/QB-1424
    await sellingIdeaPage.selecTopic();
    await sellingIdeaPage.validateTopicSelected();
    await sellingIdeaPage.validateChangeTopicLink();
    await sellingIdeaPage.validateToneSelected();
    // https://hypefast-it.atlassian.net/browse/QB-1430
    await sellingIdeaPage.validateAdditionalInfoPlaceholder();
    // https://hypefast-it.atlassian.net/browse/QB-1448
    await sellingIdeaPage.validateTooltipAdditionalInfo();
    await sellingIdeaPage.validateSearchIdeasButton();
    await sellingIdeaPage.inputAdditionalInfo(newTab, inquiry_9);
    await sellingIdeaPage.inputAdditionalInfo(newTab, inquiry_10);
    await sellingIdeaPage.inputAdditionalInfo(newTab, inquiry_241);
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry();
    await sellingIdeaPage.changeTone();
    await sellingIdeaPage.validateToneSelected();
    await sellingIdeaPage.changeTopic();
    await sellingIdeaPage.selecTopic();
    await sellingIdeaPage.validateTopicSelected();
    await sellingIdeaPage.validateChangeTopicLink();
    await sellingIdeaPage.inputAdditionalInfo(newTab, inquiry_240);
    await sellingIdeaPage.clickSearchIdea();
    // https://hypefast-it.atlassian.net/browse/QB-1435
    await sellingIdeaPage.validateTNCPopup();
    await sellingIdeaPage.openTNCLink();
});

test('Selling Idea from validation as a Logged-in User( tags: @melaka-selling-idea )', async ({page})=>
{
    // https://hypefast-it.atlassian.net/browse/QB-1395 https://hypefast-it.atlassian.net/browse/QB-1398
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const inquiry_241 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan hijau. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const inquiry_9 = 'Baju polo';
    const inquiry_10 = 'Baju polos';
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickGoToLandingPage();
    await landingPage.goToSellingIdeasPageFromHeader();
    // https://hypefast-it.atlassian.net/browse/QB-1447
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selecTopic();
    await landingPage.goToHomePage();
    // https://hypefast-it.atlassian.net/browse/QB-1396
    await landingPage.goToSellingIdeasPageFromBanner();
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selecTopic();
    await landingPage.goToDashboardPage();
    // https://hypefast-it.atlassian.net/browse/QB-1445
    await homePage.goToSellingIdeasMenu();
    await sellingIdeaPage.validateShowingTopicPopup();
    // https://hypefast-it.atlassian.net/browse/QB-1425
    await sellingIdeaPage.selecTopic();
    await sellingIdeaPage.validateTopicSelected();
    await sellingIdeaPage.validateChangeTopicLink();
    await sellingIdeaPage.validateToneSelected();
    // https://hypefast-it.atlassian.net/browse/QB-1431
    await sellingIdeaPage.validateAdditionalInfoPlaceholder();
    // https://hypefast-it.atlassian.net/browse/QB-1449
    await sellingIdeaPage.validateTooltipAdditionalInfo();
    await sellingIdeaPage.validateSearchIdeasButton();
    await sellingIdeaPage.inputAdditionalInfo(newTab, inquiry_9);
    await sellingIdeaPage.inputAdditionalInfo(newTab, inquiry_10);
    await sellingIdeaPage.inputAdditionalInfo(newTab, inquiry_241);
    await sellingIdeaPage.inputAdditionalInfo(newTab, inquiry_240);
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry();
    await sellingIdeaPage.changeTone();
    await sellingIdeaPage.validateToneSelected();
    await sellingIdeaPage.changeTopic();
    await sellingIdeaPage.selecTopic();
    await sellingIdeaPage.validateTopicSelected();
    await sellingIdeaPage.validateChangeTopicLink();
});

test('As a Guest User access Selling Idea from header and submit inquiry for the first time until result validation ( tags: @melaka-selling-idea )', async ({page})=>
{
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const topic = 'Inspirasi Caption & Hashtag Untuk Tiktok Video';
    // https://hypefast-it.atlassian.net/browse/QB-1393
    await landingPage.goToSellingIdeasPageFromHeader();
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selecTopic();
    await sellingIdeaPage.validateTopicSelected();
    await sellingIdeaPage.validateToneSelected();
    await sellingIdeaPage.validateLoadingProcess('invisible');
    await sellingIdeaPage.inputAdditionalInfo(newTab, inquiry_240);
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry(newTab, topic)
    await sellingIdeaPage.clickSearchIdea();
    await sellingIdeaPage.validateTNCPopup();
    await sellingIdeaPage.agreeTNCAndContinueInquiry();
    await sellingIdeaPage.validateLoadingProcess(newTab, 'visible');
    // https://hypefast-it.atlassian.net/browse/QB-1459
    await sellingIdeaPage.validateResultAfterSubmitInquiry(newTab, topic, '2');
    // https://hypefast-it.atlassian.net/browse/QB-1453
    await sellingIdeaPage.validateAndCloseDisclaimerPopup(newTab);
    // https://hypefast-it.atlassian.net/browse/QB-1455
    await sellingIdeaPage.validateCopyAnswer(newTab);
});

test('As a Logged-in User access Selling Idea from sidebar submit inquiry until result validation when quota is sufficient ( tags: @melaka-selling-idea )', async ({page})=>
{
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const inquiry_208 = 'Baju anak-anak berbahan katun yang berkualitas premium, model keren, harga bersaing cocok untuk dijual kembali, dan memiliki variasi gambar lucu yang banyak. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const topic = 'Inspirasi Caption & Hashtag Untuk Tiktok Video';
    const account = {email:'', password:''};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSellingIdeasMenu();
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selecTopic();
    await sellingIdeaPage.validateTopicSelected();
    await sellingIdeaPage.validateToneSelected();
    await sellingIdeaPage.validateAdditionalInfoPlaceholder();
    await sellingIdeaPage.validateLoadingProcess('invisible');
    await sellingIdeaPage.inputAdditionalInfo(newTab, inquiry_240);
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry(newTab, topic)
    await sellingIdeaPage.clickSearchIdea();
    await sellingIdeaPage.validateLoadingProcess(newTab, 'visible');
    // https://hypefast-it.atlassian.net/browse/QB-1450
    await sellingIdeaPage.validateResultAfterSubmitInquiry(newTab, topic, '1');
    // https://hypefast-it.atlassian.net/browse/QB-1454
    await sellingIdeaPage.validateAndCloseDisclaimerPopup(newTab);
    // https://hypefast-it.atlassian.net/browse/QB-1456
    await sellingIdeaPage.validateCopyAnswer(newTab);
    // https://hypefast-it.atlassian.net/browse/QB-1451
    await sellingIdeaPage.clickSearchIdea();
    await sellingIdeaPage.validateLoadingProcess(newTab, 'visible');
    await sellingIdeaPage.validateResultAfterSubmitInquiry(newTab, topic, '2');
    // https://hypefast-it.atlassian.net/browse/QB-1452
    await sellingIdeaPage.inputAdditionalInfo(newTab, inquiry_208);
    await sellingIdeaPage.validateLoadingProcess(newTab, 'visible');
    await sellingIdeaPage.validateResultAfterSubmitInquiry(newTab, topic, '3');
});

test('As a Guest User access Selling Idea from banner and submit inquiry not for the first time and login as Melaka User( tags: @melaka-selling-idea )', async ({page})=>
{
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const topic = 'Inspirasi Caption & Hashtag Untuk Tiktok Video';
    const account = {email:'', password:''};

    // https://hypefast-it.atlassian.net/browse/QB-1394
    await landingPage.goToSellingIdeasPageFromBanner();
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selecTopic();
    await sellingIdeaPage.validateTopicSelected();
    await sellingIdeaPage.validateToneSelected();
    await sellingIdeaPage.validateAdditionalInfoPlaceholder();
    await sellingIdeaPage.validateLoadingProcess('invisible');
    await sellingIdeaPage.inputAdditionalInfo(newTab, inquiry_240);
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry(newTab, topic)
    await sellingIdeaPage.clickSearchIdea();
    // https://hypefast-it.atlassian.net/browse/QB-1439
    await loginPopupPage.loginWithValidCredentials(email, password);
    // https://hypefast-it.atlassian.net/browse/QB-1442
    await sellingIdeaPage.validateTopicSelected();
    await sellingIdeaPage.validateToneSelected();
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry(newTab, topic);
    // validate inquiry
});

test('As a Guest User access Selling Idea from header and submit inquiry not for the first time and register to Melaka ( tags: @melaka-selling-idea )', async ({page})=>
{
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const topic = 'Inspirasi Caption & Hashtag Untuk Tiktok Video';
    // https://hypefast-it.atlassian.net/browse/QB-1393
    await landingPage.goToSellingIdeasPageFromHeader();
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selecTopic();
    await sellingIdeaPage.validateTopicSelected();
    await sellingIdeaPage.validateToneSelected();
    await sellingIdeaPage.validateAdditionalInfoPlaceholder();
    await sellingIdeaPage.validateLoadingProcess('invisible');
    await sellingIdeaPage.inputAdditionalInfo(newTab, inquiry_240);
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry(newTab, topic)
    await sellingIdeaPage.clickSearchIdea();
    // https://hypefast-it.atlassian.net/browse/QB-1439
    await loginPopupPage.registerToMelakaWithValidData(user)
    // https://hypefast-it.atlassian.net/browse/QB-1442
    await sellingIdeaPage.validateTopicSelected();
    await sellingIdeaPage.validateToneSelected();
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry(newTab, topic)
    // validate inquiry
});

test('As a Guest User access Selling Idea when daily quota is Insufficient ( tags: @melaka-selling-idea )', async ({page})=>
{
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const topic = 'Inspirasi Caption & Hashtag Untuk Tiktok Video';
    const account = {email:'', password:''};

    // https://hypefast-it.atlassian.net/browse/QB-1394
    await landingPage.goToSellingIdeasPageFromBanner();
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selecTopic();
    await sellingIdeaPage.validateToneSelected('disabled');
    await sellingIdeaPage.validateInputAdditionalDisabled(newTab);
    await sellingIdeaPage.validateErrorQuotaInsufficient(newTab, topic, quota)
    // https://hypefast-it.atlassian.net/browse/QB-1440
    await sellingIdeaPage.clickExplorationButton(newTab);
    await loginPopupPage.loginWithValidCredentials(email, password);
    // https://hypefast-it.atlassian.net/browse/QB-1443
    await homePage.goToSellingIdeasMenu();
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selecTopic();
    await sellingIdeaPage.validateToneSelected('disabled');
    await sellingIdeaPage.validateInputAdditionalDisabled(newTab);
    await sellingIdeaPage.validateErrorQuotaInsufficient(newTab, topic, quota)
});

test('As a Logged-in User access Selling Idea when User quota is Insufficient( tags: @melaka-selling-idea )', async ({page})=>
{
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const topic = 'Inspirasi Caption & Hashtag Untuk Tiktok Video';
    const account = {email:'', password:''};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSellingIdeasMenu();
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selecTopic();
    await sellingIdeaPage.validateToneSelected('disabled');
    await sellingIdeaPage.validateInputAdditionalDisabled(newTab);
    await sellingIdeaPage.validateErrorQuotaInsufficient(newTab, topic, quota);
    // https://hypefast-it.atlassian.net/browse/QB-1460
    await sellingIdeaPage.clickExplorationButton(newTab);
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickLogoutButton();
    await loginPage.verifySucessLogout();
});
