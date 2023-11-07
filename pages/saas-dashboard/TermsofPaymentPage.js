const { expect } = require("@playwright/test");

class TermsofPaymentPage{

constructor(page){
    this.page = page;
    this.env = process.env.ENV;
    this.top_page_title = '[data-testid=""]';
    this.top_img_no_data = '[data-testid=""]';
    this.top_filter_all = '[data-testid="store-term-of-payment__filter-all"]';
    this.top_filter_unpaid = '[data-testid="store-term-of-payment__filter-unpaid"]';
    this.top_table = '[data-testid="store-term-of-payment__table"]';
    this.top_list_transaction_date = '[data-testid="store-term-of-payment__transaction-date"]';
    this.top_list_name = '[data-testid="store-term-of-payment__name"]';
    this.top_list_email = '[data-testid="store-term-of-payment__email"]';
    this.top_list_phone = '[data-testid="store-term-of-payment__phone"]';
    this.top_list_order_number = '[data-testid="store-term-of-payment__order-no"]';
    this.top_list_total_bill = '[data-testid="store-term-of-payment__total-bill"]';
    this.top_list_paid_label = '[data-testid="store-term-of-payment__label__paid"]';
    this.top_list_confirm_payment_button = '[data-testid="store-term-of-payment__button__confirm-payment"]';
    this.top_no_data = '[data-testid="store-term-of-payment__no-data"]';
    // popup confimation mark as paid
    this.popup_confirm_title = '[data-testid="store-term-of-payment__confirm-payment__title"]';
    this.popup_confirm_buyer_name_label = '[data-testid="store-term-of-payment__confirm-payment__buyer-name__label"]';
    this.popup_confirm_buyer_name_value = '[data-testid="store-term-of-payment__confirm-payment__buyer-name__value"]';
    this.popup_confirm_order_number_label = '[data-testid="store-term-of-payment__confirm-payment__order-no__label"]';
    this.popup_confirm_order_number_value = '[data-testid="store-term-of-payment__confirm-payment__order-no__value"]';
    this.popup_confirm_total_bill_label = '[data-testid="store-term-of-payment__confirm-payment__total-bill__label"]';
    this.popup_confirm_total_bill_value = '[data-testid="store-term-of-payment__confirm-payment__total-bill__value"]';
    this.popup_confirm_button_confirm = '[data-testid="store-term-of-payment__confirm-payment__button__primary"]';
    this.popup_confirm_button_cancel = '[data-testid="store-term-of-payment__confirm-payment__button_secondary"]';
}

async validateTermsOfPaymentPageTitle(){
    await this.page.waitForSelector(this.top_page_title);
    await expect(this.page.locator(this.top_page_title)).toHaveText('Piutang');
    await expect(this.page.locator(this.top_filter_all)).toBeVisible();
    await expect(this.page.locator(this.top_filter_unpaid)).toBeVisible();
}

async validateListSettlementTermsOfPayment(settlement){
    await this.validateTermsOfPaymentPageTitle();
    await expect(this.page.locator(this.top_table)).toBeVisible();
    // validate 5 list of dummy settlement data
}

async validateTermsOfPaymentEmptyPage(){
    await this.page.waitForSelector(this.top_page_title);
    await expect(this.page.locator(this.top_page_title)).toHaveText('Piutang');
    await expect(this.page.locator(this.top_filter_all)).not.toBeVisible();
    await expect(this.page.locator(this.top_filter_unpaid)).not.toBeVisible();
    await expect(this.page.locator(this.top_table)).not.toBeVisible();
    await expect(this.page.locator(this.top_img_no_data)).toBeVisible();
    await expect(this.page.locator(this.top_no_data)).toHaveText('Belum ada Catatan Piutang');
}

async filterByUnpaid(){
    await this.page.waitForSelector(this.top_filter_unpaid);
    await this.page.locator(this.top_filter_unpaid).click();
    await this.page.waitForTimeout(1000);
}

async filterByAll(){
    await this.page.waitForSelector(this.top_filter_all);
    await this.page.locator(this.top_filter_all).click();
    await this.page.waitForTimeout(1000);
}

async validateFilterByUnpaid(){
    await this.filterByUnpaid();
    // validate list is unpaid
}

async validateFilterByAll(){
    await this.filterByAll();
    // validate list is not only unpaid
}

async clickOrderNumberOnListOfSettlement(){
    await this.page.locator(this.top_list_order_number).nth(0).click();
}

async clickPhoneNumberOnListOfSettlement(){
    await this.page.locator(this.top_list_phone).nth(0).click();
}

async clickPaidSettlement(settlement) {
    await this.page.locator(this.top_list_confirm_payment_button).nth(0).click();
}

async confirmToPaidSettlement(settlement){
    await this.page.waitForSelector(this.popup_confirm_title);
    await expect(this.page.locator(this.popup_confirm_title)).toHaveText('Tandai Lunas?');
    await expect(this.page.locator(this.popup_confirm_buyer_name_label)).toHaveText('');
    await expect(this.page.locator(this.popup_confirm_buyer_name_value)).toHaveText(settlement.buyer_name);
    await expect(this.page.locator(this.popup_confirm_order_number_label)).toHaveText('');
    await expect(this.page.locator(this.popup_confirm_order_number_value )).toHaveText(settlement.order_number);
    await expect(this.page.locator(this.popup_confirm_total_bill_label)).toHaveText('');
    await expect(this.page.locator(this.popup_confirm_total_bill_value)).toHaveText(settlement.total_bill);
    await this.page.locator(this.popup_confirm_button_confirm).click();
}

async cancelToPaidSettlement() {
    await this.page.waitForSelector(this.popup_confirm_title);
    await expect(this.page.locator(this.popup_confirm_title)).toHaveText('Tandai Lunas?');
    await this.page.locator(this.popup_confirm_button_cancel).click();
}

async validateSettlementIsPaid(settlement){
    // validate setlement has paid label
}

async validateSettlementIsUnpaid() {
    // validate setlement has button to paid
}

async clickOrderNumberOnConfirmationPopup() {
    await this.page.waitForSelector(this.popup_confirm_title);
    await expect(this.page.locator(this.popup_confirm_title)).toHaveText('Tandai Lunas?');
    await expect(this.page.locator(this.popup_confirm_order_number_value)).toHaveText(settlement.order_number);
    await this.page.locator(this.popup_confirm_order_number_value).click();

    //validate redirection
}

}

module.exports = {TermsofPaymentPage};
