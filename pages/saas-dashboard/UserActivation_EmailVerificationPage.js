const { expect } = require("@playwright/test");

class EmailVerificationPage{

    constructor(page){
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
        // headers
        this.icon_profile = '[data-testid = "home__menu__my-account"]';
        this.to_landingpage_from_email_verification_page = '[data-testid = "home__dropdown-menu__landing-page"]';
        this.logout_from_email_verification_page = '[data-testid = "home__dropdown-menu__keluar"]';
        this.schedule_demo_button = '[data-testid="landing__button__schedule-demo"]';
        //page components
        this.onboarding_title = '[data-testid = "onboarding__text__title"]';
        this.onboarding_subtitle = '[data-testid = "onboarding__text__subtitle"]';
        this.email_verification_title = '[data-testid = "email-verification__text__title"]';
        this.email_verification_subtitle = '[data-testid = "email-verification__text__subtitle"]';
        this.email_verification_progress_text = '[data-testid = "email-verification__text__progress"]';
        this.kirim_link_verifikasi_button = '[data-testid = "email-verification__button__kirim-link-verifikasi"]';
        this.sent_link_verifikasi_button = '[data-testid = "email-verification__button__sent-link-verifikasi"]';
        this.counter_text = '[data-testid = "email-verification__counter__text"]';
        this.counter_time = '[data-testid = "email-verification__counter__time"]';
        //success verification email
        this.success_email_verification_title = '[data-testid = "success-email-verification__text__title"]';
        this.success_email_verification_selanjutnya_button = '[data-testid = "success-email-verification-popup__button__selanjutnya"]';

    }
}
module.exports = {EmailVerificationPage};