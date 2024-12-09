const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas')
let env = process.env.ENV;

let saaSDashboard, loginPage, registerPage, homePage, mailtrapPage, myBalancePage, editProfilePage, editProfileChangeEmailPage,
accountActivationPage,businessInfoPage

test.describe.configure({ mode: 'parallel' });

//semua test di fie ini bisa berjalan palarel
//bisa menjalankan di mobile dan di dekstop tapi jalaninnnya di dekstop aja
//data statis aja. bukan dari transaksi
//staging only
//tag : @my_balance_dekstop_staging_paralel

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
    editProfilePage = saaSDashboard.getEditProfilePage();
    editProfileChangeEmailPage = saaSDashboard.getChangeEmailPage();
    accountActivationPage = saaSDashboard.getAccountActivationPage();
    businessInfoPage = saaSDashboard.getBusinessInformationPage();
});

test('[This test no longer valid due to this epic PORT-177] Unverified user access my balance menu ( tags: )', async ({page})=>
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
    await myBalancePage.validateBalanceHistorySection()
    await myBalancePage.validateNoMutationBalanceData();
});

test('Validate success add new bank account ( tags: @bal1 @my_balance_dekstop_staging_paralel @melaka-my-balance @smoke-my-balance-parallel @nightly-my-balance-parallel )', async ({page})=>
{
    // gagal biasanya di rerun aja
    /* Test Cases Link :
       - melaka/payment-module/validate success add new bank account until processed.txt
       - melaka/payment-module/validate verification instruction popup after add or edit bank account.txt
       - melaka/payment-module/validate saldo saya page when bank account has not confirmed.txt
       - melaka/payment-module/validate resend link after add or edit bank account.txt
       - melaka/payment-module/validate email verification after add new bank account.txt
    */

    let new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.phonNumber(), password:process.env[env+'_DUMMY_BALANCE_4_PASSWORD'], businessName: randomizer.RandomBusinessName()}
    let account = {email: await new_user1.email, name: await new_user1.name}
    const bank_account = {bank:'Bank Mandiri', number:'786543900', name:'Dummy Account Bank'}
    const query = 'Bank Mandiri'
    test.slow();

    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerAsOnlineSeller(new_user1);
    await accountActivationPage.validateAccountActivationPage(await new_user1.email);
    await mailtrapPage.newVerifyEmail(await new_user1.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('online seller');
    await businessInfoPage.skipBusinessInfo();
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
    // price monitoring
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateNoBankAccount();
    await myBalancePage.clickAddBankAccount();
    await myBalancePage.validateValidInputBankAccount(query,bank_account);
    await myBalancePage.clickSaveBankAccount();
    await myBalancePage.inputValidPassword(await new_user1.password);
    await myBalancePage.confirmBankAccountVerificationInformation();
    await myBalancePage.validateNotificationBarToConfirmBankAccount();
    await myBalancePage.validateUnconfirmedBankAccount(bank_account);
    await myBalancePage.clickResendLinkToConfirmBankAccount();
    await mailtrapPage.verifyBankAccountWithoutLogin(bank_account, account);
    await loginPage.goToLoginPage();
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateConfirmedBankAccount(bank_account);
});

test('Validate deduct balance button is ENABLED when balance equals or more than minimum limit ( tags: @melaka-my-balance @smoke-my-balance-parallel @nightly-my-balance-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/payment-module/validate deduct balance button is ENABLED when balance equals or more than minimum limit.txt
        - melaka/payment-module/validate saldo saya page when bank account already confirmed.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_1_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_1_PASSWORD']}
    const balance = '25.000'
    //const bank_account = {number:'',account_name:''}
    const bank_account = {number:'789654321',bank:'Bank Syariah Indonesia',name:'Dummy Balance 1'}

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
    //const bank_account = {number:'',account_name:''}
    const bank_account = {number:'765432987',bank:'Bank CIMB Niaga',name:'Dummy Balance 2'}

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

test('Validate saldo history when has data ( tags: @my_balance_dekstop_staging_paralel @melaka-my-balance @smoke-my-balance-parallel @nightly-my-balance-parallel )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/validate saldo history when has deduction data.txt
       - melaka/payment-module/validate saldo history when has income data.txt
       - melaka/payment-module/validate saldo history when has refund data.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_TRX_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_TRX_PASSWORD']}
    const pending_deduction_mutation = {index:0, date:'PENDING',nominal:'- Rp 58.900',description:'Penarikan Dana dari layanan Melaka telah berhasil'}
    const pending_refund_mutation = {index:2, date:'PENDING',nominal:'- Rp 99.000',description:'Pengembalian Dana dari layanan Melaka telah berhasil untuk Invoice ID = CTLOG-30988087'}
    const refund_mutation = {index:3,date:'18 September 2023',nominal:'- Rp 54.000',description:'Pengembalian Dana dari layanan Melaka telah berhasil untuk Invoice ID = CTLOG-54553268'}
    const income_mutation = {index:4,date:'18 September 2023',nominal:'Rp 99.000',description:'Dana telah masuk ke Saldo Tertahan untuk pembayaran Invoice ID = CTLOG-30988087'}
    const deduction_mutation = {index:6, date:'18 September 2023',nominal:'- Rp 311.000',description:'Penarikan Dana dari layanan Melaka telah berhasil'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateBalanceHistorySection();
    await myBalancePage.validateMutationBalanceData(pending_deduction_mutation);
    await myBalancePage.validateMutationBalanceData(pending_refund_mutation);
    await myBalancePage.validateMutationBalanceData(income_mutation);
    await myBalancePage.validateMutationBalanceData(refund_mutation);
    await myBalancePage.validateMutationBalanceData(deduction_mutation);
});

test('Validate saldo history filter period and pagination ( tags:  @melaka-my-balance @smoke-my-balance-parallel @nightly-my-balance-parallel )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/validate filter saldo mutation by period when has data.txt
       - melaka/payment-module/validate filter saldo mutation by period when has no data.txt
       - melaka/payment-module/validate saldo history pagination.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_TRX_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_TRX_PASSWORD']}
    const pending_deduction_mutation = {index:0, date:'PENDING',nominal:'- Rp 58.900',description:'Penarikan Dana dari layanan Melaka telah berhasil'}
    const startDate = '2023-09-25';
    const endDate = '2023-09-28';
    const startDate2 = '2023-01-25';
    const endDate2 = '2023-01-28';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    // validate pagination
    await myBalancePage.validateBalanceHistorySection();
    await myBalancePage.filterByPeriod(startDate, endDate);
    await myBalancePage.validateMutationBalanceData(pending_deduction_mutation)
    await myBalancePage.filterByPeriod(startDate2, endDate2);
    await myBalancePage.validateNoMutationBalanceData();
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
    const bank_account = {number:'765432987',bank:'Bank CIMB Niaga',name:'Dummy Balance 2'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateConfirmedBankAccount(bank_account)
    await myBalancePage.clickEditBankAccount();
    await myBalancePage.validateInvalidInputEditBankAccount(bank_account);
});

test('Validate on-hold balance when has value ( tags: @melaka-my-balance @smoke-my-balance-parallel @nightly-my-balance-parallel )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/validate on-hold balance when has value.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_6_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_6_PASSWORD']}
    const value = '123.000'
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateOnHoldBalance(value);
});

test('Validate success edit current bank account ( tags: @my_balance_dekstop_staging_paralel @melaka-my-balance @smoke-my-balance-parallel @nightly-my-balance-parallel )', async ({page})=>
{
    // flaky dari mailtrap
    // mesti cek manual kalo misal gagal udah ke edit karena datanya ga balik ke semula, jadi otomesen runing lagi pasti gagal
    //data ynag hrus di ubah : 
    //  - bank balikin ke Bank Rakyat Indonesia (BRI)
    // - nomer rekening : 456787444
    // - nama pemilik rekening = Dummy Balance 7
    // di akun  : _DUMMY_BALANCE_7_USERNAME
    // status di feryfy lagi biar datanya balik, 

    /* Test Cases Link :
       - melaka/payment-module/validate success edit current bank account until processed.txt
       - melaka/payment-module/validate deduct balance button is DISABLED when balance equals or more than minimum limit but bank account not confirmed.txt
       - melaka/payment-module/validate tooltip deduct balance button when bank account not confimed.txt
       - melaka/payment-module/validate verification instruction popup after add or edit bank account.txt
       - melaka/payment-module/validate saldo saya page when bank account has not confirmed.txt
       - melaka/payment-module/validate resend link after add or edit bank account.txt
       - melaka/payment-module/validate email when edit current bank account.txt
       - melaka/payment-module/verify email after edit current bank account.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_7_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_7_PASSWORD']}
    const account_name = {email: account.email, name: process.env[env+'_DUMMY_BALANCE_7_NAME']}
    const bank_account = {bank:'Bank Rakyat Indonesia (BRI)', number:'456787444', name:'Dummy Balance 7'}
    const query = 'BRI'
    const bank_account_edited = {bank:'Bank Central Asia (BCA)', number:'456787433', name:'Dummy Balance 7 Edited'}
    const query_edited = 'BCA'
    const balance = '25.000'
    test.slow();

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    // existing bank account
    await myBalancePage.validateConfirmedBankAccount(bank_account);
    await myBalancePage.clickEditBankAccount();
    await myBalancePage.validateInputEditBankAccount(query_edited, bank_account_edited, bank_account);
    await myBalancePage.clickSaveBankAccount();
    await myBalancePage.inputValidPassword(account.password);
    await myBalancePage.confirmBankAccountVerificationInformation();
    await myBalancePage.validateNotificationBarToConfirmBankAccount();
    await myBalancePage.validateActiveBalanceAboveLimit(balance);
    await myBalancePage.valiadateTooltipMessage('no bank account');
    await myBalancePage.validateUnconfirmedBankAccount(bank_account_edited);
    await mailtrapPage.verifyBankAccount(bank_account_edited, account_name);
    await loginPage.goToLoginPage();
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateConfirmedBankAccount(bank_account_edited);
    await myBalancePage.clickEditBankAccount();
    await myBalancePage.validateInputEditBankAccount(query, bank_account, bank_account_edited);
    await myBalancePage.clickSaveBankAccount();
    await myBalancePage.inputValidPassword(account.password);
    await myBalancePage.confirmBankAccountVerificationInformation();
    await myBalancePage.validateNotificationBarToConfirmBankAccount();
    await myBalancePage.validateUnconfirmedBankAccount(bank_account);
    await mailtrapPage.verifyBankAccountWithoutLogin(bank_account, account_name);
    await loginPage.goToLoginPage();
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateConfirmedBankAccount(bank_account);
    await myBalancePage.valiadateWithdrawButtonActive();
});

test('Validate user cancel withdrawal on confirmation popup when withdraw balance ( tags: @my_balance_dekstop_staging_paralel @melaka-my-balance @smoke-my-balance-parallel @nightly-my-balance-parallel )', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/validate user cancel withdrawal on confirmation popup when withdraw balance.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_1_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_1_PASSWORD']}
    const balance = '25.000'
    const bank_account = {number:'789654321',bank:'Bank Syariah Indonesia',name:'Dummy Balance 1'}
    const fee = '5.550'

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateActiveBalanceAboveLimit(balance);
    await myBalancePage.validateConfirmedBankAccount(bank_account);
    await myBalancePage.clickWithdrawBalance();
    await myBalancePage.validateWithdrawBalanceDetailsPopup(balance,bank_account,fee);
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

test('[This test no longer valid due to this epic PORT-177] Verified user change email become Unverified user and access "Saldo Saya" menu when already has balance ( tags:)', async ({page})=>
{
    /* Test Cases Link :
       - melaka/payment-module/verified user change email become Unverified user and access "Saldo Saya" menu when already has balance.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_5_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_5_PASSWORD']}
    const balance = '77.000'
    const bank_account = {bank:'Bank Central Asia (BCA)', number:'8888098765', name:'Dummy Balance 5'}
    var update_email_data = {email:'dummy_balance_5_updated@sdet.com'}
    test.slow();

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateActiveBalanceAboveLimit(balance);
    await myBalancePage.validateConfirmedBankAccount(bank_account);
    // edit profile
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.successUpdateEmail(update_email_data);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    // Validate Customer Infography page with unverified account
    await homePage.goToMyBalanceMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    await mailtrapPage.verifyEmail(await update_email_data.email);
    await loginPage.goToLoginPage();
    // Handle notification when opening to Edit Profile, from Register page
    await homePage.checkNotificationReminder();
    // Handle financing banner
    //await homePage.checkFinancingBannerAndClose();
    // Revalidate Balance
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateActiveBalanceAboveLimit(balance);
    await myBalancePage.validateConfirmedBankAccount(bank_account);
    // Rechange email
    // edit profile
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.successUpdateEmail(account);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.verifyEmailSuccesUpdated(account);
    // Validate Customer Infography page with unverified account
    await homePage.goToMyBalanceMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    await mailtrapPage.verifyEmailWithoutLogin(account.email);
    await loginPage.goToLoginPage();
    // Revalidate Balance
    await homePage.goToMyBalanceMenu();
    await myBalancePage.validateActiveBalanceAboveLimit(balance);
    await myBalancePage.validateConfirmedBankAccount(bank_account);
});