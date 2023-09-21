const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
let saaSDashboard, env, landingPage, homePage, loginPage, sellingIdeaPage, loginPopupPage

test.describe.configure({ mode: 'parallel' });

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
    env = process.env.ENV;
});

test('Selling Idea from validation as a Guest User ( tags: @melaka-selling-idea @melaka-smoke-test-selling-ideas-parallel )', async ({page})=>
{
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const inquiry_241 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan hijau. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const inquiry_9 = 'Baju polo';
    const inquiry_10 = 'Baju polos';
    const inquiry_0 = '';
    const topic = 'Inspirasi Caption & Hashtag Untuk Tiktok Video';
    const category = 'Copywriting'

    await landingPage.goToLandingpage();
    // https://hypefast-it.atlassian.net/browse/QB-1393 https://hypefast-it.atlassian.net/browse/QB-1397
    let newTab = await landingPage.goToSellingIdeasPageFromHeader();
    // https://hypefast-it.atlassian.net/browse/QB-1446
    await sellingIdeaPage.validateShowingTopicPopup(newTab);
    await sellingIdeaPage.selectTopic(topic,newTab);
    await sellingIdeaPage.validateTopicSelected(topic, category,newTab);
    await sellingIdeaPage.validateToneSelected('Bersahabat', 'enabled',newTab);
    // https://hypefast-it.atlassian.net/browse/QB-1448
    await sellingIdeaPage.validateTooltipAdditionalInfo(newTab);
    await sellingIdeaPage.validateSearchIdeasButton(inquiry_0,newTab);
    await sellingIdeaPage.inputAdditionalInfo(topic, inquiry_9,newTab);
    await sellingIdeaPage.inputAdditionalInfo(topic, inquiry_10,newTab);
    await sellingIdeaPage.inputAdditionalInfo(topic, inquiry_241,newTab);
    // Defect ==> https://hypefast-it.atlassian.net/browse/SAAS-7990
    // await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry('Guest-Defect', topic, '1',newTab);
    await sellingIdeaPage.changeTone('Cerdas',newTab);
    await sellingIdeaPage.validateToneSelected('Cerdas', 'enabled',newTab);
    await sellingIdeaPage.validateChangeTopicLink('enabled',newTab);
    await sellingIdeaPage.inputAdditionalInfo(topic, inquiry_240,newTab);
    await sellingIdeaPage.clickSearchIdea(newTab);
    // https://hypefast-it.atlassian.net/browse/QB-1435
    // Defect ==> https://hypefast-it.atlassian.net/browse/SAAS-7990
    await sellingIdeaPage.validateTNCPopup(newTab);
    await sellingIdeaPage.openTNCLink(newTab);
    await sellingIdeaPage.openPolicyLink(newTab);
});

test('[Defect SAAS-7990] Selling Idea from validation as a Guest User ( tags: @melaka-selling-idea @melaka-regression-selling-ideas-parallel @melaka-parallel-production )', async ({page})=>
{
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const inquiry_241 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan hijau. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const inquiry_9 = 'Baju polo';
    const inquiry_10 = 'Baju polos';
    const inquiry_0 = '';
    const topic = 'Inspirasi Caption & Hashtag Untuk Tiktok Video';
    const category = 'Copywriting'

    await landingPage.goToLandingpage();
    // https://hypefast-it.atlassian.net/browse/QB-1393 https://hypefast-it.atlassian.net/browse/QB-1397
    let newTab = await landingPage.goToSellingIdeasPageFromHeader();
    // https://hypefast-it.atlassian.net/browse/QB-1446
    await sellingIdeaPage.validateShowingTopicPopup(newTab);
    await sellingIdeaPage.selectTopic(topic,newTab);
    await sellingIdeaPage.validateTopicSelected(topic, category,newTab);
    await sellingIdeaPage.validateToneSelected('Bersahabat', 'enabled',newTab);
    // https://hypefast-it.atlassian.net/browse/QB-1448
    await sellingIdeaPage.validateTooltipAdditionalInfo(newTab);
    await sellingIdeaPage.validateSearchIdeasButton(inquiry_0,newTab);
    await sellingIdeaPage.inputAdditionalInfo(topic, inquiry_9,newTab);
    await sellingIdeaPage.inputAdditionalInfo(topic, inquiry_10,newTab);
    await sellingIdeaPage.inputAdditionalInfo(topic, inquiry_241,newTab);
    // Defect ==> https://hypefast-it.atlassian.net/browse/SAAS-7990
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry('Guest', topic, '1',newTab);
    await sellingIdeaPage.changeTone('Cerdas',newTab);
    await sellingIdeaPage.validateToneSelected('Cerdas', 'enabled',newTab);
    await sellingIdeaPage.validateChangeTopicLink('enabled',newTab);
    await sellingIdeaPage.inputAdditionalInfo(topic, inquiry_240,newTab);
    await sellingIdeaPage.clickSearchIdea(newTab);
    // https://hypefast-it.atlassian.net/browse/QB-1435
    await sellingIdeaPage.validateTNCPopup(newTab);
    await sellingIdeaPage.openTNCLink(newTab);
    await sellingIdeaPage.openPolicyLink(newTab);

    // Defect ==> https://hypefast-it.atlassian.net/browse/SAAS-7990
});

test('Selling Idea placeholder validation as a Guest User ( tags: @melaka-selling-idea @melaka-smoke-test-selling-ideas-parallel @melaka-regression-selling-ideas-parallel @melaka-parallel-production )', async ({page})=>
{
    const topic = 'Inspirasi Caption & Hashtag Untuk Tiktok Video';
    test.slow();
    await landingPage.goToLandingpage();
    // https://hypefast-it.atlassian.net/browse/QB-1393 https://hypefast-it.atlassian.net/browse/QB-1397
    let newTab = await landingPage.goToSellingIdeasPageFromHeader();
    // https://hypefast-it.atlassian.net/browse/QB-1446
    await sellingIdeaPage.validateShowingTopicPopup(newTab);
    await sellingIdeaPage.selectTopic(topic, newTab);
    await sellingIdeaPage.validateAllPlaceholder(newTab);
});

test('Selling Idea from validation as a Logged-in User( tags: @melaka-selling-idea @melaka-smoke-test-selling-ideas-parallel @melaka-regression-selling-ideas-parallel @melaka-parallel-production)', async ({page})=>
{
    // https://hypefast-it.atlassian.net/browse/QB-1395 https://hypefast-it.atlassian.net/browse/QB-1398
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const inquiry_241 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan hijau. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const inquiry_9 = 'Baju polo';
    const inquiry_10 = 'Baju polos';
    const inquiry_0 = '';
    const topic = 'Ide Konten Email Marketing Campaigns';
    const topic2 = 'Ide Teknik Fotografi Untuk Katalog Produk di Tokopedia'
    const topic3 = 'Riset Produk Untuk Dijual'
    const category = 'Konten Marketing'
    const category2 = 'Fotografi'
    const category3 = 'Riset Produk'
    const email = process.env[env+'_SELLING_IDEA_USER_NAME'];
    const password = process.env[env+'_SELLING_IDEA_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.clickGoToLandingPage();
    let newTab = await landingPage.goToSellingIdeasPageFromHeader();
    // https://hypefast-it.atlassian.net/browse/QB-1447
    await sellingIdeaPage.validateShowingTopicPopup(newTab);
    await sellingIdeaPage.selectTopic(topic, newTab);
    await sellingIdeaPage.validateTopicSelected(topic, category, newTab);
    await landingPage.goToDashboardPage(newTab);
    // https://hypefast-it.atlassian.net/browse/QB-1445
    await homePage.goToMyPromotionMenu(newTab);
    newTab = await homePage.goToSellingIdeasMenu();
    await sellingIdeaPage.validateShowingTopicPopup(newTab);
    // // https://hypefast-it.atlassian.net/browse/QB-1425
    await sellingIdeaPage.selectTopic(topic3, newTab);
    await sellingIdeaPage.validateTopicSelected(topic3, category3, newTab);
    await sellingIdeaPage.validateChangeTopicLink('enabled', newTab);
    await sellingIdeaPage.validateToneSelected('Bersahabat', 'enabled', newTab);
    // // https://hypefast-it.atlassian.net/browse/QB-1449
    await sellingIdeaPage.validateTooltipAdditionalInfo(newTab);
    await sellingIdeaPage.validateSearchIdeasButton(inquiry_0, newTab);
    await sellingIdeaPage.inputAdditionalInfo(topic3, inquiry_9, newTab);
    await sellingIdeaPage.inputAdditionalInfo(topic3, inquiry_10, newTab);
    await sellingIdeaPage.inputAdditionalInfo(topic3, inquiry_241, newTab);
    await sellingIdeaPage.inputAdditionalInfo(topic3, inquiry_240, newTab);
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry(email, topic3, '4', newTab);
    await sellingIdeaPage.changeTone('Berani', newTab);
    await sellingIdeaPage.validateToneSelected('Berani', 'enabled', newTab);
    await sellingIdeaPage.validateChangeTopicLink('enabled', newTab);
});

test('Selling Idea placeholder validation as a Logged-in User( tags: @melaka-selling-idea @melaka-smoke-test-selling-ideas-parallel @melaka-regression-selling-ideas-parallel @melaka-parallel-production )', async ({page})=>
{
    const topic = 'Ide Konten Email Marketing Campaigns';
    const email = process.env[env+'_SELLING_IDEA_USER_NAME'];
    const password = process.env[env+'_SELLING_IDEA_PASSWORD'];
    test.slow();

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.clickGoToLandingPage();
    let newTab = await landingPage.goToSellingIdeasPageFromHeader();
    // https://hypefast-it.atlassian.net/browse/QB-1447
    await sellingIdeaPage.validateShowingTopicPopup(newTab);
    await sellingIdeaPage.selectTopic(topic, newTab);
    await sellingIdeaPage.validateAllPlaceholder(newTab);
});

test('As a Guest User access Selling Idea from header and submit inquiry for the first time until result validation ( tags: @melaka-selling-idea )', async ({page})=>
{
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const topic = 'Inspirasi Caption & Hashtag Untuk Tiktok Video';
    const category = 'Copywriting'
    // https://hypefast-it.atlassian.net/browse/QB-1393
    await landingPage.goToLandingpage();
    let newTab = await landingPage.goToSellingIdeasPageFromHeader();
    await sellingIdeaPage.validateShowingTopicPopup(newTab);
    await sellingIdeaPage.selectTopic(topic,newTab);
    await sellingIdeaPage.validateTopicSelected(topic, category, newTab);
    await sellingIdeaPage.validateToneSelected('Bersahabat', 'enabled',newTab);
    await sellingIdeaPage.validateRandomPlaceholder(topic, newTab);
    await sellingIdeaPage.validateLoadingProcess('invisible', newTab);
    await sellingIdeaPage.inputAdditionalInfo(topic, inquiry_240,newTab);
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry('Guest', topic, '1',newTab);
    await sellingIdeaPage.clickSearchIdea(newTab);
    await sellingIdeaPage.validateTNCPopup(newTab);
    await sellingIdeaPage.agreeTNCAndContinueInquiry(newTab);
    await sellingIdeaPage.validateNewLoadingProcess('visible',newTab);
    // https://hypefast-it.atlassian.net/browse/QB-1459
    await sellingIdeaPage.validateResultAfterSubmitInquiry('Guest', topic, '0',newTab);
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
    const category = 'Copywriting'
    const account = {email:'singide@mail.com', password:'Testingdev123!'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToSellingIdeasMenu();
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selectTopic();
    await sellingIdeaPage.validateTopicSelected();
    await sellingIdeaPage.validateToneSelected();
    await sellingIdeaPage.validateRandomPlaceholder();
    await sellingIdeaPage.validateLoadingProcess('invisible');
    await sellingIdeaPage.inputAdditionalInfo(topic, inquiry_240);
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry(topic)
    await sellingIdeaPage.clickSearchIdea();
    await sellingIdeaPage.validateLoadingProcess('visible');
    // https://hypefast-it.atlassian.net/browse/QB-1450
    await sellingIdeaPage.validateResultAfterSubmitInquiry(topic, '1');
    // https://hypefast-it.atlassian.net/browse/QB-1454
    await sellingIdeaPage.validateAndCloseDisclaimerPopup(newTab);
    // https://hypefast-it.atlassian.net/browse/QB-1456
    await sellingIdeaPage.validateCopyAnswer(newTab);
    // https://hypefast-it.atlassian.net/browse/QB-1451
    await sellingIdeaPage.clickSearchIdea();
    await sellingIdeaPage.validateLoadingProcess('visible');
    await sellingIdeaPage.validateResultAfterSubmitInquiry(topic, '2');
    // https://hypefast-it.atlassian.net/browse/QB-1452
    await sellingIdeaPage.inputAdditionalInfo(topic, inquiry_208);
    await sellingIdeaPage.validateLoadingProcess('visible');
    await sellingIdeaPage.validateResultAfterSubmitInquiry(topic, '3');
});

test('As a Guest User access Selling Idea from banner and submit inquiry not for the first time and login as Melaka User( tags: @melaka-selling-idea )', async ({page})=>
{
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const topic = 'Inspirasi Caption & Hashtag Untuk Tiktok Video';
    const category = 'Copywriting'
    const account = {email:'singide@mail.com', password:'Testingdev123!'};

    await landingPage.goToLandingpage();
    await landingPage.goToSellingIdeasPageFromHeader();
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selectTopic(topic);
    await sellingIdeaPage.validateTopicSelected(topic, category);
    await sellingIdeaPage.validateToneSelected('Bersahabat', 'enabled');
    await sellingIdeaPage.validateRandomPlaceholder(topic);
    await sellingIdeaPage.validateLoadingProcess('invisible');
    await sellingIdeaPage.inputAdditionalInfo(topic, inquiry_240);
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry('Guest', topic, '0');
    await sellingIdeaPage.clickSearchIdea();
    await sellingIdeaPage.validateTNCPopup();
    // https://hypefast-it.atlassian.net/browse/QB-1439
    await loginPopupPage.loginWithValidCredentials(account.email, account.password);
    // https://hypefast-it.atlassian.net/browse/QB-1442
    await sellingIdeaPage.validateTopicSelected(topic, category);
    await sellingIdeaPage.validateToneSelected('Bersahabat', 'enabled');
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry('Guest', topic, '1');
    // validate inquiry
});

test('As a Guest User access Selling Idea from header and submit inquiry not for the first time and register to Melaka ( tags: @melaka-selling-idea )', async ({page})=>
{
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const topic = 'Inspirasi Caption & Hashtag Untuk Tiktok Video';
    const category = 'Copywriting'
    // https://hypefast-it.atlassian.net/browse/QB-1393
    await landingPage.goToLandingpage();
    await landingPage.goToSellingIdeasPageFromHeader();
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selectTopic(topic);
    await sellingIdeaPage.validateTopicSelected(topic, category);
    await sellingIdeaPage.validateToneSelected('Bersahabat', 'enabled');
    await sellingIdeaPage.validateRandomPlaceholder(topic);
    await sellingIdeaPage.validateLoadingProcess('invisible');
    await sellingIdeaPage.inputAdditionalInfo(topic, inquiry_240);
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry(topic)
    await sellingIdeaPage.clickSearchIdea();
    // https://hypefast-it.atlassian.net/browse/QB-1439
    await loginPopupPage.registerToMelakaWithValidData(user)
    // https://hypefast-it.atlassian.net/browse/QB-1442
    await sellingIdeaPage.validateTopicSelected();
    await sellingIdeaPage.validateToneSelected();
    await sellingIdeaPage.validateResultSectionBeforeSubmitInquiry(topic)
    // validate inquiry
});

test('As a Guest User access Selling Idea when daily quota is Insufficient ( tags: @melaka-selling-idea )', async ({page})=>
{
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const topic = 'Inspirasi Caption & Hashtag Untuk Tiktok Video';
    const account = {email:'', password:''};

    await landingPage.goToLandingpage();
    await landingPage.goToSellingIdeasPageFromHeader();
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selectTopic();
    await sellingIdeaPage.validateToneSelected('disabled');
    await sellingIdeaPage.validateInputAdditionalDisabled(newTab);
    await sellingIdeaPage.validateErrorQuotaInsufficient(topic, quota)
    // https://hypefast-it.atlassian.net/browse/QB-1440
    await sellingIdeaPage.clickExplorationButton(newTab);
    await loginPopupPage.loginWithValidCredentials(email, password);
    // https://hypefast-it.atlassian.net/browse/QB-1443
    await homePage.goToMyPromotionMenu();
    await homePage.goToSellingIdeasMenu();
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selectTopic();
    await sellingIdeaPage.validateToneSelected('disabled');
    await sellingIdeaPage.validateInputAdditionalDisabled(newTab);
    await sellingIdeaPage.validateErrorQuotaInsufficient(topic, quota)
});

test('As a Logged-in User access Selling Idea when User quota is Insufficient( tags: @melaka-selling-idea )', async ({page})=>
{
    const inquiry_240 = 'Baju polo polos berbahan katun yang berkualitas premium, model slim fit, harga bersaing cocok untuk dijual kembali, dan memiliki variasi warna seperti hitam, putih, abu-abu, merah dan biru. Jika pembelian diatas 12 pcs mendapat harga grosir';
    const topic = 'Inspirasi Caption & Hashtag Untuk Tiktok Video';
    const account = {email:'singide@mail.com', password:'Testingdev123!'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyPromotionMenu();
    await homePage.goToSellingIdeasMenu();
    await sellingIdeaPage.validateShowingTopicPopup();
    await sellingIdeaPage.selectTopic();
    await sellingIdeaPage.validateToneSelected('disabled');
    await sellingIdeaPage.validateInputAdditionalDisabled(newTab);
    await sellingIdeaPage.validateErrorQuotaInsufficient(topic, quota);
    // https://hypefast-it.atlassian.net/browse/QB-1460
    await sellingIdeaPage.clickExplorationButton(newTab);
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickLogoutButton();
    await loginPage.verifySucessLogout();
});
