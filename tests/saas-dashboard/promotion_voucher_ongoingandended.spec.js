const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas')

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
    voucherBasicInfoPage = saasDashboard.getVoucherBasicInfoPage();
    voucherAddProductPage = saasDashboard.getVoucherAddProductPage();
    voucherPreviewPage = saasDashboard.getVoucherPreviewPage();
    detailPromoLaporan = saasDashboard.getDetailPromotionLaporan();
    detailPromoProduct = saasDashboard.getDetailPromotionProduct();
});

// move test scenario ongoing > ended here
// create ongoing voucher toko discount percentage
// create ongoing voucher toko discount fix amount
// create ongoing voucher toko cashback
// create ongoing voucher product discount percentage
// create ongoing voucher product discount fix amount
// create ongoing voucher product cashback