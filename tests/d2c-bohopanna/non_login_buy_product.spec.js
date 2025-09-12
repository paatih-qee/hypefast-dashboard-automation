const {test} = require('@playwright/test');
const {BohoD2C} = require('../../pages/d2c-bohopanna/BohoD2C');

let bohoHomePage, bohoD2C, bohoProductDetailPage;

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    bohoD2C = new BohoD2C(page);
    bohoHomePage = bohoD2C.getBohoHomePage();
    bohoProductDetailPage = bohoD2C.getBohoProductDetailPage();

});

test('Buyer buy single product non login from home page ( tags:@d2cBoho @boho1)', async ({page})=>
{
    const d2c_boho_url = 'https://stagingbohopanna.kinsta.cloud/'
    const product_data = { search: 'ANDY SET', name: 'ANDY SET', color: 'BRONTO', size: '11-12Y' };
    
    await bohoHomePage.goToBohoPage(d2c_boho_url);
    await bohoHomePage.userChooseProduct(product_data);
    await bohoProductDetailPage.UserChooseVarianWarna(product_data);
    await bohoProductDetailPage.UserChooseVarianSize(product_data);
    
    
});

