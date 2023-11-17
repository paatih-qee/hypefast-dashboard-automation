const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saaSDashboard, landingPage, registerPage, loginPage, editProfilePage, homePage, mailtrapPage,
myOrderPage,mpConnectionPage, editProfileChangeEmailPage, env

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    registerPage = saaSDashboard.getRegisterPage();
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    editProfileChangeEmailPage = saaSDashboard.getChangeEmailPage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    myOrderPage = saaSDashboard.getMyOrderPage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('Validate user can access oms when user has minimum 1 order from promotion catalog melaka and not connected yet with marketplace account ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate no marketplace connected popup in the order page
    await myOrderPage.verifyNoMPConnectedButHasOrderFromMelakaCatalogPromotion();
    // Filter order list based on melaka catalog promotion
    await myOrderPage.validateMelakaCatalogFilterInTheOrderList('Katalog Melaka')
});

test('Validate cancel validation for melaka catalog promotion order ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const order_id_mcp_unpaid = '1543646'

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', order_id_mcp_unpaid);
    // Validate cancel validation for melaka catalog promotion order
    await myOrderPage.contactCsToCancel(order_id_mcp_unpaid);
});

test('Validate order catalog with no shipment and cash payment details when status is Completed ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO
});

test('Validate order catalog with no shipment and bayar tempo payment details when status is Completed ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO
});

test('Validate order catalog with no shipment and bank transfer payment details when status is Completed ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO
});

test('Validate order catalog with manual shipment and cash payment details when status is Completed ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO
});

test('Validate order catalog with manual shipment and bayar tempo payment details when status is Completed ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO
});

test('Validate order catalog with manual shipment and bank transfer payment details when status is Completed ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO
});

test('Validate order catalog with no shipment and bank transfer payment details when status is Waiting for Payment ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO
});

test('Validate order catalog with manual shipment and bank transfer payment details when status is Waiting for Payment ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO
});

test('Validate order catalog with manual shipment and cash payment details when status is Waiting for Shipment ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO
});

test('Validate order catalog with manual shipment and bayar tempo payment details when status is Waiting for Shipment( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO
});

test('Validate order catalog with manual shipment and bank transfer payment details when status is Waiting for Shipment ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO
});

// E2E - OMS
test('Validate process order catalog with no shipment and cash payment until Completed ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO Process
    // TO DO email
});

test('Validate process order catalog with no shipment and bayar tempo payment until Completed ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO Process
    // TO DO email
});

test('Validate process order catalog with no shipment and bank transfer payment until Completed ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO Process
    // TO DO email
});

test('Validate process order catalog with manual shipment and cash payment until Completed ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO Process
    // TO DO email
});

test('Validate process order catalog with manual shipment and bayar tempo payment until Completed ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO Process
    // TO DO email
});

test('Validate process order catalog with manual shipment and bank transfer payment until Completed ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO Process
    // TO DO email
});

// Cancel process
test('Validate cancel order catalog with no shipment and bank transfer ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO Process
    // TO DO email
});

test('Validate cancel order catalog with manual shipment and cash payment ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO Process
    // TO DO email
});

test('Validate cancel order catalog with manual shipment and bayar tempo ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO Process
    // TO DO email
});

test('Validate cancel order catalog with manual shipment and bank transfer before paid ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO Process
    // TO DO email
});

test('Validate cancel order catalog with manual shipment and bank transfer after paid ( tags: @catalog-order )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    test.slow();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // TO DO Process
    // TO DO email
});
