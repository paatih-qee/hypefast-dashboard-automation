const { expect } = require("@playwright/test");

class HomePage {

constructor(page) {
    this.page = page;
    //locators
    //sidebar menu
    this.home_menu = '[data-testid="home__menu__home"]';
    this.manajemen_inventory_menu = '[data-testid="home__menu__management-inventory"]';
    this.chat_dengan_pembeli_menu = '[data-testid="home__menu__chat-with-buyer"]';
    this.landing_page_menu = '[data-testid="home__menu__chat-with-buyer"]';
    // akunku menu
    this.akunku_menu = '[data-testid="home__menu__my-account"]'
    this.edit_profile_from_akunku_menu = '[data-testid="home__dropdown-menu__edit-prfile"]';
    this.keluar_from_akunku_menu = '[data-testid="home__dropdown-menu__logout"]';

}

async clickEditProfileMenu() {
    // Click akunku menu
    await this.page.click(this.akunku_menu);
    // Click akunku menu
    await this.page.click(this.edit_profile_from_akunku_menu);
}

async verifySuccessLogin() {
    await expect(this.page.locator(this.error_message_email_baru_field)).toBeVisible();
}

}

module.exports = {HomePage};