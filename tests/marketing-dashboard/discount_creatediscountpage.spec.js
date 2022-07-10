const {test} = require('@playwright/test');

const {LoginPage} = require('../../pages/marketing-dashboard/LoginPage.js')
const {HomePage} = require('../../pages/marketing-dashboard/HomePage.js')
const {Promotion_DiscountPage} = require('../../pages/marketing-dashboard/Promotion_DiscountPage.js')
const {Discount_CreateDiscountPage} = require('../../pages/marketing-dashboard/Discount_CreateDiscountPage.js')

test('@marketing - Create Discount Page Check', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.validateCreateDiscountPage();
});

test('@marketing - Create discount shopee with discount percent', async ({page}) =>
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.CreateDiscountforShopeeWithDiscount();
})

test('@marketing - Create discount all MP with discount price', async ({page}) =>
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.CreateDiscountforAllMPWithDiscountPrice();
})

test('@marketing - Create discount all MP with discount percent', async ({page}) =>
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.CreateDiscountforAllMPWithDiscount();
})
test('@marketing - Create discount toped with discount price', async ({page}) =>
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.CreateDiscountforTopedWithDiscountPrice();
})
test('@marketing - Create discount toped with discount percent', async ({page}) =>
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.CreateDiscountforTopedWithDiscount();
})

test('@marketing - Create discount shopee with discount price', async ({page}) =>
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.CreateDiscountforshopeeWithDiscountPrice();
})

test('@marketing - Create discount shopee with discount price include promotion stock', async ({page}) =>
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.CreateDiscountforshopeeWithDiscountPriceandPromotionStock();
})

test('@marketing - check validation create discount page', async ({page}) =>
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.checkValidationCreateDiscountPage();

    
    await homePage.GoToDiscountSubmenuWithoutClickPromotionMenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.aditionalcalendercheck();
})
test.only('@marketing - check validation Create discount toped with same product', async ({page}) =>
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.checkValidationDoubleCreateProductDiscountToped();
})
