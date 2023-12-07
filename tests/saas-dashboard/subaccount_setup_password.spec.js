const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

let saasDashboard, setupPassword, env, mailTrap

test.beforeEach(async({page}, testInfo) =>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    setupPassword = saasDashboard.getSubAccountSetupPasswordPage();
    mailTrap = saasDashboard.getMailtrapPage();

    env = process.env.ENV;
});

test('Sub Account - User open email invitation and validate setup password page and successfully setup password ( tags: )', async({page}) => {
    
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-10018/Validate sub account email value is correct.txt
        - testcase/melaka/multiple-accounts/SAAS-10018/User fill password with combination alphabet and number but less than 8 chars, validate error message and simpan button is disabled.txt
        - testcase/melaka/multiple-accounts/SAAS-10018/User fill password using with more than 8 chars but alphabet only, validate error message and simpan button is disabled.txt
        - testcase/melaka/multiple-accounts/SAAS-10018/User fill password using with more than 8 chars but number only, validate error message and simpan button is disabled.txt
        - testcase/melaka/multiple-accounts/SAAS-10018/User confirm password with different password, validate error message and simpan button is disabled.txt
        - testcase/melaka/multiple-accounts/SAAS-10018/User fill password and confirm password without error, when user click submit, validate user redirect to dashboard.txt
    */
    const parentAccountName = 'Parent Account 1';
    const account = {email_title: parentAccountName + ' Telah Mengundangmu Untuk Bergabung di Melaka!', email: 'sub.account1b@sdet.com'};
    // go to setup password page by mailtrap
    await mailTrap.subAccountSetupPassword(parentAccountName, account);
    // validate setup password
    await setupPassword.validateSetupPasswordPage(account.email);
    // validate input wrong 
    await setupPassword.fillPassword('abc123');
    await setupPassword.validatePasswordErrorMessage();
    await setupPassword.fillPassword('abcdefghijkl');
    await setupPassword.validatePasswordErrorMessage();
    await setupPassword.fillPassword('123456789');
    await setupPassword.validatePasswordErrorMessage();
    await setupPassword.fillPassword('abcd1234');
    await setupPassword.fillConfirmPassword('!@#$%asa1234');
    await setupPassword.validateConfirmPasswordErrorMessage();
    // input correct password and go to main dashboard
    await setupPassword.fillPassword('Testingdev123!');
    await setupPassword.fillConfirmPassword('Testingdev123!');
    await setupPassword.clickSaveButton();
    await setupPassword.validateGoToMainDashboard();
})