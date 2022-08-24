const {test} = require('@playwright/test');
const { DiscountAddProductPage } = require('../../pages/saas-dashboard/Promotion_Create_DiscountAddProductPage');
const { DiscountPreviewPage } = require('../../pages/saas-dashboard/Promotion_Create_DiscountPreviewPage');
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

test.skip('Discount - Create tokopedia discount and validate basic info in preview page( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Complete create tokopedia discount basic info page and klik lanjutkan
    // Complete add tokopedia product and complete the setup and klik lanjutkan
    // verify basic info section in preview page
    // click save as draft in page review
    // search selected promotion, click delete
});

test.skip('Discount - Create shopee discount and validate basic info in preview page( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Complete create shopee discount basic info page and klik lanjutkan
    // Complete add shopee product and complete the setup and klik lanjutkan
    // verify basic info section in preview page
    // click save as draft in page review
    // search selected promotion, click delete
});

test.skip('Discount - Create tokped & shopee discount and validate basic info in preview page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    // Complete add tokped & shopee product and complete the setup and klik lanjutkan
    // verify basic info section in preview page
    // click save as draft in page review
    // search selected promotion, click delete
});

test.skip('Discount - Create tokopedia discount and validate progress bar for each page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Complete create tokopedia discount basic info page and klik lanjutkan
    // Complete add tokopedia product and complete the setup and klik lanjutkan
    // click basic info page progress bar
    // verify basic info page
    // click add product progress bar
    // verify add product page
    // click preview page progress bar
    // click save as draft
    // search selected promotion, click delete
});

test.skip('Discount - Create shopee discount and validate progress bar for each page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Complete create shopee discount basic info page and klik lanjutkan
    // Complete add shopee product and complete the setup and klik lanjutkan
    // click basic info page progress bar
    // verify basic info page
    // click add product progress bar
    // verify add product page
    // click preview page progress bar
    // click save as draft
    // search selected promotion, click delete
});

test.skip('Discount - Create tokped & shopee discount and validate progress bar for each page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    // Complete add tokped & shopee product and complete the setup and klik lanjutkan
    // click basic info page progress bar
    // verify basic info page
    // click add product progress bar
    // verify add product page
    // click preview page progress bar
    // click save as draft
    // search selected promotion, click delete
});

test.skip('Discount - Create tokopedia discount and validate product list in preview page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Complete create tokopedia discount basic info page and klik lanjutkan
    // Complete add tokopedia product and complete the setup and klik lanjutkan
    // validate search product in product list, and validate the data
    // click save as draft
    // search selected promotion, click delete
});

test.skip('Discount - Create shopee discount and validate product list in preview page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Complete create shopee discount basic info page and klik lanjutkan
    // Complete add shopee product and complete the setup and klik lanjutkan
    // validate search product in product list, and validate the data
    // click save as draft
    // search selected promotion, click delete
});

test.skip('Discount - Create tokped & shopee discount and validate product list in preview page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    // Complete add tokped & shopee product and complete the setup and klik lanjutkan
    // validate search product in product list, and validate the data
    // click save as draft
    // search selected promotion, click delete
});

test.skip('Discount - Create discount & validate empty search in preview page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    // Complete add tokped & shopee product and complete the setup and klik lanjutkan
    // validate search product in product list, and validate the data
    // click save as draft
    // search selected promotion, click delete
});


