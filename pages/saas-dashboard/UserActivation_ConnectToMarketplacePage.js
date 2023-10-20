const { expect } = require("@playwright/test");

class ConnectToMarketplacePage{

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
        this.connect_to_marketplace_title = '[data-testid = "connect-to-marketplace__text__title"]';
        this.connect_to_marketplace_subtitle = '[data-testid = "connect-to-marketplace__text__subtitle"]';
        this.select_shopee_to_connect_button = '[data-testid = "connect-to-marketplace__button__select-shopee"]';
        this.select_tokopedia_to_connect_button = '[data-testid = "connect-to-marketplace__button__select-tokopedia"]';
        this.select_tiktok_to_connect_button = '[data-testid = "connect-to-marketplace__button__select-tiktok"]';
        this.kebijakan_privasi_link = '[data-testid = "connect-to-marketplace__link__kebijakan-privasi"]';
        this.hubungkan_sekarang_button = '[data-testid = "connect-to-marketplace__button__hubungkan-sekarang"]';
        this.hubungkan_nanti_link = '[data-testid = "connect-to-marketplace__link__hubungkan-nanti"]';
        //marketplace connection
        this.mp_connection_title = '[data-testid = "marketplace-connection-popup__text__title"]';
        this.mp_dropdown = '[data-testid = "marketplace-connection-popup__dropdown__marketplace-dropdown"]';
        this.mp_instruction_content = '[data-testid = "marketplace-connection-popup__text__instruction-content"]';
        this.mp_warning_title = '[data-testid = "marketplace-connection-popup__notification-bar__warning__title"]';
        this.mp_warning_content = '[data-testid = "marketplace-connection-popup__notification-bar__warning__content"]';
        this.mp_contact_desc = '[data-testid = "marketplace-connection-popuptext__contact-admin-desc"]';
        this.mp_back_button = '[data-testid = "marketplace-connection-popup__button__back"]';
        this.mp_continue_connection = '[data-testid = "marketplace-connection-popup__button__continue-connection-process"]';
    }
}