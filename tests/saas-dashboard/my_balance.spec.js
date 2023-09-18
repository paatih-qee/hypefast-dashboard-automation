const {test} = require('@playwright/test');
const { MyBalancePage } = require('../../pages/saas-dashboard/MyBalancePage');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
let env = process.env.ENV;

let saaSDashboard, loginPage, registerPage, homePage, mailtrapPage, myBalancePage

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    homePage = saaSDashboard.getHomePage();
    loginPage = saaSDashboard.getLoginPage();
    registerPage = saaSDashboard.getRegisterPage();
    myBalancePage = saaSDashboard.getMyBalancePage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
});

test('Unverified user access my balance menu ( tags: @melaka-my-balance @smoke-my-balance-parallel @nightly-my-balance-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/payment-module/unverified user access "Saldo Saya" menu.txt
    */
    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToMyBalanceMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    await homePage.goToMyBalanceMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
});

test('Verified user access my balance menu when no data ( tags: @melaka-my-balance @smoke-my-balance-parallel @nightly-my-balance-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/payment-module/verified user access "Saldo Saya" menu.txt
        - melaka/payment-module/validate saldo history when has no data.txt
        - melaka/payment-module/validate saldo saya page when has no bank account.txt
        - melaka/payment-module/validate on-hold balance when has no value.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_4_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_4_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateActiveBalanceBelowLimitOrNoBankAccount(0);
    await myBalancePage.valiadateTooltipMessage('no bank account');
    await myBalancePage.validateOnHoldBalance(0);
    await myBalancePage.validateNoBankAccount();
    await myBalancePage.validateNoMutationBalanceData();
});

test('Validate deduct balance button is ENABLED when balance equals or more than minimum limit ( tags: @melaka-my-balance @smoke-my-balance-parallel @nightly-my-balance-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/payment-module/validate deduct balance button is ENABLED when balance equals or more than minimum limit.txt
        - melaka/payment-module/validate saldo saya page when bank account already confirmed.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_1_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_1_PASSWORD']}
    const balance = '25.000'
    //const bank_account = {account_number:'',account_name:''}
    const bank_account = {bank_account_info:'BSI - 789654321',bank_holder_name:'Dummy Balance 1'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateActiveBalanceAboveLimit(balance);
    await myBalancePage.valiadateWithdrawButtonActive();
    await myBalancePage.validateConfirmedBankAccount(bank_account);
});

test('Validate deduct balance button is DISABLED and tooltip message when balance less than minimum limit ( tags: @melaka-my-balance @smoke-my-balance-parallel @nightly-my-balance-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/payment-module/validate deduct balance button is DISABLED when balance less than minimum limit.txt
        - melaka/payment-module/validate tooltip deduct balance button when balance less than minimum limit.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_2_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_2_PASSWORD']}
    //const bank_account = {account_number:'',account_name:''}
    const bank_account = {bank_account_info:'CIMB - 765432987',bank_holder_name:'Dummy Balance 2'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateActiveBalanceBelowLimitOrNoBankAccount(0);
    await myBalancePage.valiadateTooltipMessage('below limit balance');
    await myBalancePage.validateConfirmedBankAccount(bank_account)
});

test('Validate deduct balance button is DISABLED and tooltip message when balance equals or more than minimum limit but has no bank account ( tags: @melaka-my-balance @smoke-my-balance-parallel @nightly-my-balance-parallel )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/validate deduct balance button is DISABLED when balance equals or more than minimum limit but has no bank account.txt
       - melaka/payment-module/Validate tooltip deduct balance button when has no bank account.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_3_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_3_PASSWORD']}
    const balance = '25.000'

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateActiveBalanceAboveLimit(balance);
    await myBalancePage.valiadateTooltipMessage('no bank account');
    await myBalancePage.validateNoBankAccount();
});

test('Validate deduct balance button is DISABLED and tooltip message when balance equals or more than minimum limit but bank account not confirmed ( tags: @melaka-my-balance )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/validate deduct balance button is DISABLED when balance equals or more than minimum limit but bank account not confirmed.txt
       - melaka/payment-module/validate tooltip deduct balance button when bank account not confimed.txt
    */

    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const bank_account = {account_number:'',account_name:''}
    const balance = 25000

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateActiveBalanceAboveLimit(balance);
    await myBalancePage.valiadateTooltipMessage('no bank account');
    await myBalancePage.validateUnconfirmedBankAccount(bank_account);
});

test('Validate saldo history when has data ( tags: @melaka-my-balance )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/validate saldo history when has deduction data.txt
       - melaka/payment-module/validate saldo history when has income data.txt
       - melaka/payment-module/validate saldo history when has refund data.txt
    */

    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const deduction_mutation = {index:0,date:'',nominal:'',description:''}
    const income_mutation = {index:1,date:'',nominal:'',description:''}
    const refund_mutation = {index:2,date:'',nominal:'',description:''}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateMutationBalanceData(deduction_mutation);
    await myBalancePage.validateMutationBalanceData(income_mutation);
    await myBalancePage.validateMutationBalanceData(refund_mutation);
});

test('Validate saldo history filter period and pagination ( tags: @melaka-my-balance )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/validate filter saldo mutation by period when has data.txt
       - melaka/payment-module/validate filter saldo mutation by period when has no data.txt
       - melaka/payment-module/validate saldo history pagination.txt
    */

    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const deduction_mutation = {index:0,date:'',nominal:'',description:''}
    const income_mutation = {index:1,date:'',nominal:'',description:''}
    const refund_mutation = {index:2,date:'',nominal:'',description:''}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    // validate pagination
    await myBalancePage.filterByPeriod(start_date, end_date)
    await myBalancePage.validateMutationBalanceData(deduction_mutation)
    await myBalancePage.validateMutationBalanceData(income_mutation)
    await myBalancePage.validateMutationBalanceData(refund_mutation)
});

test('Validate error message when not fill mandatory field to add bank account ( tags: @melaka-my-balance @smoke-my-balance-parallel @nightly-my-balance-parallel )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/validate error message when not fill mandatory field to add or edit bank account.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_4_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_4_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateNoBankAccount();
    await myBalancePage.clickAddBankAccount();
    await myBalancePage.validateInvalidInputBankAccount();
});

test('Validate error message when not fill mandatory field to edit bank account ( tags: @melaka-my-balance @smoke-my-balance-parallel @nightly-my-balance-parallel )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/validate error message when not fill mandatory field to add or edit bank account.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_2_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_2_PASSWORD']}
    const bank_account = {bank_account_info:'CIMB - 765432987',bank_holder_name:'Dummy Balance 2'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateConfirmedBankAccount(bank_account)
    await myBalancePage.clickEditBankAccount();
    await myBalancePage.validateInvalidInputEditBankAccount(bank_account);
});

test('Validate on-hold balance when has value ( tags: @melaka-my-balance )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/validate on-hold balance when has value.txt
    */

    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const value = 123000
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateOnHoldBalance(value);
});

test('Validate success add new bank account ( tags: @melaka-my-balance )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/validate success add new bank account until processed.txt
       - melaka/payment-module/validate verification instruction popup after add or edit bank account.txt
       - melaka/payment-module/validate saldo saya page when bank account has not confirmed.txt
       - melaka/payment-module/validate resend link after add or edit bank account.txt
       - melaka/payment-module/validate email verification after add new bank account.txt
    */

    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const bank_account = {}

    var new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}

    test.slow();
    // Go to register page from landing page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.inputValidBankAccountData(bank_account)
    await myBalancePage.clickSaveBankAccount();
    await myBalancePage.validateConfirmationInformation();
    await mailtrapPage.validateAddNewBankAccountEmail();
    await mailtrapPage.confirmNewBankAccountEmail();
});

test('Validate success edit current bank account ( tags: @melaka-my-balance )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/validate success edit current bank account until processed.txt
       - melaka/payment-module/validate verification instruction popup after add or edit bank account.txt
       - melaka/payment-module/validate saldo saya page when bank account has not confirmed.txt
       - melaka/payment-module/validate resend link after add or edit bank account.txt
       - melaka/payment-module/validate email when edit current bank account.txt
       - melaka/payment-module/verify email after edit current bank account.txt
    */

    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const bank_account = {}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    // existing bank account
    await myBalancePage.validateConfirmedBankAccount(bank_account)
    await myBalancePage.clickEditBankAccount();
    await myBalancePage.validateConfirmationInformation();
    await mailtrapPage.validateEditBankAccountEmail();
    await mailtrapPage.confirmNewBankAccountEmail();
});

test('Validate user cancel withdrawal on confirmation popup when withdraw balance ( tags: @melaka-my-balance )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/validate user cancel withdrawal on confirmation popup when withdraw balance.txt
    */

    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateActiveBalanceAboveLimit(balance);
    await myBalancePage.validateConfirmedBankAccount(bank_account);
    await myBalancePage.clickWithdrawBalance();
    await myBalancePage.clickCancelWithdrawBalance();
    await myBalancePage.validateActiveBalanceAboveLimit(balance);
});

test('Validate user successfully withdraw balance until processed ( tags: @melaka-my-balance )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/validate confirmation popup when withdraw balance.txt
       - melaka/payment-module/validate bank account data on confirmation popup when withdraw balance.txt
       - melaka/payment-module/validate nominal deduction on confirmation popup when withdraw balance.txt
       - melaka/payment-module/validate remaining balance should be Rp.0 on confirmation popup when withdraw balance.txt
       - melaka/payment-module/validate user continue withdrawal on confirmation popup when withdraw balance.txt
       - melaka/payment-module/validate popup deduction is being processed for 24 hour when withdraw balance.txt
       - melaka/payment-module/validate warning notification bar when there is deduction being processed.txt
    */

    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const balance_data = {}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateActiveBalanceAboveLimit(balance);
    await myBalancePage.validateConfirmedBankAccount(bank_account);
    await myBalancePage.clickWithdrawBalance();
    await myBalancePage.validateDeductibleBalance(balance_data);
    await myBalancePage.clickContinueWithdrawBalance();
    await myBalancePage.validateVerificationInfoWitdrawBalance();
    await myBalancePage.validateNotificationBarWithdrawBalanceInprocess();
});

test('Verified user change email become Unverified user and access "Saldo Saya" menu when already has balance ( tags: @melaka-my-balance )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/verified user change email become Unverified user and access "Saldo Saya" menu when already has balance.txt
    */

    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateActiveBalanceAboveLimit(balance);
    await myBalancePage.validateConfirmedBankAccount(bank_account);
    // edit profile
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToMyBalanceMenu();
    await homePage.seeUnverifiedPopupNotification();
    // edit profile
    await myBalancePage.validateActiveBalanceAboveLimit(balance);
    await myBalancePage.validateConfirmedBankAccount(bank_account);
});