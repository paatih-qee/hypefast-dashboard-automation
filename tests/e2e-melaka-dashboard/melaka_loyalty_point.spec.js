const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saaSDashboard, loginPage, homePage, env, melakaLoyaltyPointDetailPage, melakaLoyaltyPointCreatePage, registerPage, mailtrapPage, noAccessInfoPage, accountActivationPage, businessInfoPage

//ga bis paralel
//akunnya loyalty_point_1@sdet.com , loyalty_point_2@sdet.com, loyalty_point_3@sdet.com
//dekstop only
//subaccount loyalty 1, parentnya loyalty 1, dan seterusnya
//e2e-loyalty-point-rules-dekstop-serial
//kalo mau di run semua tagnya @melaka-loyalty-point

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    registerPage = saaSDashboard.getRegisterPage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    melakaLoyaltyPointDetailPage = saaSDashboard.getMelakaLoyaltyPointDetailPage();
    melakaLoyaltyPointCreatePage = saaSDashboard.getMelakaLoyaltyPointCreatePage();
    noAccessInfoPage = saaSDashboard.getNoAccessInfoPage();
    accountActivationPage = saaSDashboard.getAccountActivationPage();
    businessInfoPage = saaSDashboard.getBusinessInformationPage();
    env = process.env.ENV;
});

test('Validate parent account users will see empty state on desktop point loyalty page ( tags: @melaka-loyalty-point @smoke-melaka-loyalty-point-parallel @nightly-melaka-loyalty-point-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_LP_1_EMAIL'], password:process.env[env+'_LP_1_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Validate parent account users will see empty state on desktop point loyalty page
    await melakaLoyaltyPointDetailPage.validateNoLoyaltyPointEmptyState();
    // Validate default create form
    await melakaLoyaltyPointDetailPage.clickCreateLoyaltyPointRuleButton();
    await melakaLoyaltyPointCreatePage.validateDefaultCreatePointRuleForm();
});

test('Validate sub account users will see empty state on desktop point loyalty page ( tags: @melaka-loyalty-point @smoke-melaka-loyalty-point-parallel @nightly-melaka-loyalty-point-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_SUB_1_LP_1_EMAIL'], password:process.env[env+'_SUB_1_LP_1_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Validate sub account users will see empty state on desktop point loyalty page
    await melakaLoyaltyPointDetailPage.validateNoLoyaltyPointEmptyState();
    // Validate default create form
    await melakaLoyaltyPointDetailPage.clickCreateLoyaltyPointRuleButton();
    await melakaLoyaltyPointCreatePage.validateDefaultCreatePointRuleForm();
});

test('Validate sub account users can access loyalty point page and there is no rule yet then sub account only have ready only access from parent account on desktop point loyalty page ( tags: @melaka-loyalty-point )', async ({page})=>
{
    const account = {email:process.env[env+'_SUB_2_LP_1_EMAIL'], password:process.env[env+'_SUB_2_LP_1_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Validate create loyalty point button is disable
    await melakaLoyaltyPointDetailPage.validateCreateButtonOnDetailPage('Disable');
    // Hit direct url loyalty point create form page
    await homePage.hitLoyaltyPointCreatePageUrl();
    await noAccessInfoPage.validateNoAccessInfoPage();
});

test('Validate sub account users can access loyalty point page and there is rule then sub account only have ready only access from parent account on desktop point loyalty page ( tags: @melaka-loyalty-point )', async ({page})=>
{
    const account = {email:process.env[env+'_SUB_1_LP_2_EMAIL'], password:process.env[env+'_SUB_1_LP_2_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Validate create loyalty point button is disable
    await melakaLoyaltyPointDetailPage.validateEditButtonOnDetailPage('Disable');
    // Hit direct url loyalty point create form page
    await homePage.hitLoyaltyPointCreatePageUrl();
    await noAccessInfoPage.validateNoAccessInfoPage();
});

test('Validate sub account users cant access loyalty point page when there is no grant access from parent account on desktop point loyalty page ( tags: @melaka-loyalty-point )', async ({page})=>
{
    const account = {email:process.env[env+'_SUB_3_LP_1_EMAIL'], password:process.env[env+'_SUB_3_LP_1_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Validate submenu loyalty point page is hidden due to there is no loyalty point grant access
    await homePage.validateSubAccountDontHaveGrantAccessLoyaltyPoint();
    // Hit direct url loyalty point detail page
    await homePage.hitLoyaltyPointDetailPageUrl();
    await noAccessInfoPage.validateNoAccessInfoPage();
    // Hit direct url loyalty point create form page
    await homePage.hitLoyaltyPointCreatePageUrl();
    await noAccessInfoPage.validateNoAccessInfoPage();
});

test('Parent account users success create point loyalty reward using percentage reward option and reset once year expired type ( tags: @e2e-loyalty-point-rules-dekstop-serial @melaka-loyalty-point @smoke-melaka-loyalty-point-parallel @nightly-melaka-loyalty-point-parallel @BUG-SANS-870)', async ({page})=>
{
    const new_user1 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}
    const loyalty_point_data = {mov:'5000', reward_method:'Persentase', reward_type_value:'10', expiry_type:'Pengulangan Waktu Tahunan', for_date:'1', duration:'', period:'', rounding_toggle:'On', rounding_format:'x00', date:'', month:'', status:'Aktif'}
    const channel = 'Melaka Kasir'
    
    // Register new user
    test.slow();
    await registerPage.goToRegisterPage();
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerAsBrand(new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    await accountActivationPage.validateAccountActivationPage(await new_user1.email);
    await mailtrapPage.newVerifyEmail(await new_user1.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('brand');
    await businessInfoPage.skipBusinessInfo();
    // Go to login page
    await loginPage.goToLoginPage();
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Click create loyalty rule point button
    await melakaLoyaltyPointDetailPage.clickCreateLoyaltyPointRuleButton();
    // Input all mandatory data on create loyalty point rule form
    await melakaLoyaltyPointCreatePage.inputMinimumOrderAmount(loyalty_point_data.mov);
    await melakaLoyaltyPointCreatePage.chooseRewardMethod(loyalty_point_data.reward_method, loyalty_point_data.reward_type_value);
    await melakaLoyaltyPointCreatePage.getDateAndMonth(loyalty_point_data);
    // await melakaLoyaltyPointCreatePage.point_expiration_type(loyalty_point_data.expiry_type, loyalty_point_data.date, loyalty_point_data.month, loyalty_point_data.duration, loyalty_point_data.period); // Ini dikomen karena create loyalty failed jika user pilih default dari tipe kadaluarsa point [BUG-SANS-870]
    await melakaLoyaltyPointCreatePage.inputChannel(channel);
    await melakaLoyaltyPointCreatePage.turnOnAndchooseRoundingPointOption(loyalty_point_data.rounding_toggle, loyalty_point_data.rounding_format);
    await melakaLoyaltyPointCreatePage.clickSavePointRule();
    // Validate loyalty detail
    await melakaLoyaltyPointDetailPage.validateStatusRultOnDetailPage(loyalty_point_data.status);
    await melakaLoyaltyPointDetailPage.validateEditButtonOnDetailPage();
    await melakaLoyaltyPointDetailPage.validateMinimumOrderAmountOnDetailPage(loyalty_point_data.mov);
    await melakaLoyaltyPointDetailPage.validateRewardMethodOnDetailPage(loyalty_point_data.reward_method, loyalty_point_data.reward_type_value);
    // await melakaLoyaltyPointDetailPage.validateExpiryTypeOnDetailPage(loyalty_point_data.expiry_type, loyalty_point_data.date, loyalty_point_data.month,loyalty_point_data.duration, loyalty_point_data.period);
    await melakaLoyaltyPointDetailPage.validateChannelOnDetailPage(channel);
    await melakaLoyaltyPointDetailPage.validateRoundingPoinOnDetailPage(loyalty_point_data.rounding_toggle, loyalty_point_data.rounding_format);
})

test('Parent account users success create point loyalty reward using percentage reward option and daily transaction time duration expired type ( tags: @e2e-loyalty-point-rules-dekstop-serial @melaka-loyalty-point )', async ({page})=>
{
    const new_user1 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}
    const loyalty_point_data = {mov:'5000', reward_method:'Persentase', reward_type_value:'10', expiry_type:'Durasi Berdasarkan Waktu Transaksi', for_date:'', duration:'100', period:'Harian', rounding_toggle:'On', rounding_format:'x00', date:'', month:'', status:'Aktif'}
    const channel = 'Melaka Kasir'

    // Register new user
    test.slow();
    await registerPage.goToRegisterPage();
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerAsBrand(new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    await accountActivationPage.validateAccountActivationPage(await new_user1.email);
    await mailtrapPage.newVerifyEmail(await new_user1.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('brand');
    await businessInfoPage.skipBusinessInfo();
    // Go to login page
    await loginPage.goToLoginPage();
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Click create loyalty rule point button
    await melakaLoyaltyPointDetailPage.clickCreateLoyaltyPointRuleButton();
    // Input all mandatory data on create loyalty point rule form
    await melakaLoyaltyPointCreatePage.inputMinimumOrderAmount(loyalty_point_data.mov);
    await melakaLoyaltyPointCreatePage.chooseRewardMethod(loyalty_point_data.reward_method, loyalty_point_data.reward_type_value);
    await melakaLoyaltyPointCreatePage.getDateAndMonth(loyalty_point_data);
    await melakaLoyaltyPointCreatePage.point_expiration_type(loyalty_point_data.expiry_type, loyalty_point_data.date, loyalty_point_data.month, loyalty_point_data.duration, loyalty_point_data.period);
    await melakaLoyaltyPointCreatePage.inputChannel(channel);
    await melakaLoyaltyPointCreatePage.turnOnAndchooseRoundingPointOption(loyalty_point_data.rounding_toggle, loyalty_point_data.rounding_format);
    await melakaLoyaltyPointCreatePage.clickSavePointRule();
    // Validate loyalty detail
    await melakaLoyaltyPointDetailPage.validateStatusRultOnDetailPage(loyalty_point_data.status);
    await melakaLoyaltyPointDetailPage.validateEditButtonOnDetailPage();
    await melakaLoyaltyPointDetailPage.validateMinimumOrderAmountOnDetailPage(loyalty_point_data.mov);
    await melakaLoyaltyPointDetailPage.validateRewardMethodOnDetailPage(loyalty_point_data.reward_method, loyalty_point_data.reward_type_value);
    await melakaLoyaltyPointDetailPage.validateExpiryTypeOnDetailPage(loyalty_point_data.expiry_type, loyalty_point_data.expiry_type.date, loyalty_point_data.month,loyalty_point_data.duration, loyalty_point_data.period);
    await melakaLoyaltyPointDetailPage.validateChannelOnDetailPage(channel);
    await melakaLoyaltyPointDetailPage.validateRoundingPoinOnDetailPage(loyalty_point_data.rounding_point_format)
})

test('Parent account users success create point loyalty reward using percentage reward option and weekly transaction time duration expired type ( tags: @e2e-loyalty-point-rules-dekstop-serial @melaka-loyalty-point )', async ({page})=>
{
    const new_user1 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}
    const loyalty_point_data = {mov:'5000', reward_method:'Persentase', reward_type_value:'10', expiry_type:'Durasi Berdasarkan Waktu Transaksi', for_date:'', duration:'2', period:'Mingguan', rounding_toggle:'On', rounding_format:'x00', date:'', month:'', status:'Aktif'}
    const channel = 'Melaka Kasir'

    // Register new user
    test.slow();
    await registerPage.goToRegisterPage();
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerAsBrand(new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    await accountActivationPage.validateAccountActivationPage(await new_user1.email);
    await mailtrapPage.newVerifyEmail(await new_user1.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('brand');
    await businessInfoPage.skipBusinessInfo();
    // Go to login page
    await loginPage.goToLoginPage();
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Click create loyalty rule point button
    await melakaLoyaltyPointDetailPage.clickCreateLoyaltyPointRuleButton();
    // Input all mandatory data on create loyalty point rule form
    await melakaLoyaltyPointCreatePage.inputMinimumOrderAmount(loyalty_point_data.mov);
    await melakaLoyaltyPointCreatePage.chooseRewardMethod(loyalty_point_data.reward_method, loyalty_point_data.reward_type_value);
    await melakaLoyaltyPointCreatePage.getDateAndMonth(loyalty_point_data);
    await melakaLoyaltyPointCreatePage.point_expiration_type(loyalty_point_data.expiry_type, loyalty_point_data.date, loyalty_point_data.month, loyalty_point_data.duration, loyalty_point_data.period);
    await melakaLoyaltyPointCreatePage.inputChannel(channel);
    await melakaLoyaltyPointCreatePage.turnOnAndchooseRoundingPointOption(loyalty_point_data.rounding_toggle, loyalty_point_data.rounding_format);
    await melakaLoyaltyPointCreatePage.clickSavePointRule();
    // Validate loyalty detail
    await melakaLoyaltyPointDetailPage.validateStatusRultOnDetailPage(loyalty_point_data.status);
    await melakaLoyaltyPointDetailPage.validateEditButtonOnDetailPage();
    await melakaLoyaltyPointDetailPage.validateMinimumOrderAmountOnDetailPage(loyalty_point_data.mov);
    await melakaLoyaltyPointDetailPage.validateRewardMethodOnDetailPage(loyalty_point_data.reward_method, loyalty_point_data.reward_type_value);
    await melakaLoyaltyPointDetailPage.validateExpiryTypeOnDetailPage(loyalty_point_data.expiry_type, loyalty_point_data.expiry_type.date, loyalty_point_data.month,loyalty_point_data.duration, loyalty_point_data.period);
    await melakaLoyaltyPointDetailPage.validateChannelOnDetailPage(channel);
    await melakaLoyaltyPointDetailPage.validateRoundingPoinOnDetailPage(loyalty_point_data.rounding_point_format)
})

test('Parent account users success create point loyalty reward using percentage reward option and monthly transaction time duration expired type ( tags: @e2e-loyalty-point-rules-dekstop-serial @melaka-loyalty-point )', async ({page})=>
{
    const new_user1 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}
    const loyalty_point_data = {mov:'5000', reward_method:'Persentase', reward_type_value:'10', expiry_type:'Durasi Berdasarkan Waktu Transaksi', for_date:'', duration:'2', period:'Bulanan', rounding_toggle:'On', rounding_format:'x00', date:'', month:'', status:'Aktif'}
    const channel = 'Melaka Kasir'

    // Register new user
    test.slow();
    await registerPage.goToRegisterPage();
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerAsBrand(new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    await accountActivationPage.validateAccountActivationPage(await new_user1.email);
    await mailtrapPage.newVerifyEmail(await new_user1.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('brand');
    await businessInfoPage.skipBusinessInfo();
    // Go to login page
    await loginPage.goToLoginPage();
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Click create loyalty rule point button
    await melakaLoyaltyPointDetailPage.clickCreateLoyaltyPointRuleButton();
    // Input all mandatory data on create loyalty point rule form
    await melakaLoyaltyPointCreatePage.inputMinimumOrderAmount(loyalty_point_data.mov);
    await melakaLoyaltyPointCreatePage.chooseRewardMethod(loyalty_point_data.reward_method, loyalty_point_data.reward_type_value);
    await melakaLoyaltyPointCreatePage.getDateAndMonth(loyalty_point_data);
    await melakaLoyaltyPointCreatePage.point_expiration_type(loyalty_point_data.expiry_type, loyalty_point_data.date, loyalty_point_data.month, loyalty_point_data.duration, loyalty_point_data.period);
    await melakaLoyaltyPointCreatePage.inputChannel(channel);
    await melakaLoyaltyPointCreatePage.turnOnAndchooseRoundingPointOption(loyalty_point_data.rounding_toggle, loyalty_point_data.rounding_format);
    await melakaLoyaltyPointCreatePage.clickSavePointRule();
    // Validate loyalty detail
    await melakaLoyaltyPointDetailPage.validateStatusRultOnDetailPage(loyalty_point_data.status);
    await melakaLoyaltyPointDetailPage.validateEditButtonOnDetailPage();
    await melakaLoyaltyPointDetailPage.validateMinimumOrderAmountOnDetailPage(loyalty_point_data.mov);
    await melakaLoyaltyPointDetailPage.validateRewardMethodOnDetailPage(loyalty_point_data.reward_method, loyalty_point_data.reward_type_value);
    await melakaLoyaltyPointDetailPage.validateExpiryTypeOnDetailPage(loyalty_point_data.expiry_type, loyalty_point_data.expiry_type.date, loyalty_point_data.month,loyalty_point_data.duration, loyalty_point_data.period);
    await melakaLoyaltyPointDetailPage.validateChannelOnDetailPage(channel);
    await melakaLoyaltyPointDetailPage.validateRoundingPoinOnDetailPage(loyalty_point_data.rounding_point_format)
})

test('Validate pos blanket will shown when user loyalty point menu on mobile phone ( tags: @melaka-loyalty-point )', async ({page})=>
{
    const account = {email:process.env[env+'_LP_1_EMAIL'], password:process.env[env+'_LP_1_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Validate blanket will shown when user access loyalty point sub menu on mobile phone
    await melakaLoyaltyPointDetailPage.validateLoyaltyPointBlanket();
    // Hit direct url loyalty point detail page
    await homePage.hitLoyaltyPointDetailPageUrl();
    // Validate blanket will shown when user access loyalty point sub menu on mobile phone
    await melakaLoyaltyPointDetailPage.validateLoyaltyPointBlanket();
    // Hit direct url loyalty point create form page
    await homePage.hitLoyaltyPointCreatePageUrl();
    // Validate blanket will shown when user access loyalty point sub menu on mobile phone
    await melakaLoyaltyPointDetailPage.validateLoyaltyPointBlanket();
});

test('Parent account users validate results of rounding of point calculations in simulation panel on the right side on rules form are obtained from the total minimum order multiplied by the percentage and with rounding format rule ( tags: @e2e-loyalty-point-rules-dekstop-serial @melaka-loyalty-point )', async ({page})=>
{
    const account = {email:process.env[env+'_LP_1_EMAIL'], password:process.env[env+'_LP_1_PASSWORD']}
    const simulation_x00 = {mov:'1344240', reward_method:'Persentase', reward_type_value:'10', expiry_type:'Pengulangan waktu Tahunan', for_date:'1', duration:'', period:'', rounding_toggle:'On', rounding_format:'x00', date:'', month:'', status:'On'}
    const simulation_x000 = {mov:'1344240', reward_method:'Persentase', reward_type_value:'10', expiry_type:'Pengulangan waktu Tahunan', for_date:'1', duration:'', period:'', rounding_toggle:'On', rounding_format:'x000', date:'', month:'', status:'On'}
    const simulation_x0000 = {mov:'1344240', reward_method:'Persentase', reward_type_value:'10', expiry_type:'Pengulangan waktu Tahunan', for_date:'1', duration:'', period:'', rounding_toggle:'On', rounding_format:'x0.000', date:'', month:'', status:'On'}
    const simulation_x00000 = {mov:'1344240', reward_method:'Persentase', reward_type_value:'10', expiry_type:'Pengulangan waktu Tahunan', for_date:'1', duration:'', period:'', rounding_toggle:'On', rounding_format:'x00.000', date:'', month:'', status:'On'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Click create loyalty rule point button
    await melakaLoyaltyPointDetailPage.clickCreateLoyaltyPointRuleButton();
    // Validate simulation panel with rounding format x00
    await melakaLoyaltyPointCreatePage.customerPointRevenueSimulationPanel(simulation_x00.mov, simulation_x00.reward_method, simulation_x00.reward_type_value, simulation_x00.rounding_toggle, simulation_x00.rounding_format);
    // Turn off rounding format toggle
    await melakaLoyaltyPointCreatePage.clickRoundingFormatToggle();
    // Validate simulation panel with rounding format x000
    await melakaLoyaltyPointCreatePage.customerPointRevenueSimulationPanel(simulation_x000.mov, simulation_x000.reward_method, simulation_x000.reward_type_value, simulation_x000.rounding_toggle, simulation_x000.rounding_format);
    // Turn off rounding format toggle
    await melakaLoyaltyPointCreatePage.clickRoundingFormatToggle();
    // Validate simulation panel with rounding format x0.000
    await melakaLoyaltyPointCreatePage.customerPointRevenueSimulationPanel(simulation_x0000.mov, simulation_x0000.reward_method, simulation_x0000.reward_type_value, simulation_x0000.rounding_toggle, simulation_x0000.rounding_format);
    // Turn off rounding format toggle
    await melakaLoyaltyPointCreatePage.clickRoundingFormatToggle();
    // Validate simulation panel with rounding format x0.000
    await melakaLoyaltyPointCreatePage.customerPointRevenueSimulationPanel(simulation_x00000.mov, simulation_x00000.reward_method, simulation_x00000.reward_type_value, simulation_x00000.rounding_toggle, simulation_x00000.rounding_format);
});

test('Parent account users success edit point loyalty reward ( tags: @e2e-loyalty-point-rules-dekstop-serial @melaka-loyalty-point )', async ({page})=>
{
    const account = {email:process.env[env+'_LP_4_EMAIL'], password:process.env[env+'_LP_4_PASSWORD']}
    const loyalty_point_data_1 = {mov:'5000', reward_method:'Persentase', reward_type_value:'10', expiry_type:'Pengulangan Waktu Tahunan', for_date:'', duration:'', period:'', rounding_toggle:'Off', rounding_format:'', date:'1', month:'Januari', status:'Aktif'}
    const loyalty_point_data_2 = {mov:'10000', reward_method:'Persentase', reward_type_value:'20', expiry_type:'Durasi Berdasarkan Waktu Transaksi', for_date:'', duration:'100', period:'Mingguan', rounding_toggle:'On', rounding_format:'x00', date:'', month:'', status:'Aktif'}
    const channel = 'Melaka Kasir'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Click edit loyalty rule point button
    await melakaLoyaltyPointDetailPage.clickEditLoyaltyPointRuleButton();
    // Update all mandatory data on create loyalty point rule form
    await melakaLoyaltyPointCreatePage.inputMinimumOrderAmount(loyalty_point_data_1.mov);
    await melakaLoyaltyPointCreatePage.chooseRewardMethod(loyalty_point_data_1.reward_method, loyalty_point_data_1.reward_type_value);
    await melakaLoyaltyPointCreatePage.point_expiration_type(loyalty_point_data_1.expiry_type, loyalty_point_data_1.date, loyalty_point_data_1.month, loyalty_point_data_1.duration, loyalty_point_data_1.period);
    await melakaLoyaltyPointCreatePage.turnOnAndchooseRoundingPointOption(loyalty_point_data_1.rounding_toggle, loyalty_point_data_1.rounding_format);
    await melakaLoyaltyPointCreatePage.clickSavePointRule();
    // Validate loyalty detail after user edit loyalty point rule
    await melakaLoyaltyPointDetailPage.validateStatusRultOnDetailPage(loyalty_point_data_1.status);
    await melakaLoyaltyPointDetailPage.validateEditButtonOnDetailPage();
    await melakaLoyaltyPointDetailPage.validateMinimumOrderAmountOnDetailPage(loyalty_point_data_1.mov);
    await melakaLoyaltyPointDetailPage.validateRewardMethodOnDetailPage(loyalty_point_data_1.reward_method, loyalty_point_data_1.reward_type_value);
    await melakaLoyaltyPointDetailPage.validateExpiryTypeOnDetailPage(loyalty_point_data_1.expiry_type, loyalty_point_data_1.date, loyalty_point_data_1.month,loyalty_point_data_1.duration, loyalty_point_data_1.period);
    await melakaLoyaltyPointDetailPage.validateChannelOnDetailPage(channel);
    await melakaLoyaltyPointDetailPage.validateRoundingPoinOnDetailPage(loyalty_point_data_1.rounding_toggle, loyalty_point_data_1.rounding_format)
    // Click edit loyalty rule point button
    await melakaLoyaltyPointDetailPage.clickEditLoyaltyPointRuleButton();
    // Validate all loyalty point value on edit form after user edit loyalty point rule
    await melakaLoyaltyPointCreatePage.validateAllFieldOnEditForm(loyalty_point_data_1);
    // Input all mandatory data on create loyalty point rule form
    await melakaLoyaltyPointCreatePage.inputMinimumOrderAmount(loyalty_point_data_2.mov);
    await melakaLoyaltyPointCreatePage.chooseRewardMethod(loyalty_point_data_2.reward_method, loyalty_point_data_2.reward_type_value);
    await melakaLoyaltyPointCreatePage.getDateAndMonth(loyalty_point_data_2);
    await melakaLoyaltyPointCreatePage.point_expiration_type(loyalty_point_data_2.expiry_type, loyalty_point_data_2.date, loyalty_point_data_2.month, loyalty_point_data_2.duration, loyalty_point_data_2.period);
    await melakaLoyaltyPointCreatePage.turnOnAndchooseRoundingPointOption(loyalty_point_data_2.rounding_toggle, loyalty_point_data_2.rounding_format);
    await melakaLoyaltyPointCreatePage.clickSavePointRule();
    // Validate loyalty detail after user edit loyalty point rule
    await melakaLoyaltyPointDetailPage.validateStatusRultOnDetailPage(loyalty_point_data_2.status);
    await melakaLoyaltyPointDetailPage.validateEditButtonOnDetailPage();
    await melakaLoyaltyPointDetailPage.validateMinimumOrderAmountOnDetailPage(loyalty_point_data_2.mov);
    await melakaLoyaltyPointDetailPage.validateRewardMethodOnDetailPage(loyalty_point_data_2.reward_method, loyalty_point_data_2.reward_type_value);
    await melakaLoyaltyPointDetailPage.validateExpiryTypeOnDetailPage(loyalty_point_data_2.expiry_type, loyalty_point_data_2.date, loyalty_point_data_2.month,loyalty_point_data_2.duration, loyalty_point_data_2.period);
    await melakaLoyaltyPointDetailPage.validateChannelOnDetailPage(channel);
    await melakaLoyaltyPointDetailPage.validateRoundingPoinOnDetailPage(loyalty_point_data_2.rounding_toggle, loyalty_point_data_2.rounding_format)
    // Click edit loyalty rule point button
    await melakaLoyaltyPointDetailPage.validateEditButtonOnDetailPage();
    // Click edit loyalty rule point button
    await melakaLoyaltyPointDetailPage.clickEditLoyaltyPointRuleButton();
    // Validate all loyalty point value on edit form after user edit loyalty point rule
    await melakaLoyaltyPointCreatePage.validateAllFieldOnEditForm(loyalty_point_data_2);
})

test('Parent account users success update status rule on desktop ( tags: @melaka-loyalty-point )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Validate user can update status point loyalty rule from active to inactive
    await melakaLoyaltyPointDetailPage.changeStatusAndValidateTheNewStatuspointLoyaltyRule();
    // Validate user can update status point loyalty rule from inactive to active
    await melakaLoyaltyPointDetailPage.changeStatusAndValidateTheNewStatuspointLoyaltyRule();
});

test('[The story still not finished yet] Parent account receive a disclaimer pop up for the first time creation of rules on desktop ( tags: @melaka-loyalty-point )', async ({page})=>
{
    const account = {email:process.env[env+'_LP_1_EMAIL'], password:process.env[env+'_LP_1_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Validate user receive a disclaimer pop up for the first time creation of rules
    await melakaLoyaltyPointDetailPage.validateDisclaimerPopupCreateFirstTimeLoyaltyPointRule();
});

test('Parent account validate minimum nominal order can not greather than one billion on desktop ( tags: @melaka-loyalty-point )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Click edit loyalty rule point button
    await melakaLoyaltyPointDetailPage.clickEditLoyaltyPointRuleButton();
    // Validate minimum nominal order can not greather than one billion
    await melakaLoyaltyPointCreatePage.validateMaximumOrderAmount();
});

test('Parent account validate minimum nominal order value allowed for integer only on desktop loyalty point create form ( tags: @melaka-loyalty-point )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Click edit loyalty rule point button
    await melakaLoyaltyPointDetailPage.clickEditLoyaltyPointRuleButton();
    // Validate minimum nominal order value allowed for integer only on desktop loyalty point create form
    await melakaLoyaltyPointCreatePage.validateMinimumOrderAmountOnlyAllowedForIntegerOnly();
});

test('Parent account validate percentage value allowed for integer only on desktop loyalty point create form ( tags: @melaka-loyalty-point )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Click edit loyalty rule point button
    await melakaLoyaltyPointDetailPage.clickEditLoyaltyPointRuleButton();
    // Validate percentage value allowed for integer only and maximum value is 99 % on desktop loyalty point create form
    await melakaLoyaltyPointCreatePage.validationPercentageField();
});

test('Parent account users search invalid cashier or melaka catalog name on dekstop create loyalty point form ( tags: @melaka-loyalty-point )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Click create loyalty rule point button
    await melakaLoyaltyPointDetailPage.clickCreateLoyaltyPointRuleButton();
    // Validate search channel not found state will shown
    await melakaLoyaltyPointCreatePage.validateChannelNotFoundStateShown();
});

test('Parent account users success edit point loyalty reward ( tags: @melaka-loyalty-point @desktop-melaka-loyalty-point-production )', async ({page})=>
{
    const account = {email:process.env[env+'_LP_4_EMAIL'], password:process.env[env+'_LP_4_PASSWORD']}
    const loyalty_point_data_1 = {mov:'5000', reward_method:'Persentase', reward_type_value:'10', expiry_type:'Pengulangan Waktu Tahunan', for_date:'', duration:'', period:'', rounding_toggle:'Off', rounding_format:'', date:'1', month:'Januari', status:'Aktif'}
    const loyalty_point_data_2 = {mov:'10000', reward_method:'Persentase', reward_type_value:'20', expiry_type:'Durasi Berdasarkan Waktu Transaksi', for_date:'', duration:'100', period:'Mingguan', rounding_toggle:'On', rounding_format:'x00', date:'', month:'', status:'Aktif'}
    const channel = 'Melaka Kasir'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to loyalty point page
    await homePage.goToMelakaLoyaltyPointSubMenu();
    // Click edit loyalty rule point button
    await melakaLoyaltyPointDetailPage.clickEditLoyaltyPointRuleButton();
    // Update all mandatory data on create loyalty point rule form
    await melakaLoyaltyPointCreatePage.inputMinimumOrderAmount(loyalty_point_data_1.mov);
    await melakaLoyaltyPointCreatePage.chooseRewardMethod(loyalty_point_data_1.reward_method, loyalty_point_data_1.reward_type_value);
    await melakaLoyaltyPointCreatePage.point_expiration_type(loyalty_point_data_1.expiry_type, loyalty_point_data_1.date, loyalty_point_data_1.month, loyalty_point_data_1.duration, loyalty_point_data_1.period);
    await melakaLoyaltyPointCreatePage.turnOnAndchooseRoundingPointOption(loyalty_point_data_1.rounding_toggle, loyalty_point_data_1.rounding_format);
    await melakaLoyaltyPointCreatePage.clickSavePointRule();
    // Validate loyalty detail after user edit loyalty point rule
    await melakaLoyaltyPointDetailPage.validateStatusRultOnDetailPage(loyalty_point_data_1.status);
    await melakaLoyaltyPointDetailPage.validateEditButtonOnDetailPage();
    await melakaLoyaltyPointDetailPage.validateMinimumOrderAmountOnDetailPage(loyalty_point_data_1.mov);
    await melakaLoyaltyPointDetailPage.validateRewardMethodOnDetailPage(loyalty_point_data_1.reward_method, loyalty_point_data_1.reward_type_value);
    await melakaLoyaltyPointDetailPage.validateExpiryTypeOnDetailPage(loyalty_point_data_1.expiry_type, loyalty_point_data_1.date, loyalty_point_data_1.month,loyalty_point_data_1.duration, loyalty_point_data_1.period);
    await melakaLoyaltyPointDetailPage.validateChannelOnDetailPage(channel);
    await melakaLoyaltyPointDetailPage.validateRoundingPoinOnDetailPage(loyalty_point_data_1.rounding_toggle, loyalty_point_data_1.rounding_format)
    // Click edit loyalty rule point button
    await melakaLoyaltyPointDetailPage.clickEditLoyaltyPointRuleButton();
    // Validate all loyalty point value on edit form after user edit loyalty point rule
    await melakaLoyaltyPointCreatePage.validateAllFieldOnEditForm(loyalty_point_data_1);
    // Input all mandatory data on create loyalty point rule form
    await melakaLoyaltyPointCreatePage.inputMinimumOrderAmount(loyalty_point_data_2.mov);
    await melakaLoyaltyPointCreatePage.chooseRewardMethod(loyalty_point_data_2.reward_method, loyalty_point_data_2.reward_type_value);
    await melakaLoyaltyPointCreatePage.getDateAndMonth(loyalty_point_data_2);
    await melakaLoyaltyPointCreatePage.point_expiration_type(loyalty_point_data_2.expiry_type, loyalty_point_data_2.date, loyalty_point_data_2.month, loyalty_point_data_2.duration, loyalty_point_data_2.period);
    await melakaLoyaltyPointCreatePage.turnOnAndchooseRoundingPointOption(loyalty_point_data_2.rounding_toggle, loyalty_point_data_2.rounding_format);
    await melakaLoyaltyPointCreatePage.clickSavePointRule();
    // Validate loyalty detail after user edit loyalty point rule
    await melakaLoyaltyPointDetailPage.validateStatusRultOnDetailPage(loyalty_point_data_2.status);
    await melakaLoyaltyPointDetailPage.validateEditButtonOnDetailPage();
    await melakaLoyaltyPointDetailPage.validateMinimumOrderAmountOnDetailPage(loyalty_point_data_2.mov);
    await melakaLoyaltyPointDetailPage.validateRewardMethodOnDetailPage(loyalty_point_data_2.reward_method, loyalty_point_data_2.reward_type_value);
    await melakaLoyaltyPointDetailPage.validateExpiryTypeOnDetailPage(loyalty_point_data_2.expiry_type, loyalty_point_data_2.date, loyalty_point_data_2.month,loyalty_point_data_2.duration, loyalty_point_data_2.period);
    await melakaLoyaltyPointDetailPage.validateChannelOnDetailPage(channel);
    await melakaLoyaltyPointDetailPage.validateRoundingPoinOnDetailPage(loyalty_point_data_2.rounding_toggle, loyalty_point_data_2.rounding_format)
    // Click edit loyalty rule point button
    await melakaLoyaltyPointDetailPage.validateEditButtonOnDetailPage();
    // Click edit loyalty rule point button
    await melakaLoyaltyPointDetailPage.clickEditLoyaltyPointRuleButton();
    // Validate all loyalty point value on edit form after user edit loyalty point rule
    await melakaLoyaltyPointCreatePage.validateAllFieldOnEditForm(loyalty_point_data_2);
})
