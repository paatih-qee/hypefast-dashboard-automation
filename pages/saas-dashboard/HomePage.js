const { expect } = require("@playwright/test");

class HomePage {

constructor(page) {
    this.page = page;
    //locators
    this.avatar = '[data-testid="home__menu__my-account"] > span > span:visible';
    //sidebar menu
    this.home_menu = '[data-testid="home__menu__home"]';
    this.promosi_saya_menu = '[data-testid="home__menu__promosi-saya"]';
    this.manajemen_inventory_menu = '[data-testid="home__menu__management-inventory"]';
    this.chat_dengan_pembeli_menu = '[data-testid="home__menu__chat-with-buyer"]';
    this.landing_page_menu = '[data-testid="home__menu__chat-with-buyer"]';
    // akunku menu
    this.akunku_menu = '[data-testid="home__menu__my-account"]:visible'
    this.edit_profile_from_akunku_menu = '[data-testid="home__dropdown-menu__edit-profile"]';
    this.koneksi_toko_online_from_akunku_menu = '[data-testid="home__dropdown-menu__koneksi-toko-online"]';
    this.keluar_from_akunku_menu = '[data-testid="home__dropdown-menu__keluar"]';
}

async clickEditProfileMenu() {
    // Click akunku menu
    await this.page.click(this.akunku_menu);
    // Click akunku menu
    await this.page.click(this.edit_profile_from_akunku_menu);
}

async clickKeluarMenu() {
    // Click akunku menu
    await this.page.click(this.akunku_menu);
    // Click akunku menu
    await this.page.waitForSelector(this.keluar_from_akunku_menu);
    await this.page.click(this.keluar_from_akunku_menu);
}

async verifySuccessLogin() {
    await expect(this.page.locator(this.akunku_menu)).toBeVisible();
}

async verifyAvatar(name) {
    const fullName  = name.split(' ');
    const initials = fullName.shift().charAt(0).toUpperCase() + fullName.pop().charAt(0).toUpperCase();
    const avatar = await this.page.locator(this.avatar).first().textContent();
    await expect(avatar).toEqual(initials);
}

async goToMyPromotionMenu() {
    await this.page.click(this.promosi_saya_menu);
}

}

module.exports = {HomePage};