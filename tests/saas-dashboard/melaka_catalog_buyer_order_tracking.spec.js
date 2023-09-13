const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {CatalogAPI} = require('../../utils/api/api-marketing-promotion/catalog');
const randomizer = require('../../helper/randomizer_user_saas')

let apiContext1, login1, apiContext2, login2, catalog
let saaSDashboard, loginPage, homePage,melakaCatalogPromotionPage, melakaCatalogPromotionCreatePage, melakaCatalogPromotionBuyerPage,
melakaCatalogPromotionBuyerCheckoutPage, melakaCatalogPromotionBuyerPaymentPage, myOrderPage, env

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
    myOrderPage = saaSDashboard.getMyOrderPage();
    env = process.env.ENV;
});

test('Validate buyer order tracking when waiting for payment ( tags: )', async ({page})=>
{
});

test('Validate buyer order tracking when expired ( tags: )', async ({page})=>
{
});

test('Validate buyer order tracking when waiting for shipment ( tags: )', async ({page})=>
{
});

test('Validate buyer order tracking when shipped ( tags: )', async ({page})=>
{
});

test('Validate buyer order tracking when delivered ( tags: )', async ({page})=>
{
});

test('Validate buyer order tracking when completed ( tags: )', async ({page})=>
{
});

test('Validate buyer order tracking detail orders status ( tags: )', async ({page})=>
{
});

test('Validate buyer order tracking and accept delivered order ( tags: )', async ({page})=>
{
});

test('Validate buyer order tracking and cancel order when waiting for payment ( tags: )', async ({page})=>
{
});

test('Validate buyer order tracking and request cancel order when order waiting for shipment ( tags: )', async ({page})=>
{
});

test('Validate buyer order tracking and request cancel order when order delivered ( tags: )', async ({page})=>
{
});

test('Validate buyer contact customer services on order tracking ( tags: )', async ({page})=>
{
});

test('Validate buyer contact seller on order tracking ( tags: )', async ({page})=>
{
});