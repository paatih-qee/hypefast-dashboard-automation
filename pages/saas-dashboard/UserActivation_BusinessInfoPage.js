const { expect } = require("@playwright/test");

class BusinessInfoPage{

    constructor(page){
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
        // headers
        this.icon_profile = '[data-testid = "home__menu__my-account"]';
        this.to_landingpage_from_business_info_page = '[data-testid = "home__dropdown-menu__landing-page"]';
        this.logout_from_business_info_page = '[data-testid = "home__dropdown-menu__keluar"]';
        this.schedule_demo_button = '[data-testid="landing__button__schedule-demo"]';
        // page components
        this.onboarding_title = '[data-testid = "onboarding__text__title"]';
        this.onboarding_subtitle = '[data-testid = "onboarding__text__subtitle"]';
        this.business_information_title = '[data-testid = "business-information__text__title"]';
        this.business_information_subtitle = '[data-testid = "business-information__text__subtitle"]';
        this.business_information_progress_text = '[data-testid = "business-information__text__progress"]';
        this.kebijakan_privasi_link = '[data-testid = "business-information__link__kebijakan-privasi"]';
        this.monthly_transaction_dropdown = '[data-testid = "business-information__dropdown__select-monthly-transaction"]';
        this.product_type_dropdown = '[data-testid = "business-information__dropdown__select-product-type"]';
        this.location_dropdown = '[data-testid = "business-information__dropdown__select-location"]';
        this.business_information_selanjutnya_button = '[data-testid = "business-information__button__selanjutnya"]';
        this.business_information_skip_link = '[data-testid = "business-information__link__isi-nanti"]';

    }
}
module.exports = {BusinessInfoPage};