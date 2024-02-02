const { expect } = require("@playwright/test");


class PointOfSalesHomepage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;

    this.search_bar = '[data-testid="cashier__drafted-orders__input__search"]'
    this.draft_title = '[data-testid="cashier__drafted-orders__draft-order__title"]'
    // draft cards list
    this.my_order_menu = '[data-testid="home__menu__order-list"]:visible';
    this.kasir_menu = '[data-id="home__menu__order-cashier"]:visible';
    this.draft_menu = '[data-testid="home__menu__draft-order"]';
}

async goToDraftOrderMenu(){
    await this.page.waitForSelector(this.draft_menu)
    await this.page.locator(this.draft_menu).click();
}

async goToMyOrderMenu(){
    await this.page.waitForSelector(this.my_order_menu)
    await this.page.locator(this.my_order_menu).click();
}

async goToMyOrderMenu(){
    await this.page.waitForSelector(this.cashier_menu)
    await this.page.locator(this.cashier_menu).click();
}

}

module.exports = { PointOfSalesHomepage };