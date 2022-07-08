const {test} = require('@playwright/test');

const {LoginPage} = require('../../pages/marketing-dashboard/LoginPage.js')
const {HomePage} = require('../../pages/marketing-dashboard/HomePage.js')
const {Promotion_DiscountPage} = require('../../pages/marketing-dashboard/Promotion_DiscountPage.js')
const {Discount_CreateDiscountPage} = require('../../pages/marketing-dashboard/Discount_CreateDiscountPage.js')

test('Create Discount Page Check', async ({page})=> 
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


test('Create discount all MP with discount price', async ({page}) =>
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

test('Create discount all MP with discount percent', async ({page}) =>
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
test('Create discount toped with discount price', async ({page}) =>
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
test('Create discount toped with discount percent', async ({page}) =>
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

test.only('Create discount shopee with discount percent', async ({page}) =>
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


test.only('Create discount shopee with discount price', async ({page}) =>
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

test('Create discount shopee with discount price include promotion stock', async ({page}) =>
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

test('check validation create discount page', async ({page}) =>
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const CreateDiscountPage = new Discount_CreateDiscountPage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.GoToCreateDiscount();
    await CreateDiscountPage.checkValidationCreateDiscountPage();
})