const { expect } = require("@playwright/test");
const { HomePage } = require("./HomePage");
const {LandingPage} = require('./LandingPage');

class LoginPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
    this.pos_url = process.env[this.env+'_POS_URL'];
    this.header = new LandingPage(this.page);
    this.home = new HomePage(this.page);
    // headers
    this.home_menu = '[data-testid="landing__menu__home"]:visible';
    this.edukasi_menu = '[data-testid="landing__menu__education"]:visible';
    this.edukasi_join_our_event_dropdown_menu = '[data-testid="landing__dropdown-menu__join-our-event"]:visible';
    this.edukasi_learning_center_dropdown_menu = '[data-testid="landing__dropdown-menu__learning-centre"]:visible';
    // login form
    this.login_title_text = '[data-testid="login_text__title"]';
    this.login_subtitle_text = '[data-testid="login_text__subtitle"]';
    this.email_text_field = '[data-testid="login__field__email"]';
    this.email_error_message = '[data-testid="login__field__email__error"]';
    this.kata_sandi_text_field = '[data-testid="login__field__password"]';
    this.kata_sandi_error_message = '[data-testid="login__field__password__error"]';
    this.kata_sandi_eye_icon = '[data-testid="login_icon__eye-password"]';
    this.forgot_password_text_link = '[data-testid="login__link__forgot-password"]>a';
    this.login_button = '[data-testid="login__button__login"]';
    this.register_text_link = '[data-testid="login_text-link__register"]';
    // melaka logo
    this.melaka_logo = '[data-testid="landing__logo__melaka"]';

   // this.account_icon = '[data-testid="home__menu__my-account"]'
    this.account_icon = 'xpath=/html/body/div/div/div[1]/div/div[3]/span/button'
    this.logout_button = '[data-testid="home__dropdown-menu__keluar"]'
    this.profile_page_title_text = '[data-testid="edit-profile__text__header"]';
}

async ClearData(){

    await this.page.evaluate(() => {
        window.localStorage.clear();
        window.sessionStorage.clear();
    });
}

async UserLogout(){
    await this.page.waitForTimeout(2000);
    await this.page.click(this.account_icon);
    await this.page.click(this.logout_button);
    await this.page.waitForTimeout(2000);
}

async goToLoginPage() {
    // log browser version
    const browserVersion = this.page.context().browser().version();
    console.log(`Browser Version: ${browserVersion}`);
    // login
    const pageUrl = this.url + '/login';
    await this.page.goto(pageUrl, {waitUntil:"domcontentloaded", timeout:15000});
}

async goToPosproductionLoginPage() {
    // log browser version
    const browserVersion = this.page.context().browser().version();
    console.log(`Browser Version: ${browserVersion}`);
    // login
    await this.page.goto('https://pos.melaka.app/login', {waitUntil:"domcontentloaded", timeout:15000});
}

async goToPosLoginPage() {
    // log browser version
    const browserVersion = this.page.context().browser().version();
    console.log(`Browser Version: ${browserVersion}`);
    // login
    const pageUrl = this.pos_url + '/login';
    await this.page.goto(pageUrl, {waitUntil:"domcontentloaded", timeout:15000});
}

async loginWithVerifiedAccountToSaaSDashboard() {
    await this.page.waitForSelector(this.email_text_field);
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, process.env[this.env+'_SAAS_DASHBOARD_VERIFIED_USER_EMAIL']);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, process.env[this.env+'_SAAS_DASHBOARD_VERIFIED_USER_PASSWORD']);
    try {
        await expect(this.page.locator(this.login_button)).toBeDisabled();
        console.log('Login button is disable')
    } catch (error) {
        console.log('Login button is enable')
    }
    await expect(this.page.locator(this.login_button)).toBeEnabled();
    await this.page.click(this.login_button);
    await expect(this.page).toHaveURL(/.*\//);
    await this.home.checkNotificationReminder();
    //await this.home.checkFinancingBannerAndClose();
}

async loginWithPromotionAccount() {
    await this.page.waitForSelector(this.email_text_field);
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, process.env[this.env+'_SAAS_DASHBOARD_PROMOTION_EMAIL']);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, process.env[this.env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']);
    try {
        await expect(this.page.locator(this.login_button)).toBeDisabled();
        console.log('Login button is disable')
    } catch (error) {
        console.log('Login button is enable')
    }
    await expect(this.page.locator(this.login_button)).toBeEnabled();
    await this.page.click(this.login_button);
    await expect(this.page).toHaveURL(/.*\//);
    await this.home.checkNotificationReminder();
    //await this.home.checkFinancingBannerAndClose();
}

async loginWithPromotionVoucherAccount() {
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, process.env[this.env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL']);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, process.env[this.env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']);
    try {
        await expect(this.page.locator(this.login_button)).toBeDisabled();
        console.log('Login button is disable')
    } catch (error) {
        console.log('Login button is enable')
    }
    await expect(this.page.locator(this.login_button)).toBeEnabled();
    await this.page.click(this.login_button);
    await expect(this.page).toHaveURL(/.*\//);
    await this.home.checkNotificationReminder();
    //await this.home.checkFinancingBannerAndClose();
}

async loginWithUnverifiedAccountToSaaSDashboard() {
    await this.page.waitForSelector(this.email_text_field);
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, process.env[this.env+'_SAAS_DASHBOARD_UNVERIFIED_USER_EMAIL']);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, process.env[this.env+'_SAAS_DASHBOARD_UNVERIFIED_USER_PASSWORD']);
    try {
        await expect(this.page.locator(this.login_button)).toBeDisabled();
        console.log('Login button is disable')
    } catch (error) {
        console.log('Login button is enable')
    }
    await expect(this.page.locator(this.login_button)).toBeEnabled();
    await this.page.click(this.login_button);
    await expect(this.page).toHaveURL(/.*\//);
    await this.home.checkNotificationReminder();
    //await this.home.checkFinancingBannerAndClose();
}

async loginWithCertainAccountToSaaSDashboard(email, password) {
    await this.page.waitForSelector(this.email_text_field);
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await email);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, await password);
    try {
        await expect(this.page.locator(this.login_button)).toBeDisabled();
        console.log('Login button is disable')
    } catch (error) {
        console.log('Login button is enable')
    }
    await expect(this.page.locator(this.login_button)).toBeEnabled();
    await this.page.click(this.login_button);
    const cookies = await this.page.context().cookies();
    await expect(this.page).toHaveURL(/.*\//);
    await this.home.checkNotificationReminder();
    //await this.home.checkFinancingBannerAndClose();
}

async loginWithValidEmailToPos(email, password) {
    await this.page.waitForSelector(this.email_text_field);
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await email);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, await password);
    try {
        await expect(this.page.locator(this.login_button)).toBeDisabled();
        console.log('Login button is disable')
    } catch (error) {
        console.log('Login button is enable')
    }
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator(this.login_button)).toBeEnabled();
    await this.page.click(this.login_button);
    const cookies = await this.page.context().cookies();
    await expect(this.page).toHaveURL(/.*\//);
}

async failedLoginWithEmptyData() {
    // assert empty email and password
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.email_error_message)).toContainText("Wajib diisi.");
    await expect(this.page.locator(this.email_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.kata_sandi_error_message)).toContainText("Wajib diisi.");
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
}

async failedLoginWithInvalidData() {
    // assert invalid email and password
    await this.page.fill(this.email_text_field, "invalid@mail.com");
    await this.page.fill(this.kata_sandi_text_field, "inva");
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.email_error_message)).toContainText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.email_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.kata_sandi_error_message)).toContainText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
}

async failedLoginWithInvalidPassword() {
    // assert unmatch email and password
    await this.page.fill(this.email_text_field, process.env[this.env+'_SAAS_DASHBOARD_VERIFIED_USER_EMAIL']);
    await this.page.fill(this.kata_sandi_text_field, "inva");
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.email_error_message)).toContainText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.email_error_message)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.kata_sandi_error_message)).toContainText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.kata_sandi_error_message)).toHaveAttribute('class', /text-red-R700/);
}

async goToForgotPasswordFromLoginPage() {
    await this.page.waitForSelector(this.forgot_password_text_link);
    await this.page.click(this.forgot_password_text_link);
    await expect(this.page).toHaveURL(/.*\/forgot-password/);
}

async goToRegisterFromLoginPage() {
    await this.page.waitForSelector(this.register_text_link);
    await this.page.click(this.register_text_link);
    await expect(this.page).toHaveURL(/.*\/register/);
}

async goToRegisterFromLoginPageFromMelakaMarket() {
    const login_message1= 'Jika kamu sudah memiliki akun Melaka,';
    const login_message2= 'silakan lakukan login terlebih dahulu.';

    await this.page.waitForSelector(`text="${login_message1}"`,{timeout:15000});
    await expect(this.page.locator('.bg-orange-O200')).toBeVisible();
    await expect(this.page.locator(`text="${login_message1}"`)).toBeVisible();
    await expect(this.page.locator(`text="${login_message2}"`)).toBeVisible();
    await this.page.waitForSelector(this.register_text_link);
    await this.page.waitForTimeout(5000);
    await this.page.click(this.register_text_link);
    await expect(this.page).toHaveURL(/.*\/register-market\?login_challenge=([a-f0-9]+)$/,{timeout:15000});
}

async goToHomeFromLoginPage() {
    var flag = process.env[this.env+'_NEW_LANDING_FLAG'];

    if (flag === 'TRUE'){
        await this.page.click(this.melaka_logo);
        await this.page.waitForTimeout(1000);
        await expect(this.page).toHaveURL(process.env[this.env+'_SAAS_LANDINGPAGE_URL']);
    } else {
        await this.header.checkMobileView();
        await this.page.click(this.home_menu);
        await this.page.waitForTimeout(1000);
        await expect(this.page).toHaveURL(/.*\//);
    }
}

async goToEventsPageFromLoginPage() {
    await this.header.checkMobileView();
    await this.page.click(this.edukasi_menu);
    await this.page.click(this.edukasi_join_our_event_dropdown_menu);
    await expect(this.page).toHaveURL(/.*\/join/);
}

async goToLearningPageFromLoginPage() {
    await this.header.checkMobileView();
    await this.page.click(this.edukasi_menu);
    await this.page.click(this.edukasi_learning_center_dropdown_menu);
    await expect(this.page).toHaveURL(/.*\/learn/);
}

async loginSaasDashboard(register_data) {
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await register_data.email);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, await register_data.password);
    await this.page.click(this.login_button);
    await expect(this.page).toHaveURL(/.*\//);
}

async loginSaasDashboardUsingOldEmailAndOldPassword(new_user1) {
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await new_user1.email);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, await new_user1.password);
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.email_error_message)).toContainText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.kata_sandi_error_message)).toContainText("Email atau kata sandi tidak valid.");
}

async loginSaasDashboardUsingOldPassword(new_user1) {
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await new_user1.email);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, await new_user1.password);
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.email_error_message)).toContainText("Email atau kata sandi tidak valid.");
    await expect(this.page.locator(this.kata_sandi_error_message)).toContainText("Email atau kata sandi tidak valid.");
}

async loginSaasDashboardUsingNewPassword(new_user1, update_password_data) {
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await new_user1.email);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, await update_password_data.password);
    await this.page.click(this.login_button);
    await expect(this.page).toHaveURL(/.*\//);
}

async verifySucessLogout() {
    await expect(this.page).toHaveURL(/.*\/login/);
    await expect(this.page.locator(this.login_title_text)).toContainText("Login");
}

async validateLoginForm(){
    await expect(this.page).toHaveURL(/.*\/login/);
    await expect(this.page.locator(this.login_title_text)).toContainText("Login");
    await expect(this.page.locator(this.email_text_field)).toBeVisible();
    await expect(this.page.locator(this.kata_sandi_text_field)).toBeVisible();
    await expect(this.page.locator(this.login_button)).toBeVisible();
}

async loginViaCatalogBuyerPage(email, password, url){
    await this.page.waitForSelector(this.email_text_field);
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, await email);
    await this.page.click(this.kata_sandi_text_field);
    await this.page.fill(this.kata_sandi_text_field, await password);
    await this.page.waitForTimeout(2000)
    try {
        await expect(this.page.locator(this.login_button)).toBeDisabled();
        console.log('Login button is disable')
    } catch (error) {
        console.log('Login button is enable')
    }
    await expect(this.page.locator(this.login_button)).toBeEnabled();
    await this.page.click(this.login_button);
    const cookies = await this.page.context().cookies();
    await this.page.waitForTimeout(5000)
    await expect(this.page).toHaveURL(url);
}

async loginAsHeadquarterUser(email, password) {
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP loginAsHeadquarterUser-----");
    console.log("=========================================");

    await this.page.waitForSelector(this.email_text_field, { state: 'visible', timeout: 10000 });

    await this.page.fill(this.email_text_field, email);
    await this.page.fill(this.kata_sandi_text_field, password);
    await this.page.click(this.login_button);

    await this.page.waitForTimeout(2000);
}

async goToProfileDashboardPage() {
    // log browser version
    const browserVersion = this.page.context().browser().version();
    console.log(`Browser Version: ${browserVersion}`);
    // go to profile dashboard
    const pageUrl = this.url + '/account/profile';
    await this.page.goto(pageUrl, {waitUntil:"domcontentloaded", timeout:15000});
    await this.page.waitForSelector(this.profile_page_title_text, { state: 'visible', timeout: 2000 });
    console.log("User is on Profile Page");
}

async goToSubAccountTabProfilePage() {
    // log browser version
    const browserVersion = this.page.context().browser().version();
    console.log(`Browser Version: ${browserVersion}`);
    // go to profile dashboard
    await this.page.goto('https://dashboard.staging.melaka.io/account/profile?tab=subaccount', {waitUntil:"domcontentloaded", timeout:15000});
    await this.page.waitForTimeout(2000);
}

}
module.exports = {LoginPage};
