const {test} = require('@playwright/test');

const {LoginPage} = require('../../pages/marketing-dashboard/LoginPage.js')
const {HomePage} = require('../../pages/marketing-dashboard/HomePage.js')
const {Promotion_DiscountPage} = require('../../pages/marketing-dashboard/Promotion_DiscountPage.js')


test('@marketing @nonTransaction - Promotion - Discount Page Check', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const homePage = new HomePage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.DiscountSubmenuCheck();
    await promotionDiscountPage.checkFilterDiscountStatus();
    await promotionDiscountPage.checksearch()
});

test('@marketing @nonTransaction - Promotion - check end discount with status upcoming', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    const promotionDiscountPage = new Promotion_DiscountPage(page);
    const homePage = new HomePage(page);

    await loginPage.LoginSucces();
    await homePage.GoToDiscountSubmenu();
    await promotionDiscountPage.endDiscountForStatusUpcoming()
});


