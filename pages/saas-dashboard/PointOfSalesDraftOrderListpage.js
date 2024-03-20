const { expect } = require("@playwright/test");


class PointOfSalesDraftOrderListpage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;

    this.search_bar = '[data-testid="cashier__drafted-orders__input__search"]'
    this.draft_title = '[data-testid="cashier__drafted-orders__draft-order__title]'
    // draft cards list
    this.draft_names = '[data-testid="cashier__drafted-orders__title"]'
    this.draft_total_pesanan_label = '[data-testid="cashier__drafted-orders__order-total__label"]'
    this.draft_times = '[data-testid="cashier__drafted-orders__item__order-time"]'
    this.draft_continue_button = '[data-testid="cashier__drafted-orders__item__text__continue_button"]'
    this.draft_total_products = '[data-testid="cashier__drafted-orders__order-product__value"]'
    this.draft_total_qty = '[data-testid="cashier__drafted-orders__order-quantity__value"]'
    this.draft_total_amounts = '[data-testid="cashier__drafted-orders__order-price__value"]'
    this.draft_notes_label= '[data-testid="cashier__drafted-orders__item__order-notes__label"]'
    this.draft_notes = '[data-testid="cashier__drafted-orders__order-notes__value"]'
    this.draft_continue_button = '[data-testid="cashier__drafted-orders__button__continue"]'
    this.draft_no_data = '[data-testid="cashier__drafted-orders__no-result__title"]'
}

async validateDraftOrderTitle(){
    await this.page.waitForSelector(this.draft_title);
    await expect(this.page.locator(this.draft_title)).toHaveText('Draft Order');
}

async validateDraftOrderWithoutList(){
    await this.page.waitForSelector(this.draft_title);
    await expect(this.page.locator(this.draft_no_data)).toHaveText('Placeholder');
}

async searchDraftOrder(draft_Name){
    await this.page.waitForSelector(this.search_bar);
    await this.page.locator(this.search_bar).click();
    await this.page.fill(this.search_bar, draft_Name)
}

async validateDraftOrderData(draft_Name, draft_Note, get_Value_Product_Popup_Draft, get_Value_Barang_Popup_Draft, get_Value_Total_Price_Order_Popup_Draft){
    
    await this.page.waitForSelector(this.draft_names);
    await expect(this.page.locator(this.draft_names)).toHaveText(draft_Name);
    //await expect(this.page.locator(this.draft_times)).toBeVisible();
    await expect(this.page.locator(this.draft_total_pesanan_label)).toHaveText('Total Pesanan');
    await expect(this.page.locator(this.draft_total_products)).toHaveText(get_Value_Product_Popup_Draft.get_Value_Product_Popup_Draft_value);
    await expect(this.page.locator(this.draft_total_qty)).toHaveText(get_Value_Barang_Popup_Draft.get_Value_Barang_Popup_Draft_value);

    //compare harga yang di dapat dari popup draft dengan harga yang di dapat di list draft
    var total_amount_draft_list = await this.page.textContent(this.draft_total_amounts);
    var total_amount_draft_list_int = parseInt(total_amount_draft_list.replace(/\D/g, ""));

    total_amount_draft_list_int == get_Value_Total_Price_Order_Popup_Draft.get_Value_Total_Price_Order_Popup_Draft_value;
    
    await expect(this.page.locator(this.draft_notes)).toHaveText(draft_Note);

}

async continueDraftOrder(){
    // may need index checking
    await this.page.waitForSelector(this.draft_continue_button);
    await this.page.locator(this.draft_continue_button).click();
}

}

module.exports = { PointOfSalesDraftOrderListpage };