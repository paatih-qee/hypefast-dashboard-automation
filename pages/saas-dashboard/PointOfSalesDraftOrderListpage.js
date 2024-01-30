const { expect } = require("@playwright/test");


class PointOfSalesDraftOrderListpage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;

    this.search_bar = '[data-testid="cashier__drafted-orders__input__search"]'
    this.draft_title = '[data-testid="cashier__drafted-orders__draft-order__title]'
    // draft cards list
    this.draft_names = '[data-testid="cashier__drafted-orders__item__title"]'
    this.draft_total_pesanan_label = '[data-testid="cashier__drafted-orders__item__order-total__label"]'
    this.draft_times = '[data-testid="cashier__drafted-orders__item__order-time"]'
    this.draft_continue_button = '[data-testid="cashier__drafted-orders__item__text__continue_button"]'
    this.draft_total_products = '[data-testid="cashier__drafted-orders__item__order-product__value"]'
    this.draft_total_qty = '[data-testid="cashier__drafted-orders__item__order-quantity__value"]'
    this.draft_total_amounts = '[data-testid="cashier__drafted-orders__item__order-price__value"]'
    this.draft_notes_label= '[data-testid="cashier__drafted-orders__item__order-notes__label"]'
    this.draft_notes = '[data-testid="cashier__drafted-orders__item__order-notes__value"]'
    this.draft_continue_button = '[data-testid="cashier__drafted-orders__item__button__continue]'
}

}

module.exports = { PointOfSalesDraftOrderListpage };